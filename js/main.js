/* וילה משק 19 | אתר לדוגמה
   כל הטקסטים, התמונות וחוות הדעת לקוחים מדף הוילה ב-Vila4u (צילום: רונן פרץ).
   הטלפון והמיקום – מדף המקום בגוגל מפות. */

const photo = (k) => `img/photos/${k}.jpg`;

// ---------- הגדרות ----------
const BIZ = {
  phone: "054-420-0966",          // מגוגל מפות
  wa: "972544200966",             // לבדוק שיש וואטסאפ במספר
  host: "גיא ונופר",
  name: "וילה משק 19",
  lat: 33.0752399, lng: 35.2952091,   // מהסיכה בגוגל מפות
  reviewsUrl: "https://www.vila4u.com/%D7%95%D7%99%D7%9C%D7%95%D7%AA_%D7%91%D7%A6%D7%A4%D7%95%D7%9F/%D7%92%D7%9C%D7%99%D7%9C_%D7%9E%D7%A2%D7%A8%D7%91%D7%99/%D7%90%D7%91%D7%9F_%D7%9E%D7%A0%D7%97%D7%9D/%D7%95%D7%99%D7%9C%D7%94_%D7%9E%D7%A9%D7%A7_19/",
  video: "_vxAw04xBeU",           // הסרטון שבדף שלהם
};

// תמונות הפתיחה
const HERO = ["house-pool", "pool-night", "jacuzzi-house"];

// קרוסלת הוילה (פנים)
const SUITE = [
  ["living-tv", "סלון מעוצב"], ["kitchen-island", "בר ומטבח מאובזר"], ["dining", "פינת אוכל גדולה"],
  ["bedroom-pool-view", "חדר שינה"], ["living-lamp", "הסלון"], ["bedroom-macrame", "חדר שינה"],
  ["dining-table", "פינת האוכל"], ["bedroom-wood", "חדר שינה"], ["kitchen", "המטבח"],
  ["bedroom-heart", "חדר שינה"], ["bedroom-green", "חדר שינה"], ["bathroom", "חדר רחצה פרטי"],
];

// המתחם החיצוני: כותרת + משפט מתוך התיאור שלהם
const YARD = [
  ["covered-pool", "בריכה מחוממת מקורה בחורף", "בריכת שחייה (מחוממת מקורה בחורף) ובטיחותית בגודל 10X4 מחולקת לבריכת ילדים עם ספסל ישיבה."],
  ["jacuzzi-night", "ג'קוזי ספא ענק", "ג'קוזי ספא ענק, ריהוט גן יוקרתי ותאורה לילית קסומה."],
  ["outdoor-kitchen", "פרגולה ומטבח חיצוני", "פרגולה ענקית 50 מ\"ר, מטבח חיצוני מפואר כולל פינת BBQ."],
  ["lawn-pingpong", "200 מ\"ר של מדשאות", "200 מ\"ר של מדשאות ירוקות (חוויה למשפחות עם ילדים)."],
  ["playground", "גן שעשועים", "רחבת מדשאות 200 מטר וגן שעשועים."],
  ["snooker-lounge", "פינג פונג וסנוקר", "שולחן פינג פונג וסנוקר מקצועי, מערכת סאונד חיצונית."],
  ["pool-lights", "תאורה לילית קסומה", "ריהוט גן איכותי, מטבח חיצוני מפואר כולל פינת BBQ ותאורה לילית קסומה."],
];

// הגלריה – לפי הגלריות בדף שלהם
const GALLERY = [
  ["house-pool", "day"], ["living-tv", "in"], ["covered-pool", "winter"], ["jacuzzi-night", "night"],
  ["kitchen-island", "in"], ["lawn-pingpong", "day"], ["pergola-table", "night"], ["bedroom-pool-view", "in"],
  ["pool-day", "day"], ["dining", "in"], ["pool-lights", "night"], ["playground", "day"],
  ["bedroom-macrame", "in"], ["covered-pool-steps", "winter"], ["outdoor-kitchen", "day"], ["pool-night", "night"],
  ["living-lamp", "in"], ["snooker-lounge", "day"], ["bedroom-wood", "in"], ["jacuzzi-day", "day"],
  ["bbq-night", "night"], ["dining-wine", "in"], ["pool-loungers", "day"], ["covered-pool-2", "winter"],
  ["bedroom-heart", "in"], ["pingpong", "day"], ["pergola-lounge", "night"], ["kitchen", "in"],
  ["snooker", "day"], ["jacuzzi-night-2", "night"], ["bedroom-green", "in"], ["garden", "day"],
  ["pool-bottles", "day"], ["bedroom-black", "in"], ["pool-night-3", "night"], ["bar-pergola", "day"],
  ["covered-pool-3", "winter"], ["bedroom-tv", "in"], ["lawn-palms", "day"], ["pingpong-night", "night"],
  ["bathroom", "in"], ["pool-kids", "day"], ["dining-table", "in"], ["pool-night-2", "night"], ["lawn-house", "day"],
];
const GAL_TABS = [["all", "הכל"], ["in", "גלריית פנים"], ["day", "המתחם ביום"], ["night", "המתחם בלילה"], ["winter", "מיוחד לחורף"]];

