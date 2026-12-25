(function () {
  'use strict';
  if (document.querySelector('.st-crawler-bug')) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // static fallback bug in corner
    var a = document.createElement('a');
    a.className = 'st-crawler-bug is-static';
    a.href = 'https://subrata.tech'; a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('aria-label', 'subrata.tech');
    a.innerHTML = '<svg viewBox="0 0 80 80" fill="none" aria-hidden="true"><defs><linearGradient id="stcb-g" gradientUnits="userSpaceOnUse" x1="24" y1="20" x2="58" y2="68"><stop offset="0" stop-color="#0891b2"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs><g stroke="url(#stcb-g)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M33 24C29 18 25 15 21 14M47 24C51 18 55 15 59 14"/><path d="M26 36L15 33M54 36L65 33M24 45H12M56 45H68M26 54L15 59M54 54L65 59"/></g><ellipse cx="40" cy="47" rx="14" ry="18" fill="url(#stcb-g)"/><circle cx="40" cy="27" r="8.5" fill="url(#stcb-g)"/><circle cx="36.5" cy="25.5" r="1.8" fill="#fff" opacity=".9"/><circle cx="43.5" cy="25.5" r="1.8" fill="#fff" opacity=".9"/><path d="M40 32V63" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".35"/></svg>';
    document.body.appendChild(a);
    return;
  }
  function makeBug() {
    var a = document.createElement('a');
    a.className = 'st-crawler-bug';
    a.href = 'https://subrata.tech'; a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('aria-label', 'subrata.tech');
    a.title = 'subrata.tech';
    a.innerHTML = '<svg viewBox="0 0 80 80" fill="none" aria-hidden="true">' +
      '<defs><linearGradient id="stcb-g" gradientUnits="userSpaceOnUse" x1="24" y1="20" x2="58" y2="68"><stop offset="0" stop-color="#0891b2"/><stop offset="1" stop-color="#7c3aed"/></linearGradient>' +
      '<radialGradient id="stcb-shine" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(33 38) rotate(65) scale(24 15)"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>' +
      '<g class="stcb-legs" stroke="url(#stcb-g)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M32 35L16 29M48 35L64 29M28 45H12M52 45H68M31 55L15 61M49 55L65 61"/></g>' +
      '<g class="stcb-ant" stroke="url(#stcb-g)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M34 23C30 17 26 14 21 13M46 23C50 17 54 14 59 13"/></g>' +
      '<ellipse class="stcb-body" cx="40" cy="47" rx="14.5" ry="18.5" fill="url(#stcb-g)"/>' +
      '<ellipse class="stcb-body" cx="40" cy="47" rx="14.5" ry="18.5" fill="url(#stcb-shine)"/>' +
      '<circle class="stcb-body" cx="40" cy="27" r="8.8" fill="url(#stcb-g)"/>' +
      '<circle cx="36.5" cy="25.5" r="2" fill="#fff" opacity=".92"/><circle cx="43.5" cy="25.5" r="2" fill="#fff" opacity=".92"/>' +
      '<path d="M40 32V64" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".35"/>' +
      '<path d="M31.5 42C33 37 36 34 40 34M48.5 42C47 37 44 34 40 34" stroke="#fff" stroke-width="1.2" stroke-linecap="round" opacity=".22"/></svg>';
    document.body.appendChild(a);
    return a;
  }
  function start() {
    var bug = makeBug();
    var size = window.innerWidth < 640 ? 54 : 72;
    var x = window.innerWidth * 0.78, y = window.innerHeight - size - 34;
    var dir = 1, phase = Math.random() * Math.PI * 2, last = performance.now();
    var visible = true;
    function hiddenNow() {
      var pv = document.getElementById('practice-view');
      if (pv) { var cs = getComputedStyle(pv); if (cs.display !== 'none' && cs.visibility !== 'hidden') return true; }
      var player = document.getElementById('player-view');
      if (player) { var c2 = getComputedStyle(player); if (c2.display !== 'none' && c2.visibility !== 'hidden' && !player.classList.contains('hidden')) return true; }
      return false;
    }
    bug.addEventListener('click', function () { bug.classList.remove('hop'); void bug.offsetWidth; bug.classList.add('hop'); });
    function frame(t) {
      var dt = Math.min(0.05, Math.max(0.001, (t - last) / 1000)); last = t;
      var w = window.innerWidth, h = window.innerHeight;
      size = w < 640 ? 54 : 72;
      var hide = hiddenNow();
      if (hide !== !visible) { visible = !hide; bug.style.display = hide ? 'none' : 'block'; }
      if (!hide) {
        var maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        var p = maxScroll > 10 ? (window.scrollY / maxScroll) : 0;
        var margin = size * 0.5 + 16;
        var targetX;
        if (maxScroll > 10) {
          // crawl across the bottom of the viewport as the page scrolls
          targetX = margin + p * (w - size - margin * 2);
        } else {
          // idle wander near bottom right on non-scroll pages
          targetX = w - size - 34 + Math.sin(t / 4200) * Math.min(80, w * 0.08);
        }
        var targetY = h - size - 24 + Math.sin(phase) * 7;
        var dx = targetX - x;
        x += dx * Math.min(1, dt * 4.2);
        y += (targetY - y) * Math.min(1, dt * 3);
        if (Math.abs(dx) > 0.4) dir = dx >= 0 ? 1 : -1;
        var tilt = Math.sin(phase * 1.7) * 3.2;
        bug.style.transform = 'translate3d(' + (x - size / 2) + 'px,' + (y - size / 2) + 'px,0) rotate(' + tilt + 'deg) scaleX(' + dir + ')';
        phase += dt * 2.6;
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
