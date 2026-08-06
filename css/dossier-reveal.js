/* 561 Media - Dossier layer reveal script (v2, 7/14/2026 house standard).
 * Verbatim from ~/561-signal-report/build.py. Pairs with the html.js .reveal
 * rules in dossier.css. Gate the CSS behind a head snippet so JS-off pages
 * never hide content: a script tag in <head> that runs
 *   document.documentElement.classList.add('js');
 * (No literal closing script tag in this comment: this file gets inlined.)
 *
 * NOTE: the safety sweep below is a bug fix, not decoration. An
 * IntersectionObserver alone strands hidden sections when the page loads
 * deep-linked (hash anchors), after scrollbar jumps, or on the End key.
 * Do not remove it.
 */
(function () {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
    return;
  }
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  /* Safety sweep: reveal anything in or above the viewport even if the
     observer misses it (deep links, scrollbar jumps, End key). A report
     must never show a blank section. */
  function sweep() {
    var limit = window.innerHeight + 200;
    document.querySelectorAll('.reveal:not(.in)').forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < limit && r.bottom > -200) { el.classList.add('in'); }
    });
  }
  window.addEventListener('scroll', sweep, { passive: true });
  window.addEventListener('resize', sweep, { passive: true });
  setInterval(sweep, 800);
  sweep();
})();
