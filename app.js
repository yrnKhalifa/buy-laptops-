// ====== SETTINGS (edit these) ======
var STORE_NAME = "LaptopHub";
var WHATSAPP = "233540441560";   // your number: country code first, no + or spaces
var CURRENCY = "₵";
var MARKUP = 200;                // amount added to every listed price
var CREATOR = "Khalifa";         // shown in the footer
// Christmas promo: switches itself on and off by date (uses the visitor's phone date)
var PROMO = { percent: 5, start: "2026-12-15", end: "2027-01-01", title: "🎄 5% OFF – CHRISTMAS DEALS 🎄", text: "Laptops | Desktops | Monitors | Printers | Etc. All on promo", until: "1st January 2027" };
// ===================================

var PAGE = 24, shown = PAGE, cat = "", cart = {}, mode = "", POLICY_KEY = "lh_policy_accepted";
var CARTSVG = '<svg viewBox="0 0 24 24"><path d="M3 4h2l2.4 10.5a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 1-.8L20 8H6"/><circle cx="9.5" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/></svg>';
var ICONS = {"Laptops":"💻","Phones":"📱","Monitors":"🖥️","Projectors":"📽️","Networking":"📶","Printers & Scanners":"🖨️","Power & UPS":"🔋","Watches":"⌚","Parts & Storage":"💾","Desktops & All-in-One":"🖥️"};
var STUB = { style: {}, value: "", innerHTML: "", textContent: "", hidden: false, classList: { add: function () {}, remove: function () {}, toggle: function () {} }, addEventListener: function () {}, appendChild: function () {}, setAttribute: function () {}, getAttribute: function () { return null; }, querySelector: function () { return STUB; }, querySelectorAll: function () { return []; }, focus: function () {}, scrollIntoView: function () {} };
var $ = function (id) { return document.getElementById(id) || STUB; };
function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
function price(n) { return n + MARKUP; }
function dateAt(s, endOfDay) { var p = s.split("-"); return endOfDay ? new Date(+p[0], +p[1] - 1, +p[2], 23, 59, 59) : new Date(+p[0], +p[1] - 1, +p[2], 0, 0, 0); }
function promoOn() { var n = new Date(); return n >= dateAt(PROMO.start, false) && n <= dateAt(PROMO.end, true); }
function priceNow(n) { return promoOn() ? Math.round(price(n) * (100 - PROMO.percent) / 100) : price(n); }
function money(n) { return CURRENCY + n.toLocaleString("en-US"); }
function waLink(text) { return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text); }
var BLANK = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
function imgSrc(k) { return (window.IMGS && window.IMGS[k]) || (/\.|^data:/.test(k) ? k : BLANK); }
function onImages() { [].forEach.call(document.querySelectorAll("img[data-k]"), function (im) { var u = imgSrc(im.getAttribute("data-k")); if (u !== BLANK) im.src = u; }); }
function labelPrice(l, n) { return esc(l) + (/\bfor$/i.test(l) ? " " : ": ") + money(priceNow(n)); }

