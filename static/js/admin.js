// Techperp admin dashboard — open the site with #admin (or use the Admin link at the very bottom of the page).
(() => {
const HASH = "146ad1104d7aff27a5a77cc2510e56ae91521f3121983407d2ff83007a88a289";
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const sha = async s => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))].map(x => x.toString(16).padStart(2, "0")).join("");
const ss = { g: k => { try { return sessionStorage.getItem(k); } catch { return null; } }, s: (k, v) => { try { sessionStorage.setItem(k, v); } catch {} }, d: k => { try { sessionStorage.removeItem(k); } catch {} } };
const ls = { g: k => { try { return localStorage.getItem(k); } catch { return null; } }, s: (k, v) => { try { localStorage.setItem(k, v); } catch {} }, d: k => { try { localStorage.removeItem(k); } catch {} } };
let root = null, range = 14, ev = [], src = "local";

function route() { location.hash === "#admin" ? open() : close(); }
function open() { if (root) return; root = document.createElement("div"); root.id = "adm"; document.body.appendChild(root); document.documentElement.style.overflow = "hidden"; ss.g("tp_adm") === "1" ? boot() : login(); }
function close() { if (!root) return; root.remove(); root = null; document.documentElement.style.overflow = ""; }

function login(err) {
  root.innerHTML = `<div class="adm-login"><img src="/static/img/logo.png" alt="Techperp"><h2>Admin</h2><p>Enter the admin password to see your site analytics.</p>
  <form id="af"><input id="ap" type="password" placeholder="Password" autocomplete="current-password" autofocus><button class="btn y">Log in</button></form><div class="adm-err">${err || ""}</div><a href="#home" class="adm-back">← Back to site</a></div>`;
  $("#af").onsubmit = async e => { e.preventDefault(); const v = $("#ap").value; if ((await sha(v)) === HASH) { ss.s("tp_adm", "1"); ss.s("tp_pw", v); ls.s("tp_admin", "1"); boot(); } else login("Wrong password."); };
}

async function boot() {
  root.innerHTML = `<div class="adm-login"><img src="/static/img/logo.png" alt="" style="width:90px"><p>Loading analytics…</p></div>`;
  let local = []; try { local = JSON.parse(ls.g("tp_ev") || "[]"); } catch {}
  ev = local; src = "local";
  if (/^https?:/.test(location.protocol)) {
    try {
      const c = new AbortController(), t = setTimeout(() => c.abort(), 4000);
      const r = await fetch("/api/stats", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ password: ss.g("tp_pw") || "" }), signal: c.signal });
      clearTimeout(t);
      if (r.ok) { const j = await r.json(); if (Array.isArray(j.events)) { ev = j.events; src = "server"; } }
    } catch {}
  }
  render();
}

