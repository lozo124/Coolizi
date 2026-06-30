/*
 * AiraBreeze (FR) — page interactivity.
 *
 * Two small behaviours:
 *   1. Dynamic dates — the article publish byline and the limited-offer
 *      paragraph both show yesterday's date (French format), computed at load.
 *   2. Mobile floating CTA (#floating-cta) — on the live site this is held
 *      display:none by a "hidden" class its own (broken) scroll handler never
 *      removes, so it never shows. This build enables it (see the override at
 *      the end of css/style.css) with a corrected trigger: on screens up to
 *      919px the bar stays visible whenever the in-article CTA
 *      (.wp-block-cc-cta-block) is out of view, and hides while it is on
 *      screen; it is disabled on desktop.
 */
(function () {
  "use strict";

  var MOBILE_MAX_WIDTH = 919;

  // French month names for the dynamic date formatting below.
  var MONTHS_FR = [
    "janvier", "février", "mars", "avril", "mai", "juin",
    "juillet", "août", "septembre", "octobre", "novembre", "décembre",
  ];

  // Returns yesterday's date formatted in French, e.g. "29 juin 2026".
  function formatYesterdayFrench() {
    var d = new Date();
    d.setDate(d.getDate() - 1);
    return d.getDate() + " " + MONTHS_FR[d.getMonth()] + " " + d.getFullYear();
  }

  // The article publish byline ([data-testid="author-review-date"]) and the
  // limited-offer paragraph date (.current-date) both show yesterday's date.
  function applyDynamicDates() {
    var yesterday = formatYesterdayFrench();
    var publishDate = document.querySelector('[data-testid="author-review-date"]');
    if (publishDate) publishDate.textContent = yesterday;
    var offerDate = document.querySelector(".current-date");
    if (offerDate) offerDate.textContent = yesterday;
  }

  function init() {
    applyDynamicDates();

    var floatingCta = document.getElementById("floating-cta");
    var mainCta = document.querySelector(".wp-block-cc-cta-block");
    if (!floatingCta || !mainCta) return;

    var mq = window.matchMedia("(max-width: " + MOBILE_MAX_WIDTH + "px)");

    // The in-article CTA counts as "visible" while it overlaps the viewport.
    function mainCtaInViewport() {
      var rect = mainCta.getBoundingClientRect();
      return rect.bottom > 0 && rect.top < window.innerHeight;
    }

    function update() {
      if (mainCtaInViewport()) {
        floatingCta.classList.remove("show");
        floatingCta.classList.remove("sticky-cta");
      } else {
        floatingCta.classList.add("show");
        floatingCta.classList.add("sticky-cta");
      }
    }

    function handleMediaChange(e) {
      if (e.matches) {
        window.addEventListener("scroll", update, { passive: true });
        update();
      } else {
        window.removeEventListener("scroll", update);
        floatingCta.classList.remove("show");
        floatingCta.classList.remove("sticky-cta");
      }
    }

    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", handleMediaChange);
    } else if (typeof mq.addListener === "function") {
      mq.addListener(handleMediaChange);
    }
    handleMediaChange(mq);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