// ---------- setup ----------
(function init() {
  document.title = STORE_NAME + " – Laptops & Tech";
  $("logo").textContent = STORE_NAME;
  $("waTop").href = waLink("Hello " + STORE_NAME + ", I’d like to ask about a product.");
  $("yr").textContent = new Date().getFullYear();
  $("storeName").textContent = STORE_NAME;
  $("creator").textContent = CREATOR;
  var seen = {}, counts = {};
  PRODUCTS.forEach(function (p) {
    counts[p.cat] = (counts[p.cat] || 0) + 1;
    if (!seen["b" + p.brand]) { seen["b" + p.brand] = 1; var o = document.createElement("option"); o.textContent = p.brand; $("brand").appendChild(o); }
    if (p.cond && !seen["c" + p.cond]) { seen["c" + p.cond] = 1; var c = document.createElement("option"); c.textContent = p.cond; $("cond").appendChild(c); }
  });
  var cats = Object.keys(counts).sort(function (a, b) { return counts[b] - counts[a]; });
  var html = '<button class="chip on" data-cat="">All (' + PRODUCTS.length + ')</button>';
  cats.forEach(function (c) { html += '<button class="chip" data-cat="' + esc(c) + '">' + esc(c) + ' (' + counts[c] + ')</button>'; });
  $("chips").innerHTML = html;
  var mh = '<button class="mitem" data-cat="">All products <span>' + PRODUCTS.length + '</span></button>';
  cats.forEach(function (c) { mh += '<button class="mitem" data-cat="' + esc(c) + '">' + esc(c) + ' <span>' + counts[c] + '</span></button>'; });
  $("mCats").innerHTML = mh;
  $("navChat").href = waLink("Hello " + STORE_NAME + ", I’d like to ask about a product.");
  $("mChat").href = $("navChat").href;
  if (promoOn()) {
    var left = Math.ceil((dateAt(PROMO.end, true) - new Date()) / 86400000);
    $("promo").innerHTML = "<strong>" + PROMO.title + "</strong><span>" + PROMO.text + "</span><em>From today to " + PROMO.until + " · " + (left <= 1 ? "Last day!" : left + " days left") + "</em>";
    $("promo").hidden = false;
  }
})();

render(true);