const fmt = n => n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1) + "k" : String(n);
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const top = (arr, f = x => x) => { const m = {}; arr.forEach(x => { const k = f(x); if (k) m[k] = (m[k] || 0) + 1; }); return Object.entries(m).sort((a, b) => b[1] - a[1]); };
const dk = t => { const d = new Date(t); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
const hr = h => (h % 12 || 12) + (h < 12 ? "am" : "pm");
const rows = (list, empty = "No data yet") => { if (!list.length) return `<div class="adm-empty">${empty}</div>`; const m = list[0][1]; return list.map(([k, n]) => `<div class="adm-row"><span title="${esc(k)}">${esc(k)}</span><i style="--w:${Math.max(4, n / m * 100)}%"></i><b>${n}</b></div>`).join(""); };

function chart(days, vis, lead) {
  const W = 640, Hh = 190, p = 26, n = days.length, mx = Math.max(1, ...vis, ...lead), bw = (W - p * 2) / n;
  const y = v => Hh - 28 - v / mx * (Hh - 56);
  const bars = vis.map((v, i) => `<rect x="${p + i * bw + bw * .18}" y="${y(v)}" width="${bw * .64}" height="${Hh - 28 - y(v)}" rx="4" fill="#8f9a6a" opacity=".9"/>`).join("");
  const pts = lead.map((v, i) => `${(p + i * bw + bw / 2).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const lab = days.map((d, i) => (n <= 14 || i % Math.ceil(n / 10) === 0) ? `<text x="${p + i * bw + bw / 2}" y="${Hh - 8}" text-anchor="middle">${d.slice(8)}/${d.slice(5, 7)}</text>` : "").join("");
  return `<svg viewBox="0 0 ${W} ${Hh}" class="adm-svg"><line x1="${p}" x2="${W - p}" y1="${Hh - 28}" y2="${Hh - 28}" stroke="rgba(255,255,255,.15)"/>${bars}<polyline points="${pts}" fill="none" stroke="#d3c598" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${lead.map((v, i) => `<circle cx="${p + i * bw + bw / 2}" cy="${y(v)}" r="3.5" fill="#d3c598"/>`).join("")}<text x="${p}" y="14" class="mx">Max ${mx}</text>${lab}</svg>`;
}

function render() {
  const now = Date.now(), from = now - range * 864e5;
  const E = ev.filter(x => x.t >= from), of = k => E.filter(x => x.e === k);
  const views = of("view"), prods = of("prod"), was = of("wa"), ads = of("ad"), enq = of("enq"), revs = of("review"), srch = of("search");
  const visitors = new Set(E.map(x => x.vid)).size, sessions = new Set(views.map(x => x.sid)).size || new Set(E.map(x => x.sid)).size;
  const leadSess = new Set([...was, ...enq].map(x => x.sid)).size, leads = was.length + enq.length;
  const conv = pct(leadSess, sessions);
  // daily
  const dn = Math.min(range, 30), days = []; for (let i = dn - 1; i >= 0; i--) days.push(dk(now - i * 864e5));
  const dv = days.map(d => views.filter(x => dk(x.t) === d).length), dl = days.map(d => [...was, ...enq].filter(x => dk(x.t) === d).length);
  // hours
  const hrs = Array(24).fill(0); views.forEach(x => hrs[new Date(x.t).getHours()]++); const hm = Math.max(1, ...hrs);
  // products
  const pm = {}; prods.forEach(x => { (pm[x.v] = pm[x.v] || { v: 0, a: 0 }).v++; }); was.forEach(x => { if (x.v && x.v !== "General" && !x.v.startsWith("Ad: ")) (pm[x.v] = pm[x.v] || { v: 0, a: 0 }).a++; });
  const pl = Object.entries(pm).sort((a, b) => (b[1].v + b[1].a * 2) - (a[1].v + a[1].a * 2)).slice(0, 10);
  // sources / devices
  const srcs = top(views, x => x.r), devs = top(views.length ? views : E, x => x.d);
  // funnel
  const secs = [["home", "Top of page"], ["about", "About"], ["collections", "Collections"], ["products", "Products"], ["highlights", "Highlights"], ["why", "Why us"], ["reviews", "Reviews"], ["faq", "FAQ"], ["contact", "Contact"]];
  const fun = secs.map(([id, nm]) => [nm, new Set(of("sec").filter(x => x.v === id).map(x => x.sid)).size]);
  const fm = Math.max(1, ...fun.map(x => x[1]));
  // insights
  const ins = [];
  if (!E.length) ins.push("No visits recorded in this period yet. Open the live site, browse around and chat buttons will start showing up here.");
  else {
    const bd = dv.indexOf(Math.max(...dv)); if (Math.max(...dv) > 0) ins.push(`Your best day was <b>${days[bd]}</b> with <b>${dv[bd]}</b> visits.`);
    const bh = hrs.indexOf(Math.max(...hrs)); if (Math.max(...hrs) > 0) ins.push(`Most people arrive around <b>${hr(bh)}</b>. That is a good time to post or reply fast.`);
    if (pl[0]) ins.push(`<b>${esc(pl[0][0])}</b> is your most wanted product (${pl[0][1].v} views, ${pl[0][1].a} price asks).`);
    if (ads.length) { const ta = top(ads, x => x.v)[0]; ins.push(`Your top ad is <b>${esc(ta[0])}</b> with ${ta[1]} taps.`); }
    if (srcs[0]) ins.push(`Most visitors come from <b>${esc(srcs[0][0])}</b> (${pct(srcs[0][1], views.length)}%).`);
    const mob = devs.find(d => d[0] === "Mobile"); if (mob) ins.push(`<b>${pct(mob[1], devs.reduce((a, d) => a + d[1], 0))}%</b> of visitors use a phone, so keep the mobile view great.`);
    ins.push(`<b>${conv}%</b> of visits end in a WhatsApp chat or enquiry (${leadSess} of ${sessions}).`);
    const drop = fun.filter(x => x[1]).length > 2 ? fun.reduce((m, x, i) => i && fun[i - 1][1] - x[1] > m[0] ? [fun[i - 1][1] - x[1], x[0]] : m, [0, ""]) : [0, ""]; if (drop[0] > 0) ins.push(`Biggest drop-off happens before <b>${drop[1]}</b>. Make the section above it shorter or more tempting.`);
  }
  const recent = [...ev].sort((a, b) => b.t - a.t).slice(0, 14);
  const lbl = { view: "visited the site", prod: "opened", wa: "tapped WhatsApp:", ad: "tapped ad", enq: "sent an enquiry:", search: "searched", cat: "browsed", sec: "reached", review: "left a review" };
  const ago = t => { const s = (now - t) / 1000; return s < 60 ? "just now" : s < 3600 ? Math.floor(s / 60) + "m ago" : s < 86400 ? Math.floor(s / 3600) + "h ago" : Math.floor(s / 86400) + "d ago"; };
  root.innerHTML = `<div class="adm-wrap">
  <header class="adm-top"><div class="adm-brand"><img src="/static/img/logo-s.png" alt=""><div><b>Techperp Admin</b><small>${src === "server" ? "Live data from all visitors" : "Data from this device only"}</small></div></div>
   <div class="adm-act"><a href="#home" class="adm-btn">View site</a><button class="adm-btn" id="aex">Export CSV</button><button class="adm-btn" id="alo">Log out</button></div></header>
  <div class="adm-range">${[[7, "7 days"], [14, "14 days"], [30, "30 days"], [3650, "All time"]].map(([d, t]) => `<button data-r="${d}" class="${d === range ? "on" : ""}">${t}</button>`).join("")}</div>
  ${src === "local" ? `<div class="adm-note">This copy keeps numbers in this browser only. On your Vercel site with storage connected (see README), this page shows every visitor.</div>` : ""}
  <section class="adm-kpis">
   <div><small>Visits</small><b>${fmt(sessions)}</b></div><div><small>Visitors</small><b>${fmt(visitors)}</b></div><div><small>Product views</small><b>${fmt(prods.length)}</b></div>
   <div><small>WhatsApp leads</small><b>${fmt(leads)}</b></div><div><small>Ad taps</small><b>${fmt(ads.length)}</b></div><div><small>Lead rate</small><b>${conv}%</b></div></section>
  <section class="adm-card wide"><h3>Smart insights</h3><ul class="adm-ins">${ins.map(x => `<li>${x}</li>`).join("")}</ul></section>
  <section class="adm-card wide"><h3>Visits and leads per day <span><i class="b"></i>Visits <i class="l"></i>Leads</span></h3>${chart(days, dv, dl)}</section>
  <div class="adm-grid">
   <section class="adm-card"><h3>Top products</h3>${pl.length ? `<table class="adm-t"><tr><th>Product</th><th>Views</th><th>Asks</th></tr>${pl.map(([n, o]) => `<tr><td>${esc(n)}</td><td>${o.v}</td><td>${o.a}</td></tr>`).join("")}</table>` : '<div class="adm-empty">No product views yet</div>'}</section>
   <section class="adm-card"><h3>Ad performance</h3>${rows(top(ads, x => x.v), "No ad taps yet")}</section>
   <section class="adm-card"><h3>Where visitors come from</h3>${rows(srcs)}</section>
   <section class="adm-card"><h3>Devices</h3>${rows(devs)}</section>
   <section class="adm-card"><h3>Busiest hours</h3><div class="adm-hrs">${hrs.map((n, h) => `<div title="${hr(h)}: ${n}"><i style="height:${Math.max(3, n / hm * 100)}%"></i><small>${h % 6 === 0 ? hr(h) : ""}</small></div>`).join("")}</div></section>
   <section class="adm-card"><h3>How far people scroll</h3>${fun.map(([n, c]) => `<div class="adm-row"><span>${n}</span><i style="--w:${Math.max(3, c / fm * 100)}%"></i><b>${c}</b></div>`).join("")}</section>
   <section class="adm-card"><h3>What people search for</h3>${rows(top(srch, x => x.v), "No searches yet")}</section>
   <section class="adm-card"><h3>Enquiry topics</h3>${rows(top(enq, x => x.v), "No contact-form enquiries yet")}</section>
   <section class="adm-card wide"><h3>Customer reviews (${revs.length})</h3>${revs.length ? revs.slice(-8).reverse().map(r => { const [s, n, ...t] = r.v.split("|"); return `<div class="adm-rev"><b>${esc(n)}</b> <span>${"★".repeat(+s || 0)}</span><p>${esc(t.join("|"))}</p></div>`; }).join("") : '<div class="adm-empty">No reviews yet</div>'}</section>
   <section class="adm-card wide"><h3>Live activity</h3>${recent.length ? recent.map(x => `<div class="adm-ev"><span>${x.d || ""}</span> ${lbl[x.e] || x.e} <b>${x.e === "view" ? esc(x.r || "") : esc((x.e === "review" ? "" : x.v) || "")}</b><small>${ago(x.t)}</small></div>`).join("") : '<div class="adm-empty">Nothing yet</div>'}</section>
  </div>
  <footer class="adm-foot"><button class="adm-btn" id="acl">Clear data on this device</button></footer></div>`;
  root.querySelectorAll("[data-r]").forEach(b => b.onclick = () => { range = +b.dataset.r; render(); });
  $("#alo").onclick = () => { ss.d("tp_adm"); ss.d("tp_pw"); ls.d("tp_admin"); location.hash = "#home"; };
  $("#acl").onclick = () => { if (confirm("Delete the analytics saved on this device?")) { ls.d("tp_ev"); boot(); } };
  $("#aex").onclick = () => { const c = "time,event,value,visitor,session,device,source\n" + ev.map(x => [new Date(x.t).toISOString(), x.e, x.v, x.vid, x.sid, x.d, x.r].map(v => '"' + String(v ?? "").replace(/"/g, '""') + '"').join(",")).join("\n"); const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([c], { type: "text/csv" })); a.download = "techperp-analytics.csv"; a.click(); };
}
addEventListener("hashchange", route); route();
})();
