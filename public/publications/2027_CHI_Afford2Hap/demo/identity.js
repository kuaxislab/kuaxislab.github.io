// 사용 기록에 쓰는 익명 방문자 ID
const STORAGE = "a2h_visit";
const VISITOR_KEY = "a2h_visitor_id";
const SOURCE = "a2h_entry";
const SESSION_MS = 30 * 60 * 1000;
const VISITOR_MS = 30 * 24 * 60 * 60 * 1000;
const validId = (value) => typeof value === "string" && /^[0-9a-f]{32}$/.test(value);
const randomId = () => Array.from(crypto.getRandomValues(new Uint8Array(16)),
  byte => byte.toString(16).padStart(2, "0")).join("");

let memory;
let entry;
let memoryOnly = false;

function sourceURL(value) {
  if (!value) return "";
  try {
    const url = new URL(value);
    const page = url.origin + url.pathname;
    if (!["http:", "https:"].includes(url.protocol) || page === location.origin + location.pathname) return "";
    return page.length <= 512 ? page : url.origin.slice(0, 512);
  } catch { return ""; }
}

function sourceFor(session) {
  if (entry?.session === session) return entry.url;
  let url = entry ? "" : sourceURL(document.referrer);
  try {
    if (!entry && performance.getEntriesByType("navigation")[0]?.type === "reload") {
      const prior = JSON.parse(sessionStorage.getItem(SOURCE));
      if (prior?.session === session) url = sourceURL(prior.url);
    }
    sessionStorage.setItem(SOURCE, JSON.stringify({ session, url }));
  } catch {}
  entry = { session, url };
  return url;
}

function identity() {
  const now = Date.now();
  let prior = memory;
  if (!memoryOnly) try {
    const key = localStorage.getItem(VISITOR_KEY);
    const stored = JSON.parse(localStorage.getItem(STORAGE));
    prior = stored?.visitor === key ? stored : null;
  } catch { memoryOnly = true; }
  const age = now - prior?.last;
  const known = age >= 0 && age < VISITOR_MS && validId(prior?.visitor);
  const visitor = known ? prior.visitor : randomId();
  const session = known && age < SESSION_MS && validId(prior.session) ? prior.session : randomId();
  memory = { visitor, session, last: now };
  if (!memoryOnly) try {
    if (!known) localStorage.setItem(VISITOR_KEY, visitor);
    localStorage.setItem(STORAGE, JSON.stringify(memory));
  } catch { memoryOnly = true; }
  return memory;
}

export function visitorId() {
  try { return identity().visitor; } catch { return null; }
}

export function activityHeaders() {
  try {
    const {visitor, session} = identity();
    return {
      "X-A2H-Visitor": visitor,
      "X-A2H-Session": session,
      "X-A2H-Referrer": sourceFor(session),
      "X-A2H-Request": randomId(),
    };
  } catch { return {}; }
}
