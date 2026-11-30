// Techperp visitor tracking. Stored on this device, and also sent to /api/track when the site runs on Vercel with storage set up.
(() => {
const K = "tp_ev", MAX = 5000;
const gk = k => { try { return localStorage.getItem(k); } catch { return null; } };
const sk = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
const uid = () => Math.random().toString(36).slice(2, 10);
let vid = gk("tp_vid"); if (!vid) { vid = uid(); sk("tp_vid", vid); }
let sid, fresh = false;
try { sid = sessionStorage.getItem("tp_sid"); if (!sid) { sid = uid(); sessionStorage.setItem("tp_sid", sid); fresh = true; } } catch { sid = uid(); fresh = true; }
const dev = /Mobi|Android|iPhone/i.test(navigator.userAgent) ? "Mobile" : innerWidth < 900 ? "Tablet" : "Desktop";
let ref = "Direct";
try { if (document.referrer) { const h = new URL(document.referrer).hostname.replace(/^www\./, ""); ref = h === location.hostname ? "Direct" : h; } const u = new URLSearchParams(location.search).get("utm_source"); if (u) ref = u; } catch {}
let q = [], tm = 0;
const flush = () => {
  clearTimeout(tm); if (!q.length || !/^https?:/.test(location.protocol)) { q = []; return; }
  const body = JSON.stringify({ events: q.splice(0, 50) });
  try { navigator.sendBeacon("/api/track", new Blob([body], { type: "application/json" })); } catch {}
};
addEventListener("pagehide", flush); document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") flush(); });
window.TP_track = (e, v) => {
  if (gk("tp_admin") === "1" || location.hash === "#admin") return;
  const ev = { t: Date.now(), e, v: String(v || "").slice(0, 200), vid, sid, d: dev, r: ref };
  try { const l = JSON.parse(gk(K) || "[]"); l.push(ev); if (l.length > MAX) l.splice(0, l.length - MAX); sk(K, JSON.stringify(l)); } catch {}
  q.push(ev); clearTimeout(tm); tm = setTimeout(flush, 2500);
};
if (fresh) TP_track("view", ref);

const txt = (el, s) => { const n = el && el.querySelector(s); return n ? n.textContent.trim() : ""; };
document.addEventListener("click", e => {
  const a = e.target.closest("a");
  if (a && /wa\.me/.test(a.href)) {
    const ad = a.closest(".ad"), card = a.closest(".card"), mb = a.closest("#mbox");
    if (ad) { const n = ad.querySelector("img").alt; TP_track("ad", n); TP_track("wa", "Ad: " + n); }
    else if (card) TP_track("wa", txt(card, "h3"));
    else if (mb) TP_track("wa", txt(mb, "h3"));
    else if (a.id === "csend") TP_track("enq", (document.getElementById("ci") || {}).value || "Contact form");
    else TP_track("wa", "General");
    return;
  }
  const o = e.target.closest("#grid [data-id]");
  if (o) { const c = o.closest(".card"); TP_track("prod", c ? txt(c, "h3") : o.dataset.id); }
  const ch = e.target.closest(".chip"); if (ch) TP_track("cat", ch.dataset.c);
}, true);

let st; const qi = document.getElementById("q");
if (qi) qi.addEventListener("input", () => { clearTimeout(st); st = setTimeout(() => { const t = qi.value.trim().toLowerCase(); if (t.length > 1) TP_track("search", t); }, 900); });
const rf = document.getElementById("rform");
if (rf) rf.addEventListener("submit", () => { const f = new FormData(rf); if (!f.get("website")) TP_track("review", `${f.get("stars")}|${f.get("name")}|${f.get("text")}`); }, true);

const seen = new Set();
const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting && !seen.has(x.target.id)) { seen.add(x.target.id); TP_track("sec", x.target.id); } }), { threshold: .3 });
document.querySelectorAll("main section[id]").forEach(s => io.observe(s));
})();