// ---------- drawn pictures for products that have no photo yet ----------
var BRANDCOL = { "HP": "#0a7fc2", "Dell": "#0f6aa6", "Lenovo": "#d92b21", "Apple": "#4b5563", "Microsoft": "#0a8fd6", "Acer": "#6aa51a", "Asus": "#0b4a8f", "Canon": "#c8102e", "MSI": "#c1121f", "BenQ": "#5b2a86", "D-Link": "#0a5aa8", "TP-Link": "#2a8f5b", "APC": "#2f8f3a" };
function art(p) {
  var c = BRANDCOL[p.brand] || "#0a6cff", b = p.brand === "Other" ? "" : esc(p.brand);
  var t = function (y, s) { return '<text x="100" y="' + y + '" text-anchor="middle" font-size="' + (s || 18) + '" font-weight="700" fill="#fff" font-family="system-ui,sans-serif">' + b + '</text>'; };
  var open = '<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + esc(p.name) + '">';
  var g = {
    "Laptops": '<rect x="44" y="20" width="112" height="76" rx="6" fill="#1f2937"/><rect x="50" y="26" width="100" height="64" rx="3" fill="' + c + '"/>' + t(65, 20) + '<path d="M22 100h156l-9 15a6 6 0 0 1-5 3H36a6 6 0 0 1-5-3z" fill="#aab3bf"/><rect x="84" y="102" width="32" height="4" rx="2" fill="#6b7480"/>',
    "Desktops & All-in-One": '<rect x="34" y="18" width="132" height="86" rx="7" fill="#e5e9ef" stroke="#c4cbd5"/><rect x="40" y="24" width="120" height="68" rx="3" fill="' + c + '"/>' + t(64, 20) + '<path d="M88 104h24l6 24H82z" fill="#c4cbd5"/><rect x="66" y="126" width="68" height="6" rx="3" fill="#aab3bf"/>',
    "Monitors": '<rect x="30" y="20" width="140" height="84" rx="6" fill="#1f2937"/><rect x="35" y="25" width="130" height="70" rx="2" fill="' + c + '"/>' + t(66, 20) + '<path d="M90 104h20l4 22H86z" fill="#aab3bf"/><rect x="68" y="124" width="64" height="6" rx="3" fill="#8a94a1"/>',
    "Phones": '<rect x="68" y="10" width="64" height="130" rx="12" fill="#1f2937"/><rect x="73" y="16" width="54" height="118" rx="8" fill="' + c + '"/><rect x="90" y="19" width="20" height="5" rx="2.5" fill="#1f2937"/><text x="100" y="82" text-anchor="middle" font-size="12" font-weight="700" fill="#fff" font-family="system-ui,sans-serif">' + b + '</text>',
    "Projectors": '<rect x="28" y="48" width="144" height="58" rx="10" fill="#e5e9ef" stroke="#c4cbd5"/><circle cx="72" cy="77" r="20" fill="#1f2937"/><circle cx="72" cy="77" r="12" fill="' + c + '"/><rect x="108" y="64" width="46" height="6" rx="3" fill="#aab3bf"/><rect x="108" y="78" width="30" height="6" rx="3" fill="#aab3bf"/><rect x="48" y="106" width="14" height="8" fill="#8a94a1"/><rect x="138" y="106" width="14" height="8" fill="#8a94a1"/>',
    "Printers & Scanners": '<rect x="58" y="14" width="84" height="38" rx="3" fill="#fff" stroke="#c4cbd5"/><rect x="30" y="50" width="140" height="58" rx="8" fill="#4b5563"/><rect x="50" y="86" width="100" height="40" rx="3" fill="#fff" stroke="#c4cbd5"/><circle cx="152" cy="68" r="5" fill="' + c + '"/>' + '<rect x="64" y="94" width="72" height="4" rx="2" fill="#c4cbd5"/><rect x="64" y="104" width="52" height="4" rx="2" fill="#c4cbd5"/>',
    "Networking": '<rect x="30" y="76" width="140" height="36" rx="8" fill="#1f2937"/><circle cx="52" cy="94" r="4" fill="#34d399"/><circle cx="68" cy="94" r="4" fill="' + c + '"/><circle cx="84" cy="94" r="4" fill="#9aa4b2"/><rect x="108" y="88" width="46" height="12" rx="3" fill="#374151"/><path d="M48 76 40 30M100 76V22M152 76l8-46" stroke="#4b5563" stroke-width="6" stroke-linecap="round"/>',
    "Power & UPS": '<rect x="46" y="22" width="108" height="100" rx="10" fill="#1f2937"/><rect x="54" y="30" width="92" height="30" rx="4" fill="' + c + '"/><path d="M104 36 88 56h12l-4 14 18-22h-12z" fill="#fff"/><circle cx="76" cy="90" r="6" fill="#4b5563"/><circle cx="100" cy="90" r="6" fill="#4b5563"/><circle cx="124" cy="90" r="6" fill="#4b5563"/><rect x="62" y="106" width="76" height="6" rx="3" fill="#4b5563"/>',
    "Watches": '<rect x="82" y="4" width="36" height="36" rx="6" fill="#4b5563"/><rect x="82" y="110" width="36" height="36" rx="6" fill="#4b5563"/><rect x="58" y="34" width="84" height="82" rx="20" fill="#1f2937"/><rect x="64" y="40" width="72" height="70" rx="15" fill="' + c + '"/><text x="100" y="82" text-anchor="middle" font-size="22" font-weight="700" fill="#fff" font-family="system-ui,sans-serif">10:09</text>',
    "Parts & Storage": '<rect x="40" y="30" width="120" height="90" rx="8" fill="#9aa4b2"/><rect x="46" y="36" width="108" height="78" rx="5" fill="#cfd6df"/><circle cx="100" cy="75" r="26" fill="#aab3bf"/><circle cx="100" cy="75" r="8" fill="#6b7480"/><path d="M100 75 124 56" stroke="' + c + '" stroke-width="5" stroke-linecap="round"/><rect x="62" y="116" width="76" height="8" fill="#6b7480"/>'
  };
  return open + (g[p.cat] || g["Laptops"]) + '</svg>';
}

