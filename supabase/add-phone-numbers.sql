-- Procrastinote: add friends by phone number
-- Run supabase/add-friend-codes.sql first. Then paste this whole file into
-- Supabase > SQL Editor > New query, and press "Run". It is safe to run again.
--
-- You prove a number is yours with a code sent by text (the verify-phone Edge Function does that).
-- A friend who types your number sends you a request, and you become friends when you accept it.
-- Nobody can see your number, and nobody is told whether a number is on Procrastinote.

-- One number per person, and one person per number. No rules on this table: only the functions below can use it
create table if not exists public.friend_phones (
    user_id uuid primary key references auth.users (id) on delete cascade,
    phone text not null unique check (phone ~ '^\+91[6-9][0-9]{9}$'),
    verified_at timestamptz not null default now()
);
alter table public.friend_phones enable row level security;
revoke all on public.friend_phones from anon, authenticated;

-- Every text that was sent. Each one costs money, so this is what the limits count
create table if not exists public.phone_texts (
    id bigint generated always as identity primary key,
    user_id uuid references auth.users (id) on delete set null, -- kept without a name if the account is deleted, so it still counts
    phone text not null,
    tries integer not null default 0,
    sent_at timestamptz not null default now()
);
create index if not exists phone_texts_sent_idx on public.phone_texts (sent_at);
alter table public.phone_texts enable row level security;
revoke all on public.phone_texts from anon, authenticated;

-- Numbers people typed to add a friend, so nobody can go through lots of numbers
create table if not exists public.friend_phone_attempts (
    user_id uuid not null references auth.users (id) on delete cascade,
    attempted_at timestamptz not null default now()
);
create index if not exists friend_phone_attempts_idx on public.friend_phone_attempts (user_id, attempted_at);
alter table public.friend_phone_attempts enable row level security;
revoke all on public.friend_phone_attempts from anon, authenticated;

-- "Can we be friends?" A request you said no to is kept, so the same person can't keep asking
create table if not exists public.friend_requests (
    id bigint generated always as identity primary key,
    from_id uuid not null references auth.users (id) on delete cascade,
    to_id uuid not null references auth.users (id) on delete cascade,
    declined boolean not null default false,
    created_at timestamptz not null default now(),
    unique (from_id, to_id),
    check (from_id <> to_id)
);
create index if not exists friend_requests_to_idx on public.friend_requests (to_id);
alter table public.friend_requests enable row level security;
revoke all on public.friend_requests from anon, authenticated;
grant select on public.friend_requests to authenticated;

-- Only the person who was asked can see a request. The one who asked can't: that would tell them whose number it is
drop policy if exists "Users can see requests sent to them" on public.friend_requests;
create policy "Users can see requests sent to them" on public.friend_requests
    for select to authenticated
    using (to_id = auth.uid());

-- 98765 43210, 098765-43210 and +91 98765 43210 are all +919876543210. Nothing back means it isn't an Indian mobile number
create or replace function public.clean_indian_mobile(typed text)
returns text
language sql
immutable
set search_path = ''
as $$
    select '+91' || (regexp_match(regexp_replace(coalesce(typed, ''), '[^0-9]', '', 'g'), '^(?:0|91)?([6-9][0-9]{9})$'))[1];
$$;

-- Your own number, or nothing
create or replace function public.my_phone()
returns text
language sql
stable
security definer
set search_path = ''
as $$
    select p.phone from public.friend_phones p where p.user_id = auth.uid();
$$;

-- Takes your number off Procrastinote. Friends you already have stay
create or replace function public.remove_my_phone()
returns void
language sql
security definer
set search_path = ''
as $$
    delete from public.friend_phones p where p.user_id = auth.uid();
$$;

-- Asks the person with this number to be friends. The answer is the same whether or not anyone has it
create or replace function public.ask_friend_by_phone(typed text)
returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
    v_me uuid := auth.uid();
    v_phone text := public.clean_indian_mobile(typed);
    v_friend uuid;
begin
    if v_me is null then
        raise exception 'Please log in first.';
    end if;
    if v_phone is null then
        raise exception 'That isn''t an Indian mobile number. It should have 10 digits.';
    end if;
    if exists (select 1 from public.friend_phones p where p.user_id = v_me and p.phone = v_phone) then
        raise exception 'That''s your own number. Type a friend''s.';
    end if;
    if (select count(*) from public.friend_phone_attempts a
        where a.user_id = v_me and a.attempted_at > now() - interval '1 hour') >= 10 then
        raise exception 'You''ve tried a lot of numbers. Try again in an hour.';
    end if;
    delete from public.friend_phone_attempts a where a.user_id = v_me and a.attempted_at < now() - interval '1 day';
    insert into public.friend_phone_attempts (user_id) values (v_me);

    select p.user_id into v_friend from public.friend_phones p where p.phone = v_phone;
    if v_friend is not null and not exists (
        select 1 from public.friend_links l
        where l.member_a = least(v_me, v_friend) and l.member_b = greatest(v_me, v_friend)
    ) then
        insert into public.friend_requests (from_id, to_id) values (v_me, v_friend)
        on conflict (from_id, to_id) do nothing;
    end if;
    return 'asked';
end;
$$;

-- People who asked you, newest first
create or replace function public.my_friend_requests()
returns table (id bigint, name text, class text, asked_at timestamptz)
language sql
stable
security definer
set search_path = ''
as $$
    select r.id, p.name, p.class, r.created_at
    from public.friend_requests r
    join public.profiles p on p.id = r.from_id
    where r.to_id = auth.uid() and not r.declined
    order by r.created_at desc;
