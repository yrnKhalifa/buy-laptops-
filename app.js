// ====== SETTINGS (edit these) ======
var STORE_NAME = "LaptopHub";
var WHATSAPP = "233540441560";   // your number: country code first, no + or spaces
var CURRENCY = "GH₵";
var MARKUP = 200;                // amount added to every listed price
var CREATOR = "Khalifa";         // shown in the footer
// ===================================

var PAGE = 24, shown = PAGE, cat = "", cart = {}, mode = "", POLICY_KEY = "lh_policy_accepted";
var ICONS = {"Laptops":"💻","Phones":"📱","Monitors":"🖥️","Projectors":"📽️","Networking":"📶","Printers & Scanners":"🖨️","Power & UPS":"🔋","Watches":"⌚","Parts & Storage":"💾","Desktops & All-in-One":"🖥️"};
var STUB = { style: {}, value: "", innerHTML: "", textContent: "", hidden: false, classList: { add: function () {}, remove: function () {}, toggle: function () {} }, addEventListener: function () {}, appendChild: function () {}, setAttribute: function () {}, getAttribute: function () { return null; }, querySelector: function () { return STUB; }, querySelectorAll: function () { return []; }, focus: function () {}, scrollIntoView: function () {} };
var $ = function (id) { return document.getElementById(id) || STUB; };
function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
function price(n) { return n + MARKUP; }
function money(n) { return CURRENCY + " " + n.toLocaleString("en-US"); }
function waLink(text) { return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text); }
var BLANK = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
function imgSrc(k) { return (window.IMGS && window.IMGS[k]) || (/\.|^data:/.test(k) ? k : BLANK); }
function onImages() { [].forEach.call(document.querySelectorAll("img[data-k]"), function (im) { var u = imgSrc(im.getAttribute("data-k")); if (u !== BLANK) im.src = u; }); }
function labelPrice(l, n) { return esc(l) + (/\bfor$/i.test(l) ? " " : ": ") + money(price(n)); }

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
})();

render(true);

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
  var top;
  if (p.imgs.length) {
    top = '<div class="pic"><img class="main" data-k="' + p.imgs[0] + '" src="' + imgSrc(p.imgs[0]) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async"></div>';
    if (p.imgs.length > 1) {
      top += '<div class="thumbs">' + p.imgs.map(function (u, i) {
        return '<img data-k="' + u + '" src="' + imgSrc(u) + '" data-i="' + i + '" data-pid="' + p.id + '" class="' + (i ? "" : "on") + '" alt="Photo ' + (i + 1) + '" loading="lazy">';
      }).join("") + '</div>';
    }
  } else {
    top = '<div class="pic"><span class="ph">' + (ICONS[p.cat] || "💻") + '</span></div>';
  }
  var alts = p.alts.map(function (a) { return '<p class="alt">' + (a.l ? labelPrice(a.l, a.p) : money(price(a.p))) + '</p>'; }).join("");
  var more = p.more.length ? '<details><summary>Full details</summary><ul>' + p.more.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></details>" : "";
  var d = document.createElement("article");
  d.className = "card";
  d.innerHTML = top + '<div class="body">' + (p.cond ? '<span class="tag">' + esc(p.cond) + '</span>' : "") +
    '<h3>' + esc(p.name) + '</h3><p class="specs">' + esc(p.short.join(" · ")) + '</p>' + more +
    (p.pl ? '<p class="alt">' + esc(p.pl) + '</p>' : "") + '<div class="price">' + money(price(p.price)) + '</div>' + alts +
    '<button class="add" data-id="' + p.id + '">Add to order</button></div>';
  return d;
}
function render(reset) {
  if (reset) shown = PAGE;
  var list = filtered(), g = $("grid");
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
    n += q; t += q * price(p.price);
    html += '<div class="item"><span>' + q + " × " + esc(p.name) + "<br><small>" + money(price(p.price) * q) + '</small></span><button data-rm="' + p.id + '">Remove</button></div>';
    msg += "- " + q + " x " + p.name + " (" + money(price(p.price)) + ")\n";
  });
  $("count").textContent = n;
  $("items").innerHTML = html || '<p style="color:var(--muted)">Your list is empty.</p>';
  $("total").textContent = money(t);
  msg += "Total: " + money(t);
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
  if (t.classList.contains("main")) { $("lbImg").src = t.src; $("lb").classList.add("open"); return; }
  var i = t.getAttribute("data-i");
  if (i !== null) {
    var p = PRODUCTS.filter(function (x) { return String(x.id) === t.getAttribute("data-pid"); })[0]; if (!p) return;
    var c = t.closest(".card"); var mi = c.querySelector(".pic img"); mi.setAttribute("data-k", p.imgs[i]); mi.removeAttribute("data-try"); mi.src = imgSrc(p.imgs[i]);
    c.querySelectorAll(".thumbs img").forEach(function (x) { x.classList.remove("on"); });
    t.classList.add("on"); return;
  }
  var id = t.getAttribute("data-id"); if (!id) return;
  cart[id] = (cart[id] || 0) + 1; updateCart();
  t.textContent = "Added ✓"; setTimeout(function () { t.textContent = "Add to order"; }, 800);
});
$("chips").addEventListener("click", function (e) {
  var c = e.target.getAttribute("data-cat"); if (c === null) return;
  cat = c;
  [].forEach.call($("chips").children, function (x) { x.classList.toggle("on", x === e.target); });
  render(true);
});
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
document.addEventListener("keydown", function (e) { if (e.key === "Escape") { $("lb").classList.remove("open"); $("sheet").classList.remove("open"); } });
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
