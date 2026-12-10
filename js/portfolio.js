/* =========================================================
   PORTFOLIO FADHIL IBRAHIM, script
   ========================================================= */
(function () {
  "use strict";

  var body = document.body;
  var loader = document.getElementById("loader");
  var bar = document.getElementById("loaderBar");
  var count = document.getElementById("loaderCount");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. LOADER ---------- */
  var progress = 0;
  var pageLoaded = false;
  var MIN_TIME = reduceMotion ? 0 : 1400; // loader minimal tampil (ms)
  var start = Date.now();

  window.addEventListener("load", function () { pageLoaded = true; });

  var timer = setInterval(function () {
    var elapsed = Date.now() - start;
    var target = Math.min(100, (elapsed / MIN_TIME) * 100);
    // jangan sampai 100 sebelum halaman selesai dimuat
    if (!pageLoaded) target = Math.min(target, 90);
    progress += (target - progress) * 0.18 + 0.4;
    if (progress > target) progress = target;

    var p = Math.round(progress);
    bar.style.width = p + "%";
    count.textContent = p;

    if (p >= 100) {
      clearInterval(timer);
      finishLoader();
    }
  }, 30);

  function finishLoader() {
    loader.classList.add("is-done");
    body.classList.remove("is-loading");
    body.classList.add("is-ready");
    startTyping();
    setTimeout(function () { loader.classList.add("is-gone"); }, 1300);
  }

  /* ---------- 2. TYPING EFFECT ---------- */
  var roles = ["Student", "Junior Programmer", "Web Developer Pemula", "UI Designer"];
  function startTyping() {
    var el = document.getElementById("typed");
    if (!el) return;
    if (reduceMotion) { el.textContent = roles[0] + " | " + roles[1]; return; }

    var r = 0, c = 0, deleting = false;
    (function tick() {
      var word = roles[r];
      c += deleting ? -1 : 1;
      el.textContent = word.slice(0, c);

      var delay = deleting ? 45 : 90;
      if (!deleting && c === word.length) { deleting = true; delay = 1600; }
      else if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; delay = 350; }
      setTimeout(tick, delay);
    })();
  }

  /* ---------- 3. SCROLL REVEAL ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- 4. NAVBAR: bayangan saat scroll + menu aktif ---------- */
  var nav = document.getElementById("nav");
  var links = document.querySelectorAll("#navbarNav .nav-link");
  var sections = Array.prototype.map.call(links, function (a) {
    return document.querySelector(a.getAttribute("href"));
  });

  function onScroll() {
    nav.classList.toggle("is-scrolled", window.scrollY > 10);
    var toTop = document.getElementById("toTop");
    if (toTop) toTop.classList.toggle("is-show", window.scrollY > 500);
    var y = window.scrollY + window.innerHeight * 0.35;
    var current = 0;
    sections.forEach(function (s, i) { if (s && s.offsetTop <= y) current = i; });
    links.forEach(function (a, i) { a.classList.toggle("active", i === current); });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // tutup menu mobile setelah klik
  links.forEach(function (a) {
    a.addEventListener("click", function () {
      var menu = document.getElementById("navbarNav");
      if (menu.classList.contains("show") && window.bootstrap) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });

  /* ---------- 5. FORM KONTAK (demo, belum terhubung ke server) ---------- */
  var form = document.getElementById("contactForm");
  var note = document.getElementById("formNote");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      note.textContent = "Terima kasih, pesan kamu sudah tercatat!";
      form.reset();
      setTimeout(function () { note.textContent = ""; }, 4000);
    });
  }
})();
