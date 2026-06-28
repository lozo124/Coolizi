/*
 * Coolizi Coolzy — interactivity
 * The live page's only JS behaviour is showing the fixed top bar (#stickyTop)
 * once the static logo bar scrolls out of view. The sticky sidebar, mobile
 * bottom bar, and hover states are all pure CSS.
 */
(function () {
  "use strict";

  function init() {
    var sticky = document.getElementById("stickyTop");
    if (!sticky) return;

    var logo = document.querySelector(".logo-bar");
    // Show the fixed bar once the static logo bar's bottom passes the viewport
    // top (matches the source's scroll trigger at ~122px).
    var threshold = logo ? (logo.offsetTop + logo.offsetHeight) : 122;

    function onScroll() {
      sticky.style.display = window.scrollY > threshold ? "block" : "none";
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
