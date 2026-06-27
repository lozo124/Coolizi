/* ============================================================
   randaoma "TempPro-Mini" portable-AC advertorial — DE page logic
   ------------------------------------------------------------
   Reveals the fixed top bar (.logo-bar-fixed) once the static
   logo bar has scrolled fully out of the viewport, matching the
   source's #stickyTop behaviour.
   ============================================================ */
(function () {
  "use strict";

  var logoBar = document.getElementById("logoBar");
  var stickyTop = document.getElementById("stickyTop");

  if (!logoBar || !stickyTop) {
    return;
  }

  function update() {
    var scrolledPast = logoBar.getBoundingClientRect().bottom <= 0;
    stickyTop.classList.toggle("is-visible", scrolledPast);
  }

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
})();