$$;

-- Yes makes you friends and gives back who it is. No keeps the request hidden, and they aren't told
create or replace function public.answer_friend_request(request_id bigint, accept boolean)
returns table (id uuid, email text, name text, class text)
language plpgsql
security definer
set search_path = ''
as $$
declare
    v_me uuid := auth.uid();
    v_friend uuid;
begin
    select r.from_id into v_friend from public.friend_requests r
    where r.id = request_id and r.to_id = v_me and not r.declined;
    if v_friend is null then
        raise exception 'That request isn''t there any more.';
    end if;
    if not coalesce(accept, false) then
        update public.friend_requests r set declined = true where r.id = request_id;
        return;
    end if;
    insert into public.friend_links (member_a, member_b, added_by)
    values (least(v_me, v_friend), greatest(v_me, v_friend), v_me)
    on conflict (member_a, member_b) do nothing;
    delete from public.friend_requests r
    where (r.from_id = v_friend and r.to_id = v_me) or (r.from_id = v_me and r.to_id = v_friend);
    return query select p.id, p.email, p.name, p.class from public.profiles p where p.id = v_friend;
end;
$$;

-- ---------- Only for the verify-phone Edge Function ----------

-- May this person get a text now? Notes it down and gives back { id }, or { problem }.
-- The limits: one a minute and 3 a day for each person, 3 a day for each number, 50 a day for the whole site
create or replace function public.start_phone_text(p_user uuid, p_phone text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
    v_id bigint;
begin
    perform pg_advisory_xact_lock(hashtext('phone_texts')); -- one at a time, so two quick taps can't both get through
    if exists (select 1 from public.phone_texts t where t.user_id = p_user and t.sent_at > now() - interval '1 minute') then
        return jsonb_build_object('problem', 'wait');
    end if;
    if (select count(*) from public.phone_texts t where t.user_id = p_user and t.sent_at > now() - interval '1 day') >= 3
        or (select count(*) from public.phone_texts t where t.phone = p_phone and t.sent_at > now() - interval '1 day') >= 3 then
        return jsonb_build_object('problem', 'tomorrow');
    end if;
    if (select count(*) from public.phone_texts t where t.sent_at > now() - interval '1 day') >= 50 then
        return jsonb_build_object('problem', 'busy');
    end if;
    delete from public.phone_texts t where t.sent_at < now() - interval '1 day';
    insert into public.phone_texts (user_id, phone) values (p_user, p_phone) returning phone_texts.id into v_id;
    return jsonb_build_object('id', v_id);
end;
$$;

-- The text couldn't be sent, so it doesn't count
create or replace function public.forget_phone_text(p_id bigint)
returns void
language sql
security definer
set search_path = ''
as $$
    delete from public.phone_texts t where t.id = p_id;
$$;

-- Counts a try at the code. Only for a text this person asked for in the last 10 minutes, and 5 tries at most
create or replace function public.try_phone_code(p_user uuid, p_phone text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
begin
    update public.phone_texts t set tries = t.tries + 1
    where t.id = (
        select x.id from public.phone_texts x
        where x.user_id = p_user and x.phone = p_phone and x.sent_at > now() - interval '10 minutes'
        order by x.sent_at desc limit 1
    ) and t.tries < 5;
    return found;
end;
$$;

-- The code was right: the number is theirs now, also if someone else had it before (numbers get a new owner sometimes)
create or replace function public.save_phone(p_user uuid, p_phone text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
    delete from public.friend_phones p where p.phone = p_phone and p.user_id <> p_user;
    insert into public.friend_phones (user_id, phone) values (p_user, p_phone)
    on conflict (user_id) do update set phone = excluded.phone, verified_at = now();
end;
$$;

-- ---------- Who may use what ----------
revoke execute on function public.clean_indian_mobile(text) from public, anon, authenticated;
revoke execute on function public.my_phone() from public, anon;
revoke execute on function public.remove_my_phone() from public, anon;
revoke execute on function public.ask_friend_by_phone(text) from public, anon;
revoke execute on function public.my_friend_requests() from public, anon;
revoke execute on function public.answer_friend_request(bigint, boolean) from public, anon;
grant execute on function public.my_phone() to authenticated;
grant execute on function public.remove_my_phone() to authenticated;
grant execute on function public.ask_friend_by_phone(text) to authenticated;
grant execute on function public.my_friend_requests() to authenticated;
grant execute on function public.answer_friend_request(bigint, boolean) to authenticated;

revoke execute on function public.start_phone_text(uuid, text) from public, anon, authenticated;
revoke execute on function public.forget_phone_text(bigint) from public, anon, authenticated;
revoke execute on function public.try_phone_code(uuid, text) from public, anon, authenticated;
revoke execute on function public.save_phone(uuid, text) from public, anon, authenticated;
grant execute on function public.start_phone_text(uuid, text) to service_role;
grant execute on function public.forget_phone_text(bigint) to service_role;
grant execute on function public.try_phone_code(uuid, text) to service_role;
grant execute on function public.save_phone(uuid, text) to service_role;

-- Live updates: a request shows up instantly
do $$
begin
    if not exists (
        select 1 from pg_publication_tables
        where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'friend_requests'
    ) then
        alter publication supabase_realtime add table public.friend_requests;
    end if;
end;
$$;

-- Tells Supabase to notice the new functions straight away
notify pgrst, 'reload schema';