// חוות דעת מ-Vila4u (כפי שנכתבו)
const REVIEWS = [
  ["משפחת תפילין", "16.08.26", "ההגדרה של שלמות", "התארחנו במשק 19, משפחה מורחבת, והיה פשוט מושלם!! הבית מבהיק בניקיונו, רחב ידיים ומושקע, הלב והכוונה ניכרים בכל פינה במתחם, הבריכה נהדרת והחצר נפלאה!! ועל כל אלה, גיא ונופר- זוג מדהים, אנשים שכבר לא פוגשים כאלה, זמינים, טובים ומפנקים ללא סוף. לא רצינו לעזוב!! ממליצים בחום!! תזמינו מעכשיו לקיץ הבא.", ""],
  ["אפרת קורץ", "17.09.26", "יובלים", "סופ\"ש משפחתי קסום בכל קנה מידה. לא רצינו לעזוב !!! מוממלץ ביותר", ""],
  ["משפחת שם טוב", "28.07.26", "וילה משק19", "חוויה מהממת, וילה רחבת ידיים נקייה ומטופחת , מתאימה למשפחה עם כמה זוגות צעירים וילדים קטנים, איזור מושלם לטיולים,מזג אוויר נהדר ויחס נפלא של המארחים! מומלץ בחום!", ""],
];

// ---------- עזרים ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const waLink = (text) => `https://wa.me/${BIZ.wa}${text ? "?text=" + encodeURIComponent(text) : ""}`;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

$$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
$$("[data-tel]").forEach((a) => { a.href = "tel:" + BIZ.phone.replace(/-/g, ""); });
$$("[data-reviews]").forEach((a) => { a.href = BIZ.reviewsUrl; a.target = "_blank"; a.rel = "noopener"; });
$("#waze").href = `https://waze.com/ul?ll=${BIZ.lat},${BIZ.lng}&navigate=yes`;
$("#gmaps").href = `https://www.google.com/maps/search/?api=1&query=${BIZ.lat},${BIZ.lng}`;


// ---------- hero intro: split title into letters ----------
(() => {
  const w = $(".hero h1 .word");
  const txt = w.textContent, n = txt.replace(/ /g, "").length; let i = 0;
  w.innerHTML = txt.split(" ").map((word) => `<span class="wd"${/^\d+$/.test(word) ? ' dir="ltr"' : ""}>${[...word].map((c) => `<span class="ch" style="--i:${i++};--n:${n}" aria-hidden="true">${c}</span>`).join("")}</span>`).join(" ");
  document.body.classList.add("intro");
})();

// ---------- header ----------
const head = $(".head");
const onScroll = () => head.classList.toggle("solid", scrollY > innerHeight * 0.6);
addEventListener("scroll", onScroll, { passive: true }); onScroll();

const drawer = $(".drawer");
const openDrawer = (o) => { drawer.classList.toggle("open", o); document.body.classList.toggle("no-scroll", o); $(".burger").setAttribute("aria-expanded", o); if (o) $(".drawer .x").focus(); };
$(".burger").onclick = () => openDrawer(true);
$(".drawer .x").onclick = () => openDrawer(false);
drawer.addEventListener("click", (e) => { if (e.target === drawer || e.target.closest("a")) openDrawer(false); });
addEventListener("keydown", (e) => { if (e.key === "Escape") { openDrawer(false); closeLb(); } });

