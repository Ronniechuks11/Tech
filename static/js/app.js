(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const P = PRODUCTS, C = CFG;
const wa = t => `https://wa.me/${C.whatsapp || ""}?text=${encodeURIComponent(t)}`;
const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2200); };
const cover = p => { const m = p.media[0]; return m.t === "img" ? m.s.replace("/static/img/", "/static/img/t-") : m.p; };

// huge ads
const AD = [["a1",736,1308,"iPhone Pro"],["a2",736,1044,"PlayStation 5"],["a3",736,736,"PlayStation 5"],["a4",736,1318,"Headphones"],["a5",736,966,"Wireless headphones"],["a6",736,1104,"Samsung Galaxy Watch"],["a7",736,920,"Samsung Galaxy Watch"],["a8",736,912,"iPhone Pro"],["a9",736,942,"Samsung Galaxy S25"],["a10",736,1104,"Samsung Galaxy S22 Ultra"],["a11",564,705,"iPhone"],["a12",736,836,"Samsung Galaxy Ultra"],["a13",736,1307,"iPhone"],["a14",527,879,"Power bank"]];
$$(".ads").forEach(w => { w.innerHTML = w.dataset.a.split(",").map(n => { const a = AD[n - 1]; return `<a class="ad rv z wa-link" data-msg="Hello Techperp, I saw the ${a[3]} on your site. Is it available and what's the price?" href="#" target="_blank" rel="noopener" style="--r:${(a[1] / a[2]).toFixed(4)}"><div class="abg" data-p="-.08" style="background-image:url(/static/ads/${a[0]}.jpg)"></div><img src="/static/ads/${a[0]}.jpg" alt="${a[3]}" width="${a[1]}" height="${a[2]}" loading="lazy" decoding="async"><span class="ask">Ask on WhatsApp</span></a>`; }).join(""); });

// whatsapp links
$$(".wa-link").forEach(a => a.href = wa(a.dataset.msg));
$("#addr").textContent = $("#addrf").textContent = C.address;
$("#ig").textContent = $("#igf").textContent = "@" + C.instagram; $("#ig").href = $("#igf").href = "https://instagram.com/" + C.instagram;
if (C.phoneText) $("#phoneTxt").textContent = C.phoneText;

// marquee
const brands = ["Apple", "Samsung", "HP", "Acer", "Alienware", "PlayStation", "JBL", "Harman Kardon"];
$("#marq").innerHTML = [...brands, ...brands, ...brands, ...brands].map(b => `<span>${b}</span>`).join("");

// split headlines into animated words
$$(".split").forEach(h => {
  let n = 0;
  const walk = node => [...node.childNodes].forEach(c => {
    if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(w => { if (!w.trim()) { f.append(w); return; } const s = document.createElement("span"); s.className = "w"; s.innerHTML = `<span style="--d:${(n++ * .07).toFixed(2)}s">${w}</span>`; f.append(s); }); c.replaceWith(f); }
    else if (c.nodeType === 1) walk(c);
  });
  walk(h);
});

// collections
const cols = [["Phones", "iphone-stack", "iPhone, Samsung"], ["Laptops", "alienware", "HP, Acer, Alienware"], ["Gaming", "ps5-console", "PS5 and controllers"], ["Audio", "jbl", "Headphones, speakers"]];
$("#cols").innerHTML = cols.map((c, i) => `<a class="col rv z" style="--d:${i * .08}s" data-cat="${c[0]}" href="#products"><img src="/static/img/t-${c[1]}.jpg" alt="${c[0]}" loading="lazy"><span>${c[0]}<small>${P.filter(p => p.cat === c[0]).length} items</small></span></a>`).join("");

