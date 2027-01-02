// --- State & Local Storage Management ---
const USERS_KEY = 'school_planner_users';
const SESSION_KEY = 'school_planner_current_session';
const SUBJECT_LIST = [
    "Mathematics", "Physics", "Biology", "Chemistry", "English", 
    "Tamil", "Hindi", "Sanskrit", "French", "Social Science", "Sixth Subject", "PT", "VBSE",
    "LSA", "VBSE/LSA", "Library", "MADD", "ATL"
];

// Escape user-supplied text before inserting it into innerHTML templates
function escapeHTML(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

// A time from Supabase in milliseconds. Live updates write "2026-11-15 10:20:30.123456+00",
// which Safari (iPhone, iPad) can't read: one unreadable time used to reset what you'd seen in
// Messages, so everything came back as new. NaN only if it really isn't a time.
function toTime(value) {
    if (typeof value === 'number') return value;
    const text = String(value ?? '').trim()
        .replace(' ', 'T')
        .replace(/(\.\d{3})\d+/, '$1')        // milliseconds only
        .replace(/([+-]\d\d)$/, '$1:00');     // "+00" -> "+00:00"
    return Date.parse(text);
}

// --- In-page notes instead of pop-up alerts ---
// Some browsers (and in-app browsers) block alert() pop-ups, which hid sign-up messages.
// Every alert() in the app now shows as a small note at the top of the page.
function showToast(message) {
    let stack = document.getElementById('toast-stack');
    if (!stack) {
        stack = document.createElement('div');
        stack.id = 'toast-stack';
        stack.className = 'toast-stack';
        stack.setAttribute('role', 'status');
        stack.setAttribute('aria-live', 'polite');
        document.body.appendChild(stack);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = String(message ?? '');
    const dismiss = () => {
        toast.classList.add('leaving');
        setTimeout(() => toast.remove(), 350);
    };
    toast.addEventListener('click', dismiss);
    stack.appendChild(toast);
    setTimeout(dismiss, Math.min(9000, 3500 + toast.textContent.length * 45));
}
window.alert = showToast;

// --- Online backend (Supabase) for accounts, planner sync & friends chat ---
// Accounts, friend messages and each account's planner live online; localStorage keeps a copy
// so the app still opens offline. If supabase-config.js is empty, `cloud` is null and the app
// works local-only like before.
function isSecretSupabaseKey(key) {
    if (key.startsWith('sb_secret_')) return true;
    try {
        const payload = JSON.parse(atob(key.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
        return payload.role === 'service_role';
    } catch (e) {
        return false;
    }
}

// Read before Supabase starts (it removes these from the address): is this page load the return
// trip from Google sign-in or an email link? type is 'recovery' for password resets.
const AUTH_REDIRECT = (() => {
    const params = new URLSearchParams(`${location.hash.slice(1)}&${location.search.slice(1)}`);
    return {
        signedIn: params.has('access_token') || params.has('code'),
        type: params.get('type') || '',
        error: params.get('error_description') || ''
    };
})();

const cloud = (function createCloudClient() {
    const cfg = window.PROCRASTINOTE_SUPABASE || {};
    const url = (cfg.url || '').trim();
    const key = (cfg.publishableKey || '').trim();
    if (!url || !key || !window.supabase) return null;
    if (isSecretSupabaseKey(key)) {
        console.error('supabase-config.js contains a SECRET key. Replace it with the publishable (anon) key. Online chat is disabled.');
        return null;
    }
    return window.supabase.createClient(url, key);
})();

// Planner sync state (see "Planner sync" near the friends chat code)
const PLANNER_SYNC_FIELDS = ['settings', 'notebooks', 'noteFolders', 'activeNotebookId', 'uniforms', 'timetable', 'homeTimetable',
    'homeSchedule', 'homework', 'friendsList', 'holidays', 'halfdayDates', 'occasions', 'exams', 'streak', 'marks', 'focusLog',
    'classFollow', 'classTimetableImported', 'classHomeworkAdded', 'notifSeen', 'rewards', 'learn'];
let swRegistration = null;    // the notification helper (sw.js), see "Phone notifications"
let plannerReady = false;     // false until this device has loaded the online copy after logging in
let plannerDirty = false;     // local changes not saved online yet
let plannerSyncTimer = null;
let plannerLastSynced = null; // updated_at of the online copy this device last saved or loaded
let plannerBase = {};         // field -> JSON of the online copy as of plannerLastSynced
let applyingRemotePlanner = false;

let defaultState = {
    settings: {
        totalDays: 6,
        currentDayOrder: 1, // Represents 'Today'
        lastUpdatedDate: new Date().toDateString(),
        theme: 'system' // follow the device until the person picks light or dark
    },
    user: null, // Holds profile info
    notebooks: [], // e.g. [{id, title, content, images: [], folderId}] (folderId: one of noteFolders, or none)
    noteFolders: [], // e.g. [{id: 'nf_1', name: 'Physics'}] (Notebook folders)
    activeNotebookId: null, // To remember the last opened note
    uniforms: {}, // e.g., { "1": "Regular", "2": "PE" }
    timetable: {}, // e.g., { "1": ["Math", "English"], "2": ["Science"] }
    homeTimetable: { weekdays: '', weekends: '', halfdays: '', everyday: '' },
    homeSchedule: [], // e.g. [{id, daycat, acttype, subject, start, end}]
    homework: [], // e.g., { id, task, subject, date }
    emailVerified: false,
    friendsList: [], // Holds list of added friend emails
    holidays: {}, // e.g. { "2026-11-09": "Diwali" } (no Day Order on these dates)
    halfdayDates: {}, // e.g. { "2026-10-19": true }: a half day (half-day Day Order and study plan)
    occasions: {}, // e.g. { "2026-11-14": "Sports Day" }: reminded the day before
    exams: [], // e.g. [{ id, subject: "Chemistry", name: "test", date: "2026-10-27", addedOn: "2026-10-20" }]
    streak: { start: null, best: 0 }, // homework streak: since when nothing has been overdue
    marks: [], // e.g. [{ id, subject: "Physics", test: "Revision Exam 3", score: 42, outOf: 50, date: "2026-11-12" }]
    focusLog: {}, // study minutes from the Zen timer: { "2026-10-27": { "Physics": 50, "General": 25 } }
    notifSeen: {}, // what Messages and Updates you've seen (see "Notifications"), on every device
    rewards: null, // XP, streaks and achievements (see "Rewards"); filled in on first use
    learn: {}, // Learn page progress (learn.js), e.g. { "food-production:known:1x2y": 1 }
    // Classes (classes.js)
    classFollow: {}, // { classId: true }: class homework is added to your homework automatically
    classTimetableImported: {}, // { classId: timetable_updated_at of the class timetable you imported }
    classHomeworkAdded: {}, // { classHomeworkId: classId }: already added once, so finished homework doesn't return
    emailjs: {
        publicKey: '',
        serviceId: '',
        templateId: ''
    }
};

let allUsers = JSON.parse(localStorage.getItem(USERS_KEY)) || {};
let currentEmail = localStorage.getItem(SESSION_KEY);
let appState = (currentEmail && allUsers[currentEmail]) ? 
    { ...JSON.parse(JSON.stringify(defaultState)), user: allUsers[currentEmail].profile, ...allUsers[currentEmail].data } : 
    JSON.parse(JSON.stringify(defaultState));
    
// Auto-update if using the old broken default key
if (appState.geminiKey) {
    delete appState.geminiKey;
}

// Simple state management script
function saveState() {
    if (appState.user && appState.user.email) {
        const email = appState.user.email.toLowerCase();
        allUsers[email] = {
            profile: appState.user,
            data: {
                settings: appState.settings,
                notebooks: appState.notebooks,
                noteFolders: appState.noteFolders || [],
                activeNotebookId: appState.activeNotebookId,
                uniforms: appState.uniforms,
                timetable: appState.timetable,
                homeTimetable: appState.homeTimetable,
                homeSchedule: appState.homeSchedule,
                homework: appState.homework,
                emailVerified: appState.emailVerified,
                friendsList: appState.friendsList || [],
                holidays: appState.holidays || {},
                halfdayDates: appState.halfdayDates || {},
                occasions: appState.occasions || {},
                exams: appState.exams || [],
                streak: appState.streak || { start: null, best: 0 },
                marks: appState.marks || [],
                focusLog: appState.focusLog || {},
                notifSeen: appState.notifSeen || {},
                rewards: appState.rewards || null,
                learn: appState.learn || {},
                classFollow: appState.classFollow || {},
                classTimetableImported: appState.classTimetableImported || {},
                classHomeworkAdded: appState.classHomeworkAdded || {},
                // Older versions kept the Groq key in here; only until moveOldGroqKey has moved it
                groqKeyEnc: appState.groqKeyEnc || undefined,
                groqKeyHint: appState.groqKeyHint || undefined,
                groqKey: appState.groqKey || undefined,
                emailjs: appState.emailjs
            }
        };
        try {
            localStorage.setItem(USERS_KEY, JSON.stringify(allUsers));
            localStorage.setItem(SESSION_KEY, email);
        } catch (e) {
            // The browser's storage for this site is full (usually from pictures in notes)
            if (!saveState._warned) {
                alert('Your browser storage is full, so changes on this device may not be saved. Remove some pictures from your notes to free up space.');
                saveState._warned = true;
                setTimeout(() => { saveState._warned = false; }, 60000);
            }
        }
        schedulePlannerSync();
    }
    renderAllViews();
}

function flashFeedback(buttonElement) {
    const card = buttonElement.closest('.card');
    if (card) {
        card.classList.remove('flash-success');
        void card.offsetWidth; // Trigger reflow
        card.classList.add('flash-success');
        setTimeout(() => {
            card.classList.remove('flash-success');
        }, 500);
    }
}

// Global custom dropdown helper
function setupCustomDropdown(displayId, optionsId, inputId, options, onSelect) {
    const display = document.getElementById(displayId);
    const optionsEl = document.getElementById(optionsId);
    const hiddenInput = document.getElementById(inputId);
    
    if (!display || !optionsEl) return;

    // Clear and build options
    optionsEl.innerHTML = '';
    options.forEach(opt => {
        const div = document.createElement('div');
        div.className = 'custom-option';
        div.innerText = opt.label;
        div.setAttribute('data-value', opt.value);
        div.addEventListener('click', (e) => {
            const val = e.target.getAttribute('data-value');
            if (hiddenInput) hiddenInput.value = val;
            display.innerText = opt.label;
            display.classList.add('has-value');
            optionsEl.classList.remove('open');
            display.classList.remove('active');
            if (onSelect) onSelect(val);
        });
        optionsEl.appendChild(div);
    });

    display.onclick = (e) => {
        e.stopPropagation();
        // Close other open ones
        document.querySelectorAll('.custom-select-options').forEach(o => {
            if (o !== optionsEl) o.classList.remove('open');
        });
        document.querySelectorAll('.custom-select-display').forEach(d => {
            if (d !== display) d.classList.remove('active');
        });
        optionsEl.classList.toggle('open');
        display.classList.toggle('active');
    };
}

// Close custom select dropdowns when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.custom-select-display') && !e.target.closest('.custom-select-options')) {
        document.querySelectorAll('.custom-select-options').forEach(o => o.classList.remove('open'));
        document.querySelectorAll('.custom-select-display').forEach(d => d.classList.remove('active'));
    }
});

// --- Forms that only group boxes for the browser ---
// Boxes outside any form all count as one form to browsers, so the AI chat box sat in the same
// "form" as the password boxes in Settings and got your email filled in, with "save password?"
// offers. Each group has its own form now; data-local-form ones are never sent (buttons do the work).
document.addEventListener('submit', (e) => {
    if (e.target.matches('form[data-local-form]')) e.preventDefault();
}, true);

// Password managers file a password under the account's email, from the hidden username box
document.addEventListener('focusin', (e) => {
    if (e.target.matches?.('#old-password, #ai-unlock-password')) {
        e.target.form?.querySelectorAll('.pw-username').forEach(box => { box.value = appState.user?.email || ''; });
    }
});

// --- Navigation Logic ---
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const phoneNav = window.matchMedia('(max-width: 820px)');
// Phones, also held sideways: fewer moving things, so nothing lags. The styles use the same line ("Phones: lighter and smoother")
const lightMotion = window.matchMedia('(max-width: 820px), (max-height: 500px) and (pointer: coarse)');

document.querySelectorAll('.nav-links li').forEach(link => {
    link.addEventListener('click', (e) => {
        const li = e.currentTarget;
        document.querySelectorAll('.nav-links li').forEach(l => l.classList.remove('active'));
        document.querySelectorAll('.view').forEach(v => v.classList.remove('active-view'));

        li.classList.add('active');
        const tabId = li.getAttribute('data-tab');
        document.getElementById(tabId).classList.add('active-view');
        closePhoneNav();
        // Phones jump straight to the top: a smooth scroll while the new page appears feels slow there
        window.scrollTo({ top: 0, behavior: reducedMotion.matches || phoneNav.matches ? 'auto' : 'smooth' });
    });
});

// When any view becomes visible (dock, back buttons, mini player...), its cards float in one after another
function playViewEntrance(view) {
    // Phones get a quick fade of the whole page instead (see "Phones: lighter and smoother")
    if (!view || reducedMotion.matches || phoneNav.matches) return;
    const items = view.querySelectorAll(':scope > .view-header, .card, .timetable-switch');
    items.forEach((el, i) => el.style.setProperty('--i', Math.min(i, 10)));
    view.classList.remove('entering');
    void view.offsetWidth; // restart the animation
    view.classList.add('entering');
    clearTimeout(view._enterTimer);
    view._enterTimer = setTimeout(() => view.classList.remove('entering'), 1500);
}

const viewObserver = new MutationObserver(mutations => {
    mutations.forEach(m => {
        const view = m.target;
        const wasActive = (m.oldValue || '').split(' ').includes('active-view');
        if (view.classList.contains('active-view') && !wasActive) playViewEntrance(view);
    });
});
document.querySelectorAll('.view').forEach(view => {
    viewObserver.observe(view, { attributes: true, attributeFilter: ['class'], attributeOldValue: true });
});

// Phone menu: the dock slides in from the left
function closePhoneNav() {
    document.body.classList.remove('nav-open');
    document.getElementById('nav-toggle')?.setAttribute('aria-expanded', 'false');
}

document.getElementById('nav-toggle')?.addEventListener('click', () => {
    const open = document.body.classList.toggle('nav-open');
    document.getElementById('nav-toggle').setAttribute('aria-expanded', String(open));
});
document.getElementById('nav-scrim')?.addEventListener('click', closePhoneNav);
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePhoneNav();
});
phoneNav.addEventListener('change', closePhoneNav);

// Dock magnify: icons near the mouse grow, like a Mac dock
(function setupDockMagnify() {
    const dock = document.getElementById('app-dock');
    if (!dock) return;
    const items = Array.from(dock.querySelectorAll('.dock-item'));
    let centers = [];

    const reset = () => items.forEach(item => item.style.setProperty('--mag', '1'));
    dock.addEventListener('mouseenter', () => {
        // Measure while everything is at normal size, so growing icons don't shift the targets
        centers = items.map(item => {
            const r = item.getBoundingClientRect();
            return r.left + r.width / 2;
        });
    });
    dock.addEventListener('mousemove', (e) => {
        if (phoneNav.matches || reducedMotion.matches || !centers.length) return;
        items.forEach((item, i) => {
            const distance = Math.abs(e.clientX - centers[i]);
            const mag = 1 + 0.4 * Math.max(0, 1 - distance / 120);
            item.style.setProperty('--mag', mag.toFixed(3));
        });
    });
    dock.addEventListener('mouseleave', reset);
    phoneNav.addEventListener('change', reset);
})();

// Top bar turns frosted once the page scrolls
window.addEventListener('scroll', () => {
    document.querySelector('.app-topbar')?.classList.toggle('scrolled', window.scrollY > 8);
}, { passive: true });

// --- Date & Day Order Math ---
// currentDayOrder belongs to the last full school day on or before lastUpdatedDate.
// Weekends and holidays have no Day Order and are skipped when counting.
// Half days use their own extra Day Order (one after the last, e.g. Day Order 7 with 6 days) and
// are skipped when counting too, so the normal Day Orders carry on where they left off.
function getHoliday(date) {
    return (appState.holidays || {})[formatDateString(date)];
}

function isSchoolDay(date) {
    const dow = date.getDay(); // 0 is Sunday, 6 is Saturday
    return dow !== 0 && dow !== 6 && getHoliday(date) === undefined;
}

function isHalfDay(date) {
    return isSchoolDay(date) && !!(appState.halfdayDates || {})[formatDateString(date)];
}

// A full school day: it takes the next Day Order in the cycle
function countsInRotation(date) {
    return isSchoolDay(date) && !isHalfDay(date);
}

function halfDayOrder() {
    return (parseInt(appState.settings.totalDays) || 6) + 1;
}

// Where a Day Order's timetable and uniform are kept ('half' for the half-day Day Order)
function dayKey(dayOrder) {
    return dayOrder > (parseInt(appState.settings.totalDays) || 6) ? 'half' : dayOrder;
}

function dayOrderLabel(dayOrder) {
    return dayKey(dayOrder) === 'half' ? `Day Order ${dayOrder} (half day)` : `Day Order ${dayOrder}`;
}

// After a past date (or today) gains or loses its place in the Day Order cycle, shift the stored
// Day Order so the days after it stay right. Future dates shift on their own.
function shiftDayOrderAfterChange(day, wasCounted) {
    const lastDate = new Date(appState.settings.lastUpdatedDate);
    lastDate.setHours(0, 0, 0, 0);
    const counted = countsInRotation(day);
    if (day <= lastDate && wasCounted !== counted) {
        const total = parseInt(appState.settings.totalDays) || 6;
        const current = parseInt(appState.settings.currentDayOrder) || 1;
        const step = counted ? 1 : -1;
        appState.settings.currentDayOrder = ((current - 1 + step + total) % total) + 1;
    }
}

function updateDayOrderIfNeeded() {
    if (!appState.settings.lastUpdatedDate) {
        appState.settings.lastUpdatedDate = new Date().toDateString();
        return true;
    }
    
    let lastDate = new Date(appState.settings.lastUpdatedDate);
    let today = new Date();
    
    // Normalize to midnight
    lastDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    
    // Only start tracking from June 1st, 2026
    let startTrackingDate = new Date('2026-06-01');
    startTrackingDate.setHours(0, 0, 0, 0);
    
    let upgraded = false;
    if (lastDate < startTrackingDate) {
        lastDate = startTrackingDate;
        upgraded = true;
    }
    
    if (today > lastDate) {
        let temp = new Date(lastDate);
        let weekdays = 0;
        while (temp < today) {
            temp.setDate(temp.getDate() + 1);
            if (countsInRotation(temp)) {
                weekdays++;
            }
        }
        
        if (weekdays > 0) {
            let current = parseInt(appState.settings.currentDayOrder) || 1;
            let total = parseInt(appState.settings.totalDays) || 6;
            let newDay = ((current - 1 + weekdays) % total) + 1;
            appState.settings.currentDayOrder = newDay;
        }
        
        appState.settings.lastUpdatedDate = today.toDateString();
        return true;
    } else if (today < lastDate) {
        // Clock was moved back or timezone change, just sync date to today without changing day order
        appState.settings.lastUpdatedDate = today.toDateString();
        return true;
    } else if (upgraded) {
        appState.settings.lastUpdatedDate = today.toDateString();
        return true;
    }
    return false;
}

// Before this hour on a school day, the dashboard plans for today (it's still time to pack and get
// dressed); from this hour on, it plans for the next school day
const PLAN_TODAY_UNTIL_HOUR = 8;

// The day the dashboard plans for: today before 8 AM on a school day, otherwise the next school day
function getPlanningDay(now = new Date()) {
    const today = new Date(now);
    today.setHours(0, 0, 0, 0);
    if (now.getHours() < PLAN_TODAY_UNTIL_HOUR && isSchoolDay(today)) return { date: today, isToday: true };
    return { date: getNextSchoolDay(now), isToday: false };
}

// The next school day after today (skips weekends and holidays)
function getNextSchoolDay(now = new Date()) {
    const date = new Date(now);
    date.setHours(0, 0, 0, 0);
    for (let i = 0; i < 366; i++) {
        date.setDate(date.getDate() + 1);
        if (isSchoolDay(date)) return date;
    }
    return date;
}

// Add (name = string) or remove (name = null) a holiday. Every school day after it shifts by one.
// Future dates shift automatically; for today or a past date, the stored Day Order is shifted too.
function setHoliday(date, name) {
    if (!appState.holidays) appState.holidays = {};
    const day = new Date(date);
    day.setHours(0, 0, 0, 0);
    const key = formatDateString(day);
    const wasCounted = countsInRotation(day);
    if (name === null) {
        delete appState.holidays[key];
    } else {
        appState.holidays[key] = name;
        if (appState.halfdayDates) delete appState.halfdayDates[key]; // a holiday isn't a half day too
    }
    shiftDayOrderAfterChange(day, wasCounted);
    saveState();
}

// Mark (on = true) or unmark a school day as a half day. It gets the half-day Day Order, and the
// normal Day Orders after it carry on as if it weren't there.
function setHalfDay(date, on) {
    if (!appState.halfdayDates) appState.halfdayDates = {};
    const day = new Date(date);
    day.setHours(0, 0, 0, 0);
    const key = formatDateString(day);
    const wasCounted = countsInRotation(day);
    if (on) appState.halfdayDates[key] = true;
    else delete appState.halfdayDates[key];
    shiftDayOrderAfterChange(day, wasCounted);
    saveState();
}

// Add (name = string) or remove (name = null) a school occasion, e.g. Sports Day.
// You get a reminder the day before it.
function setOccasion(date, name) {
    if (!appState.occasions) appState.occasions = {};
    const key = formatDateString(date);
    if (name) appState.occasions[key] = name.slice(0, 60);
    else delete appState.occasions[key];
    saveState();
}

// Your own occasion on this date (the one you can remove)
function getOwnOccasion(date) {
    return (appState.occasions || {})[formatDateString(date)];
}

// Every occasion on this date: yours, and your classes' (classes.js), e.g.
// [{ name: "Sports Day", className: "10 A" }, { name: "Birthday party" }]
function getOccasions(date) {
    const list = [];
    const own = getOwnOccasion(date);
    if (own) list.push({ name: own });
    if (window.Classes?.occasionsOn) list.push(...Classes.occasionsOn(formatDateString(date)));
    return list;
}

// All of them as one line, e.g. "Sports Day (10 A), Birthday party"
function getOccasion(date) {
    const list = getOccasions(date);
    return list.length ? list.map(o => (o.className ? `${o.name} (${o.className})` : o.name)).join(', ') : undefined;
}

// --- Exam countdown ---
// Exams you add show on the dashboard with the days left, and a ring that fills up from the
// day you added it to the exam day. Exams disappear the day after.
function upcomingExams() {
    const today = formatDateString(new Date());
    return (appState.exams || []).filter(e => e.date >= today).sort((a, b) => a.date.localeCompare(b.date));
}

// "Chemistry test", or "Chemistry · Revision Exam 3" for exams from a timetable
function examTitle(exam) {
    if (exam.name) return `${exam.subject} ${exam.name}`.trim();
    if (exam.series) return `${exam.subject} · ${exam.series}`;
    return `${exam.subject} exam`;
}

function examsOn(date) {
    const key = formatDateString(date);
    return (appState.exams || []).filter(e => e.date === key);
}

// Exams that ended more than a month ago are tidied away; recent ones stay so a finished
// exam series can still be looked back on
function keepRecentExams() {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - 30);
    const oldest = formatDateString(cutoff);
    return (appState.exams || []).filter(e => e.date >= oldest);
}

// exams: [{ subject, date, name?, time?, portions?, series? }]
function addExams(exams) {
    const today = formatDateString(new Date());
    const stamp = Date.now();
    appState.exams = keepRecentExams();
    exams.forEach((exam, i) => {
        appState.exams.push({
            id: `ex_${stamp}_${i}`,
            subject: String(exam.subject || '').trim().slice(0, 40),
            name: String(exam.name || '').trim().slice(0, 40),
            date: exam.date,
            time: String(exam.time || '').trim().slice(0, 30),
            portions: String(exam.portions || '').trim().slice(0, 200),
            series: String(exam.series || '').trim().slice(0, 40),
            addedOn: today
        });
    });
    saveState();
}

function removeExam(id) {
    appState.exams = (appState.exams || []).filter(e => e.id !== id);
    saveState();
}

function renderExams() {
    updateExamModeBar();
    const list = document.getElementById('dash-exam-list');
    if (!list) return;
    const exams = upcomingExams().slice(0, 4); // the next few; the Exams page has the rest
    if (exams.length === 0) {
        list.innerHTML = '<li class="empty-state">No exams coming up. Add them on the Exams page, or upload your exam timetable there.</li>';
        return;
    }
    const today = parseDay(formatDateString(new Date()));
    const dayMs = 1000 * 60 * 60 * 24;
    const r = 26;
    const circumference = 2 * Math.PI * r;
    list.innerHTML = exams.map(exam => {
        const daysLeft = Math.round((parseDay(exam.date) - today) / dayMs);
        const total = Math.max(1, Math.round((parseDay(exam.date) - parseDay(exam.addedOn || exam.date)) / dayMs));
        const filled = Math.min(1, Math.max(0.04, 1 - daysLeft / total));
        const when = daysLeft === 0 ? 'Today' : daysLeft === 1 ? 'Tomorrow' : `in ${daysLeft} days`;
        const soon = daysLeft <= 3 ? ' soon' : '';
        return `
            <li class="exam-item${soon}">
                <span class="exam-ring" aria-hidden="true">
                    <svg viewBox="0 0 64 64" width="64" height="64">
                        <circle class="exam-ring-track" cx="32" cy="32" r="${r}"/>
                        <circle class="exam-ring-fill" cx="32" cy="32" r="${r}" stroke-dasharray="${circumference.toFixed(1)}" stroke-dashoffset="${(circumference * (1 - filled)).toFixed(1)}"/>
                    </svg>
                    <span class="exam-ring-days">${daysLeft === 0 ? '!' : daysLeft}</span>
                </span>
                <span class="exam-text">
                    <strong>${escapeHTML(examTitle(exam))}</strong>
                    <span>${when} · ${parseDay(exam.date).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' })}</span>
                </span>
            </li>`;
    }).join('');
}

document.getElementById('dash-exams-open')?.addEventListener('click', () => {
    document.querySelector('.dock-item[data-tab="exams"]')?.click();
});

// --- Exams page and exam timetables ---
// The Exams page groups exams by series ("Revision Exam 3"). A timetable photo or PDF is read
// (the PDF's own text when it has some, otherwise OCR), turned into exams by the AI helper (or,
// without an AI key, by a simpler reader that looks for dates and subject names), and shown in
// a table to check and fix before anything is added.
const EXAM_SUBJECT_WORDS = [...SUBJECT_LIST.filter(s => !['Sixth Subject', 'Library'].includes(s)),
    'Maths', 'Math', 'Science', 'Social Studies', 'SST', 'Computer Science', 'Computer Applications',
    'Information Technology', 'Economics', 'Accountancy', 'Business Studies', 'Geography', 'History',
    'Civics', 'EVS', 'Physical Education', 'Malayalam', 'Telugu', 'Kannada', 'Urdu', 'German', 'Spanish', 'Art'];
const EXAM_SUBJECT_ALIASES = { maths: 'Mathematics', math: 'Mathematics', sst: 'Social Science', 'social studies': 'Social Science', sci: 'Science' };
const SCIENCES = ['Physics', 'Chemistry', 'Biology'];

// The subjects to pick from for an exam or marks. Up to Class 10, Science is one paper, so it takes the place of
// Physics, Chemistry and Biology. Classes 11 and 12 write them separately. ("11th Grade", "Grade 12" and "12 A" all count)
function examSubjects() {
    const list = SUBJECT_LIST.filter(s => s !== 'Sixth Subject');
    if (/\b(11|12|xi|xii)(th)?\b/i.test(appState.user?.class || '')) return list;
    return [list[0], 'Science', ...list.slice(1).filter(s => !SCIENCES.includes(s))];
}
const MONTH_INDEX = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, sept: 8, oct: 9, nov: 10, dec: 11 };

// "maths" -> "Mathematics", "CHEMISTRY" -> "Chemistry", unknown names keep their own spelling
function normaliseExamSubject(raw) {
    const text = String(raw || '').replace(/\s+/g, ' ').trim();
    const lower = text.toLowerCase();
    if (EXAM_SUBJECT_ALIASES[lower]) return EXAM_SUBJECT_ALIASES[lower];
    const known = [...SUBJECT_LIST, ...EXAM_SUBJECT_WORDS].find(s => s.toLowerCase() === lower);
    if (known) return known;
    return text.replace(/\b([a-z])/g, c => c.toUpperCase());
}

// A day and month with no year means the next one from about two months ago on, so a
// timetable for January read in December lands in the right year
function examDateFrom(day, month, year) {
    if (!(day >= 1 && day <= 31 && month >= 0 && month <= 11)) return null;
    let y = year;
    if (y && y < 100) y += 2000;
    if (!y) {
        const recent = new Date();
        recent.setDate(recent.getDate() - 60);
        y = new Date().getFullYear();
        if (new Date(y, month, day) < recent) y += 1;
    }
    const date = new Date(y, month, day);
    if (date.getMonth() !== month) return null; // 31 Feb and the like
    return formatDateString(date);
}

function findDateInLine(line) {
    // "9 Nov 2026", "10th November", "Nov 9"
    let m = /\b(\d{1,2})(?:st|nd|rd|th)?[\s-]*(jan|feb|mar|apr|may|jun|jul|aug|sept?|oct|nov|dec)[a-z]*\.?,?\s*(\d{4})?/i.exec(line);
    if (m) return examDateFrom(+m[1], MONTH_INDEX[m[2].toLowerCase()], m[3] ? +m[3] : 0);
    m = /\b(jan|feb|mar|apr|may|jun|jul|aug|sept?|oct|nov|dec)[a-z]*\.?\s+(\d{1,2})(?:st|nd|rd|th)?\b,?\s*(\d{4})?/i.exec(line);
    if (m) return examDateFrom(+m[2], MONTH_INDEX[m[1].toLowerCase()], m[3] ? +m[3] : 0);
    // "02/11/2026", "06-11-26", "03.11" (Indian timetables put the day first). Without a year
    // only / and . count, so portions like "Ch 1-4" and times like "9.30 a.m." aren't dates.
    for (const n of line.matchAll(/\b(\d{1,2})([./-])(\d{1,2})(?:\2(\d{2,4}))?\b(?!\s*(?:am|pm|a\.m|p\.m))/gi)) {
        if (!n[4] && n[2] === '-') continue;
        const date = examDateFrom(+n[1], +n[3] - 1, n[4] ? +n[4] : 0);
        if (date) return date;
    }
    return null;
}

function findSubjectInLine(line) {
    // "Science (Physics, Chemistry, Biology)" is one Science exam
    const plain = line.replace(/\b(?:computer|social|political|home|data)\s+science\b/gi, '');
    if (SCIENCES.filter(s => new RegExp(s, 'i').test(line)).length > 1 || /\bscience\b/i.test(plain)) return 'Science';
    // Longest names first, so "Computer Science" wins over "Science"
    const words = [...EXAM_SUBJECT_WORDS].sort((a, b) => b.length - a.length);
    const hit = words.find(s => new RegExp(`(^|[^a-z])${s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}([^a-z]|$)`, 'i').test(line));
    return hit ? normaliseExamSubject(hit) : '';
}

// "9:00", "9.00 a.m.", "9.00 a.m. to 11.30 a.m." (a plain "03.11" is part of a date, not a time)
function findTimeInLine(line) {
    const clock = String.raw`\d{1,2}[:.]\d{2}(?![./-]\d)\s*(?:(?:am|pm|a\.m|p\.m)\.?)?`;
    const range = new RegExp(String.raw`\b${clock}\s*(?:-|–|to)\s*${clock}`, 'i').exec(line);
    if (range) return range[0].replace(/\s+/g, ' ').trim();
    const single = /\b\d{1,2}(?::\d{2}(?![./-]\d)\s*(?:am|pm|a\.m\.?|p\.m\.?)?|\.\d{2}\s*(?:am|pm|a\.m\.?|p\.m\.?))/i.exec(line);
    return single ? single[0].replace(/\s+/g, ' ').trim() : '';
}

// Without AI: pair each date with the subject on the same line, or on the line next to it
// (OCR often splits a table row in two)
function parseExamTimetableLocally(text) {
    const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
    const exams = [];
    const used = new Set();
    // A "Timing: 9.00 a.m. to 11.30 a.m." line above the table is the time of every exam
    const timingLine = lines.find(l => /timing|time\s*:/i.test(l) && !findDateInLine(l));
    const sharedTime = timingLine ? findTimeInLine(timingLine) : '';
    lines.forEach((line, i) => {
        const date = findDateInLine(line);
        if (!date) return;
        let subject = findSubjectInLine(line.replace(/\b\d{1,2}[./-]\d{1,2}([./-]\d{2,4})?\b/, ''));
        let subjectLine = i;
        for (const j of [i + 1, i - 1]) {
            if (subject || j < 0 || j >= lines.length || used.has(j) || findDateInLine(lines[j])) continue;
            subject = findSubjectInLine(lines[j]);
            subjectLine = j;
        }
        if (!subject) return;
        used.add(i);
        used.add(subjectLine);
        exams.push({ subject, date, time: findTimeInLine(line) || findTimeInLine(lines[subjectLine]) || sharedTime, portions: '' });
    });
    return exams;
}

// With AI: the helper reads the messy text and answers with the exams as JSON
async function parseExamTimetableWithAI(text) {
    const today = formatDateString(new Date());
    const reply = await callGroq(
        `Today is ${today}. Below is the text of a school exam timetable, read from a photo or PDF, so it may have reading mistakes.\n` +
        `List every exam in it. Use these subject names when one fits: ${examSubjects().join(', ')}. ` +
        'A Science exam is one exam called Science, even if its portions name physics, chemistry and biology. Write Physics, Chemistry or Biology only if the timetable gives that subject its own exam. ' +
        'Dates are usually day first (12/11 is 12 November). If a date has no year, use the next such date from about two months ago on. ' +
        'Leave out holidays and study leave days. Keep portions/syllabus short (under 150 characters) or empty.\n' +
        'Answer with JSON only, no other words, in exactly this shape:\n' +
        '{"exams":[{"subject":"Chemistry","date":"YYYY-MM-DD","time":"9:00-11:30","portions":"Ch 1-3"}]}\n\n' +
        `Timetable text:\n${text.slice(0, 6000)}`,
        'You turn school exam timetables into JSON. You only ever answer with valid JSON.'
    );
    const start = reply.indexOf('{');
    const end = reply.lastIndexOf('}');
    if (start === -1 || end <= start) throw new Error(reply.slice(0, 120));
    const data = JSON.parse(reply.slice(start, end + 1));
    return (Array.isArray(data.exams) ? data.exams : [])
        .filter(e => e && /^\d{4}-\d{2}-\d{2}$/.test(e.date) && String(e.subject || '').trim())
        .map(e => ({ subject: normaliseExamSubject(e.subject), date: e.date, time: String(e.time || ''), portions: String(e.portions || '') }));
}

// Timetables are tables: the grid lines confuse the normal OCR layout, so read them enlarged
// (about 2000 px) in "one column of lines" mode (measured: 7 of 7 exams found, 0 the default way)
// A class timetable, once straightened and its lines wiped (see removeTableLines), reads best as
// one block (measured on 6 test pictures, flat and tilted up to 5 degrees: 300 of 300 periods)
async function createTimetableOcrWorker(mode = '4') {
    const worker = await Tesseract.createWorker('eng');
    await worker.setParameters({ tessedit_pageseg_mode: mode, preserve_interword_spaces: '1' });
    return worker;
}

async function imageFileToCanvas(file) {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(3, Math.max(1, 2000 / Math.max(bitmap.width, bitmap.height)));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    return canvas;
}

// Class timetables are full grids, and their lines hide most of the words from the OCR
// (measured: 0 of 52 periods found). Wiping long straight dark lines first fixes that (52 of 52,
// also on a tilted, grey phone-style photo): a line may drift a few pixels, so look in a band.
function removeTableLines(canvas) {
    const ctx = canvas.getContext('2d');
    const { width: w, height: h } = canvas;
    const image = ctx.getImageData(0, 0, w, h);
    const px = image.data;
    let sum = 0;
    let samples = 0;
    for (let i = 0; i < w * h; i += 7, samples++) sum += px[i * 4] + px[i * 4 + 1] + px[i * 4 + 2];
    // Clearly darker than the paper (even grey paper)
    const paper = sum / samples / 3;
    const dark = new Uint8Array(w * h);
    for (let i = 0; i < w * h; i++) dark[i] = (px[i * 4] + px[i * 4 + 1] + px[i * 4 + 2]) / 3 < paper * 0.7 ? 1 : 0;
    // The picture is straightened first, so a line drifts at most a pixel. A line also has to be
    // longer than a cell: a long word between two cell borders mustn't count as one.
    const band = 1;
    const minRun = Math.round(Math.min(w, h) * 0.25);
    const wipe = new Uint8Array(w * h);
    const darkNear = (x, y, dx, dy) => {
        for (let k = -band; k <= band; k++) {
            const xx = x + dx * k;
            const yy = y + dy * k;
            if (xx >= 0 && yy >= 0 && xx < w && yy < h && dark[yy * w + xx]) return true;
        }
        return false;
    };
    for (let y = 0; y < h; y += 2) {
        let run = 0;
        for (let x = 0; x <= w; x++) {
            if (x < w && darkNear(x, y, 0, 1)) { run++; continue; }
            if (run >= minRun) {
                for (let k = x - run; k < x; k++) {
                    for (let b = -band; b <= band; b++) if (y + b >= 0 && y + b < h) wipe[(y + b) * w + k] = 1;
                }
            }
            run = 0;
        }
    }
    for (let x = 0; x < w; x += 2) {
        let run = 0;
        for (let y = 0; y <= h; y++) {
            if (y < h && darkNear(x, y, 1, 0)) { run++; continue; }
            if (run >= minRun) {
                for (let k = y - run; k < y; k++) {
                    for (let b = -band; b <= band; b++) if (x + b >= 0 && x + b < w) wipe[k * w + x + b] = 1;
                }
            }
            run = 0;
        }
    }
    // Along a line, clear its faint, blurry edges too (lines in a phone photo are grey, not black)
    const edge = 2;
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            if (!wipe[y * w + x]) continue;
            for (let dy = -edge; dy <= edge; dy++) {
                for (let dx = -edge; dx <= edge; dx++) {
                    const xx = x + dx;
                    const yy = y + dy;
                    if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
                    const i = (yy * w + xx) * 4;
                    if ((px[i] + px[i + 1] + px[i + 2]) / 3 < paper * 0.93) px[i] = px[i + 1] = px[i + 2] = 255;
                }
            }
        }
    }
    ctx.putImageData(image, 0, 0);
    return canvas;
}

// A photo taken at a slight angle: find the tilt (the angle where the table's rows line up best,
// up to 6 degrees either way) and turn the picture straight, so its lines can be wiped
function straightenTable(canvas) {
    const tilt = findTableTilt(canvas);
    if (Math.abs(tilt) < 0.3) return canvas;
    const out = document.createElement('canvas');
    out.width = canvas.width;
    out.height = canvas.height;
    const ctx = out.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.translate(out.width / 2, out.height / 2);
    ctx.rotate(-tilt * Math.PI / 180);
    ctx.drawImage(canvas, -canvas.width / 2, -canvas.height / 2);
    return out;
}

// The tilt in degrees (clockwise is positive)
function findTableTilt(canvas) {
    const scale = Math.min(1, 600 / canvas.width);
    const w = Math.round(canvas.width * scale);
    const h = Math.round(canvas.height * scale);
    const small = document.createElement('canvas');
    small.width = w;
    small.height = h;
    const sctx = small.getContext('2d');
    sctx.drawImage(canvas, 0, 0, w, h);
    const px = sctx.getImageData(0, 0, w, h).data;
    let sum = 0;
    for (let i = 0; i < w * h; i++) sum += px[i * 4] + px[i * 4 + 1] + px[i * 4 + 2];
    const limit = (sum / (w * h) / 3) * 0.6;
    const darkPoints = [];
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            const i = (y * w + x) * 4;
            if ((px[i] + px[i + 1] + px[i + 2]) / 3 < limit) darkPoints.push(x, y);
        }
    }
    let best = 0;
    let bestScore = -1;
    for (let deg = -6; deg <= 6.001; deg += 0.25) {
        const slope = Math.tan(deg * Math.PI / 180);
        const rows = new Float64Array(h * 2 + w);
        for (let p = 0; p < darkPoints.length; p += 2) rows[Math.round(darkPoints[p + 1] - darkPoints[p] * slope) + w] += 1;
        let score = 0;
        for (const r of rows) score += r * r; // straight lines make tall, narrow peaks
        if (score > bestScore) {
            bestScore = score;
            best = deg;
        }
    }
    return best;
}

// OCR sometimes reads a table column by column. Put the words back into rows by where they
// are on the page (the picture is straight by now): words at about the same height are one row.
function wordsToRows(words) {
    const items = words
        .filter(w => w.text.trim())
        .map(w => ({ text: w.text.trim(), x: w.bbox.x0, y: (w.bbox.y0 + w.bbox.y1) / 2, h: w.bbox.y1 - w.bbox.y0 }))
        .sort((a, b) => a.y - b.y);
    if (!items.length) return '';
    const heights = items.map(i => i.h).sort((a, b) => a - b);
    const near = heights[Math.floor(heights.length / 2)] * 0.6;
    const rows = [];
    items.forEach(item => {
        const row = rows[rows.length - 1];
        if (row && Math.abs(item.y - row.y) <= near) {
            row.words.push(item);
            row.y = row.words.reduce((s, w) => s + w.y, 0) / row.words.length;
        } else {
            rows.push({ y: item.y, words: [item] });
        }
    });
    return rows.map(r => r.words.sort((a, b) => a.x - b.x).map(w => w.text).join('  ')).join('\n');
}

function scaledCanvas(canvas, longest) {
    const scale = Math.min(1, longest / Math.max(canvas.width, canvas.height));
    if (scale === 1) return canvas;
    const out = document.createElement('canvas');
    out.width = Math.round(canvas.width * scale);
    out.height = Math.round(canvas.height * scale);
    out.getContext('2d').drawImage(canvas, 0, 0, out.width, out.height);
    return out;
}

// Turn by a quarter turn (90), half (180) or three quarters (270), clockwise
function rotateCanvas(canvas, turn) {
    const out = document.createElement('canvas');
    const sideways = turn === 90 || turn === 270;
    out.width = sideways ? canvas.height : canvas.width;
    out.height = sideways ? canvas.width : canvas.height;
    const ctx = out.getContext('2d');
    ctx.translate(out.width / 2, out.height / 2);
    ctx.rotate(turn * Math.PI / 180);
    ctx.drawImage(canvas, -canvas.width / 2, -canvas.height / 2);
    return out;
}

// A timetable in a book is often photographed sideways. OCR only reads upright writing, so try
// each way up (on a small copy) and keep the one with the most clearly read words.
async function turnUpright(canvas, worker) {
    // A cleaned-up copy: grid lines and grey paper hide words from the OCR (a straight photo
    // scored 3 words without this, so every way up had to be tried)
    const copy = document.createElement('canvas');
    const small = scaledCanvas(canvas, 1200);
    copy.width = small.width;
    copy.height = small.height;
    copy.getContext('2d').drawImage(small, 0, 0);
    const clean = removeTableLines(binarizeForOcr(copy));
    const score = async c => {
        const { data } = await worker.recognize(c);
        return (data.words || []).filter(w => w.confidence > 60 && /[a-z]{3,}/i.test(w.text)).length;
    };
    let best = { turn: 0, score: await score(clean) };
    if (best.score < 12) {
        for (const turn of [90, 270, 180]) {
            const s = await score(rotateCanvas(clean, turn));
            if (s > best.score) best = { turn, score: s };
        }
    }
    return best.turn ? rotateCanvas(canvas, best.turn) : canvas;
}

// Black writing on white, whatever the photo: each pixel is compared with the area around it, so
// coloured or grey cells, shadows, pen ink and dark-mode screenshots all come out clean.
// (Coloured cells hid the "Day 1" labels from the OCR.)
function binarizeForOcr(canvas) {
    const ctx = canvas.getContext('2d');
    const { width: w, height: h } = canvas;
    const image = ctx.getImageData(0, 0, w, h);
    const px = image.data;
    const gray = new Float32Array(w * h);
    let total = 0;
    for (let i = 0; i < w * h; i++) {
        gray[i] = 0.299 * px[i * 4] + 0.587 * px[i * 4 + 1] + 0.114 * px[i * 4 + 2];
        total += gray[i];
    }
    if (total / (w * h) < 110) for (let i = 0; i < w * h; i++) gray[i] = 255 - gray[i]; // light writing on dark
    const W = w + 1;
    const sums = new Float64Array(W * (h + 1));
    for (let y = 0; y < h; y++) {
        let row = 0;
        for (let x = 0; x < w; x++) {
            row += gray[y * w + x];
            sums[(y + 1) * W + x + 1] = sums[y * W + x + 1] + row;
        }
    }
    const r = Math.max(8, Math.round(Math.max(w, h) / 60));
    for (let y = 0; y < h; y++) {
        const y0 = Math.max(0, y - r);
        const y1 = Math.min(h, y + r + 1);
        for (let x = 0; x < w; x++) {
            const x0 = Math.max(0, x - r);
            const x1 = Math.min(w, x + r + 1);
            const mean = (sums[y1 * W + x1] - sums[y0 * W + x1] - sums[y1 * W + x0] + sums[y0 * W + x0]) / ((x1 - x0) * (y1 - y0));
            const v = gray[y * w + x];
            // In a dark cell (like a navy header), the writing is the light part
            const ink = mean < 100 ? v > mean * 1.15 + 12 : v < mean * 0.85 && mean - v > 12;
            const i = (y * w + x) * 4;
            px[i] = px[i + 1] = px[i + 2] = ink ? 0 : 255;
        }
    }
    ctx.putImageData(image, 0, 0);
    return canvas;
}

// options.grid: a class timetable (a full table): turn it upright, straighten it, clean it up and
// wipe the table lines first, then read it row by row
async function readExamTimetableText(file, status, options = {}) {
    const prepare = async (canvas, worker) => {
        if (!options.grid) return canvas;
        const upright = await turnUpright(scaledCanvas(canvas, 2400), worker); // a 4000 px photo needn't be that big
        return removeTableLines(binarizeForOcr(straightenTable(upright)));
    };
    const ocrMode = options.grid ? '6' : '4';
    const ocr = async (worker, canvas) => {
        const { data } = await worker.recognize(await prepare(canvas, worker));
        return cleanOcrText(options.grid && data.words?.length ? wordsToRows(data.words) : data.text);
    };
    if (isPdfFile(file)) {
        if (file.size > PDF_MAX_FILE_MB * 1024 * 1024) throw new Error(`That PDF is too big. Pick one under ${PDF_MAX_FILE_MB} MB.`);
        const pdfjsLib = await loadPdfJs();
        const pdf = await pdfjsLib.getDocument({
            data: new Uint8Array(await file.arrayBuffer()),
            isEvalSupported: false, // never run code from inside a PDF
            cMapUrl: PDFJS_BASE + 'cmaps/',
            cMapPacked: true,
            standardFontDataUrl: PDFJS_BASE + 'standard_fonts/'
        }).promise;
        const pages = [];
        let worker = null;
        try {
            for (let p = 1; p <= Math.min(pdf.numPages, 5); p++) {
                status(`Reading page ${p} of ${Math.min(pdf.numPages, 5)}...`);
                const page = await pdf.getPage(p);
                const content = await page.getTextContent();
                // Keep each table row on its own line
                const rows = new Map();
                content.items.forEach(item => {
                    const y = Math.round(item.transform[5] / 4);
                    rows.set(y, `${rows.get(y) || ''} ${item.str}`);
                });
                let text = [...rows.entries()].sort((a, b) => b[0] - a[0]).map(r => r[1].trim()).join('\n');
                if ((text.match(/[A-Za-z]/g) || []).length < 30) {
                    // A scanned PDF: no saved words, so read the picture
                    worker = worker || await createTimetableOcrWorker(ocrMode);
                    text = await ocr(worker, await renderPdfPage(pdf, p));
                }
                pages.push(text);
            }
        } finally {
            if (worker) await worker.terminate();
            pdf.destroy();
        }
        return pages.join('\n');
    }
    if (!file.type.startsWith('image/')) throw new Error('Pick a photo or a PDF of the timetable.');
    status('Reading the photo... (this takes a few seconds)');
    const worker = await createTimetableOcrWorker(ocrMode);
    try {
        return await ocr(worker, await imageFileToCanvas(file));
    } finally {
        await worker.terminate();
    }
}

let examReviewSeries = '';

function examReviewRowHtml(exam = {}) {
    return `
        <li class="exam-review-row">
            <input type="text" class="er-subject" maxlength="40" value="${escapeHTML(exam.subject || '')}" placeholder="Subject" aria-label="Subject" list="exam-subject-names">
            <input type="date" class="er-date" value="${escapeHTML(exam.date || '')}" aria-label="Date">
            <input type="text" class="er-time" maxlength="30" value="${escapeHTML(exam.time || '')}" placeholder="Time" aria-label="Time">
            <input type="text" class="er-portions" maxlength="200" value="${escapeHTML(exam.portions || '')}" placeholder="Portions" aria-label="Portions">
            <button type="button" class="exam-remove er-remove" aria-label="Remove this row" title="Remove">×</button>
        </li>`;
}

function showExamReview(exams, series) {
    examReviewSeries = series;
    const list = document.getElementById('exam-review-list');
    list.innerHTML = exams.map(examReviewRowHtml).join('');
    if (!exams.length) list.innerHTML = examReviewRowHtml();
    document.getElementById('exam-review').hidden = false;
}

function closeExamReview() {
    document.getElementById('exam-review').hidden = true;
    document.getElementById('exam-review-list').innerHTML = '';
}

function setExamTimetableStatus(text, isError = false) {
    const el = document.getElementById('exam-tt-status');
    el.hidden = !text;
    el.innerText = text;
    el.classList.toggle('error', isError);
}

document.getElementById('exam-tt-file')?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    e.target.value = ''; // the same file can be picked again
    if (file) readExamTimetableFile(file);
});

// Read a timetable photo/PDF into the review table (from the file box, or imported from a chat)
async function readExamTimetableFile(file) {
    const series = document.getElementById('exam-tt-series').value.trim();
    closeExamReview();
    const label = document.querySelector('.exam-file-btn');
    label.classList.add('busy');
    try {
        setExamTimetableStatus('Opening the timetable...');
        const text = await readExamTimetableText(file, setExamTimetableStatus);
        if (!text.trim()) throw new Error('No writing was found in it. Try a clearer photo.');
        let exams = [];
        let usedAI = false;
        if (await aiAvailable()) {
            setExamTimetableStatus('Working out the exams with the AI helper...');
            try {
                exams = await parseExamTimetableWithAI(text);
                usedAI = true;
            } catch (err) {
                console.warn('AI could not read the timetable, using the simple reader:', err.message);
            }
        }
        if (!usedAI) exams = parseExamTimetableLocally(text);
        exams.sort((a, b) => a.date.localeCompare(b.date));
        showExamReview(exams, series);
        setExamTimetableStatus(exams.length
            ? `Found ${exams.length} exam${exams.length === 1 ? '' : 's'}. Check the subjects and dates, fix anything wrong, then press "Add these exams".`
            : `Couldn't find the exams in it${usedAI ? '' : ' (adding an AI key in Settings helps with messy timetables)'}. You can type them in below.`, !exams.length);
    } catch (err) {
        setExamTimetableStatus(`Couldn't read that timetable: ${err.message}`, true);
    } finally {
        label.classList.remove('busy');
    }
}

document.getElementById('exam-review-list')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.er-remove');
    if (btn) btn.closest('li').remove();
});

document.getElementById('exam-review-add-row')?.addEventListener('click', () => {
    document.getElementById('exam-review-list').insertAdjacentHTML('beforeend', examReviewRowHtml());
});

document.getElementById('exam-review-cancel')?.addEventListener('click', () => {
    closeExamReview();
    setExamTimetableStatus('');
});

document.getElementById('exam-review-save')?.addEventListener('click', () => {
    const rows = [...document.querySelectorAll('#exam-review-list .exam-review-row')];
    const exams = [];
    let problem = '';
    rows.forEach(row => {
        const subject = row.querySelector('.er-subject').value.trim();
        const date = row.querySelector('.er-date').value;
        if (!subject && !date) return; // an empty row
        if (!subject || !date) {
            problem = 'Every row needs a subject and a date (or remove the row with ×).';
            row.classList.add('shake-error');
            setTimeout(() => row.classList.remove('shake-error'), 600);
            return;
        }
        exams.push({
            subject: normaliseExamSubject(subject), date,
            time: row.querySelector('.er-time').value, portions: row.querySelector('.er-portions').value,
            series: examReviewSeries || document.getElementById('exam-tt-series').value.trim()
        });
    });
    if (problem) {
        alert(problem);
        return;
    }
    if (!exams.length) {
        alert('There are no exams to add.');
        return;
    }
    addExams(exams);
    closeExamReview();
    setExamTimetableStatus(`Added ${exams.length} exam${exams.length === 1 ? '' : 's'}.`);
});

document.getElementById('exam-page-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const subject = document.getElementById('exam-page-subject').value.trim();
    const date = document.getElementById('exam-page-date').value;
    if (!subject || !date) {
        alert('Type the subject and pick the date.');
        return;
    }
    addExams([{
        subject: normaliseExamSubject(subject), date,
        series: document.getElementById('exam-page-series').value,
        time: document.getElementById('exam-page-time').value,
        portions: document.getElementById('exam-page-portions').value
    }]);
    ['exam-page-subject', 'exam-page-date', 'exam-page-time', 'exam-page-portions'].forEach(id => { document.getElementById(id).value = ''; });
});

function renderExamsPage() {
    const container = document.getElementById('exam-series-list');
    if (!container) return;
    const seriesNames = [...new Set((appState.exams || []).map(e => e.series).filter(Boolean))];
    document.getElementById('exam-series-names').innerHTML = seriesNames.map(s => `<option value="${escapeHTML(s)}"></option>`).join('');
    document.getElementById('exam-subject-names').innerHTML = examSubjects()
        .map(s => `<option value="${escapeHTML(s)}"></option>`).join('');

    const today = formatDateString(new Date());
    const groups = new Map();
    keepRecentExams().sort((a, b) => a.date.localeCompare(b.date)).forEach(exam => {
        const key = exam.series || '';
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(exam);
    });
    if (groups.size === 0) {
        container.innerHTML = '<div class="card exam-series-card"><p class="empty-state">No exams yet. Upload a timetable or add an exam above.</p></div>';
        return;
    }
    const dayMs = 1000 * 60 * 60 * 24;
    const todayDate = parseDay(today);
    // Series still going first (soonest first), finished ones after
    const ordered = [...groups.entries()].sort((a, b) => {
        const aDone = a[1].every(e => e.date < today);
        const bDone = b[1].every(e => e.date < today);
        if (aDone !== bDone) return aDone ? 1 : -1;
        return a[1][0].date.localeCompare(b[1][0].date);
    });
    container.innerHTML = ordered.map(([series, exams]) => {
        const done = exams.every(e => e.date < today);
        const next = exams.find(e => e.date >= today);
        const daysToNext = next ? Math.round((parseDay(next.date) - todayDate) / dayMs) : null;
        const range = `${parseDay(exams[0].date).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}` +
            (exams.length > 1 ? ` – ${parseDay(exams[exams.length - 1].date).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}` : '');
        const summary = done ? 'Finished' : daysToNext === 0 ? `${escapeHTML(next.subject)} today` :
            daysToNext === 1 ? `${escapeHTML(next.subject)} tomorrow` : `Next: ${escapeHTML(next.subject)} in ${daysToNext} days`;
        const rows = exams.map(exam => {
            const left = Math.round((parseDay(exam.date) - todayDate) / dayMs);
            const when = left < 0 ? 'Done' : left === 0 ? 'Today' : left === 1 ? 'Tomorrow' : `${left} days`;
            return `
                <li class="exam-row${left < 0 ? ' past' : left <= 3 ? ' soon' : ''}">
                    <span class="exam-row-date">${parseDay(exam.date).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' })}</span>
                    <span class="exam-row-main">
                        <strong>${escapeHTML(exam.name ? `${exam.subject} ${exam.name}` : exam.subject)}</strong>
                        ${exam.time || exam.portions ? `<span>${escapeHTML([exam.time, exam.portions].filter(Boolean).join(' · '))}</span>` : ''}
                    </span>
                    <span class="exam-row-when">${when}</span>
                    <button type="button" class="exam-remove" data-exam="${escapeHTML(exam.id)}" aria-label="Remove ${escapeHTML(examTitle(exam))}" title="Remove">×</button>
                </li>`;
        }).join('');
        return `
            <div class="card exam-series-card${done ? ' finished' : ''}">
                <div class="exam-series-head">
                    <div>
                        <h3>${escapeHTML(series || 'Other exams')}</h3>
                        <p class="exam-series-sub">${exams.length} exam${exams.length === 1 ? '' : 's'} · ${range} · ${summary}</p>
                    </div>
                    <button type="button" class="btn ghost-btn btn-sm cls-danger-text exam-series-delete" data-series="${escapeHTML(series)}">Delete all</button>
                </div>
                <ul class="exam-rows">${rows}</ul>
            </div>`;
    }).join('');
}

// --- Marks tracker (Exams page) ---
// Marks per subject over the term. "All subjects" shows each subject's average as a bar;
// one subject shows a line of its tests in date order. Values are percentages.
let marksView = 'all';

const markPercent = m => (m.outOf > 0 ? Math.round((m.score / m.outOf) * 1000) / 10 : 0);
const svgText = text => escapeHTML(String(text));

function marksBarChart(marks) {
    const bySubject = new Map();
    marks.forEach(m => {
        if (!bySubject.has(m.subject)) bySubject.set(m.subject, []);
        bySubject.get(m.subject).push(markPercent(m));
    });
    const rows = [...bySubject.entries()]
        .map(([subject, list]) => ({ subject, avg: Math.round(list.reduce((a, b) => a + b, 0) / list.length), n: list.length }))
        .sort((a, b) => b.avg - a.avg);
    const width = 640, labelW = 130, valueW = 48, rowH = 34, top = 8;
    const plotW = width - labelW - valueW;
    const height = top + rows.length * rowH + 20;
    const x = pct => labelW + (pct / 100) * plotW;
    let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Average marks by subject">`;
    [0, 50, 100].forEach(p => {
        svg += `<line class="marks-grid" x1="${x(p)}" x2="${x(p)}" y1="${top}" y2="${height - 18}"/>` +
            `<text class="marks-axis" x="${x(p)}" y="${height - 4}" text-anchor="middle">${p}%</text>`;
    });
    rows.forEach((r, i) => {
        const y = top + i * rowH + 7;
        svg += `<g class="marks-bar-row"><title>${svgText(r.subject)}: average ${r.avg}% over ${r.n} test${r.n === 1 ? '' : 's'}</title>` +
            `<rect class="marks-hit" x="0" y="${y - 7}" width="${width}" height="${rowH}"/>` +
            `<text class="marks-label" x="${labelW - 10}" y="${y + 14}" text-anchor="end">${svgText(r.subject.length > 16 ? r.subject.slice(0, 15) + '…' : r.subject)}</text>` +
            `<rect class="marks-bar" x="${labelW}" y="${y}" width="${Math.max(4, x(r.avg) - labelW)}" height="20" rx="4"/>` +
            `<text class="marks-value" x="${x(r.avg) + 8}" y="${y + 14}">${r.avg}%</text></g>`;
    });
    return svg + '</svg>';
}

function marksLineChart(marks) {
    const width = 640, height = 240, left = 44, right = 24, top = 18, bottom = 46;
    const plotW = width - left - right, plotH = height - top - bottom;
    const x = i => left + (marks.length === 1 ? plotW / 2 : (i / (marks.length - 1)) * plotW);
    const y = pct => top + (1 - pct / 100) * plotH;
    let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Marks over the term">`;
    [0, 25, 50, 75, 100].forEach(p => {
        svg += `<line class="marks-grid" x1="${left}" x2="${width - right}" y1="${y(p)}" y2="${y(p)}"/>` +
            `<text class="marks-axis" x="${left - 8}" y="${y(p) + 4}" text-anchor="end">${p}%</text>`;
    });
    if (marks.length > 1) {
        svg += `<polyline class="marks-line" points="${marks.map((m, i) => `${x(i)},${y(markPercent(m))}`).join(' ')}"/>`;
    }
    // Only a few x labels, so they never run into each other
    const step = Math.ceil(marks.length / 6);
    marks.forEach((m, i) => {
        const pct = markPercent(m);
        const date = parseDay(m.date).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
        svg += `<g class="marks-point"><title>${svgText(m.test || 'Test')} · ${svgText(date)}: ${m.score}/${m.outOf} (${pct}%)</title>` +
            `<circle class="marks-hit" cx="${x(i)}" cy="${y(pct)}" r="14"/>` +
            `<circle class="marks-dot" cx="${x(i)}" cy="${y(pct)}" r="5"/></g>`;
        if (i % step === 0 || i === marks.length - 1) {
            svg += `<text class="marks-axis" x="${x(i)}" y="${height - 26}" text-anchor="middle">${svgText(date)}</text>`;
        }
    });
    const last = marks[marks.length - 1];
    svg += `<text class="marks-value" x="${x(marks.length - 1)}" y="${y(markPercent(last)) - 12}" text-anchor="${marks.length === 1 ? 'middle' : 'end'}">${markPercent(last)}%</text>`;
    return svg + '</svg>';
}

function renderMarks() {
    const chart = document.getElementById('marks-chart');
    if (!chart) return;
    const all = (appState.marks || []).slice().sort((a, b) => a.date.localeCompare(b.date));
    const subjects = [...new Set(all.map(m => m.subject))].sort();
    if (marksView !== 'all' && !subjects.includes(marksView)) marksView = 'all';

    const filter = document.getElementById('marks-filter');
    filter.innerHTML = subjects.length < 2 ? '' : ['all', ...subjects].map(s =>
        `<button type="button" class="marks-pill${s === marksView ? ' active' : ''}" data-subject="${escapeHTML(s)}" aria-pressed="${s === marksView}">${s === 'all' ? 'All subjects' : escapeHTML(s)}</button>`).join('');

    const shown = marksView === 'all' ? all : all.filter(m => m.subject === marksView);
    if (shown.length === 0) {
        chart.innerHTML = '<p class="empty-state">Add your marks above to see how you\'re doing over the term.</p>';
    } else if (marksView === 'all' && subjects.length > 1) {
        chart.innerHTML = `<p class="marks-chart-title">Average by subject</p>${marksBarChart(shown)}`;
    } else {
        chart.innerHTML = `<p class="marks-chart-title">${escapeHTML(shown[0].subject)} over the term</p>${marksLineChart(shown)}`;
    }

    // The table view of the same marks, newest first
    document.getElementById('marks-list').innerHTML = shown.slice().reverse().map(m => `
        <li class="exam-row">
            <span class="exam-row-date">${parseDay(m.date).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}</span>
            <span class="exam-row-main">
                <strong>${escapeHTML(m.subject)}</strong>
                ${m.test ? `<span>${escapeHTML(m.test)}</span>` : ''}
            </span>
            <span class="exam-row-when">${m.score}/${m.outOf} · ${markPercent(m)}%</span>
            <button type="button" class="exam-remove" data-mark="${escapeHTML(m.id)}" aria-label="Remove these marks" title="Remove">×</button>
        </li>`).join('');
}

document.getElementById('marks-filter')?.addEventListener('click', (e) => {
    const pill = e.target.closest('.marks-pill');
    if (!pill) return;
    marksView = pill.dataset.subject;
    renderMarks();
});

document.getElementById('marks-list')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-mark]');
    if (!btn) return;
    appState.marks = (appState.marks || []).filter(m => m.id !== btn.dataset.mark);
    saveState();
});

document.getElementById('marks-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const subject = normaliseExamSubject(document.getElementById('marks-subject').value);
    const score = parseFloat(document.getElementById('marks-score').value);
    const outOf = parseFloat(document.getElementById('marks-outof').value);
    const date = document.getElementById('marks-date').value || formatDateString(new Date());
    if (!subject) return alert('Type the subject.');
    if (!(outOf > 0)) return alert('"Out of" must be more than 0.');
    if (!(score >= 0) || score > outOf) return alert(`Type the marks you got (0 to ${outOf}).`);
    if (!Array.isArray(appState.marks)) appState.marks = [];
    appState.marks.push({
        id: 'mk_' + Date.now(), subject, score, outOf, date,
        test: document.getElementById('marks-test').value.trim().slice(0, 40)
    });
    marksView = marksView === 'all' ? 'all' : subject;
    ['marks-subject', 'marks-score', 'marks-test'].forEach(id => { document.getElementById(id).value = ''; });
    saveState();
});

document.getElementById('exam-series-list')?.addEventListener('click', (e) => {
    const remove = e.target.closest('.exam-remove');
    if (remove) {
        removeExam(remove.dataset.exam);
        return;
    }
    const del = e.target.closest('.exam-series-delete');
    if (del) {
        const series = del.dataset.series;
        showConfirm(`Delete all ${series ? `"${series}"` : 'these'} exams?`, () => {
            appState.exams = (appState.exams || []).filter(ex => (ex.series || '') !== series);
            saveState();
        }, { title: 'Delete exams', confirmLabel: 'Delete', danger: true });
    }
});

// --- Calendar Logic ---
let currentCalendarDate = new Date();
let selectedCalendarDate = new Date();
selectedCalendarDate.setHours(0,0,0,0);

function getDayOrderForDate(targetDate) {
    const targetCopy = new Date(targetDate);
    targetCopy.setHours(0,0,0,0);
    
    if (!isSchoolDay(targetCopy)) return null; // Weekends and holidays have no Day Order
    if (isHalfDay(targetCopy)) return halfDayOrder();

    let lastDate = new Date(appState.settings.lastUpdatedDate);
    lastDate.setHours(0,0,0,0);
    
    let currentDayOrder = parseInt(appState.settings.currentDayOrder) || 1;
    let totalDays = parseInt(appState.settings.totalDays) || 6;
    
    if (targetCopy.getTime() === lastDate.getTime()) {
        return currentDayOrder;
    }
    
    let weekdays = 0;
    let temp = new Date(lastDate);
    
    if (targetCopy > lastDate) {
        while (temp.getTime() < targetCopy.getTime()) {
            temp.setDate(temp.getDate() + 1);
            if (countsInRotation(temp)) {
                weekdays++;
            }
        }
        return ((currentDayOrder - 1 + weekdays) % totalDays) + 1;
    } else {
        // Mirror of the forward case: count full school days in (target, lastDate]
        while (temp.getTime() > targetCopy.getTime()) {
            if (countsInRotation(temp)) {
                weekdays++;
            }
            temp.setDate(temp.getDate() - 1);
        }

        let newDay = (currentDayOrder - 1 - weekdays) % totalDays;
        if (newDay < 0) newDay += totalDays;
        return newDay + 1;
    }
}

// "2026-10-20" means that day where you live. new Date("2026-10-20") would read it as midnight
// in London, which shows the day before for anyone west of the UK.
function parseDay(value) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || '');
    return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : new Date(value);
}

function formatDateString(date) {
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
}

function showCalendarDayDetails(date) {
    const detailsDate = document.getElementById('cal-details-date');
    const detailsContent = document.getElementById('cal-details-content');
    if (!detailsDate || !detailsContent) return;
    
    detailsDate.innerText = date.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    
    const dayOrder = getDayOrderForDate(date);
    const formattedDate = formatDateString(date);
    
    let html = '';
    
    const occasions = getOccasions(date);
    const ownOccasion = getOwnOccasion(date);
    if (occasions.length) {
        html += `
            <div class="calendar-detail-section occasion-section">
                <h4>${occasions.length > 1 ? 'Occasions' : 'Occasion'}</h4>
                ${occasions.map(o => `<p>${escapeHTML(o.name)}${o.className ? ` <span class="occasion-from">· ${escapeHTML(o.className)}</span>` : ''}</p>`).join('')}
                <p style="color: var(--text-secondary); font-size: 0.85rem; margin-top: 0.25rem;">You'll get a reminder the day before.</p>
            </div>
        `;
    }

    const exams = examsOn(date);
    if (exams.length) {
        html += `
            <div class="calendar-detail-section exam-section">
                <h4>${exams.length > 1 ? 'Exams' : 'Exam'}</h4>
                ${exams.map(e => `<p>${escapeHTML(examTitle(e))}</p>`).join('')}
            </div>
        `;
    }

    if (dayOrder !== null) {
        html += `
            <div class="calendar-detail-section">
                <h4>Day Order</h4>
                <p>${dayOrderLabel(dayOrder)}</p>
                ${isHalfDay(date) ? '<p style="color: var(--text-secondary); font-size: 0.85rem; margin-top: 0.25rem;">Half day. The normal Day Orders carry on the next school day.</p>' : ''}
            </div>
        `;

        const uniform = appState.uniforms[dayKey(dayOrder)] || 'Not configured in settings';
        html += `
            <div class="calendar-detail-section">
                <h4>Required Uniform</h4>
                <p>${escapeHTML(uniform)}</p>
            </div>
        `;
        
        const daySubjects = appState.timetable[dayKey(dayOrder)] || [];
        let subjectsHtml = '';
        daySubjects.forEach((sub, idx) => {
            if (sub.trim() !== '') {
                subjectsHtml += `<li><strong>Period ${idx + 1}:</strong> ${escapeHTML(sub)}</li>`;
            }
        });
        if (subjectsHtml === '') {
            subjectsHtml = '<li>No subjects scheduled.</li>';
        }
        
        html += `
            <div class="calendar-detail-section">
                <h4>Timetable Subjects</h4>
                <ul style="list-style: none; padding: 0; display: flex; flex-direction: column; gap: 0.25rem;">
                    ${subjectsHtml}
                </ul>
            </div>
        `;
    } else if (getHoliday(date) !== undefined) {
        const holidayName = getHoliday(date);
        html += `
            <div class="calendar-detail-section holiday-section">
                <h4>Holiday</h4>
                <p>${holidayName ? escapeHTML(holidayName) : 'School holiday'}</p>
                <p style="color: var(--text-secondary); font-size: 0.85rem; margin-top: 0.25rem;">No Day Order. The schedule continues on the next school day.</p>
            </div>
        `;
    } else {
        html += `
            <div class="calendar-detail-section" style="background: rgba(148, 163, 184, 0.05);">
                <h4>Day Category</h4>
                <p style="color: var(--text-secondary);">Weekend (No Day Order / Classes)</p>
            </div>
        `;
    }

    // Holiday and half-day controls (weekdays only; weekends already have no Day Order)
    const dow = date.getDay();
    if (dow !== 0 && dow !== 6) {
        if (getHoliday(date) !== undefined) {
            html += `
                <div class="calendar-detail-section">
                    <button type="button" id="cal-remove-holiday" class="btn secondary-btn holiday-btn">Remove Holiday</button>
                </div>
            `;
        } else {
            html += `
                <div class="calendar-detail-section">
                    <h4>Half day?</h4>
                    <button type="button" id="cal-toggle-halfday" class="btn secondary-btn holiday-btn">${isHalfDay(date) ? 'Back to a full day' : `Mark as half day (Day Order ${halfDayOrder()})`}</button>
                </div>
                <div class="calendar-detail-section">
                    <h4>Holiday?</h4>
                    <input type="text" id="cal-holiday-name" class="holiday-name-input" maxlength="60" placeholder="Name (optional), e.g. Diwali">
                    <button type="button" id="cal-mark-holiday" class="btn primary-btn holiday-btn">Mark as Holiday</button>
                </div>
            `;
        }
    }

    // School occasions can be on any day, weekends too. Class occasions are managed by class admins.
    if (ownOccasion) {
        html += `
            <div class="calendar-detail-section">
                <button type="button" id="cal-remove-occasion" class="btn secondary-btn holiday-btn">Remove occasion</button>
            </div>
        `;
    } else {
        html += `
            <div class="calendar-detail-section">
                <h4>School occasion?</h4>
                <input type="text" id="cal-occasion-name" class="holiday-name-input" maxlength="60" placeholder="e.g. Sports Day, Annual Day">
                <button type="button" id="cal-add-occasion" class="btn secondary-btn holiday-btn">Add occasion</button>
            </div>
        `;
    }

    const matchingHw = appState.homework.filter(hw => formatDateString(parseDay(hw.date)) === formattedDate);
    let hwHtml = '';
    if (matchingHw.length > 0) {
        matchingHw.forEach(hw => {
            hwHtml += `
                <li class="calendar-detail-hw-item">
                    <strong style="color: var(--danger); font-size: 0.95rem;">${escapeHTML(hw.task)}</strong>
                    <div style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.15rem;">Subject: ${escapeHTML(hw.subject)}</div>
                </li>
            `;
        });
    } else {
        hwHtml = '<li style="color: var(--text-secondary); font-style: italic;">No homework assignments due.</li>';
    }
    
    html += `
        <div class="calendar-detail-section">
            <h4>Homework Due</h4>
            <ul class="calendar-detail-hw-list">
                ${hwHtml}
            </ul>
        </div>
    `;
    
    detailsContent.innerHTML = html;

    document.getElementById('cal-mark-holiday')?.addEventListener('click', () => {
        setHoliday(date, document.getElementById('cal-holiday-name').value.trim());
    });
    document.getElementById('cal-remove-holiday')?.addEventListener('click', () => {
        setHoliday(date, null);
    });
    document.getElementById('cal-holiday-name')?.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') document.getElementById('cal-mark-holiday')?.click();
    });
    document.getElementById('cal-toggle-halfday')?.addEventListener('click', () => {
        setHalfDay(date, !isHalfDay(date));
    });
    document.getElementById('cal-add-occasion')?.addEventListener('click', () => {
        const input = document.getElementById('cal-occasion-name');
        const name = input.value.trim();
        if (!name) {
            input.focus();
            return;
        }
        setOccasion(date, name);
    });
    document.getElementById('cal-occasion-name')?.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') document.getElementById('cal-add-occasion')?.click();
    });
    document.getElementById('cal-remove-occasion')?.addEventListener('click', () => {
        setOccasion(date, null);
    });
}

function createDayCell(date, isCurrentMonth) {
    const cell = document.createElement('div');
    cell.className = 'calendar-day-cell';
    if (!isCurrentMonth) {
        cell.classList.add('other-month');
    }
    
    const today = new Date();
    if (date.getDate() === today.getDate() && date.getMonth() === today.getMonth() && date.getFullYear() === today.getFullYear()) {
        cell.classList.add('today');
    }
    
    if (selectedCalendarDate && date.getDate() === selectedCalendarDate.getDate() && date.getMonth() === selectedCalendarDate.getMonth() && date.getFullYear() === selectedCalendarDate.getFullYear()) {
        cell.classList.add('selected');
    }
    
    const numDiv = document.createElement('div');
    numDiv.className = 'calendar-day-num';
    numDiv.innerText = date.getDate();
    cell.appendChild(numDiv);
    
    const infoDiv = document.createElement('div');
    infoDiv.className = 'calendar-day-info';
    
    const dayOrder = getDayOrderForDate(date);
    if (dayOrder !== null) {
        const doBadge = document.createElement('span');
        doBadge.className = 'calendar-mini-badge day-order';
        doBadge.innerText = `DO ${dayOrder}`;
        infoDiv.appendChild(doBadge);
        if (isHalfDay(date)) {
            cell.classList.add('half-day');
            const halfBadge = document.createElement('span');
            halfBadge.className = 'calendar-mini-badge halfday-badge';
            halfBadge.innerText = 'Half day';
            infoDiv.appendChild(halfBadge);
        }

        const uniform = appState.uniforms[dayKey(dayOrder)];
        if (uniform) {
            const uniBadge = document.createElement('span');
            uniBadge.className = 'calendar-mini-badge';
            const isSports = uniform.toLowerCase().includes('pe') || uniform.toLowerCase().includes('sports') || uniform.toLowerCase().includes('pt') || uniform.toLowerCase().includes('uniform rules');
            if (isSports) {
                uniBadge.classList.add('sports-uniform');
            } else {
                uniBadge.classList.add('regular-uniform');
            }
            uniBadge.innerText = uniform;
            uniBadge.title = `Uniform: ${uniform}`;
            infoDiv.appendChild(uniBadge);
        }
    } else if (getHoliday(date) !== undefined) {
        cell.classList.add('holiday');
        const holidayBadge = document.createElement('span');
        holidayBadge.className = 'calendar-mini-badge holiday-badge';
        holidayBadge.innerText = 'Holiday';
        holidayBadge.title = getHoliday(date) || 'Holiday';
        infoDiv.appendChild(holidayBadge);
    }
    
    if (examsOn(date).length) {
        const examBadge = document.createElement('span');
        examBadge.className = 'calendar-mini-badge exam-badge';
        examBadge.innerText = examsOn(date).map(examTitle).join(', ');
        examBadge.title = examBadge.innerText;
        infoDiv.appendChild(examBadge);
    }

    const occasion = getOccasion(date);
    if (occasion) {
        cell.classList.add('has-occasion');
        const occasionBadge = document.createElement('span');
        occasionBadge.className = 'calendar-mini-badge occasion-badge';
        occasionBadge.innerText = occasion;
        occasionBadge.title = occasion;
        infoDiv.appendChild(occasionBadge);
    }

    const formattedDate = formatDateString(date);
    const hasHw = appState.homework.some(hw => formatDateString(parseDay(hw.date)) === formattedDate);
    if (hasHw) {
        const hwBadge = document.createElement('span');
        hwBadge.className = 'calendar-mini-badge hw-due';
        hwBadge.innerText = `HW Due`;
        infoDiv.appendChild(hwBadge);
    }
    
    cell.appendChild(infoDiv);
    
    cell.addEventListener('click', () => {
        selectedCalendarDate = new Date(date);
        document.querySelectorAll('.calendar-day-cell').forEach(c => c.classList.remove('selected'));
        cell.classList.add('selected');
        showCalendarDayDetails(date);
    });
    
    return cell;
}

function renderCalendar() {
    const grid = document.getElementById('calendar-days-grid');
    const monthYearLabel = document.getElementById('calendar-month-year');
    if (!grid || !monthYearLabel) return;
    
    grid.innerHTML = '';
    
    const year = currentCalendarDate.getFullYear();
    const month = currentCalendarDate.getMonth();
    
    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    monthYearLabel.innerText = `${monthNames[month]} ${year}`;
    
    const firstDay = new Date(year, month, 1);
    const startDayOfWeek = firstDay.getDay(); 
    
    const totalDaysInMonth = new Date(year, month + 1, 0).getDate();
    const prevMonthDays = new Date(year, month, 0).getDate();
    
    for (let i = startDayOfWeek - 1; i >= 0; i--) {
        const dayNum = prevMonthDays - i;
        const cellDate = new Date(year, month - 1, dayNum);
        grid.appendChild(createDayCell(cellDate, false));
    }
    
    for (let i = 1; i <= totalDaysInMonth; i++) {
        const cellDate = new Date(year, month, i);
        grid.appendChild(createDayCell(cellDate, true));
    }
    
    const currentCells = startDayOfWeek + totalDaysInMonth;
    const remainingCells = 42 - currentCells;
    for (let i = 1; i <= remainingCells; i++) {
        const cellDate = new Date(year, month + 1, i);
        grid.appendChild(createDayCell(cellDate, false));
    }
    
    if (selectedCalendarDate) {
        showCalendarDayDetails(selectedCalendarDate);
    }
}

// Bind calendar navigation controls
(function initCalendarControls() {
    document.getElementById('btn-prev-month')?.addEventListener('click', () => {
        currentCalendarDate.setMonth(currentCalendarDate.getMonth() - 1);
        renderCalendar();
    });

    document.getElementById('btn-next-month')?.addEventListener('click', () => {
        currentCalendarDate.setMonth(currentCalendarDate.getMonth() + 1);
        renderCalendar();
    });
})();

// --- Render Logic ---

function renderAllViews() {
    renderSettings();
    renderTimetable();
    renderHomework();
    renderDashboard();
    renderProfile();
    renderNotebooks();
    updateRobotExpression();
    renderCalendar();
    renderExamsPage();
    renderMarks();
    renderFocusStats();
    renderEmailJSSettings();
    window.Learn?.refresh();
    if (typeof renderFriends === 'function') {
        renderFriends();
    }
    if (typeof renderNotifications === 'function') {
        renderNotifications();
    }
    if (typeof renderPushSettings === 'function') {
        renderPushSettings();
    }
    if (typeof renderHomeSchedule === 'function') {
        const activeFilter = document.querySelector('.hs-pill.active')?.getAttribute('data-filter') || 'all';
        renderHomeSchedule(activeFilter);
    }
}

function updateRobotExpression() {
    const mouths = document.querySelectorAll('.robot-mouth');
    if (!mouths.length) return;
    
    let isOverdue = false;
    const now = new Date();
    // Normalize today to start of day
    now.setHours(0, 0, 0, 0); 
    
    for (let hw of appState.homework) {
        const hwDate = parseDay(hw.date);
        hwDate.setHours(0, 0, 0, 0);
        if (hwDate < now) {
            isOverdue = true;
            break;
        }
    }
    
    const frownPath = "M 40 65 Q 50 55 60 65";
    const smilePath = "M 40 60 Q 50 68 60 60";
    
    mouths.forEach(mouth => {
        mouth.setAttribute('d', isOverdue ? frownPath : smilePath);
    });
}

// Timetable page: everything saves as soon as it's picked (no Save buttons to forget).
// A small "Saved" note shows next to the step that changed.
function showSetupSaved(stepId) {
    const note = document.querySelector(`#${stepId} .autosave-note`);
    if (!note) return;
    note.classList.add('just-saved');
    clearTimeout(note._timer);
    note._timer = setTimeout(() => note.classList.remove('just-saved'), 1600);
}

// Settings > Look and feel: the normal system pointer instead of the drawn pen and hand, on this
// device only (for an Xbox, where the drawn ones don't show; see the script at the top of index.html)
const SYSTEM_CURSOR_KEY = 'procrastinote_system_cursor';
document.getElementById('system-cursor-toggle')?.addEventListener('change', (e) => {
    document.documentElement.classList.toggle('system-cursor', e.target.checked);
    try {
        if (e.target.checked) localStorage.setItem(SYSTEM_CURSOR_KEY, '1');
        else localStorage.removeItem(SYSTEM_CURSOR_KEY);
    } catch (err) { /* only for this visit */ }
});

function renderSettings() {
    const cursorToggle = document.getElementById('system-cursor-toggle');
    if (cursorToggle) cursorToggle.checked = document.documentElement.classList.contains('system-cursor');
    const rewardsToggle = document.getElementById('rewards-toggle');
    if (rewardsToggle) rewardsToggle.checked = !appState.settings?.rewardsOff;
    const rewardsSummary = document.getElementById('rewards-summary');
    if (rewardsSummary && appState.user) {
        const r = rewardsState();
        const lvl = levelInfo(totalXp(r));
        const streak = studyStreak(r).days;
        rewardsSummary.textContent = `You're Level ${lvl.level} (${lvl.name}) with ${totalXp(r)} XP` +
            (streak ? ` and a ${streak}-day streak 🔥` : '.');
    }

    // Setup Custom Dropdowns for School Setup
    setupCustomDropdown('total-days-display', 'total-days-options', 'total-days',
        Array.from({length: 10}, (_, i) => ({label: (i+1).toString(), value: (i+1).toString()})),
        (val) => {
            appState.settings.totalDays = parseInt(val);
            appState.settings.setupDone = true;
            saveState(); // also redraws the timetable and Today's Day Order for the new number
            showSetupSaved('setup-step-school');
        }
    );

    const total = parseInt(appState.settings.totalDays);
    setupCustomDropdown('current-day-display', 'current-day-options', 'current-day-order',
        Array.from({length: total}, (_, i) => ({label: (i+1).toString(), value: (i+1).toString()})),
        (val) => {
            appState.settings.currentDayOrder = parseInt(val);
            appState.settings.lastUpdatedDate = new Date().toDateString();
            appState.settings.setupDone = true;
            saveState();
            showSetupSaved('setup-step-school');
        }
    );

    // Set initial display values
    const totalDisplay = document.getElementById('total-days-display');
    if (totalDisplay) {
        totalDisplay.innerText = appState.settings.totalDays;
        totalDisplay.classList.add('has-value');
    }

    const currentDisplay = document.getElementById('current-day-display');
    if (currentDisplay) {
        if (parseInt(appState.settings.currentDayOrder) > total) {
            appState.settings.currentDayOrder = total;
        }
        currentDisplay.innerText = appState.settings.currentDayOrder;
        currentDisplay.classList.add('has-value');
    }

    // Uniforms
    const container = document.getElementById('uniform-setup-container');
    container.innerHTML = '';
    
    const uniformOptions = [
        {label: 'Regular Uniform', value: 'Regular Uniform'},
        {label: 'Sports Uniform', value: 'Sports Uniform'}
    ];

    for (const i of setupDayKeys()) {
        const val = appState.uniforms[i] || 'Regular Uniform';
        container.innerHTML += `
            <div class="form-group" style="position: relative; margin-bottom: 2rem;">
                <label>${setupDayLabel(i)} Uniform</label>
                <div id="uniform-day-${i}-display" class="custom-select-display">${val}</div>
                <div id="uniform-day-${i}-options" class="custom-select-options"></div>
                <input type="hidden" id="uniform-day-${i}" value="${val}">
            </div>
        `;
    }

    // Initialize dropdowns after HTML is added
    for (const i of setupDayKeys()) {
        setupCustomDropdown(`uniform-day-${i}-display`, `uniform-day-${i}-options`, `uniform-day-${i}`, uniformOptions, () => {
            // Save every day as shown (the ones not picked yet show Regular Uniform)
            for (const key of setupDayKeys()) {
                const input = document.getElementById(`uniform-day-${key}`);
                if (input) appState.uniforms[key] = input.value;
            }
            saveState();
            showSetupSaved('setup-step-uniforms');
        });
        const display = document.getElementById(`uniform-day-${i}-display`);
        if (display && appState.uniforms[i]) {
            display.classList.add('has-value');
        }
    }
}

// The Day Orders set up in Timetable and Uniform rules: 1, 2, ... and the half-day Day Order
function setupDayKeys() {
    const total = parseInt(appState.settings.totalDays) || 6;
    return [...Array.from({ length: total }, (_, i) => i + 1), 'half'];
}

function setupDayLabel(key) {
    return key === 'half' ? `Day ${halfDayOrder()} · Half day` : `Day ${key}`;
}

function renderTimetable() {
    const container = document.getElementById('timetable-container');
    container.innerHTML = '';

    // "(empty)" clears a period that was filled by mistake
    const subOptions = [{ label: '(empty)', value: '' }, ...SUBJECT_LIST.map(s => ({ label: s, value: s }))];

    for (const i of setupDayKeys()) {
        const daySubjects = appState.timetable[i] || ['', '', '', '', '', '', '', ''];
        let subjectsHtml = '';
        
        for (let j = 0; j < 8; j++) {
            let val = daySubjects[j] || '';
            let displayVal = val || `Subject ${j+1}`;
            subjectsHtml += `
                <div class="form-group" style="position: relative; margin-bottom: 1.5rem;">
                    <div id="day-${i}-sub-${j}-display" class="custom-select-display ${val ? 'has-value' : ''}" style="font-size: 0.9rem; padding: 0.5rem 0;">${displayVal}</div>
                    <div id="day-${i}-sub-${j}-options" class="custom-select-options"></div>
                    <input type="hidden" class="subject-input day-${i}-sub" id="day-${i}-sub-${j}" value="${val}">
                </div>
            `;
        }

        container.innerHTML += `
            <div class="day-column${i === 'half' ? ' half-day-column' : ''}">
                <h4>${setupDayLabel(i)}</h4>
                ${subjectsHtml}
            </div>
        `;
    }

    // Initialize all timetable dropdowns
    for (const i of setupDayKeys()) {
        for (let j = 0; j < 8; j++) {
            setupCustomDropdown(`day-${i}-sub-${j}-display`, `day-${i}-sub-${j}-options`, `day-${i}-sub-${j}`, subOptions, () => {
                appState.timetable[i] = [...document.querySelectorAll(`.day-${i}-sub`)].map(input => input.value);
                saveState();
                showSetupSaved('setup-step-timetable');
            });
        }
    }

    // Populate home timetable
    const ht = appState.homeTimetable;
    if (ht) {
        const wk = document.getElementById('home-study-weekdays');
        if (wk) wk.value = ht.weekdays || '';
        const we = document.getElementById('home-study-weekends');
        if (we) we.value = ht.weekends || '';
        const hd = document.getElementById('home-study-halfdays');
        if (hd) hd.value = ht.halfdays || '';
        const ed = document.getElementById('home-study-everyday');
        if (ed) ed.value = ht.everyday || '';
    }
    renderTimetableOverview();
}

// --- Timetable at a glance ---
// Once any Day Order has subjects, the School tab opens on a read-only table of the whole cycle,
// with the next school day's column picked out. The setup steps show only while editing.
// (var and function declarations: renderTimetable can run before later parts of this file load.)
var ttEditing = false;

function timetableDayHasSubjects(key) {
    return (appState.timetable[key] || []).some(s => s && s.trim());
}

function renderTimetableOverview() {
    const card = document.getElementById('tt-overview');
    const view = document.getElementById('school-timetable-view');
    const table = document.getElementById('tt-week');
    if (!card || !view || !table) return;

    const keys = setupDayKeys().filter(k => k !== 'half' || timetableDayHasSubjects('half'));
    const hasAny = keys.some(timetableDayHasSubjects);
    if (!hasAny) ttEditing = false;
    card.hidden = !hasAny;
    view.classList.toggle('tt-has-overview', hasAny);
    view.classList.toggle('tt-editing', hasAny && ttEditing);

    const toggle = document.getElementById('tt-edit-toggle');
    if (toggle) {
        toggle.textContent = ttEditing ? 'Done' : 'Edit timetable';
        toggle.classList.toggle('primary-btn', ttEditing);
        toggle.classList.toggle('secondary-btn', !ttEditing);
    }
    document.getElementById('tt-week-wrap').hidden = ttEditing;
    document.getElementById('tt-overview-title').textContent = ttEditing ? 'Editing your timetable' : 'Your timetable';
    if (!hasAny) return;

    // The next school day (today until 8 AM), as on the dashboard
    const planning = getPlanningDay();
    const nextKey = dayKey(getDayOrderForDate(planning.date));
    const tomorrow = new Date();
    tomorrow.setHours(0, 0, 0, 0);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const nextTag = planning.isToday ? 'Today'
        : planning.date.getTime() === tomorrow.getTime() ? 'Tomorrow'
        : planning.date.toLocaleDateString(undefined, { weekday: 'long' });
    document.getElementById('tt-overview-sub').textContent = ttEditing
        ? 'Changes save by themselves. Press Done when you have finished.'
        : `${nextTag}: ${dayOrderLabel(getDayOrderForDate(planning.date))}`;
    if (ttEditing) return;

    let periods = 0;
    keys.forEach(k => {
        (appState.timetable[k] || []).forEach((s, i) => { if (s && s.trim()) periods = Math.max(periods, i + 1); });
    });

    const colClass = k => (String(k) === String(nextKey) ? ' class="is-next"' : '');
    let html = '<thead><tr><th class="tt-week-corner" scope="col"><span class="visually-hidden">Period</span></th>';
    keys.forEach(k => {
        const uniform = appState.uniforms[k];
        html += `<th scope="col"${colClass(k)}>
            <span class="tt-week-day">${k === 'half' ? 'Half day' : `Day ${k}`}</span>
            ${String(k) === String(nextKey) ? `<span class="tt-week-tag">${escapeHTML(nextTag)}</span>` : ''}
            ${uniform ? `<span class="tt-week-uniform">${escapeHTML(uniform)}</span>` : ''}
        </th>`;
    });
    html += '</tr></thead><tbody>';
    for (let p = 0; p < periods; p++) {
        html += `<tr><th scope="row" class="tt-week-period">${p + 1}</th>`;
        keys.forEach(k => {
            const subject = ((appState.timetable[k] || [])[p] || '').trim();
            const cls = [String(k) === String(nextKey) ? 'is-next' : '', subject ? '' : 'is-free'].filter(Boolean).join(' ');
            html += `<td${cls ? ` class="${cls}"` : ''}>${subject ? escapeHTML(subject) : '<span aria-label="Free period">–</span>'}</td>`;
        });
        html += '</tr>';
    }
    table.innerHTML = html + '</tbody>';

    scrollTimetableToNext();
}

// On narrow screens, start the table at the next school day's column (also once the page opens:
// while the Timetable page is hidden the table has no size yet)
function scrollTimetableToNext() {
    const wrap = document.getElementById('tt-week-wrap');
    const nextHead = wrap?.querySelector('thead th.is-next');
    const corner = wrap?.querySelector('.tt-week-corner');
    if (wrap && nextHead && wrap.scrollWidth > wrap.clientWidth) {
        wrap.scrollLeft = Math.max(0, nextHead.offsetLeft - (corner ? corner.offsetWidth : 0));
    }
}

if (window.ResizeObserver && document.getElementById('tt-week-wrap')) {
    var ttWeekWasHidden = true;
    new ResizeObserver(entries => {
        const visible = entries[0].contentRect.width > 0;
        if (visible && ttWeekWasHidden) scrollTimetableToNext();
        ttWeekWasHidden = !visible;
    }).observe(document.getElementById('tt-week-wrap'));
}

document.getElementById('tt-edit-done')?.addEventListener('click', () => {
    ttEditing = false;
    renderTimetableOverview();
    document.getElementById('tt-overview')?.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
});

document.getElementById('tt-edit-toggle')?.addEventListener('click', () => {
    ttEditing = !ttEditing;
    renderTimetableOverview();
    if (ttEditing) document.getElementById('setup-step-school')?.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
    else document.getElementById('tt-overview')?.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
});

// --- Fill in the Day Order schedule from a photo or PDF of the timetable ---
// The picture is read like an exam timetable (the PDF's own text, or OCR), then the AI helper
// (or, without an AI key, a simpler reader) works out each Day Order's subjects. Nothing changes
// until the result has been checked in the review grid and "Use this timetable" is pressed.
const TT_PERIODS = 8;

// How timetables write subject names, most specific first ('' keeps a free period's place)
const TT_SUBJECT_PATTERNS = [
    [/\bvbse\s*[/&+|nl1]?\s*lsa\b/i, 'VBSE/LSA'], // OCR reads the slash as N, l or 1 sometimes
    [/\bsocial\s*(?:science|studies|sci)\b|\bs\.?\s?s\.?\s?t\b|\bsocial\b|\bsoc\b/i, 'Social Science'],
    [/\b(?:vi|6th|sixth)[\s-]*sub(?:ject)?\b/i, 'Sixth Subject'],
    // A lone Roman "VI" in a day's row, as OCR reads it (VI, Vi, vi, V1, Vl)
    [/\bv[i1l]\b/i, 'Sixth Subject'],
    [/\bphysical\s*(?:training|education)\b|\bp\.\s?[te]\.?(?![a-z])|\bpt\b|\bpe\b|\bgames\b|\bsports\b/i, 'PT'],
    // The start of the name is enough, so OCR slips like "Chemisty" or "Maths." still count
    [/\bmath[a-z]{0,8}\b/i, 'Mathematics'],
    [/\bphy(?!sical)[a-z]{0,5}\b/i, 'Physics'],
    [/\bchem[a-z]{0,6}\b/i, 'Chemistry'],
    [/\bbio[a-z]{0,5}\b/i, 'Biology'],
    [/\beng[a-z]{0,5}\b/i, 'English'],
    [/\btam[a-z]{0,3}\b/i, 'Tamil'],
    [/\bhin[a-z]{0,3}\b/i, 'Hindi'],
    [/\bsans[a-z]{0,5}\b|\bskt\b/i, 'Sanskrit'],
    [/\bfre(?:nch)?\b|\bfr\b/i, 'French'],
    [/\bvbse\b/i, 'VBSE'],
    [/\blsa\b/i, 'LSA'],
    [/\blib[a-z]{0,5}\b/i, 'Library'],
    [/\bmadd\b/i, 'MADD'],
    [/\batl\b/i, 'ATL'],
    [/\bfree\b|\bself[\s-]*study\b|\bstudy\s*period\b/i, '']
];

// Subjects in a line, left to right ("Maths | Eng | Break | Phy" -> Mathematics, English, Physics)
function findTimetableSubjects(line) {
    const hits = [];
    TT_SUBJECT_PATTERNS.forEach(([pattern, subject]) => {
        for (const m of line.matchAll(new RegExp(pattern.source, `${pattern.flags}g`))) {
            hits.push({ start: m.index, end: m.index + m[0].length, subject });
        }
    });
    hits.sort((a, b) => a.start - b.start || (b.end - b.start) - (a.end - a.start));
    const kept = [];
    hits.forEach(h => {
        if (!kept.length || h.start >= kept[kept.length - 1].end) kept.push(h); // "VBSE/LSA" isn't also VBSE and LSA
    });
    return kept.map(h => h.subject);
}

// A subject name from the AI: one of SUBJECT_LIST, or '' if it isn't one we know
function timetableSubjectFrom(raw) {
    const text = String(raw || '').trim();
    if (!text) return '';
    const exact = SUBJECT_LIST.find(s => s.toLowerCase() === text.toLowerCase());
    if (exact) return exact;
    const found = findTimetableSubjects(text);
    return found.length === 1 ? found[0] : '';
}

const ROMAN = { i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6, vii: 7, viii: 8, ix: 9, x: 10 };
const WEEKDAY_ORDER = { mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6 };

// Day Order labels in a line, with where they are: "Day 1", "Day Order 2", "DO 3", "Day IV",
// "Half day", or weekdays (Monday = 1) for schools that use those
function findTimetableDays(line) {
    const days = [];
    for (const m of line.matchAll(/\b(?:day\s*(?:order)?|d\.?\s?o\.?)\s*[-:.#]?\s*(\d{1,2}|[ivx]{1,4})\b/gi)) {
        const n = /^\d/.test(m[1]) ? parseInt(m[1], 10) : ROMAN[m[1].toLowerCase()];
        if (n >= 1 && n <= 10) days.push({ key: n, start: m.index, end: m.index + m[0].length });
    }
    for (const m of line.matchAll(/\bhalf[\s-]*day\b/gi)) days.push({ key: 'half', start: m.index, end: m.index + m[0].length });
    if (!days.length) {
        for (const m of line.matchAll(/\b(mon|tue|wed|thu|fri|sat)[a-z]*\b/gi)) {
            days.push({ key: WEEKDAY_ORDER[m[1].toLowerCase()], start: m.index, end: m.index + m[0].length });
        }
    }
    if (!days.length) {
        // A row that starts with just a Roman numeral: "IV  Maths  English ..."
        const m = /^\s*(i{1,3}|iv|vi{0,3}|ix|x)[\s.:)|-]+(?=\S)/i.exec(line);
        if (m && findTimetableSubjects(line).length >= 2) days.push({ key: ROMAN[m[1].toLowerCase()], start: 0, end: m[0].length });
    }
    return days.sort((a, b) => a.start - b.start);
}

// Without AI. Two layouts:
//  - one row per Day Order ("Day 1 | Maths | English | ..."); OCR may split a row over lines
//  - Day Orders across the top, one row per period
function parseTimetableLocally(text) {
    const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
    const days = {};
    // Rows that each start with one Day Order mean the first layout, even if a title line
    // above says "Day 1 to Day 6"
    const dayRows = lines.filter(l => findTimetableDays(l).length === 1 && findTimetableSubjects(l).length >= 2).length;
    const header = dayRows >= 2 ? -1 : lines.findIndex(l => findTimetableDays(l).length >= 2);
    if (header !== -1) {
        const columns = findTimetableDays(lines[header]).map(d => d.key);
        lines.slice(header + 1).forEach(line => {
            if (findTimetableDays(line).length >= 2) return; // a second header
            const subjects = findTimetableSubjects(line);
            if (subjects.length < 2) return; // a break row, or not part of the table
            columns.forEach((key, i) => {
                if (i < subjects.length) (days[key] = days[key] || []).push(subjects[i]);
            });
        });
    } else if (dayRows < 2) {
        // The day labels didn't read (shaded or handwritten): rows full of subjects are the
        // Day Orders in order
        let next = 1;
        lines.forEach(line => {
            const subjects = findTimetableSubjects(line);
            if (subjects.filter(Boolean).length >= 4 && next <= 10) days[next++] = subjects;
        });
    } else {
        let current = null;
        let lastNumber = 0;
        lines.forEach(line => {
            const labels = findTimetableDays(line);
            const label = labels.length === 1 ? labels[0] : null;
            // "Day Order" whose number didn't read: the one after the last Day Order
            const bare = !labels.length && /^\W*day\s*(?:order)?\b/i.exec(line);
            if (labels.length > 1) {
                current = null; // a title like "Day 1 to Day 6"
            } else if (label || (bare && findTimetableSubjects(line).length >= 2)) {
                current = label ? label.key : lastNumber + 1;
                if (typeof current === 'number') lastNumber = current;
                days[current] = findTimetableSubjects(line.slice(label ? label.end : bare[0].length));
            } else if (current !== null && days[current].length < TT_PERIODS) {
                days[current].push(...findTimetableSubjects(line));
            }
        });
    }
    Object.keys(days).forEach(k => { if (!days[k].some(Boolean)) delete days[k]; });
    return days;
}

// What the AI helper is told about timetables, whether it gets the text or the photo itself
function timetableAiRules() {
    return `The school uses Day Orders (Day 1, Day 2, ...) instead of weekdays; it has ${parseInt(appState.settings.totalDays) || 6} of them now, plus maybe a half-day timetable. ` +
        'If the timetable uses weekdays instead, Monday is day 1, Tuesday day 2 and so on. The table may have days as rows or as columns, and periods may be numbered I, II, III...\n' +
        `For each day, list its periods in order, at most ${TT_PERIODS}. Leave out times, breaks, lunch and assembly, and leave out days with nothing written in them. ` +
        `Use only these subject names: ${SUBJECT_LIST.join(', ')}. Short forms: Maths or Math is Mathematics, Eng is English, Tam is Tamil, ` +
        'Phy is Physics, Chem is Chemistry, Bio is Biology, Soc, SST or Social is Social Science, Games or P.E. is PT, Atl is ATL, Madd is MADD, ' +
        'VBSE/LSA stays VBSE/LSA, and "VI", "VI-Sub" or "6th sub" (the sixth subject) is Sixth Subject. ' +
        'Use "" for a free period or a subject that is not in the list.\n' +
        'Answer with JSON only, no other words, in exactly this shape ("half" for a half day):\n' +
        '{"days":[{"day":"1","periods":["Mathematics","English","","Physics"]},{"day":"half","periods":["Tamil"]}]}';
}

const TIMETABLE_AI_SYSTEM = 'You turn school timetables into JSON. You only ever answer with valid JSON.';

// The AI's JSON answer -> { 1: [subjects], half: [...] }
function timetableDaysFromReply(reply) {
    reply = String(reply || '').replace(/<think>[\s\S]*?<\/think>/gi, ''); // some models show their thinking first
    const start = reply.indexOf('{');
    const end = reply.lastIndexOf('}');
    if (start === -1 || end <= start) throw new Error(reply.slice(0, 120));
    const data = JSON.parse(reply.slice(start, end + 1));
    const days = {};
    (Array.isArray(data.days) ? data.days : []).forEach(d => {
        const label = String(d?.day ?? '').trim().toLowerCase();
        const key = label === 'half' ? 'half' : parseInt(label, 10);
        if (key !== 'half' && !(key >= 1 && key <= 10)) return;
        const periods = (Array.isArray(d.periods) ? d.periods : []).map(timetableSubjectFrom);
        if (periods.some(Boolean)) days[key] = periods;
    });
    return days;
}

// With AI: the helper reads the messy OCR text and answers with each Day Order's periods
async function parseTimetableWithAI(text) {
    const reply = await callGroq(
        'Below is the text of a school class timetable, read from a photo or PDF, so it may have reading mistakes and the table may be split up.\n' +
        `${timetableAiRules()}\n\nTimetable text:\n${text.slice(0, 6000)}`,
        TIMETABLE_AI_SYSTEM
    );
    return timetableDaysFromReply(reply);
}

// With an AI that can see pictures: it reads the photo itself, handwriting too, which OCR can't
async function parseTimetablePictureWithAI(imageUrl) {
    const reply = await callGroqWithPicture(
        'This is a photo of a school class timetable. The subjects may be handwritten, and the photo may be turned sideways.\n' +
        timetableAiRules(),
        TIMETABLE_AI_SYSTEM,
        imageUrl
    );
    return timetableDaysFromReply(reply);
}

// The photo for the AI: upright, at most 1600 px, as a JPEG (about 200-400 KB)
function pictureForAi(canvas) {
    return scaledCanvas(canvas, 1600).toDataURL('image/jpeg', 0.85);
}

// Which Day Orders the result fills in. With 6 Day Orders, a "Day 7" is the half-day timetable
// (as everywhere else in Procrastinote); more than that means the school has more Day Orders.
function timetableReviewPlan(days) {
    const total = parseInt(appState.settings.totalDays) || 6;
    const numbers = Object.keys(days).filter(k => k !== 'half').map(Number).sort((a, b) => a - b);
    const highest = numbers.length ? numbers[numbers.length - 1] : 0;
    let newTotal = total;
    const rows = [];
    numbers.forEach(n => {
        if (n === total + 1 && highest === total + 1 && !days.half) rows.push({ key: 'half', label: `Day ${n} · Half day`, periods: days[n] });
        else rows.push({ key: n, periods: days[n] });
    });
    if (highest > total + 1 || (highest === total + 1 && days.half)) newTotal = highest;
    rows.forEach(r => { if (!r.label) r.label = `Day ${r.key}`; });
    if (days.half) rows.push({ key: 'half', label: `Day ${newTotal + 1} · Half day`, periods: days.half });
    return { rows, total, newTotal };
}

let ttReviewPlan = null;

function setTimetablePhotoStatus(text, isError = false) {
    const el = document.getElementById('tt-photo-status');
    el.hidden = !text;
    el.innerText = text;
    el.classList.toggle('error', isError);
}

function closeTimetableReview() {
    ttReviewPlan = null;
    document.getElementById('tt-review').hidden = true;
    document.getElementById('tt-review-table').innerHTML = '';
}

function showTimetableReview(plan) {
    ttReviewPlan = plan;
    // The same subject pickers as the Day Order schedule below (the browser's own lists ignored
    // dark mode, so their options showed white on white)
    const emptyLabel = j => `Period ${j + 1}: empty`;
    document.getElementById('tt-review-table').innerHTML = plan.rows.map((row, r) => `
        <div class="day-column${row.key === 'half' ? ' half-day-column' : ''}">
            <h4>${escapeHTML(row.label)}</h4>
            ${Array.from({ length: TT_PERIODS }, (_, j) => {
                const value = row.periods[j] || '';
                return `
                <div class="form-group" style="position: relative;">
                    <div id="tt-rev-${r}-${j}-display" class="custom-select-display ${value ? 'has-value' : ''}" role="button" tabindex="0"
                        aria-label="${escapeHTML(row.label)}, period ${j + 1}">${escapeHTML(value || emptyLabel(j))}</div>
                    <div id="tt-rev-${r}-${j}-options" class="custom-select-options"></div>
                    <input type="hidden" class="tt-review-cell" id="tt-rev-${r}-${j}" data-row="${r}" data-period="${j}" value="${escapeHTML(value)}">
                </div>`;
            }).join('')}
        </div>`).join('');
    const subjectOptions = [{ label: '(empty)', value: '' }, ...SUBJECT_LIST.map(s => ({ label: s, value: s }))];
    plan.rows.forEach((row, r) => {
        for (let j = 0; j < TT_PERIODS; j++) {
            setupCustomDropdown(`tt-rev-${r}-${j}-display`, `tt-rev-${r}-${j}-options`, `tt-rev-${r}-${j}`, subjectOptions, value => {
                const display = document.getElementById(`tt-rev-${r}-${j}-display`);
                if (!value) { // "(empty)": say which period is empty, greyed out
                    display.innerText = emptyLabel(j);
                    display.classList.remove('has-value');
                }
            });
        }
    });
    const notes = [];
    if (plan.newTotal !== plan.total) notes.push(`Your timetable has ${plan.newTotal} Day Orders, so the number of Day Orders will change from ${plan.total} to ${plan.newTotal}.`);
    if (plan.rows.some(r => r.periods.length > TT_PERIODS)) notes.push(`Only the first ${TT_PERIODS} periods of each day are kept.`);
    notes.push('Day Orders not shown here stay as they are.');
    document.getElementById('tt-review-note').innerText = notes.join(' ');
    document.getElementById('tt-review').hidden = false;
}

// Read a timetable photo/PDF into the review grid (from the file box, or imported from a chat)
async function readTimetablePhoto(file) {
    closeTimetableReview();
    const label = document.querySelector('.tt-photo-btn');
    label?.classList.add('busy');
    try {
        setTimetablePhotoStatus('Opening the timetable...');
        const ai = await aiAvailable();
        let days = {};
        let found = false;
        // 1. With an AI key, the AI looks at the photo itself: it reads handwriting, OCR doesn't
        if (ai && file.type.startsWith('image/')) {
            try {
                setTimetablePhotoStatus('Turning the photo the right way up...');
                const worker = await createTimetableOcrWorker('6');
                let picture;
                try {
                    picture = await turnUpright(await imageFileToCanvas(file), worker);
                } finally {
                    await worker.terminate();
                }
                setTimetablePhotoStatus('Reading the timetable with the AI helper (handwriting too)...');
                days = await parseTimetablePictureWithAI(pictureForAi(picture));
                found = Object.keys(days).length > 0;
            } catch (err) {
                console.warn('The AI could not read the photo, reading its writing instead:', err.message);
            }
        }
        // 2. Read the printed writing (OCR), then let the AI helper or the simple reader sort it out
        if (!found) {
            const text = await readExamTimetableText(file, setTimetablePhotoStatus, { grid: true });
            if (text.trim() && ai) {
                setTimetablePhotoStatus('Working out the timetable with the AI helper...');
                try {
                    days = await parseTimetableWithAI(text);
                    found = Object.keys(days).length > 0;
                } catch (err) {
                    console.warn('AI could not read the timetable, using the simple reader:', err.message);
                }
            }
            if (!found && text.trim()) days = parseTimetableLocally(text);
        }
        const plan = timetableReviewPlan(days);
        if (!plan.rows.length) {
            setTimetablePhotoStatus(ai
                ? 'Couldn\'t make out the timetable. Try a closer photo in good light with the whole table in it, or pick the subjects below.'
                : 'Couldn\'t make out the timetable. Handwritten timetables need the AI helper: add your own AI key in Settings, or ask a classmate to share one with your class (class page > People). Or pick the subjects below.', true);
            return;
        }
        showTimetableReview(plan);
        setTimetablePhotoStatus(`Found ${plan.rows.length} day${plan.rows.length === 1 ? '' : 's'}. Check every period, fix anything wrong, then press "Use this timetable".`);
    } catch (err) {
        setTimetablePhotoStatus(`Couldn't read that timetable: ${err.message}`, true);
    } finally {
        label?.classList.remove('busy');
    }
}

document.getElementById('tt-photo-file')?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    e.target.value = ''; // the same file can be picked again
    if (file) readTimetablePhoto(file);
});

document.getElementById('tt-review-cancel')?.addEventListener('click', () => {
    closeTimetableReview();
    setTimetablePhotoStatus('');
});

document.getElementById('tt-review-save')?.addEventListener('click', () => {
    const plan = ttReviewPlan;
    if (!plan) return;
    plan.rows.forEach((row, r) => {
        appState.timetable[row.key] = [...document.querySelectorAll(`#tt-review-table .tt-review-cell[data-row="${r}"]`)].map(s => s.value);
    });
    if (plan.newTotal !== plan.total) {
        appState.settings.totalDays = plan.newTotal;
        if (parseInt(appState.settings.currentDayOrder) > plan.newTotal) appState.settings.currentDayOrder = plan.newTotal;
    }
    appState.settings.setupDone = true;
    closeTimetableReview();
    saveState(); // redraws the Day Order schedule below
    if (typeof renderSettings === 'function') renderSettings();
    setTimetablePhotoStatus('Done. Your Day Order schedule below is filled in; you can still change any period.');
    showSetupSaved('setup-step-timetable');
});

function renderHomework() {
    // Setup Subject Dropdown for Form
    const subOptions = SUBJECT_LIST.map(s => ({label: s, value: s}));
    setupCustomDropdown('hw-subject-display', 'hw-subject-options', 'hw-subject', subOptions);

    const list = document.getElementById('active-homework-list');
    list.innerHTML = '';

    // Soonest first (completeHomework uses these positions)
    appState.homework.sort((a, b) => parseDay(a.date) - parseDay(b.date));

    const countEl = document.getElementById('hw-count');
    if (countEl) {
        countEl.textContent = appState.homework.length;
        countEl.hidden = appState.homework.length === 0;
    }

    // Subject filter, once there are two or more subjects
    const subjects = [...new Set(appState.homework.map(hw => hw.subject).filter(Boolean))].sort();
    if (hwSubjectFilter !== 'all' && !subjects.includes(hwSubjectFilter)) hwSubjectFilter = 'all';
    const filterEl = document.getElementById('hw-filter');
    if (filterEl) {
        filterEl.hidden = subjects.length < 2;
        filterEl.innerHTML = ['all', ...subjects].map(s => {
            const n = s === 'all' ? appState.homework.length : appState.homework.filter(hw => hw.subject === s).length;
            return `<button type="button" class="hw-filter-chip${s === hwSubjectFilter ? ' active' : ''}" data-subject="${escapeHTML(s)}" aria-pressed="${s === hwSubjectFilter}">
                ${s === 'all' ? 'All' : `<span class="hw-dot" style="--hw-hue:${subjectHue(s)}"></span>${escapeHTML(s)}`} <small>${n}</small></button>`;
        }).join('');
    }

    if (appState.homework.length === 0) {
        list.innerHTML = '<li class="empty-state">Nothing to hand in. When you get homework, add it here and it shows up on your dashboard too.</li>';
        return;
    }

    // Grouped by when it's due
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const groups = [
        { key: 'overdue', label: 'Overdue', items: [] },
        { key: 'today', label: 'Due today', items: [] },
        { key: 'tomorrow', label: 'Due tomorrow', items: [] },
        { key: 'week', label: 'Next 7 days', items: [] },
        { key: 'later', label: 'Later', items: [] }
    ];
    appState.homework.forEach((hw, index) => {
        if (hwSubjectFilter !== 'all' && hw.subject !== hwSubjectFilter) return;
        const due = parseDay(hw.date);
        const days = Math.round((due - today) / 86400000);
        const group = isNaN(days) ? groups[4] : days < 0 ? groups[0] : days === 0 ? groups[1] : days === 1 ? groups[2] : days <= 7 ? groups[3] : groups[4];
        group.items.push({ hw, index, days, due });
    });

    let html = '';
    let shown = 0;
    groups.forEach(group => {
        if (!group.items.length) return;
        html += `<li class="hw-group-head hw-group-${group.key}"><span>${group.label}</span><small>${group.items.length}</small></li>`;
        group.items.forEach(({ hw, index, days, due }) => {
            const dateText = isNaN(days) ? '' : due.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
            const when = isNaN(days) ? 'No date'
                : days < 0 ? `Was due ${dateText} · ${-days} day${days === -1 ? '' : 's'} late`
                : days === 0 ? 'Today'
                : days === 1 ? `Tomorrow · ${dateText}`
                : `${dateText} · in ${days} days`;
            html += `
            <li class="hw-item${days < 0 ? ' hw-overdue' : ''}" style="animation-delay: ${Math.min(shown++, 8) * 40}ms; --hw-hue:${subjectHue(hw.subject)}">
                <div class="hw-info">
                    <strong>${escapeHTML(hw.task)}</strong>
                    <span><b class="hw-subject"><i class="hw-dot"></i>${escapeHTML(hw.subject || 'No subject')}</b>${hw.classId ? '<em class="hw-from-class">From your class</em>' : ''} · ${escapeHTML(when)}</span>
                </div>
                <button class="done-btn" onclick="completeHomework(${index}, this)" aria-label="Mark ${escapeHTML(hw.task)} as done">
                    <span class="done-circle"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path class="done-check" d="m5 12.5 4.5 4.5L19 7.5"/></svg></span>
                    <span class="done-label">Done</span>
                </button>
            </li>`;
        });
    });
    list.innerHTML = html;
}

// Homework subject filter ('all' or a subject name) and each subject's colour
var hwSubjectFilter = 'all';

var SUBJECT_HUES = [230, 345, 28, 160, 275, 48, 195, 5, 125, 305, 210, 85];

function subjectHue(subject) {
    // Subjects from the list take turns through the colours, so common ones never match
    const known = SUBJECT_LIST.indexOf(subject);
    if (known !== -1) return SUBJECT_HUES[known % SUBJECT_HUES.length];
    let h = 0;
    for (const ch of String(subject || '')) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return SUBJECT_HUES[h % SUBJECT_HUES.length];
}

document.getElementById('hw-filter')?.addEventListener('click', e => {
    const chip = e.target.closest('.hw-filter-chip');
    if (!chip) return;
    hwSubjectFilter = chip.dataset.subject || 'all';
    renderHomework();
});

// Quick due dates under the date box
document.getElementById('hw-date-chips')?.addEventListener('click', e => {
    const chip = e.target.closest('button[data-days]');
    if (!chip) return;
    const date = new Date();
    date.setDate(date.getDate() + parseInt(chip.dataset.days, 10));
    document.getElementById('hw-deadline').value = formatDateString(date);
    document.querySelectorAll('#hw-date-chips button').forEach(b => b.classList.toggle('active', b === chip));
});
document.getElementById('hw-deadline')?.addEventListener('input', () => {
    document.querySelectorAll('#hw-date-chips button').forEach(b => b.classList.remove('active'));
});

// If the page stays open past 8 AM, switch the dashboard from today to the next school day by itself
let dashboardSwitchTimer = null;
function scheduleDashboardSwitch() {
    clearTimeout(dashboardSwitchTimer);
    const now = new Date();
    if (now.getHours() >= PLAN_TODAY_UNTIL_HOUR) return;
    const at = new Date(now);
    at.setHours(PLAN_TODAY_UNTIL_HOUR, 0, 5, 0);
    dashboardSwitchTimer = setTimeout(() => { if (appState.user) renderDashboard(); }, at - now);
}

function renderDashboard() {
    const dateLine = document.getElementById('dash-date');
    if (dateLine) dateLine.innerText = new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });

    // Plan for today until 8 AM on a school day (still time to pack), otherwise the next school day
    const planning = getPlanningDay();
    const nextSchoolDay = planning.date;
    const tmrwDay = getDayOrderForDate(nextSchoolDay);
    const tomorrow = new Date();
    tomorrow.setHours(0, 0, 0, 0);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const isTomorrow = nextSchoolDay.getTime() === tomorrow.getTime();
    const nextLabel = planning.isToday ? 'Today' : isTomorrow ? 'Tomorrow' : nextSchoolDay.toLocaleDateString(undefined, { weekday: 'long' });
    const tomorrowLabel = document.getElementById('dash-tomorrow-label');
    if (tomorrowLabel) tomorrowLabel.innerText = nextLabel;
    const uniformFoot = document.getElementById('dash-uniform-foot');
    if (uniformFoot) uniformFoot.innerText = planning.isToday ? 'For today' : 'For your next school day';
    scheduleDashboardSwitch();
    let dayOrderText = dayOrderLabel(tmrwDay);
    if (!planning.isToday && !isTomorrow) {
        const holidayName = getHoliday(tomorrow);
        const reason = holidayName !== undefined ? `Tomorrow is a holiday${holidayName ? ` (${holidayName})` : ''}` : 'No school tomorrow';
        dayOrderText = `${reason}. Next school day: ${nextSchoolDay.toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })}, ${dayOrderLabel(tmrwDay)}`;
    }
    document.getElementById('dash-day-order-display').innerText = dayOrderText;

    // School occasion today or tomorrow (the reminder the day before)
    const occasionEl = document.getElementById('dash-occasion');
    if (occasionEl) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const todayOccasion = getOccasion(today);
        const tomorrowOccasion = getOccasion(tomorrow);
        const parts = [];
        if (todayOccasion) parts.push(`Today: ${todayOccasion}`);
        if (tomorrowOccasion) parts.push(`Tomorrow: ${tomorrowOccasion}`);
        occasionEl.hidden = parts.length === 0;
        occasionEl.querySelector('span').innerText = parts.join(' · ');
    }

    // Uniform
    const unif = appState.uniforms[dayKey(tmrwDay)];
    document.getElementById('dash-uniform').innerText = unif ? unif : "Not set yet";
    document.getElementById('dash-uniform-setup').hidden = !!unif;

    // Subjects & Books
    // Get ALL unique subjects to know our master list
    let allSubjects = new Set();
    const totalDays = parseInt(appState.settings.totalDays) || 6;
    Object.entries(appState.timetable).forEach(([day, dayList]) => {
        if (day !== 'half' && parseInt(day) > totalDays) return; // ignore day orders that were removed in setup
        dayList.forEach(sub => {
            if (sub.trim() !== '') allSubjects.add(sub.trim());
        });
    });

    // Get tomorrow's subjects
    let tmrwSubjects = new Set();
    const dayList = appState.timetable[dayKey(tmrwDay)] || [];
    dayList.forEach(sub => {
        if (sub.trim() !== '') tmrwSubjects.add(sub.trim());
    });

    // Pack list = tomorrow's subjects
    const packListEl = document.getElementById('dash-pack-list');
    packListEl.innerHTML = '';
    if (tmrwSubjects.size === 0) {
        packListEl.innerHTML = '<li class="empty-state">No subjects set for this day order yet.</li>' +
            '<li><button type="button" class="btn secondary-btn btn-sm dash-empty-action" data-goto="timetable">Fill in your timetable</button></li>';
    } else {
        tmrwSubjects.forEach(sub => {
            packListEl.innerHTML += `<li>${escapeHTML(sub)}</li>`;
        });
    }

    // Leave list = All subjects minus tomorrow's subjects
    const leaveListEl = document.getElementById('dash-leave-list');
    leaveListEl.innerHTML = '';
    let leftBehind = 0;
    allSubjects.forEach(sub => {
        if (!tmrwSubjects.has(sub)) {
            leaveListEl.innerHTML += `<li>${escapeHTML(sub)}</li>`;
            leftBehind++;
        }
    });
    
    if (leftBehind === 0) {
        leaveListEl.innerHTML = '<li class="empty-state">No other books.</li>';
    }

    // Homework Alert (due within 2 days)
    const hwList = document.getElementById('dash-homework-list');
    hwList.innerHTML = '';
    const now = new Date();
    let urgentHw = 0;

    appState.homework.forEach(hw => {
        const diffTime = parseDay(hw.date) - now;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
        if (diffDays <= 3) { // Shows due soon
            const when = diffDays < 0 ? 'Overdue' : diffDays === 0 ? 'Today' : diffDays === 1 ? 'Tomorrow' : `In ${diffDays} days`;
            hwList.innerHTML += `<li class="${diffDays < 0 ? 'overdue' : ''}"><span class="due-task">${escapeHTML(hw.task)}</span><span class="due-when">${when}</span></li>`;
            urgentHw++;
        }
    });

    if (urgentHw === 0) {
        hwList.innerHTML = '<li class="empty-state">Nothing due soon. Nice.</li>';
    }

    renderHomeworkStreak();
    renderOnboarding();
    renderProgress();

    renderExams();
    renderStudyPlan();
}

// --- Get started (dashboard) ---
// The first things a new student should set up, each with a button that goes there. A step ticks
// itself off once it's done; the card goes away when all are done or "Hide" is pressed.
function gotoPage(tab, after) {
    document.querySelector(`.dock-item[data-tab="${tab}"]`)?.click();
    if (after) setTimeout(after, 50);
}

function onboardingSteps() {
    const timetableFilled = Object.entries(appState.timetable || {})
        .some(([key, list]) => key !== 'half' && (list || []).some(Boolean));
    const steps = [
        { id: 'school', label: 'Tell us how your school counts days', hint: 'How many day orders, and which one today is.',
          done: !!appState.settings.setupDone || timetableFilled, go: () => gotoPage('timetable', () => showTimetableTab('school')) },
        { id: 'timetable', label: 'Fill in your timetable', hint: 'So the dashboard knows which books to pack.',
          done: timetableFilled, go: () => gotoPage('timetable', () => {
              showTimetableTab('school');
              document.getElementById('setup-step-timetable')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }) },
        { id: 'uniforms', label: 'Pick your uniforms', hint: 'Regular or sports, for each day order.',
          done: Object.keys(appState.uniforms || {}).length > 0, go: () => gotoPage('timetable', () => {
              showTimetableTab('school');
              document.getElementById('setup-step-uniforms')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }) },
        { id: 'homework', label: 'Add your homework', hint: 'You\'ll see what\'s due soon right here.',
          done: !!appState.settings.addedHomework || appState.homework.length > 0, go: () => gotoPage('homework') }
    ];
    if (typeof isOnlineAccount === 'function' && isOnlineAccount()) {
        steps.push({ id: 'class', label: 'Join your class', hint: 'Ask your class admin for the class code.',
            done: (window.Classes?.classCount?.() || 0) > 0, go: () => gotoPage('classes') });
    }
    // The notification code is further down the file, so it may not be ready on the very first draw
    let pushOn = null;
    try {
        if ('serviceWorker' in navigator && 'Notification' in window) pushOn = !!getPushPrefs().enabled;
    } catch (e) { /* not ready yet: skip this step for now */ }
    if (pushOn !== null) {
        steps.push({ id: 'push', label: 'Turn on phone notifications', hint: 'For messages, class homework and reminders.',
            done: pushOn, go: () => gotoPage('settings', () => {
                document.getElementById('push-card')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }) });
    }
    return steps;
}

function renderOnboarding() {
    const card = document.getElementById('onboarding-card');
    if (!card || !appState.user) return;
    const steps = onboardingSteps();
    const doneCount = steps.filter(s => s.done).length;
    card.hidden = !!appState.settings.onboardingHidden || doneCount === steps.length;
    if (card.hidden) return;
    document.getElementById('onboarding-progress').innerText = `${doneCount} of ${steps.length} done`;
    const list = document.getElementById('onboarding-list');
    list.innerHTML = steps.map(s => `
        <li class="onboarding-step${s.done ? ' done' : ''}">
            <span class="onboarding-check" aria-hidden="true">${s.done ? '✓' : ''}</span>
            <span class="onboarding-text"><strong>${escapeHTML(s.label)}</strong><small>${escapeHTML(s.hint)}</small></span>
            ${s.done ? '<span class="onboarding-done">Done</span>' : `<button type="button" class="btn secondary-btn btn-sm" data-step="${s.id}">Go</button>`}
        </li>`).join('');
    list.querySelectorAll('[data-step]').forEach(btn => {
        btn.addEventListener('click', () => steps.find(s => s.id === btn.dataset.step)?.go());
    });
}

document.getElementById('onboarding-hide')?.addEventListener('click', () => {
    appState.settings.onboardingHidden = true;
    saveState();
});

// Buttons in empty dashboard boxes ("Set your uniforms", "Fill in your timetable")
document.getElementById('dash-uniform-setup')?.addEventListener('click', () => onboardingSteps().find(s => s.id === 'uniforms').go());
document.getElementById('dash-pack-list')?.addEventListener('click', (e) => {
    if (e.target.closest('[data-goto="timetable"]')) onboardingSteps().find(s => s.id === 'timetable').go();
});

// --- Homework streak ---
// Counts the days in a row with no overdue homework. The streak starts the first day nothing is
// overdue and breaks as soon as something is (homework due before today and not ticked done).
let streakSaveTimer = null;

function renderHomeworkStreak() {
    const el = document.getElementById('dash-streak');
    if (!el) return;
    const today = formatDateString(new Date());
    const overdue = appState.homework.filter(hw => hw.date && formatDateString(parseDay(hw.date)) < today).length;
    if (!appState.streak || typeof appState.streak !== 'object') appState.streak = { start: null, best: 0 };
    const streak = appState.streak;
    const before = JSON.stringify(streak);
    if (overdue) streak.start = null;
    else if (!streak.start || streak.start > today) streak.start = today;
    const days = streak.start ? Math.round((parseDay(today) - parseDay(streak.start)) / 86400000) + 1 : 0;
    if (days > (streak.best || 0)) streak.best = days;
    // Save it after drawing, not while drawing (saving redraws the page)
    if (JSON.stringify(streak) !== before && appState.user) {
        clearTimeout(streakSaveTimer);
        streakSaveTimer = setTimeout(saveState, 0);
    }

    el.classList.toggle('broken', !!overdue);
    if (overdue) {
        el.innerText = `Finish your ${overdue === 1 ? 'overdue homework' : `${overdue} overdue homework`} to start a 🔥 streak`;
    } else if (days === 1) {
        el.innerText = '🔥 Day 1 with nothing overdue. Keep it going!';
    } else {
        el.innerText = `🔥 ${days} days in a row with nothing overdue${streak.best > days ? ` · best ${streak.best}` : ''}`;
    }
}

// --- Rewards: XP, levels, a forgiving study streak, weekly goals and personal bests ---
// Made to feel good, never stressful: XP only ever goes up, the streak lets you miss one day a
// week, weekly goals simply start fresh on Monday, and it can be hidden in Settings.
// appState.rewards = {
//   log: { "YYYY-MM-DD": { xp, focus (minutes), hw (homework done), session (longest session, min) } },
//   bestSession, bestStreak,            // personal bests that can't be worked out from the log
//   badges: { "<Monday>": ["focus60", ...] }  // weekly goals already celebrated
// }
// The log is kept forever (one small entry per day), so XP never shrinks.
const LEVEL_NAMES = ['Fresh Start', 'Page Turner', 'Note Taker', 'Focus Finder', 'Steady Climber',
    'Deep Diver', 'Brain Builder', 'Study Star', 'Knowledge Knight', 'Scholar', 'Mastermind', 'Legend'];
const STREAK_MIN_FOCUS = 10; // minutes of focus that count as a study day (or finishing any homework)

function rewardsState() {
    let r = appState.rewards;
    if (!r || typeof r !== 'object') {
        // First time: turn the focus minutes already saved into XP, so nobody starts from zero
        r = { log: {}, bestSession: 0, bestStreak: 0, badges: {} };
        Object.entries(appState.focusLog || {}).forEach(([day, subjects]) => {
            const minutes = Object.values(subjects || {}).reduce((a, b) => a + (Number(b) || 0), 0);
            if (minutes > 0) r.log[day] = { xp: minutes, focus: minutes, hw: 0, session: 0 };
        });
        appState.rewards = r;
        // Goals already reached before rewards existed don't pop up as new
        r.badges[mondayOf(formatDateString(new Date()))] = weeklyGoals(r).filter(g => g.value >= g.goal).map(g => g.id);
    }
    r.log ||= {};
    r.badges ||= {};
    return r;
}

const rewardDay = (r, day) => (r.log[day] ||= { xp: 0, focus: 0, hw: 0, session: 0 });
const totalXp = r => Object.values(r.log).reduce((sum, e) => sum + (e.xp || 0), 0);

// 100 XP for level 2, then each level needs 50 more than the last
function levelInfo(xp) {
    let level = 1, need = 100, into = xp;
    while (into >= need) { into -= need; level++; need = 100 + 50 * (level - 1); }
    const name = LEVEL_NAMES[Math.min(level, LEVEL_NAMES.length) - 1] + (level > LEVEL_NAMES.length ? ` ${level - LEVEL_NAMES.length + 1}` : '');
    return { level, into, need, name };
}

const isStudyDay = e => !!e && ((e.focus || 0) >= STREAK_MIN_FOCUS || (e.hw || 0) > 0);

function mondayOf(day) {
    const d = parseDay(day);
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    return formatDateString(d);
}

// Days in a row with some studying. Today only counts once it's done, so the streak never "breaks"
// in the morning, and one missed day per week (Monday to Sunday) is forgiven as a rest day.
function studyStreak(r) {
    const today = formatDateString(new Date());
    const d = parseDay(today);
    if (!isStudyDay(r.log[today])) d.setDate(d.getDate() - 1);
    let days = 0;
    const restUsed = {};
    for (let i = 0; i < 400; i++) {
        const key = formatDateString(d);
        if (isStudyDay(r.log[key])) days++;
        else {
            const week = mondayOf(key);
            if (restUsed[week]) break;
            restUsed[week] = true;
        }
        d.setDate(d.getDate() - 1);
    }
    return { days, restUsedThisWeek: !!restUsed[mondayOf(today)] };
}

function weeklyGoals(r) {
    const week = thisWeekDays();
    const entries = week.map(day => r.log[day] || {});
    const focus = entries.reduce((a, e) => a + (e.focus || 0), 0);
    const hw = entries.reduce((a, e) => a + (e.hw || 0), 0);
    const studyDays = entries.filter(isStudyDay).length;
    const longest = Math.max(0, ...entries.map(e => e.session || 0));
    return [
        { id: 'focus60', icon: '⏱️', label: 'Focus for an hour', value: focus, goal: 60, unit: ' min' },
        { id: 'hw3', icon: '✅', label: 'Finish 3 homework', value: hw, goal: 3, unit: '' },
        { id: 'days4', icon: '📅', label: 'Study on 4 days', value: studyDays, goal: 4, unit: '' },
        { id: 'deep25', icon: '🎯', label: 'One 25-minute session', value: longest, goal: 25, unit: ' min' }
    ];
}

function personalBests(r, currentStreak = 0) {
    const entries = Object.values(r.log);
    const longestStreak = Math.max(r.bestStreak || 0, currentStreak);
    const weeks = {};
    Object.entries(r.log).forEach(([day, e]) => { const w = mondayOf(day); weeks[w] = (weeks[w] || 0) + (e.xp || 0); });
    return [
        { label: 'Longest focus', value: r.bestSession ? formatMinutes(r.bestSession) : '–' },
        { label: 'Best focus day', value: (() => { const m = Math.max(0, ...entries.map(e => e.focus || 0)); return m ? formatMinutes(m) : '–'; })() },
        { label: 'Longest streak', value: longestStreak ? `${longestStreak} day${longestStreak === 1 ? '' : 's'}` : '–' },
        { label: 'Best week', value: (() => { const x = Math.max(0, ...Object.values(weeks)); return x ? `${x} XP` : '–'; })() }
    ];
}

const rewardsOn = () => !appState.settings?.rewardsOff;

// Add XP for today, then celebrate anything new: a level, a weekly goal, a longer streak
function grantXp(xp, reason, from) {
    const r = rewardsState();
    const before = levelInfo(totalXp(r));
    const today = rewardDay(r, formatDateString(new Date()));
    today.xp += xp;
    const after = levelInfo(totalXp(r));

    const streak = studyStreak(r).days;
    if (streak > (r.bestStreak || 0)) r.bestStreak = streak;

    const weekId = mondayOf(formatDateString(new Date()));
    const celebrated = (r.badges[weekId] ||= []);
    const newGoals = weeklyGoals(r).filter(g => g.value >= g.goal && !celebrated.includes(g.id));
    newGoals.forEach(g => celebrated.push(g.id));
    // Only this week's goals are kept
    Object.keys(r.badges).forEach(w => { if (w !== weekId) delete r.badges[w]; });

    if (!rewardsOn()) return;
    // The XP first, then anything bigger right after it
    const big = after.level > before.level ? `Level ${after.level}: ${after.name}!`
        : newGoals.length ? `${newGoals[0].icon} Weekly goal done: ${newGoals[0].label}` : null;
    if (reason) celebrate(`+${xp} XP · ${reason}`, 'small', from);
    if (big) setTimeout(() => celebrate(big, 'big', from), reason ? 1300 : 0);
}

// Homework: 10 XP, or 15 when it's finished before the day it's due
function rewardHomework(task, from) {
    if (!task || !appState.user) return;
    const r = rewardsState();
    rewardDay(r, formatDateString(new Date())).hw += 1;
    const early = task.date && formatDateString(parseDay(task.date)) > formatDateString(new Date());
    grantXp(early ? 15 : 10, early ? 'Homework done early' : 'Homework done', from);
}

// Focus: 1 XP a minute, counted quietly; it celebrates every 25 minutes of a session
let focusSession = { minutes: 0, last: 0 };
function rewardFocus(minutes) {
    if (!appState.user) return;
    const r = rewardsState();
    const now = Date.now();
    if (now - focusSession.last > 3 * 60000) focusSession.minutes = 0; // a new session
    focusSession.last = now;
    const beforeSession = focusSession.minutes;
    focusSession.minutes += minutes;
    const day = rewardDay(r, formatDateString(new Date()));
    day.focus += minutes;
    day.session = Math.max(day.session || 0, focusSession.minutes);
    r.bestSession = Math.max(r.bestSession || 0, focusSession.minutes);
    const milestone = Math.floor(focusSession.minutes / 25) > Math.floor(beforeSession / 25);
    grantXp(minutes, milestone ? `${focusSession.minutes} minutes of focus` : null);
    saveState();
}

// A small "+XP" pop, or a bigger one with confetti for levels and weekly goals
function celebrate(text, size, from) {
    document.querySelectorAll('.xp-toast').forEach(t => t.remove()); // one at a time
    const toast = document.createElement('div');
    toast.className = `xp-toast ${size}`;
    toast.setAttribute('role', 'status');
    toast.textContent = text;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), size === 'big' ? 3200 : 2200);
    if (size === 'big' || document.documentElement.dataset.skin === 'quest') confetti(from, size === 'big' ? 36 : 14);
}

function confetti(from, count) {
    if (reducedMotion.matches || document.documentElement.dataset.skin === 'exam') return;
    if (lightMotion.matches) count = Math.ceil(count / 3);
    const rect = from?.getBoundingClientRect?.();
    const x = rect ? rect.left + rect.width / 2 : innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : innerHeight * 0.35;
    const layer = document.createElement('div');
    layer.className = 'confetti-layer';
    layer.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < count; i++) {
        const bit = document.createElement('i');
        const angle = Math.random() * Math.PI * 2;
        const distance = 60 + Math.random() * 120;
        bit.style.left = `${x}px`;
        bit.style.top = `${y}px`;
        bit.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
        bit.style.setProperty('--dy', `${Math.sin(angle) * distance - 60}px`);
        bit.style.setProperty('--spin', `${Math.round(Math.random() * 720 - 360)}deg`);
        bit.style.setProperty('--c', `var(--confetti-${(i % 4) + 1})`);
        bit.style.animationDelay = `${Math.random() * 80}ms`;
        layer.appendChild(bit);
    }
    document.body.appendChild(layer);
    setTimeout(() => layer.remove(), 1800);
}

// Dashboard: the "Your progress" card
function renderProgress() {
    const card = document.getElementById('progress-card');
    if (!card) return;
    card.hidden = !rewardsOn() || !appState.user;
    if (card.hidden) return;
    const r = rewardsState();
    const xp = totalXp(r);
    const lvl = levelInfo(xp);
    const streak = studyStreak(r);
    const goals = weeklyGoals(r);
    const done = goals.filter(g => g.value >= g.goal).length;
    const pct = Math.round(lvl.into / lvl.need * 100);
    const streakText = streak.days === 0
        ? 'Study for 10 minutes or finish a homework to start a streak.'
        : `<strong>${streak.days}-day study streak</strong>`;
    // Three groups, side by side on a computer (a wide strip at the bottom of the dashboard)
    card.querySelector('.progress-body').innerHTML = `
        <div class="prog-col prog-col-main">
        <div class="prog-level">
            <span class="prog-badge" aria-hidden="true">${lvl.level}</span>
            <div class="prog-level-text">
                <strong>Level ${lvl.level} · ${escapeHTML(lvl.name)}</strong>
                <span>${lvl.into} / ${lvl.need} XP to level ${lvl.level + 1} · ${xp} XP in total</span>
                <div class="prog-bar" role="progressbar" aria-label="XP to the next level" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div>
            </div>
        </div>
        <p class="prog-streak"><span aria-hidden="true">🔥</span> ${streakText}
            <small>${streak.restUsedThisWeek ? 'Rest day used this week, no worries.' : 'Missing one day a week is fine: your streak stays.'}</small></p>
        </div>
        <div class="prog-col prog-col-goals">
        <div class="prog-section-head"><h4>This week</h4><span>${done} of ${goals.length} · new goals every Monday</span></div>
        <ul class="prog-goals">${goals.map(g => {
            const complete = g.value >= g.goal;
            const shown = Math.min(g.value, g.goal);
            return `<li class="${complete ? 'done' : ''}">
                <span class="prog-goal-icon" aria-hidden="true">${g.icon}</span>
                <span class="prog-goal-text"><b>${g.label}</b><small>${complete ? 'Done!' : `${shown}${g.unit} of ${g.goal}${g.unit}`}</small></span>
                <span class="prog-goal-bar" aria-hidden="true"><i style="width:${Math.round(shown / g.goal * 100)}%"></i></span>
            </li>`;
        }).join('')}</ul>
        </div>
        <div class="prog-col prog-col-bests">
        <div class="prog-section-head"><h4>Personal bests</h4></div>
        <dl class="prog-bests">${personalBests(r, streak.days).map(b => `<div><dt>${b.label}</dt><dd>${b.value}</dd></div>`).join('')}</dl>
        </div>`;
}

// Settings: the rewards can be switched off (they keep counting quietly, in case they come back on)
document.getElementById('rewards-toggle')?.addEventListener('change', (e) => {
    appState.settings.rewardsOff = !e.target.checked;
    saveState();
});

// --- Dashboard: today's home study blocks ---
// Which Home Study Plan category applies today: weekday, halfday, weekend or holiday (uses weekend blocks)
function getTodayStudyCategory() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (!isSchoolDay(today)) return getHoliday(today) !== undefined ? 'holiday' : 'weekend';
    return isHalfDay(today) ? 'halfday' : 'weekday';
}

function renderStudyPlan() {
    const list = document.getElementById('dash-study-list');
    const badge = document.getElementById('dash-study-daytype');
    const halfdayBtn = document.getElementById('dash-halfday-toggle');
    if (!list) return;

    const category = getTodayStudyCategory();
    const labels = { weekday: 'Weekday plan', halfday: 'Half-day plan', weekend: 'Weekend plan', holiday: 'Holiday: weekend plan' };
    if (badge) badge.innerText = labels[category];
    if (halfdayBtn) {
        halfdayBtn.style.display = (category === 'weekday' || category === 'halfday') ? '' : 'none';
        halfdayBtn.innerText = category === 'halfday' ? 'Back to full day' : 'Half-day today?';
    }

    const daycat = category === 'holiday' ? 'weekend' : category;
    const blocks = (appState.homeSchedule || [])
        .filter(item => item.daycat === daycat)
        .sort((a, b) => (a.start || '').localeCompare(b.start || ''));

    if (blocks.length === 0) {
        list.innerHTML = `
            <li class="empty-state">No study blocks for this kind of day yet.</li>
            <li><button type="button" class="btn secondary-btn study-plan-link">Plan study time</button></li>
        `;
        list.querySelector('.study-plan-link').addEventListener('click', () => {
            document.querySelector('li[data-tab="timetable"]')?.click();
            showTimetableTab('home');
        });
        return;
    }

    const now = new Date();
    const nowTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const actLabels = { study: 'Study', homework: 'Homework', revision: 'Revision', break: 'Break' };
    list.innerHTML = '';
    blocks.forEach(item => {
        let status = '';
        if (item.end && item.end <= nowTime) status = 'done';
        else if (item.start && item.start <= nowTime && (!item.end || nowTime < item.end)) status = 'now';
        const timeStr = item.start && item.end ? `${item.start} – ${item.end}` : (item.start || item.end || '');
        const li = document.createElement('li');
        li.className = `study-plan-item act-${escapeHTML(item.acttype)} ${status}`;
        li.innerHTML = `
            <span class="study-plan-time">${escapeHTML(timeStr)}</span>
            <span class="study-plan-subject">${escapeHTML(item.subject || actLabels[item.acttype] || 'Study')}</span>
            <span class="study-plan-tag">${status === 'now' ? 'Now' : escapeHTML(actLabels[item.acttype] || item.acttype)}</span>
        `;
        list.appendChild(li);
    });
}

document.getElementById('dash-halfday-toggle')?.addEventListener('click', () => {
    const today = new Date();
    setHalfDay(today, !isHalfDay(today));
});

setInterval(renderStudyPlan, 60000); // keep the "Now" highlight current

function renderProfile() {
    if (appState.user) {
        const nameEl = document.getElementById('profile-name');
        const gradeEl = document.getElementById('profile-grade');
        const emailEl = document.getElementById('profile-email');
        
        if (nameEl) nameEl.innerText = appState.user.name || '--';
        if (gradeEl) gradeEl.innerText = appState.user.class || '--';
        if (emailEl) emailEl.innerText = appState.user.email || '--';
        const avatar = document.getElementById('profile-avatar');
        if (avatar) avatar.textContent = (appState.user.name || '?').trim().charAt(0).toUpperCase() || '?';
    }
}

// Settings: the buttons at the top jump to each group; Log out at the bottom works like the dock's
document.querySelectorAll('.settings-jump [data-jump]').forEach(btn => btn.addEventListener('click', () => {
    const group = document.getElementById(btn.dataset.jump);
    if (!group) return;
    const top = group.getBoundingClientRect().top + window.scrollY - 90; // clear of the top bar
    window.scrollTo({ top, behavior: reducedMotion.matches || phoneNav.matches ? 'auto' : 'smooth' });
}));
document.getElementById('settings-logout-btn')?.addEventListener('click', () => document.getElementById('logout-btn')?.click());

// --- Delete account ---
// Settings > Delete my account. Online accounts are deleted by the delete-account Edge Function
// (it hands over classes, removes uploaded files, then deletes the account and every row that
// belongs to it). Then this device forgets the account too and goes back to the welcome page.
const deleteDialog = document.getElementById('delete-account-dialog');
const deleteInput = document.getElementById('delete-account-input');
const deleteMessage = document.getElementById('delete-account-message');

function showDeleteMessage(text) {
    deleteMessage.textContent = text;
    deleteMessage.hidden = !text;
}

document.getElementById('btn-delete-account')?.addEventListener('click', () => {
    if (!deleteDialog) return;
    deleteInput.value = '';
    showDeleteMessage('');
    deleteDialog.showModal();
    deleteInput.focus();
});
document.getElementById('delete-account-cancel')?.addEventListener('click', () => deleteDialog.close());
deleteInput?.addEventListener('input', () => showDeleteMessage(''));

// Forget the account on this device, without saving anything online (it's gone there)
function forgetAccountHere() {
    const email = (appState.user?.email || '').toLowerCase();
    if (email) delete allUsers[email];
    try {
        localStorage.setItem(USERS_KEY, JSON.stringify(allUsers));
    } catch (e) { /* storage full: the account is still removed from the list in memory */ }
    localStorage.removeItem(SESSION_KEY);
    leaveAccountKey();
    try { storeGroqRecord(email); } catch (e) { /* storage full: nobody can read it without the account */ }
    appState = JSON.parse(JSON.stringify(defaultState));
    checkAuth();
}

document.getElementById('delete-account-go')?.addEventListener('click', async (e) => {
    if (deleteInput.value.trim() !== 'DELETE') {
        showDeleteMessage('Type DELETE in capital letters to confirm.');
        deleteInput.focus();
        return;
    }
    const button = e.currentTarget;
    button.disabled = true;
    button.textContent = 'Deleting…';
    try {
        if (cloud && appState.user?.cloudId) {
            const { data, error } = await cloud.functions.invoke('delete-account', { body: { confirm: 'DELETE' } });
            if (error || !data?.ok) {
                let body = null;
                try { body = await error?.context?.json(); } catch (err) { /* not JSON */ }
                showDeleteMessage(body?.message || data?.message || 'Couldn\'t delete your account just now. Check your internet and try again.');
                return;
            }
            // Nothing more to save online: stop syncing, then sign out
            plannerDirty = false;
            stopCloudChat();
            stopPlannerSync();
            cloud.auth.signOut().catch(() => {});
        }
        deleteDialog.close();
        forgetAccountHere();
        alert('Your account has been deleted. Thanks for using Procrastinote.');
    } finally {
        button.disabled = false;
        button.textContent = 'Delete for good';
    }
});

// --- Report an AI reply ---
// A "Report" button under AI answers (the AI helper and AI buddies) opens a short form. Reports
// go to the ai_reports table, which only the site owner can read.
const reportDialog = document.getElementById('ai-report-dialog');
let reportTarget = null; // { source, question, reply, button }

function openAiReport(target) {
    if (!reportDialog) return;
    reportTarget = target;
    document.getElementById('ai-report-quote').textContent = target.reply.length > 300 ? `${target.reply.slice(0, 300)}…` : target.reply;
    document.getElementById('ai-report-details').value = '';
    const first = reportDialog.querySelector('input[name="ai-report-reason"]');
    if (first) first.checked = true;
    const message = document.getElementById('ai-report-message');
    message.hidden = true;
    document.getElementById('ai-report-send').hidden = false;
    reportDialog.showModal();
}

// A small "Report" button to put under an AI answer
function aiReportButton(source, question, reply) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ai-report-btn';
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 21V4h11l-1.5 4L16 12H5"/></svg>Report';
    btn.setAttribute('aria-label', 'Report this AI reply');
    btn.addEventListener('click', () => openAiReport({ source, question, reply, button: btn }));
    return btn;
}

document.getElementById('ai-report-cancel')?.addEventListener('click', () => reportDialog.close());
document.getElementById('ai-report-send')?.addEventListener('click', async (e) => {
    if (!reportTarget) return;
    const sendBtn = e.currentTarget;
    const message = document.getElementById('ai-report-message');
    const reason = reportDialog.querySelector('input[name="ai-report-reason"]:checked')?.value || 'other';
    const details = document.getElementById('ai-report-details').value.trim().slice(0, 500);
    sendBtn.disabled = true;
    try {
        if (cloud && appState.user?.cloudId) {
            const { error } = await cloud.from('ai_reports').insert({
                reporter_id: appState.user.cloudId,
                source: reportTarget.source,
                question: (reportTarget.question || '').slice(0, 4000) || null,
                reply: reportTarget.reply.slice(0, 8000),
                reason,
                details: details || null
            });
            if (error) {
                message.textContent = 'Couldn\'t send the report just now. Check your internet and try again.';
                message.hidden = false;
                return;
            }
        }
        message.textContent = 'Thanks. Your report was sent, and it helps keep the AI safe for everyone.';
        message.hidden = false;
        sendBtn.hidden = true;
        if (reportTarget.button) {
            reportTarget.button.textContent = 'Reported';
            reportTarget.button.disabled = true;
        }
        setTimeout(() => { if (reportDialog.open) reportDialog.close(); }, 1600);
    } finally {
        sendBtn.disabled = false;
    }
});

// --- Action Bindings ---

// School setup, uniforms and the timetable save by themselves when something is picked
// (see renderSettings and renderTimetable)


// --- Home Schedule Logic ---
function renderHomeSchedule(filter = 'all') {
    if (!appState.homeSchedule) appState.homeSchedule = [];
    const listEl = document.getElementById('home-schedule-list');
    const emptyEl = document.getElementById('home-schedule-empty');
    if (!listEl) return;

    const filtered = filter === 'all' 
        ? appState.homeSchedule 
        : appState.homeSchedule.filter(item => item.daycat === filter);

    // Remove all items except empty state
    Array.from(listEl.children).forEach(ch => { if (ch.id !== 'home-schedule-empty') ch.remove(); });

    if (filtered.length === 0) {
        if (emptyEl) emptyEl.style.display = 'block';
        return;
    }
    if (emptyEl) emptyEl.style.display = 'none';

    // Sort by start time
    const sorted = [...filtered].sort((a, b) => (a.start || '').localeCompare(b.start || ''));
    const acttypeLabels = { study: 'Study Session', homework: 'Homework Time', revision: 'Revision', break: 'Break' };
    const acttypeColors = { study: '#3b82f6', homework: '#8b5cf6', revision: '#10b981', break: '#f59e0b' };

    // "All": grouped by kind of day, each with its total study time
    const minutesOf = item => {
        const [sh, sm] = (item.start || '').split(':').map(Number);
        const [eh, em] = (item.end || '').split(':').map(Number);
        const mins = (eh * 60 + em) - (sh * 60 + sm);
        return isNaN(mins) || mins < 0 ? 0 : mins;
    };
    const groupOrder = filter === 'all' ? ['weekday', 'weekend', 'halfday'] : [filter];
    const groupNames = { weekday: 'Weekdays', weekend: 'Weekends', halfday: 'Half-days' };
    const ordered = [];
    groupOrder.forEach(cat => {
        const items = sorted.filter(item => item.daycat === cat);
        if (!items.length) return;
        const study = items.filter(item => item.acttype !== 'break').reduce((sum, item) => sum + minutesOf(item), 0);
        const hours = Math.floor(study / 60);
        const studyText = study ? `${hours ? `${hours} h ` : ''}${study % 60 ? `${study % 60} min` : ''}`.trim() + ' of work' : '';
        ordered.push({ head: groupNames[cat] || cat, studyText });
        items.forEach(item => ordered.push(item));
    });
    // Anything with an unknown kind of day goes last
    sorted.filter(item => !groupOrder.includes(item.daycat) && filter === 'all').forEach(item => ordered.push(item));

    ordered.forEach(item => {
        if (item.head) {
            const head = document.createElement('div');
            head.className = 'schedule-group-head';
            head.innerHTML = `<span>${escapeHTML(item.head)}</span>${item.studyText ? `<small>${escapeHTML(item.studyText)}</small>` : ''}`;
            listEl.appendChild(head);
            return;
        }
        const div = document.createElement('div');
        div.className = 'schedule-item';
        const color = acttypeColors[item.acttype] || '#3b82f6';
        const timeStr = item.start && item.end ? `${item.start} – ${item.end}` : (item.start || item.end || '');
        div.innerHTML = `
            <div class="schedule-item-color-bar" style="background: ${color};"></div>
            <div class="schedule-item-body">
                <div class="schedule-item-time">${escapeHTML(timeStr)}</div>
                <div class="schedule-item-subject">${escapeHTML(item.subject || 'General')}</div>
                <div class="schedule-item-badges">
                    <span class="schedule-badge" style="background: ${color}22; color: ${color};">${escapeHTML(acttypeLabels[item.acttype] || item.acttype)}</span>
                </div>
            </div>
            <button class="schedule-delete-btn" onclick="deleteScheduleItem('${item.id}')" title="Remove">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
        `;
        listEl.appendChild(div);
    });
}

window.deleteScheduleItem = function(id) {
    if (!appState.homeSchedule) return;
    appState.homeSchedule = appState.homeSchedule.filter(i => i.id !== id);
    saveState();
    const activeFilter = document.querySelector('.hs-pill.active')?.getAttribute('data-filter') || 'all';
    renderHomeSchedule(activeFilter);
};

// Setup home schedule form dropdowns & handlers
(function initHomeSchedule() {
    const daycatOptions = [
        { label: 'Weekday (Mon–Fri)', value: 'weekday' },
        { label: 'Weekend (Sat–Sun)', value: 'weekend' },
        { label: 'Half-day', value: 'halfday' }
    ];
    const acttypeOptions = [
        { label: 'Study Session', value: 'study' },
        { label: 'Homework Time', value: 'homework' },
        { label: 'Revision', value: 'revision' },
        { label: 'Break', value: 'break' }
    ];

    setupCustomDropdown('hs-daycat-display', 'hs-daycat-options', 'hs-daycat', daycatOptions, () => {});
    setupCustomDropdown('hs-acttype-display', 'hs-acttype-options', 'hs-acttype', acttypeOptions, () => {});

    document.getElementById('btn-add-schedule-block')?.addEventListener('click', () => {
        const daycat = document.getElementById('hs-daycat')?.value || 'weekday';
        const acttype = document.getElementById('hs-acttype')?.value || 'study';
        const subject = document.getElementById('hs-subject')?.value.trim() || '';
        const start = document.getElementById('hs-start')?.value || '';
        const end = document.getElementById('hs-end')?.value || '';

        if (!start && !end) {
            const btn = document.getElementById('btn-add-schedule-block');
            btn.classList.add('shake-error');
            setTimeout(() => btn.classList.remove('shake-error'), 600);
            return;
        }

        if (start && end && end <= start) {
            const endInput = document.getElementById('hs-end');
            endInput.classList.add('shake-error');
            setTimeout(() => endInput.classList.remove('shake-error'), 600);
            alert('The end time needs to be after the start time.');
            return;
        }

        if (!appState.homeSchedule) appState.homeSchedule = [];
        appState.homeSchedule.push({ id: 'hs_' + Date.now(), daycat, acttype, subject, start, end });
        saveState();

        // Reset form
        if (document.getElementById('hs-subject')) document.getElementById('hs-subject').value = '';
        if (document.getElementById('hs-start')) document.getElementById('hs-start').value = '';
        if (document.getElementById('hs-end')) document.getElementById('hs-end').value = '';

        const activeFilter = document.querySelector('.hs-pill.active')?.getAttribute('data-filter') || 'all';
        renderHomeSchedule(activeFilter);
    });

    // Filter pills
    document.getElementById('hs-filter-pills')?.addEventListener('click', (e) => {
        const pill = e.target.closest('.hs-pill');
        if (!pill) return;
        document.querySelectorAll('.hs-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        renderHomeSchedule(pill.getAttribute('data-filter') || 'all');
    });
})();

// Timetable tab switch ('school' or 'home')
function showTimetableTab(tab) {
    const isHome = tab === 'home';
    const schoolBtn = document.getElementById('tt-school-btn');
    const homeBtn = document.getElementById('tt-home-btn');
    schoolBtn?.classList.toggle('active', !isHome);
    homeBtn?.classList.toggle('active', isHome);
    schoolBtn?.setAttribute('aria-selected', String(!isHome));
    homeBtn?.setAttribute('aria-selected', String(isHome));
    document.getElementById('school-timetable-view').style.display = isHome ? 'none' : 'block';
    document.getElementById('home-timetable-view').style.display = isHome ? 'block' : 'none';
}

document.getElementById('tt-school-btn')?.addEventListener('click', () => showTimetableTab('school'));
document.getElementById('tt-home-btn')?.addEventListener('click', () => showTimetableTab('home'));


// Helper to calculate the next working day (excluding Saturday/Sunday)
function getNextWorkingDay() {
    const date = new Date();
    // Move to tomorrow
    date.setDate(date.getDate() + 1);
    // Move past Saturday and Sunday
    while (date.getDay() === 0 || date.getDay() === 6) {
        date.setDate(date.getDate() + 1);
    }
    const yyyy = date.getFullYear();
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
}

// Homework setup
document.getElementById('homework-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const taskInput = document.getElementById('hw-task');
    const task = taskInput.value.trim();
    const subject = document.getElementById('hw-subject').value;
    if (!task) {
        taskInput.classList.add('shake-error');
        setTimeout(() => taskInput.classList.remove('shake-error'), 600);
        return;
    }
    if (!subject) {
        const subjectDisplay = document.getElementById('hw-subject-display');
        subjectDisplay?.classList.add('shake-error');
        setTimeout(() => subjectDisplay?.classList.remove('shake-error'), 600);
        alert('Pick a subject for this homework.');
        return;
    }
    let deadlineDate = document.getElementById('hw-deadline').value;
    if (!deadlineDate) {
        deadlineDate = getNextWorkingDay();
    }
    const hw = {
        id: 'hw_' + Date.now(), // lets account sync merge changes from two devices
        task,
        subject,
        date: deadlineDate
    };
    appState.homework.push(hw);
    appState.settings.addedHomework = true; // "Get started" step done

    // Clear inputs
    document.getElementById('hw-task').value = '';
    const hiddenSub = document.getElementById('hw-subject');
    hiddenSub.value = '';
    const displaySub = document.getElementById('hw-subject-display');
    if (displaySub) {
        displaySub.innerText = 'Select Subject';
        displaySub.classList.remove('has-value');
    }
    document.getElementById('hw-deadline').value = '';
    document.querySelectorAll('#hw-date-chips button').forEach(b => b.classList.remove('active'));

    saveState();
});

// Finishing homework: the check draws itself, then the item slides away
window.completeHomework = function(index, button) {
    const li = button?.closest('li');
    if (!li || reducedMotion.matches) {
        rewardHomework(appState.homework[index]);
        appState.homework.splice(index, 1);
        saveState();
        return;
    }
    if (li.classList.contains('completing')) return; // already on its way out
    const task = appState.homework[index];
    rewardHomework(task, button);
    li.classList.add('completing');
    setTimeout(() => {
        li.style.height = `${li.offsetHeight}px`;
        void li.offsetHeight;
        li.classList.add('leaving');
    }, 420);
    setTimeout(() => {
        const current = appState.homework.indexOf(task);
        if (current !== -1) appState.homework.splice(current, 1);
        saveState();
    }, 1050);
}

// --- Notebook Logic ---
let selectedNotebookIds = new Set();
let notebookSelecting = false; // "Select" mode: tick notes to download or delete them together

function updateBulkActionsBar() {
    const bulkBar = document.getElementById('notebook-bulk-bar');
    const selectedCountEl = document.getElementById('nb-selected-count');
    const selectAllCheckbox = document.getElementById('nb-select-all');
    const bulkButtonsContainer = document.querySelector('.bulk-buttons-container');

    if (!bulkBar) return;
    const selectBtn = document.getElementById('btn-select-notes');
    if (selectBtn) {
        selectBtn.innerText = notebookSelecting ? 'Done' : 'Select';
        selectBtn.hidden = !(appState.notebooks && appState.notebooks.length > 0);
    }

    if (notebookSelecting && appState.notebooks && appState.notebooks.length > 0) {
        bulkBar.hidden = false;
        if (selectedCountEl) {
            selectedCountEl.innerText = `${selectedNotebookIds.size} selected`;
        }
        if (selectAllCheckbox) {
            const shownIds = shownNoteIds || [];
            selectAllCheckbox.checked = shownIds.length > 0 && shownIds.every(id => selectedNotebookIds.has(id));
        }
        if (bulkButtonsContainer) {
            if (selectedNotebookIds.size > 0) {
                bulkButtonsContainer.classList.add('visible');
            } else {
                bulkButtonsContainer.classList.remove('visible');
            }
        }
    } else {
        bulkBar.hidden = true;
        selectedNotebookIds.clear();
        if (bulkButtonsContainer) {
            bulkButtonsContainer.classList.remove('visible');
        }
    }
}

// --- Notebook: small helpers for the tidier page ---
function activeNote() {
    return appState.notebooks.find(n => n.id === appState.activeNotebookId);
}

// One status line under the toolbar for AI and text reading ("Translating...", errors)
// action (optional): { label, onClick } shows a button after the text
function setNoteStatus(text, isError = false, action = null) {
    const el = document.getElementById('notebook-status');
    if (!el) return;
    el.hidden = !text;
    el.innerText = text || '';
    el.classList.toggle('error', isError);
    if (action) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn secondary-btn btn-sm nb-status-action';
        btn.innerText = action.label;
        btn.addEventListener('click', action.onClick);
        el.appendChild(btn);
    }
}

function updateNoteWordCount(text) {
    const el = document.getElementById('notebook-word-count');
    if (!el) return;
    const words = (text || '').trim() ? (text || '').trim().split(/\s+/).length : 0;
    el.innerText = `${words} word${words === 1 ? '' : 's'}`;
}

// "Saving..." while typing, then "Saved" (notes save by themselves)
let noteSavedTimer = null;
function showNoteSaving() {
    const el = document.getElementById('notebook-saved');
    if (!el) return;
    el.innerText = 'Saving...';
    el.classList.add('saving');
    clearTimeout(noteSavedTimer);
    noteSavedTimer = setTimeout(() => {
        el.innerText = 'Saved';
        el.classList.remove('saving');
    }, 700);
}

// Add text to the end of the open note and show it
function appendToNote(note, text) {
    note.updatedAt = Date.now();
    note.content = (note.content || '').trimEnd() + (note.content ? '\n\n' : '') + text.trim() + '\n';
    const contentInput = document.getElementById('notebook-content');
    if (contentInput) contentInput.value = note.content;
    saveState();
}

// Toolbar menus (AI helper, Add picture, More): open one at a time, close on outside click/Escape
function closeNoteMenus(except) {
    document.querySelectorAll('#notebook .nb-menu').forEach(menu => {
        if (menu === except) return;
        menu.hidden = true;
        document.querySelector(`[data-menu="${menu.id}"]`)?.setAttribute('aria-expanded', 'false');
    });
}

document.querySelectorAll('#notebook [data-menu]').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const menu = document.getElementById(btn.dataset.menu);
        closeNoteMenus(menu);
        menu.hidden = !menu.hidden;
        btn.setAttribute('aria-expanded', String(!menu.hidden));
    });
});
document.addEventListener('click', (e) => {
    if (!e.target.closest('.nb-menu')) closeNoteMenus();
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNoteMenus();
});
document.querySelectorAll('#notebook .nb-menu').forEach(menu => {
    menu.addEventListener('click', (e) => {
        if (e.target.closest('[role="menuitem"]')) closeNoteMenus();
    });
});

document.getElementById('btn-select-notes')?.addEventListener('click', () => {
    notebookSelecting = !notebookSelecting;
    selectedNotebookIds.clear();
    renderNotebooks();
});

document.getElementById('notebook-search')?.addEventListener('input', () => renderNotebooks());

document.getElementById('btn-empty-new-note')?.addEventListener('click', () => {
    document.getElementById('btn-new-notebook')?.click();
});

document.getElementById('btn-ai-ask')?.addEventListener('click', () => {
    document.getElementById('nb-link-row').hidden = true;
    document.getElementById('nb-ask-row').hidden = false;
    document.getElementById('notebook-ai-prompt').focus();
});

document.getElementById('btn-image-link')?.addEventListener('click', () => {
    document.getElementById('nb-ask-row').hidden = true;
    document.getElementById('nb-link-row').hidden = false;
    document.getElementById('notebook-image-url').focus();
});

document.querySelectorAll('#notebook .nb-row-close').forEach(btn => {
    btn.addEventListener('click', () => { document.getElementById(btn.dataset.close).hidden = true; });
});

document.getElementById('notebook-ai-prompt')?.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') document.getElementById('btn-ai-generate')?.click();
});

document.getElementById('btn-upload-image')?.addEventListener('click', () => {
    document.getElementById('notebook-image-file').click();
});

document.getElementById('btn-scan-text')?.addEventListener('click', () => {
    document.getElementById('notebook-scan-file').click();
});

// Read the writing in a photo (Tamil + English) and add it to the note
async function addTextFromPicture(note, source, label) {
    setNoteStatus(`Reading the writing in ${label}... (this takes a few seconds)`);
    try {
        const { data: { text } } = await Tesseract.recognize(source, 'eng+tam');
        const cleaned = cleanOcrText(text);
        if (!cleaned) {
            setNoteStatus(`No writing was found in ${label}. Try a clearer photo.`, true);
            return;
        }
        appendToNote(note, `[Text from ${label}]\n${cleaned}`);
        setNoteStatus(`Added the text from ${label} to the end of your note.`);
    } catch (err) {
        setNoteStatus(`Couldn't read ${label}: ${err.message}`, true);
    }
}

document.getElementById('notebook-scan-file')?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    const note = activeNote();
    if (!file || !note) return;
    if (isPdfFile(file)) openPdfForOcr(file);
    else if (file.type.startsWith('image/')) addTextFromPicture(note, file, 'the photo');
    else setNoteStatus('Pick a photo or a PDF.', true);
});

// "Get text" on a picture already in the note: the picture stays
document.getElementById('notebook-image-gallery')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.gallery-img-text');
    const note = activeNote();
    if (!btn || !note) return;
    const index = Number(btn.dataset.picture);
    addTextFromPicture(note, note.images[index], `picture ${index + 1}`);
});

document.getElementById('btn-download-notebook')?.addEventListener('click', () => {
    const note = activeNote();
    if (!note) return;
    const blob = new Blob([`${note.title || 'Untitled note'}\n\n${note.content || ''}\n`], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${(note.title || 'note').replace(/[\\/:*?"<>|]+/g, '').trim() || 'note'}.txt`;
    a.click();
    URL.revokeObjectURL(a.href);
});

// The notebook was cramped: on phones the notes list sat above the note, and on computers the
// list took a third of the width. Phones now show the list or the note (with "All notes" to go
// back); computers can hide the list (remembered on this device).
function isPhoneNotebook() {
    return window.matchMedia('(max-width: 900px)').matches;
}

function notebookListHidden() {
    try { return localStorage.getItem('pn-notes-list-hidden') === '1'; } catch (e) { return false; }
}

document.getElementById('btn-notes-list')?.addEventListener('click', () => {
    if (isPhoneNotebook()) {
        appState.activeNotebookId = null; // back to the list
        saveState();
        document.getElementById('notebook')?.scrollIntoView({ block: 'start' });
        return;
    }
    try { localStorage.setItem('pn-notes-list-hidden', notebookListHidden() ? '0' : '1'); } catch (e) { /* private mode */ }
    renderNotebooks();
});
window.matchMedia('(max-width: 900px)').addEventListener?.('change', () => renderNotebooks()); // turning a tablet

// --- Notebook folders ---
// appState.noteFolders = [{ id, name }]; a note's folderId says which folder it's in (none = no folder).
// The folder picked on the left is remembered on this device. Deleting a folder keeps its notes.
// (var and function declarations: renderNotebooks can run before this part of the file loads)
var noteFolderView;            // 'all', 'none' or a folder id; read from this device on first use
function loadNoteFolderView() {
    if (noteFolderView === undefined) {
        try { noteFolderView = localStorage.getItem('pn-notes-folder') || 'all'; } catch (e) { noteFolderView = 'all'; }
    }
    return noteFolderView;
}
var noteFolderFormMode = null; // 'new' or 'rename' while the folder name box is open
var shownNoteIds = [];         // the notes in the list right now (Select all ticks these)

function noteFolders() {
    if (!Array.isArray(appState.noteFolders)) appState.noteFolders = [];
    return appState.noteFolders;
}

function findNoteFolder(id) {
    return noteFolders().find(f => f.id === id) || null;
}

// A note whose folder was deleted (maybe on another device) counts as having no folder
function noteFolderOf(nb) {
    return nb.folderId && findNoteFolder(nb.folderId) ? nb.folderId : '';
}

function setNoteFolderView(id) {
    noteFolderView = id;
    try { localStorage.setItem('pn-notes-folder', id); } catch (e) { /* private mode */ }
}

var folderIcon = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2.5h7.5A2.5 2.5 0 0 1 21 10v7.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z"/></svg>';

function folderOptionsHtml(selected, firstLabel) {
    const sorted = noteFolders().slice().sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }));
    return `<option value="">${escapeHTML(firstLabel)}</option>` +
        sorted.map(f => `<option value="${escapeHTML(f.id)}" ${f.id === selected ? 'selected' : ''}>${escapeHTML(f.name)}</option>`).join('') +
        '<option value="__new">+ New folder...</option>';
}

function renderNoteFolders() {
    const bar = document.getElementById('nb-folders');
    if (!bar) return;
    loadNoteFolderView();
    const notes = appState.notebooks || [];
    if (noteFolderView !== 'all' && noteFolderView !== 'none' && !findNoteFolder(noteFolderView)) setNoteFolderView('all');
    const count = id => notes.filter(nb => noteFolderOf(nb) === id).length;
    const chip = (id, label, n, icon = '') => `
        <button type="button" class="nb-folder-chip ${noteFolderView === id ? 'active' : ''}" data-folder="${escapeHTML(id)}" aria-pressed="${noteFolderView === id}">
            ${icon}<span>${escapeHTML(label)}</span><small>${n}</small>
        </button>`;
    const sorted = noteFolders().slice().sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }));
    let html = chip('all', 'All notes', notes.length);
    sorted.forEach(f => { html += chip(f.id, f.name, count(f.id), folderIcon); });
    // "No folder" only matters once there are folders
    if (sorted.length && count('')) html += chip('none', 'No folder', count(''));
    html += '<button type="button" class="nb-folder-chip nb-folder-add" data-folder-new>+ Folder</button>';
    bar.innerHTML = html;

    const tools = document.getElementById('nb-folder-tools');
    if (tools) tools.hidden = !findNoteFolder(noteFolderView) || !!noteFolderFormMode;

    // The open note's folder picker, and "Move to" while selecting
    const picker = document.getElementById('notebook-folder-select');
    const note = activeNote();
    if (picker && note) picker.innerHTML = folderOptionsHtml(noteFolderOf(note), 'No folder');
    const move = document.getElementById('nb-bulk-move');
    if (move) move.innerHTML = '<option value="" selected disabled>Move to...</option>' +
        folderOptionsHtml('', 'No folder').replace('<option value="">', '<option value="__none">');
}

function openNoteFolderForm(mode) {
    noteFolderFormMode = mode;
    const form = document.getElementById('nb-folder-form');
    const input = document.getElementById('nb-folder-name');
    if (!form || !input) return;
    // With the folders out of sight (phones, or the list hidden), ask for the name above the note instead
    const railShown = !!document.querySelector('.nb-rail')?.offsetParent;
    document.querySelector(railShown ? '#nb-folders' : '.notebook-toolbar')?.after(form);
    form.hidden = false;
    input.value = mode === 'rename' ? (findNoteFolder(noteFolderView)?.name || '') : '';
    document.getElementById('nb-folder-save').innerText = mode === 'rename' ? 'Rename' : 'Add';
    renderNoteFolders();
    input.focus();
    input.select();
}

function closeNoteFolderForm() {
    noteFolderFormMode = null;
    const form = document.getElementById('nb-folder-form');
    if (form) form.hidden = true;
    renderNoteFolders();
}

// Makes a folder (or finds one with the same name) and returns its id
function addNoteFolder(name) {
    const clean = name.replace(/\s+/g, ' ').trim().slice(0, 30);
    if (!clean) return null;
    const same = noteFolders().find(f => f.name.toLowerCase() === clean.toLowerCase());
    if (same) return same.id;
    const id = 'nf_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    noteFolders().push({ id, name: clean });
    return id;
}

// After "+ New folder..." in a folder menu: ask for the name (a small box, not the browser's prompt)
var pendingFolderMove = null; // note ids to put in the new folder once it's made
function newFolderThenMove(noteIds) {
    pendingFolderMove = noteIds;
    openNoteFolderForm('new');
}

function moveNotesToFolder(noteIds, folderId) {
    const ids = new Set(noteIds);
    (appState.notebooks || []).forEach(nb => {
        if (!ids.has(nb.id)) return;
        if (folderId) nb.folderId = folderId;
        else delete nb.folderId;
    });
}

document.getElementById('nb-folders')?.addEventListener('click', (e) => {
    if (e.target.closest('[data-folder-new]')) {
        pendingFolderMove = null;
        openNoteFolderForm('new');
        return;
    }
    const chip = e.target.closest('[data-folder]');
    if (!chip) return;
    setNoteFolderView(chip.dataset.folder);
    if (noteFolderFormMode === 'rename') closeNoteFolderForm();
    renderNotebooks();
});

document.getElementById('nb-folder-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('nb-folder-name').value;
    if (!name.trim()) return;
    if (noteFolderFormMode === 'rename') {
        const folder = findNoteFolder(noteFolderView);
        if (folder) folder.name = name.replace(/\s+/g, ' ').trim().slice(0, 30);
    } else {
        const id = addNoteFolder(name);
        if (id && pendingFolderMove) {
            moveNotesToFolder(pendingFolderMove, id);
            if (notebookSelecting) { notebookSelecting = false; selectedNotebookIds.clear(); }
        } else if (id) {
            setNoteFolderView(id); // a new empty folder: open it
        }
    }
    pendingFolderMove = null;
    noteFolderFormMode = null;
    document.getElementById('nb-folder-form').hidden = true;
    saveState();
});

document.getElementById('nb-folder-cancel')?.addEventListener('click', () => {
    pendingFolderMove = null;
    closeNoteFolderForm();
    renderNotebooks(); // put the folder pickers back to the note's real folder
});

document.getElementById('nb-folder-name')?.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') document.getElementById('nb-folder-cancel')?.click();
});

document.getElementById('nb-folder-rename')?.addEventListener('click', () => openNoteFolderForm('rename'));

document.getElementById('nb-folder-delete')?.addEventListener('click', () => {
    const folder = findNoteFolder(noteFolderView);
    if (!folder) return;
    const inIt = (appState.notebooks || []).filter(nb => noteFolderOf(nb) === folder.id);
    const notesText = inIt.length ? ` Its ${inIt.length === 1 ? 'note stays' : `${inIt.length} notes stay`}, with no folder.` : '';
    showConfirm(`Delete the folder "${folder.name}"?${notesText}`, () => {
        moveNotesToFolder(inIt.map(nb => nb.id), '');
        appState.noteFolders = noteFolders().filter(f => f.id !== folder.id);
        setNoteFolderView('all');
        saveState();
    });
});

document.getElementById('notebook-folder-select')?.addEventListener('change', (e) => {
    const note = activeNote();
    if (!note) return;
    if (e.target.value === '__new') {
        newFolderThenMove([note.id]);
        return;
    }
    moveNotesToFolder([note.id], e.target.value);
    saveState();
});

document.getElementById('nb-bulk-move')?.addEventListener('change', (e) => {
    const value = e.target.value;
    const ids = [...selectedNotebookIds];
    e.target.value = '';
    if (!ids.length) return;
    if (value === '__new') {
        newFolderThenMove(ids);
        return;
    }
    moveNotesToFolder(ids, value === '__none' ? '' : value);
    notebookSelecting = false;
    selectedNotebookIds.clear();
    saveState();
});

// When a note was last changed. Notes from before this was kept count from when they were made
// (their id is "nb_" and that time).
function noteEditedAt(nb) {
    return nb.updatedAt || Number(/^nb_(\d{12,})/.exec(nb.id)?.[1]) || 0;
}

function noteSort() {
    try { return localStorage.getItem('pn-notes-sort') === 'title' ? 'title' : 'edited'; } catch (e) { return 'edited'; }
}

function noteEditedText(nb) {
    const at = noteEditedAt(nb);
    if (!at) return '';
    const day = new Date(at);
    const today = new Date();
    if (day.toDateString() === today.toDateString()) return day.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
    if (day.toDateString() === yesterday.toDateString()) return 'Yesterday';
    return day.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: day.getFullYear() === today.getFullYear() ? undefined : 'numeric' });
}

document.getElementById('nb-sort')?.addEventListener('change', (e) => {
    try { localStorage.setItem('pn-notes-sort', e.target.value); } catch (err) { /* private mode */ }
    renderNotebooks();
    document.querySelector('.notebook-list-item.active')?.scrollIntoView({ block: 'nearest' });
});

// The notes list works with the keyboard: up and down move, Enter opens
document.getElementById('notebook-list')?.addEventListener('keydown', (e) => {
    const item = e.target.closest('.notebook-list-item');
    if (!item || e.target !== item) return;
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        item.click();
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        (e.key === 'ArrowDown' ? item.nextElementSibling : item.previousElementSibling)?.focus();
    }
});

function renderNotebooks() {    const listEl = document.getElementById('notebook-list');
    const emptyState = document.getElementById('notebook-empty-state');
    const activeView = document.getElementById('notebook-active-view');
    const titleInput = document.getElementById('notebook-title');
    const contentInput = document.getElementById('notebook-content');
    const galleryEl = document.getElementById('notebook-image-gallery');

    if (!listEl) return;
    // The list is redrawn after every change: keep your place in it
    const listScroll = listEl.scrollTop;
    const focusedNote = document.activeElement?.closest?.('.notebook-list-item')?.dataset.note;
    listEl.innerHTML = '';
    
    if (!appState.notebooks) appState.notebooks = [];

    // Filter out selection set for deleted notes
    const validIds = new Set(appState.notebooks.map(n => n.id));
    selectedNotebookIds.forEach(id => {
        if (!validIds.has(id)) selectedNotebookIds.delete(id);
    });

    // Search: by title or anything written in the note, in every folder.
    // Otherwise: the notes in the folder picked on the left.
    renderNoteFolders();
    const search = (document.getElementById('notebook-search')?.value || '').trim().toLowerCase();
    const inView = nb => noteFolderView === 'all' || noteFolderOf(nb) === (noteFolderView === 'none' ? '' : noteFolderView);
    const shown = search
        ? appState.notebooks.filter(nb => `${nb.title || ''}\n${nb.content || ''}`.toLowerCase().includes(search))
        : appState.notebooks.filter(inView);
    const sortBy = noteSort();
    const sortSelect = document.getElementById('nb-sort');
    if (sortSelect) sortSelect.value = sortBy;
    shown.sort((a, b) => sortBy === 'title'
        ? (a.title || 'Untitled note').localeCompare(b.title || 'Untitled note', undefined, { numeric: true, sensitivity: 'base' })
        : noteEditedAt(b) - noteEditedAt(a));
    const listTitle = document.getElementById('nb-list-title');
    if (listTitle) {
        listTitle.innerText = search ? `${shown.length} found`
            : noteFolderView === 'none' ? 'No folder' : findNoteFolder(noteFolderView)?.name || 'All notes';
    }
    shownNoteIds = shown.map(nb => nb.id);
    document.querySelector('.notebook-sidebar')?.classList.toggle('selecting', notebookSelecting);

    shown.forEach(nb => {
        const li = document.createElement('li');
        li.className = 'notebook-list-item' + (appState.activeNotebookId === nb.id ? ' active' : '');
        li.dataset.note = nb.id;
        li.tabIndex = 0;
        if (appState.activeNotebookId === nb.id) li.setAttribute('aria-current', 'true');

        const isChecked = selectedNotebookIds.has(nb.id);
        const preview = (nb.content || '').replace(/\s+/g, ' ').trim();
        // In All notes and search results, show which folder each note is in
        const folder = (search || noteFolderView === 'all') ? findNoteFolder(noteFolderOf(nb)) : null;
        const folderTag = folder ? `<span class="nb-item-folder">${folderIcon}${escapeHTML(folder.name)}</span>` : '';

        li.innerHTML = `
            ${notebookSelecting ? `<input type="checkbox" class="nb-item-checkbox" data-id="${nb.id}" aria-label="Select ${escapeHTML(nb.title || 'Untitled note')}" ${isChecked ? 'checked' : ''}>` : ''}
            <div class="nb-item-click-target">
                <h4>${escapeHTML(nb.title || 'Untitled note')}</h4>
                <p>${preview ? escapeHTML(preview.substring(0, 160)) : 'Empty note'}</p>
                <span class="nb-item-meta"><time>${escapeHTML(noteEditedText(nb))}</time>${folderTag}</span>
            </div>
        `;

        const checkbox = li.querySelector('.nb-item-checkbox');
        checkbox?.addEventListener('click', (e) => {
            e.stopPropagation();
            if (checkbox.checked) {
                selectedNotebookIds.add(nb.id);
            } else {
                selectedNotebookIds.delete(nb.id);
            }
            updateBulkActionsBar();
        });

        li.addEventListener('click', () => {
            if (notebookSelecting) {
                // While selecting, tapping a note ticks it
                if (selectedNotebookIds.has(nb.id)) selectedNotebookIds.delete(nb.id);
                else selectedNotebookIds.add(nb.id);
                renderNotebooks();
                return;
            }
            appState.activeNotebookId = nb.id;
            saveState();
        });

        listEl.appendChild(li);
    });
    if (search && shown.length === 0) {
        listEl.innerHTML = '<li class="empty-state">No notes match your search.</li>';
    } else if (!search && shown.length === 0 && appState.notebooks.length > 0) {
        listEl.innerHTML = noteFolderView === 'none'
            ? '<li class="empty-state">Every note is in a folder.</li>'
            : '<li class="empty-state">No notes in this folder yet. Press New note to write one here, or open a note and pick this folder at the top.</li>';
    }

    listEl.scrollTop = listScroll;
    if (focusedNote) [...listEl.children].find(li => li.dataset.note === focusedNote)?.focus({ preventScroll: true });

    updateBulkActionsBar();

    const activeNb = appState.notebooks.find(n => n.id === appState.activeNotebookId);
    // Phones show the list or the open note, never both (see .has-open-note)
    const layout = document.querySelector('.notebook-layout');
    layout?.classList.toggle('has-open-note', !!activeNb);
    layout?.classList.toggle('list-hidden', !!activeNb && notebookListHidden());
    const listBtn = document.getElementById('btn-notes-list');
    if (listBtn) {
        const label = isPhoneNotebook() ? 'Back to all notes' : (notebookListHidden() ? 'Show the notes list' : 'Hide the notes list');
        listBtn.title = label;
        listBtn.setAttribute('aria-label', label);
    }

    if (activeNb) {
        emptyState.style.display = 'none';
        activeView.style.display = 'flex';

        if (document.activeElement !== titleInput) titleInput.value = activeNb.title;
        if (document.activeElement !== contentInput) contentInput.value = activeNb.content;
        updateNoteWordCount(activeNb.content);

        galleryEl.innerHTML = '';
        const pictures = activeNb.images || [];
        document.getElementById('notebook-pictures-title').hidden = pictures.length === 0;
        document.getElementById('notebook-pictures-title').innerText = `Pictures (${pictures.length})`;
        pictures.forEach((imgUrl, idx) => {
            const container = document.createElement('div');
            container.className = 'gallery-img-container';
            container.innerHTML = `
                <img src="${escapeHTML(imgUrl)}" alt="Picture ${idx + 1} in this note">
                <button type="button" class="gallery-img-text" data-picture="${idx}" title="Read the writing in this picture and add it to your note">Get text</button>
                <button type="button" class="gallery-img-delete" onclick="deleteNotebookImage(${idx})" aria-label="Delete this picture" title="Delete this picture">
                    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
                </button>
            `;
            galleryEl.appendChild(container);
        });
    } else {
        emptyState.style.display = 'block';
        activeView.style.display = 'none';
        const none = appState.notebooks.length === 0;
        document.getElementById('notebook-empty-text').innerText = none
            ? 'No notes yet. Make your first one: type, add pictures, or get the text from a photo or PDF.'
            : 'Pick a note from the list, or make a new one.';
    }
    if (typeof renderSharedNotes === 'function') renderSharedNotes();
}

document.getElementById('btn-new-notebook')?.addEventListener('click', () => {
    if (!appState.notebooks) appState.notebooks = [];
    const newId = 'nb_' + Date.now();
    const note = { id: newId, title: '', content: '', images: [], updatedAt: Date.now() };
    // Made while looking at a folder: the note goes in that folder
    if (findNoteFolder(loadNoteFolderView())) note.folderId = noteFolderView;
    appState.notebooks.unshift(note);
    appState.activeNotebookId = newId;
    notebookSelecting = false;
    const search = document.getElementById('notebook-search');
    if (search) search.value = '';
    saveState();
    document.getElementById('notebook-list').scrollTop = 0;
    document.getElementById('notebook-title')?.focus(); // type the title straight away
});

// Fullscreen Notebook toggle
document.getElementById('btn-fullscreen-notebook')?.addEventListener('click', () => {
    const editor = document.getElementById('notebook-editor');
    if (!editor) return;
    
    const isFullscreen = editor.classList.toggle('fullscreen');
    
    const expandIcon = document.getElementById('fullscreen-expand-icon');
    const collapseIcon = document.getElementById('fullscreen-collapse-icon');
    
    if (isFullscreen) {
        if (expandIcon) expandIcon.style.display = 'none';
        if (collapseIcon) collapseIcon.style.display = 'inline-block';
    } else {
        if (expandIcon) expandIcon.style.display = 'inline-block';
        if (collapseIcon) collapseIcon.style.display = 'none';
    }
    const label = document.getElementById('fullscreen-label');
    if (label) label.innerText = isFullscreen ? 'Exit full screen' : 'Full screen';
    document.getElementById('btn-fullscreen-notebook').title = isFullscreen ? 'Exit full screen (Esc)' : 'Full screen';
});

document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !document.querySelector('#notebook.active-view .notebook-editor.fullscreen')) return;
    if (document.getElementById('custom-confirm-overlay')?.style.display === 'flex') return;
    document.getElementById('btn-fullscreen-notebook')?.click();
});

// Select All notes
document.getElementById('nb-select-all')?.addEventListener('change', (e) => {
    if (e.target.checked) {
        shownNoteIds.forEach(id => selectedNotebookIds.add(id)); // the notes in the list (this folder or search)
    } else {
        selectedNotebookIds.clear();
    }
    renderNotebooks();
});

// Bulk Delete selected notes
document.getElementById('btn-bulk-delete')?.addEventListener('click', () => {
    if (selectedNotebookIds.size === 0) return;
    showConfirm(`Are you sure you want to delete the ${selectedNotebookIds.size} selected notes?`, () => {
        appState.notebooks = appState.notebooks.filter(nb => !selectedNotebookIds.has(nb.id));
        if (selectedNotebookIds.has(appState.activeNotebookId)) {
            appState.activeNotebookId = null;
        }
        selectedNotebookIds.clear();
        notebookSelecting = false;
        saveState();
        renderNotebooks();
    });
});

// Bulk Export/Download selected notes
document.getElementById('btn-bulk-download')?.addEventListener('click', () => {
    if (selectedNotebookIds.size === 0) return;
    
    let exportContent = '';
    selectedNotebookIds.forEach(id => {
        const nb = appState.notebooks.find(n => n.id === id);
        if (nb) {
            exportContent += `=========================================\n`;
            exportContent += `Title: ${nb.title || 'Untitled Note'}\n`;
            exportContent += `=========================================\n\n`;
            exportContent += `${nb.content || ''}\n\n\n`;
        }
    });

    const blob = new Blob([exportContent], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `procrastinote_export_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(a.href);
});

// Press Enter to submit URL image
document.getElementById('notebook-image-url')?.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        document.getElementById('btn-add-image')?.click();
    }
});

// options: { title, confirmLabel, danger } (default: a red "Delete" button)
window.showConfirm = function(message, onConfirm, options = {}) {
    const overlay = document.getElementById('custom-confirm-overlay');
    const msgEl = document.getElementById('custom-confirm-msg');
    const btnYes = document.getElementById('custom-confirm-yes');
    const btnNo = document.getElementById('custom-confirm-no');

    if (!overlay) {
        if (confirm(message)) onConfirm();
        return;
    }

    msgEl.innerText = message;
    document.getElementById('custom-confirm-title').innerText = options.title || 'Confirm action';
    btnYes.innerText = options.confirmLabel || 'Delete';
    btnYes.className = `btn ${options.danger === false ? 'primary-btn' : 'danger-solid-btn'}`;
    overlay.style.display = 'flex';
    
    const cleanup = () => {
        overlay.style.display = 'none';
        btnYes.removeEventListener('click', yesHandler);
        btnNo.removeEventListener('click', noHandler);
    };
    
    const yesHandler = () => {
        cleanup();
        onConfirm();
    };
    
    const noHandler = () => {
        cleanup();
    };
    
    btnYes.addEventListener('click', yesHandler);
    btnNo.addEventListener('click', noHandler);
};

document.getElementById('btn-delete-notebook')?.addEventListener('click', () => {
    showConfirm("Are you sure you want to delete this note?", () => {
        appState.notebooks = appState.notebooks.filter(n => n.id !== appState.activeNotebookId);
        appState.activeNotebookId = null;
        saveState();
        renderNotebooks();
    });
});

document.getElementById('notebook-title')?.addEventListener('input', (e) => {
    const activeNb = appState.notebooks.find(n => n.id === appState.activeNotebookId);
    if (activeNb) {
        activeNb.title = e.target.value;
        activeNb.updatedAt = Date.now();
        showNoteSaving();
        saveState();
    }
});

document.getElementById('notebook-content')?.addEventListener('input', (e) => {
    const activeNb = appState.notebooks.find(n => n.id === appState.activeNotebookId);
    if (activeNb) {
        activeNb.content = e.target.value;
        activeNb.updatedAt = Date.now();
        showNoteSaving();
        updateNoteWordCount(activeNb.content);
        saveState();
    }
});

document.getElementById('btn-add-image')?.addEventListener('click', () => {
    const urlInput = document.getElementById('notebook-image-url');
    const url = urlInput.value.trim();
    if (url) {
        const activeNb = appState.notebooks.find(n => n.id === appState.activeNotebookId);
        if (activeNb) {
            if (!activeNb.images) activeNb.images = [];
            activeNb.images.push(url);
            urlInput.value = '';
            document.getElementById('nb-link-row').hidden = true;
            saveState();
            renderNotebooks();
        }
    }
});

document.getElementById('notebook-image-file')?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file && isPdfFile(file)) {
        openPdfForOcr(file);
    } else if (file) {
        const reader = new FileReader();
        reader.onload = async (ev) => {
            // Phone photos are several MB; the browser only stores about 5 MB per site, so shrink them first
            const dataUrl = await shrinkImage(ev.target.result);
            const activeNb = appState.notebooks.find(n => n.id === appState.activeNotebookId);
            if (activeNb) {
                if (!activeNb.images) activeNb.images = [];
                activeNb.images.push(dataUrl);
                saveState();
                renderNotebooks();
            }
        };
        reader.readAsDataURL(file);
    }
    e.target.value = '';
});

// Resize a picture to at most 1600px and re-save it as a JPEG (usually 150-400 KB)
function shrinkImage(dataUrl, maxSide = 1600, quality = 0.82) {
    return new Promise(resolve => {
        const img = new Image();
        img.onload = () => {
            const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
            if (scale === 1 && dataUrl.length < 600000) return resolve(dataUrl);
            const canvas = document.createElement('canvas');
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            const ctx = canvas.getContext('2d');
            ctx.fillStyle = '#ffffff'; // transparent PNGs get a white background in JPEG
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.onerror = () => resolve(dataUrl);
        img.src = dataUrl;
    });
}

window.deleteNotebookImage = function(index) {
    showConfirm("Are you sure you want to delete this image?", () => {
        const activeNb = appState.notebooks.find(n => n.id === appState.activeNotebookId);
        if (activeNb && activeNb.images) {
            activeNb.images.splice(index, 1);
            saveState();
            renderNotebooks();
        }
    });
}

// AI Assist Logic: each one adds its answer to the end of the note, with progress in the status line
async function runNoteAI(busyText, doneText, makePrompt, label) {
    const note = activeNote();
    if (!note) return;
    const prompt = makePrompt(note);
    if (!prompt) return;
    setNoteStatus(busyText);
    const response = await callGroq(prompt);
    if (/^(API Error|I need an API key|I'm having trouble)/.test(response)) {
        setNoteStatus(response.replace(/^API Error:\s*/, ''), true);
        return;
    }
    appendToNote(note, label ? `${label}\n${response}` : response);
    setNoteStatus(doneText);
}

document.getElementById('btn-ai-continue')?.addEventListener('click', () => {
    runNoteAI('Procrastinote AI is writing more...', 'Added more to the end of your note.', note => {
        if (!(note.content || '').trim()) {
            setNoteStatus('Write something first, so the AI knows what to continue.', true);
            return null;
        }
        return `Continue the following notes. Add new relevant information to extend the ideas organically. IMPORTANT: Do not include any conversational filler, greetings, or acknowledgements. Just output the continuation text directly:\n\n${note.content}`;
    });
});

document.getElementById('btn-ai-generate')?.addEventListener('click', () => {
    const promptInput = document.getElementById('notebook-ai-prompt');
    const query = promptInput.value.trim();
    if (!query) {
        promptInput.focus();
        return;
    }
    promptInput.value = '';
    document.getElementById('nb-ask-row').hidden = true;
    runNoteAI('Procrastinote AI is writing...', 'Added the answer to the end of your note.', note => {
        const context = note.content ? ` Context from notes: "${note.content.substring(0, 500)}"` : '';
        return `The user is writing notes. They asked: "${query}". Generate a helpful response to insert into their notes.${context}`;
    }, `[AI: ${query}]`);
});

document.getElementById('btn-translate-english')?.addEventListener('click', () => {
    runNoteAI('Translating your note into English...', 'Added the English version to the end of your note.', note => {
        if (!(note.content || '').trim()) {
            setNoteStatus('Write something first, then translate it.', true);
            return null;
        }
        return `Translate the following notes into English. IMPORTANT: Just output the translated text directly, without any conversational filler, greetings, or acknowledgements:\n\n${note.content}`;
    }, '[Translation to English]');
});

// --- Revision notes from a note (or the text read from a PDF) ---
// Procrastinote AI turns the note into short revision notes, in the same language (Tamil stays
// Tamil), and saves them as a new note so the original stays as it was. A long note is done in
// up to 3 parts, then joined. Without an AI key, the key lines (definitions, formulas, the first
// sentence of each paragraph) are picked out instead.
const REVISION_PART_CHARS = 7000;
const REVISION_MAX_PARTS = 3;

function splitForRevision(text) {
    const parts = [];
    let current = '';
    for (const para of text.split(/\n\s*\n/)) {
        if (current && (current.length + para.length) > REVISION_PART_CHARS) {
            parts.push(current);
            current = '';
        }
        current += (current ? '\n\n' : '') + para.slice(0, REVISION_PART_CHARS);
    }
    if (current.trim()) parts.push(current);
    return parts;
}

function makeRevisionNotesLocally(text) {
    const picked = [];
    const add = line => {
        const clean = line.replace(/^[\s•*\-–\d.)]+/, '').replace(/\s+/g, ' ').trim();
        if (clean.length >= 12 && clean.length <= 220 && !picked.includes(clean)) picked.push(clean);
    };
    text.split(/\n\s*\n/).forEach(para => {
        const lines = para.split('\n').map(l => l.trim()).filter(l => l && !/^\[(Page|Text from|PDF text|AI|Translation)/.test(l));
        if (!lines.length) return;
        // A short line before a paragraph is usually a heading
        const heading = lines[0].length < 50 && lines.length > 1;
        if (heading) picked.push(`## ${lines[0].replace(/[:.]$/, '')}`);
        const body = (heading ? lines.slice(1) : lines).join(' ');
        const firstSentence = body.split(/(?<=[.!?।])\s+/)[0];
        add(firstSentence);
        body.split(/(?<=[.!?।])\s+/).forEach(s => {
            if (/\b(is called|are called|means|is defined as|refers to|formula|=)\b|:/i.test(s)) add(s);
        });
    });
    return picked.slice(0, 25).map(l => (l.startsWith('## ') ? `\n${l.slice(3)}` : `• ${l}`)).join('\n').trim();
}

async function makeRevisionNotes(note) {
    if (!note) return;
    const text = (note.content || '').trim();
    if (text.split(/\s+/).length < 40) {
        setNoteStatus('This note is too short for revision notes. Add more first, for example the text from a PDF (Get text from a photo or PDF).', true);
        return;
    }
    let parts = splitForRevision(text);
    const cut = parts.length > REVISION_MAX_PARTS;
    parts = parts.slice(0, REVISION_MAX_PARTS);
    let notes = '';
    let usedAI = false;
    if (await aiAvailable()) {
        const pieces = [];
        for (let i = 0; i < parts.length; i++) {
            setNoteStatus(parts.length > 1 ? `Making revision notes (part ${i + 1} of ${parts.length})...` : 'Making revision notes...');
            const reply = await callGroq(
                'Turn this text from a school student\'s study material into short revision notes: a few headings, ' +
                'bullet points, key terms with one-line meanings, and any important formulas, dates or numbers. ' +
                'At most about 250 words. Write in the same language as the text (if it is Tamil, write in Tamil). ' +
                'No greetings or comments, just the notes. Use plain text: "•" for bullets, headings on their own line.\n\n' +
                `Text:\n${parts[i]}`,
                'You write clear, short revision notes for school students.'
            );
            if (/^(API Error|I need an API key|I'm having trouble)/.test(reply)) {
                setNoteStatus(reply.replace(/^API Error:\s*/, ''), true);
                return;
            }
            pieces.push(reply.trim());
        }
        notes = pieces.join('\n\n');
        if (pieces.length > 1 && notes.length < REVISION_PART_CHARS) {
            setNoteStatus('Putting the parts together...');
            const joined = await callGroq(
                'Combine these revision notes into one short, well-organised set of notes. Remove repeats. ' +
                'Keep the same language. Plain text, "•" for bullets, headings on their own line. No greetings.\n\n' + notes,
                'You write clear, short revision notes for school students.'
            );
            if (!/^(API Error|I need an API key|I'm having trouble)/.test(joined)) notes = joined.trim();
        }
        usedAI = true;
    } else {
        notes = makeRevisionNotesLocally(text);
        if (!notes) {
            setNoteStatus('Couldn\'t find key lines in this note. Adding an AI key in Settings makes much better revision notes.', true);
            return;
        }
    }
    const title = `Revision notes: ${note.title || 'Untitled note'}`;
    const footer = [
        cut ? '(Only the first part of a long note was used.)' : '',
        usedAI ? '' : '(Made without AI, by picking key lines. Add an AI key in Settings for better notes.)'
    ].filter(Boolean).join('\n');
    const id = 'nb_' + Date.now();
    appState.notebooks.unshift({ id, title: title.slice(0, 80), content: `${notes}${footer ? `\n\n${footer}` : ''}\n`, images: [] });
    appState.activeNotebookId = id;
    saveState();
    setNoteStatus(`Made "${title}" as a new note. Your original note is still there.`);
}

document.getElementById('btn-revision-notes')?.addEventListener('click', () => makeRevisionNotes(activeNote()));

// --- Flashcards from a note ---
// Procrastinote AI writes 10 question/answer cards from the open note. Without an AI key, cards
// are made from "Term: meaning" lines and by hiding a key word in sentences. The cards are kept
// with the note, so they open straight away next time (until the note changes).
let flashcards = { note: null, cards: [], index: 0 };

// A short fingerprint of the note's text, to know when the saved cards are out of date
function noteFingerprint(text) {
    let hash = 0;
    for (let i = 0; i < text.length; i++) hash = (hash * 31 + text.charCodeAt(i)) | 0;
    return `${text.length}:${hash}`;
}

const FLASHCARD_STOPWORDS = new Set(['which', 'there', 'their', 'these', 'those', 'about', 'would', 'could', 'should',
    'because', 'through', 'between', 'every', 'other', 'where', 'while', 'after', 'before', 'being', 'always']);

function makeFlashcardsLocally(text) {
    const cards = [];
    const lines = text.split('\n').map(l => l.replace(/^[\s•*\-–\d.)]+/, '').trim()).filter(Boolean);
    // "Ohm's law: V = I × R", "Photosynthesis - how plants make food"
    const otherLines = [];
    lines.forEach(line => {
        const m = /^([^:=–-]{2,50}?)\s*[:=–-]\s+(.{3,200})$/.exec(line);
        if (m && m[1].split(/\s+/).length <= 6) cards.push({ q: `${m[1].trim()}?`, a: m[2].trim() });
        else otherLines.push(line);
    });
    // The other sentences: hide the longest important word
    const sentences = otherLines.join(' ').split(/(?<=[.!?।])\s+/).map(s => s.trim())
        .filter(s => s.split(/\s+/).length >= 6 && s.length <= 220);
    for (const sentence of sentences) {
        if (cards.length >= 10) break;
        const words = sentence.match(/[\p{L}\p{M}][\p{L}\p{M}'-]{4,}/gu) || [];
        const key = words.filter(w => !FLASHCARD_STOPWORDS.has(w.toLowerCase())).sort((a, b) => b.length - a.length)[0];
        if (!key || cards.some(c => c.a === key)) continue;
        cards.push({ q: `Fill in the blank: ${sentence.replace(key, '_____')}`, a: key });
    }
    return cards.slice(0, 10);
}

async function makeFlashcardsWithAI(title, text) {
    const reply = await callGroq(
        `Make 10 flashcards for a school student revising this note, titled "${title}". ` +
        'Each card has a short question and a short answer (under 25 words), only using facts from the note. ' +
        'Write them in the same language as the note. Answer with JSON only, exactly in this shape:\n' +
        '{"cards":[{"q":"What is the unit of resistance?","a":"The ohm (Ω)"}]}\n\n' +
        `Note:\n${text.slice(0, 6000)}`,
        'You make revision flashcards from notes. You only ever answer with valid JSON.'
    );
    const start = reply.indexOf('{');
    const end = reply.lastIndexOf('}');
    if (start === -1 || end <= start) throw new Error(reply.slice(0, 120));
    const data = JSON.parse(reply.slice(start, end + 1));
    return (Array.isArray(data.cards) ? data.cards : [])
        .filter(c => c && String(c.q || '').trim() && String(c.a || '').trim())
        .map(c => ({ q: String(c.q).trim().slice(0, 300), a: String(c.a).trim().slice(0, 300) }))
        .slice(0, 10);
}

function showFlashcardStatus(text, isError = false) {
    const el = document.getElementById('flashcard-status');
    el.hidden = !text;
    el.innerText = text;
    el.classList.toggle('error', isError);
}

function showFlashcard() {
    const { cards, index } = flashcards;
    const card = document.getElementById('flashcard-card');
    card.classList.remove('flipped');
    document.getElementById('flashcard-q').innerText = cards[index].q;
    document.getElementById('flashcard-a').innerText = cards[index].a;
    document.getElementById('flashcard-count').innerText = `${index + 1} / ${cards.length}`;
    document.getElementById('flashcard-prev').disabled = index === 0;
    document.getElementById('flashcard-next').innerText = index === cards.length - 1 ? 'Start again' : 'Next';
}

async function buildFlashcards(note, fresh) {
    const deck = document.getElementById('flashcard-deck');
    const text = (note.content || '').trim();
    const fingerprint = noteFingerprint(text);
    if (!fresh && note.flashcards?.fingerprint === fingerprint && note.flashcards.cards?.length) {
        flashcards = { note, cards: note.flashcards.cards, index: 0 };
        deck.hidden = false;
        showFlashcardStatus('');
        showFlashcard();
        return;
    }
    if (text.split(/\s+/).length < 15) {
        deck.hidden = true;
        showFlashcardStatus('Write a bit more in this note first (a few sentences), then try again.', true);
        return;
    }
    deck.hidden = true;
    let cards = [];
    if (await aiAvailable()) {
        showFlashcardStatus('Procrastinote AI is writing your cards...');
        try {
            cards = await makeFlashcardsWithAI(note.title || 'Untitled', text);
        } catch (err) {
            console.warn('AI flashcards failed, making simple ones:', err.message);
        }
    }
    if (cards.length < 3) cards = makeFlashcardsLocally(text);
    if (cards.length === 0) {
        showFlashcardStatus('Couldn\'t make cards from this note. Try writing it as "Term: meaning" lines or full sentences.', true);
        return;
    }
    note.flashcards = { fingerprint, cards };
    saveState();
    flashcards = { note, cards, index: 0 };
    showFlashcardStatus('');
    deck.hidden = false;
    showFlashcard();
}

function closeFlashcards() {
    document.getElementById('flashcard-overlay').style.display = 'none';
}

document.getElementById('btn-flashcards')?.addEventListener('click', () => {
    const note = appState.notebooks.find(n => n.id === appState.activeNotebookId);
    if (!note) {
        alert('Open a note first.');
        return;
    }
    document.getElementById('flashcard-sub').innerText = note.title || 'Untitled note';
    document.getElementById('flashcard-overlay').style.display = 'flex';
    document.getElementById('flashcard-close').focus({ preventScroll: true });
    buildFlashcards(note, false);
});

document.getElementById('flashcard-card')?.addEventListener('click', (e) => {
    e.currentTarget.classList.toggle('flipped');
});

document.getElementById('flashcard-prev')?.addEventListener('click', () => {
    if (flashcards.index > 0) {
        flashcards.index--;
        showFlashcard();
    }
});

document.getElementById('flashcard-next')?.addEventListener('click', () => {
    flashcards.index = (flashcards.index + 1) % flashcards.cards.length;
    showFlashcard();
});

document.getElementById('flashcard-remake')?.addEventListener('click', () => {
    if (flashcards.note) buildFlashcards(flashcards.note, true);
});

document.getElementById('flashcard-close')?.addEventListener('click', closeFlashcards);
document.getElementById('flashcard-overlay')?.addEventListener('click', (e) => {
    if (e.target.id === 'flashcard-overlay') closeFlashcards(); // click outside the card
});
document.addEventListener('keydown', (e) => {
    if (document.getElementById('flashcard-overlay')?.style.display !== 'flex') return;
    if (e.key === 'Escape') closeFlashcards();
    else if (e.key === 'ArrowRight') document.getElementById('flashcard-next').click();
    else if (e.key === 'ArrowLeft') document.getElementById('flashcard-prev').click();
});

// --- PDF text extraction ---
// A picked PDF is never stored: the chosen pages are drawn as pictures (pdf.js)
// and read with the same Tamil + English OCR as images, then added to the note.
const PDFJS_BASE = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/';
const PDF_MAX_PAGES_PER_RUN = 30;   // OCR takes a few seconds per page
const PDF_MAX_FILE_MB = 50;
let pdfjsLibPromise = null;
let pdfOcrDoc = null;               // { pdf, name, numPages }
let pdfOcrCancelled = false;

const isPdfFile = file => file.type === 'application/pdf' || /\.pdf$/i.test(file.name);

function loadPdfJs() {
    if (!pdfjsLibPromise) {
        pdfjsLibPromise = import(PDFJS_BASE + 'build/pdf.min.mjs').then(lib => {
            lib.GlobalWorkerOptions.workerSrc = PDFJS_BASE + 'build/pdf.worker.min.mjs';
            return lib;
        });
        pdfjsLibPromise.catch(() => { pdfjsLibPromise = null; }); // allow a retry after a network error
    }
    return pdfjsLibPromise;
}

function pdfOcrEls() {
    return {
        panel: document.getElementById('pdf-ocr-panel'),
        name: document.getElementById('pdf-ocr-name'),
        pages: document.getElementById('pdf-ocr-pages'),
        from: document.getElementById('pdf-ocr-from'),
        to: document.getElementById('pdf-ocr-to'),
        hint: document.getElementById('pdf-ocr-hint'),
        progress: document.getElementById('pdf-ocr-progress'),
        start: document.getElementById('btn-pdf-ocr-start'),
        cancel: document.getElementById('btn-pdf-ocr-cancel')
    };
}

function closePdfOcrPanel() {
    const els = pdfOcrEls();
    if (pdfOcrDoc) pdfOcrDoc.pdf.destroy();
    pdfOcrDoc = null;
    els.panel.hidden = true;
    els.progress.hidden = true;
}

// Returns { from, to } when the chosen range is valid, otherwise shows why and returns null
function readPdfOcrRange() {
    const els = pdfOcrEls();
    const total = pdfOcrDoc.numPages;
    const from = parseInt(els.from.value, 10);
    const to = parseInt(els.to.value, 10);
    let problem = '';
    if (!Number.isInteger(from) || !Number.isInteger(to)) problem = 'Type a page number in both boxes.';
    else if (from < 1 || to < 1 || from > total || to > total) problem = `Pages must be between 1 and ${total}.`;
    else if (from > to) problem = '"From" must be the same as or smaller than "to".';
    else if (to - from + 1 > PDF_MAX_PAGES_PER_RUN) problem = `You can read up to ${PDF_MAX_PAGES_PER_RUN} pages at a time. Pick a smaller range.`;
    const count = problem ? 0 : to - from + 1;
    els.hint.innerText = problem || `${count} page${count === 1 ? '' : 's'} will be read. This takes a few seconds per page.`;
    els.start.disabled = !!problem;
    return problem ? null : { from, to };
}

async function openPdfForOcr(file) {
    if (!appState.notebooks.find(n => n.id === appState.activeNotebookId)) return;
    if (file.size > PDF_MAX_FILE_MB * 1024 * 1024) {
        alert(`That PDF is too big. Pick one under ${PDF_MAX_FILE_MB} MB.`);
        return;
    }
    closePdfOcrPanel();
    const els = pdfOcrEls();
    els.panel.hidden = false;
    els.name.innerText = file.name;
    els.pages.innerText = '(opening...)';
    els.hint.innerText = '';
    els.start.disabled = true;
    try {
        const pdfjsLib = await loadPdfJs();
        const pdf = await pdfjsLib.getDocument({
            data: new Uint8Array(await file.arrayBuffer()),
            isEvalSupported: false, // never run code from inside a PDF
            cMapUrl: PDFJS_BASE + 'cmaps/',
            cMapPacked: true,
            standardFontDataUrl: PDFJS_BASE + 'standard_fonts/'
        }).promise;
        pdfOcrDoc = { pdf, name: file.name, numPages: pdf.numPages };
        els.pages.innerText = `(${pdf.numPages} page${pdf.numPages === 1 ? '' : 's'})`;
        els.from.max = els.to.max = pdf.numPages;
        els.from.value = 1;
        els.to.value = Math.min(pdf.numPages, PDF_MAX_PAGES_PER_RUN);
        readPdfOcrRange();
    } catch (err) {
        closePdfOcrPanel();
        alert(/password/i.test(err.name + err.message)
            ? 'This PDF is password-protected, so it can\'t be read.'
            : `Couldn't open that PDF: ${err.message}`);
    }
}

// Draw one PDF page onto a canvas big enough for OCR to read small print
async function renderPdfPage(pdf, pageNumber) {
    const page = await pdf.getPage(pageNumber);
    const base = page.getViewport({ scale: 1 });
    const scale = Math.min(3, 2000 / Math.max(base.width, base.height));
    const viewport = page.getViewport({ scale });
    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil(viewport.width);
    canvas.height = Math.ceil(viewport.height);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    // 'print' draws without waiting for animation frames, so reading keeps going
    // when the student switches to another tab or app
    await page.render({ canvasContext: ctx, viewport, intent: 'print' }).promise;
    page.cleanup();
    return canvas;
}

// PDFs typed on a computer contain their words. When that saved text is right it beats OCR,
// which misreads some Tamil letters (கி as தி). But Microsoft Word and other apps often save
// Tamil with wrong or missing letters (தேவையான as ததவவயான) while the page still LOOKS right.
// So every page is also read with OCR, and the saved text is used only when the two agree.
const PDF_MIN_TAMIL_CHARS = 20;
const PDF_MIN_AGREEMENT = 0.7; // measured: correct saved text 80-100%, Word's broken text 58%

async function getPdfPageTamilText(pdf, pageNumber) {
    const page = await pdf.getPage(pageNumber);
    const content = await page.getTextContent();
    const text = content.items.map(item => (item.str || '') + (item.hasEOL ? '\n' : '')).join('');
    const tamilChars = (text.match(/[஀-௿]/g) || []).length;
    return tamilChars >= PDF_MIN_TAMIL_CHARS ? fixTamilDisplayOrder(text).trim() : null;
}

const tamilWords = text => text.split(/[\s.,;:!?()"'\-]+/).filter(word => /[஀-௿]{2}/.test(word));

function choosePdfPageText(savedText, ocrText) {
    if (!savedText) return ocrText;
    const ocrWords = tamilWords(ocrText);
    if (ocrWords.length === 0) return savedText;
    const saved = tamilWords(savedText);
    const savedSet = new Set(saved);
    const agreement = ocrWords.filter(word => savedSet.has(word)).length / ocrWords.length;
    const pictureHasMore = ocrWords.length > saved.length * 1.3; // e.g. words inside a diagram
    return agreement >= PDF_MIN_AGREEMENT && !pictureHasMore ? savedText : ocrText;
}

// PDFs often store Tamil in display order: the sign ெ ே ை comes BEFORE its letter,
// and ொ ோ ௌ are split around it (ெ + க + ா). Put them back in reading order.
function fixTamilDisplayOrder(text) {
    // A sign at the start of a word is impossible in reading order, so it shows display order
    if (!/(^|[^஀-௿])[ெ-ை]/m.test(text)) return text;
    return text.replace(/([ெ-ை])([க-ஹ](?:்ஷ)?)([ாௗ]?)/g, (match, sign, letter, after) => {
        if (sign === 'ெ' && after === 'ா') return letter + 'ொ'; // ொ
        if (sign === 'ே' && after === 'ா') return letter + 'ோ'; // ோ
        if (sign === 'ெ' && after === 'ௗ') return letter + 'ௌ'; // ௌ
        return letter + sign + after;
    });
}

// OCR leaves invisible joiner characters after Tamil letters, reads specks as junk lines,
// and writes ௌ as the look-alike ெ + ள (பௌர்ணமி as பெளர்ணமி)
function cleanOcrText(text) {
    return text
        .replace(/[​-‍]/g, '')
        .replace(/([க-ஹ])ெள(?![ா-்ௗ])/g, '$1ௌ')
        .split('\n')
        .filter(line => !line.trim() || /[஀-௿A-Za-z]{2}|\d{2}/.test(line))
        .join('\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}

['pdf-ocr-from', 'pdf-ocr-to'].forEach(id => {
    document.getElementById(id)?.addEventListener('input', () => { if (pdfOcrDoc) readPdfOcrRange(); });
});

document.getElementById('btn-pdf-ocr-cancel')?.addEventListener('click', () => {
    if (pdfOcrDoc?.running) {
        pdfOcrCancelled = true; // stops after the page being read
        pdfOcrEls().progress.innerText = 'Stopping after this page...';
    } else {
        closePdfOcrPanel();
    }
});

document.getElementById('btn-pdf-ocr-start')?.addEventListener('click', async () => {
    const activeNb = appState.notebooks.find(n => n.id === appState.activeNotebookId);
    if (!activeNb || !pdfOcrDoc) return;
    const range = readPdfOcrRange();
    if (!range) return;

    const els = pdfOcrEls();
    const doc = pdfOcrDoc;
    doc.running = true;
    pdfOcrCancelled = false;
    els.start.disabled = els.from.disabled = els.to.disabled = true;
    els.cancel.innerText = 'Stop';
    els.progress.hidden = false;

    const total = range.to - range.from + 1;
    const pagesText = [];
    let worker = null;
    try {
        els.progress.innerText = 'Getting the text reader ready...';
        worker = await Tesseract.createWorker('eng+tam');
        for (let p = range.from; p <= range.to && !pdfOcrCancelled; p++) {
            els.progress.innerText = `Reading page ${p} (${p - range.from + 1} of ${total})...`;
            const savedText = await getPdfPageTamilText(doc.pdf, p);
            const canvas = await renderPdfPage(doc.pdf, p);
            const ocrText = cleanOcrText((await worker.recognize(canvas)).data.text);
            pagesText.push(`[Page ${p}]\n${choosePdfPageText(savedText, ocrText)}`);
        }
    } catch (err) {
        alert(`Error while reading the PDF: ${err.message}`);
    } finally {
        if (worker) await worker.terminate();
    }

    if (pagesText.length) {
        const lastPage = range.from + pagesText.length - 1;
        const label = lastPage === range.from ? `page ${range.from}` : `pages ${range.from}-${lastPage}`;
        activeNb.content += `\n\n[PDF text: ${doc.name}, ${label}]\n${pagesText.join('\n\n')}\n`;
        const contentInput = document.getElementById('notebook-content');
        if (contentInput) contentInput.value = activeNb.content;
        saveState();
    }

    doc.running = false;
    els.from.disabled = els.to.disabled = false;
    els.cancel.innerText = 'Cancel';
    if (pdfOcrCancelled || !pagesText.length) {
        els.progress.innerText = pagesText.length ? `Stopped. Added ${pagesText.length} page${pagesText.length === 1 ? '' : 's'} to your note.` : 'No text was added.';
        readPdfOcrRange();
    } else {
        closePdfOcrPanel();
        setNoteStatus(`Added the text from ${pagesText.length} page${pagesText.length === 1 ? '' : 's'} of ${doc.name} to the end of your note.`, false,
            { label: 'Make revision notes', onClick: () => makeRevisionNotes(activeNb) });
    }
});
// --- Theme Toggle Logic ---
// 'system' (the default) follows the device's light or dark setting; the toggle picks one explicitly
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');

// Themes (Settings > Themes): a skin changes the whole look on top of light/dark.
// 'trueblack' is always dark, 'paper' and 'exam' always light; none = the usual Procrastinote look,
// which the dock's moon/sun button switches between light and dark.
const THEME_SKINS = {
    trueblack: { mode: 'dark', bar: '#000000', fonts: 'family=Figtree:wght@400;500;600;700;800' },
    paper: { mode: 'light', bar: '#FBF6EA', fonts: 'family=Kalam:wght@400;700&family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400' },
    exam: { mode: 'light', bar: '#ECEEF1', fonts: 'family=Inter:wght@400;500;600;700;800' },
    // The look before the 19 Oct 2026 redesign; like Procrastinote it has light and dark (mode: null)
    classic: { mode: null, bar: { dark: '#0F172A', light: '#E9EEF5' }, fonts: 'family=Quicksand:wght@400;500;600;700&family=Montserrat:wght@600;700;800&family=Cardo:ital@1' },
    blossom: { mode: 'light', bar: '#FFF5F8', fonts: 'family=Quicksand:wght@500;600;700' },
    // Bright, bouncy and sticker-like, made for the XP and streaks; light and dark
    quest: { mode: null, bar: { dark: '#16132B', light: '#FFF6E5' }, fonts: 'family=Fredoka:wght@500;600;700&family=Nunito:wght@500;600;700;800' },
    // Plain page, big clear words, thin lines instead of boxes; light and dark
    minimal: { mode: null, bar: { dark: '#111111', light: '#FAFAF8' }, fonts: 'family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700' }
};

// True Black on phones: the bottom bar's More button opens a second row with the other pages.
// The row closes after picking a page; More stays lit while the open page is in that row.
(() => {
    const dock = document.getElementById('app-dock');
    const more = document.getElementById('dock-more');
    if (!dock || !more) return;
    const label = more.querySelector('.nav-label');
    const setOpen = (open) => {
        dock.classList.toggle('more-open', open);
        more.setAttribute('aria-expanded', String(open));
        label.textContent = open ? 'Less' : 'More';
        more.querySelector('path').setAttribute('d', open ? 'M6 9l6 6 6-6' : 'M6 15l6-6 6 6');
    };
    const markMore = () => {
        const items = [...dock.querySelectorAll('.nav-links .dock-item')];
        more.classList.toggle('has-active', items.slice(5).some(item => item.classList.contains('active')));
    };
    more.addEventListener('click', () => setOpen(!dock.classList.contains('more-open')));
    dock.querySelectorAll('.nav-links .dock-item').forEach(item => item.addEventListener('click', () => setOpen(false)));
    new MutationObserver(markMore).observe(dock.querySelector('.nav-links'), { subtree: true, attributes: true, attributeFilter: ['class'] });
    markMore();
})();

// Exam Mode keeps the next exam in view at the top of every page
function updateExamModeBar() {
    const bar = document.getElementById('exam-mode-bar');
    if (!bar) return;
    // Reads the page's attribute (not THEME_SKINS) because renderExams can run before this part of the file
    if (document.documentElement.dataset.skin !== 'exam') { bar.textContent = ''; return; }
    const upcoming = upcomingExams();
    const next = upcoming[0];
    if (!next) {
        bar.innerHTML = '<p class="emb-empty">Exam Mode is on. Add your exams on the Exams page to see a countdown here.</p>';
        return;
    }
    const today = parseDay(formatDateString(new Date()));
    const daysUntil = exam => Math.round((parseDay(exam.date) - today) / 86400000);
    const daysLeft = daysUntil(next);
    const bigNumber = daysLeft === 0 ? 'Today' : daysLeft === 1 ? '1' : String(daysLeft);
    const bigLabel = daysLeft === 0 ? 'good luck!' : daysLeft === 1 ? 'day to go' : 'days to go';
    const dateText = new Date(parseDay(next.date)).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
    const after = upcoming.slice(1, 4).map(exam => {
        const d = daysUntil(exam);
        return `<li>${escapeHTML(exam.subject || examTitle(exam))} <span>${d === 1 ? 'tomorrow' : `in ${d} days`}</span></li>`;
    }).join('');
    // How far through this exam series (papers already written out of all of them)
    let seriesHtml = '';
    if (next.series) {
        const papers = (appState.exams || []).filter(e => e.series === next.series);
        const done = papers.filter(e => parseDay(e.date) < today).length;
        const pct = papers.length ? Math.round(done / papers.length * 100) : 0;
        seriesHtml = `<div class="emb-series"><span>${escapeHTML(next.series)}: ${done} of ${papers.length} papers done</span><div class="emb-track" role="progressbar" aria-label="${escapeHTML(next.series)} papers done" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"><i style="width:${pct}%"></i></div></div>`;
    }
    bar.innerHTML = `
        <div class="emb-count"><strong>${bigNumber}</strong><span>${bigLabel}</span></div>
        <div class="emb-main">
            <p class="emb-label">Next exam</p>
            <p class="emb-title">${escapeHTML(examTitle(next))}</p>
            <p class="emb-when">${escapeHTML(dateText)}${next.time ? ` · ${escapeHTML(next.time)}` : ''}</p>
            ${next.portions ? `<p class="emb-portions">Portions: ${escapeHTML(next.portions)}</p>` : ''}
            ${seriesHtml}
        </div>
        ${after ? `<div class="emb-after"><p class="emb-label">After that</p><ul>${after}</ul></div>` : ''}`;
}

const currentSkin = () => (THEME_SKINS[appState.settings?.skin] ? appState.settings.skin : '');

function resolvedTheme() {
    const skin = currentSkin();
    if (skin && THEME_SKINS[skin].mode) return THEME_SKINS[skin].mode;
    const theme = appState.settings?.theme || 'system';
    if (theme === 'system') return prefersDark.matches ? 'dark' : 'light';
    return theme;
}

// A skin's fonts load only when someone picks it
function loadSkinFonts(skin) {
    if (!skin || document.getElementById(`skin-fonts-${skin}`)) return;
    const link = document.createElement('link');
    link.id = `skin-fonts-${skin}`;
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?${THEME_SKINS[skin].fonts}&display=swap`;
    document.head.appendChild(link);
}

function applyTheme() {
    const theme = resolvedTheme();
    const skin = currentSkin();
    document.documentElement.setAttribute('data-theme', theme);
    if (skin) document.documentElement.setAttribute('data-skin', skin);
    else document.documentElement.removeAttribute('data-skin');
    loadSkinFonts(skin);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content',
        skin ? (THEME_SKINS[skin].bar[theme] || THEME_SKINS[skin].bar) : (theme === 'dark' ? '#070A12' : '#EEF1F7'));

    // Update switch visually
    const toggleSwitch = document.getElementById('theme-checkbox');
    if (toggleSwitch) toggleSwitch.checked = (theme === 'light');

    updateExamModeBar();

    // Settings > Themes: mark the chosen one
    const choice = skin || 'procrastinote';
    document.querySelectorAll('.theme-option').forEach(btn => {
        btn.setAttribute('aria-checked', String(btn.dataset.themeChoice === choice));
    });
}

document.querySelectorAll('.theme-option').forEach(btn => {
    btn.addEventListener('click', () => {
        const choice = btn.dataset.themeChoice;
        const skin = THEME_SKINS[choice] ? choice : '';
        if (skin === currentSkin()) return;
        // Themes with a fixed look set light or dark themselves. Coming to Procrastinote or Classic from one
        // of those follows the device until the moon/sun button is used; otherwise the last choice is kept.
        const fixed = skin && THEME_SKINS[skin].mode;
        const leavingFixed = THEME_SKINS[currentSkin()]?.mode;
        const theme = fixed || (leavingFixed ? 'system' : (appState.settings?.theme || 'system'));
        switchThemeWithReveal(theme, btn, skin);
    });
});

prefersDark.addEventListener('change', () => {
    if ((appState.settings?.theme || 'system') === 'system') applyTheme();
});

// Switching theme reveals the new one in a circle growing from the toggle
// skin: '' for the standard look (the dock's light/dark switch always goes back to it)
function switchThemeWithReveal(nextTheme, originEl, skin = '') {
    const change = () => {
        appState.settings.theme = nextTheme;
        appState.settings.skin = skin;
        appState.settings.themeAt = Date.now(); // the newest choice wins when devices sync
        applyTheme();
        saveState();
    };
    if (lightMotion.matches) return change(); // fading every element at once is a lot for a phone
    if (!document.startViewTransition || reducedMotion.matches) {
        document.documentElement.classList.add('theme-fade');
        change();
        setTimeout(() => document.documentElement.classList.remove('theme-fade'), 500);
        return;
    }
    const rect = originEl?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const transition = document.startViewTransition(change);
    transition.ready.then(() => {
        document.documentElement.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
            { duration: 650, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', pseudoElement: '::view-transition-new(root)' }
        );
    }).catch(() => {});
}

document.getElementById('theme-checkbox')?.addEventListener('change', (e) => {
    // Hidden in themes with a fixed look; never let it throw someone out of their theme
    if (THEME_SKINS[currentSkin()]?.mode) { applyTheme(); return; }
    switchThemeWithReveal(e.target.checked ? 'light' : 'dark', e.target.closest('.theme-toggle'), currentSkin());
});

// --- Auth / Login Logic ---
// --- Custom Dropdown Logic ---
const gradeDisplay = document.getElementById('grade-display');
const gradeOptions = document.getElementById('grade-options');
const hiddenClassInput = document.getElementById('login-class');

if (gradeDisplay) {
    gradeDisplay.addEventListener('click', (e) => {
        e.stopPropagation();
        gradeOptions.classList.toggle('open');
        gradeDisplay.classList.toggle('active');
    });

    document.querySelectorAll('.custom-option').forEach(option => {
        option.addEventListener('click', (e) => {
            const val = e.target.getAttribute('data-value');
            if (hiddenClassInput) hiddenClassInput.value = val;
            gradeDisplay.innerText = val;
            gradeDisplay.classList.add('has-value');
            gradeOptions.classList.remove('open');
            gradeDisplay.classList.remove('active');
        });
    });

    // Show Password Toggle
    const passToggle = document.getElementById('show-password-cb');
    const passInput = document.getElementById('login-password');
    if (passToggle && passInput) {
        passToggle.addEventListener('change', (e) => {
            passInput.type = e.target.checked ? 'text' : 'password';
        });
    }
}

// Generate options for study timer (10 min to 1 h, step 5 min)
function getStudyTimeOptions() {
    const opts = [];
    for (let mins = 10; mins <= 60; mins += 5) {
        let label;
        if (mins < 60) {
            label = `${mins} Minutes`;
        } else if (mins === 60) {
            label = `1 Hour`;
        } else {
            label = `${mins / 60} Hours`;
        }
        opts.push({ label, value: mins.toString() });
    }
    return opts;
}

// Initialise the study time custom dropdown
setupCustomDropdown(
    'study-min-display',
    'study-min-options',
    'study-min',
    getStudyTimeOptions(),
    (val) => {
        // Trigger change event if needed
        const hiddenInput = document.getElementById('study-min');
        if (hiddenInput) {
            hiddenInput.dispatchEvent(new Event('change'));
        }
    }
);

// Generate options for break timer (5 min to 20 min, step 5 min)
function getBreakTimeOptions() {
    const opts = [];
    for (let mins = 5; mins <= 20; mins += 5) {
        opts.push({ label: `${mins} Minutes`, value: mins.toString() });
    }
    return opts;
}

// Initialise the break time custom dropdown
setupCustomDropdown(
    'break-min-display',
    'break-min-options',
    'break-min',
    getBreakTimeOptions(),
    (val) => {
        // Trigger change event if needed
        const hiddenInput = document.getElementById('break-min');
        if (hiddenInput) {
            hiddenInput.dispatchEvent(new Event('change'));
        }
    }
);

// --- Auth Toggle Logic ---
let currentAuthMode = 'signup'; // default

// Sign-up / log-in problems are shown inside the form. kind 'info' is for good news (email sent).
function showAuthMessage(text, kind = 'error') {
    const el = document.getElementById('auth-message');
    if (!el) return;
    el.innerText = text || '';
    el.hidden = !text;
    el.classList.toggle('info', kind === 'info');
}

document.getElementById('login-form')?.addEventListener('input', () => showAuthMessage(''));

document.getElementById('btn-login')?.addEventListener('click', () => {
    currentAuthMode = 'login';
    document.querySelector('.auth-slider').classList.add('login-mode');
    document.getElementById('btn-login').classList.add('active');
    document.getElementById('btn-signup').classList.remove('active');
    
    document.getElementById('auth-title').innerText = 'Welcome Back';
    document.getElementById('auth-submit-btn').innerText = 'Log In';
    
    document.querySelectorAll('.auth-hide-on-login').forEach(el => el.style.display = 'none');
    // Password resets need online accounts (offline passwords only live in this browser)
    document.querySelectorAll('.auth-show-on-login').forEach(el => el.style.display = cloud ? '' : 'none');
    document.getElementById('login-name').removeAttribute('required'); // Prevent form validation
    showAuthMessage('');
});

document.getElementById('btn-signup')?.addEventListener('click', () => {
    currentAuthMode = 'signup';
    document.querySelector('.auth-slider').classList.remove('login-mode');
    document.getElementById('btn-signup').classList.add('active');
    document.getElementById('btn-login').classList.remove('active');
    
    document.getElementById('auth-title').innerText = 'Create an Account';
    document.getElementById('auth-submit-btn').innerText = 'Sign Up';
    
    // Reset hiding to default flex/block state, assuming normal standard is block.
    document.querySelectorAll('.auth-hide-on-login').forEach(el => el.style.display = '');
    document.querySelectorAll('.auth-show-on-login').forEach(el => el.style.display = 'none');
    document.getElementById('login-name').setAttribute('required', 'true');
    showAuthMessage('');
});

// --- Forgot password ---
// Supabase emails a link back to this site. Opening it signs the person in for a moment
// (event PASSWORD_RECOVERY) so they can choose a new password.
document.getElementById('btn-forgot-password')?.addEventListener('click', async (e) => {
    const button = e.currentTarget;
    const emailInput = document.getElementById('login-email');
    const email = emailInput.value.trim().toLowerCase();
    if (!cloud) return;
    if (!email || !email.includes('@')) {
        showAuthMessage('Type your email above, then press "Forgot password?" again.');
        emailInput.focus();
        return;
    }
    button.disabled = true;
    try {
        const { error } = await cloud.auth.resetPasswordForEmail(email, { redirectTo: window.location.origin });
        if (error) {
            showAuthMessage(/rate limit|too many/i.test(error.message)
                ? 'Too many emails right now. The free plan only sends a few per hour. Check your inbox (and spam) for an earlier link, or try again in an hour.'
                : `Couldn't send the reset email: ${error.message}`);
        } else {
            // Same answer whether or not the email has an account, so nobody can find out who has one
            showAuthMessage(`If ${email} has a Procrastinote account, a link to choose a new password is on its way. Check your inbox (and spam).`, 'info');
        }
    } catch (err) {
        showAuthMessage(`Could not reach the server: ${err.message}`);
    }
    button.disabled = false;
});

function showResetMessage(text, kind = 'error') {
    const el = document.getElementById('reset-message');
    if (!el) return;
    el.innerText = text || '';
    el.hidden = !text;
    el.classList.toggle('info', kind === 'info');
}

function openResetPasswordScreen() {
    const overlay = document.getElementById('reset-password-overlay');
    if (!overlay) return;
    showResetMessage('');
    overlay.style.display = 'flex';
    document.getElementById('reset-password')?.focus();
}

cloud?.auth.onAuthStateChange(event => {
    if (event === 'PASSWORD_RECOVERY') openResetPasswordScreen();
});

document.getElementById('reset-password-form')?.addEventListener('input', () => showResetMessage(''));

document.getElementById('reset-password-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const pass = document.getElementById('reset-password').value;
    const again = document.getElementById('reset-password-confirm').value;
    if (pass.length < 6) return showResetMessage('Use at least 6 characters.');
    if (pass !== again) return showResetMessage('The two passwords are different. Type them again.');

    const button = document.getElementById('reset-password-btn');
    button.disabled = true;
    const { data, error } = await cloud.auth.updateUser({ password: pass });
    button.disabled = false;
    if (error) {
        showResetMessage(/same|different from the old/i.test(error.message)
            ? 'That is your old password. Choose a different one.'
            : `Couldn't save the new password: ${error.message}. If the link is old, ask for a new one.`);
        return;
    }
    document.getElementById('reset-password-form').reset();
    document.getElementById('reset-password-overlay').style.display = 'none';

    // Already logged in as this account on this device: just carry on
    if (appState.user?.cloudId && appState.user.cloudId === data.user?.id) {
        await keyPasswordChecked(data.user, pass); // the AI key in the account gets the new lock
        alert('Your password was changed.');
        return;
    }
    // Otherwise log in with the new password, so the planner loads the normal way
    await cloud.auth.signOut();
    checkAuth();
    openAuth('login');
    setTimeout(() => {
        document.getElementById('login-email').value = data.user?.email || '';
        document.getElementById('login-password')?.focus();
        showAuthMessage('Your password was changed. Log in with your new password.', 'info');
    }, 500);
});

function shakePasswordInput(id) {
    const passInput = document.getElementById(id);
    passInput.classList.add('shake-error');
    setTimeout(() => passInput.classList.remove('shake-error'), 750);
}

// --- Sign in with Google ---
// Google sends people back to this site already signed in to Supabase (finishRedirectLogin).
// Google doesn't tell us their class, so first-timers pick it once (pick-class-overlay).
document.querySelectorAll('.google-only').forEach(el => { el.hidden = !cloud; });

// Asks Supabase whether Google sign-in is switched on, so nobody lands on an error page
async function isGoogleSignInOn() {
    try {
        const cfg = window.PROCRASTINOTE_SUPABASE;
        const res = await fetch(`${cfg.url.trim().replace(/\/$/, '')}/auth/v1/settings`, { headers: { apikey: cfg.publishableKey.trim() } });
        if (!res.ok) return true; // can't tell: let Supabase answer
        return !!(await res.json()).external?.google;
    } catch (e) {
        return true;
    }
}

document.getElementById('btn-google-sign-in')?.addEventListener('click', async (e) => {
    const button = e.currentTarget;
    button.disabled = true;
    showAuthMessage('');
    if (!(await isGoogleSignInOn())) {
        showAuthMessage('Sign in with Google isn\'t switched on yet. Use your email and password for now.');
        button.disabled = false;
        return;
    }
    const { error } = await cloud.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: window.location.origin } });
    if (error) {
        showAuthMessage(`Couldn't open Google sign-in: ${error.message}`);
        button.disabled = false;
    }
    // Otherwise the browser is now on its way to Google
});

async function finishRedirectLogin() {
    if (!cloud) return;
    if (AUTH_REDIRECT.error) {
        openAuth('login');
        setTimeout(() => showAuthMessage(`Signing in didn't work: ${AUTH_REDIRECT.error}`), 500);
        return;
    }
    if (!AUTH_REDIRECT.signedIn || AUTH_REDIRECT.type === 'recovery') return; // resets: see "Forgot password"
    const { data } = await cloud.auth.getSession();
    const user = data.session?.user;
    if (!user || appState.user?.cloudId === user.id) return;
    loadUserFromCloud(user);
    checkAccountKey(user);
    saveState();
    checkAuth();
    startCloudChat();
    startPlannerSync();
    openPendingCreatorChat();
    if (!appState.user.class) openPickClass();
}

// changing = true from Settings, where you already have a class and can go back without picking one
function openPickClass(changing = false) {
    // The same themed dropdown and grades as the Sign Up form
    const grades = [...document.querySelectorAll('#grade-options .custom-option')].map(o => o.getAttribute('data-value'));
    setupCustomDropdown('pick-class-display', 'pick-class-options', 'pick-class-value',
        grades.map(g => ({ label: g, value: g })),
        () => { document.getElementById('pick-class-message').hidden = true; });
    const now = changing && grades.includes(appState.user.class) ? appState.user.class : '', display = document.getElementById('pick-class-display');
    document.getElementById('pick-class-value').value = now;
    display.innerText = now || 'Select your grade';
    display.classList.toggle('has-value', !!now);
    document.getElementById('pick-class-title').innerText = changing ? 'Change your class' : 'One more step';
    document.getElementById('pick-class-btn').innerText = changing ? 'Save' : 'Continue';
    document.getElementById('pick-class-cancel').hidden = !changing;
    document.getElementById('pick-class-message').hidden = true;
    document.getElementById('pick-class-overlay').style.display = 'flex';
}

function closePickClass() {
    const cancel = document.getElementById('pick-class-cancel'), changing = !cancel.hidden;
    document.getElementById('pick-class-overlay').style.display = 'none';
    cancel.hidden = true;
    if (changing) document.getElementById('btn-change-class').focus({ preventScroll: true });
}

document.getElementById('btn-change-class')?.addEventListener('click', () => openPickClass(true));
document.getElementById('pick-class-cancel')?.addEventListener('click', closePickClass);
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !document.getElementById('pick-class-cancel').hidden) closePickClass();
});

// The pages, the phone menu and the Learn button (learn.js) all follow the class
function setUserClass(cls) {
    appState.user.class = cls;
    saveState();
    document.getElementById('sidebar-user-class').innerText = `${appState.user.name} · ${cls}`;
}

// The class and the AI key may have been changed on another device. The login saved here can be old, so this asks online
async function refreshFromAccount() {
    const { data } = await cloud.auth.getUser();
    if (!data?.user || data.user.id !== appState.user?.cloudId) return;
    const cls = data.user.user_metadata?.class;
    if (cls && cls !== appState.user.class) setUserClass(cls);
    checkAccountKey(data.user);
}

document.getElementById('pick-class-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const cls = document.getElementById('pick-class-value').value;
    const message = document.getElementById('pick-class-message');
    if (!cls) {
        message.innerText = 'Please select your Class / Grade.';
        message.hidden = false;
        return;
    }
    const button = document.getElementById('pick-class-btn');
    button.disabled = true;
    // Saved on the account (other devices) and the profile (what friends see)
    let meta = {}, profile = {};
    if (cloud && appState.user.cloudId) {
        try {
            [meta, profile] = await Promise.all([
                cloud.auth.updateUser({ data: { class: cls } }),
                cloud.from('profiles').update({ class: cls }).eq('id', appState.user.cloudId)
            ]);
        } catch (err) {
            meta = { error: err };
        }
    }
    button.disabled = false;
    if (meta.error || profile.error) {
        message.innerText = `Couldn't save your class: ${(meta.error || profile.error).message}`;
        message.hidden = false;
        return;
    }
    setUserClass(cls);
    closePickClass();
});

// Build appState from an online account, keeping this browser's planner data for that email
function loadUserFromCloud(user) {
    const email = user.email.toLowerCase();
    const meta = user.user_metadata || {};
    const local = allUsers[email];
    appState = { ...JSON.parse(JSON.stringify(defaultState)), ...(local ? local.data : {}) };
    appState.user = {
        name: local?.profile.name || meta.name || email.split('@')[0],
        class: meta.class || local?.profile.class || '', // online first: you can change it on any device
        email,
        cloudId: user.id
    }; // no password stored locally anymore
}

// moving = true when an old offline account is being moved online during log in.
// Then the messages talk about logging in, not signing up.
async function cloudSignup(name, cls, email, pass, moving = false) {
    const { data, error } = await cloud.auth.signUp({
        email,
        password: pass,
        options: { data: { name, class: cls }, emailRedirectTo: window.location.origin }
    });
    if (error) {
        if (/rate limit/i.test(error.message)) {
            showAuthMessage('Too many sign-up emails right now. The free plan only sends a few per hour. Check your inbox (and spam) for an earlier link, or try again in an hour.');
        } else {
            showAuthMessage(`${moving ? 'Log in' : 'Sign up'} failed: ${error.message}`);
        }
        return false;
    }
    // Supabase answers "success" for an email that already has an account, but sends nothing
    // and returns a user with no identities. Say so instead of promising an email.
    if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
        if (moving) {
            // The online account exists and the password typed is not its password
            shakePasswordInput('login-password');
            showAuthMessage('Wrong email or password.');
            return false;
        }
        document.getElementById('btn-login')?.click();
        showAuthMessage('This email already has an account. Log in with it instead.');
        return false;
    }
    if (!data.session) {
        document.getElementById('btn-login')?.click();
        if (moving) {
            showAuthMessage(`Your account is moving online so it works on every device. We sent a confirmation link to ${email}. Click it, then log in again.`, 'info');
            return false;
        }
        showAuthMessage(`Almost done! We sent a confirmation link to ${email}. Click it, then come back and log in.`, 'info');
        return false;
    }
    loadUserFromCloud(data.user);
    keyPasswordChecked(data.user, pass);
    return true;
}

async function cloudLogin(email, pass) {
    const { data, error } = await cloud.auth.signInWithPassword({ email, password: pass });
    if (error) {
        // One-time move: an old local-only account becomes an online account with the same password
        const local = allUsers[email];
        if (/invalid login/i.test(error.message) && local?.profile.pass && local.profile.pass === pass) {
            return cloudSignup(local.profile.name, local.profile.class, email, pass, true);
        }
        if (/not confirmed/i.test(error.message)) {
            showAuthMessage('Please click the confirmation link in your email first, then log in.');
        } else if (/invalid login/i.test(error.message)) {
            shakePasswordInput('login-password');
            showAuthMessage('Wrong email or password.');
        } else {
            showAuthMessage(`Log in failed: ${error.message}`);
        }
        return false;
    }
    loadUserFromCloud(data.user);
    keyPasswordChecked(data.user, pass); // opens the AI key kept in the account; no need to wait for it
    return true;
}

document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('login-name').value;
    const cls = hiddenClassInput ? hiddenClassInput.value : '';
    const email = document.getElementById('login-email').value.trim().toLowerCase();
    const pass = document.getElementById('login-password').value;

    if (cloud) {
        if (currentAuthMode === 'signup' && !cls) {
            showAuthMessage('Please select your Class / Grade.');
            return;
        }
        const submitBtn = document.getElementById('auth-submit-btn');
        submitBtn.disabled = true;
        let ok = false;
        try {
            ok = currentAuthMode === 'login'
                ? await cloudLogin(email, pass)
                : await cloudSignup(name, cls, email, pass);
        } catch (err) {
            showAuthMessage(`Could not reach the server: ${err.message}`);
        } finally {
            submitBtn.disabled = false;
        }
        if (!ok) return;
        saveState();
        checkAuth();
        startCloudChat();
        startPlannerSync(); // loads this account's planner from other devices
        openPendingCreatorChat(); // "Message me on Friends" pressed before logging in
        return;
    }

    if (currentAuthMode === 'login') {
        const userEntry = allUsers[email];
        if (!userEntry) {
            showAuthMessage('No account found with this email. Please sign up first.');
            return;
        }
        if (userEntry.profile.pass !== pass) {
            const passInput = document.getElementById('login-password');
            passInput.classList.add('shake-error');
            setTimeout(() => passInput.classList.remove('shake-error'), 750);
            showAuthMessage('Wrong email or password.');
            return;
        }
        // Load user data
        appState = {
            user: userEntry.profile,
            ...userEntry.data
        };
    } else {
        // Signup Mode
        if (!cls) {
            showAuthMessage('Please select your Class / Grade.');
            return;
        }
        if (allUsers[email]) {
            showAuthMessage('An account with this email already exists. Try logging in instead.');
            return;
        }
        // Create new user with default data
        appState = JSON.parse(JSON.stringify(defaultState));
        appState.user = { name, class: cls, email, pass };
    }
    
    saveState();
    checkAuth();
});

document.getElementById('logout-btn').addEventListener('click', () => {
    leaveAccountKey();
    if (cloud) {
        stopCloudChat();
        // Save any last changes online before signing out (the request is built before appState resets)
        const lastSave = plannerReady ? pushPlannerData() : Promise.resolve();
        stopPlannerSync();
        lastSave.finally(() => cloud.auth.signOut());
    }
    localStorage.removeItem(SESSION_KEY);
    appState = JSON.parse(JSON.stringify(defaultState));
    checkAuth();
});

function greetingForNow() {
    const hour = new Date().getHours();
    if (hour < 5) return 'Up late';
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
}

function checkAuth() {
    if (appState.user && appState.user.name) {
        // User is logged in
        document.getElementById('landing-view').style.display = 'none';
        document.getElementById('login-overlay').style.display = 'none';
        document.getElementById('main-app').style.display = 'flex';

        moveOldGroqKey();

        // Greeting and the name in the phone menu
        const firstName = appState.user.name.split(' ')[0];
        document.getElementById('greeting-header').innerHTML = `<span class="not-classic">${greetingForNow()}</span><span class="classic-only">Welcome</span>, <span class="highlight">${escapeHTML(firstName)}</span><span class="classic-only">!</span>`;
        document.getElementById('sidebar-user-class').innerText = `${appState.user.name}${appState.user.class ? ' · ' + appState.user.class : ''}`;

        // Update day order if date has changed
        if (updateDayOrderIfNeeded()) {
            saveState();
        } else {
            renderAllViews();
        }
        applyTheme(); // Ensure user preference is applied
        playViewEntrance(document.querySelector('.view.active-view'));
    } else {
        document.getElementById('main-app').style.display = 'none';
        closePhoneNav();
        applyTheme(); // logged out: follow the device's light or dark setting
        showWelcome();
    }
}

// --- Welcome page and sign-in flow ---
function showWelcome() {
    const landing = document.getElementById('landing-view');
    document.getElementById('login-overlay').style.display = 'none';
    landing.classList.remove('leaving', 'is-ready');
    landing.style.display = 'flex';
    // Next frame, start the entrance animation (title words rise, cards float in).
    // The timeout is a backup for background tabs, where animation frames are paused.
    const start = () => landing.classList.add('is-ready');
    requestAnimationFrame(() => requestAnimationFrame(start));
    setTimeout(start, 150);
}

function openAuth(mode) {
    const landing = document.getElementById('landing-view');
    const overlay = document.getElementById('login-overlay');
    landing.classList.add('leaving');
    setTimeout(() => {
        landing.style.display = 'none';
        overlay.style.display = 'flex';
        document.getElementById(mode === 'login' ? 'btn-login' : 'btn-signup')?.click();
        document.getElementById(mode === 'login' ? 'login-email' : 'login-name')?.focus({ preventScroll: true });
    }, reducedMotion.matches ? 0 : 380);
}

// --- About me (opened from "Created by Devin Krish" on the welcome page) ---
// The account Devin logs in to Procrastinote with (the same as SITE_OWNER_EMAIL in classes.js and
// is_site_owner() in add-classes.sql). Messages from "Message me on Friends" go to this address.
const CREATOR_EMAIL = 'devinthegamer2468@gmail.com';
const PENDING_CREATOR_CHAT_KEY = 'procrastinote_open_creator_chat'; // survives the trip to Google sign-in

function openAboutMe() {
    document.getElementById('about-me-message').hidden = true;
    document.getElementById('about-me-overlay').style.display = 'flex';
    document.getElementById('about-me-close')?.focus({ preventScroll: true });
}

function closeAboutMe() {
    document.getElementById('about-me-overlay').style.display = 'none';
}

function openCreatorChat() {
    addFriendIfNew(CREATOR_EMAIL);
    openChatFromNotification(CREATOR_EMAIL);
}

function openPendingCreatorChat() {
    let pending = false;
    try {
        pending = sessionStorage.getItem(PENDING_CREATOR_CHAT_KEY) === '1';
        sessionStorage.removeItem(PENDING_CREATOR_CHAT_KEY);
    } catch (e) { /* storage blocked: nothing was saved */ }
    if (pending && appState.user?.cloudId && appState.user.email.toLowerCase() !== CREATOR_EMAIL) openCreatorChat();
}

// Welcome page and in-app copies of "Created by Devin Krish"
document.querySelectorAll('.about-me-link').forEach(link => link.addEventListener('click', openAboutMe));
document.getElementById('about-me-close')?.addEventListener('click', closeAboutMe);
document.getElementById('about-me-overlay')?.addEventListener('click', (e) => {
    if (e.target.id === 'about-me-overlay') closeAboutMe(); // click outside the card
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.getElementById('about-me-overlay')?.style.display === 'flex') closeAboutMe();
});

document.getElementById('about-me-chat')?.addEventListener('click', () => {
    const message = document.getElementById('about-me-message');
    const say = text => { message.innerText = text; message.hidden = false; };
    if (!cloud) return say('Messaging needs online accounts, which aren\'t switched on here.');
    if (appState.user?.email?.toLowerCase() === CREATOR_EMAIL) return say('That\'s you! 😄');
    if (appState.user?.cloudId) {
        closeAboutMe();
        openCreatorChat();
        return;
    }
    // Not logged in yet: log in (or sign up) first, then the chat opens by itself
    try { sessionStorage.setItem(PENDING_CREATOR_CHAT_KEY, '1'); } catch (e) { /* the chat just won't open by itself */ }
    closeAboutMe();
    openAuth('login');
    setTimeout(() => showAuthMessage('Log in (or sign up) first. Your chat with Devin opens right after.', 'info'), 450);
});

// The links light up more the closer the mouse gets (within about 180px)
(function setupAboutLinkGlow() {
    const links = [...document.querySelectorAll('.about-me-link')];
    if (!links.length || !window.matchMedia('(hover: hover)').matches) return;
    let frame = 0;
    document.addEventListener('mousemove', (e) => {
        if (frame) return;
        frame = requestAnimationFrame(() => {
            frame = 0;
            links.forEach(link => {
                const r = link.getBoundingClientRect();
                if (!r.width) return; // its page is hidden
                const dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right);
                const dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
                const near = Math.max(0, 1 - Math.hypot(dx, dy) / 180);
                link.style.setProperty('--near', near.toFixed(2));
            });
        });
    }, { passive: true });
})();

document.getElementById('get-started-btn')?.addEventListener('click', () => openAuth('signup'));
document.getElementById('welcome-login-btn')?.addEventListener('click', () => openAuth('login'));
document.getElementById('auth-back-btn')?.addEventListener('click', showWelcome);

// Gentle parallax on the floating preview cards
document.getElementById('landing-view')?.addEventListener('mousemove', (e) => {
    if (reducedMotion.matches) return;
    const visual = document.querySelector('.welcome-visual');
    if (!visual) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    visual.style.setProperty('--px', x.toFixed(3));
    visual.style.setProperty('--py', y.toFixed(3));
});

// --- Robot Pupil Tracker ---
let mouseX = 0, mouseY = 0;
let pupilData = new Map();
let pupilsAwake = false;

// The eyes only do any work while the mouse moves, and never on phones, where there is nothing to follow
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (pupilsAwake || lightMotion.matches) return;
    pupilsAwake = true;
    requestAnimationFrame(animatePupils);
});

function animatePupils() {
    let moving = false;
    document.querySelectorAll('.robot-pupil').forEach(pupil => {
        const robot = pupil.closest('.robot-icon');
        if (!robot) return;
        const rect = robot.getBoundingClientRect();
        if (rect.width === 0) return; // Not visible

        const robotX = rect.left + rect.width / 2;
        const robotY = rect.top + rect.height / 2;
        
        const deltaX = mouseX - robotX;
        const deltaY = mouseY - robotY;
        const angle = Math.atan2(deltaY, deltaX);
        const maxDist = robot.offsetWidth * 0.055; // stay inside the eye
        
        const targetX = Math.cos(angle) * maxDist;
        const targetY = Math.sin(angle) * maxDist;
        
        let data = pupilData.get(pupil) || { x: 0, y: 0 };
        // Lerp: current += (target - current) * factor
        data.x += (targetX - data.x) * 0.12; 
        data.y += (targetY - data.y) * 0.12;
        
        pupil.style.transform = `translate(${data.x}px, ${data.y}px)`;
        pupilData.set(pupil, data);
        if (Math.hypot(targetX - data.x, targetY - data.y) > 0.05) moving = true;
    });
    pupilsAwake = moving;
    if (moving) requestAnimationFrame(animatePupils);
}

// --- Celebrations ---
// Confetti was removed in the redesign; finishing things now has its own quiet animations
function triggerConfetti() {}

// --- Password Update Flow Logic ---
function switchPwStep(stepId) {
    document.querySelectorAll('#password-card .pw-step').forEach(step => {
        step.classList.remove('active');
    });
    const target = document.getElementById(stepId);
    if (target) {
        target.classList.add('active');
    }
}

document.getElementById('btn-verify-old')?.addEventListener('click', async () => {
    const input = document.getElementById('old-password');
    const oldPass = input.value;

    if (await verifyAccountPassword(oldPass)) {
        switchPwStep('pw-step-2');
    } else {
        input.classList.add('shake-error');
        setTimeout(() => input.classList.remove('shake-error'), 750);
        input.value = '';
    }
});

document.getElementById('btn-update-password')?.addEventListener('click', async () => {
    const newPassInput = document.getElementById('new-password');
    const confirmPassInput = document.getElementById('confirm-password');
    const newPass = newPassInput.value;
    const confirmPass = confirmPassInput.value;
    const minLength = cloud ? 6 : 4; // Supabase's default minimum

    if (!newPass || newPass.length < minLength) {
        alert(`Password must be at least ${minLength} characters.`);
        return;
    }

    const oldPass = cloud ? document.getElementById('old-password').value : appState.user.pass;
    if (newPass === oldPass) {
        alert("New password cannot be the same as the old password.");
        return;
    }

    if (newPass !== confirmPass) {
        confirmPassInput.classList.add('shake-error');
        setTimeout(() => confirmPassInput.classList.remove('shake-error'), 750);
        return;
    }

    if (cloud) {
        const { data, error } = await cloud.auth.updateUser({ password: newPass });
        if (error) {
            alert(`Could not change password: ${error.message}`);
            return;
        }
        await keyPasswordChecked(data.user, newPass); // the AI key in the account gets the new lock
    } else {
        appState.user.pass = newPass;
    }

    // Success!
    saveState();
    switchPwStep('pw-step-success');
    triggerConfetti();
});

document.getElementById('btn-reset-pw-flow')?.addEventListener('click', () => {
    // Reset fields and go back to step 1
    document.getElementById('old-password').value = '';
    document.getElementById('new-password').value = '';
    document.getElementById('confirm-password').value = '';
    
    // Also reset checkboxes and types
    ['old', 'new', 'confirm'].forEach(type => {
        const cb = document.getElementById(`show-${type}-password-cb`);
        const input = document.getElementById(`${type}-password`);
        if (cb) cb.checked = false;
        if (input) input.type = 'password';
    });

    switchPwStep('pw-step-1');
});

// Show Password Toggle for Update Flow
['old', 'new', 'confirm'].forEach(type => {
    const cb = document.getElementById(`show-${type}-password-cb`);
    const input = document.getElementById(`${type}-password`);
    if (cb && input) {
        cb.addEventListener('change', (e) => {
            input.type = e.target.checked ? 'text' : 'password';
        });
    }
});

// Security Navigation
document.getElementById('btn-go-security')?.addEventListener('click', () => {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active-view'));
    document.getElementById('security-view').classList.add('active-view');
    // Always start at step 1
    switchPwStep('pw-step-1');
});

document.getElementById('back-to-settings')?.addEventListener('click', () => {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active-view'));
    document.getElementById('settings').classList.add('active-view');
});

// --- EmailJS Configuration Logic ---
function renderEmailJSSettings() {
    const pubKeyEl = document.getElementById('emailjs-public-key');
    const svcIdEl = document.getElementById('emailjs-service-id');
    const tmplIdEl = document.getElementById('emailjs-template-id');
    
    // The saved Groq key is never put back into the page; only its status is shown
    renderGroqKeyStatus();
    
    if (appState.emailjs) {
        if (pubKeyEl) pubKeyEl.value = appState.emailjs.publicKey || '';
        if (svcIdEl) svcIdEl.value = appState.emailjs.serviceId || '';
        if (tmplIdEl) tmplIdEl.value = appState.emailjs.templateId || '';
    }
}

document.getElementById('btn-save-emailjs')?.addEventListener('click', (e) => {
    const pubKey = document.getElementById('emailjs-public-key').value;
    const svcId = document.getElementById('emailjs-service-id').value;
    const tmplId = document.getElementById('emailjs-template-id').value;
    
    if (!appState.emailjs) appState.emailjs = {};
    appState.emailjs.publicKey = pubKey;
    appState.emailjs.serviceId = svcId;
    appState.emailjs.templateId = tmplId;
    
    saveState();
    flashFeedback(e.target);
});

// --- Email Verification Logic ---
let currentOTP = null;

function switchEmailStep(stepId) {
    document.querySelectorAll('#email-verify-card .email-step').forEach(step => {
        step.style.display = 'none';
    });
    const target = document.getElementById(stepId);
    if (target) {
        target.style.display = 'block';
    }
}

async function sendVerificationEmail() {
    if (!appState.user || !appState.user.email) {
        alert("User email not found. Please log in again.");
        return;
    }

    switchEmailStep('email-step-loading');
    
    // Generate 6-digit OTP
    currentOTP = Math.floor(100000 + Math.random() * 900000).toString();
    
    const config = appState.emailjs;
    if (config && config.publicKey && config.serviceId && config.templateId) {
        try {
            await emailjs.send(config.serviceId, config.templateId, {
                to_email: appState.user.email,
                to_name: appState.user.name,
                otp_code: currentOTP
            }, config.publicKey);
            console.log(`[EmailJS] Verification email sent to ${appState.user.email}`);
            alert(`A 6-digit verification code has been sent to ${appState.user.email} using EmailJS.`);
        } catch (error) {
            console.error('[EmailJS Error]', error);
            alert(`Failed to send email via EmailJS: ${error.text || error.message || error}. Falling back to simulation mode.\n\nDemo OTP: ${currentOTP}`);
        }
    } else {
        // Fallback to simulation
        await new Promise(resolve => setTimeout(resolve, 1500));
        console.log(`[SIMULATION] Verification email sent to ${appState.user.email}`);
        console.log(`[SIMULATION] OTP: ${currentOTP}`);
        alert(`A 6-digit verification code has been sent to ${appState.user.email}.\n\n(Demo OTP: ${currentOTP})`);
    }
    
    switchEmailStep('email-step-2');
}

document.getElementById('btn-send-otp')?.addEventListener('click', sendVerificationEmail);
document.getElementById('btn-resend-otp')?.addEventListener('click', sendVerificationEmail);

document.getElementById('btn-verify-otp')?.addEventListener('click', () => {
    const input = document.getElementById('email-otp');
    const enteredOTP = input.value;
    
    if (enteredOTP === currentOTP) {
        appState.emailVerified = true;
        saveState();
        switchEmailStep('email-step-success');
        const statusEl = document.getElementById('email-verify-status');
        if (statusEl) statusEl.innerText = "Your email address is verified.";
        triggerConfetti();
    } else {
        input.classList.add('shake-error');
        setTimeout(() => input.classList.remove('shake-error'), 750);
        input.value = '';
    }
});

// Sync verification UI on load
function syncVerificationUI() {
    const statusEl = document.getElementById('email-verify-status');
    if (appState.emailVerified) {
        switchEmailStep('email-step-success');
        if (statusEl) statusEl.innerText = "Your email address is verified.";
    } else {
        switchEmailStep('email-step-1');
        if (statusEl) statusEl.innerText = "Confirm your email address for account recovery.";
    }
}
// Call this after app state is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    syncVerificationUI();
    loadTimerState();
    // Update PiP visibility after restoring timer state
    setTimeout(updatePipVisibility, 200);
});

// --- Zen Mode Logic ---
const TIMER_STATE_KEY = 'procrastinote_timer_state';
let timerInterval;
let timerSeconds = 25 * 60;
let isTimerRunning = false;
let timerMode = 'study'; // 'study' or 'break'
let timerEndTime = null;
let isFirstPlayCompleted = false;

function saveTimerState() {
    const state = {
        timerSeconds,
        isTimerRunning,
        timerMode,
        timerEndTime,
        focusLastTick
    };
    localStorage.setItem(TIMER_STATE_KEY, JSON.stringify(state));
}

// --- Focus stats: study minutes from the timer ---
// While a study session runs, the time since the last check is added up and saved as whole
// minutes, for the subject picked under "Studying" (breaks don't count). It's measured with the
// clock, so it stays right when the tab is in the background or closed and opened again.
let focusLastTick = null;   // when study time was last counted (ms), or null when not studying
let focusPendingMs = 0;     // counted but not yet a whole minute

function focusSubject() {
    return appState.settings?.focusSubject || 'General';
}

function countFocusTime(now = Date.now()) {
    if (focusLastTick && timerMode === 'study') {
        const until = timerEndTime ? Math.min(now, timerEndTime) : now;
        focusPendingMs += Math.max(0, until - focusLastTick);
    }
    focusLastTick = isTimerRunning && timerMode === 'study' ? now : null;
    const minutes = Math.floor(focusPendingMs / 60000);
    if (minutes > 0) {
        focusPendingMs -= minutes * 60000;
        addFocusMinutes(minutes);
    }
}

function addFocusMinutes(minutes) {
    if (!appState.user) return;
    const day = formatDateString(new Date());
    const log = appState.focusLog && typeof appState.focusLog === 'object' ? appState.focusLog : (appState.focusLog = {});
    log[day] = log[day] || {};
    log[day][focusSubject()] = (log[day][focusSubject()] || 0) + minutes;
    // Keep about four months, so it never grows forever
    const cutoff = formatDateString(new Date(Date.now() - 120 * 86400000));
    Object.keys(log).forEach(d => { if (d < cutoff) delete log[d]; });
    rewardFocus(minutes); // saves
}

const formatMinutes = m => (m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`);

// Monday to Sunday of this week, as "YYYY-MM-DD"
function thisWeekDays() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const monday = new Date(today);
    monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
    return Array.from({ length: 7 }, (_, i) => {
        const d = new Date(monday);
        d.setDate(monday.getDate() + i);
        return formatDateString(d);
    });
}

function renderFocusStats() {
    const daysEl = document.getElementById('focus-days-chart');
    if (!daysEl) return;
    const subjectDisplay = document.getElementById('focus-subject-display');
    if (subjectDisplay) {
        subjectDisplay.innerText = focusSubject();
        document.getElementById('focus-subject').value = focusSubject();
    }

    const log = appState.focusLog || {};
    const days = thisWeekDays();
    const today = formatDateString(new Date());
    const perDay = days.map(d => Object.values(log[d] || {}).reduce((a, b) => a + b, 0));
    const perSubject = {};
    days.forEach(d => Object.entries(log[d] || {}).forEach(([s, m]) => { perSubject[s] = (perSubject[s] || 0) + m; }));
    const total = perDay.reduce((a, b) => a + b, 0);
    const summary = document.getElementById('focus-summary');
    const subjectsEl = document.getElementById('focus-subjects-chart');

    if (total === 0) {
        summary.innerText = 'Pick what you\'re studying and start the timer. Your study minutes show up here (breaks don\'t count).';
        daysEl.innerHTML = '';
        subjectsEl.innerHTML = '';
        document.querySelector('.focus-charts').hidden = true;
        return;
    }
    document.querySelector('.focus-charts').hidden = false;
    const best = perDay.indexOf(Math.max(...perDay));
    const weekday = d => parseDay(d).toLocaleDateString(undefined, { weekday: 'short' });
    summary.innerHTML = `<strong>${formatMinutes(total)}</strong> this week · today ${formatMinutes(perDay[days.indexOf(today)] || 0)} · best day ${escapeHTML(parseDay(days[best]).toLocaleDateString(undefined, { weekday: 'long' }))}`;

    // Minutes each day: one column per day, today highlighted
    const width = 420, height = 170, top = 18, bottom = 24, gap = 14;
    const colW = (width - gap * 8) / 7;
    const max = Math.max(...perDay, 30);
    let svg = `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Study minutes each day this week">`;
    svg += `<line class="marks-grid" x1="0" x2="${width}" y1="${height - bottom}" y2="${height - bottom}"/>`;
    days.forEach((d, i) => {
        const h = Math.round((perDay[i] / max) * (height - top - bottom));
        const x = gap + i * (colW + gap);
        const y = height - bottom - h;
        svg += `<g class="marks-bar-row"><title>${escapeHTML(parseDay(d).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'short' }))}: ${formatMinutes(perDay[i])}</title>`;
        svg += `<rect class="marks-hit" x="${x}" y="0" width="${colW}" height="${height}"/>`;
        if (h > 0) svg += `<rect class="focus-bar${d === today ? ' today' : ''}" x="${x}" y="${y}" width="${colW}" height="${h}" rx="4"/>`;
        if (perDay[i] > 0) svg += `<text class="marks-value" x="${x + colW / 2}" y="${y - 5}" text-anchor="middle">${perDay[i]}</text>`;
        svg += `<text class="marks-axis${d === today ? ' focus-today-label' : ''}" x="${x + colW / 2}" y="${height - 6}" text-anchor="middle">${escapeHTML(weekday(d))}</text></g>`;
    });
    daysEl.innerHTML = svg + '</svg>';

    // Minutes per subject: one bar each, most first
    const rows = Object.entries(perSubject).sort((a, b) => b[1] - a[1]);
    const sw = 420, labelW = 120, valueW = 80, rowH = 30;
    const sh = rows.length * rowH + 6;
    const smax = rows[0][1];
    let sub = `<svg viewBox="0 0 ${sw} ${sh}" role="img" aria-label="Study minutes per subject this week">`;
    rows.forEach(([s, m], i) => {
        const y = i * rowH + 4;
        const w = Math.max(4, (m / smax) * (sw - labelW - valueW));
        sub += `<g class="marks-bar-row"><title>${escapeHTML(s)}: ${formatMinutes(m)} this week</title>` +
            `<text class="marks-label" x="${labelW - 10}" y="${y + 14}" text-anchor="end">${escapeHTML(s.length > 15 ? s.slice(0, 14) + '…' : s)}</text>` +
            `<rect class="marks-bar" x="${labelW}" y="${y}" width="${w}" height="19" rx="4"/>` +
            `<text class="marks-value" x="${labelW + w + 8}" y="${y + 14}">${formatMinutes(m)}</text></g>`;
    });
    subjectsEl.innerHTML = sub + '</svg>';
}

setupCustomDropdown('focus-subject-display', 'focus-subject-options', 'focus-subject',
    ['General', ...SUBJECT_LIST.filter(s => !['Sixth Subject', 'Library'].includes(s))].map(s => ({ label: s, value: s })),
    (val) => {
        countFocusTime(); // time so far goes to the subject it was spent on
        appState.settings.focusSubject = val;
        saveState();
    });

function loadTimerState() {
    const saved = localStorage.getItem(TIMER_STATE_KEY);
    if (saved) {
        const state = JSON.parse(saved);
        timerSeconds = state.timerSeconds;
        timerMode = state.timerMode || 'study';
        
        // If it was running, check how much time is left
        if (state.isTimerRunning && state.timerEndTime) {
            const now = Date.now();
            const remaining = Math.round((state.timerEndTime - now) / 1000);
            // Study time while the page was closed still counts (up to when the session ended)
            focusLastTick = state.focusLastTick || null;
            timerEndTime = state.timerEndTime;
            isTimerRunning = true;
            countFocusTime(now);
            if (remaining > 0) {
                timerSeconds = remaining;
                timerEndTime = state.timerEndTime;
                isTimerRunning = true;
                startTimer(true); // Restart with existing endTime
            } else {
                // Timer finished while we were away
                timerSeconds = 0;
                isTimerRunning = false;
                timerEndTime = null;
                focusLastTick = null;
                // We'll let the user see it finished or auto-switch on next tick
                updateTimerDisplay();
            }
        } else {
            isTimerRunning = false;
            timerEndTime = null;
            updateTimerDisplay();
        }
    } else {
        // Default sync
        const studyMin = document.getElementById('study-min')?.value || 25;
        timerSeconds = studyMin * 60;
        updateTimerDisplay();
    }
}
const timerProgress = document.getElementById('timer-progress');
const timerTime = document.getElementById('timer-time');
const timerLabel = document.getElementById('timer-label');
const timerStartBtn = document.getElementById('timer-start');
const timerPauseBtn = document.getElementById('timer-pause');

// The browser tab, with how many chat messages are new: "(3) Procrastinote | Educational Planner"
let newMessagesInTitle = 0;
const plainTitle = () => `${newMessagesInTitle ? `(${newMessagesInTitle}) ` : ""}Procrastinote | Educational Planner`;

function updateTimerDisplay() {
    let displaySecs = timerSeconds;
    
    if (isTimerRunning && timerEndTime) {
        const now = Date.now();
        displaySecs = Math.max(0, Math.round((timerEndTime - now) / 1000));
    }

    const mins = Math.floor(displaySecs / 60);
    const secs = displaySecs % 60;
    timerTime.innerText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    
    // Update progress circle
    const studyInput = document.getElementById('study-min');
    const breakInput = document.getElementById('break-min');
    const total = ((timerMode === 'study' ? (studyInput ? studyInput.value : 25) : (breakInput ? breakInput.value : 5))) * 60;
    
    const ratio = displaySecs / total;
    const offset = 282.7 * ratio;
    timerProgress.style.strokeDashoffset = offset;

    // Paper's wall clock: wedge and hand show the minutes left (a full face is an hour);
    // the second hand follows the real clock, like a classroom clock on the wall
    const display = timerProgress.closest('.timer-display');
    if (display) {
        const leftDeg = Math.min(displaySecs, 3600) / 10;
        display.style.setProperty('--left-deg', `${leftDeg}deg`);
        display.style.setProperty('--sec-deg', `${new Date().getSeconds() * 6}deg`);
        // Blossom's flower: 0 = a closed bud at the start, 1 = fully open when the time is up
        display.style.setProperty('--done', Math.min(1, Math.max(0, 1 - ratio)).toFixed(3));
    }
    
    // Sync tab title if running
    if (isTimerRunning) {
        document.title = `(${mins}:${secs.toString().padStart(2, '0')}) Procrastinote`;
    } else {
        document.title = plainTitle();
    }
}

// Keep Paper's wall-clock second hand ticking even while the timer is stopped
setInterval(() => {
    if (document.documentElement.dataset.skin !== 'paper') return;
    document.querySelector('#zen .timer-display')?.style.setProperty('--sec-deg', `${new Date().getSeconds() * 6}deg`);
}, 1000);

function startTimer(isResume = false) {
    // If called from an event listener, isResume will be the event object.
    // We only want to resume if isResume is explicitly true.
    const resume = isResume === true;
    
    if (isTimerRunning && !resume) return;
    
    isTimerRunning = true;
    if (!resume) {
        timerEndTime = Date.now() + (timerSeconds * 1000);
    }
    if (timerMode === 'study' && !focusLastTick) focusLastTick = Date.now();

    timerStartBtn.style.display = 'none';
    timerPauseBtn.style.display = 'flex';
    
    saveTimerState();
    // Show PiP when timer starts
    setTimeout(updatePipVisibility, 50);

    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        const now = Date.now();
        const remaining = Math.round((timerEndTime - now) / 1000);
        if (timerMode === 'study') countFocusTime(now);

        if (remaining <= 0) {
            clearInterval(timerInterval);
            // A finished study session counts its last part too (a few seconds round up to a minute)
            if (timerMode === 'study' && focusPendingMs >= 30000) {
                focusPendingMs = 0;
                addFocusMinutes(1);
            }
            isTimerRunning = false;
            timerEndTime = null;
            focusLastTick = null;
            
            // Switch mode
            if (timerMode === 'study') {
                if (!isFirstPlayCompleted) {
                    isFirstPlayCompleted = true;
                    timerMode = 'study';
                    timerLabel.innerText = 'Study Session';
                    timerLabel.classList.remove('break');
                    timerSeconds = (document.getElementById('study-min')?.value || 25) * 60;
                    saveTimerState();
                    updateTimerDisplay();
                    pauseTimer(); // Pause instead of transitioning to break
                } else {
                    timerMode = 'break';
                    timerLabel.innerText = 'Break Time';
                    timerLabel.classList.add('break');
                    timerSeconds = (document.getElementById('break-min')?.value || 5) * 60;
                    triggerConfetti(); // Celebrate finishing a study session!
                    saveTimerState();
                    updateTimerDisplay();
                    startTimer(); // Auto-start the break phase
                }
            } else {
                timerMode = 'study';
                timerLabel.innerText = 'Study Session';
                timerLabel.classList.remove('break');
                timerSeconds = (document.getElementById('study-min')?.value || 25) * 60;
                saveTimerState();
                updateTimerDisplay();
                startTimer(); // Auto-start the study phase
            }
        } else {
            timerSeconds = remaining;
            updateTimerDisplay();
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timerInterval);
    if (isTimerRunning) countFocusTime(); // count up to the pause
    isTimerRunning = false;
    focusLastTick = null;
    timerEndTime = null;
    timerStartBtn.style.display = 'flex';
    timerPauseBtn.style.display = 'none';
    saveTimerState();
    updateTimerDisplay();
    // Update PiP visibility when timer pauses
    setTimeout(updatePipVisibility, 50);
}

function resetTimer() {
    pauseTimer();
    isFirstPlayCompleted = false;
    timerMode = 'study';
    timerLabel.innerText = 'Study Session';
    timerLabel.classList.remove('break');
    const studyMin = document.getElementById('study-min')?.value || 25;
    timerSeconds = studyMin * 60;
    saveTimerState();
    updateTimerDisplay();
    // Hide PiP when timer resets
    setTimeout(updatePipVisibility, 50);
}

timerStartBtn?.addEventListener('click', startTimer);
timerPauseBtn?.addEventListener('click', pauseTimer);
document.getElementById('timer-reset')?.addEventListener('click', resetTimer);

// Update time when settings change
document.getElementById('study-min')?.addEventListener('change', (e) => {
    if (!isTimerRunning && timerMode === 'study') {
        timerSeconds = e.target.value * 60;
        saveTimerState();
        updateTimerDisplay();
    }
});
document.getElementById('break-min')?.addEventListener('change', (e) => {
    if (!isTimerRunning && timerMode === 'break') {
        timerSeconds = e.target.value * 60;
        saveTimerState();
        updateTimerDisplay();
    }
});

// --- Zen Music Logic (Web Audio API) ---
// Every sound plays through its own fader (soundBus): it fades in over 3 seconds and fades out
// when you switch, instead of starting or stopping with a click. At the end, a soft filter takes
// off sharp, hissy highs and a limiter stops any sudden peak, so nothing is harsh in headphones.
let audioCtx = null;
let masterGain = null;
let soundBus = null;
let isMusicPlaying = false;
let activeNodes = [];
let beatTimeoutId = null;
let birdTimeoutId = null;
let dropTimeoutId = null;
let currentSound = 'tone852';
let soundTopFilter = null; // takes off the highest highs; how much depends on the sound (see SOUND_TOP)
let scopeAnalyser = null; // listens to the sound so the 852 Hz background waves follow it (see startToneWaves)

const musicToggleBtn = document.getElementById('music-toggle');
const musicPlayIcon = document.getElementById('music-play-icon');
const musicPauseIcon = document.getElementById('music-pause-icon');
const musicPlayerUI = document.querySelector('.music-player-ui');
const volValue = document.getElementById('vol-value');
const playerStatus = document.getElementById('player-status');

function getAudioCtx() {
    if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        masterGain = audioCtx.createGain();
        masterGain.gain.value = (document.getElementById('music-volume')?.value || 50) / 100;
        const soften = soundTopFilter = audioCtx.createBiquadFilter();
        soften.type = 'lowpass';
        soften.frequency.value = SOUND_TOP.default;
        soften.Q.value = 0.5;
        const limiter = audioCtx.createDynamicsCompressor();
        limiter.threshold.value = -18;
        limiter.knee.value = 12;
        limiter.ratio.value = 4;
        limiter.attack.value = 0.02;
        limiter.release.value = 0.3;
        masterGain.connect(soften);
        soften.connect(limiter);
        limiter.connect(audioCtx.destination);
        // A listening tap for the 852 Hz background waves (it only reads the sound, it plays nothing)
        scopeAnalyser = audioCtx.createAnalyser();
        scopeAnalyser.fftSize = 2048;
        masterGain.connect(scopeAnalyser);
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
}

// Where each sound's highs are rounded off (Hz). Rain and sea need their highs to sound like water
// instead of static; the tone and the forest birds stay softer.
const SOUND_TOP = { default: 5500, rain: 16000, ocean: 3200 };

// Noise and drops take a moment to work out, so each is made once and reused
const soundBuffers = new Map();
function cachedSound(ctx, name, make) {
    const key = `${name}@${ctx.sampleRate}`;
    if (!soundBuffers.has(key)) soundBuffers.set(key, make());
    return soundBuffers.get(key);
}

// Looping noise. A little extra is made and blended into the start, so the loop has no jump in it
// (a jump is a faint thump each time round), and it's long enough that you don't hear it repeat.
function createNoiseBuffer(ctx, type, seconds = 11) {
    return cachedSound(ctx, `${type}${seconds}`, () => {
        const size = Math.round(ctx.sampleRate * seconds);
        const blend = Math.round(ctx.sampleRate * 0.5);
        const buf = ctx.createBuffer(2, size, ctx.sampleRate);
        const raw = new Float32Array(size + blend);
        for (let ch = 0; ch < 2; ch++) {
            if (type === 'white') {
                for (let i = 0; i < raw.length; i++) raw[i] = Math.random() * 2 - 1;
            } else if (type === 'brown') {
                let last = 0;
                for (let i = 0; i < raw.length; i++) {
                    last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
                    raw[i] = last * 3.5;
                }
            } else { // pink
                let b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,b6=0;
                for (let i = 0; i < raw.length; i++) {
                    const w = Math.random() * 2 - 1;
                    b0=0.99886*b0+w*0.0555179; b1=0.99332*b1+w*0.0750759;
                    b2=0.96900*b2+w*0.1538520; b3=0.86650*b3+w*0.3104856;
                    b4=0.55000*b4+w*0.5329522; b5=-0.7616*b5-w*0.0168980;
                    raw[i]=(b0+b1+b2+b3+b4+b5+b6+w*0.5362)*0.11; b6=w*0.115926;
                }
            }
            const d = buf.getChannelData(ch);
            d.set(raw.subarray(0, size));
            for (let i = 0; i < blend; i++) {
                const x = (i / blend) * Math.PI / 2;
                d[i] = raw[i] * Math.sin(x) + raw[size + i] * Math.cos(x);
            }
        }
        return buf;
    });
}

// Thousands of tiny separate splashes, each with its own pitch, size and place from left to right.
// Mostly faint ones and a few clear ones, which is what makes it rain (or sea foam) and not hiss.
// low/high: pitches in Hz. ring: how long a splash lasts, in ms. attack: how gently it starts, in ms.
// contrast: higher means fewer, sharper drops standing out. Always the same overall loudness.
function createDropsBuffer(ctx, name, { seconds, perSecond, low, high, ring, attack = 0.4, contrast = 7 }) {
    return cachedSound(ctx, name, () => {
        const rate = ctx.sampleRate;
        const size = Math.round(rate * seconds);
        const buf = ctx.createBuffer(2, size, rate);
        const left = buf.getChannelData(0);
        const right = buf.getChannelData(1);
        const noise = Float32Array.from({ length: 4096 }, () => Math.random() * 2 - 1);
        for (let n = Math.round(seconds * perSecond); n > 0; n--) {
            const at = Math.floor(Math.random() * size);
            const level = 0.06 + Math.pow(Math.random(), contrast);
            const fall = rate * (ring / 1000) * (0.5 + Math.random());
            const step = 2 * Math.PI * low * Math.pow(high / low, Math.random()) / rate;
            const place = Math.random() * Math.PI / 2;
            const toLeft = Math.cos(place) * level;
            const toRight = Math.sin(place) * level;
            const length = Math.round(fall * 5);
            const start = rate * attack / 1000; // a short start, so a drop doesn't click
            // The ringing pitch and the fade are worked out from the step before, which is several
            // times faster than sin() and exp() for each of the million steps (it matters on phones)
            const turn = 2 * Math.cos(step);
            const fade = Math.exp(-1 / fall);
            let ringNow = 0, ringBefore = -Math.sin(step), strength = 1;
            let grain = Math.floor(Math.random() * 4096);
            for (let i = 0; i < length; i++) {
                const v = (i < start ? i / start : 1) * strength * (ringNow * 0.55 + noise[grain++ & 4095] * 0.45);
                const ringNext = turn * ringNow - ringBefore;
                ringBefore = ringNow; ringNow = ringNext;
                strength *= fade;
                const spot = at + i < size ? at + i : at + i - size; // drops at the end carry on at the start: no gap in the loop
                left[spot] += v * toLeft;
                right[spot] += v * toRight;
            }
        }
        let sum = 0;
        for (let i = 0; i < size; i++) sum += left[i] * left[i] + right[i] * right[i];
        const scale = 0.1 / Math.sqrt(sum / (size * 2));
        for (let i = 0; i < size; i++) { left[i] *= scale; right[i] *= scale; }
        return buf;
    });
}
// A looping noise through a filter, into the current sound's fader. Returns its filter and
// volume so they can be slowly moved (gusts of wind, waves).
function makeNoise(ctx, type, filterType, freq, q, gain) {
    return loopSound(ctx, createNoiseBuffer(ctx, type), filterType, freq, q, gain);
}

function loopSound(ctx, buffer, filterType, freq, q, gain) {
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    const flt = ctx.createBiquadFilter();
    flt.type = filterType;
    flt.frequency.value = freq;
    if (q) flt.Q.value = q;
    const g = ctx.createGain();
    g.gain.value = gain;
    src.connect(flt); flt.connect(g); g.connect(soundBus);
    src.start(0, Math.random() * buffer.duration); // layers of the same noise don't line up
    activeNodes.push(src);
    return { src, filter: flt, gain: g };
}

// Move a setting slowly up and down around where it is (rate in cycles a second)
function slowSwell(ctx, param, rate, depth) {
    const lfo = ctx.createOscillator();
    lfo.frequency.value = rate;
    const amount = ctx.createGain();
    amount.gain.value = depth;
    lfo.connect(amount); amount.connect(param);
    lfo.start();
    activeNodes.push(lfo);
    return lfo;
}

function newSoundBus(ctx) {
    const bus = ctx.createGain();
    bus.gain.setValueAtTime(0, ctx.currentTime);
    bus.gain.linearRampToValueAtTime(1, ctx.currentTime + 3);
    bus.connect(masterGain);
    return bus;
}

// Fade the playing sound out over half a second, then stop it
function stopAllNodes() {
    clearTimeout(beatTimeoutId);
    clearTimeout(birdTimeoutId);
    clearTimeout(dropTimeoutId);
    beatTimeoutId = null; birdTimeoutId = null; dropTimeoutId = null;
    const nodes = activeNodes;
    const bus = soundBus;
    activeNodes = [];
    soundBus = null;
    if (bus && audioCtx) {
        const now = audioCtx.currentTime;
        bus.gain.cancelScheduledValues(now);
        bus.gain.setValueAtTime(bus.gain.value, now);
        bus.gain.linearRampToValueAtTime(0, now + 0.5);
    }
    setTimeout(() => {
        nodes.forEach(n => { try { n.stop(); } catch(e){} try { n.disconnect(); } catch(e){} });
        try { bus?.disconnect(); } catch(e){}
    }, bus ? 600 : 0);
}

// 852 Hz tone. A single pure tone is piercing, so: two quiet voices a quarter of a hertz apart
// drift in and out of step (a soft pulse every 4 seconds), a quieter note an octave below adds
// warmth, and the whole tone slowly breathes in volume.
function startTone852(ctx) {
    const tone = ctx.createGain();
    tone.gain.value = 1;
    tone.connect(soundBus);
    [[852, 0.022], [852.25, 0.022], [426, 0.012]].forEach(([freq, level]) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.value = freq;
        const g = ctx.createGain();
        g.gain.value = level;
        osc.connect(g); g.connect(tone);
        osc.start();
        activeNodes.push(osc);
    });
    slowSwell(ctx, tone.gain, 0.08, 0.25); // breathes in and out every 12 seconds
}

// The 852 Hz warning only shows while that tone is selected
function updateToneWarning() {
    const isTone = currentSound === 'tone852';
    const warning = document.getElementById('tone-warning');
    if (warning) warning.hidden = !isTone;
    const hint = document.querySelector('.headphones-hint');
    if (hint) {
        hint.classList.toggle('no-headphones', isTone);
        const label = hint.querySelector('span');
        if (label) label.innerText = isTone ? 'Headphones not recommended' : 'Best with headphones';
    }
}

// Rain Sounds: a real recording of light rain in a forest, with very quiet, slow music underneath
function startRain(ctx) {
    startRealRain(ctx);
    startMusicBed(ctx);
}

// sounds/rain.mp3 is "Light Rain Distant Thunder July 5th 2016" by kvgarlic (freesound.org/s/349454,
// via Wikimedia Commons), CC0: free to use. It's only downloaded (3 MB) the first time rain is played.
const RAIN_RATE = 44100;   // samples a second: full quality, so the drops stay clear
let rainRecording = null;  // promise of the cleaned-up recording

function loadRainRecording() {
    if (!rainRecording) {
        rainRecording = fetch('sounds/rain.mp3')
            .then(res => { if (!res.ok) throw new Error(`rain.mp3: ${res.status}`); return res.arrayBuffer(); })
            .then(data => new OfflineAudioContext(2, 1, RAIN_RATE).decodeAudioData(data))
            .then(calmRain);
        rainRecording.catch(() => { rainRecording = null; }); // try again next time
    }
    return rainRecording;
}

// Makes the recording calm and loopable: takes off wind rumble and a little hiss, evens out the thumps of
// drops hitting the microphone, and blends the end into the start
async function calmRain(recording) {
    const from = 8, seconds = 96, blend = 4; // the first seconds are busier than the rest
    const total = Math.min(recording.length - from * RAIN_RATE, (seconds + blend) * RAIN_RATE);
    const ctx = new OfflineAudioContext(2, total, RAIN_RATE);
    const src = ctx.createBufferSource();
    src.buffer = recording;
    const filter = (type, freq, gain = 0) => {
        const f = ctx.createBiquadFilter();
        f.type = type; f.frequency.value = freq; f.gain.value = gain; f.Q.value = 0.5;
        return f;
    };
    [filter('highpass', 120), filter('highshelf', 5000, -4)]
        .reduce((last, f) => last.connect(f), src).connect(ctx.destination);
    src.start(0, from);
    const clean = await ctx.startRendering();
    const channels = [clean.getChannelData(0), clean.getChannelData(1)];

    // Loudest point in each 5 ms. Only real thumps, far above the usual, get turned down: ordinary
    // drops are left alone, because squashing them makes the rain sound dull
    const block = Math.round(RAIN_RATE / 200);
    const peaks = new Float32Array(Math.floor(total / block));
    channels.forEach(d => {
        for (let i = 0; i < peaks.length * block; i++) {
            const b = Math.floor(i / block);
            const v = Math.abs(d[i]);
            if (v > peaks[b]) peaks[b] = v;
        }
    });
    const usual = Float32Array.from(peaks).sort()[Math.floor(peaks.length / 2)];
    const turn = peaks.map(p => Math.min(1, usual * 4 / (p || 1)));
    const smooth = turn.map((_, b) => Math.min(...turn.subarray(Math.max(0, b - 2), b + 3)));

    const size = total - blend * RAIN_RATE;
    const out = new AudioBuffer({ numberOfChannels: 2, length: size, sampleRate: RAIN_RATE });
    let sum = 0;
    const loops = channels.map(d => {
        for (let i = 0; i < d.length; i++) {
            const b = Math.min(smooth.length - 1, Math.floor(i / block));
            const next = smooth[Math.min(smooth.length - 1, b + 1)];
            d[i] *= smooth[b] + (next - smooth[b]) * Math.min(1, (i - b * block) / block);
        }
        const loop = d.slice(0, size);
        for (let i = 0; i < blend * RAIN_RATE; i++) {
            const x = (i / (blend * RAIN_RATE)) * Math.PI / 2;
            loop[i] = d[i] * Math.sin(x) + d[size + i] * Math.cos(x);
        }
        for (let i = 0; i < size; i++) sum += loop[i] * loop[i];
        return loop;
    });
    const scale = 0.045 / Math.sqrt(sum / (size * 2)); // a set, quiet level
    loops.forEach((loop, ch) => out.copyToChannel(loop.map(v => v * scale), ch));
    return out;
}

function startRealRain(ctx) {
    const bus = soundBus;
    loadRainRecording().then(rain => {
        if (soundBus !== bus) return; // switched to another sound while it loaded
        const src = ctx.createBufferSource();
        src.buffer = rain;
        src.loop = true;
        const fade = ctx.createGain(); // its own fade in, in case it took a while to download
        fade.gain.setValueAtTime(0, ctx.currentTime);
        fade.gain.linearRampToValueAtTime(1, ctx.currentTime + 2.5);
        src.connect(fade); fade.connect(bus);
        src.start(0, Math.random() * rain.duration);
        activeNodes.push(src, fade);
    }).catch(() => {
        if (soundBus === bus) startSoftRain(ctx); // no connection: the generated rain still works
    });
}

// Backup rain for when the recording can't be downloaded, made on the spot.
// Steady rain in three layers: clear drops nearby, a softer wash of rain further off, and a little
// low rumble. It gets gently heavier and lighter, and now and then a drop plinks into a puddle.
function startSoftRain(ctx) {
    const near = loopSound(ctx, createDropsBuffer(ctx, 'rain', { seconds: 17, perSecond: 1100, low: 450, high: 2600, ring: 3, attack: 1.5, contrast: 4 }),
        'highpass', 250, 0.5, 0.17);
    const far = makeNoise(ctx, 'pink', 'lowpass', 1500, 0.4, 0.3);
    makeNoise(ctx, 'brown', 'lowpass', 160, null, 0.08);
    slowSwell(ctx, near.gain.gain, 0.043, 0.03);
    slowSwell(ctx, far.gain.gain, 0.027, 0.04);
    const bus = soundBus;
    function drop() {
        if (soundBus !== bus) return; // switched to another sound
        // While paused, don't pile up drops to play all at once
        if (ctx.state === 'running') puddleDrop(ctx, bus, ctx.currentTime + 0.01);
        dropTimeoutId = setTimeout(drop, 350 + Math.random() * 1500);
    }
    drop();
}

// One drop falling into a puddle: the little air bubble it makes rings with a quick rise in pitch
function puddleDrop(ctx, bus, t) {
    const pitch = 420 + Math.random() * 480;
    const lasts = 0.05 + Math.random() * 0.05;
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(pitch, t);
    o.frequency.exponentialRampToValueAtTime(pitch * (1.3 + Math.random() * 0.4), t + lasts);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.006 + Math.random() * 0.01, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + lasts);
    const pan = ctx.createStereoPanner();
    pan.pan.value = Math.random() * 1.6 - 0.8;
    o.connect(g); g.connect(pan); pan.connect(bus);
    o.start(t); o.stop(t + lasts + 0.02);
}
// Soft music under the rain: a slow loop of four warm chords (Am, F, C, G), about 9 seconds each,
// fading into the next, with a bass note and a few slow, soft bell notes on top. It sits above
// the rain's low rumble: a first try was all below 70 Hz, which laptop speakers and earbuds
// can't play and the rumble covered, so it couldn't be heard. Measured now: each note stands
// 6-11 dB above the rain at its own pitch.
const MUSIC_CHORDS = [
    { bass: 110.0, notes: [220.0, 329.63, 523.25], bells: [659.25, 880.0, 523.25, 783.99] },  // A minor
    { bass: 87.31, notes: [174.61, 261.63, 440.0], bells: [698.46, 523.25, 880.0, 659.25] },  // F major
    { bass: 130.81, notes: [261.63, 392.0, 659.25], bells: [783.99, 659.25, 1046.5, 523.25] }, // C major
    { bass: 98.0, notes: [196.0, 293.66, 493.88], bells: [587.33, 783.99, 493.88, 659.25] }    // G major
];

function startMusicBed(ctx) {
    const bus = soundBus;
    const music = ctx.createGain();
    music.gain.value = 0.35; // far in the background: the rain comes first
    const warm = ctx.createBiquadFilter(); // rounds off the top, so it stays soft
    warm.type = 'lowpass';
    warm.frequency.value = 2200;
    warm.Q.value = 0.3;
    music.connect(warm);
    warm.connect(bus);
    activeNodes.push(music, warm);
    const length = 9;   // seconds per chord
    const fade = 3.5;   // each chord fades in and out over this, overlapping the next
    let step = 0;
    // A soft bell: a gentle start and a long fade, like a soft piano or music box far away
    const bell = (freq, t, level) => {
        [[1, level], [2, level * 0.25], [3, level * 0.08]].forEach(([harmonic, l]) => {
            const o = ctx.createOscillator();
            o.type = 'sine';
            o.frequency.value = freq * harmonic;
            const g = ctx.createGain();
            g.gain.setValueAtTime(0.0001, t);
            g.gain.exponentialRampToValueAtTime(l, t + 0.03);
            g.gain.exponentialRampToValueAtTime(0.0001, t + 3.2 / harmonic);
            const pan = ctx.createStereoPanner();
            pan.pan.value = Math.random() * 0.8 - 0.4;
            o.connect(g); g.connect(pan); pan.connect(music);
            o.start(t); o.stop(t + 3.3);
        });
    };
    function chord() {
        if (soundBus !== bus) return; // switched to another sound
        if (ctx.state === 'running') {
            const { bass, notes, bells } = MUSIC_CHORDS[step % MUSIC_CHORDS.length];
            const t = ctx.currentTime + 0.05;
            const end = t + length + fade;
            const voice = (freq, type, level, detune = 0) => {
                const o = ctx.createOscillator();
                o.type = type;
                o.frequency.value = freq;
                o.detune.value = detune;
                const g = ctx.createGain();
                g.gain.setValueAtTime(0.0001, t);
                g.gain.exponentialRampToValueAtTime(level, t + fade);
                g.gain.setValueAtTime(level, end - fade);
                g.gain.exponentialRampToValueAtTime(0.0001, end);
                o.connect(g); g.connect(music);
                o.start(t); o.stop(end + 0.1);
            };
            voice(bass, 'triangle', 0.035);               // the bass note (triangle, so small speakers play it)
            notes.forEach((f, i) => {
                const level = 0.02 - i * 0.004;           // higher notes quieter
                voice(f, 'triangle', level, -4);          // two voices a few cents apart: warm, slowly shimmering
                voice(f, 'triangle', level, 4);
            });
            // 2 or 3 bell notes during the chord, at unhurried, slightly random moments
            const count = 2 + Math.floor(Math.random() * 2);
            for (let i = 0; i < count; i++) {
                bell(bells[(step + i) % bells.length], t + 1.5 + i * 2.6 + Math.random() * 0.8, 0.045 + Math.random() * 0.015);
            }
            step++;
        }
        beatTimeoutId = setTimeout(chord, length * 1000);
    }
    chord();
}

// A quiet forest: wind that gusts through the trees, leaves that rustle, and the odd distant bird
// (left or right, with a soft echo) every 4 to 12 seconds
function startForest(ctx) {
    const wind = makeNoise(ctx, 'pink', 'lowpass', 700, 0.5, 0.16);
    slowSwell(ctx, wind.filter.frequency, 0.04, 250);
    slowSwell(ctx, wind.gain.gain, 0.06, 0.05);
    const leaves = makeNoise(ctx, 'pink', 'bandpass', 2200, 0.6, 0.025);
    slowSwell(ctx, leaves.gain.gain, 0.09, 0.02);
    const bus = soundBus;
    const echo = ctx.createDelay(1);
    echo.delayTime.value = 0.23;
    const echoTone = ctx.createBiquadFilter();
    echoTone.type = 'lowpass';
    echoTone.frequency.value = 2500;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.3;
    const echoLevel = ctx.createGain();
    echoLevel.gain.value = 0.5;
    echo.connect(echoTone); echoTone.connect(feedback); feedback.connect(echo);
    echoTone.connect(echoLevel); echoLevel.connect(bus);
    activeNodes.push(echo, echoTone, feedback, echoLevel);
    function bird() {
        if (soundBus !== bus) return;
        if (ctx.state === 'running') {
            const pan = ctx.createStereoPanner();
            pan.pan.value = Math.random() * 1.4 - 0.7;
            const near = ctx.createGain();
            near.gain.value = 0.55 + Math.random() * 0.45; // some birds are further away
            pan.connect(near); near.connect(bus); near.connect(echo);
            const base = 1300 + Math.random() * 900;
            const notes = 2 + Math.floor(Math.random() * 3);
            for (let i = 0; i < notes; i++) {
                const t = ctx.currentTime + 0.05 + i * 0.16;
                const o = ctx.createOscillator();
                const g = ctx.createGain();
                o.type = 'sine';
                o.frequency.setValueAtTime(base * (1 + Math.random() * 0.08), t);
                o.frequency.exponentialRampToValueAtTime(base * 1.15, t + 0.09);
                g.gain.setValueAtTime(0.0001, t);
                g.gain.exponentialRampToValueAtTime(0.022, t + 0.02);
                g.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
                o.connect(g); g.connect(pan);
                o.start(t); o.stop(t + 0.15);
            }
        }
        birdTimeoutId = setTimeout(bird, 4000 + Math.random() * 8000);
    }
    birdTimeoutId = setTimeout(bird, 1500);
}

// The sea: a quiet, steady surf far off and a deep rumble, with separate waves rolling in on top.
// No two waves are the same size, length or place, and the next starts as the last one's foam fades.
function startOcean(ctx) {
    makeNoise(ctx, 'brown', 'lowpass', 170, null, 0.06);
    const surf = makeNoise(ctx, 'pink', 'lowpass', 1100, 0.4, 0.13);
    slowSwell(ctx, surf.gain.gain, 0.05, 0.03);
    const bus = soundBus;
    function wave() {
        if (soundBus !== bus) return; // switched to another sound
        let next = 1;
        if (ctx.state === 'running') next = oceanWave(ctx, bus, ctx.currentTime + 0.05);
        dropTimeoutId = setTimeout(wave, next * 1000);
    }
    wave();
}

// One wave starting at time t: it swells up, breaks with a deep rush, then its foam washes away
// up the beach. Returns how many seconds later the next wave should start.
function oceanWave(ctx, bus, t) {
    const size = 0.65 + Math.random() * 0.35;
    const rise = 3.4 + Math.random() * 1.4;
    const crest = t + rise;
    const end = crest + 6.5 + Math.random() * 1.5;
    const side = Math.random() * 0.9 - 0.45;
    const layer = (buffer, filterType, from, to) => {
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        src.loop = true;
        const tone = ctx.createBiquadFilter();
        tone.type = filterType;
        tone.Q.value = 0.4;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, from);
        const pan = ctx.createStereoPanner(); // the wave travels a little along the beach
        pan.pan.setValueAtTime(side, from);
        pan.pan.linearRampToValueAtTime(-side * 0.6, to);
        src.connect(tone); tone.connect(g); g.connect(pan); pan.connect(bus);
        src.start(from, Math.random() * buffer.duration);
        src.stop(to + 0.05);
        return { tone: tone.frequency, level: g.gain };
    };
    const pink = createNoiseBuffer(ctx, 'pink');

    // The body of the wave: low and far, then opening up as it reaches you
    const swell = layer(pink, 'lowpass', t, end);
    swell.tone.setValueAtTime(260, t);
    swell.tone.exponentialRampToValueAtTime(750, crest);
    swell.tone.exponentialRampToValueAtTime(320, end);
    swell.level.exponentialRampToValueAtTime(0.09 * size, t + rise * 0.5);
    swell.level.exponentialRampToValueAtTime(0.6 * size, crest);
    swell.level.exponentialRampToValueAtTime(0.0001, end);

    // The break: a deep, full rush. Its tone hardly moves, because opening it up a lot sounds like
    // the pitch climbing
    const crash = layer(pink, 'lowpass', crest - 1.1, crest + 4);
    crash.tone.setValueAtTime(900, crest - 1.1);
    crash.tone.exponentialRampToValueAtTime(1300, crest + 0.15);
    crash.tone.exponentialRampToValueAtTime(600, crest + 4);
    crash.level.exponentialRampToValueAtTime(0.48 * size, crest + 0.15);
    crash.level.exponentialRampToValueAtTime(0.0001, crest + 4);

    // The foam: thousands of tiny bubbles popping as the water slides back
    const fizz = createDropsBuffer(ctx, 'foam', { seconds: 13, perSecond: 2600, low: 700, high: 2600, ring: 1.6, attack: 1, contrast: 4 });
    const foam = layer(fizz, 'lowpass', crest - 0.3, end);
    foam.tone.setValueAtTime(2400, crest - 0.3);
    foam.tone.linearRampToValueAtTime(1000, end);
    foam.level.exponentialRampToValueAtTime(0.13 * size, crest + 0.9);
    foam.level.exponentialRampToValueAtTime(0.045 * size, crest + 3.5);
    foam.level.exponentialRampToValueAtTime(0.0001, end);

    return rise + 4 + Math.random() * 3;
}
// --- Dynamic Zen Background Animations ---
let bgAnimationInterval = null;

function clearBackgroundAnimations() {
    clearInterval(bgAnimationInterval);
    cancelAnimationFrame(toneWavesFrame);
    toneWavesFrame = null;
    const fluidBg = document.querySelector('.fluid-bg');
    if (fluidBg) {
        fluidBg.classList.remove('ocean-mode');
    }
    document.querySelectorAll('.bird-particle, .rain-particle, .tone-waves-bg').forEach(el => el.remove());
}

// 852 Hz: sound waves rippling across the page background, in the theme's two wave colours
// (--tone-wave-1 and --tone-wave-2 on .tone-waves-bg). They grow in with the real sound (read
// from the same listening tap as the player's wave) and settle flat when it stops. About 30 frames
// a second is plenty for slow waves, and phones get about 15.
let toneWavesFrame = null;

function startToneWaves() {
    const canvas = document.createElement('canvas');
    canvas.className = 'tone-waves-bg';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);
    const g = canvas.getContext('2d');
    const start = performance.now();
    let last = 0;
    let level = 0;
    const lines = [
        { y: 0.3, amp: 0.05, waves: 1.2, speed: 0.05, width: 2, alpha: 0.45, color: 2 },
        { y: 0.48, amp: 0.1, waves: 1.8, speed: 0.09, width: 3, alpha: 0.9, color: 1 },
        { y: 0.52, amp: 0.07, waves: 2.6, speed: -0.07, width: 2, alpha: 0.55, color: 2 },
        { y: 0.72, amp: 0.045, waves: 3.4, speed: 0.12, width: 1.5, alpha: 0.4, color: 1 }
    ];
    const draw = now => {
        toneWavesFrame = requestAnimationFrame(draw);
        if (now - last < (lightMotion.matches ? 66 : 33)) return;
        last = now;
        const dpr = Math.min(window.devicePixelRatio || 1, lightMotion.matches ? 1.5 : 2);
        const w = Math.round(innerWidth * dpr);
        const h = Math.round(innerHeight * dpr);
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }

        // How loud the sound is right now: the waves rise as the tone fades in, and settle when it stops
        let peak = 0;
        if (scopeAnalyser) {
            const samples = new Float32Array(scopeAnalyser.fftSize);
            scopeAnalyser.getFloatTimeDomainData(samples);
            for (let i = 0; i < samples.length; i += 4) peak = Math.max(peak, Math.abs(samples[i]));
        }
        level += ((peak > 0.002 ? 1 : 0) - level) * 0.06;

        const style = getComputedStyle(canvas);
        const colors = { 1: style.getPropertyValue('--tone-wave-1').trim(), 2: style.getPropertyValue('--tone-wave-2').trim() };
        const t = reducedMotion.matches ? 0 : (now - start) / 1000;
        g.clearRect(0, 0, w, h);
        g.lineCap = 'round';
        lines.forEach(line => {
            g.globalAlpha = line.alpha;
            g.strokeStyle = colors[line.color];
            g.lineWidth = line.width * dpr;
            g.beginPath();
            for (let x = 0; x <= w; x += 4 * dpr) {
                const across = x / w;
                const taper = Math.pow(Math.sin(Math.PI * across), 0.8); // calm at the edges, biggest in the middle
                const wave = Math.sin((across * line.waves + t * line.speed) * Math.PI * 2);
                const y = h * line.y + wave * h * line.amp * level * taper;
                x ? g.lineTo(x, y) : g.moveTo(x, y);
            }
            g.stroke();
        });
        g.globalAlpha = 1;
    };
    toneWavesFrame = requestAnimationFrame(draw);
}

function spawnBird() {
    const isLeft = Math.random() > 0.5;
    const bird = document.createElement('div');
    bird.classList.add('bird-particle');
    
    bird.innerHTML = `<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path class="bird-wing" d="M4 14c3-3 6-3 8 0 2-3 5-3 8 0"/></svg>`;
    
    if (isLeft) {
        bird.style.color = '#10b981';
        bird.style.animation = `flyRight ${10 + Math.random() * 5}s linear forwards`;
        bird.style.top = `${5 + Math.random() * 85}vh`;
    } else {
        bird.style.color = '#3b82f6';
        bird.style.animation = `flyLeft ${10 + Math.random() * 5}s linear forwards`;
        bird.style.top = `${5 + Math.random() * 85}vh`;
    }

    document.body.appendChild(bird);

    setTimeout(() => {
        if (bird.parentNode) bird.remove();
    }, 15000);
}

function spawnRain() {
    const isLeft = Math.random() > 0.5;
    const drop = document.createElement('div');
    drop.classList.add('rain-particle');
    
    if (isLeft) {
        drop.style.backgroundColor = '#10b981';
        drop.style.left = `${Math.random() * 50}vw`; 
    } else {
        drop.style.backgroundColor = '#3b82f6';
        drop.style.left = `${50 + Math.random() * 50}vw`; 
    }
    
    drop.style.animation = `rainDrop ${1 + Math.random()}s linear forwards`;

    document.body.appendChild(drop);

    setTimeout(() => {
        if (drop.parentNode) drop.remove();
    }, 2000);
}

function updateBackgroundAnimation() {
    clearBackgroundAnimations();
    if (!isMusicPlaying) return;

    const fluidBg = document.querySelector('.fluid-bg');
    const few = lightMotion.matches;

    if (currentSound === 'forest') {
        bgAnimationInterval = setInterval(() => {
            if (document.querySelectorAll('.bird-particle').length < (few ? 4 : 15)) {
                spawnBird();
            }
        }, 1500);
    } else if (currentSound === 'rain') {
        bgAnimationInterval = setInterval(() => {
            if (document.querySelectorAll('.rain-particle').length < (few ? 8 : 30)) {
                spawnRain();
                if (!few) spawnRain();
            }
        }, 200);
    } else if (currentSound === 'ocean') {
        if (fluidBg) {
            fluidBg.classList.add('ocean-mode');
        }
    } else if (currentSound === 'tone852') {
        startToneWaves();
    }
}

function startSound(soundKey) {
    const ctx = getAudioCtx();
    stopAllNodes();
    soundBus = newSoundBus(ctx);
    soundTopFilter.frequency.setTargetAtTime(SOUND_TOP[soundKey] || SOUND_TOP.default, ctx.currentTime, 0.2);
    // Keep the buttons, track name and warning in step (sounds can also start from the AI assistant)
    currentSound = soundKey;
    const btn = document.querySelector(`.noise-btn[data-sound="${soundKey}"]`);
    if (btn) {
        document.querySelectorAll('.noise-btn').forEach(b => b.classList.toggle('active', b === btn));
        document.getElementById('track-name').innerText = btn.getAttribute('data-name');
    }
    updateToneWarning();
    switch(soundKey) {
        case 'tone852': startTone852(ctx); break;
        case 'rain':   startRain(ctx);   break;
        case 'forest': startForest(ctx); break;
        case 'ocean':  startOcean(ctx);  break;
    }
    updateBackgroundAnimation();
}

function setPlayingUI(playing) {
    isMusicPlaying = playing;
    musicPlayIcon.style.display  = playing ? 'none'  : 'block';
    musicPauseIcon.style.display = playing ? 'block' : 'none';
    musicPlayerUI?.classList.toggle('playing', playing);
    if (playerStatus) playerStatus.innerText = playing ? 'Now Playing' : 'Paused';
    updateBackgroundAnimation();
    // Sync PiP music display
    if (typeof updatePipMusicDisplay === 'function') updatePipMusicDisplay();
}

function toggleMusic() {
    const ctx = getAudioCtx();
    if (isMusicPlaying) {
        ctx.suspend();
        setPlayingUI(false);
    } else {
        if (activeNodes.length === 0) {
            startSound(currentSound);
        } else {
            ctx.resume();
        }
        setPlayingUI(true);
    }
}

musicToggleBtn?.addEventListener('click', toggleMusic);

document.getElementById('music-volume')?.addEventListener('input', (e) => {
    const val = e.target.value;
    if (masterGain) masterGain.gain.value = val / 100;
});

document.querySelectorAll('.noise-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const sound = btn.getAttribute('data-sound');
        const name  = btn.getAttribute('data-name');
        if (!sound) return;
        document.querySelectorAll('.noise-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById('track-name').innerText = name;
        currentSound = sound;
        updateToneWarning();
        if (isMusicPlaying) startSound(sound);
    });
});
updateToneWarning();

// --- Real-time Clock Logic ---
function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'
    
    const timeString = `${hours}:${minutes}:${seconds}`;
    
    const timeEl = document.getElementById('clock-time');
    const ampmEl = document.getElementById('clock-ampm');
    
    if (timeEl) timeEl.innerText = timeString;
    if (ampmEl) ampmEl.innerText = ampm;
}

setInterval(updateClock, 1000);
updateClock(); // Initial call

// --- AI Assistant Logic ---
// Groq retires models from time to time (llama-3.1-8b-instant was shut down on 16 Aug 2026).
// The first model is used normally; if Groq says it's gone, the app asks Groq which models
// this key can use and switches to the first one from this list (or any other chat model).
// Each model has its own free limits (about 1,000 questions and 200,000 tokens a day), so when
// one is used up (Groq answers 429), the next model in the list answers instead.
const AI_CONFIG = {
    models: ["openai/gpt-oss-20b", "openai/gpt-oss-120b", "qwen/qwen3.8-27b"],
    baseUrl: "https://api.groq.com/openai/v1/chat/completions",
    modelsUrl: "https://api.groq.com/openai/v1/models"
};
let activeGroqModel = AI_CONFIG.models[0];
const groqBusyUntil = {}; // model -> time (ms) until which Groq said its limit is used up

// report: { question } for answers from the AI, which get a Report button
function addMessage(text, isBot = true, report = null) {
    const chatMessages = document.getElementById('ai-chat-messages');
    if (!chatMessages) return;

    const msg = document.createElement('div');
    msg.className = `ai-message ${isBot ? 'bot-message' : 'user-message'}`;
    msg.innerText = text;
    if (isBot && report) msg.appendChild(aiReportButton('assistant', report.question, text));
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// --- Groq key protection ---
// The key is encrypted (AES-GCM) with a browser-generated key that can never be exported,
// kept in this browser's IndexedDB. Saved data only holds the encrypted form, the page
// never displays the key again, and the readable key is only ever sent to api.groq.com.
// It has its own place in storage, apart from the planner: every open tab saves its whole copy of
// the planner, so a key kept in there was wiped by any tab opened before the key was added.
const SECRET_DB_NAME = 'procrastinote-secrets';
const GROQ_KEYS_KEY = 'procrastinote_groq_keys'; // { email: { box (encrypted), hint (last 4 characters), at, came } }
let groqKeyCache = null; // { email, lock, key }: decrypted key for the logged-in user, in memory only

function groqRecords() {
    try { return JSON.parse(localStorage.getItem(GROQ_KEYS_KEY)) || {}; } catch (e) { return {}; }
}

function savedGroqRecord() {
    return (appState.user?.email && groqRecords()[appState.user.email.toLowerCase()]) || null;
}

// record: null when the person removed their key, left out to forget the account
function storeGroqRecord(email, record) {
    const all = groqRecords();
    if (record === undefined) delete all[email];
    else all[email] = record;
    localStorage.setItem(GROQ_KEYS_KEY, JSON.stringify(all));
}

// A key added or removed in another tab counts here straight away
window.addEventListener('storage', e => { if (e.key === GROQ_KEYS_KEY) renderGroqKeyStatus(); });

function openSecretDb() {
    return new Promise((resolve, reject) => {
        const req = indexedDB.open(SECRET_DB_NAME, 1);
        req.onupgradeneeded = () => req.result.createObjectStore('keys');
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
}

async function getDeviceKey() {
    const db = await openSecretDb();
    const read = () => new Promise((resolve, reject) => {
        const req = db.transaction('keys').objectStore('keys').get('device');
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
    const existing = await read();
    if (existing) return existing;
    const created = await crypto.subtle.generateKey({ name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
    // add() fails if another tab created one first; then use theirs
    await new Promise(resolve => {
        const tx = db.transaction('keys', 'readwrite');
        tx.objectStore('keys').add(created, 'device');
        tx.oncomplete = resolve;
        tx.onerror = (e) => { e.preventDefault(); resolve(); };
    });
    return read();
}

const toBase64 = bytes => btoa(String.fromCharCode(...new Uint8Array(bytes)));
const fromBase64 = text => Uint8Array.from(atob(text), c => c.charCodeAt(0));

async function encryptSecret(plain, email) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const data = await crypto.subtle.encrypt(
        { name: 'AES-GCM', iv, additionalData: new TextEncoder().encode(email) },
        await getDeviceKey(),
        new TextEncoder().encode(plain)
    );
    return { iv: toBase64(iv), data: toBase64(data) };
}

async function decryptSecret(box, email) {
    const plain = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: fromBase64(box.iv), additionalData: new TextEncoder().encode(email) },
        await getDeviceKey(),
        fromBase64(box.data)
    );
    return new TextDecoder().decode(plain);
}

// Save (string) or remove (empty) the logged-in user's Groq key on this device.
// more: { at } when it's the key all their devices use (see "The same key on every device")
async function setGroqKey(plain, more = {}) {
    const email = appState.user.email.toLowerCase();
    storeGroqRecord(email, plain ? { box: await encryptSecret(plain, email), hint: plain.slice(-4), ...more } : null);
    groqKeyCache = null;
    forgetOldGroqKey();
}

// --- The same key on every device ---
// The account (Supabase user_metadata.ai_key) can hold a copy of the key, locked with the account's
// password: PBKDF2 turns the password into a lock that never leaves this browser, and only the locked
// copy is sent. Typing the password is what opens it on another device. It is one of:
//   { at, hint, iv, data }  the locked copy
//   { at, gone: true }      the key was removed: remove it on the other devices too
//   { at, off: true }       "same key on all my devices" is switched off: every device keeps its own
// at only ever goes up. A device's record has the same at while its key matches the account's.
const KEY_LOCK_ROUNDS = 600000;
let accountKey = null;       // the account's copy, as last seen
let accountKeyStuck = false; // it was locked with an older password, so this one can't open it
let checkedKeyLock = null;   // { id, lock }: the lock of a password that was checked just now
let keyWork = Promise.resolve(); // one thing at a time

async function withSecrets(mode, use) {
    const db = await openSecretDb();
    return new Promise((resolve, reject) => {
        const tx = db.transaction('keys', mode), req = use(tx.objectStore('keys'));
        tx.oncomplete = () => { db.close(); resolve(req.result); };
        tx.onerror = tx.onabort = () => { db.close(); reject(tx.error); };
    });
}

const keyLockName = userId => `account:${userId}`;

async function makeKeyLock(pass, userId) {
    const text = new TextEncoder();
    const base = await crypto.subtle.importKey('raw', text.encode(pass), 'PBKDF2', false, ['deriveKey']);
    return crypto.subtle.deriveKey(
        { name: 'PBKDF2', hash: 'SHA-256', salt: text.encode(`procrastinote ai key ${userId}`), iterations: KEY_LOCK_ROUNDS },
        base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}

async function openKeyCopy(copy, lock, userId) {
    const plain = await crypto.subtle.decrypt(
        { name: 'AES-GCM', iv: fromBase64(copy.iv), additionalData: new TextEncoder().encode(userId) }, lock, fromBase64(copy.data));
    return new TextDecoder().decode(plain);
}

const nextKeyTime = () => Math.max(Date.now(), (accountKey?.at || 0) + 1);

// Writes to the account only. Throws when that didn't work
async function setAccountKey(value) {
    const { data, error } = await cloud.auth.updateUser({ data: { ai_key: value } });
    if (error) throw error;
    accountKey = data.user?.user_metadata?.ai_key || value;
    accountKeyStuck = false;
}

async function shareGroqKey(plain, { id, lock }, at) {
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: new TextEncoder().encode(id) }, lock, new TextEncoder().encode(plain));
    await setAccountKey({ at, hint: plain.slice(-4), iv: toBase64(iv), data: toBase64(data) });
}

// Is this account's key one key for all its devices? A key saved before that was possible stays
// on its own device until its owner ticks the box.
function keyFollowsAccount() {
    if (!cloud || accountKey?.off) return false;
    const mine = savedGroqRecord();
    return !!accountKey?.data || !mine || !!mine.at;
}

// Bring this device and the account together. lock: from the password, if this device has one.
// checked: the password was typed just now, so it's safe to lock a new copy with it.
async function matchAccountKey(user, lock, checked, olderLock) {
    if (!user || user.id !== appState.user?.cloudId) return; // logged out meanwhile
    const email = user.email.toLowerCase(), copy = user.user_metadata?.ai_key || null;
    const mine = groqRecords()[email], mineAt = mine?.at || 0;
    accountKey = copy;
    accountKeyStuck = false;
    if (copy?.off) return;
    if (copy?.gone) {
        if (mineAt && copy.at > mineAt) { storeGroqRecord(email, null); groqKeyCache = null; return; }
    } else if (copy?.data && lock && (checked || copy.at > mineAt)) {
        let key = '', relock = false;
        try { key = await openKeyCopy(copy, lock, user.id); } catch (e) {
            try { if (olderLock) { key = await openKeyCopy(copy, olderLock, user.id); relock = true; } } catch (err) { /* older still */ }
        }
        if (user.id !== appState.user?.cloudId) return;
        if (key && copy.at > mineAt) {
            // came: it isn't from this device, so logging out takes it away again
            await setGroqKey(key, { at: copy.at, ...(!mine?.box || mine.came ? { came: true } : {}) });
        }
        accountKeyStuck = !key || relock;
    }
    // Saved here while offline, or the password has changed since: lock a fresh copy
    const now = groqRecords()[email];
    if (checked && now?.box && (accountKeyStuck || (now.at || 0) > (copy?.at || 0))) {
        const key = await readGroqKey();
        if (!key) return;
        const at = nextKeyTime();
        await shareGroqKey(key, { id: user.id, lock }, at);
        storeGroqRecord(email, { ...now, at });
    }
}

function queueKeyWork(job) {
    keyWork = keyWork.then(job).catch(e => console.error('Could not match the AI key with your account:', e?.message || e)).then(renderGroqKeyStatus);
    return keyWork;
}

// The password was just typed and is right (logging in, changing it, or unlocking the key settings)
function keyPasswordChecked(user, pass) {
    if (!cloud || !user?.id) return keyWork;
    return queueKeyWork(async () => {
        const lock = await makeKeyLock(pass, user.id);
        if (user.id !== appState.user?.cloudId) return;
        checkedKeyLock = { id: user.id, lock };
        const older = await withSecrets('readonly', s => s.get(keyLockName(user.id))).catch(() => null);
        await withSecrets('readwrite', s => s.put(lock, keyLockName(user.id))).catch(() => {}); // only helps next time
        await matchAccountKey(user, lock, true, older);
    });
}

// Opening the site while logged in: a key added, changed or removed on another device counts here too
const checkAccountKey = user => queueKeyWork(async () =>
    matchAccountKey(user, await withSecrets('readonly', s => s.get(keyLockName(user.id))).catch(() => null), false));

// Logging out. A key that came from another device goes too: the password brings it back
function leaveAccountKey() {
    const email = appState.user?.email?.toLowerCase(), id = appState.user?.cloudId, mine = savedGroqRecord();
    if (mine?.came && accountKey?.data && accountKey.at >= mine.at) storeGroqRecord(email);
    if (id) withSecrets('readwrite', s => s.delete(keyLockName(id))).catch(() => {});
    accountKey = checkedKeyLock = groqKeyCache = null;
    accountKeyStuck = false;
}

// The places older versions kept the key in
function forgetOldGroqKey() {
    delete appState.groqKey;
    delete appState.groqKeyEnc;
    delete appState.groqKeyHint;
    saveState();
}

async function getGroqKey() {
    if (!savedGroqRecord()) await keyWork; // it may be on its way from the account
    return readGroqKey();
}

async function readGroqKey() {
    if (!appState.user) return '';
    const email = appState.user.email.toLowerCase();
    const box = savedGroqRecord()?.box || appState.groqKeyEnc;
    if (!box) return '';
    if (groqKeyCache?.email === email && groqKeyCache.lock === box.data) return groqKeyCache.key;
    try {
        const key = await decryptSecret(box, email);
        groqKeyCache = { email, lock: box.data, key };
        return key;
    } catch (e) {
        // Browser data was cleared, so the lock is gone: the saved key can't be read anymore
        return '';
    }
}

// Older versions saved the key with the planner, and before that as readable text: move it once
async function moveOldGroqKey() {
    if (!appState.user || !(appState.groqKey || appState.groqKeyEnc)) return;
    const email = appState.user.email.toLowerCase();
    try {
        if (email in groqRecords()) forgetOldGroqKey(); // already moved, changed or removed since
        else if (appState.groqKeyEnc) {
            storeGroqRecord(email, { box: appState.groqKeyEnc, hint: appState.groqKeyHint || '' });
            forgetOldGroqKey();
        } else await setGroqKey(appState.groqKey);
    } catch (e) {
        console.error('Could not move the saved Groq key:', e.message);
    }
}

function renderGroqKeyStatus() {
    const status = document.getElementById('groq-key-status');
    const removeBtn = document.getElementById('btn-remove-ai-key');
    const record = savedGroqRecord(), saved = !!(record || appState.groqKeyEnc || appState.groqKey);
    // The setup guide in the AI chat is only needed until a key is saved
    const guide = document.getElementById('ai-key-guide');
    if (guide) {
        guide.hidden = saved || !!window.Classes?.hasAiKey?.();
        guide.classList.toggle('key-waiting', accountKeyWaiting());
    }
    if (!status) return;
    const ends = hint => hint ? ` (ends in ••••${hint})` : '';
    status.innerText = saved
        ? `A key is saved ${record?.at && accountKey?.at === record.at ? 'for all your devices' : 'on this device'}${ends(record?.hint)}. It's encrypted and won't be shown again.`
        : accountKeyStuck ? `Your key${ends(accountKey?.hint)} was locked with your old password, so it can't be opened here. Log in on a device that still has it, or add a key again.`
        : 'No key saved.';
    if (removeBtn) removeBtn.style.display = saved || accountKey?.data ? '' : 'none';
}

// The account has a key, but this device needs the password to open it
const accountKeyWaiting = () => !!accountKey?.data && !savedGroqRecord() && !accountKeyStuck;

// --- Chat memory ---
// A chat's earlier messages go with each new question, so the AI remembers the conversation.
// history: [{ role: 'user' | 'assistant', content }], oldest first. Only the latest few are sent,
// to keep questions quick and inside the free limits.
const AI_HISTORY_MESSAGES = 12;
const AI_HISTORY_CHARS = 6000;

function trimAiHistory(history) {
    const kept = [];
    let chars = 0;
    for (const msg of (history || []).slice(-AI_HISTORY_MESSAGES).reverse()) {
        const content = String(msg.content || '').trim();
        if (!content) continue;
        if (chars + content.length > AI_HISTORY_CHARS) break;
        chars += content.length;
        kept.unshift({ role: msg.role === 'assistant' ? 'assistant' : 'user', content });
    }
    return kept;
}

// The class AI takes one question, so the earlier messages are written into it
function withHistoryText(prompt, history) {
    if (!history.length) return prompt;
    const earlier = history.map(m => `${m.role === 'assistant' ? 'You' : 'Student'}: ${m.content}`).join('\n');
    return `Earlier in this chat:\n${earlier}\n\nNow:\n${prompt}`;
}

// Error and "no key" replies aren't real answers, so they aren't remembered
const isAiProblemReply = text => /^API Error|brain right now|need an API key|empty response/i.test(text || '');

async function requestGroqChat(apiKey, model, sys, prompt, history = []) {
    const response = await fetch(AI_CONFIG.baseUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
            model,
            messages: [
                { role: "system", content: sys },
                ...history,
                { role: "user", content: prompt }
            ],
            // gpt-oss models think before answering; keep it short so replies stay quick
            ...(model.startsWith('openai/gpt-oss') ? { reasoning_effort: "low" } : {})
        })
    });
    const data = await response.json();
    console.log("[Groq API Response]", data);
    if (response.status === 429) {
        // This model's per-minute or per-day limit is used up; Groq says how long to wait
        const wait = parseFloat(response.headers.get('retry-after'));
        groqBusyUntil[model] = Date.now() + (wait > 0 ? wait * 1000 : 60000);
        data.rateLimited = true;
    }
    return data;
}

// The models to try, in order: the current one first, then the others that aren't resting
function groqModelsToTry() {
    const now = Date.now();
    const order = [activeGroqModel, ...AI_CONFIG.models.filter(m => m !== activeGroqModel)];
    return order.filter(m => !(groqBusyUntil[m] > now));
}

function isModelUnavailableError(error) {
    const text = `${error.code || ''} ${error.message || ''}`.toLowerCase();
    return text.includes('model_not_found') || text.includes('model_decommissioned') ||
        text.includes('does not exist') || text.includes('decommissioned') || text.includes('do not have access');
}

// Ask Groq which models this key can use; prefer our list, else any text chat model
async function pickAvailableGroqModel(apiKey) {
    try {
        const response = await fetch(AI_CONFIG.modelsUrl, {
            headers: { 'Authorization': `Bearer ${apiKey}` }
        });
        const data = await response.json();
        const ids = (data.data || []).filter(m => m.active !== false).map(m => m.id);
        const preferred = AI_CONFIG.models.find(id => ids.includes(id) && id !== activeGroqModel);
        if (preferred) return preferred;
        // Skip speech, safety-filter and other non-chat models
        return ids.find(id => id !== activeGroqModel && !/whisper|guard|tts|playai|orpheus|prompt-guard|safeguard/i.test(id)) || null;
    } catch (e) {
        console.error("Could not get the Groq model list:", e);
        return null;
    }
}

// --- Class AI key ---
// Without their own key, a student uses their class's key through the class-ai Edge Function
// (supabase/add-class-ai.sql), up to a daily allowance. Their own key always comes first, so it
// doesn't use up the class's share. classId picks that class's key (Procrasti-Bot in a class chat).
async function aiAvailable(classId) {
    if ((await getGroqKey()).startsWith('gsk_')) return true;
    return !!window.Classes?.hasAiKey?.(classId);
}

async function callClassAi(prompt, systemPrompt, classId) {
    try {
        const { data, error } = await cloud.functions.invoke('class-ai', {
            body: { prompt, system: systemPrompt || undefined, classId: classId || undefined }
        });
        if (error) {
            let body = null;
            try { body = await error.context?.json(); } catch (e) { /* not JSON */ }
            return `API Error: ${body?.message || 'The class AI isn\'t switched on yet. Ask your class admin.'}`;
        }
        window.Classes?.noteAiUse?.(data?.used, data?.limit);
        if (data?.reply) return data.reply;
        return `API Error: ${data?.message || 'The class AI couldn\'t answer just now. Try again.'}`;
    } catch (e) {
        console.error('Class AI error:', e);
        return "I'm having trouble connecting to my brain right now. Please check your internet connection!";
    }
}

// options.history: the chat so far (see "Chat memory"), so follow-up questions make sense
async function callGroq(prompt, systemPrompt = null, options = {}) {
    const apiKey = await getGroqKey();
    const history = trimAiHistory(options.history);
    if (!apiKey) {
        if (cloud && window.Classes?.hasAiKey?.(options.classId)) return callClassAi(withHistoryText(prompt, history), systemPrompt, options.classId);
        if (accountKeyWaiting()) return 'I need an API key, and yours is waiting in your account. Go to Settings → Security → AI assistant and type your password to use it on this device.';
        return "I need an API key to think better! You can add one in Settings, or ask your class admin to add one for your class.";
    }

    const sys = systemPrompt || "You are a helpful student assistant for an app called Procrastinote. Keep responses concise and encouraging.";

    try {
        const models = groqModelsToTry();
        if (models.length === 0) {
            return "API Error: The AI is busy right now (its free limit is used up for a bit). Try again in a minute.";
        }
        let data;
        for (const model of models) {
            data = await requestGroqChat(apiKey, model, sys, prompt, history);
            if (!data.rateLimited) {
                activeGroqModel = model; // keep using the model that answered
                break;
            }
            console.warn(`[Groq] ${model} hit its limit, trying the next model`);
        }
        if (data.rateLimited) {
            return "API Error: The AI is busy right now (its free limit is used up for a bit). Try again in a minute.";
        }

        // The model was retired or isn't available to this key: pick another one and retry once
        if (data.error && isModelUnavailableError(data.error)) {
            const replacement = await pickAvailableGroqModel(apiKey);
            if (replacement && replacement !== activeGroqModel) {
                console.warn(`[Groq] ${activeGroqModel} is unavailable, switching to ${replacement}`);
                activeGroqModel = replacement;
                data = await requestGroqChat(apiKey, activeGroqModel, sys, prompt, history);
            }
        }

        if (data.error) {
            return `API Error: ${data.error.message || "Unknown error occurred."}`;
        }

        if (data.choices && data.choices.length > 0 && data.choices[0].message) {
            return data.choices[0].message.content;
        }

        return "I received an empty response. Check the console for details!";
    } catch (error) {
        console.error("Groq Fetch Error:", error);
        return "I'm having trouble connecting to my brain right now. Please check your internet connection and API key!";
    }
}

// A question about a picture, for the one Groq model that can see pictures (console.groq.com/docs/vision).
// Own key first, else the class's key through the class-ai function. Throws when it can't answer.
const GROQ_VISION_MODEL = 'qwen/qwen3.8-27b';

async function callGroqWithPicture(prompt, systemPrompt, imageUrl) {
    const apiKey = await getGroqKey();
    if (!apiKey.startsWith('gsk_')) {
        if (!cloud || !window.Classes?.hasAiKey?.()) throw new Error('no AI key');
        const { data, error } = await cloud.functions.invoke('class-ai', { body: { prompt, system: systemPrompt, image: imageUrl } });
        if (error) {
            let body = null;
            try { body = await error.context?.json(); } catch (e) { /* not JSON */ }
            throw new Error(body?.message || 'the class AI couldn\'t be reached');
        }
        window.Classes?.noteAiUse?.();
        if (!data?.reply) throw new Error(data?.message || 'the class AI couldn\'t answer');
        return data.reply;
    }
    const response = await fetch(AI_CONFIG.baseUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${apiKey}` },
        body: JSON.stringify({
            model: GROQ_VISION_MODEL,
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: [{ type: 'text', text: prompt }, { type: 'image_url', image_url: { url: imageUrl } }] }
            ]
        })
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || data.error) throw new Error(data.error?.message || `Groq answered ${response.status}`);
    return data.choices?.[0]?.message?.content || '';
}

function handleAICommand(input) {
    const text = input.toLowerCase();
    
    // 1. Timer commands
    if (text.includes('timer') && (text.includes('start') || text.includes('set') || text.includes('begin'))) {
        const minsMatch = text.match(/(\d+)\s*min/);
        if (minsMatch) {
            const mins = parseInt(minsMatch[1]);
            const studyMin = document.getElementById('study-min');
            if (studyMin) studyMin.value = mins;
            resetTimer();
            startTimer();
            return `Sure! Starting a ${mins} minute study timer for you. ⏱️`;
        }
        startTimer();
        return "Starting your timer now! Let's get to work. 🚀";
    }
    
    if (text.includes('pause') && text.includes('timer')) {
        pauseTimer();
        return "Timer paused. Take a quick breather!";
    }

    if (text.includes('reset') && text.includes('timer')) {
        resetTimer();
        return "Timer reset to default.";
    }

    // 2. Music commands
    if (text.includes('play') || text.includes('music') || text.includes('sound') || text.includes('track')) {
        if (text.includes('rain')) { startSound('rain'); setPlayingUI(true); return "Playing relaxing rain sounds. 🌧️"; }
        if (text.includes('forest')) { startSound('forest'); setPlayingUI(true); return "Playing peaceful forest sounds. 🌲"; }
        if (text.includes('ocean')) { startSound('ocean'); setPlayingUI(true); return "Playing calming ocean waves. 🌊"; }
        if (text.includes('852') || text.includes('tone')) { startSound('tone852'); setPlayingUI(true); return "Playing the 852 Hz tone. Keep the volume low, and it's best without headphones. 🔈"; }
    }
    
    if (text.includes('stop') || text.includes('pause')) {
        if (text.includes('music') || text.includes('sound')) {
            if (isMusicPlaying) toggleMusic();
            return "Music paused.";
        }
    }

    // 3. Theme commands
    if (text.includes('dark mode') || text.includes('dark theme')) {
        appState.settings.theme = 'dark';
        if (THEME_SKINS[currentSkin()]?.mode) appState.settings.skin = ''; // Classic can be dark, so it stays
        appState.settings.themeAt = Date.now();
        applyTheme();
        saveState();
        return "Switching to Dark Mode. 🌙";
    }
    if (text.includes('light mode') || text.includes('light theme')) {
        appState.settings.theme = 'light';
        if (THEME_SKINS[currentSkin()]?.mode) appState.settings.skin = '';
        appState.settings.themeAt = Date.now();
        applyTheme();
        saveState();
        return "Switching to Light Mode. ☀️";
    }

    return null; // No local command matched
}

// This chat's conversation so far (until New chat or the page is reloaded)
let aiChatHistory = [];

function rememberAiTurn(question, answer) {
    if (isAiProblemReply(answer)) return;
    aiChatHistory.push({ role: 'user', content: question }, { role: 'assistant', content: answer });
}

async function processAIInput() {
    const inputEl = document.getElementById('ai-user-input');
    const text = inputEl.value.trim();
    if (!text) return;

    addMessage(text, false);
    inputEl.value = '';

    const statusText = document.getElementById('ai-status-text');
    if (statusText) statusText.innerText = "Thinking...";

    // Check for local commands first
    const localResponse = handleAICommand(text);
    if (localResponse) {
        rememberAiTurn(text, localResponse);
        setTimeout(() => {
            addMessage(localResponse, true);
            if (statusText) statusText.innerText = "Online";
        }, 600);
        return;
    }

    // Otherwise, call Groq, with the chat so far
    const history = aiChatHistory.slice();
    const botResponse = await callGroq(text, null, { history });
    rememberAiTurn(text, botResponse);
    addMessage(botResponse, true, isAiProblemReply(botResponse) ? null : { question: text });
    if (statusText) statusText.innerText = "Online";
}

// New chat: forget the conversation and start over with just the greeting
document.getElementById('ai-new-chat-btn')?.addEventListener('click', () => {
    aiChatHistory = [];
    const chatMessages = document.getElementById('ai-chat-messages');
    if (chatMessages) {
        chatMessages.querySelectorAll('.ai-message:not(:first-child):not(#ai-key-guide)').forEach(msg => msg.remove());
    }
    document.getElementById('ai-user-input')?.focus();
});

// UI Event Listeners
document.getElementById('ai-mascot-fab')?.addEventListener('click', () => {
    const chat = document.getElementById('ai-chat-window');
    if (chat) {
        const isHidden = chat.style.display === 'none';
        chat.style.display = isHidden ? 'flex' : 'none';
        if (isHidden) document.getElementById('ai-user-input')?.focus();
    }
});

// "Open AI settings" in the chat's setup guide: go to Settings > Security
document.getElementById('ai-key-guide-btn')?.addEventListener('click', () => {
    document.querySelector('.nav-links li[data-tab="settings"]')?.click();
    document.getElementById('btn-go-security')?.click();
    const chat = document.getElementById('ai-chat-window');
    if (chat) chat.style.display = 'none';
});

document.getElementById('close-chat-btn')?.addEventListener('click', () => {
    const chat = document.getElementById('ai-chat-window');
    if (chat) chat.style.display = 'none';
});

document.getElementById('ai-send-btn')?.addEventListener('click', processAIInput);
document.getElementById('ai-user-input')?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') processAIInput();
});

// --- Password lock for the AI key settings ---
// Someone using an already logged-in computer can't change or remove the key without the password.
let aiKeyRelockTimer = null;
let aiUnlockFailures = 0;
let aiUnlockBlockedUntil = 0;

async function verifyAccountPassword(pass) {
    if (!appState.user) return false;
    if (cloud) {
        // Online accounts keep no password in the browser, so ask Supabase
        const { data, error } = await cloud.auth.signInWithPassword({ email: appState.user.email, password: pass });
        if (error) return false;
        await keyPasswordChecked(data.user, pass);
        return true;
    }
    return !!appState.user.pass && pass === appState.user.pass;
}

const keyFollowBox = document.getElementById('ai-key-follow');
if (!cloud && keyFollowBox) keyFollowBox.closest('label').hidden = true;

function lockAiKeySettings() {
    clearTimeout(aiKeyRelockTimer);
    document.getElementById('ai-key-lock')?.removeAttribute('hidden');
    document.getElementById('ai-key-controls')?.setAttribute('hidden', '');
    const keyInput = document.getElementById('groq-api-key');
    if (keyInput) keyInput.value = '';
    const passInput = document.getElementById('ai-unlock-password');
    if (passInput) passInput.value = '';
}

document.getElementById('btn-unlock-ai-key')?.addEventListener('click', async () => {
    const passInput = document.getElementById('ai-unlock-password');
    if (Date.now() < aiUnlockBlockedUntil) {
        alert(`Too many wrong tries. Wait ${Math.ceil((aiUnlockBlockedUntil - Date.now()) / 1000)} seconds.`);
        return;
    }
    if (!(await verifyAccountPassword(passInput.value))) {
        aiUnlockFailures++;
        if (aiUnlockFailures >= 5) {
            aiUnlockFailures = 0;
            aiUnlockBlockedUntil = Date.now() + 30000;
        }
        passInput.classList.add('shake-error');
        setTimeout(() => passInput.classList.remove('shake-error'), 750);
        passInput.value = '';
        return;
    }
    aiUnlockFailures = 0;
    passInput.value = '';
    document.getElementById('ai-key-lock').setAttribute('hidden', '');
    document.getElementById('ai-key-controls').removeAttribute('hidden');
    if (keyFollowBox) keyFollowBox.checked = keyFollowsAccount();
    renderGroqKeyStatus();
    aiKeyRelockTimer = setTimeout(lockAiKeySettings, 5 * 60 * 1000); // relock after 5 minutes
});

document.getElementById('ai-unlock-password')?.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') document.getElementById('btn-unlock-ai-key')?.click();
});
document.getElementById('btn-lock-ai-key')?.addEventListener('click', lockAiKeySettings);
document.getElementById('btn-go-security')?.addEventListener('click', lockAiKeySettings);
document.getElementById('logout-btn')?.addEventListener('click', lockAiKeySettings);

document.getElementById('btn-save-ai-key')?.addEventListener('click', async () => {
    const input = document.getElementById('groq-api-key');
    const key = input.value.trim();
    if (!key) {
        alert("Type your Groq key first. To delete the saved key, press Remove Key.");
        return;
    }
    if (!/^gsk_[A-Za-z0-9]{20,}$/.test(key)) {
        alert("That doesn't look like a Groq key. Groq keys start with gsk_.");
        return;
    }
    await keyWork;
    const follow = !!cloud && keyFollowBox?.checked && checkedKeyLock?.id === appState.user.cloudId, at = nextKeyTime();
    try {
        await setGroqKey(key, follow ? { at } : {});
        input.value = '';
    } catch (e) {
        alert("Your browser couldn't store the key securely, so it wasn't saved. Try a normal (not private) window.");
        return;
    }
    if (!follow) {
        renderGroqKeyStatus();
        alert("Key saved and encrypted on this device.");
        return;
    }
    let shared = true;
    await queueKeyWork(() => shareGroqKey(key, checkedKeyLock, at).catch(e => { shared = false; throw e; }));
    alert(shared
        ? 'Key saved. Log in on your other devices and it will be there too.'
        : 'Key saved on this device. Your account couldn\'t be reached, so your other devices get it the next time you log in here.');
});

document.getElementById('btn-remove-ai-key')?.addEventListener('click', async () => {
    await keyWork;
    const everywhere = keyFollowsAccount() && !!accountKey?.data;
    showConfirm(everywhere ? 'Remove your Groq key from your account and all your devices?' : 'Remove your saved Groq key from this device?', async () => {
        if (everywhere) {
            let removed = true;
            await queueKeyWork(() => setAccountKey({ at: nextKeyTime(), gone: true }).catch(e => { removed = false; throw e; }));
            if (!removed) return alert('Your account couldn\'t be reached, so your key is still there. Check your internet and try again.');
        }
        await setGroqKey('');
        document.getElementById('groq-api-key').value = '';
        alert("Key removed.");
    }, { title: 'Remove your key?', confirmLabel: 'Remove' });
});

// Ticking or unticking "Use the same key on all my devices" counts straight away
keyFollowBox?.addEventListener('change', async () => {
    const on = keyFollowBox.checked, email = appState.user.email.toLowerCase();
    keyFollowBox.disabled = true;
    let worked = true;
    await queueKeyWork(async () => {
        const mine = savedGroqRecord(), at = nextKeyTime();
        try {
            if (!on) {
                if (accountKey?.data) await setAccountKey({ at, off: true });
                // It's this device's own key from now on
                if (mine) storeGroqRecord(email, { box: mine.box, hint: mine.hint });
            } else if (mine) {
                const key = await readGroqKey();
                if (!key || checkedKeyLock?.id !== appState.user.cloudId) throw new Error('nothing to share');
                await shareGroqKey(key, checkedKeyLock, at);
                storeGroqRecord(email, { ...mine, at });
            } // on, without a key here: Save key shares the next one
        } catch (e) { worked = false; throw e; }
    });
    keyFollowBox.disabled = false;
    if (worked) return;
    keyFollowBox.checked = !on;
    alert('Your account couldn\'t be reached, so nothing changed. Check your internet and try again.');
});

// --- Picture-in-Picture Widget Logic ---
const pipWidget = document.getElementById('pip-widget');
const pipBubble = document.getElementById('pip-bubble');
const pipTimerSection = document.getElementById('pip-timer-section');
const pipMusicSection = document.getElementById('pip-music-section');
const pipDivider = document.getElementById('pip-divider');
let pipMinimized = false;
let currentActiveTab = 'dashboard'; // Track the current tab

// Once sound has been played, keep the music player in the PiP even while paused
let musicWasStarted = false;
function musicInSession() {
    if (typeof isMusicPlaying !== 'undefined' && isMusicPlaying) musicWasStarted = true;
    return musicWasStarted;
}

// Determine if PiP should be visible
function shouldShowPip() {
    if (currentActiveTab === 'zen' && !extPipWindow) return false;

    const studyMin = document.getElementById('study-min');
    const breakMin = document.getElementById('break-min');
    if (!studyMin || !breakMin) return false;

    const mode = typeof timerMode !== 'undefined' ? timerMode : 'study';
    const total = (mode === 'study' ? studyMin.value : breakMin.value) * 60;
    const running = typeof isTimerRunning !== 'undefined' ? isTimerRunning : false;
    const currentSecs = typeof timerSeconds !== 'undefined' ? timerSeconds : total;
    const timerActive = running || (currentSecs > 0 && currentSecs < total);
    const musicActive = musicInSession();

    return timerActive || musicActive;
}

// Update PiP section visibility based on what's active
function updatePipSections() {
    const studyMin = document.getElementById('study-min');
    const breakMin = document.getElementById('break-min');
    const mode = typeof timerMode !== 'undefined' ? timerMode : 'study';
    const total = (mode === 'study' ? (studyMin ? studyMin.value : 25) : (breakMin ? breakMin.value : 5)) * 60;
    const running = typeof isTimerRunning !== 'undefined' ? isTimerRunning : false;
    const currentSecs = typeof timerSeconds !== 'undefined' ? timerSeconds : total;
    const timerActive = running || (currentSecs > 0 && currentSecs < total);
    const musicActive = musicInSession();

    // Show/hide timer section
    if (timerActive) {
        pipTimerSection.classList.remove('hidden');
    } else {
        pipTimerSection.classList.add('hidden');
    }

    // Show/hide music section
    if (musicActive) {
        pipMusicSection.classList.remove('hidden');
        pipMusicSection.classList.toggle('playing', !!isMusicPlaying);
    } else {
        pipMusicSection.classList.remove('playing');
        pipMusicSection.classList.add('hidden');
    }

    // Show divider only when both are visible
    if (timerActive && musicActive) {
        pipDivider.classList.remove('hidden');
    } else {
        pipDivider.classList.add('hidden');
    }
}

// Sync PiP timer display with main timer
function updatePipTimerDisplay() {
    const doc = pipWidget ? pipWidget.ownerDocument : document;
    const pipTimerText = doc.getElementById('pip-timer-text');
    const pipTimerProgress = doc.getElementById('pip-timer-progress');
    const pipTimerLabelEl = doc.getElementById('pip-timer-label');
    const pipTimerPlayBtn = doc.getElementById('pip-timer-play');
    const pipTimerPauseBtn = doc.getElementById('pip-timer-pause');

    if (!pipTimerText || !pipTimerProgress) return;

    let displaySecs = timerSeconds;
    if (isTimerRunning && timerEndTime) {
        displaySecs = Math.max(0, Math.round((timerEndTime - Date.now()) / 1000));
    }

    const mins = Math.floor(displaySecs / 60);
    const secs = displaySecs % 60;
    pipTimerText.innerText = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

    // Update progress ring (circumference = 2 * PI * 42 ≈ 263.9)
    const studyMin = document.getElementById('study-min');
    const breakMin = document.getElementById('break-min');
    const total = ((timerMode === 'study' ? (studyMin ? studyMin.value : 25) : (breakMin ? breakMin.value : 5))) * 60;
    const ratio = displaySecs / total;
    pipTimerProgress.style.strokeDashoffset = 263.9 * ratio;

    // Update label
    if (pipTimerLabelEl) {
        pipTimerLabelEl.innerText = timerMode === 'study' ? 'Study Session' : 'Break Time';
        pipTimerLabelEl.classList.toggle('break', timerMode === 'break');
    }

    // Update play/pause buttons
    if (pipTimerPlayBtn && pipTimerPauseBtn) {
        pipTimerPlayBtn.style.display = isTimerRunning ? 'none' : 'flex';
        pipTimerPauseBtn.style.display = isTimerRunning ? 'flex' : 'none';
    }
}

// Sync PiP music display
function updatePipMusicDisplay() {
    const doc = pipWidget ? pipWidget.ownerDocument : document;
    const pipMusicTrack = doc.getElementById('pip-music-track');
    const pipMusicStatus = doc.getElementById('pip-music-status');
    const pipMusicPauseIcon = pipWidget?.querySelector('.pip-music-pause-icon');
    const pipMusicPlayIcon = pipWidget?.querySelector('.pip-music-play-icon');

    if (pipMusicTrack) {
        pipMusicTrack.innerText = document.getElementById('track-name')?.innerText || 'Zen Music';
    }
    if (pipMusicStatus) {
        pipMusicStatus.innerText = isMusicPlaying ? 'Now Playing' : 'Paused';
    }
    if (pipMusicPauseIcon && pipMusicPlayIcon) {
        pipMusicPauseIcon.style.display = isMusicPlaying ? 'block' : 'none';
        pipMusicPlayIcon.style.display = isMusicPlaying ? 'none' : 'block';
    }
    if (isMusicPlaying) {
        pipMusicSection.classList.add('playing');
    } else {
        pipMusicSection.classList.remove('playing');
    }
}

// Global variable to hold external Picture-in-Picture window reference
let extPipWindow = null;

// Function to open the Document Picture-in-Picture window (always on top)
async function openExternalPip() {
    if (!('documentPictureInPicture' in window)) {
        tryVideoPipFallback();
        return;
    }

    if (extPipWindow) {
        extPipWindow.close();
        extPipWindow = null;
        return;
    }

    try {
        const width = 300;
        const height = 220;
        extPipWindow = await window.documentPictureInPicture.requestWindow({
            width: width,
            height: height
        });

        // Add class to body for styling overrides
        extPipWindow.document.body.classList.add('external-pip-body');

        // Apply theme attributes
        const theme = document.documentElement.getAttribute('data-theme') || 'light';
        extPipWindow.document.documentElement.setAttribute('data-theme', theme);

        // Copy stylesheets to PiP window
        [...document.styleSheets].forEach((styleSheet) => {
            try {
                const cssRules = [...styleSheet.cssRules].map((rule) => rule.cssText).join('');
                const style = extPipWindow.document.createElement('style');
                style.textContent = cssRules;
                extPipWindow.document.head.appendChild(style);
            } catch (e) {
                const link = extPipWindow.document.createElement('link');
                link.rel = 'stylesheet';
                link.type = styleSheet.type;
                link.media = styleSheet.media.mediaText;
                link.href = styleSheet.href;
                extPipWindow.document.head.appendChild(link);
            }
        });

        // Move the pip-widget to the PiP window body
        extPipWindow.document.body.appendChild(pipWidget);
        
        // Hide in-app bubble
        if (pipBubble) pipBubble.style.display = 'none';

        // When PiP closes, restore pip-widget to main document
        extPipWindow.addEventListener('pagehide', (event) => {
            extPipWindow = null;
            document.body.appendChild(pipWidget);
            updatePipVisibility();
        });

        // Force update displays in PiP context
        updatePipSections();
        updatePipTimerDisplay();
        updatePipMusicDisplay();

    } catch (err) {
        console.error("Failed to open Document Picture-in-Picture window:", err);
    }
}

// Canvas & Video setup for automatic browser-tab PiP
let autoPipCanvas = null;
let autoPipVideo = null;
let autoPipCtx = null;
let canvasDrawInterval = null;

function setupAutoPipElements() {
    if (autoPipVideo) return;

    autoPipCanvas = document.createElement('canvas');
    autoPipCanvas.width = 300;
    autoPipCanvas.height = 180;
    autoPipCtx = autoPipCanvas.getContext('2d');

    autoPipVideo = document.createElement('video');
    autoPipVideo.style.position = 'fixed';
    autoPipVideo.style.top = '0';
    autoPipVideo.style.left = '0';
    autoPipVideo.style.width = '10px';
    autoPipVideo.style.height = '10px';
    autoPipVideo.style.opacity = '0.001';
    autoPipVideo.style.pointerEvents = 'none';
    autoPipVideo.style.zIndex = '-9999';
    autoPipVideo.muted = true;
    autoPipVideo.playsInline = true;
    autoPipVideo.setAttribute('autopictureinpicture', '');
    autoPipVideo.autoPictureInPicture = true;

    // Capture stream from canvas at 10 FPS
    const stream = autoPipCanvas.captureStream(10);
    autoPipVideo.srcObject = stream;
    document.body.appendChild(autoPipVideo);

    // Watch for entering and leaving browser video PiP
    autoPipVideo.addEventListener('enterpictureinpicture', () => {
        updatePipVisibility();
    });
    autoPipVideo.addEventListener('leavepictureinpicture', () => {
        updatePipVisibility();
    });
}

function drawAutoPipCanvas() {
    if (!autoPipCtx) return;

    const ctx = autoPipCtx;
    const w = autoPipCanvas.width;
    const h = autoPipCanvas.height;

    // Get the theme actually showing (it may be following the device)
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

    // Solid themed background colors
    const bgCol = isDark ? '#0b0f19' : '#f8fafc';
    const textPrimaryCol = isDark ? '#ffffff' : '#0f172a';
    const textSecondaryCol = isDark ? '#94a3b8' : '#475569';
    const ringBgCol = isDark ? '#1e293b' : '#cbd5e1';
    const activeLineCol = isDark ? '#334155' : '#cbd5e1';

    // Background
    ctx.fillStyle = bgCol;
    ctx.fillRect(0, 0, w, h);

    // Border
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#3b82f6');
    grad.addColorStop(1, '#10b981');
    ctx.strokeStyle = grad;
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, w - 4, h - 4);

    // Timer check
    const studyMin = document.getElementById('study-min');
    const breakMin = document.getElementById('break-min');
    const mode = typeof timerMode !== 'undefined' ? timerMode : 'study';
    const total = ((mode === 'study' ? (studyMin ? studyMin.value : 25) : (breakMin ? breakMin.value : 5))) * 60;
    const running = typeof isTimerRunning !== 'undefined' ? isTimerRunning : false;
    const currentSecs = typeof timerSeconds !== 'undefined' ? timerSeconds : total;
    const timerActive = running || (currentSecs > 0 && currentSecs < total);

    // Left Side: Timer Ring
    if (timerActive) {
        const centerX = 80;
        const centerY = 90;
        const radius = 50;

        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
        ctx.strokeStyle = ringBgCol;
        ctx.lineWidth = 6;
        ctx.stroke();

        const ratio = currentSecs / total;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, -Math.PI / 2, -Math.PI / 2 + 2 * Math.PI * ratio);
        ctx.strokeStyle = mode === 'study' ? '#3b82f6' : '#10b981';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.stroke();

        let displaySecs = timerSeconds;
        if (isTimerRunning && timerEndTime) {
            displaySecs = Math.max(0, Math.round((timerEndTime - Date.now()) / 1000));
        }
        const mins = Math.floor(displaySecs / 60);
        const secs = displaySecs % 60;
        const timeStr = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

        ctx.fillStyle = textPrimaryCol;
        ctx.font = 'bold 20px Montserrat, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(timeStr, centerX, centerY - 5);

        ctx.fillStyle = mode === 'study' ? '#3b82f6' : '#10b981';
        ctx.font = '600 10px Montserrat, sans-serif';
        ctx.fillText(mode === 'study' ? 'STUDY' : 'BREAK', centerX, centerY + 18);
    } else {
        const centerX = 80;
        const centerY = 90;
        ctx.fillStyle = ringBgCol;
        ctx.beginPath();
        ctx.arc(centerX, centerY, 40, 0, 2 * Math.PI);
        ctx.fill();

        ctx.fillStyle = textSecondaryCol;
        ctx.font = '600 12px Montserrat, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Zen Mode', centerX, centerY);
    }

    // Right Side: Music Status
    const musicActive = typeof isMusicPlaying !== 'undefined' ? isMusicPlaying : false;
    const trackNameStr = document.getElementById('track-name')?.innerText || 'Zen Music';

    const rightStartX = 150;
    const titleY = 50;
    const trackY = 80;
    const statusY = 105;

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';

    ctx.fillStyle = textSecondaryCol;
    ctx.font = 'bold 11px Montserrat, sans-serif';
    ctx.fillText('ZEN MUSIC', rightStartX, titleY);

    ctx.fillStyle = textPrimaryCol;
    ctx.font = 'bold 14px Montserrat, sans-serif';
    let displayTrack = trackNameStr;
    if (ctx.measureText(displayTrack).width > 130) {
        while (ctx.measureText(displayTrack + '...').width > 130 && displayTrack.length > 0) {
            displayTrack = displayTrack.slice(0, -1);
        }
        displayTrack += '...';
    }
    ctx.fillText(displayTrack, rightStartX, trackY);

    ctx.fillStyle = musicActive ? '#10b981' : textSecondaryCol;
    ctx.font = '600 11px Montserrat, sans-serif';
    ctx.fillText(musicActive ? 'Playing' : 'Paused', rightStartX, statusY);

    if (musicActive) {
        ctx.fillStyle = '#10b981';
        const waveX = rightStartX;
        const waveY = 120;
        const barWidth = 4;
        const barGap = 3;
        const numBars = 12;
        const time = Date.now() * 0.005;

        for (let i = 0; i < numBars; i++) {
            const barHeight = 5 + Math.abs(Math.sin(time + i * 0.8)) * 25;
            ctx.fillRect(waveX + i * (barWidth + barGap), waveY + (25 - barHeight), barWidth, barHeight);
        }
    } else {
        ctx.fillStyle = activeLineCol;
        ctx.fillRect(rightStartX, 135, 80, 2);
    }
}

function startAutoPipLoop() {
    setupAutoPipElements();
    if (canvasDrawInterval) clearInterval(canvasDrawInterval);
    canvasDrawInterval = setInterval(drawAutoPipCanvas, 100);
    
    if (autoPipVideo) {
        autoPipVideo.play().catch(err => {
            console.log("Auto-PiP video play failed (expected on start before user gesture): ", err);
        });
    }
}

function stopAutoPipLoop() {
    if (canvasDrawInterval) {
        clearInterval(canvasDrawInterval);
        canvasDrawInterval = null;
    }
    if (autoPipVideo) {
        autoPipVideo.pause();
    }
}

async function tryVideoPipFallback() {
    setupAutoPipElements();
    if (autoPipVideo) {
        try {
            await autoPipVideo.play();
            await autoPipVideo.requestPictureInPicture();
        } catch (err) {
            console.error("Standard Video PiP fallback failed:", err);
            alert("Picture-in-Picture is not supported or was blocked by the browser.");
        }
    }
}

// Show/hide PiP widget
function updatePipVisibility() {
    const show = shouldShowPip();
    const isVideoPipActive = document.pictureInPictureElement && (document.pictureInPictureElement === autoPipVideo);

    // If an external Document PiP window is open
    if (extPipWindow) {
        if (!show) {
            extPipWindow.close();
            extPipWindow = null;
        } else {
            if (pipWidget) pipWidget.classList.remove('visible');
            if (pipBubble) pipBubble.style.display = 'none';
            // Update displays in Document PiP context
            updatePipSections();
            updatePipTimerDisplay();
            updatePipMusicDisplay();
        }
        return;
    }

    // If browser tab-level Video PiP fallback is active
    if (isVideoPipActive) {
        if (!show) {
            document.exitPictureInPicture().catch(err => console.log("Exit Video PiP failed:", err));
            stopAutoPipLoop();
        } else {
            startAutoPipLoop();
        }
        if (pipWidget) pipWidget.classList.remove('visible');
        if (pipBubble) pipBubble.style.display = 'none';
        return;
    }

    // Otherwise, ensure all in-website widgets on the main page are hidden
    if (pipWidget) pipWidget.classList.remove('visible');
    if (pipBubble) pipBubble.style.display = 'none';
    pipMinimized = false;
    stopAutoPipLoop();
}

// PiP timer control event listeners
document.getElementById('pip-timer-play')?.addEventListener('click', () => {
    startTimer();
    updatePipTimerDisplay();
});

document.getElementById('pip-timer-pause')?.addEventListener('click', () => {
    pauseTimer();
    updatePipTimerDisplay();
    setTimeout(updatePipVisibility, 50);
});

document.getElementById('pip-timer-reset')?.addEventListener('click', () => {
    resetTimer();
    updatePipTimerDisplay();
    setTimeout(updatePipVisibility, 50);
});

// PiP music toggle
document.getElementById('pip-music-toggle')?.addEventListener('click', () => {
    toggleMusic();
    updatePipMusicDisplay();
    setTimeout(updatePipVisibility, 50);
});

// PiP close (minimize to bubble)
document.getElementById('pip-close')?.addEventListener('click', () => {
    pipMinimized = true;
    updatePipVisibility();
});

// PiP bubble click (restore)
pipBubble?.addEventListener('click', () => {
    pipMinimized = false;
    updatePipVisibility();
});

// PiP "Go to Zen" button
document.getElementById('pip-go-zen')?.addEventListener('click', () => {
    // Navigate to Zen tab
    document.querySelectorAll('.nav-links li').forEach(l => l.classList.remove('active'));
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active-view'));
    const zenTab = document.querySelector('[data-tab="zen"]');
    if (zenTab) zenTab.classList.add('active');
    document.getElementById('zen')?.classList.add('active-view');
    currentActiveTab = 'zen';
    
    if (typeof handleTimerSidebarMove === 'function') handleTimerSidebarMove('zen');
    if (typeof handleMusicSidebarMove === 'function') handleMusicSidebarMove('zen');
    
    updatePipVisibility();
});

// Register float miniplayer trigger buttons
document.getElementById('zen-float-btn')?.addEventListener('click', openExternalPip);
document.getElementById('pip-float-btn')?.addEventListener('click', openExternalPip);

// Sync theme changes to the external PiP window
if (typeof applyTheme === 'function') {
    const originalApplyTheme = applyTheme;
    applyTheme = function() {
        originalApplyTheme();
        const theme = document.documentElement.getAttribute('data-theme') || 'light';
        if (extPipWindow) {
            extPipWindow.document.documentElement.setAttribute('data-theme', theme);
        }
    };
}

// Auto-close PiP when returning to the tab
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
        if (extPipWindow) {
            extPipWindow.close();
            extPipWindow = null;
        }
    }
});

// --- PiP Drag Logic ---
(function setupPipDrag() {
    const header = pipWidget?.querySelector('.pip-header');
    if (!header || !pipWidget) return;

    let isDragging = false;
    let startX, startY, initialLeft, initialTop;

    header.addEventListener('mousedown', (e) => {
        // Don't drag if clicking a button
        if (e.target.closest('button')) return;

        isDragging = true;
        pipWidget.classList.add('dragging');

        const rect = pipWidget.getBoundingClientRect();
        initialLeft = rect.left;
        initialTop = rect.top;
        startX = e.clientX;
        startY = e.clientY;

        // Switch to absolute positioning for drag
        pipWidget.style.left = rect.left + 'px';
        pipWidget.style.top = rect.top + 'px';
        pipWidget.style.bottom = 'auto';
        pipWidget.style.right = 'auto';

        e.preventDefault();
    });

    document.addEventListener('mousemove', (e) => {
        if (!isDragging) return;

        const dx = e.clientX - startX;
        const dy = e.clientY - startY;

        let newLeft = initialLeft + dx;
        let newTop = initialTop + dy;

        // Constrain to viewport
        const maxLeft = window.innerWidth - pipWidget.offsetWidth - 8;
        const maxTop = window.innerHeight - pipWidget.offsetHeight - 8;
        newLeft = Math.max(8, Math.min(maxLeft, newLeft));
        newTop = Math.max(8, Math.min(maxTop, newTop));

        pipWidget.style.left = newLeft + 'px';
        pipWidget.style.top = newTop + 'px';
    });

    document.addEventListener('mouseup', () => {
        if (!isDragging) return;
        isDragging = false;
        pipWidget.classList.remove('dragging');
    });
})();

// Periodic PiP update (syncs timer every second when PiP or external PiP is active)
setInterval(() => {
    if ((pipWidget && pipWidget.classList.contains('visible')) || extPipWindow) {
        updatePipTimerDisplay();
        updatePipMusicDisplay();
        updatePipSections();
        // Auto-hide if nothing is active anymore
        if (!shouldShowPip()) {
            updatePipVisibility();
        }
    }
}, 1000);

// Hook into existing navigation to track current tab and update PiP
// Override the existing navigation click handler
document.querySelectorAll('.nav-links li').forEach(link => {
    link.addEventListener('click', () => {
        currentActiveTab = link.getAttribute('data-tab');
        pipMinimized = false; // Reset minimized when changing tabs
        setTimeout(updatePipVisibility, 100);
    });
});

// Hook into setPlayingUI to trigger PiP update when music state changes
const originalSetPlayingUI = setPlayingUI;
setPlayingUI = function(playing) {
    originalSetPlayingUI(playing);
    setTimeout(updatePipVisibility, 50);
};

// Initialize application
// Force-fix for Monday June 1st migration if they hit the Day Order 3 bug
if (new Date().toDateString() === 'Mon Jun 01 2026' && !localStorage.getItem('procrastinote_june1_fixed')) {
    appState.settings.currentDayOrder = 1;
    appState.settings.lastUpdatedDate = 'Mon Jun 01 2026';
    localStorage.setItem('procrastinote_june1_fixed', 'true');
    saveState();
}

// --- Friends & Chat Logic ---
const CHATS_KEY = 'school_planner_chats';
const AI_BUDDIES = [
    {
        id: 'procrasti-bot',
        name: 'Procrasti-Bot',
        role: 'Study Coach',
        desc: 'Productivity tips & motivation.',
        avatar: 'PB',
        systemPrompt: 'You are Procrasti-Bot, a friendly and encouraging productivity coach for Procrastinote. Give students quick, actionable tips to beat procrastination. Keep it short (1-3 sentences).',
        offlineResponses: [
            "Hey there! Ready to crush some tasks today? Remember, even a 5-minute study session is better than zero. Give it a shot! 🚀",
            "You've got this! Try setting a small, specific goal right now. What's one tiny thing you can complete in the next 15 minutes? ⏱️",
            "Productivity tip: Put your phone in another room or turn on Zen Mode! It works wonders. 🧘",
            "Don't wait for motivation. Action builds motivation. Start small, just do one problem or write one line!"
        ]
    },
    {
        id: 'zen-master',
        name: 'Zen Master',
        role: 'Mindfulness Guide',
        desc: 'Calm breathing & relaxation.',
        avatar: 'ZM',
        systemPrompt: 'You are Zen Master, a calm mindfulness guide for Procrastinote. Suggest brief breathing exercises, quick stretches, or relaxing thoughts to help stressed students. Keep it short (1-3 sentences).',
        offlineResponses: [
            "Take a deep breath. Inhale for 4 seconds, hold for 4, exhale for 4. Feel the tension leaving your shoulders. 🌸",
            "Remember, you are doing your best, and that is enough. Let's take a 1-minute mindfulness break together. 🧘",
            "A calm mind is a powerful mind. If you're feeling overwhelmed, try listening to some Rain sounds in Zen Mode. 🌧️",
            "Relax your jaw, roll your shoulders, and take a long, slow breath. You are capable of handling whatever comes today."
        ]
    },
    {
        id: 'study-buddy',
        name: 'Study Buddy',
        role: 'Study Partner',
        desc: 'Help with subjects & ideas.',
        avatar: 'SB',
        systemPrompt: 'You are Study Buddy, a helpful peer study partner for Procrastinote. Answer academic questions or help brainstorm ideas. Keep it short (1-3 sentences).',
        offlineResponses: [
            "Hey! What subject are we working on? I'm ready to help brainstorm or solve some problems. 📚",
            "That homework won't know what hit it! Let me know if you need to explain a concept to me - teaching is the best way to learn. ✏️",
            "I'm checking my virtual notebook now. Feel free to ask me a question about math, science, or history! 🧠",
            "Let's tackle this concept together. Break it down into smaller parts and let's go step-by-step!"
        ]
    }
];

let activeChatCategory = 'ai'; // 'ai' or 'humans'
let activeChatId = null; // AI buddy ID or human email
const friendsOneAtATime = window.matchMedia('(max-width: 900px)'); // the list or the chat, not side by side (see the styles)
let chatCategoryPicked = false; // until you pick a tab yourself, the page opens on Friends (or AI Buddies, if you have no friends yet)

function getChats() {
    return JSON.parse(localStorage.getItem(CHATS_KEY)) || {};
}

function saveChats(chats) {
    localStorage.setItem(CHATS_KEY, JSON.stringify(chats));
}

function getRoomId(friendId) {
    if (!appState.user) return null;
    const currentEmail = appState.user.email.toLowerCase();
    
    // If it's an AI buddy, the chat room is scoped to the current user's session
    const isAi = AI_BUDDIES.some(b => b.id === friendId);
    if (isAi) {
        return `room_${currentEmail}_${friendId}`;
    }
    
    // For human friends, room ID is sorted alphabetically to be shared
    const sortedEmails = [currentEmail, friendId.toLowerCase()].sort();
    return `room_${sortedEmails[0]}_${sortedEmails[1]}`;
}

// --- Online friends chat (only when `cloud` is set up; AI buddy chats stay local) ---
let cloudRooms = {};          // roomId -> [{ id, sender, text, timestamp }]
let loadedRooms = new Set();  // rooms whose history has been fetched
let friendProfiles = {};      // email -> { id, name, class } from the profiles table
let onlineUserIds = new Set();
let cloudChannels = [];
let friendNotifications = []; // newest first: [{ id, sender, text, timestamp }] (see "Notifications")
let sharedNotes = [];         // notes friends sent you, newest first (see "Sharing notes")

// Friends are shown by name, never by email
function getFriendProfile(email) {
    const key = email.toLowerCase();
    const profile = friendProfiles[key] || allUsers[key]?.profile || {};
    return { ...profile, name: (profile.name || '').trim() || 'Friend', class: profile.class || '' };
}

function isFriendOnline(email) {
    const id = friendProfiles[email.toLowerCase()]?.id;
    return !!id && onlineUserIds.has(id);
}

// Everyone you have an online chat with. The friends list is part of the planner, and when the
// planner loads from the server it replaces the list; if someone new had just been added from
// their messages (before the planner was ready, so that change was never saved online), they
// vanished again. These people are added back after every planner load (mergeChatPartners).
const chatPartners = new Set();

// Adds chat partners missing from the friends list; true if any were added
function mergeChatPartners() {
    if (!appState.user || chatPartners.size === 0) return false;
    if (!Array.isArray(appState.friendsList)) appState.friendsList = [];
    let added = false;
    chatPartners.forEach(email => {
        if (!appState.friendsList.includes(email)) {
            appState.friendsList.push(email);
            added = true;
        }
    });
    return added;
}

// --- What's new in each chat ---
// Every message and file this page knows of, with just enough to show each friend's newest one and how many
// are new: id -> { id, friend, mine, text, ts }. A chat is read up to the latest of: when you last had it open
// (chatsSeen), your own newest message in it, "Clear" in Messages, and where the counting began (chatsFrom).
const chatLog = new Map();
let chatLogReady = false;
let chatOpened = null; // { email, at }: what was read before you opened this chat, for its "New" line

function logChatRow(row) {
    const me = appState.user.email.toLowerCase();
    const mine = row.sender_email === me;
    const isFile = !!row.file_name;
    const id = isFile ? `file-${row.id}` : row.id;
    chatLog.set(id, {
        id,
        mine,
        friend: isFile ? (mine ? row.recipient_email : row.sender_email) : (row.member_a === me ? row.member_b : row.member_a),
        text: isFile ? (mine ? `You sent ${row.file_name}` : `Sent a file: ${row.file_name}`) : (row.text ?? chatLog.get(id)?.text),
        isNote: isFile, // says what happened, so it isn't shown as your words
        ts: toTime(row.created_at)
    });
}

const chatSeenAt = (email, seen = getNotifSeen()) =>
    Math.max(seen.chatsSeen[email] || 0, seen.clearedAt, seen.chatsFrom || seen.messagesSeenAt);

// friend's email -> { last: their chat's newest message, seenAt, unread }
function chatSummaries() {
    const seen = getNotifSeen();
    const chats = new Map();
    chatLog.forEach(m => {
        if (!Number.isFinite(m.ts)) return;
        if (!chats.has(m.friend)) chats.set(m.friend, { last: m, seenAt: chatSeenAt(m.friend, seen), unread: 0 });
        const chat = chats.get(m.friend);
        if (m.ts >= chat.last.ts) chat.last = m;
        if (m.mine) chat.seenAt = Math.max(chat.seenAt, m.ts); // you answered, so you've read what came before
    });
    chatLog.forEach(m => { if (!m.mine && m.ts > chats.get(m.friend)?.seenAt) chats.get(m.friend).unread++; });
    return chats;
}

// Counting starts from what Messages already showed you, so old chats don't all turn up as new.
// Needs the planner (it holds what you've seen on other devices) and the chats
function startCountingChats() {
    if (!plannerReady || !chatLogReady) return;
    const seen = getNotifSeen();
    if (!seen.chatsFrom) setNotifSeen({ chatsFrom: Math.max(1, seen.messagesSeenAt) });
}

const isReadingChat = email => !document.hidden && activeChatId?.toLowerCase() === email &&
    !!document.getElementById('friends')?.classList.contains('active-view');

function markChatRead(email) {
    const newest = Math.max(0, ...[...chatLog.values()].filter(m => m.friend === email && !m.mine && Number.isFinite(m.ts)).map(m => m.ts));
    if (newest <= (getNotifSeen().chatsSeen[email] || 0)) return;
    setNotifSeen({ chatsSeen: { [email]: newest } });
    renderFriends();
    renderNotifications();
}

// How many messages are new, where you can see it without opening Friends: on its button in the menu, on the
// phone's menu button, in the browser tab and on the installed app's icon. Exam Mode leaves you alone
function renderChatCounts(count) {
    ['friends-badge', 'friends-tab-badge'].forEach(id => {
        const el = document.getElementById(id);
        if (!el) return;
        el.hidden = count === 0;
        el.innerText = count > 99 ? '99+' : String(count);
    });
    const shown = document.documentElement.dataset.skin === 'exam' ? 0 : count;
    document.body.classList.toggle('has-new-messages', shown > 0);
    document.querySelector('.dock-item[data-tab="friends"]')?.setAttribute('aria-label', count ? `Friends, ${count} new` : 'Friends');
    newMessagesInTitle = shown;
    if (!/^\(\d+:/.test(document.title)) document.title = plainTitle(); // the study timer has the title while it runs
    if (chatLogReady && navigator.setAppBadge) (shown ? navigator.setAppBadge(shown) : navigator.clearAppBadge()).catch(() => {});
}

// "2:14 pm" today, then "Yesterday", "Mon" and "3 Jan"
function chatTime(ts) {
    const days = Math.round((startOfToday() - new Date(ts).setHours(0, 0, 0, 0)) / 86400000);
    if (days <= 0) return new Date(ts).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    if (days === 1) return 'Yesterday';
    return new Date(ts).toLocaleDateString(undefined, days < 7 ? { weekday: 'short' } : { day: 'numeric', month: 'short' });
}

function chatDay(ts) {
    const days = Math.round((startOfToday() - new Date(ts).setHours(0, 0, 0, 0)) / 86400000);
    if (days <= 0) return 'Today';
    if (days === 1) return 'Yesterday';
    return new Date(ts).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });
}

function addFriendIfNew(email) {
    if (!email) return;
    chatPartners.add(email);
    if (!appState.friendsList) appState.friendsList = [];
    if (appState.friendsList.includes(email)) return;
    appState.friendsList.push(email);
    saveState();
    fetchFriendProfiles([email]);
}

async function fetchFriendProfiles(emails) {
    if (!cloud || emails.length === 0) return;
    const { data, error } = await cloud.rpc('get_profiles', { emails });
    if (error) {
        console.error('Could not load friend profiles:', error.message);
        return;
    }
    data.forEach(p => { friendProfiles[p.email] = { id: p.id, name: p.name, class: p.class }; });
    renderFriends();
    renderChatHeaderStatus();
    renderNotifications(); // friends' names in message notifications
}

// --- Friend codes (supabase/add-friend-codes.sql) ---
// Everyone has a code like K7QM-2XBT. Typing a friend's code, or opening their invite link (/#add=CODE),
// puts you in each other's list. Until that file has been run in Supabase, friends are added by email as before.
const PENDING_FRIEND_KEY = 'procrastinote_add_friend'; // from an invite link, kept until you're logged in
let friendCode = '';
let friendCodesOn = true;

const cleanFriendCode = text => String(text || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
const showFriendCode = code => `${code.slice(0, 4)}-${code.slice(4)}`;
const isMissingFunction = error => /PGRST202|42883|does not exist|schema cache/i.test(`${error?.code || ''} ${error?.message || ''}`);

async function loadFriendCode(fresh = false) {
    const { data, error } = await cloud.rpc('my_friend_code', { fresh });
    if (error) {
        if (isMissingFunction(error)) friendCodesOn = false;
        else console.error('Could not load your friend code:', error.message);
        if (fresh) alert(`Could not make a new code: ${error.message}`);
    } else if (appState.user) {
        friendCodesOn = true;
        friendCode = data || '';
    }
    renderFriendCode();
}

function renderFriendCode() {
    document.querySelectorAll('[data-friend-code]').forEach(box => { box.hidden = !friendCode; });
    document.querySelectorAll('[data-friend-code-value]').forEach(el => { el.innerText = friendCode ? showFriendCode(friendCode) : ''; });
    const input = document.getElementById('friend-search-input');
    if (input) input.placeholder = phonesOn ? 'Code or number' : friendCodesOn ? "Friend's code" : "Friend's email";
}

// Friends added with a code, by you or by them. Someone who added you counts as new until you open their chat
async function loadLinkedFriends() {
    const { data, error } = await cloud.rpc('my_friends');
    if (error || !appState.user) return [];
    data.forEach(p => {
        friendProfiles[p.email] = { id: p.id, name: p.name, class: p.class };
        chatPartners.add(p.email);
        chatLog.set(`link-${p.id}`, {
            id: `link-${p.id}`, friend: p.email, mine: p.added_by_me, isNote: true, ts: toTime(p.added_at),
            text: p.added_by_me ? 'You added them as a friend' : 'Added you as a friend'
        });
    });
    if (mergeChatPartners()) saveState();
    return data;
}

// Someone typed your code just now, or you typed theirs on another device
async function friendLinkArrived(row) {
    const friends = await loadLinkedFriends();
    renderFriends();
    if (row.added_by === appState.user?.cloudId) return;
    const friend = friends.find(p => p.id === row.added_by);
    if (friend) alert(`${friend.name || 'A friend'} added you as a friend.`);
}

// Puts someone in your list and opens their chat, so you can say hello
function openNewFriend(person) {
    const email = person.email;
    friendProfiles[email] = { id: person.id, name: person.name, class: person.class };
    if (!appState.friendsList) appState.friendsList = [];
    if (!appState.friendsList.includes(email)) appState.friendsList.push(email);
    saveState();
    openChatFromNotification(email);
}

// add: false only asks whose code it is. Gives back { person } or { problem }
async function askFriendCode(code, add) {
    const { data, error } = await cloud.rpc('add_friend_by_code', { friend_code: code, add });
    if (error) return { problem: isMissingFunction(error) ? "Friend codes aren't switched on yet." : error.message };
    return data?.length ? { person: data[0] } : { problem: 'Nobody has that code. Check it with your friend and try again.' };
}

async function addFriendByCode(code) {
    const { person, problem } = await askFriendCode(code, true);
    if (problem) {
        alert(problem);
        return false;
    }
    await loadLinkedFriends();
    openNewFriend(person);
    alert(`You and ${person.name || 'your friend'} are friends now. Say hello!`);
    return true;
}

// An invite link was opened: remember the code, and tidy the address
function takeFriendLink() {
    const code = cleanFriendCode(new URLSearchParams(location.hash.slice(1)).get('add'));
    if (!code) return;
    try { localStorage.setItem(PENDING_FRIEND_KEY, code); } catch (e) { /* they can still type the code */ }
    history.replaceState(null, '', location.pathname);
    if (appState.user?.cloudId) offerPendingFriend();
    else setTimeout(() => alert('Log in or sign up, and your friend will be waiting for you here.'), 600);
}

// Asks first: opening a link should never add someone by itself
async function offerPendingFriend() {
    const code = localStorage.getItem(PENDING_FRIEND_KEY);
    if (!code || !cloud || !appState.user?.cloudId) return;
    localStorage.removeItem(PENDING_FRIEND_KEY);
    const { person, problem } = await askFriendCode(code, false);
    if (problem) {
        alert(problem.startsWith('Nobody') ? 'That invite link has stopped working. Ask your friend for a new one.' : problem);
        return;
    }
    if (appState.friendsList?.includes(person.email)) {
        openChatFromNotification(person.email);
        return;
    }
    showConfirm(`Add ${person.name || 'this person'}${person.class ? ` (${person.class})` : ''}? You'll both be in each other's Friends list.`,
        () => addFriendByCode(code), { title: 'Add a friend', confirmLabel: 'Add friend', danger: false });
}

// --- Phone numbers (supabase/add-phone-numbers.sql and the verify-phone Edge Function) ---
// You prove a number is yours with a code sent by text. A friend who types it sends you a request, and you're
// friends once you accept. Nobody sees your number or is told if a number is on Procrastinote.
// Nothing of this shows until that file has been run in Supabase.
let phonesOn = false;
let myPhone = ''; // like +919876543210
let friendRequests = []; // { id, name, class }
let phoneBeingChecked = ''; // the number a code was sent to

// 98765 43210, 098765-43210 and +91 98765 43210 are the same number. '' means it isn't an Indian mobile number
function cleanIndianMobile(typed) {
    const match = String(typed || '').replace(/\D/g, '').match(/^(?:0|91)?([6-9]\d{9})$/);
    return match ? `+91${match[1]}` : '';
}
const showPhone = phone => `${phone.slice(3, 8)} ${phone.slice(8)}`;
// No letters and too long for a friend code
const looksLikePhone = typed => /^[\d\s+().-]+$/.test(typed) && typed.replace(/\D/g, '').length > 8;

async function loadMyPhone() {
    const { data, error } = await cloud.rpc('my_phone');
    if (!appState.user) return;
    if (error) {
        if (!isMissingFunction(error)) console.error('Could not load your phone number:', error.message);
        return;
    }
    myPhone = data || '';
    if (!phonesOn) {
        phonesOn = true;
        cloudChannels.push(cloud.channel('my-friend-requests')
            .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'friend_requests' }, friendRequestArrived)
            .subscribe());
    }
    renderMyPhone();
    loadFriendRequests();
}

function renderMyPhone() {
    const box = document.getElementById('my-phone');
    if (!box) return;
    box.hidden = !phonesOn;
    document.getElementById('my-phone-value').innerText = myPhone ? showPhone(myPhone) : '';
    document.getElementById('my-phone-btn').innerText = myPhone ? 'Change' : 'Add';
    renderFriendCode();
}

async function loadFriendRequests() {
    const { data, error } = await cloud.rpc('my_friend_requests');
    if (error || !appState.user) return;
    friendRequests = data || [];
    renderFriendRequests();
    renderFriends();
}

async function friendRequestArrived() {
    await loadFriendRequests();
    const newest = friendRequests[0];
    if (newest) alert(`${newest.name || 'Someone'} wants to be friends. Answer on your Friends page.`);
}

function renderFriendRequests() {
    const list = document.getElementById('friend-requests');
    if (!list) return;
    list.hidden = friendRequests.length === 0;
    list.innerHTML = friendRequests.map(r => `
        <li>
            <p><strong>${escapeHTML(r.name || 'Someone')}</strong>${r.class ? ` (${escapeHTML(r.class)})` : ''} wants to be friends</p>
            <div>
                <button type="button" class="btn primary-btn btn-sm" data-request="${Number(r.id)}" data-accept="yes">Accept</button>
                <button type="button" class="btn secondary-btn btn-sm" data-request="${Number(r.id)}">No</button>
            </div>
        </li>`).join('');
}

async function answerFriendRequest(id, accept) {
    const { data, error } = await cloud.rpc('answer_friend_request', { request_id: id, accept });
    if (error) alert(error.message);
    else if (accept && data?.length) {
        await loadLinkedFriends();
        openNewFriend(data[0]);
        alert(`You and ${data[0].name || 'your friend'} are friends now. Say hello!`);
    }
    await loadFriendRequests();
}

async function askFriendByPhone(typed) {
    if (!cleanIndianMobile(typed)) {
        alert('That isn\'t an Indian mobile number. It should have 10 digits.');
        return false;
    }
    const { error } = await cloud.rpc('ask_friend_by_phone', { typed });
    if (error) {
        alert(error.message);
        return false;
    }
    alert('Done! If your friend has added this number on Procrastinote, they can accept you now.');
    return true;
}

// The dialog has two steps: your number, then the code from the text message
function showPhoneStep(step, problem = '') {
    const onCode = step === 'code';
    document.getElementById('phone-step-number').hidden = onCode;
    document.getElementById('phone-step-code').hidden = !onCode;
    document.getElementById('phone-note').innerText = onCode
        ? `We sent a text message to ${showPhone(phoneBeingChecked)}. It can take a minute.`
        : 'Friends who have your number can find you with it. Nobody can see it here. Only add your own number, and ask a parent first if you\'re under 18.';
    document.getElementById('phone-submit').innerText = onCode ? 'Check' : 'Text me a code';
    document.getElementById('phone-remove').hidden = onCode || !myPhone;
    const error = document.getElementById('phone-error');
    error.innerText = problem;
    error.hidden = !problem;
    document.getElementById(onCode ? 'phone-code' : 'phone-number').focus();
}

function openPhoneDialog() {
    document.getElementById('phone-number').value = '';
    document.getElementById('phone-code').value = '';
    document.getElementById('phone-dialog').showModal();
    showPhoneStep('number');
}

async function submitPhoneDialog() {
    const button = document.getElementById('phone-submit');
    if (button.disabled) return;
    const onCode = !document.getElementById('phone-step-code').hidden;
    const phone = onCode ? phoneBeingChecked : cleanIndianMobile(document.getElementById('phone-number').value);
    if (!phone) return showPhoneStep('number', 'That isn\'t an Indian mobile number. It should have 10 digits.');
    if (!onCode && phone === myPhone) return showPhoneStep('number', 'You\'ve added this number already.');
    button.disabled = true;
    try {
        const body = onCode ? { action: 'check', phone, code: document.getElementById('phone-code').value } : { action: 'send', phone };
        const { data, error } = await cloud.functions.invoke('verify-phone', { body });
        if (error || !data?.ok) {
            showPhoneStep(onCode ? 'code' : 'number', data?.message || 'That didn\'t work just now. Try again in a minute.');
        } else if (!onCode) {
            phoneBeingChecked = phone;
            document.getElementById('phone-code').value = '';
            showPhoneStep('code');
        } else {
            myPhone = phone;
            renderMyPhone();
            document.getElementById('phone-dialog').close();
            alert('Your number is added. Friends can find you with it now.');
        }
    } finally {
        button.disabled = false;
    }
}

document.getElementById('my-phone-btn')?.addEventListener('click', openPhoneDialog);
document.getElementById('phone-form')?.addEventListener('submit', submitPhoneDialog);
document.getElementById('phone-cancel')?.addEventListener('click', () => document.getElementById('phone-dialog').close());
document.getElementById('phone-back')?.addEventListener('click', () => showPhoneStep('number'));
document.getElementById('phone-remove')?.addEventListener('click', () => {
    document.getElementById('phone-dialog').close();
    showConfirm('Remove your number? Friends can\'t find you with it any more. Friends you already have stay.', async () => {
        const { error } = await cloud.rpc('remove_my_phone');
        if (error) return alert(`Could not remove your number: ${error.message}`);
        myPhone = '';
        renderMyPhone();
        alert('Your number is removed.');
    }, { title: 'Remove your number', confirmLabel: 'Remove' });
});
document.getElementById('friend-requests')?.addEventListener('click', async (e) => {
    const button = e.target.closest('[data-request]');
    if (!button) return;
    button.closest('li').querySelectorAll('button').forEach(b => { b.disabled = true; });
    await answerFriendRequest(Number(button.dataset.request), button.dataset.accept === 'yes');
});

function addCloudMessage(row, render) {
    const myEmail = appState.user.email.toLowerCase();
    if (!cloudRooms[row.room_id]) cloudRooms[row.room_id] = [];
    const list = cloudRooms[row.room_id];
    if (list.some(m => m.id === row.id)) return;
    list.push({ id: row.id, sender: row.sender_email, text: row.text, timestamp: toTime(row.created_at) });
    list.sort((a, b) => a.timestamp - b.timestamp);

    const friend = row.member_a === myEmail ? row.member_b : row.member_a;
    logChatRow(row);
    addFriendIfNew(friend);
    if (render) showNewChatRow(friend, row);
}

// A message or file that just arrived (or that you just sent)
function showNewChatRow(friend, row) {
    if (isReadingChat(friend) && chatOpened) chatOpened.at = toTime(row.created_at); // you're watching it arrive, so no "New" line
    renderFriends();
    if (activeChatId && getRoomId(activeChatId) === row.room_id) renderChatWindow();
}

// --- Photos and documents in chat ---
// Files go to the private "shared-files" storage bucket at <sender id>/<receiver id>/<file>,
// with a shared_files row so they show up in the chat (see supabase/add-file-sharing.sql).
const CHAT_FILE_MAX_BYTES = 10 * 1024 * 1024;
const CHAT_FILE_TYPES = {
    png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp',
    pdf: 'application/pdf', txt: 'text/plain',
    doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ppt: 'application/vnd.ms-powerpoint', pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    xls: 'application/vnd.ms-excel', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
};
const signedFileUrls = new Map(); // path -> { url, expires }

const fileExtension = name => (name.match(/\.([a-z0-9]+)$/i)?.[1] || '').toLowerCase();

function formatFileSize(bytes) {
    if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

// How a sent file shows in Notifications ("Sent a file: notes.pdf")
const fileNotificationRow = row => ({
    id: `file-${row.id}`, sender_email: row.sender_email, text: `Sent a file: ${row.file_name}`, created_at: row.created_at
});

function addCloudFile(row, render) {
    if (!cloudRooms[row.room_id]) cloudRooms[row.room_id] = [];
    const list = cloudRooms[row.room_id];
    const id = `file-${row.id}`;
    if (list.some(m => m.id === id)) return;
    list.push({
        id,
        sender: row.sender_email,
        timestamp: toTime(row.created_at),
        file: { path: row.path, name: row.file_name, type: row.mime_type, size: row.size_bytes }
    });
    list.sort((a, b) => a.timestamp - b.timestamp);
    const myEmail = appState.user.email.toLowerCase();
    const friend = row.sender_email === myEmail ? row.recipient_email : row.sender_email;
    logChatRow(row);
    addFriendIfNew(friend);
    if (render) showNewChatRow(friend, row);
}

// Links to private files work for an hour; reuse them until shortly before that
async function getFileUrl(path, downloadName) {
    const key = downloadName ? `${path}#download` : path;
    const cached = signedFileUrls.get(key);
    if (cached && cached.expires > Date.now()) return cached.url;
    const { data, error } = await cloud.storage.from('shared-files')
        .createSignedUrl(path, 3600, downloadName ? { download: downloadName } : undefined);
    if (error) throw error;
    signedFileUrls.set(key, { url: data.signedUrl, expires: Date.now() + 50 * 60 * 1000 });
    return data.signedUrl;
}

function buildChatFile(file) {
    const box = document.createElement('div');
    box.className = 'chat-file';
    if (file.type.startsWith('image/')) {
        const img = document.createElement('img');
        img.className = 'chat-file-image';
        img.alt = file.name;
        getFileUrl(file.path).then(url => { img.src = url; }).catch(() => { img.alt = `${file.name} (couldn't load)`; });
        box.appendChild(img);
    } else {
        const doc = document.createElement('div');
        doc.className = 'chat-file-doc';
        doc.innerHTML = `<span class="chat-file-icon">${escapeHTML((fileExtension(file.name) || 'file').toUpperCase().slice(0, 4))}</span>` +
            `<span class="chat-file-name">${escapeHTML(file.name)}<small>${escapeHTML(formatFileSize(file.size))}</small></span>`;
        box.appendChild(doc);
    }
    const download = document.createElement('button');
    download.type = 'button';
    download.className = 'chat-file-download';
    download.innerText = 'Download';
    download.addEventListener('click', async () => {
        download.disabled = true;
        try {
            const link = document.createElement('a');
            link.href = await getFileUrl(file.path, file.name);
            link.rel = 'noopener';
            link.click();
        } catch (e) {
            alert(`Couldn't download ${file.name}: ${e.message}`);
        }
        download.disabled = false;
    });
    box.appendChild(download);
    if (file.type.startsWith('image/') || file.type === 'application/pdf') box.appendChild(buildChatFileImport(file));
    return box;
}

// --- Import a chat file into the Notebook or Exams ---
// Some devices (like an Xbox) can't pick files from storage, so a photo or PDF a friend sent
// can be used straight from the chat: as a picture in a new note, as text read into a new note,
// as an exam timetable, or as the class timetable.
function buildChatFileImport(file) {
    const wrap = document.createElement('div');
    wrap.className = 'chat-file-import';
    const isImage = file.type.startsWith('image/');
    const options = [
        ...(isImage ? [['picture', 'Add picture to a new note']] : []),
        ['text', 'Get the text into a new note'],
        ['exams', 'Use as an exam timetable'],
        ['timetable', 'Use as my class timetable']
    ];
    wrap.innerHTML = `
        <button type="button" class="chat-file-import-btn" aria-expanded="false">Import ▾</button>
        <div class="chat-file-import-menu" hidden>
            ${options.map(([act, label]) => `<button type="button" data-import="${act}">${label}</button>`).join('')}
        </div>`;
    const toggle = wrap.querySelector('.chat-file-import-btn');
    const menu = wrap.querySelector('.chat-file-import-menu');
    toggle.addEventListener('click', () => {
        menu.hidden = !menu.hidden;
        toggle.setAttribute('aria-expanded', String(!menu.hidden));
    });
    menu.addEventListener('click', async (e) => {
        const choice = e.target.closest('[data-import]')?.dataset.import;
        if (!choice) return;
        menu.hidden = true;
        toggle.disabled = true;
        toggle.innerText = 'Opening...';
        try {
            await importChatFile(file, choice);
        } catch (err) {
            alert(`Couldn't import ${file.name}: ${err.message}`);
        }
        toggle.disabled = false;
        toggle.innerText = 'Import ▾';
    });
    return wrap;
}

// Fetch the shared file (it's private: a short-lived signed link) as a File in the page
async function fetchChatFile(file) {
    const res = await fetch(await getFileUrl(file.path));
    if (!res.ok) throw new Error('the file couldn\'t be opened');
    const blob = await res.blob();
    return new File([blob], file.name, { type: file.type });
}

function newNoteFromImport(title) {
    const id = 'nb_' + Date.now();
    appState.notebooks = appState.notebooks || [];
    appState.notebooks.unshift({ id, title: title.slice(0, 80), content: '', images: [] });
    appState.activeNotebookId = id;
    return appState.notebooks[0];
}

async function importChatFile(file, choice) {
    const local = await fetchChatFile(file);
    const title = file.name.replace(/\.[a-z0-9]+$/i, '');
    if (choice === 'exams') {
        document.querySelector('.dock-item[data-tab="exams"]')?.click();
        readExamTimetableFile(local);
        return;
    }
    if (choice === 'timetable') {
        document.querySelector('.dock-item[data-tab="timetable"]')?.click();
        document.getElementById('setup-step-timetable')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        readTimetablePhoto(local);
        return;
    }
    const note = newNoteFromImport(title);
    saveState();
    document.querySelector('.dock-item[data-tab="notebook"]')?.click();
    if (choice === 'picture') {
        const dataUrl = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = () => reject(new Error('the picture couldn\'t be read'));
            reader.readAsDataURL(local);
        });
        note.images.push(await shrinkImage(dataUrl));
        saveState();
        setNoteStatus(`Added ${file.name} to a new note. Press "Get text" on it to read its writing.`);
    } else if (isPdfFile(local)) {
        openPdfForOcr(local); // pick the pages to read
        setNoteStatus(`Pick which pages of ${file.name} to read, then press "Extract text from these pages".`);
    } else {
        await addTextFromPicture(note, local, file.name);
    }
}

async function sendChatFile(file) {
    if (!file || !activeChatId || !isOnlineAccount()) return;
    const friendEmail = activeChatId.toLowerCase();
    const type = CHAT_FILE_TYPES[fileExtension(file.name)];
    if (!type) {
        alert('You can send photos (PNG, JPG, GIF, WebP), PDF, Word, PowerPoint, Excel and text files.');
        return;
    }
    if (file.size === 0 || file.size > CHAT_FILE_MAX_BYTES) {
        alert(`${file.name} is ${file.size ? formatFileSize(file.size) : 'empty'}. Files can be up to 10 MB.`);
        return;
    }
    const friendId = friendProfiles[friendEmail]?.id;
    if (!friendId) {
        alert(`${getFriendProfile(friendEmail).name} needs an online Procrastinote account before you can send them files.`);
        return;
    }

    const button = document.getElementById('chat-attach-btn');
    button.disabled = true;
    alert(`Sending ${file.name}...`);
    // Storage paths only allow simple characters; the real name is kept in shared_files
    const safeName = file.name.replace(/[^A-Za-z0-9._-]+/g, '_').slice(-80) || `file.${fileExtension(file.name)}`;
    const path = `${appState.user.cloudId}/${friendId}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safeName}`;
    try {
        const upload = await cloud.storage.from('shared-files').upload(path, file, { contentType: type, upsert: false });
        if (upload.error) throw upload.error;
        const { data, error } = await cloud.from('shared_files').insert({
            sender_email: appState.user.email.toLowerCase(),
            recipient_id: friendId,
            recipient_email: friendEmail,
            path,
            file_name: file.name.slice(0, 200),
            mime_type: type,
            size_bytes: file.size
        }).select().single();
        if (error) {
            await cloud.storage.from('shared-files').remove([path]); // don't leave an unlisted file behind
            throw error;
        }
        addCloudFile(data, true);
    } catch (e) {
        alert(/bucket|shared_files|does not exist|PGRST205|42P01/i.test(`${e.code || ''} ${e.message || ''}`)
            ? 'Sending files isn\'t switched on yet: run supabase/add-file-sharing.sql in Supabase first.'
            : `${file.name} wasn't sent: ${e.message}`);
    }
    button.disabled = false;
}

document.getElementById('chat-attach-btn')?.addEventListener('click', () => document.getElementById('chat-file-input')?.click());
document.getElementById('chat-file-input')?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    sendChatFile(file);
});

async function loadCloudRoom(roomId) {
    loadedRooms.add(roomId);
    const { data, error } = await cloud.from('messages')
        .select('*')
        .eq('room_id', roomId)
        .order('created_at', { ascending: true })
        .limit(500);
    if (error) {
        loadedRooms.delete(roomId);
        console.error('Could not load messages:', error.message);
        return;
    }
    if (!cloudRooms[roomId]) cloudRooms[roomId] = [];
    data.forEach(row => addCloudMessage(row, false));
    // Photos and documents sent in this chat (table missing until add-file-sharing.sql is run)
    const files = await cloud.from('shared_files')
        .select('*')
        .eq('room_id', roomId)
        .order('created_at', { ascending: true })
        .limit(200);
    if (!files.error) files.data.forEach(row => addCloudFile(row, false));
    renderFriends();
    if (activeChatId && getRoomId(activeChatId) === roomId) renderChatWindow();
}

// Friends who messaged you show up in your list even if you never added them. This also finds each chat's
// newest message and how many are new
async function loadCloudFriends() {
    const myEmail = appState.user.email.toLowerCase();
    const { data, error } = await cloud.from('messages')
        .select('id, member_a, member_b, sender_email, created_at')
        .order('created_at', { ascending: false })
        .limit(1000);
    if (error) {
        console.error('Could not load chats:', error.message);
        return;
    }
    data.forEach(row => { chatPartners.add(row.member_a === myEmail ? row.member_b : row.member_a); logChatRow(row); });
    if (mergeChatPartners()) saveState();
    fetchFriendProfiles(appState.friendsList);
    const files = await cloud.from('shared_files')
        .select('id, sender_email, recipient_email, file_name, created_at')
        .order('created_at', { ascending: false })
        .limit(200);
    if (!files.error) files.data.forEach(logChatRow);
    // Only the newest message of each chat is shown in the list, so only those words are fetched
    const newest = [...chatSummaries().values()].map(c => c.last).filter(m => m.text === undefined);
    if (newest.length) {
        const words = await cloud.from('messages').select('id, text').in('id', newest.map(m => m.id));
        if (!words.error) words.data.forEach(row => { const m = chatLog.get(row.id); if (m) m.text = row.text; });
    }
    await loadLinkedFriends();
    if (!appState.user) return; // logged out while this was loading
    chatLogReady = true;
    startCountingChats();
    renderFriends();
}

function startCloudChat() {
    if (!cloud || !appState.user?.cloudId || cloudChannels.length) return;

    // Database security rules make sure we only receive messages from our own rooms
    const messagesChannel = cloud.channel('my-messages')
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' },
            payload => {
                addCloudMessage(payload.new, true);
                addFriendNotification(payload.new);
            })
        .subscribe();

    // Presence shares only your account ID while the app is open, not your email
    const presenceChannel = cloud.channel('online-users', {
        config: { presence: { key: appState.user.cloudId } }
    });
    presenceChannel
        .on('presence', { event: 'sync' }, () => {
            onlineUserIds = new Set(Object.keys(presenceChannel.presenceState()));
            renderFriends();
            renderChatHeaderStatus();
        })
        .subscribe(status => {
            if (status === 'SUBSCRIBED') presenceChannel.track({ online_at: new Date().toISOString() });
        });

    // Notes shared with you appear (and disappear when dismissed on another device) instantly
    const sharedNotesChannel = cloud.channel('my-shared-notes')
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'shared_notes' },
            payload => addSharedNote(payload.new))
        .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'shared_notes' },
            payload => removeSharedNote(payload.old?.id))
        .subscribe();

    // Photos and documents sent in chat appear instantly
    const filesChannel = cloud.channel('my-shared-files')
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'shared_files' },
            payload => {
                addCloudFile(payload.new, true);
                addFriendNotification(fileNotificationRow(payload.new));
            })
        .subscribe();

    // Someone used your friend code: they appear in your list instantly
    const friendsChannel = cloud.channel('my-friend-links')
        .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'friend_links' },
            payload => friendLinkArrived(payload.new))
        .subscribe();

    cloudChannels = [messagesChannel, presenceChannel, sharedNotesChannel, filesChannel, friendsChannel];
    loadFriendCode();
    loadMyPhone();
    loadCloudFriends().then(offerPendingFriend);
    loadFriendNotifications();
    loadSharedNotes();

    window.Classes?.start(); // class chats, homework and approvals (classes.js)
}

function stopCloudChat() {
    cloudChannels.forEach(channel => cloud.removeChannel(channel));
    cloudChannels = [];
    cloudRooms = {};
    chatPartners.clear(); // the next account on this device has its own
    chatLog.clear();
    renderChatCounts(0);
    chatLogReady = false;
    chatOpened = null;
    chatCategoryPicked = false;
    activeChatId = null;
    friendCode = '';
    phonesOn = false;
    myPhone = '';
    friendRequests = [];
    renderMyPhone();
    renderFriendRequests();
    loadedRooms = new Set();
    friendProfiles = {};
    onlineUserIds = new Set();
    friendNotifications = [];
    sharedNotes = [];
    window.Classes?.stop();
    renderNotifications();
    renderSharedNotes();
}

// --- Notifications: new messages from friends + "What's new" (updates.js) ---
// What each person has already seen:
// { messagesSeenAt / sharedSeenAt / classSeenAt: time of the newest friend message / shared note /
//   class event seen, updatesSeen: [update ids], clearedAt: when Messages was last cleared,
//   chatsSeen: { friend's email: time of their newest message you've read }, chatsFrom: see startCountingChats }
// It's kept with the account (appState.notifSeen, synced like the planner), so seeing something on
// one device counts on all of them, and on this device as a backup. Each time only ever moves
// forward, so nothing seen can come back as new.
const NOTIF_MESSAGE_LIMIT = 20;
const NOTIF_TIMES = ['messagesSeenAt', 'sharedSeenAt', 'classSeenAt', 'clearedAt', 'chatsFrom'];

function notifStorageKey() {
    return `procrastinote_notifications_${(appState.user?.email || '').toLowerCase()}`;
}

// The later of two "seen" records (a broken time counts as 0, never as "nothing seen")
function mergeNotifSeen(a, b) {
    const time = v => (Number.isFinite(v) ? v : 0);
    const merged = {};
    NOTIF_TIMES.forEach(k => { merged[k] = Math.max(time(a?.[k]), time(b?.[k])); });
    merged.updatesSeen = [...new Set([...(Array.isArray(a?.updatesSeen) ? a.updatesSeen : []),
        ...(Array.isArray(b?.updatesSeen) ? b.updatesSeen : [])])];
    merged.chatsSeen = {};
    [...new Set([...Object.keys(a?.chatsSeen || {}), ...Object.keys(b?.chatsSeen || {})])].sort()
        .forEach(k => { merged.chatsSeen[k] = Math.max(time(a?.chatsSeen?.[k]), time(b?.chatsSeen?.[k])); });
    return merged;
}

function getNotifSeen() {
    let local = {};
    try {
        local = JSON.parse(localStorage.getItem(notifStorageKey())) || {};
    } catch (e) { /* blocked or broken: the account's copy still counts */ }
    return mergeNotifSeen(local, appState.notifSeen);
}

function setNotifSeen(seen) {
    const merged = mergeNotifSeen(getNotifSeen(), seen);
    try {
        localStorage.setItem(notifStorageKey(), JSON.stringify(merged));
    } catch (e) { /* storage full or blocked: the account's copy still counts */ }
    if (JSON.stringify(merged) === JSON.stringify(mergeNotifSeen(appState.notifSeen, {}))) return;
    // Save with the account (without redrawing every page, as saveState would)
    appState.notifSeen = merged;
    const email = appState.user?.email?.toLowerCase();
    if (email && allUsers[email]) {
        allUsers[email].data = { ...(allUsers[email].data || {}), notifSeen: merged };
        try { localStorage.setItem(USERS_KEY, JSON.stringify(allUsers)); } catch (e) { /* full */ }
        schedulePlannerSync();
    }
}

// Messages clear themselves each day: ones you've seen from before today aren't listed, and
// "Clear" hides everything up to now. Unread ones always show. (The chats keep everything.)
function startOfToday() {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d.getTime();
}

function showInMessages(ts, seenAt, seen) {
    if (!Number.isFinite(ts)) return false;
    if (ts <= (seen.clearedAt || 0)) return false;
    return ts > seenAt || ts >= startOfToday();
}

// Every note needs an id to be remembered as read. One without it would come back as new forever, so it gets one here
const appUpdates = () => (Array.isArray(window.PROCRASTINOTE_UPDATES) ? window.PROCRASTINOTE_UPDATES : [])
    .map(u => (u.id ? u : { ...u, id: `${u.date} ${u.title}` }));

async function loadFriendNotifications() {
    if (!cloud || !appState.user?.cloudId) return;
    const myEmail = appState.user.email.toLowerCase();
    const { data, error } = await cloud.from('messages')
        .select('id, sender_email, text, created_at')
        .neq('sender_email', myEmail)
        .order('created_at', { ascending: false })
        .limit(NOTIF_MESSAGE_LIMIT);
    if (error) {
        console.error('Could not load notifications:', error.message);
        return;
    }
    // Files friends sent you count as messages too
    const files = await cloud.from('shared_files')
        .select('*')
        .eq('recipient_email', myEmail)
        .order('created_at', { ascending: false })
        .limit(NOTIF_MESSAGE_LIMIT);
    const rows = data.concat(files.error ? [] : files.data.map(fileNotificationRow));
    friendNotifications = rows
        .map(row => ({ id: row.id, sender: row.sender_email, text: row.text, timestamp: toTime(row.created_at) }))
        .sort((a, b) => b.timestamp - a.timestamp)
        .slice(0, NOTIF_MESSAGE_LIMIT);
    renderNotifications();
}

function addFriendNotification(row) {
    const myEmail = appState.user?.email?.toLowerCase();
    if (!myEmail || row.sender_email === myEmail) return;
    if (friendNotifications.some(n => n.id === row.id)) return;
    const note = { id: row.id, sender: row.sender_email, text: row.text, timestamp: toTime(row.created_at) };
    friendNotifications.unshift(note);
    friendNotifications = friendNotifications.slice(0, NOTIF_MESSAGE_LIMIT);

    // Already reading that chat: it has just been marked as read (see markChatRead)
    if (!isReadingChat(note.sender)) {
        showPhoneNotification('friends', {
            title: getFriendProfile(note.sender).name,
            body: note.text,
            url: `/#open=chat&with=${encodeURIComponent(note.sender)}`,
            tag: `chat-${note.sender}`
        });
    }
    renderNotifications();
}

// A friend's message is seen once you've opened Messages or their chat
const friendNoteSeenAt = (note, seen) => Math.max(seen.messagesSeenAt, seen.chatsSeen[note.sender] || 0);

function timeAgo(timestamp) {
    const minutes = Math.round((Date.now() - timestamp) / 60000);
    if (minutes < 1) return 'just now';
    if (minutes < 60) return `${minutes} min ago`;
    const hours = Math.round(minutes / 60);
    if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`;
    return new Date(timestamp).toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
}

function formatUpdateDate(dateString) {
    const [y, m, d] = dateString.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' });
}

// `seenOverride` keeps unread highlights visible while the panel is open
// Two buttons on the dashboard: Messages (classes, friends, shared notes) and Updates (What's new)
const NOTIF_PANELS = {
    messages: { button: 'btn-messages', panel: 'msg-panel', badge: 'msg-badge', label: 'Messages' },
    updates: { button: 'btn-updates', panel: 'updates-panel', badge: 'updates-badge', label: 'Updates' }
};
let notifSeenWhileOpen = null; // what was seen before the open panel, so its new items stay highlighted

function setNotifBadge(kind, count) {
    const { badge, button, label } = NOTIF_PANELS[kind];
    const el = document.getElementById(badge);
    if (!el) return;
    el.hidden = count === 0;
    el.innerText = count > 9 ? '9+' : String(count);
    document.getElementById(button)?.setAttribute('aria-label', count ? `${label}, ${count} new` : label);
}

function renderNotifications(seenOverride) {
    const messagesEl = document.getElementById('notif-messages');
    const updatesEl = document.getElementById('notif-updates');
    if (!messagesEl || !updatesEl) return;

    const seen = seenOverride || notifSeenWhileOpen || getNotifSeen();
    const updates = appUpdates();
    const classItems = window.Classes ? Classes.notificationItems() : [];

    const badgeSeen = getNotifSeen();
    setNotifBadge('messages', friendNotifications.filter(n => n.timestamp > friendNoteSeenAt(n, badgeSeen)).length +
        sharedNotes.filter(n => n.timestamp > badgeSeen.sharedSeenAt).length +
        classItems.filter(n => n.ts > badgeSeen.classSeenAt).length);
    setNotifBadge('updates', updates.filter(u => !badgeSeen.updatesSeen.includes(u.id)).length);

    // Only today's messages and unread ones are listed (see showInMessages)
    const shownFriends = friendNotifications.filter(n => showInMessages(n.timestamp, friendNoteSeenAt(n, seen), badgeSeen));
    const shownShared = sharedNotes.filter(n => showInMessages(n.timestamp, seen.sharedSeenAt, badgeSeen));
    const shownClass = classItems.filter(n => showInMessages(n.ts, seen.classSeenAt, badgeSeen));

    const classTitle = document.getElementById('notif-classes-title');
    const classList = document.getElementById('notif-classes');
    if (window.Classes && classTitle && classList) {
        Classes.renderNotificationList(classList, classTitle, seen.classSeenAt, item => showInMessages(item.ts, seen.classSeenAt, badgeSeen));
    }

    const clearBtn = document.getElementById('notif-clear');
    const caughtUp = document.getElementById('notif-caught-up');
    const nothingShown = !shownFriends.length && !shownShared.length && !shownClass.length;
    if (clearBtn) clearBtn.hidden = nothingShown;
    if (caughtUp) caughtUp.hidden = !nothingShown || !(cloud && appState.user?.cloudId);

    const friendsTitle = document.getElementById('notif-friends-title');
    messagesEl.innerHTML = '';
    if (!cloud || !appState.user?.cloudId) {
        messagesEl.innerHTML = '<li class="notif-empty">Log in to an online account to get messages from friends.</li>';
        if (friendsTitle) friendsTitle.hidden = false;
    } else if (shownFriends.length === 0) {
        if (friendsTitle) friendsTitle.hidden = true;
    } else {
        if (friendsTitle) friendsTitle.hidden = false;
        shownFriends.forEach(note => {
            const li = document.createElement('li');
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'notif-item' + (note.timestamp > friendNoteSeenAt(note, seen) ? ' unread' : '');
            const preview = note.text.length > 90 ? note.text.slice(0, 90) + '...' : note.text;
            btn.innerHTML = `<strong>${escapeHTML(getFriendProfile(note.sender).name)}</strong>: ${escapeHTML(preview)}` +
                `<span class="notif-item-time">${escapeHTML(timeAgo(note.timestamp))}</span>`;
            btn.addEventListener('click', () => openChatFromNotification(note.sender));
            li.appendChild(btn);
            messagesEl.appendChild(li);
        });
    }

    const sharedTitle = document.getElementById('notif-shared-title');
    const sharedEl = document.getElementById('notif-shared');
    if (sharedTitle && sharedEl) {
        sharedTitle.hidden = sharedEl.hidden = shownShared.length === 0;
        sharedEl.innerHTML = '';
        shownShared.forEach(note => {
            const li = document.createElement('li');
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'notif-item' + (note.timestamp > seen.sharedSeenAt ? ' unread' : '');
            btn.innerHTML = `<strong>${escapeHTML(getFriendProfile(note.sender).name)}</strong> shared a note: ${escapeHTML(note.title || 'Untitled note')}` +
                `<span class="notif-item-time">${escapeHTML(timeAgo(note.timestamp))}</span>`;
            btn.addEventListener('click', openSharedNotes);
            li.appendChild(btn);
            sharedEl.appendChild(li);
        });
    }

    updatesEl.innerHTML = '';
    if (updates.length === 0) {
        updatesEl.innerHTML = '<li class="notif-empty">No updates yet.</li>';
    }
    updates.forEach(update => {
        const li = document.createElement('li');
        li.className = 'notif-item' + (seen.updatesSeen.includes(update.id) ? '' : ' unread');
        li.innerHTML = `<strong>${escapeHTML(update.title)}</strong><br>${escapeHTML(update.text)}` +
            `<span class="notif-item-time">${escapeHTML(formatUpdateDate(update.date))}</span>`;
        updatesEl.appendChild(li);
    });
}

// kind: 'messages' or 'updates'. What that panel shows now counts as seen; its new items stay
// highlighted until it closes.
function openNotifications(kind = 'messages') {
    closeNotifications();
    const before = getNotifSeen();
    const after = { ...before };
    const newest = (start, times) => Math.max(start, ...times.filter(Number.isFinite));
    if (kind === 'messages') {
        after.messagesSeenAt = newest(before.messagesSeenAt, friendNotifications.map(n => n.timestamp));
        after.sharedSeenAt = newest(before.sharedSeenAt, sharedNotes.map(n => n.timestamp));
        after.classSeenAt = newest(before.classSeenAt, window.Classes ? Classes.notificationItems().map(n => n.ts) : []);
    } else {
        after.updatesSeen = appUpdates().map(u => u.id);
    }
    setNotifSeen(after);
    notifSeenWhileOpen = before;
    renderNotifications();
    document.getElementById(NOTIF_PANELS[kind].panel).hidden = false;
    document.getElementById(NOTIF_PANELS[kind].button).setAttribute('aria-expanded', 'true');
}

function closeNotifications() {
    let wasOpen = false;
    Object.values(NOTIF_PANELS).forEach(({ panel, button }) => {
        const el = document.getElementById(panel);
        if (!el || el.hidden) return;
        el.hidden = true;
        document.getElementById(button)?.setAttribute('aria-expanded', 'false');
        wasOpen = true;
    });
    if (!wasOpen) return;
    notifSeenWhileOpen = null;
    renderNotifications();
}

function openChatFromNotification(email) {
    closeNotifications();
    document.querySelector('.dock-item[data-tab="friends"]')?.click();
    document.querySelector('.friends-cat-tab[data-category="humans"]')?.click();
    activeChatId = email;
    renderFriends();
    renderChatWindow();
}

Object.entries(NOTIF_PANELS).forEach(([kind, { button, panel }]) => {
    document.getElementById(button)?.addEventListener('click', (e) => {
        e.stopPropagation();
        if (document.getElementById(panel).hidden) openNotifications(kind);
        else closeNotifications();
    });
});
document.querySelectorAll('[data-notif-close]').forEach(btn => btn.addEventListener('click', closeNotifications));
// Clear: everything up to now is seen and leaves the list (the chats keep it all)
document.getElementById('notif-clear')?.addEventListener('click', (e) => {
    e.stopPropagation();
    const now = Date.now();
    setNotifSeen({ messagesSeenAt: now, sharedSeenAt: now, classSeenAt: now, clearedAt: now });
    notifSeenWhileOpen = getNotifSeen();
    renderNotifications();
    renderFriends(); // the counts beside each friend go too
});
document.addEventListener('click', (e) => {
    if (!e.target.closest('.notif-wrap')) closeNotifications();
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNotifications();
});

// --- Sharing notes with friends ---
// Sharing sends a COPY of a note through Supabase (table shared_notes, see supabase/setup.sql).
// The friend sees it under "Shared with me" in Notebook and can save it to their notes or dismiss it.
// Pictures uploaded from the device stay behind (too big for the free plan); picture links are sent.
const SHARE_MAX_CHARS = 100000;

const isOnlineAccount = () => !!(cloud && appState.user?.cloudId);

const sharedNoteFromRow = row => ({
    id: row.id,
    sender: row.sender_email,
    title: row.title,
    content: row.content,
    images: Array.isArray(row.images) ? row.images.filter(src => /^https?:\/\//i.test(src)) : [],
    timestamp: toTime(row.created_at)
});

// The table exists only after add-note-sharing.sql was run in Supabase
const isMissingTableError = error => /shared_notes|does not exist|PGRST205|42P01/i.test(`${error?.code || ''} ${error?.message || ''}`);

async function loadSharedNotes() {
    if (!isOnlineAccount()) return;
    const myEmail = appState.user.email.toLowerCase();
    const { data, error } = await cloud.from('shared_notes')
        .select('*')
        .eq('recipient_email', myEmail)
        .order('created_at', { ascending: false })
        .limit(50);
    if (error) {
        console.error('Could not load shared notes:', error.message);
        return;
    }
    sharedNotes = data.map(sharedNoteFromRow);
    renderSharedNotes();
    renderNotifications();
}

function addSharedNote(row) {
    if (!row || row.recipient_email !== appState.user?.email?.toLowerCase()) return;
    if (sharedNotes.some(n => n.id === row.id)) return;
    sharedNotes.unshift(sharedNoteFromRow(row));
    renderSharedNotes();
    renderNotifications();
    showPhoneNotification('friends', {
        title: `${getFriendProfile(row.sender_email).name} shared a note`,
        body: row.title || 'Untitled note',
        url: '/#open=notes',
        tag: 'shared-notes'
    });
}

function removeSharedNote(id) {
    if (id === undefined || !sharedNotes.some(n => n.id === id)) return;
    sharedNotes = sharedNotes.filter(n => n.id !== id);
    renderSharedNotes();
    renderNotifications();
}

async function deleteSharedNote(id) {
    const { error } = await cloud.from('shared_notes').delete().eq('id', id);
    if (error) {
        alert(`Couldn't remove that shared note: ${error.message}`);
        return false;
    }
    removeSharedNote(id);
    return true;
}

function saveSharedNoteToMyNotes(id) {
    const shared = sharedNotes.find(n => n.id === id);
    if (!shared) return;
    const from = getFriendProfile(shared.sender).name;
    const newId = 'nb_' + Date.now();
    if (!appState.notebooks) appState.notebooks = [];
    appState.notebooks.unshift({
        id: newId,
        title: `${shared.title || 'Untitled note'} (from ${from})`,
        content: shared.content || '',
        images: shared.images
    });
    appState.activeNotebookId = newId;
    saveState();
    deleteSharedNote(id); // it's in your notes now, so it leaves "Shared with me"
    alert(`Saved "${shared.title || 'Untitled note'}" to your notes.`);
}

function renderSharedNotes() {
    const section = document.getElementById('shared-notes-section');
    const list = document.getElementById('shared-notes-list');
    if (!section || !list) return;
    section.hidden = !isOnlineAccount() || sharedNotes.length === 0;
    list.innerHTML = '';
    sharedNotes.forEach(note => {
        const li = document.createElement('li');
        li.className = 'shared-note-item';
        li.innerHTML = `
            <div class="shared-note-info">
                ${escapeHTML(note.title || 'Untitled note')}
                <small>From ${escapeHTML(getFriendProfile(note.sender).name)} · ${escapeHTML(timeAgo(note.timestamp))}</small>
            </div>
            <div class="shared-note-buttons">
                <button type="button" class="btn primary-btn btn-sm" data-action="save">Save to my notes</button>
                <button type="button" class="btn secondary-btn btn-sm" data-action="dismiss">Dismiss</button>
            </div>
        `;
        li.querySelector('[data-action="save"]').addEventListener('click', () => saveSharedNoteToMyNotes(note.id));
        li.querySelector('[data-action="dismiss"]').addEventListener('click', () => {
            showConfirm(`Dismiss "${note.title || 'Untitled note'}"? It won't be saved to your notes.`, () => deleteSharedNote(note.id));
        });
        list.appendChild(li);
    });
}

function openSharedNotes() {
    closeNotifications();
    document.querySelector('.dock-item[data-tab="notebook"]')?.click();
    setTimeout(() => document.getElementById('shared-notes-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 200);
}

function renderSharePanel() {
    const list = document.getElementById('share-friend-list');
    if (!list) return;
    list.innerHTML = '';
    const friends = (appState.friendsList || []).filter(email => email.toLowerCase() !== appState.user?.email?.toLowerCase());
    if (!isOnlineAccount()) {
        list.innerHTML = '<li class="share-empty">Log in to an online account to share notes.</li>';
        return;
    }
    if (friends.length === 0) {
        list.innerHTML = '<li class="share-empty">Add friends on the Friends page first, then share your notes with them.</li>';
        return;
    }
    friends.forEach(email => {
        const profile = getFriendProfile(email);
        const li = document.createElement('li');
        li.innerHTML = `
            <div class="share-friend-name">${escapeHTML(profile.name)}${profile.class ? `<small>${escapeHTML(profile.class)}</small>` : ''}</div>
            <button type="button" class="btn primary-btn btn-sm">Send</button>
        `;
        const button = li.querySelector('button');
        button.addEventListener('click', () => shareActiveNoteWith(email, button));
        list.appendChild(li);
    });
}

async function shareActiveNoteWith(email, button) {
    const note = appState.notebooks.find(n => n.id === appState.activeNotebookId);
    if (!note || !isOnlineAccount()) return;
    const content = note.content || '';
    if (content.length > SHARE_MAX_CHARS) {
        alert(`This note is too long to share (over ${SHARE_MAX_CHARS.toLocaleString()} characters). Split it into smaller notes first.`);
        return;
    }
    const allImages = note.images || [];
    const images = allImages.filter(src => /^https?:\/\//i.test(src)).slice(0, 20);
    const title = (note.title || 'Untitled note').slice(0, 200);
    const name = getFriendProfile(email).name;

    button.disabled = true;
    button.innerText = 'Sending...';
    const { error } = await cloud.from('shared_notes').insert({
        sender_email: appState.user.email.toLowerCase(),
        recipient_email: email.toLowerCase(),
        title,
        content,
        images
    });
    if (error) {
        button.disabled = false;
        button.innerText = 'Send';
        alert(isMissingTableError(error)
            ? 'Sharing isn\'t switched on yet: run supabase/add-note-sharing.sql in Supabase first.'
            : `Couldn't share the note: ${error.message}`);
        return;
    }
    button.innerText = 'Sent';
    const left = allImages.length - images.length;
    alert(`Sent "${title}" to ${name}.` + (left ? ` ${left} picture${left === 1 ? '' : 's'} uploaded from your device stayed behind.` : ''));
}

function closeSharePanel() {
    const panel = document.getElementById('share-panel');
    if (!panel || panel.hidden) return;
    panel.hidden = true;
    document.getElementById('btn-share-notebook')?.setAttribute('aria-expanded', 'false');
}

document.getElementById('btn-share-notebook')?.addEventListener('click', (e) => {
    e.stopPropagation();
    const panel = document.getElementById('share-panel');
    if (!panel.hidden) return closeSharePanel();
    renderSharePanel();
    panel.style.transform = '';
    panel.hidden = false;
    e.currentTarget.setAttribute('aria-expanded', 'true');
    // On narrow phones keep the panel inside the note area, which cuts off anything outside it
    const area = panel.closest('#notebook-active-view')?.getBoundingClientRect();
    const minLeft = Math.max(8, area ? area.left : 0);
    const maxRight = Math.min(window.innerWidth - 8, area ? area.right : window.innerWidth);
    panel.style.maxWidth = `${maxRight - minLeft}px`;
    const rect = panel.getBoundingClientRect();
    const shift = rect.left < minLeft ? minLeft - rect.left : Math.min(0, maxRight - rect.right);
    if (shift) panel.style.transform = `translateX(${shift}px)`;
});
document.addEventListener('click', (e) => {
    if (!e.target.closest('.share-wrap')) closeSharePanel();
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSharePanel();
});

// --- Phone notifications ---
// sw.js (the background helper) shows them. They're sent two ways:
// 1. While Procrastinote is open but not on screen (another tab or app): showPhoneNotification
//    is called when a friend message, file, shared note or class update arrives.
// 2. When Procrastinote is closed: Supabase sends a push message. That needs pushPublicKey in
//    supabase-config.js, supabase/add-push-notifications.sql and the send-push Edge Function
//    (SUPABASE_SETUP.md, section 10). Until then only way 1 works.
const PUSH_SUPPORTED = 'serviceWorker' in navigator && 'Notification' in window;
const PUSH_PUBLIC_KEY = (window.PROCRASTINOTE_SUPABASE?.pushPublicKey || '').trim();
const IS_IOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
const IS_INSTALLED_APP = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const DEFAULT_PUSH_PREFS = { enabled: false, closedToo: false, friends: true, classes: true, homework: true, reminderTime: '18:00' };

// Saved per account on this device; the Supabase copy (for closed-app pushes) is per phone
const pushPrefsKey = () => `procrastinote_push_${(appState.user?.email || 'guest').toLowerCase()}`;

function getPushPrefs() {
    try {
        return { ...DEFAULT_PUSH_PREFS, ...JSON.parse(localStorage.getItem(pushPrefsKey()) || '{}') };
    } catch (e) {
        return { ...DEFAULT_PUSH_PREFS };
    }
}

function savePushPrefs(prefs) {
    try { localStorage.setItem(pushPrefsKey(), JSON.stringify(prefs)); } catch (e) { /* storage blocked */ }
}

function readPushPrefsFromForm() {
    return {
        friends: document.getElementById('push-pref-friends').checked,
        classes: document.getElementById('push-pref-classes').checked,
        homework: document.getElementById('push-pref-homework').checked,
        reminderTime: document.getElementById('push-reminder-time').value || '18:00'
    };
}

// kind: 'friends' | 'classes' | 'test'. url opens that page when the notification is tapped.
function showPhoneNotification(kind, { title, body, url, tag }, force = false) {
    if (!PUSH_SUPPORTED || !swRegistration || Notification.permission !== 'granted') return;
    if (!force) {
        const prefs = getPushPrefs();
        if (!prefs.enabled || prefs[kind] === false) return;
        if (!document.hidden) return;   // they can already see it on screen
        if (prefs.closedToo) return;    // Supabase sends this one too: don't show it twice
    }
    swRegistration.showNotification(title, {
        body: String(body || '').slice(0, 180),
        icon: 'icon-192.png',
        badge: 'icon-maskable-192.png',
        tag,
        data: { url: url || '/' }
    }).catch(err => console.error('Could not show a notification:', err.message));
}

// Tapping a notification opens /#open=chat&with=<email>, /#open=notes or /#open=<dock page>
function openFromNotificationLink(url) {
    const params = new URLSearchParams(new URL(url, location.origin).hash.slice(1));
    const open = params.get('open');
    if (!open || !appState.user) return;
    if (open === 'chat' && params.get('with')) openChatFromNotification(params.get('with'));
    else if (open === 'notes') openSharedNotes();
    else document.querySelector(`.dock-item[data-tab="${open}"]`)?.click();
    history.replaceState(null, '', location.pathname);
}

const urlBase64ToUint8Array = text => {
    const base64 = (text + '='.repeat((4 - text.length % 4) % 4)).replace(/-/g, '+').replace(/_/g, '/');
    return Uint8Array.from(atob(base64), c => c.charCodeAt(0));
};

// Push (closed-app) subscription for this phone, saved in Supabase. Returns true when it worked.
async function syncPushSubscription(prefs) {
    if (!PUSH_PUBLIC_KEY || !isOnlineAccount() || !swRegistration || !('PushManager' in window)) return false;
    try {
        const subscription = (await swRegistration.pushManager.getSubscription()) ||
            await swRegistration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: urlBase64ToUint8Array(PUSH_PUBLIC_KEY) });
        const { endpoint, keys } = subscription.toJSON();
        const { error } = await cloud.rpc('save_push_subscription', {
            p_endpoint: endpoint,
            p_p256dh: keys.p256dh,
            p_auth: keys.auth,
            p_prefs: { friends: prefs.friends, classes: prefs.classes, homework: prefs.homework, reminderTime: prefs.reminderTime },
            p_timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Kolkata'
        });
        if (error) throw error;
        return true;
    } catch (e) {
        console.error('Closed-app notifications are not available yet:', e.message);
        return false;
    }
}

async function removePushSubscription() {
    try {
        const subscription = await swRegistration?.pushManager?.getSubscription();
        if (!subscription) return;
        if (isOnlineAccount()) await cloud.rpc('remove_push_subscription', { p_endpoint: subscription.endpoint });
        await subscription.unsubscribe();
    } catch (e) {
        console.error('Could not remove the push subscription:', e.message);
    }
}

function renderPushSettings() {
    const status = document.getElementById('push-status');
    if (!status) return;
    const hint = document.getElementById('push-hint');
    const options = document.getElementById('push-options');
    const enableBtn = document.getElementById('btn-push-enable');
    const testBtn = document.getElementById('btn-push-test');
    const disableBtn = document.getElementById('btn-push-disable');
    const prefs = getPushPrefs();
    const showHint = text => { hint.innerText = text; hint.hidden = !text; };

    document.getElementById('push-pref-friends').checked = prefs.friends;
    document.getElementById('push-pref-classes').checked = prefs.classes;
    document.getElementById('push-pref-homework').checked = prefs.homework;
    document.getElementById('push-reminder-time').value = prefs.reminderTime;
    document.getElementById('push-reminder-time').disabled = !prefs.homework;

    if (!PUSH_SUPPORTED) {
        status.innerText = 'This browser can\'t show notifications. Try Google Chrome.';
        options.hidden = enableBtn.hidden = testBtn.hidden = disableBtn.hidden = true;
        showHint('');
        return;
    }
    options.hidden = false;
    const on = prefs.enabled && Notification.permission === 'granted';
    enableBtn.hidden = on;
    testBtn.hidden = disableBtn.hidden = !on;
    enableBtn.disabled = IS_IOS && !IS_INSTALLED_APP;

    if (IS_IOS && !IS_INSTALLED_APP) {
        status.innerText = 'Get a notification for new messages, class homework and homework due tomorrow.';
        showHint('On iPhone or iPad, add Procrastinote to your Home Screen first: tap Share, then "Add to Home Screen". Open it from there and turn notifications on.');
    } else if (Notification.permission === 'denied') {
        status.innerText = 'Notifications are blocked for this site.';
        showHint('To allow them, open your browser\'s site settings for Procrastinote (the lock or ⓘ next to the address), set Notifications to Allow, then reload.');
    } else if (on && prefs.closedToo) {
        status.innerText = 'On. You\'ll get notifications even when Procrastinote is closed.';
        showHint('');
    } else if (on) {
        status.innerText = 'On while Procrastinote is open in the background (another tab or app).';
        showHint(PUSH_PUBLIC_KEY && isOnlineAccount()
            ? 'Couldn\'t set up notifications for when Procrastinote is closed. Tap "Turn off", then turn them on again to retry.'
            : 'Log in with an online account to also get notifications when Procrastinote is closed, and the homework reminder.');
    } else {
        status.innerText = 'Get a notification for new messages, class homework and homework due tomorrow.';
        showHint(!IS_INSTALLED_APP && /Android/i.test(navigator.userAgent)
            ? 'Tip: in Chrome, tap ⋮ then "Add to Home screen" to use Procrastinote like an app.' : '');
    }
}

document.getElementById('btn-push-enable')?.addEventListener('click', async () => {
    if (!PUSH_SUPPORTED) return;
    const permission = await Notification.requestPermission();
    const prefs = { ...getPushPrefs(), ...readPushPrefsFromForm(), enabled: permission === 'granted' };
    if (prefs.enabled) prefs.closedToo = await syncPushSubscription(prefs);
    savePushPrefs(prefs);
    renderPushSettings();
    if (prefs.enabled) showPhoneNotification('test', { title: 'Procrastinote', body: 'Notifications are on.', tag: 'push-test' }, true);
});

document.getElementById('btn-push-disable')?.addEventListener('click', async () => {
    await removePushSubscription();
    savePushPrefs({ ...getPushPrefs(), enabled: false, closedToo: false });
    renderPushSettings();
});

document.getElementById('btn-push-test')?.addEventListener('click', () => {
    showPhoneNotification('test', { title: 'Procrastinote', body: 'This is a test notification.', tag: 'push-test' }, true);
});

// Changing a choice saves it here and (if set up) in Supabase
['push-pref-friends', 'push-pref-classes', 'push-pref-homework', 'push-reminder-time'].forEach(id => {
    document.getElementById(id)?.addEventListener('change', async () => {
        const prefs = { ...getPushPrefs(), ...readPushPrefsFromForm() };
        savePushPrefs(prefs);
        renderPushSettings();
        if (prefs.enabled && prefs.closedToo) await syncPushSubscription(prefs);
    });
});

// The helper (sw.js) is registered on every browser that has service workers, not only those
// with notifications: browsers also need it to offer installing Procrastinote as an app
if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js')
        .then(async registration => {
            swRegistration = registration;
            if (!PUSH_SUPPORTED) return;
            // Turned on before closed-app notifications existed (or the save failed): try again now
            const prefs = getPushPrefs();
            if (prefs.enabled && !prefs.closedToo && Notification.permission === 'granted' && await syncPushSubscription(prefs)) {
                savePushPrefs({ ...prefs, closedToo: true });
            }
            renderPushSettings();
        })
        .catch(err => console.error('Could not start the notification helper:', err.message));
    navigator.serviceWorker.addEventListener('message', (e) => {
        if (e.data?.type === 'open-from-notification') openFromNotificationLink(e.data.url);
    });
}

// --- Install Procrastinote as an app ---
// Chrome, Edge and Android browsers can install it in one tap (they send "beforeinstallprompt"
// when it's possible; we keep that and show our own button). iPhones and iPads can't be asked
// from the page, so the button shows the "Share > Add to Home Screen" steps instead. Once it's
// installed (or opened from its icon) the buttons go away.
const INSTALL_SNOOZE_KEY = 'pn-install-snooze'; // "Not now" on the dashboard button: hide it for 14 days
let installPrompt = null;
let justInstalled = false;

const isRunningAsApp = () => window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: window-controls-overlay)').matches || navigator.standalone === true;
const isAppleMobile = () => /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); // iPads say they're Macs

// 'app' (opened from its icon), 'installed', 'prompt' (one tap), 'ios', or 'steps' (other browsers)
function installMode() {
    if (isRunningAsApp()) return 'app';
    if (justInstalled) return 'installed';
    if (installPrompt) return 'prompt';
    if (isAppleMobile()) return 'ios';
    return 'steps';
}

function installSnoozed() {
    try {
        return Date.now() < Number(localStorage.getItem(INSTALL_SNOOZE_KEY) || 0);
    } catch (e) {
        return false;
    }
}

function snoozeInstall(days) {
    try { localStorage.setItem(INSTALL_SNOOZE_KEY, String(Date.now() + days * 86400000)); } catch (e) { /* private mode */ }
    renderInstallButtons();
}

function renderInstallButtons() {
    const mode = installMode();
    const dash = document.getElementById('btn-install-app');
    if (dash) dash.hidden = !(mode === 'prompt' || mode === 'ios') || installSnoozed();
    const text = document.getElementById('install-card-text');
    const button = document.getElementById('btn-install-card');
    if (!text || !button) return;
    const messages = {
        app: 'You\'re using the Procrastinote app on this device. It updates by itself.',
        installed: 'Installed! Open Procrastinote from its new icon. It updates by itself.',
        prompt: 'Install Procrastinote on this device: it gets its own icon and opens full screen, like any other app. It\'s free and updates by itself.',
        ios: 'Add Procrastinote to your Home Screen: it gets its own icon, opens full screen, and can send you notifications when it\'s closed. It\'s free and updates by itself.',
        steps: 'Install Procrastinote on this device so it gets its own icon and opens full screen. It\'s free and updates by itself.'
    };
    text.innerText = messages[mode];
    button.hidden = mode === 'app' || mode === 'installed';
    button.innerText = mode === 'prompt' ? 'Install Procrastinote' : 'Show me how';
}

// The steps for this device and browser, when it can't install in one tap
function installSteps() {
    const ua = navigator.userAgent;
    if (isAppleMobile()) {
        const where = /CriOS|EdgiOS|FxiOS/.test(ua) ? 'in the address bar' : (/iPad/.test(ua) || navigator.maxTouchPoints > 1 && !/iPhone/.test(ua) ? 'at the top of the screen' : 'at the bottom of the screen');
        return [
            `Tap the <strong>Share</strong> button (a square with an arrow pointing up) ${where}.`,
            'Scroll down and tap <strong>Add to Home Screen</strong>.',
            'Tap <strong>Add</strong>.'
        ];
    }
    if (/Android/.test(ua)) {
        return [
            'Open your browser\'s menu (<strong>⋮</strong> or <strong>☰</strong>).',
            'Tap <strong>Install app</strong> or <strong>Add to Home screen</strong>.',
            'Tap <strong>Install</strong> (or <strong>Add</strong>).'
        ];
    }
    if (/Firefox/.test(ua)) {
        return [
            'Firefox on computers can\'t install apps from websites.',
            'Open <strong>procrastinote.vercel.app</strong> in <strong>Chrome</strong> or <strong>Edge</strong> and press <strong>Install app</strong> there.'
        ];
    }
    if (/Macintosh/.test(ua) && /Safari/.test(ua) && !/Chrome|Chromium|Edg/.test(ua)) {
        return [
            'In the menu bar, choose <strong>File</strong> then <strong>Add to Dock</strong>.',
            'Click <strong>Add</strong>.'
        ];
    }
    return [
        'Look for the <strong>install</strong> icon at the right end of the address bar (a screen with a down arrow) and click it.',
        'No icon? Open the browser menu (<strong>⋮</strong> or <strong>…</strong>) and choose <strong>Install Procrastinote</strong> (in Edge: <strong>Apps</strong> then <strong>Install this site as an app</strong>).'
    ];
}

async function installApp() {
    const mode = installMode();
    if (mode === 'prompt') {
        const prompt = installPrompt;
        installPrompt = null; // it can only be used once
        prompt.prompt();
        try {
            const { outcome } = await prompt.userChoice;
            if (outcome === 'accepted') justInstalled = true;
        } catch (e) { /* closed */ }
        renderInstallButtons();
        return;
    }
    if (mode === 'app' || mode === 'installed') return;
    document.getElementById('install-steps').innerHTML = installSteps().map(step => `<li>${step}</li>`).join('');
    document.getElementById('install-dialog').showModal();
}

// --- Invite friends ---
// Always the real site, even from a test copy, so the QR code and messages work for friends
const INVITE_URL = 'https://procrastinote.vercel.app/';
// The link adds you as a friend when they open it (they're asked first)
const inviteLink = () => (friendCode ? `${INVITE_URL}#add=${friendCode}` : INVITE_URL);
const inviteText = () => `I plan school with Procrastinote: day orders, homework and focus time in one place. It's free.${friendCode ? ` My friend code is ${showFriendCode(friendCode)}.` : ''}`;
const QR_LIBRARY = 'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js';
let qrLibraryLoading = null;

function loadQrLibrary() {
    if (window.qrcode) return Promise.resolve();
    qrLibraryLoading ||= new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = QR_LIBRARY;
        script.onload = resolve;
        script.onerror = () => { qrLibraryLoading = null; reject(new Error('QR library did not load')); };
        document.head.appendChild(script);
    });
    return qrLibraryLoading;
}

// Draws the QR code as dark squares on white (always white, so phone cameras can read it in any theme)
async function renderInviteQr() {
    const box = document.getElementById('invite-qr');
    const link = inviteLink();
    if (!box || box.dataset.link === link) return;
    try {
        await loadQrLibrary();
        const qr = window.qrcode(0, 'M');
        qr.addData(link);
        qr.make();
        const n = qr.getModuleCount();
        let path = '';
        for (let r = 0; r < n; r++) {
            for (let c = 0; c < n; c++) if (qr.isDark(r, c)) path += `M${c} ${r}h1v1h-1z`;
        }
        box.innerHTML = `<svg viewBox="-2 -2 ${n + 4} ${n + 4}" shape-rendering="crispEdges" aria-hidden="true"><rect x="-2" y="-2" width="${n + 4}" height="${n + 4}" fill="#FFFFFF"/><path d="${path}" fill="#0F1728"/></svg>`;
        box.dataset.link = link;
    } catch (e) {
        box.innerHTML = '<p class="invite-qr-error">The QR code needs the internet to appear. You can still send the link.</p>';
    }
}

function openInviteDialog() {
    const dialog = document.getElementById('invite-dialog');
    if (!dialog) return;
    document.getElementById('invite-whatsapp').href = `https://wa.me/?text=${encodeURIComponent(`${inviteText()} ${inviteLink()}`)}`;
    document.getElementById('invite-share').hidden = !navigator.share;
    document.getElementById('invite-copy').textContent = 'Copy link';
    dialog.showModal();
    renderInviteQr();
}

document.querySelectorAll('[data-invite]').forEach(btn => btn.addEventListener('click', openInviteDialog));
document.getElementById('invite-close')?.addEventListener('click', () => document.getElementById('invite-dialog').close());
document.getElementById('invite-share')?.addEventListener('click', async () => {
    try {
        await navigator.share({ title: 'Procrastinote', text: inviteText(), url: inviteLink() });
    } catch (e) { /* closed without sharing */ }
});
document.getElementById('invite-copy')?.addEventListener('click', async (e) => {
    const btn = e.currentTarget;
    try {
        await navigator.clipboard.writeText(inviteLink());
        btn.textContent = 'Link copied';
    } catch (err) {
        btn.textContent = inviteLink(); // couldn't copy: show it so it can be copied by hand
    }
});

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault(); // our own button asks instead of the browser's banner
    installPrompt = e;
    renderInstallButtons();
});

window.addEventListener('appinstalled', () => {
    installPrompt = null;
    justInstalled = true;
    renderInstallButtons();
});

window.matchMedia('(display-mode: standalone)').addEventListener?.('change', renderInstallButtons);

document.querySelectorAll('[data-install]').forEach(btn => btn.addEventListener('click', installApp));
document.getElementById('install-dialog-ok')?.addEventListener('click', () => {
    document.getElementById('install-dialog').close();
    snoozeInstall(30); // they're doing it now; don't keep showing the dashboard button
});
document.getElementById('install-dialog-later')?.addEventListener('click', () => {
    document.getElementById('install-dialog').close();
    snoozeInstall(14);
});
renderInstallButtons();

// On page load: make sure the saved login is still a valid online session
async function restoreCloudSession() {
    if (!cloud || !appState.user) return;
    const { data } = await cloud.auth.getSession();
    const user = data.session?.user;
    if (!user || user.email.toLowerCase() !== appState.user.email.toLowerCase()) {
        if (!appState.user.cloudId) {
            alert('Procrastinote now has online accounts, so you can use the same account on every device. Please log in again (your planner data is kept).');
        }
        localStorage.removeItem(SESSION_KEY);
        appState = JSON.parse(JSON.stringify(defaultState));
        checkAuth();
        return;
    }
    if (appState.user.cloudId !== user.id || appState.user.pass) {
        loadUserFromCloud(user);
        saveState();
    }
    startCloudChat();
    startPlannerSync();
    refreshFromAccount();
    if (!appState.user.class) openPickClass(); // e.g. closed the page before picking after Google sign-in
}

// --- Planner sync: the same account works on every device ---
// Everything that belongs to the account is saved to Supabase (planner_data, one row per account).
// Kept on this device only: pictures uploaded into notes (too big for the free plan; picture links
// still sync). The Groq key travels separately (see "The same key on every device").
// State variables are near the top.
const isUploadedPicture = src => typeof src === 'string' && src.startsWith('data:');

function buildPlannerPayload() {
    const data = {};
    PLANNER_SYNC_FIELDS.forEach(field => { data[field] = appState[field]; });
    data.notebooks = (appState.notebooks || []).map(nb => ({
        ...nb,
        images: (nb.images || []).filter(src => !isUploadedPicture(src))
    }));
    return data;
}

function schedulePlannerSync() {
    if (!cloud || !plannerReady || applyingRemotePlanner || !appState.user?.cloudId) return;
    plannerDirty = true;
    clearTimeout(plannerSyncTimer);
    plannerSyncTimer = setTimeout(pushPlannerData, 1500); // wait for typing to pause
}

// Combine changes made here and on another device since the last sync (base).
// Lists of items (homework, notes...) and maps (holidays, timetable...) merge item by item:
// additions from both sides are kept, deletions are respected, and an item edited here wins.
function mergeEntries(baseEntries, localEntries, remoteEntries) {
    const base = new Map(baseEntries.map(([k, v]) => [k, JSON.stringify(v)]));
    const local = new Map(localEntries);
    const result = [];
    const seen = new Set();
    remoteEntries.forEach(([k, remoteValue]) => {
        seen.add(k);
        if (local.has(k)) {
            const localValue = local.get(k);
            result.push([k, JSON.stringify(localValue) !== base.get(k) ? localValue : remoteValue]);
        } else if (!base.has(k)) {
            result.push([k, remoteValue]); // added on the other device
        } // else: deleted here
    });
    localEntries.forEach(([k, localValue]) => {
        if (!seen.has(k) && !base.has(k)) result.push([k, localValue]); // added here
    });
    return result;
}

function mergePlannerField(baseJson, localValue, remoteValue) {
    if (remoteValue === undefined) return localValue;
    if (JSON.stringify(localValue) === baseJson) return remoteValue;  // only the other device changed it
    if (JSON.stringify(remoteValue) === baseJson) return localValue;  // only this device changed it
    const base = baseJson === undefined ? undefined : JSON.parse(baseJson);
    if (Array.isArray(localValue) && Array.isArray(remoteValue)) {
        const keyOf = item => (item && typeof item === 'object' && 'id' in item) ? `id:${item.id}` : `v:${JSON.stringify(item)}`;
        const toEntries = arr => (Array.isArray(arr) ? arr : []).map(item => [keyOf(item), item]);
        return mergeEntries(toEntries(base), toEntries(localValue), toEntries(remoteValue)).map(([, v]) => v);
    }
    const isMap = v => v && typeof v === 'object' && !Array.isArray(v);
    if (isMap(localValue) && isMap(remoteValue)) {
        return Object.fromEntries(mergeEntries(Object.entries(isMap(base) ? base : {}), Object.entries(localValue), Object.entries(remoteValue)));
    }
    return localValue; // simple values: the change made here wins
}

// Light/dark and the theme are one choice: take both from whichever device chose most recently,
// so merging two devices never mixes them (like Paper's look with another device's dark mode)
function keepNewestThemeChoice(merged, local, remote) {
    if (!merged || !local || !remote) return merged;
    const newest = (remote.themeAt || 0) > (local.themeAt || 0) ? remote : local;
    return { ...merged, theme: newest.theme, skin: newest.skin || '', themeAt: newest.themeAt || 0 };
}

function rememberPlannerBase(data, updatedAt) {
    plannerBase = {};
    PLANNER_SYNC_FIELDS.forEach(field => { plannerBase[field] = JSON.stringify(data[field]); });
    plannerLastSynced = updatedAt;
}

async function pushPlannerData() {
    clearTimeout(plannerSyncTimer);
    if (!cloud || !plannerDirty || !appState.user?.cloudId) return true;
    const userId = appState.user.cloudId;
    const local = buildPlannerPayload(); // built before any await, so logging out right after is safe
    const base = plannerBase;
    plannerDirty = false;

    let toSave = local;
    // If another device saved since we last synced, merge instead of overwriting its changes
    if (plannerLastSynced) {
        const { data: remote } = await cloud.from('planner_data').select('data, updated_at').eq('user_id', userId).maybeSingle();
        if (remote && remote.updated_at !== plannerLastSynced) {
            toSave = { ...(remote.data || {}) };
            PLANNER_SYNC_FIELDS.forEach(field => {
                toSave[field] = mergePlannerField(base[field], local[field], (remote.data || {})[field]);
            });
            toSave.settings = keepNewestThemeChoice(toSave.settings, local.settings, (remote.data || {}).settings);
            if (appState.user?.cloudId === userId) applyRemotePlanner(toSave);
        }
    }

    const updatedAt = new Date().toISOString();
    const { error } = await cloud.from('planner_data').upsert({ user_id: userId, data: toSave, updated_at: updatedAt });
    if (error) {
        plannerDirty = true; // try again on the next change, when the tab is hidden, or when back online
        console.error('Could not save your planner online:', error.message);
        return false;
    }
    rememberPlannerBase(toSave, updatedAt);
    return true;
}

function applyRemotePlanner(remote) {
    // Keep pictures that were uploaded into notes on this device
    const localPictures = {};
    (appState.notebooks || []).forEach(nb => { localPictures[nb.id] = (nb.images || []).filter(isUploadedPicture); });

    PLANNER_SYNC_FIELDS.forEach(field => { if (remote[field] !== undefined) appState[field] = remote[field]; });
    appState.notebooks = (appState.notebooks || []).map(nb => ({
        ...nb,
        images: [...(nb.images || []), ...(localPictures[nb.id] || [])]
    }));
    // People who've messaged you stay in your friends list even if the online copy doesn't have them yet
    const partnersAdded = mergeChatPartners();

    applyingRemotePlanner = true;
    try {
        updateDayOrderIfNeeded(); // the online copy may be from an earlier day
        saveState();
        applyTheme();
    } finally {
        applyingRemotePlanner = false;
    }
    if (partnersAdded) schedulePlannerSync(); // save them online too (does nothing until the planner is ready)
}

async function pullPlannerData() {
    if (!cloud || !appState.user?.cloudId) return;
    if (plannerDirty) {
        await pushPlannerData(); // merges with the online copy, so unsaved changes here aren't lost
        return;
    }
    const { data, error } = await cloud.from('planner_data')
        .select('data, updated_at')
        .eq('user_id', appState.user.cloudId)
        .maybeSingle();
    if (error) {
        console.error('Could not load your planner:', error.message);
        return;
    }
    if (!data) {
        // First time this account is online: upload the planner from this device
        plannerDirty = true;
        await pushPlannerData();
        return;
    }
    if (data.updated_at === plannerLastSynced) return;
    applyRemotePlanner(data.data || {});
    rememberPlannerBase(data.data || {}, data.updated_at);
}

async function startPlannerSync() {
    if (!cloud || !appState.user?.cloudId) return;
    plannerReady = false;
    plannerDirty = false;
    plannerLastSynced = null;
    plannerBase = {};
    await pullPlannerData();
    plannerReady = true;
    startCountingChats();
    // Chat partners found while the planner was loading weren't saved online yet: save them now
    // (only if the online copy is actually missing someone)
    let online = [];
    try { online = JSON.parse(plannerBase.friendsList || '[]') || []; } catch (e) { /* treat as empty */ }
    const added = mergeChatPartners();
    if (added || [...chatPartners].some(email => !online.includes(email))) {
        saveState();
        renderFriends();
    }
}

function stopPlannerSync() {
    clearTimeout(plannerSyncTimer);
    plannerReady = false;
    plannerDirty = false;
    plannerLastSynced = null;
    plannerBase = {};
}

// Pick up changes made on other devices, and save before the tab is hidden or closed
document.addEventListener('visibilitychange', () => {
    if (!plannerReady) return;
    if (document.visibilityState === 'hidden') pushPlannerData();
    else pullPlannerData();
});
window.addEventListener('online', () => { if (plannerReady) pushPlannerData(); });
setInterval(() => {
    if (plannerReady && document.visibilityState === 'visible') pullPlannerData();
}, 60000);

function syncIncomingFriends() {
    if (!appState.user || !appState.user.email) return;
    const currentUserEmail = appState.user.email.toLowerCase();
    const chats = getChats();
    let updated = false;
    
    if (!appState.friendsList) appState.friendsList = [];
    
    Object.keys(chats).forEach(roomKey => {
        if (roomKey.startsWith('room_')) {
            const content = roomKey.substring(5);
            if (content.includes(currentUserEmail)) {
                const idx = content.indexOf(currentUserEmail);
                let otherEmail = '';
                if (idx === 0) {
                    otherEmail = content.substring(currentUserEmail.length + 1);
                } else {
                    otherEmail = content.substring(0, idx - 1);
                }
                
                if (otherEmail) {
                    const isAi = AI_BUDDIES.some(b => b.id === otherEmail);
                    if (!isAi && !appState.friendsList.includes(otherEmail)) {
                        appState.friendsList.push(otherEmail);
                        updated = true;
                    }
                }
            }
        }
    });
    
    if (updated) {
        const email = appState.user.email.toLowerCase();
        if (allUsers[email]) {
            if (!allUsers[email].data) allUsers[email].data = {};
            allUsers[email].data.friendsList = appState.friendsList;
            localStorage.setItem(USERS_KEY, JSON.stringify(allUsers));
        }
    }
}

const initialsOf = name => name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

// One row in the list. chat: its newest message and how many are new (see chatSummaries)
function friendRow({ id, name, initials, colours, online, about, chat }) {
    const li = document.createElement('li');
    const last = chat?.last;
    li.className = `friend-item-wrapper${activeChatId === id ? ' active' : ''}${chat?.unread ? ' unread' : ''}`;
    li.tabIndex = 0;
    li.setAttribute('role', 'button');
    li.innerHTML = `
        <div class="friend-item-avatar-wrapper">
            <div class="friend-avatar" style="background: linear-gradient(135deg, ${colours});">${escapeHTML(initials)}</div>
            <span class="friend-status-dot ${online ? 'online' : 'offline'}" title="${online ? 'Online' : 'Offline'}"></span>
        </div>
        <div class="friend-item-info">
            <div class="friend-item-line">
                <span class="friend-item-name">${escapeHTML(name)}</span>
                ${last ? `<time class="friend-item-time">${escapeHTML(chatTime(last.ts))}</time>` : ''}
            </div>
            <div class="friend-item-line">
                <span class="friend-item-subtext">${escapeHTML(last?.text ? `${last.mine && !last.isNote ? 'You: ' : ''}${last.text}` : about)}</span>
                ${chat?.unread ? `<span class="notif-badge" aria-label="${chat.unread} new">${chat.unread > 99 ? '99+' : chat.unread}</span>` : ''}
            </div>
        </div>`;
    const open = () => {
        activeChatId = id;
        chatOpened = null;
        renderFriends();
        renderChatWindow();
    };
    li.addEventListener('click', open);
    li.addEventListener('keydown', (e) => {
        if (e.key !== 'Enter' && e.key !== ' ') return;
        e.preventDefault();
        open();
    });
    return li;
}

function renderFriends() {
    syncIncomingFriends();
    const list = document.getElementById('friends-list');
    if (!list) return;
    const friends = appState.friendsList || [];
    const chats = appState.user ? chatSummaries() : new Map();
    renderChatCounts(friends.reduce((sum, email) => sum + (chats.get(email)?.unread || 0), friendRequests.length));

    if (!chatCategoryPicked && !activeChatId) activeChatCategory = friends.length ? 'humans' : 'ai';
    document.querySelectorAll('.friends-cat-tab').forEach(t => t.classList.toggle('active', t.dataset.category === activeChatCategory));
    list.classList.toggle('settled', list.dataset.shown === activeChatCategory); // rows only pop in when you switch lists
    list.dataset.shown = activeChatCategory;
    list.innerHTML = '';

    if (activeChatCategory === 'ai') {
        AI_BUDDIES.forEach(buddy => list.appendChild(friendRow({
            id: buddy.id, name: buddy.name, initials: buddy.avatar, colours: '#06b6d4, #8b5cf6', online: true, about: `${buddy.role} • ${buddy.desc}`
        })));
        return;
    }
    if (friends.length === 0) {
        list.innerHTML = '<li class="empty-state" style="padding: 2rem 1rem; text-align: center; color: var(--text-secondary);">No friends here yet. Type a friend\'s code above, or give them yours and they\'ll show up here.</li>';
        return;
    }
    // The chat with the newest message comes first
    const newest = email => chats.get(email)?.last.ts || 0;
    [...friends].sort((a, b) => newest(b) - newest(a)).forEach(email => {
        const profile = getFriendProfile(email);
        const online = isFriendOnline(email);
        list.appendChild(friendRow({
            id: email, name: profile.name, initials: initialsOf(profile.name), colours: '#3b82f6, #10b981', online,
            about: `${profile.class ? `${profile.class} • ` : ''}${online ? 'Online' : 'Offline'}`, chat: chats.get(email)
        }));
    });
}
function renderChatWindow() {
    const container = document.getElementById('chat-messages-container');
    const headerName = document.getElementById('chat-active-name');
    const headerStatus = document.getElementById('chat-active-status');
    const headerAvatar = document.getElementById('chat-active-avatar');
    const inputWrapper = document.getElementById('chat-input-wrapper');
    const typingIndicator = document.getElementById('chat-typing-indicator');
    
    if (!container) return;
    // Phones show the list or the open chat, each with the whole screen
    document.getElementById('friends-layout')?.classList.toggle('has-open-chat', !!activeChatId);
    
    if (!activeChatId) {
        container.innerHTML = `
            <div class="chat-empty-state">
                <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                </svg>
                <p>Pick a chat on the left, or add a friend with their code.</p>
            </div>
        `;
        if (headerName) headerName.innerText = 'Your chats';
        if (headerStatus) {
            headerStatus.innerText = '';
            headerStatus.className = 'chat-status-label';
        }
        if (headerAvatar) {
            headerAvatar.innerText = 'AI';
            headerAvatar.style.background = 'var(--accent-color)';
        }
        if (inputWrapper) inputWrapper.style.display = 'none';
        if (typingIndicator) typingIndicator.style.display = 'none';
        return;
    }
    
    // Find active conversation details
    let name = '';
    let statusText = 'Offline';
    let isOnline = false;
    let avatarInitials = '';
    let avatarBg = '';
    
    const buddy = AI_BUDDIES.find(b => b.id === activeChatId);
    if (buddy) {
        name = buddy.name;
        statusText = 'Online';
        isOnline = true;
        avatarInitials = buddy.avatar;
        avatarBg = 'linear-gradient(135deg, #06b6d4, #8b5cf6)';
    } else {
        const friendProfile = getFriendProfile(activeChatId);
        name = friendProfile.name;
        isOnline = isFriendOnline(activeChatId);
        statusText = isOnline ? 'Online' : 'Offline';
        avatarInitials = name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
        avatarBg = 'linear-gradient(135deg, #3b82f6, #10b981)';
    }
    
    if (headerName) headerName.innerText = name;
    if (headerStatus) {
        headerStatus.innerText = statusText;
        headerStatus.className = `chat-status-label ${isOnline ? 'online' : ''}`;
    }
    if (headerAvatar) {
        headerAvatar.innerText = avatarInitials;
        headerAvatar.style.background = avatarBg;
    }
    if (inputWrapper) inputWrapper.style.display = 'flex';
    if (typingIndicator) typingIndicator.style.display = 'none';
    const attachBtn = document.getElementById('chat-attach-btn');
    if (attachBtn) attachBtn.hidden = !!buddy || !isOnlineAccount(); // files go to friends, online only

    // Load messages
    container.innerHTML = '';
    const roomId = getRoomId(activeChatId);
    let messages;
    if (cloud && !buddy) {
        if (!loadedRooms.has(roomId)) {
            container.innerHTML = `
                <div class="chat-empty-state">
                    <p>Loading messages...</p>
                </div>
            `;
            loadCloudRoom(roomId);
            return;
        }
        messages = cloudRooms[roomId] || [];
    } else {
        messages = getChats()[roomId] || [];
    }

    if (messages.length === 0) {
        container.innerHTML = `
            <div class="chat-empty-state">
                <p>No messages yet. Say hello! 👋</p>
            </div>
        `;
        if (!buddy && isReadingChat(activeChatId.toLowerCase())) markChatRead(activeChatId.toLowerCase());
        return;
    }
    
    const currentUserEmail = appState.user.email.toLowerCase();
    const friendEmail = activeChatId.toLowerCase();
    if (!buddy && chatOpened?.email !== friendEmail) {
        chatOpened = { email: friendEmail, at: chatSummaries().get(friendEmail)?.seenAt || 0 };
    }
    let day = '';
    let newLine = null;
    const line = (className, text) => {
        const el = document.createElement('div');
        el.className = className;
        el.innerText = text;
        container.appendChild(el);
        return el;
    };

    messages.forEach((msg, msgIndex) => {
        const isOutgoing = msg.sender.toLowerCase() === currentUserEmail;
        if (Number.isFinite(msg.timestamp) && day !== chatDay(msg.timestamp)) {
            day = chatDay(msg.timestamp);
            line('chat-day', day);
        }
        if (!buddy && !newLine && !isOutgoing && msg.timestamp > chatOpened.at) newLine = line('chat-day chat-new', 'New');
        const msgWrapper = document.createElement('div');
        msgWrapper.className = `chat-msg-bubble-wrapper ${isOutgoing ? 'outgoing' : 'incoming'}`;
        
        let senderName = '';
        let senderInitials = '';
        let senderBg = '';
        
        if (isOutgoing) {
            senderName = appState.user.name;
            senderInitials = senderName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
            senderBg = 'linear-gradient(135deg, #3b82f6, #10b981)';
        } else if (buddy) {
            senderName = buddy.name;
            senderInitials = buddy.avatar;
            senderBg = 'linear-gradient(135deg, #06b6d4, #8b5cf6)';
        } else {
            senderName = getFriendProfile(activeChatId).name;
            senderInitials = senderName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
            senderBg = 'linear-gradient(135deg, #3b82f6, #10b981)';
        }
        
        const dateStr = new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        msgWrapper.innerHTML = `
            <div class="friend-avatar" style="width: 32px; height: 32px; font-size: 0.8rem; background: ${senderBg};">${escapeHTML(senderInitials)}</div>
            <div class="chat-msg-bubble">
                <div>${msg.file ? '' : escapeHTML(msg.text)}</div>
                <span class="chat-msg-time">${dateStr}</span>
            </div>
        `;
        if (msg.file) msgWrapper.querySelector('.chat-msg-bubble > div').appendChild(buildChatFile(msg.file));
        // AI buddies' answers can be reported (with the student's message before it)
        if (buddy && !isOutgoing && !msg.file && msg.text) {
            const asked = messages.slice(0, msgIndex).reverse().find(m => m.sender.toLowerCase() === currentUserEmail);
            msgWrapper.querySelector('.chat-msg-bubble').appendChild(aiReportButton('buddy', asked?.text || '', msg.text));
        }
        container.appendChild(msgWrapper);
    });
    
    // Start at the first new message if there is one, otherwise at the end
    container.scrollTop = newLine ? newLine.offsetTop - container.offsetTop - 12 : container.scrollHeight;
    if (!buddy && isReadingChat(friendEmail)) markChatRead(friendEmail);
}

// Update only the Online/Offline label so presence changes don't redraw the messages
function renderChatHeaderStatus() {
    const headerStatus = document.getElementById('chat-active-status');
    if (!headerStatus || !activeChatId || AI_BUDDIES.some(b => b.id === activeChatId)) return;
    const isOnline = isFriendOnline(activeChatId);
    headerStatus.innerText = isOnline ? 'Online' : 'Offline';
    headerStatus.className = `chat-status-label ${isOnline ? 'online' : ''}`;
}

async function sendChatMessage() {
    const input = document.getElementById('chat-message-input');
    const text = input.value.trim();
    if (!text || !activeChatId || !appState.user) return;

    input.value = '';
    const currentUserEmail = appState.user.email.toLowerCase();
    const roomId = getRoomId(activeChatId);

    if (cloud && !AI_BUDDIES.some(b => b.id === activeChatId)) {
        if (text.length > 2000) {
            alert('Messages can be at most 2000 characters.');
            input.value = text;
            return;
        }
        // Same sorted order as getRoomId, so the database's room_id matches
        const [memberA, memberB] = [currentUserEmail, activeChatId.toLowerCase()].sort();
        const { data, error } = await cloud.from('messages')
            .insert({ member_a: memberA, member_b: memberB, sender_email: currentUserEmail, text })
            .select()
            .single();
        if (error) {
            alert(`Message not sent: ${error.message}`);
            input.value = text;
            return;
        }
        addCloudMessage(data, true);
        return;
    }

    const newMessage = {
        sender: currentUserEmail,
        text: text,
        timestamp: Date.now()
    };
    
    // Save locally
    const chats = getChats();
    if (!chats[roomId]) chats[roomId] = [];
    chats[roomId].push(newMessage);
    saveChats(chats);
    
    // Render immediately
    renderChatWindow();
    
    // Check if conversation is with AI
    const buddy = AI_BUDDIES.find(b => b.id === activeChatId);
    if (buddy) {
        const typingIndicator = document.getElementById('chat-typing-indicator');
        const container = document.getElementById('chat-messages-container');
        if (typingIndicator) typingIndicator.style.display = 'flex';
        if (container) container.scrollTop = container.scrollHeight;
        
        // Prepare prompt
        const prompt = `Student says: "${text}"\nRespond directly as their educational mascot companion.`;
        
        let aiResponse = "";
        
        // This chat's earlier messages (not the one just sent), so the buddy remembers the conversation
        const history = chats[roomId].slice(0, -1)
            .filter(m => m.text && !m.file)
            .map(m => ({ role: m.sender === buddy.id ? 'assistant' : 'user', content: m.text }));

        // With an AI key (their own or their class's), ask the AI
        if (await aiAvailable()) {
            aiResponse = await callGroq(prompt, buddy.systemPrompt, { history });
        }
        
        // If empty, failed, or standard key is used (we fallback if it looks like default/error)
        if (!aiResponse || aiResponse.includes("API Error") || aiResponse.includes("brain right now") || aiResponse.includes("API key")) {
            // Wait slightly to simulate writing
            await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 800));
            const fallbacks = buddy.offlineResponses;
            aiResponse = fallbacks[Math.floor(Math.random() * fallbacks.length)];
        }
        
        const aiMessage = {
            sender: buddy.id,
            text: aiResponse,
            timestamp: Date.now()
        };
        
        chats[roomId].push(aiMessage);
        saveChats(chats);
        
        if (typingIndicator) typingIndicator.style.display = 'none';
        renderChatWindow();
    }
}

// Bind Friends UI actions
(function initFriendsActions() {
    // Friends & Chat stays "Coming Soon" until supabase-config.js is filled in
    if (cloud) {
        const comingSoon = document.getElementById('friends-coming-soon');
        if (comingSoon) comingSoon.style.display = 'none'; // its class sets display, so [hidden] wouldn't win
        const layout = document.getElementById('friends-layout');
        if (layout) layout.style.display = '';
    }

    // Add a friend with their code (with their email until friend codes are switched on, see loadFriendCode)
    const addFriendButton = document.getElementById('btn-add-friend');
    addFriendButton?.addEventListener('click', async () => {
        const input = document.getElementById('friend-search-input');
        const typed = input.value.trim();
        if (!typed) return;
        if (!appState.user?.cloudId) {
            alert('Please log in first!');
            return;
        }
        addFriendButton.disabled = true;
        try {
            if (friendCodesOn) {
                if (typed.includes('@')) alert("Friends are added with a code now, not an email. Ask for theirs: it's at the top of their Friends page.");
                else if (phonesOn && looksLikePhone(typed)) { if (await askFriendByPhone(typed)) input.value = ''; }
                else if (cleanFriendCode(typed).length !== 8) alert('A friend code has 8 letters and numbers, like K7QM-2XBT.');
                else if (await addFriendByCode(cleanFriendCode(typed))) input.value = '';
                return;
            }
            const email = typed.toLowerCase();
            if (!email.includes('@')) alert('Please enter a valid email address!');
            else if (email === appState.user.email.toLowerCase()) alert('You cannot add yourself as a friend!');
            else if (appState.friendsList?.includes(email)) alert('You have already added this friend!');
            else {
                const { data, error } = await cloud.rpc('get_profiles', { emails: [email] });
                if (error) alert(`Could not check that email: ${error.message}`);
                else if (!data?.length) alert('No Procrastinote account uses that email yet. Ask your friend to sign up first!');
                else {
                    input.value = '';
                    openNewFriend(data[0]);
                    alert('Friend added successfully!');
                }
            }
        } finally {
            addFriendButton.disabled = false;
        }
    });

    document.querySelectorAll('[data-friend-code-copy]').forEach(btn => btn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(showFriendCode(friendCode));
            btn.innerText = 'Copied';
            setTimeout(() => { btn.innerText = 'Copy'; }, 1500);
        } catch (e) { alert(`Your code is ${showFriendCode(friendCode)}`); }
    }));
    document.getElementById('friend-code-new')?.addEventListener('click', () => {
        document.getElementById('invite-dialog').close();
        showConfirm('Make a new friend code? Your old code and any invite links you sent will stop working. Friends you already have stay.',
            async () => { await loadFriendCode(true); openInviteDialog(); }, { title: 'New friend code', confirmLabel: 'Make a new code', danger: false });
    });

        // Search Box Enter Key
    document.getElementById('friend-search-input')?.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            document.getElementById('btn-add-friend')?.click();
        }
    });
    
    // Category Tabs Switching
    document.querySelectorAll('.friends-cat-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            activeChatCategory = tab.getAttribute('data-category') || 'ai';
            chatCategoryPicked = true;
            activeChatId = null; // Reset selection
            renderFriends();
            renderChatWindow();
        });
    });
    
    // Coming (back) to Friends: phones start at the list, and a chat left open counts as read
    const showFriends = () => {
        chatOpened = null;
        if (friendsOneAtATime.matches) activeChatId = null;
        renderFriends();
        renderChatWindow();
    };
    document.querySelector('.dock-item[data-tab="friends"]')?.addEventListener('click', showFriends);
    document.getElementById('chat-back')?.addEventListener('click', () => {
        activeChatId = null;
        renderFriends();
        renderChatWindow();
    });
    document.addEventListener('visibilitychange', () => {
        const email = activeChatId?.toLowerCase();
        if (email && appState.user && isReadingChat(email)) markChatRead(email);
    });

    // Chat Send message
    document.getElementById('chat-send-btn')?.addEventListener('click', sendChatMessage);
    document.getElementById('chat-message-input')?.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendChatMessage();
    });
})();

updateTimerDisplay();
updateRobotExpression();
applyTheme();
checkAuth();
restoreCloudSession();
finishRedirectLogin(); // after restoreCloudSession, which may first log out a different saved account
// Opened by tapping a notification while the site was closed (/#open=...): go to that page
if (/[#&]open=/.test(location.hash)) setTimeout(() => openFromNotificationLink(location.href), 1200);
// Opened from a friend's invite link (/#add=CODE)
takeFriendLink();
window.addEventListener('hashchange', takeFriendLink);
window.__procrastinoteStarted = true; // tells the browser check in index.html that startup worked

