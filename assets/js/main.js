/* Kalp Pandya homepage — tiny vanilla JS: mobile menu, image lightbox, reveal-on-scroll */
(function () {
  "use strict";

  // Mobile menu
  var btn = document.querySelector(".menu-btn");
  var links = document.querySelector(".nav-links");
  if (btn && links) {
    btn.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Lightbox for any <img class="zoom" data-full="..." data-caption="...">
  var lb = document.createElement("div");
  lb.className = "lb";
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-label", "Image viewer");
  lb.innerHTML = '<button class="lb-x" aria-label="Close">&times;</button><img alt=""><div class="lb-cap"></div>';
  document.body.appendChild(lb);
  var lbImg = lb.querySelector("img");
  var lbCap = lb.querySelector(".lb-cap");
  function closeLb() { lb.classList.remove("open"); lbImg.removeAttribute("src"); }
  document.addEventListener("click", function (e) {
    var t = e.target;
    if (t.classList && t.classList.contains("zoom")) {
      lbImg.src = t.getAttribute("data-full") || t.src;
      lbImg.alt = t.alt || "";
      lbCap.textContent = t.getAttribute("data-caption") || t.alt || "";
      lb.classList.add("open");
    } else if (lb.classList.contains("open")) {
      closeLb();
    }
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLb(); });

  // Reveal on scroll
  var els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add("in"); });
  }
})();