// products
let cat = "All", term = "";
const cats = ["All", ...new Set(P.map(p => p.cat))];
$("#chips").innerHTML = cats.map(c => `<button class="chip ${c === "All" ? "on" : ""}" data-c="${c}">${c}</button>`).join("");
function renderGrid() {
  const l = P.filter(p => (cat === "All" || p.cat === cat) && (p.name + p.cat + p.short + p.colors.join(" ")).toLowerCase().includes(term));
  $("#grid").innerHTML = l.length ? l.map((p, k) => `<article class="card rv" style="--d:${(k % 4) * .07}s"><div class="im" data-id="${p.id}"><span class="tag">${p.tag}</span><img src="${cover(p)}" alt="${p.name}" decoding="async">${p.media[0].t === "vid" ? '<span class="play"></span>' : ""}</div><div class="tx"><small>${p.cat}</small><h3>${p.name}</h3><p>${p.short}</p><div class="row"><button class="btn d" data-id="${p.id}">View</button><a class="btn wa" target="_blank" rel="noopener" href="${wa("Hello Techperp, I'm interested in the " + p.name + ". Is it available and what's the price?")}">Ask price</a></div></div></article>`).join("") : '<div class="none">No products match. Try another search.</div>';
  fx();
}
$("#chips").onclick = e => { const b = e.target.closest(".chip"); if (!b) return; setCat(b.dataset.c); };
function setCat(c) { cat = c; $$("#chips .chip").forEach(x => x.classList.toggle("on", x.dataset.c === c)); renderGrid(); }
$("#q").oninput = e => { term = e.target.value.trim().toLowerCase(); renderGrid(); };
document.addEventListener("click", e => { const a = e.target.closest("[data-cat]"); if (a) setCat(a.dataset.cat); const o = e.target.closest("#grid [data-id]"); if (o) openModal(o.dataset.id); });

// modal
const modal = $("#modal");
function openModal(id) {
  const p = P.find(x => x.id === id); if (!p) return;
  const show = m => m.t === "img" ? `<img src="${m.s}" alt="${p.name}">` : `<video src="${m.s}" poster="${m.p}" autoplay muted loop playsinline controls></video>`;
  $("#mbox").innerHTML = `<button class="mx" aria-label="Close">×</button><div class="mg"><div class="big" id="big">${show(p.media[0])}</div>${p.media.length > 1 ? `<div class="th">${p.media.map((m, i) => `<img class="${i ? "" : "on"}" data-i="${i}" src="${m.t === "img" ? m.s.replace("/static/img/", "/static/img/t-") : m.p}" alt="">`).join("")}</div>` : ""}</div>
  <div class="md"><div class="eyebrow" style="color:#a07d00">${p.cat}</div><h3>${p.name}</h3><p>${p.desc}</p><div><small style="color:#7a766d;letter-spacing:.12em;text-transform:uppercase;font-size:.75rem">Colours</small><div class="dots" style="margin-top:.5rem">${p.colors.map(c => `<span>${c}</span>`).join("")}</div></div><p style="font-weight:600;color:#111">Price: message us for today's price.</p><div class="btns" style="margin-top:auto"><a class="btn wa" target="_blank" rel="noopener" href="${wa("Hello Techperp, I'm interested in the " + p.name + ". Is it available and what's the price?")}">Order on WhatsApp</a></div></div>`;
  modal.classList.add("open"); document.body.style.overflow = "hidden";
  $(".mx").onclick = closeModal;
  $$(".th img").forEach(t => t.onclick = () => { $("#big").innerHTML = show(p.media[+t.dataset.i]); $$(".th img").forEach(x => x.classList.toggle("on", x === t)); });
}
function closeModal() { modal.classList.remove("open"); document.body.style.overflow = ""; setTimeout(() => $("#mbox").innerHTML = "", 400); }
modal.onclick = e => { if (e.target === modal) closeModal(); };
addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

// highlights (videos play only while on screen)
const reels = [["v6", "p6", "Fresh iPhone stock"], ["v2", "p2", "Unboxing the burgundy"], ["v5", "p5", "Galaxy Ultra"], ["v7", "p7", "Chargers in store"]];
$("#reels").innerHTML = reels.map((r, i) => `<div class="reel rv z" style="--d:${i * .08}s"><video data-src="/static/vid/${r[0]}.mp4" poster="/static/vid/${r[1]}.jpg" muted loop playsinline preload="none"></video><span>${r[2]}</span></div>`).join("");
const vio = new IntersectionObserver(es => es.forEach(e => { const v = e.target; if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause(); }), { threshold: .35 });
$$(".reel video").forEach(v => vio.observe(v));

// why
const why = [["Wide range", "Phones, tablets, laptops, gaming and audio under one roof."], ["Sealed-box stock", "Phones and consoles come in their original boxes."], ["Chat first", "Ask on WhatsApp, get availability and price, then decide."], ["Walk-in store", "Come see and hold the product before you buy."], ["Straight answers", "We tell you what's in stock, what's not, and what it costs."], ["Always something new", "Fresh arrivals land often, so check back or message us."]];
$("#whyg").innerHTML = why.map((w, i) => `<div class="rv" style="--d:${(i % 3) * .08}s"><b>${i + 1}</b><h3>${w[0]}</h3><p>${w[1]}</p></div>`).join("");