// ---------- products ----------
function filtered() {
  var q = $("q").value.toLowerCase().trim(), b = $("brand").value, c = $("cond").value, s = $("sort").value;
  var list = PRODUCTS.filter(function (p) {
    return (!cat || p.cat === cat) && (!b || p.brand === b) && (!c || p.cond === c) &&
      (!q || (p.name + " " + p.brand + " " + p.cat + " " + p.short.join(" ")).toLowerCase().indexOf(q) > -1);
  });
  if (s === "lo") list.sort(function (a, b) { return a.price - b.price; });
  if (s === "hi") list.sort(function (a, b) { return b.price - a.price; });
  return list;
}
function card(p) {
  var pic;
  if (p.imgs.length) pic = '<div class="pic"><img class="main" data-k="' + p.imgs[0] + '" src="' + imgSrc(p.imgs[0]) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async">';
  else pic = '<div class="pic art">' + art(p) + '<span class="soon">Photo on request</span>';
  if (promoOn()) pic += '<span class="badge-off">-' + PROMO.percent + '%</span>';
  if (p.cond) pic += '<span class="cond">' + esc(p.cond) + '</span>';
  pic += '</div>';
  var save = price(p.price) - priceNow(p.price);
  var d = document.createElement("article");
  d.className = "card"; d.setAttribute("data-pid", p.id);
  d.innerHTML = pic + '<div class="body"><h3>' + esc(p.name) + '</h3><p class="specs">' + esc(p.short.slice(0, 3).join(" · ")) + '</p>' +
    '<div class="pbar"><div class="pcol"><div class="price">' + money(priceNow(p.price)) + (promoOn() ? '<s>' + money(price(p.price)) + '</s>' : '') + '</div>' +
    (promoOn() && save > 0 ? '<div class="save">You save ' + money(save) + '</div>' : '') +
    (p.alts.length ? '<div class="alt">+' + p.alts.length + ' more option' + (p.alts.length > 1 ? 's' : '') + '</div>' : '') +
    '</div><button class="addbtn" data-id="' + p.id + '" aria-label="Add to order">' + CARTSVG + '</button></div></div>';
  return d;
}
function openDetail(id) {
  var p = PRODUCTS.filter(function (x) { return String(x.id) === String(id); })[0]; if (!p) return;
  var main = p.imgs.length ? '<div class="dmain"><img class="dimg" data-k="' + p.imgs[0] + '" src="' + imgSrc(p.imgs[0]) + '" alt="' + esc(p.name) + '"></div>' : '<div class="dmain">' + art(p) + '</div>';
  var th = p.imgs.length > 1 ? '<div class="dthumbs">' + p.imgs.map(function (u, i) { return '<img data-k="' + u + '" data-i="' + i + '" class="' + (i ? "" : "on") + '" src="' + imgSrc(u) + '" alt="Photo ' + (i + 1) + '">'; }).join("") + '</div>' : "";
  var alts = p.alts.map(function (a) { return '<p class="alt">' + (a.l ? labelPrice(a.l, a.p) : money(priceNow(a.p))) + '</p>'; }).join("");
  var specs = p.more.length ? '<ul class="dspecs">' + p.more.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : "";
  $("dBody").innerHTML = main + th + (p.cond ? '<span class="tag">' + esc(p.cond) + "</span>" : "") + '<h2 class="dtitle">' + esc(p.name) + '</h2>' +
    (p.pl ? '<p class="alt">' + esc(p.pl) + '</p>' : "") + '<div class="dprice">' + money(priceNow(p.price)) + (promoOn() ? ' <s>' + money(price(p.price)) + '</s>' : '') + '</div>' + alts + specs +
    '<button class="add" data-id="' + p.id + '" style="width:100%">Add to order</button>';
  $("detail").classList.add("open"); document.body.style.overflow = "hidden";
}
function closeDetail() { $("detail").classList.remove("open"); document.body.style.overflow = ""; }
function toast(m) { var t = $("toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toast.h); toast.h = setTimeout(function () { t.classList.remove("show"); }, 1300); }
function addToCart(id, btn) { cart[id] = (cart[id] || 0) + 1; updateCart(); toast("Added to order ✓"); }
function render(reset) {
  if (reset) shown = PAGE;
  var list = filtered(), g = $("grid");
  $("resultCount").textContent = list.length + " product" + (list.length === 1 ? "" : "s");
  g.innerHTML = "";
  if (!list.length) { g.innerHTML = '<div class="empty">No products match your search. Try the request box below!</div>'; return; }
  list.slice(0, shown).forEach(function (p) { g.appendChild(card(p)); });
  if (list.length > shown) {
    var b = document.createElement("button");
    b.className = "more"; b.id = "more"; b.textContent = "Show more (" + (list.length - shown) + " left)";
    g.appendChild(b);
  }
}

// ---------- order list ----------
function updateCart() {
  var n = 0, t = 0, html = "", msg = "Hello " + STORE_NAME + ", I would like to order:\n";
  PRODUCTS.forEach(function (p) {
    var q = cart[p.id]; if (!q) return;
    n += q; t += q * priceNow(p.price);
    html += '<div class="item"><span>' + q + " × " + esc(p.name) + "<br><small>" + money(priceNow(p.price) * q) + '</small></span><button data-rm="' + p.id + '">Remove</button></div>';
    msg += "- " + q + " x " + p.name + " (" + money(priceNow(p.price)) + ")\n";
  });
  $("count").textContent = n; $("count2").textContent = n;
  $("items").innerHTML = html || '<p style="color:var(--muted)">Your list is empty.</p>';
  $("total").textContent = money(t);
  msg += "Total: " + money(t) + (promoOn() ? " (Christmas promo " + PROMO.percent + "% off applied)" : "");
  msg += "\n\nName: " + $("oName").value.trim() + "\n" + (mode === "delivery" ? "Delivery to: " + $("oLoc").value.trim() : "I will come to the shop to pick it up.");
  var err = orderError();
  $("wa").href = err ? "#" : waLink(msg);
  $("wa").style.opacity = err ? .55 : 1;
  $("oLoc").hidden = mode !== "delivery";
  if (!err) $("oHint").textContent = "";
}
function orderError() {
  var n = 0; for (var k in cart) n += cart[k];
  if (!n) return "Your order list is empty.";
  if (!mode) return "Please choose delivery or coming to the shop.";
  if (!$("oName").value.trim()) return "Please type your name.";
  if (mode === "delivery" && !$("oLoc").value.trim()) return "Please type your delivery location.";
  return "";
}

// ---------- product request ----------
function updateReq() {
  var n = $("rName").value.trim(), t = $("rText").value.trim(), b = $("rBudget").value.trim();
  var msg = "Hello " + STORE_NAME + ", I’m looking for this product:\n\n" + t + (b ? "\n\nBudget: " + b : "") + (n ? "\n\nName: " + n : "");
  $("rSend").href = t ? waLink(msg) : "#";
  $("rSend").style.opacity = t ? 1 : .6;
}

// ---------- policy & privacy ----------
function accepted() { try { return localStorage.getItem(POLICY_KEY) === "1"; } catch (e) { return false; } }
function showPolicy(readOnly) {
  $("pDeclined").hidden = true;
  $("pBtns").hidden = !!readOnly;
  $("pClose").hidden = !readOnly;
  $("policy").classList.add("open");
  document.body.style.overflow = "hidden";
}
function hidePolicy() { $("policy").classList.remove("open"); document.body.style.overflow = ""; }

// ---------- events ----------
$("grid").addEventListener("click", function (e) {
  var t = e.target;
  if (t.id === "more") { shown += PAGE; render(false); return; }
  var ab = t.closest ? t.closest("[data-id]") : null;
  if (ab) { addToCart(ab.getAttribute("data-id"), ab); return; }
  var c = t.closest ? t.closest(".card") : null;
  if (c) openDetail(c.getAttribute("data-pid"));
});
$("dBody").addEventListener("click", function (e) {
  var t = e.target, id = t.getAttribute("data-id");
  if (id) { addToCart(id, t); return; }
  if (t.classList.contains("dimg")) { $("lbImg").src = t.src; $("lb").classList.add("open"); return; }
  var i = t.getAttribute("data-i");
  if (i !== null) {
    var k = t.getAttribute("data-k"), m = $("dBody").querySelector(".dimg");
    m.setAttribute("data-k", k); m.src = imgSrc(k);
    [].forEach.call($("dBody").querySelectorAll(".dthumbs img"), function (x) { x.classList.toggle("on", x === t); });
  }
});
$("dClose").onclick = closeDetail;
$("detail").addEventListener("click", function (e) { if (e.target === $("detail")) closeDetail(); });
function setCat(c) {
  cat = c;
  [].forEach.call($("chips").children, function (x) { x.classList.toggle("on", x.getAttribute("data-cat") === c); });
  render(true);
}
function openMenu() { $("menu").classList.add("open"); document.body.style.overflow = "hidden"; }
function closeMenu() { $("menu").classList.remove("open"); document.body.style.overflow = ""; }
$("chips").addEventListener("click", function (e) { var c = e.target.getAttribute("data-cat"); if (c !== null) setCat(c); });
$("mCats").addEventListener("click", function (e) {
  var b = e.target.closest ? e.target.closest("[data-cat]") : null; if (!b) return;
  setCat(b.getAttribute("data-cat")); closeMenu(); $("shop").scrollIntoView({ behavior: "smooth" });
});
$("openMenu").onclick = openMenu; $("mClose").onclick = closeMenu;
$("menu").addEventListener("click", function (e) { if (e.target === $("menu")) closeMenu(); });
$("mPolicy").onclick = function () { closeMenu(); showPolicy(true); };
[].forEach.call(document.querySelectorAll("[data-menu]"), function (b) { b.addEventListener("click", closeMenu); });
$("navCats").onclick = openMenu;
$("navCart").onclick = function () { $("sheet").classList.add("open"); };
$("navHome").onclick = function () { $("q").value = ""; setCat(""); window.scrollTo(0, 0); };
$("items").addEventListener("click", function (e) {
  var id = e.target.getAttribute("data-rm"); if (!id) return;
  cart[id]--; if (cart[id] <= 0) delete cart[id]; updateCart();
});
["q", "brand", "cond", "sort"].forEach(function (id) { $(id).addEventListener("input", function () { render(true); }); });
["rName", "rText", "rBudget"].forEach(function (id) { $(id).addEventListener("input", updateReq); });
$("rSend").addEventListener("click", function (e) {
  if (!$("rText").value.trim()) { e.preventDefault(); $("rHint").textContent = "Please describe the product you want first."; $("rText").focus(); }
  else $("rHint").textContent = "";
});
$("wa").addEventListener("click", function (e) {
  var err = orderError();
  if (err) { e.preventDefault(); $("oHint").textContent = err; }
});
[].forEach.call(document.querySelectorAll(".seg button"), function (b) {
  b.addEventListener("click", function () {
    mode = b.getAttribute("data-mode");
    [].forEach.call(document.querySelectorAll(".seg button"), function (x) { x.classList.toggle("on", x === b); });
    updateCart();
  });
});
["oName", "oLoc"].forEach(function (id) { $(id).addEventListener("input", updateCart); });
$("openCart").onclick = function () { $("sheet").classList.add("open"); };
$("closeCart").onclick = function () { $("sheet").classList.remove("open"); };
$("sheet").addEventListener("click", function (e) { if (e.target === $("sheet")) $("sheet").classList.remove("open"); });
$("lb").addEventListener("click", function () { $("lb").classList.remove("open"); });
document.addEventListener("keydown", function (e) { if (e.key === "Escape") { $("lb").classList.remove("open"); $("sheet").classList.remove("open"); closeDetail(); closeMenu(); } });
[].forEach.call(document.querySelectorAll("[data-go]"), function (b) {
  b.addEventListener("click", function () { var el = $(b.getAttribute("data-go")); if (el) el.scrollIntoView({ behavior: "smooth" }); });
});
$("pAccept").onclick = function () { try { localStorage.setItem(POLICY_KEY, "1"); } catch (e) {} hidePolicy(); };
$("pReject").onclick = function () { $("pDeclined").hidden = false; $("pDeclined").scrollIntoView({ block: "nearest" }); };
$("pClose").onclick = hidePolicy;
$("openPolicy").onclick = function () { showPolicy(true); };

updateCart(); updateReq();
if (!accepted()) showPolicy(false);

// If a photo isn't found at images/NAME.jpg, try other places it may have been uploaded to
document.addEventListener("error", function (e) {
  var im = e.target;
  if (!im || im.tagName !== "IMG" || !im.getAttribute("data-k")) return;
  var k = im.getAttribute("data-k");
  if (!/\.jpg$/i.test(k)) return;
  var n = parseInt(im.getAttribute("data-try") || "0", 10), base = k.split("/").pop();
  var alts = ["images/images/" + base, base, "Images/" + base, "image/" + base];
  if (n < alts.length) { im.setAttribute("data-try", String(n + 1)); im.src = alts[n]; }
}, true);