// ---------- hero slideshow ----------
const hero = $(".hero");
HERO.forEach((k, i) => {
  const d = document.createElement("div");
  d.className = "slide" + (i === 0 ? " on" : "");
  d.style.backgroundImage = `url(${photo(k)})`;
  hero.prepend(d);
});
const slides = $$(".hero .slide").reverse();
let hi = 0;
if (!reduce && slides.length > 1) setInterval(() => { slides[hi].classList.remove("on"); hi = (hi + 1) % slides.length; slides[hi].classList.add("on"); }, 6000);

// ---------- suite carousel ----------
function carousel(root, items, auto) {
  const track = $(".track", root), dots = root.nextElementSibling;
  track.innerHTML = items.map(([k, c]) => `<figure><img src="${photo(k)}" alt="${esc(c)}" loading="lazy"></figure>`).join("");
  dots.innerHTML = items.map((_, i) => `<button aria-label="תמונה ${i + 1}"></button>`).join("");
  const cap = $(".cap span", root);
  let i = 0, t;
  const go = (n) => {
    i = (n + items.length) % items.length;
    track.style.transform = `translateX(${i * 100}%)`;   // RTL: positive moves left
    $$("button", dots).forEach((b, j) => b.classList.toggle("on", j === i));
    if (cap) cap.textContent = items[i][1];
  };
  $(".prev", root).onclick = () => { go(i - 1); reset(); };
  $(".next", root).onclick = () => { go(i + 1); reset(); };
  $$("button", dots).forEach((b, j) => (b.onclick = () => { go(j); reset(); }));
  let x0 = null;
  root.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  root.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) { go(i + (dx > 0 ? 1 : -1)); reset(); } x0 = null; });
  const reset = () => { clearInterval(t); if (auto && !reduce) t = setInterval(() => go(i + 1), auto); };
  go(0); reset();
}
carousel($("#suite-car"), SUITE, 5000);

// ---------- yard split ----------
(() => {
  const pic = $("#yard .pic"), title = $("#yard h3"), text = $("#yard .txt p"), dots = $("#yard .dots"), box = $("#yard .fade-swap");
  pic.innerHTML = YARD.map(([k, h]) => `<img src="${photo(k)}" alt="${esc(h)}" loading="lazy">`).join("");
  dots.innerHTML = YARD.map((_, i) => `<button aria-label="${i + 1}"></button>`).join("");
  const imgs = $$("img", pic); let i = 0, t;
  const go = (n) => {
    i = (n + YARD.length) % YARD.length;
    imgs.forEach((im, j) => im.classList.toggle("on", j === i));
    $$("button", dots).forEach((b, j) => b.classList.toggle("on", j === i));
    box.classList.add("out");
    setTimeout(() => { title.textContent = YARD[i][1]; text.textContent = YARD[i][2]; box.classList.remove("out"); }, 300);
  };
  const reset = () => { clearInterval(t); if (!reduce) t = setInterval(() => go(i + 1), 6500); };
  $("#yard .yprev").onclick = () => { go(i - 1); reset(); };
  $("#yard .ynext").onclick = () => { go(i + 1); reset(); };
  $$("button", dots).forEach((b, j) => (b.onclick = () => { go(j); reset(); }));
  go(0); reset();
})();

// ---------- gallery (tabs) + lightbox ----------
const gal = $(".gal"), FIRST = 9, tabs = $(".gal-tabs"), moreBtn = $("#more");
let shown = GALLERY.map(([k]) => k), expanded = false;
tabs.innerHTML = GAL_TABS.map(([id, t], i) => `<button role="tab" data-tab="${id}" aria-selected="${i === 0}">${t}<small>${id === "all" ? GALLERY.length : GALLERY.filter((g) => g[1] === id).length}</small></button>`).join("");
const drawGal = (tab) => {
  shown = GALLERY.filter((g) => tab === "all" || g[1] === tab).map(([k]) => k);
  const cut = expanded || tab !== "all" ? shown.length : FIRST;
  gal.innerHTML = shown.map((k, i) => `<button data-i="${i}" ${i >= cut ? "hidden" : ""} aria-label="הגדלת תמונה"><img src="${photo(k)}" alt="" loading="lazy"></button>`).join("");
  moreBtn.parentElement.hidden = cut >= shown.length;
};
tabs.addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  $$("button", tabs).forEach((x) => x.setAttribute("aria-selected", x === b));
  drawGal(b.dataset.tab);
});
moreBtn.onclick = () => { expanded = true; $$(".gal [hidden]").forEach((b) => (b.hidden = false)); moreBtn.parentElement.hidden = true; };
drawGal("all");
const lb = $(".lb"), lbImg = $(".lb img"), lbCnt = $(".lb .cnt");
let li = 0, lastFocus;
const showLb = (n) => { li = (n + shown.length) % shown.length; lbImg.src = photo(shown[li]); lbCnt.textContent = `${li + 1} / ${shown.length}`; };
function closeLb() { if (!lb.classList.contains("open")) return; lb.classList.remove("open"); document.body.classList.remove("no-scroll"); lastFocus && lastFocus.focus(); }
gal.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; lastFocus = b; showLb(+b.dataset.i); lb.classList.add("open"); document.body.classList.add("no-scroll"); $(".lb .x").focus(); });
$(".lb .x").onclick = closeLb;
$(".lb .pv").onclick = () => showLb(li - 1);
$(".lb .nx").onclick = () => showLb(li + 1);
lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
addEventListener("keydown", (e) => { if (!lb.classList.contains("open")) return; if (e.key === "ArrowLeft") showLb(li + 1); if (e.key === "ArrowRight") showLb(li - 1); });