// reviews (real ones from data.js + ones left in this browser)
function saved() { try { return JSON.parse(localStorage.getItem("tp_reviews")) || []; } catch { return []; } }
function renderRevs() {
  const l = [...REVIEWS, ...saved()];
  $("#revs").innerHTML = l.length ? l.map((r, i) => `<div class="rev rv" style="--d:${(i % 3) * .08}s"><div class="s">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</div><p>${r.text.replace(/</g, "&lt;")}</p><b>${r.name.replace(/</g, "&lt;")}</b></div>`).join("") : '<div class="rev empty rv"><b style="font-family:var(--head);font-size:1.4rem;margin:0">Be the first to share your experience</b><p style="margin-top:.5rem">Shopped with Techperp? Leave a quick review below.</p></div>';
  fx();
}
$("#rform").onsubmit = e => { e.preventDefault(); const f = new FormData(e.target); if (f.get("website")) return; const l = saved(); l.push({ name: f.get("name"), stars: +f.get("stars"), text: f.get("text") }); try { localStorage.setItem("tp_reviews", JSON.stringify(l)); } catch {} e.target.reset(); renderRevs(); toast("Thanks for your review!"); };

// faq
const faq = [["How do I order?", "Message us on WhatsApp with the product you want. We confirm it's in stock and give you the current price, then we sort the rest together."], ["Why are prices not listed?", "Tech prices move often, so we confirm today's price with you directly on WhatsApp."], ["Can I visit the shop?", `Yes. You can find us at ${C.address}. Message us first so we can make sure your item is ready.`], ["Do you have the colour or storage I want?", "Stock changes quickly. Tell us the model, colour and storage and we will check."], ["Can I see the exact item first?", "Message us and we'll send photos or a short video of what's in stock, or you can come and see it in person."], ["What do you sell?", "iPhones, Samsung phones, iPads, HP, Acer and Alienware laptops, PlayStation consoles and controllers, headphones, speakers and chargers."]];
$("#faqs").innerHTML = faq.map((f, i) => `<div class="q rv" style="--d:${i * .05}s"><button>${f[0]}</button><div class="a"><p>${f[1]}</p></div></div>`).join("");
$("#faqs").onclick = e => { const b = e.target.closest("button"); if (!b) return; const q = b.parentElement, a = $(".a", q), open = q.classList.toggle("open"); a.style.maxHeight = open ? a.scrollHeight + "px" : 0; };

// contact form -> whatsapp
const upd = () => { $("#csend").href = wa(`Hello Techperp, my name is ${$("#cn").value || "(name)"}.\nI'm looking for: ${$("#ci").value}.\n${$("#cm").value}\nMy number: ${$("#cp").value}`); };
["#cn", "#cp", "#ci", "#cm"].forEach(s => $(s).addEventListener("input", upd)); upd();
$("#csend").addEventListener("click", e => { if ($("#cw").value) e.preventDefault(); else if (!$("#cn").value.trim()) { e.preventDefault(); toast("Please enter your name"); $("#cn").focus(); } });

// nav
const nav = $("#nav"), burger = $("#burger"), links = $("#links");
burger.onclick = () => { burger.classList.toggle("open"); links.classList.toggle("open"); };
links.onclick = e => { if (e.target.tagName === "A") { burger.classList.remove("open"); links.classList.remove("open"); } };
const secs = $$("main section[id]"), navA = $$("#links a");
function onScroll() {
  nav.classList.toggle("solid", scrollY > 30);
  let cur = "home"; secs.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) cur = s.id; });
  navA.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + cur));
  $$("[data-p]").forEach(el => { const r = el.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) return; el.style.transform = `translate3d(0,${((r.top + r.height / 2 - innerHeight / 2) * parseFloat(el.dataset.p) * -1).toFixed(1)}px,0)`; });
}
let tick = false; addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(() => { onScroll(); tick = false; }); } }, { passive: true });

// reveal + image fade
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12, rootMargin: "0px 0px -6% 0px" });
function fx() {
  $$(".rv:not(.seen),.split:not(.seen)").forEach(el => { el.classList.add("seen"); io.observe(el); });
  $$("img").forEach(i => { if (i.complete) i.classList.add("ld"); else i.addEventListener("load", () => i.classList.add("ld"), { once: true }); });
}

renderGrid(); renderRevs(); fx(); onScroll();
addEventListener("load", () => setTimeout(() => $("#curtain").classList.add("up"), 1500));
setTimeout(() => $("#curtain").classList.add("up"), 3200);
})();
