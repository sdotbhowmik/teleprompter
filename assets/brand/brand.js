(function () {
  'use strict';
  function init() {
    if (document.querySelector('.st-scroll-reveal')) return;
    var section = document.createElement('section');
    section.className = 'st-scroll-reveal';
    section.setAttribute('aria-label', 'subrata.tech bug illustration');
    section.innerHTML = '<div class="st-scroll-sticky"><div class="st-reveal-glow"></div>' +
      '<a class="st-reveal-logo" href="https://subrata.tech" target="_blank" rel="noopener" aria-label="subrata.tech">' +
      '<svg viewBox="0 0 40 40" fill="none" aria-hidden="true">' +
      '<defs><linearGradient id="sr-grad" gradientUnits="userSpaceOnUse" x1="8" y1="6" x2="33" y2="35"><stop offset="0" stop-color="#0891b2"/><stop offset="1" stop-color="#2563eb"/></linearGradient></defs>' +
      '<g class="sr-bl" fill="none" stroke="url(#sr-grad)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5.5C12.2 5.5 11.6 7.6 11.6 10.4V15.2C11.6 17.7 10.4 19.2 7.6 20C10.4 20.8 11.6 22.3 11.6 24.8V29.6C11.6 32.4 12.2 34.5 15 34.5"/></g>' +
      '<g class="sr-br" fill="none" stroke="url(#sr-grad)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M25 5.5C27.8 5.5 28.4 7.6 28.4 10.4V15.2C28.4 17.7 29.6 19.2 32.4 20C29.6 20.8 28.4 22.3 28.4 24.8V29.6C28.4 32.4 27.8 34.5 25 34.5"/></g>' +
      '<g class="sr-ant" fill="none" stroke="url(#sr-grad)" stroke-width="1.5" stroke-linecap="round"><path d="M18.7 15.6C18.1 14.1 17.4 13.2 16.4 12.7M21.3 15.6C21.9 14.1 22.6 13.2 23.6 12.7"/></g>' +
      '<g class="sr-legs" fill="none" stroke="url(#sr-grad)" stroke-width="1.5" stroke-linecap="round"><path d="M16.2 20.6L13.5 19M23.8 20.6L26.5 19M15.7 23.3H12.8M24.3 23.3H27.2M16.2 26L13.5 27.7M23.8 26L26.5 27.7"/></g>' +
      '<g class="sr-body"><ellipse cx="20" cy="23.1" rx="4.3" ry="5.2" fill="url(#sr-grad)"/><circle cx="20" cy="16.7" r="2.1" fill="url(#sr-grad)"/><path d="M20 19.6V27.6" stroke="#fff" stroke-width="1" stroke-linecap="round" opacity=".75"/></g>' +
      '</svg></a></div>';
    var authCard = document.querySelector('.auth-card');
    if (authCard) authCard.insertAdjacentElement('afterend', section);
    else document.body.appendChild(section);
    var logo = section.querySelector('.st-reveal-logo');
    var glow = section.querySelector('.st-reveal-glow');
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { section.classList.add('is-static'); return; }
    var ticking = false;
    function easeOutCubic(x) { return 1 - Math.pow(1 - x, 3); }
    function update() {
      var rect = section.getBoundingClientRect();
      var h = window.innerHeight || 1;
      var p = (h - rect.top) / (h * 0.86);
      if (p < 0) p = 0; if (p > 1) p = 1;
      var e = easeOutCubic(p);
      var scale = 0.32 + 0.68 * e;
      logo.style.transform = 'scale(' + scale.toFixed(3) + ')';
      logo.style.opacity = Math.min(1, 0.15 + 1.35 * e).toFixed(3);
      if (glow) glow.style.opacity = (0.22 + 0.78 * e).toFixed(3);
    }
    function onScroll() {
      if (ticking) return; ticking = true;
      window.requestAnimationFrame(function () { update(); ticking = false; });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

document.addEventListener('DOMContentLoaded', function(){ document.body.classList.add('st-scroll-enabled'); });
