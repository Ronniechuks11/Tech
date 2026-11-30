// ===== TECHPERP — edit this file: WhatsApp number, address, products, reviews =====
window.CFG = {
  brand: "Techperp",
  whatsapp: "2348165122465",                 // <-- put the business WhatsApp number here, e.g. "2348012345678" (country code, no +)
  phoneText: "0816 512 2465 (WhatsApp, 24/7) · 0903 702 4212 (8am–7pm)",                // <-- shown on the page, e.g. "0801 234 5678"
  address: "No. 28 St. Michael's, Aba, Abia State · No. 4a Otigba Computer Village, Ikeja, Lagos",
  instagram: "techperp"
};

// Real customer reviews go here, e.g. { name: "Ada", stars: 5, text: "Smooth buying experience." }
window.REVIEWS = [];

const i = (s) => ({ t: "img", s: `/static/img/${s}.jpg` });
const v = (n) => ({ t: "vid", s: `/static/vid/v${n}.mp4`, p: `/static/vid/p${n}.jpg` });

window.PRODUCTS = [
  { id: "iphone-sealed", name: "iPhone (Sealed Box)", cat: "Phones", tag: "Sealed", colors: ["Burgundy", "Lavender", "Black"],
    short: "Brand-new iPhones in sealed boxes.", desc: "Fresh stock of iPhones in sealed boxes, available in several colours. Message us with the model and storage you want and we will confirm what is in stock.",
    media: [i("iphone-stack"), i("iphone-duo"), i("iphone-black"), v(6)] },
  { id: "iphone-orange", name: "iPhone (Orange)", cat: "Phones", tag: "In store", colors: ["Orange"],
    short: "A standout orange iPhone, boxed.", desc: "Hard-to-miss orange iPhones, boxed and ready. Ask us for the exact model and storage available today.",
    media: [v(1)] },
  { id: "iphone-silver", name: "iPhone (Silver)", cat: "Phones", tag: "In store", colors: ["Silver"],
    short: "Clean silver iPhone, ready to go.", desc: "A silver iPhone you can see running in the video. Message us for the model, storage and current price.",
    media: [v(4)] },
  { id: "iphone-16-plus", name: "iPhone 16 Plus", cat: "Phones", tag: "In store", colors: ["Pink", "Teal", "Black"],
    short: "iPhone 16 Plus in pink, teal and black.", desc: "The large-screen iPhone 16 Plus in a choice of colours. Ask us which colour and storage are available right now.",
    media: [i("iphone16plus")] },
  { id: "samsung-galaxy-ultra", name: "Samsung Galaxy Ultra", cat: "Phones", tag: "In store", colors: ["Cream"],
    short: "Samsung's flagship Ultra with the big display.", desc: "A Samsung Galaxy Ultra in cream. Message us for the exact model, storage and price.",
    media: [v(5)] },
  { id: "ipad-10th-gen", name: "iPad (10th Gen)", cat: "Tablets", tag: "Sealed", colors: ["Pink", "Blue", "Silver"],
    short: "iPad 10th Gen in three colours.", desc: "The iPad 10th Gen in pink, blue and silver, with cases available. Ask us about storage and Wi-Fi or cellular.",
    media: [i("ipad-boxes"), i("ipad-blue")] },
  { id: "hp-elitebook", name: "HP EliteBook", cat: "Laptops", tag: "In store", colors: ["Grey"],
    short: "Slim business laptop with a backlit keyboard.", desc: "A slim HP EliteBook with a backlit keyboard, great for work and study. Ask us about processor, RAM and storage.",
    media: [i("hp-elitebook-1"), i("hp-elitebook-2")] },
  { id: "hp-elite-x2", name: "HP Elite x2 (Detachable)", cat: "Laptops", tag: "In store", colors: ["Silver"],
    short: "A tablet and laptop in one.", desc: "The HP Elite x2: detach the screen to use it as a tablet, attach the keyboard to work like a laptop.",
    media: [i("hp-x2")] },
  { id: "hp-x360", name: "HP x360 Convertible", cat: "Laptops", tag: "In store", colors: ["Black"],
    short: "Flip it into tent or tablet mode.", desc: "A touch-screen HP convertible that folds into tent or tablet mode. Compact and easy to carry.",
    media: [i("hp-x360")] },
  { id: "acer-aspire", name: "Acer Aspire", cat: "Laptops", tag: "In store", colors: ["Black"],
    short: "Everyday laptop with a full-size keyboard.", desc: "A dependable Acer Aspire with a full-size keyboard and number pad, running Windows 10.",
    media: [i("acer-1"), i("acer-2")] },
  { id: "alienware-gaming", name: "Alienware Gaming Laptop", cat: "Laptops", tag: "Gaming", colors: ["Dark Grey"],
    short: "High-performance gaming laptop with RGB lighting.", desc: "An Alienware gaming laptop with the signature rear light bar. Message us for specs and price.",
    media: [i("alienware")] },
  { id: "ps5-slim-box", name: "PlayStation 5 Slim (1TB)", cat: "Gaming", tag: "Sealed", colors: ["White"],
    short: "PS5 Slim 1TB in the box.", desc: "The PlayStation 5 Slim, 1TB, boxed. Ask us about the disc or digital edition and what is in stock.",
    media: [i("ps5-boxes")] },
  { id: "ps5-slim-bundle", name: "PS5 Slim + 2 Controllers + Case", cat: "Gaming", tag: "Bundle", colors: ["White"],
    short: "Console with two controllers and a carry case.", desc: "A PS5 Slim console with two DualSense controllers and a red Spider-Man carry case. Ready for game night.",
    media: [i("ps5-console")] },
  { id: "ps4-dualshock", name: "PS4 DualShock 4 Controller", cat: "Gaming", tag: "Boxed", colors: ["Black"],
    short: "Wireless DualShock 4 controllers.", desc: "Boxed Sony DualShock 4 wireless controllers for PS4. Ask us about colours in stock.",
    media: [i("ds4")] },
  { id: "jbl-tune", name: "JBL Tune Headphones", cat: "Audio", tag: "Boxed", colors: ["Black", "Blue"],
    short: "JBL Tune 760NC, 510BT and Pure Bass.", desc: "JBL wireless headphones including the Tune 760NC with active noise cancelling and the Tune 510BT. Ask us which are in stock.",
    media: [i("jbl")] },
  { id: "over-ear-headphones", name: "Wireless Over-Ear Headphones", cat: "Audio", tag: "Boxed", colors: ["Space Grey"],
    short: "Premium over-ear wireless headphones.", desc: "Premium over-ear wireless headphones in a boxed pack. Message us for the exact model and price.",
    media: [i("headphones")] },
  { id: "bluetooth-speaker", name: "Portable Bluetooth Speaker", cat: "Audio", tag: "In store", colors: ["Black"],
    short: "Big sound with a carry-ring handle.", desc: "A portable Bluetooth speaker with a ring handle, built for the room or the road.",
    media: [v(3)] },
  { id: "fast-chargers", name: "Fast Chargers & Cables", cat: "Accessories", tag: "In store", colors: ["White"],
    short: "Wall adapters with cables, boxed.", desc: "Boxed wall chargers with cables for your phone. Ask us for the right one for your device.",
    media: [v(7)] }
];
