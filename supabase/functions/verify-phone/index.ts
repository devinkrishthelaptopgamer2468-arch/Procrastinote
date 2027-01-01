// Procrastinote: verify-phone Edge Function
// Checks that a phone number belongs to whoever is logged in, with a code sent by text (Twilio Verify).
// Called by the website with the student's login (keep "Verify JWT" ON for this function):
//   POST { action: "send", phone }          ->  { ok: true }              a code is on its way
//   POST { action: "check", phone, code }   ->  { ok: true, phone }       right code: the number is saved
//                                           or  { error, message }
// Only Indian mobile numbers. Every text costs money, so supabase/add-phone-numbers.sql limits how many
// are sent: 3 a day for each person and each number, and 50 a day for the whole site.
//
// Secrets to add (Edge Functions > Secrets), all three from Twilio:
//   TWILIO_API_KEY     starts with SK
//   TWILIO_API_SECRET  shown once, when you make the key
//   TWILIO_VERIFY_SID  starts with VA
// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided by Supabase.
// Paste this whole file into the dashboard editor (one file, nothing else needed).

import { createClient } from 'npm:@supabase/supabase-js@2.110.0';

const CORS = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS'
};

// Everything the page should tell the person comes back as { error, message } with status 200,
// because the Supabase library hides the message of other statuses
const json = (body, status = 200) => new Response(JSON.stringify(body), {
    status,
    headers: { ...CORS, 'Content-Type': 'application/json' }
});
const problem = (error, message) => json({ error, message });

const LIMITS = {
    wait: 'A code is already on its way. Wait a minute before you ask for another.',
    tomorrow: 'That\'s all the codes for today. Try again tomorrow.',
    busy: 'Too many people are adding their number today. Try again tomorrow.'
};

// 98765 43210, 098765-43210 and +91 98765 43210 are all +919876543210
export function cleanIndianMobile(typed) {
    const match = String(typed ?? '').replace(/[^0-9]/g, '').match(/^(?:0|91)?([6-9][0-9]{9})$/);
    return match ? `+91${match[1]}` : null;
}

// deps: { ready: boolean, getUserId(authHeader) -> id | null,
//         startText(userId, phone) -> { id } | { problem } | { error }, forgetText(id), tryCode(userId, phone) -> boolean,
//         savePhone(userId, phone) -> { error? },
//         sendCode(phone) -> boolean, checkCode(phone, code) -> 'right' | 'wrong' | 'failed' }
export async function handleRequest(req, deps) {
    if (req.method === 'OPTIONS') return new Response('ok', { headers: CORS });
    if (req.method !== 'POST') return json({ error: 'method' }, 405);

    const userId = await deps.getUserId(req.headers.get('Authorization') || '');
    if (!userId) return problem('login', 'Log in again, then try once more.');
    if (!deps.ready) return problem('off', 'Phone numbers aren\'t switched on yet.');

    const body = await req.json().catch(() => ({}));
    const phone = cleanIndianMobile(body.phone);
    if (!phone) return problem('phone', 'That isn\'t an Indian mobile number. It should have 10 digits.');

    if (body.action === 'send') {
        const text = await deps.startText(userId, phone);
        if (text?.problem) return problem(text.problem, LIMITS[text.problem] || LIMITS.busy);
        if (!text?.id) return problem('failed', 'Something went wrong. Try again in a minute.');
        if (!await deps.sendCode(phone)) {
            await deps.forgetText(text.id);
            return problem('send', 'The code couldn\'t be sent. Check the number and try again.');
        }
        return json({ ok: true });
    }

    if (body.action === 'check') {
        const code = String(body.code ?? '').replace(/\s/g, '');
        if (!/^[0-9]{4,10}$/.test(code)) return problem('code', 'Type the numbers from the text message.');
        if (!await deps.tryCode(userId, phone)) return problem('old', 'That code has run out. Ask for a new one.');
        const answer = await deps.checkCode(phone, code);
        if (answer === 'wrong') return problem('code', 'That code isn\'t right. Check the text message and try again.');
        if (answer !== 'right') return problem('failed', 'The code couldn\'t be checked. Ask for a new one.');
        const saved = await deps.savePhone(userId, phone);
        if (saved?.error) return problem('failed', 'Something went wrong. Try again in a minute.');
        return json({ ok: true, phone });
    }

    return problem('action', 'Something went wrong. Refresh the page and try again.');
}

if (typeof Deno !== 'undefined') {
    const admin = createClient(Deno.env.get('SUPABASE_URL') ?? '', Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '', {
        auth: { persistSession: false }
    });
    const key = (Deno.env.get('TWILIO_API_KEY') ?? '').trim();
    const secret = (Deno.env.get('TWILIO_API_SECRET') ?? '').trim();
    const service = (Deno.env.get('TWILIO_VERIFY_SID') ?? '').trim();

    const twilio = (path, fields) => fetch(`https://verify.twilio.com/v2/Services/${service}/${path}`, {
        method: 'POST',
        headers: { Authorization: `Basic ${btoa(`${key}:${secret}`)}`, 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(fields)
    });

    const deps = {
        ready: Boolean(key && secret && service),
        async getUserId(authHeader) {
            const token = authHeader.replace(/^Bearer\s+/i, '');
            if (!token) return null;
            const { data, error } = await admin.auth.getUser(token);
            return error ? null : data.user?.id || null;
        },
        async startText(userId, phone) {
            const { data, error } = await admin.rpc('start_phone_text', { p_user: userId, p_phone: phone });
            if (error) { console.error('start_phone_text failed:', error.message); return { error: 'failed' }; }
            return data;
        },
        async forgetText(id) {
            const { error } = await admin.rpc('forget_phone_text', { p_id: id });
            if (error) console.error('forget_phone_text failed:', error.message);
        },
        async tryCode(userId, phone) {
            const { data, error } = await admin.rpc('try_phone_code', { p_user: userId, p_phone: phone });
            if (error) console.error('try_phone_code failed:', error.message);
            return data === true;
        },
        async savePhone(userId, phone) {
            const { error } = await admin.rpc('save_phone', { p_user: userId, p_phone: phone });
            if (error) console.error('save_phone failed:', error.message);
            return { error };
        },
        // The logs never contain the number, only what Twilio said was wrong
        async sendCode(phone) {
            const res = await twilio('Verifications', { To: phone, Channel: 'sms' });
            if (res.ok) return true;
            const body = await res.json().catch(() => ({}));
            console.error('Twilio did not send the code:', res.status, body.code);
            return false;
        },
        async checkCode(phone, code) {
            const res = await twilio('VerificationCheck', { To: phone, Code: code });
            const body = await res.json().catch(() => ({}));
            if (res.ok) return body.status === 'approved' ? 'right' : 'wrong';
            console.error('Twilio could not check the code:', res.status, body.code);
            return 'failed'; // 404: the code ran out or was used already
        }
    };
    Deno.serve(req => handleRequest(req, deps).catch(err => {
        console.error(err);
        return json({ error: 'failed', message: 'Something went wrong. Try again in a minute.' });
    }));
}
