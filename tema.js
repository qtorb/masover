(function () {
"use strict";
var K = "masover-tema";
var APP = "https://app.masover.tech";
var FOSC = "(prefers-color-scheme: dark)";
var d = document.documentElement;
var mq = window.matchMedia ? window.matchMedia(FOSC) : null;
var aquesta = null;
function aparell() { return mq && mq.matches ? "fosc" : "clar"; }
function desat() {
var v;
try { v = localStorage.getItem(K); } catch (e) { v = aquesta; }
return v === "clar" || v === "fosc" ? v : null;
}
function aplica() {
var v = desat();
if (v) d.setAttribute("data-tema", v); else d.removeAttribute("data-tema");
}
function ara() { return d.getAttribute("data-tema") || aparell(); }
function imatges() {
var v = desat();
var ss = document.querySelectorAll("picture source[media]");
for (var i = 0; i < ss.length; i++) {
var m = ss[i].getAttribute("data-media");
if (m === null) {
m = ss[i].getAttribute("media");
if (m.indexOf(FOSC) < 0) continue;
ss[i].setAttribute("data-media", m);
}
var nou = !v ? m : m.split(FOSC).join(v === "fosc" ? "(min-width: 0px)" : "(max-width: -1px)");
if (ss[i].getAttribute("media") !== nou) ss[i].setAttribute("media", nou);
}
}
function botons() {
var cap = ara() === "fosc" ? "clar" : "fosc";
var bs = document.querySelectorAll(".u56-tema");
for (var i = 0; i < bs.length; i++) {
bs[i].hidden = false;
bs[i].setAttribute("aria-label", bs[i].getAttribute("data-a-" + cap) || "");
}
imatges();
}
function enllac(ev) {
var a = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
var v = desat();
if (!a || !v || a.href.indexOf(APP + "/") !== 0) return;
var u = new URL(a.href);
u.searchParams.set("tema", v);
a.href = u.href;
}
aplica();
document.addEventListener("DOMContentLoaded", botons);
document.addEventListener("click", function (ev) {
var b = ev.target && ev.target.closest ? ev.target.closest(".u56-tema") : null;
if (!b) { enllac(ev); return; }
var nou = ara() === "fosc" ? "clar" : "fosc";
try {
if (nou === aparell()) localStorage.removeItem(K); else localStorage.setItem(K, nou);
} catch (e) { aquesta = nou === aparell() ? null : nou; }
aplica();
botons();
});
document.addEventListener("auxclick", enllac);
if (mq && mq.addEventListener) mq.addEventListener("change", botons);
window.addEventListener("storage", function (ev) { if (ev.key === K) { aplica(); botons(); } });
})();