// ---------- video: loads YouTube only after a click ----------
// YouTube refuses embeds from a page with no web address (opened as a file: error 153),
// so there the video opens on YouTube itself.
$(".video-play").onclick = (e) => {
  if (location.protocol === "file:") { open(`https://www.youtube.com/watch?v=${BIZ.video}`, "_blank", "noopener"); return; }
  const box = e.currentTarget.parentElement;
  box.innerHTML = `<iframe src="https://www.youtube.com/embed/${BIZ.video}?autoplay=1&rel=0&playsinline=1" title="וילה משק 19 – סרטון" allow="autoplay; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
};

// ---------- reviews ----------
(() => {
  const row = $(".revs .row");
  row.innerHTML = REVIEWS.map(([n, d, h, t, r]) => `
    <article class="rv">
      <div class="q">”</div>
      <h4>${esc(h)}</h4>
      <p>${esc(t)}</p>
      <button class="rd" hidden>להמשך קריאה</button>
      ${r ? `<div class="reply"><b>תגובת ${BIZ.host}:</b> ${esc(r)}</div>` : ""}
      <div class="who"><div class="av">${esc(n.trim()[0])}</div><div class="nm">${esc(n)}</div><div class="stars" aria-label="5 מתוך 5">★★★★★</div>${d ? `<div class="dt">${d}</div>` : ""}</div>
    </article>`).join("");
  $$(".rv").forEach((c) => {
    const p = $("p", c), b = $(".rd", c);
    requestAnimationFrame(() => { if (p.scrollHeight > p.clientHeight + 2) b.hidden = false; });
    b.onclick = () => { c.classList.toggle("open"); b.textContent = c.classList.contains("open") ? "סגירה" : "להמשך קריאה"; };
  });
  const dots = $(".revs + .dots");
  let i = 0;
  const per = () => (innerWidth <= 600 ? 1 : innerWidth <= 900 ? 2 : 3);
  const pages = () => Math.max(1, REVIEWS.length - per() + 1);
  const draw = () => {
    dots.innerHTML = Array.from({ length: pages() }, (_, j) => `<button aria-label="${j + 1}" class="${j === i ? "on" : ""}"></button>`).join("");
    $$("button", dots).forEach((b, j) => (b.onclick = () => go(j)));
  };
  const go = (n) => {
    const few = REVIEWS.length <= per();
    $(".revs").classList.toggle("few", few);
    i = Math.min(Math.max(n, 0), pages() - 1);
    const card = $(".rv", row);
    row.style.transform = `translateX(${i * (card.offsetWidth + 18)}px)`;
    draw();
  };
  $(".revs .prev").onclick = () => go(i - 1);
  $(".revs .next").onclick = () => go(i + 1);
  let x0 = null;
  row.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
  row.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(i + (dx > 0 ? 1 : -1)); x0 = null; });
  addEventListener("resize", () => go(i));
  go(0);
})();

// ---------- availability calendar (data: js/availability.js, from Vila4u) ----------
const DAY = 864e5;
const iso = (t) => new Date(t).toISOString().slice(0, 10);
const parse = (d) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10));
const heDate = (d) => d.split("-").reverse().join(".");
const BUSY = new Set(AVAIL.busy);
const nightsFree = (a, b) => { for (let t = parse(a); t < parse(b); t += DAY) if (BUSY.has(iso(t))) return false; return true; };
const cal = (() => {
  const root = $(".cal"), months = $(".cal-months", root), sum = $(".cal-sum", root);
  const go = $(".cal-go", root), clr = $(".cal-clear", root);
  const MONTHS = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];
  const now = new Date(), todayIso = iso(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  const first = todayIso > AVAIL.from ? todayIso : AVAIL.from, last = AVAIL.to;
  let y = +first.slice(0, 4), m = +first.slice(5, 7) - 1, cin = null, cout = null;
  $(".cal-note", root).textContent = `הזמינות לפי לוח הזמינות של הוילה ב-Vila4u, עודכן ב-${heDate(AVAIL.updated)}. האישור הסופי מול גיא ונופר.`;
  const count = () => (innerWidth <= 700 ? 1 : 2);
  const monthHtml = (yy, mm) => {
    const start = Date.UTC(yy, mm, 1), days = new Date(Date.UTC(yy, mm + 1, 0)).getUTCDate(), pad = new Date(start).getUTCDay();
    let h = `<div class="cal-m"><h3>${MONTHS[mm]} ${yy}</h3><div class="cal-g"><b>א</b><b>ב</b><b>ג</b><b>ד</b><b>ה</b><b>ו</b><b>ש</b>${"<span></span>".repeat(pad)}`;
    for (let i = 0; i < days; i++) {
      const d = iso(start + i * DAY), cls = [];
      const out = d < first || d > last, busy = BUSY.has(d);
      const canOut = cin && !cout && d > cin && nightsFree(cin, d);   // a busy day can still be the day you leave
      if (out) cls.push("off"); else if (busy) cls.push("busy");
      if (canOut) cls.push("can-out");
      if (d === cin) cls.push("cin"); if (d === cout) cls.push("cout");
      if (cin && cout && d > cin && d < cout) cls.push("mid");
      const dis = out || (busy && !canOut);
      const label = `${heDate(d)}${busy ? " – תפוס" : out ? "" : " – פנוי"}`;
      h += `<button type="button" data-d="${d}" class="${cls.join(" ")}" ${dis ? "disabled" : ""} aria-label="${label}" aria-pressed="${d === cin || d === cout}">${i + 1}${d === cin ? "<em>הגעה</em>" : d === cout ? "<em>עזיבה</em>" : ""}</button>`;
    }
    return h + "</div></div>";
  };
  const draw = () => {
    let h = "", yy = y, mm = m;
    for (let k = 0; k < count(); k++) { h += monthHtml(yy, mm); mm++; if (mm > 11) { mm = 0; yy++; } }
    months.innerHTML = h;
    $(".cal-prev", root).disabled = `${y}-${String(m + 1).padStart(2, "0")}` <= first.slice(0, 7);
    $(".cal-next", root).disabled = `${yy}-${String(mm + 1).padStart(2, "0")}` > last.slice(0, 7);
    const n = cin && cout ? (parse(cout) - parse(cin)) / DAY : 0;
    sum.innerHTML = !cin ? "" : !cout ? `הגעה: <b>${heDate(cin)}</b> · בחרו תאריך עזיבה`
      : `הגעה: <b>${heDate(cin)}</b> · עזיבה: <b>${heDate(cout)}</b> · ${n === 1 ? "לילה אחד" : n + " לילות"} · <span class="ok">פנוי</span>`;
    go.hidden = !(cin && cout); clr.hidden = !cin;
    const stIn = $(".st-in", root), stOut = $(".st-out", root);
    stIn.className = "st-in " + (cin ? "done" : "now");
    stOut.className = "st-out " + (cout ? "done" : cin ? "now" : "");
    $("small", stIn).textContent = cin ? heDate(cin) : "בחרו יום";
    $("small", stOut).textContent = cout ? heDate(cout) : cin ? "עכשיו בחרו יום" : "בחרו יום";
    root.classList.toggle("picking-out", !!(cin && !cout));
  };
  const set = (a, b) => {
    cin = a; cout = b;
    $("#cin").value = a || ""; $("#cout").value = b || "";
    if (a) $("#cout").min = a;
    checkForm(); draw();
  };
  months.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-d]"); if (!b || b.disabled) return;
    const d = b.dataset.d;
    if (cin && !cout && d > cin && nightsFree(cin, d)) set(cin, d);
    else if (!BUSY.has(d)) { set(d, null); const st = $(".st-out", root); st.classList.remove("pulse"); void st.offsetWidth; st.classList.add("pulse"); }
  });
  // preview the stay while choosing the day you leave
  months.addEventListener("mouseover", (e) => {
    const b = e.target.closest("button[data-d]");
    $$(".pv", months).forEach((x) => x.classList.remove("pv"));
    if (!b || !cin || cout || !b.classList.contains("can-out")) return;
    $$("button[data-d]", months).forEach((x) => { if (x.dataset.d > cin && x.dataset.d <= b.dataset.d) x.classList.add("pv"); });
  });
  months.addEventListener("mouseleave", () => $$(".pv", months).forEach((x) => x.classList.remove("pv")));
  const step = (k) => { m += k * count(); while (m > 11) { m -= 12; y++; } while (m < 0) { m += 12; y--; } draw(); };
  $(".cal-prev", root).onclick = () => step(-1);
  $(".cal-next", root).onclick = () => step(1);
  clr.onclick = () => set(null, null);
  let w = innerWidth; addEventListener("resize", () => { if ((w <= 700) !== (innerWidth <= 700)) { w = innerWidth; draw(); } });
  draw();
  return { set };
})();

// warn in the form when the chosen dates include a night that is taken
function checkForm() {
  const a = $("#cin").value, b = $("#cout").value, warn = $(".form-warn");
  const bad = a && b && b > a && !nightsFree(a, b);
  warn.hidden = !bad;
  if (bad) warn.textContent = "לפי לוח הזמינות חלק מהלילות בתאריכים האלה תפוסים – אפשר לשלוח בכל זאת ולשאול את גיא ונופר.";
  return !bad;
}
["#cin", "#cout"].forEach((id) => $(id).addEventListener("change", checkForm));

// ---------- contact form -> WhatsApp ----------
const now0 = new Date(), today = iso(Date.UTC(now0.getFullYear(), now0.getMonth(), now0.getDate()));
$$('.form input[type=date]').forEach((d) => (d.min = today));
$("#cin").addEventListener("change", (e) => { $("#cout").min = e.target.value; });
$(".form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const fmt = (v) => (v ? v.split("-").reverse().join(".") : "");
  const lines = [`שלום ${BIZ.host}, אשמח לבדוק זמינות ב${BIZ.name}`];
  if (f.get("name")) lines.push("שם: " + f.get("name"));
  if (f.get("cin")) lines.push(`תאריכים: ${fmt(f.get("cin"))}${f.get("cout") ? " עד " + fmt(f.get("cout")) : ""}`);
  if (f.get("guests")) lines.push("מספר אורחים: " + f.get("guests"));
  if (f.get("msg")) lines.push(f.get("msg"));
  open(waLink(lines.join("\n")), "_blank", "noopener");
});




// ---------- cookie notice ----------
(() => {
  const c = $(".cookie"), KEY = "meshek19-cookies";
  let saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved) return;
  document.body.classList.add("cookie-open");
  setTimeout(() => { c.hidden = false; requestAnimationFrame(() => c.classList.add("in")); }, 1200);
  const close = (v) => { try { localStorage.setItem(KEY, v); } catch (e) {} c.classList.remove("in"); document.body.classList.remove("cookie-open"); setTimeout(() => (c.hidden = true), 400); };
  $(".ok", c).onclick = () => close("yes");
  $(".no", c).onclick = () => close("no");
})();

// ---------- accessibility ----------
const a11y = $(".a11y");
$(".a11y-btn").onclick = () => { const o = a11y.classList.toggle("open"); $(".a11y-btn").setAttribute("aria-expanded", o); };
$$(".a11y [data-cls]").forEach((b) => (b.onclick = () => { const on = document.body.classList.toggle(b.dataset.cls); b.setAttribute("aria-pressed", on); }));

// ---------- reveal on scroll ----------
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
$$(".rv-in").forEach((el) => io.observe(el));

// active link in drawer
const secs = $$("main section[id]");
const io2 = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) $$(".drawer a.l").forEach((a) => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id)); }), { rootMargin: "-45% 0px -50% 0px" });
secs.forEach((s) => io2.observe(s));
$("#year").textContent = new Date().getFullYear();
