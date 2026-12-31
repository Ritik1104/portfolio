(function () {
  "use strict";

  var root = document.documentElement;

  /* ---------- Theme toggle ---------- */
  var button = document.querySelector(".theme");
  var themeColor = document.querySelector('meta[name="theme-color"]');
  var barColors = { dark: "#0b0b0b", light: "#ffffff" };

  function applyTheme(theme, save) {
    root.setAttribute("data-theme", theme);
    if (themeColor) themeColor.setAttribute("content", barColors[theme]);
    if (button) {
      button.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
    }
    if (save) {
      try { localStorage.setItem("theme", theme); } catch (e) { /* storage blocked */ }
    }
  }

  applyTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light", false);

  if (button) {
    button.addEventListener("click", function () {
      applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
    });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Hero wave: analog to digital as you scroll ----------
     One formula blends a sine wave into a square wave:
       y = tanh(k * sin(phase)) / tanh(k)
     A small k gives a smooth sine. A large k gives hard square edges. */
  var svg = document.getElementById("wave");
  var path = svg && svg.querySelector("path");
  if (!path) return;

  var W = 1200, MID = 80, AMP = 58, STEPS = 600;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var queued = false;
  var lastTooFar = false;

  function buildPath(progress, shift, cycles) {
    var k = 0.6 * Math.pow(60, progress); /* 0.6 up to 36 */
    var norm = Math.tanh(k);
    var d = "";
    for (var i = 0; i <= STEPS; i++) {
      var x = (i / STEPS) * W;
      var s = Math.sin((x / W) * cycles * 2 * Math.PI + shift);
      var y = MID - (AMP * Math.tanh(k * s)) / norm;
      d += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
    }
    return d;
  }

  function draw() {
    queued = false;
    var y = window.scrollY || window.pageYOffset || 0;
    var tooFar = y > window.innerHeight * 1.5; /* wave is off screen */
    if (tooFar && lastTooFar) return;
    lastTooFar = tooFar;

    var calm = reduceMotion.matches;
    /* The wave sits near the top, so finish the morph by the time it scrolls out of view. */
    var span = svg.getBoundingClientRect().top + y + 20;
    var progress = calm ? 0.55 : Math.min(1, Math.max(0, y / Math.max(span, 160)));
    var shift = calm ? 0 : y * 0.004;
    var cycles = window.innerWidth < 700 ? 2.5 : 4;
    path.setAttribute("d", buildPath(progress, shift, cycles));
  }

  function queue() {
    if (!queued) {
      queued = true;
      window.requestAnimationFrame(draw);
    }
  }

  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", function () { lastTooFar = false; queue(); });
  if (reduceMotion.addEventListener) reduceMotion.addEventListener("change", function () { lastTooFar = false; queue(); });
  draw();
})();
