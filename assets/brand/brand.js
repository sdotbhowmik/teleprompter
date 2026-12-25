(function () {
  'use strict';
  function init() {
    if (document.querySelector('.st-topbar')) return;
    var svg = '<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><defs><linearGradient id="stb-tb-g" gradientUnits="userSpaceOnUse" x1="8" y1="6" x2="33" y2="35"><stop offset="0" stop-color="#0891b2"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs>' +
      '<g fill="none" stroke="url(#stb-tb-g)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5.5C12.2 5.5 11.6 7.6 11.6 10.4V15.2C11.6 17.7 10.4 19.2 7.6 20C10.4 20.8 11.6 22.3 11.6 24.8V29.6C11.6 32.4 12.2 34.5 15 34.5"/><path d="M25 5.5C27.8 5.5 28.4 7.6 28.4 10.4V15.2C28.4 17.7 29.6 19.2 32.4 20C29.6 20.8 28.4 22.3 28.4 24.8V29.6C28.4 32.4 27.8 34.5 25 34.5"/></g>' +
      '<g class="bug-a" fill="none" stroke="url(#stb-tb-g)" stroke-width="1.5" stroke-linecap="round"><path d="M18.7 15.6C18.1 14.1 17.4 13.2 16.4 12.7M21.3 15.6C21.9 14.1 22.6 13.2 23.6 12.7"/></g>' +
      '<g class="bug-l" fill="none" stroke="url(#stb-tb-g)" stroke-width="1.5" stroke-linecap="round"><path d="M16.2 20.6L13.5 19M23.8 20.6L26.5 19M15.7 23.3H12.8M24.3 23.3H27.2M16.2 26L13.5 27.7M23.8 26L26.5 27.7"/></g>' +
      '<g class="bug-b"><ellipse cx="20" cy="23.1" rx="4.3" ry="5.2" fill="url(#stb-tb-g)"/><circle cx="20" cy="16.7" r="2.1" fill="url(#stb-tb-g)"/><path d="M20 19.6V27.6" stroke="#ffffff" stroke-width="1" stroke-linecap="round" opacity=".8"/></g></svg>';
    var links = [
      ['01', 'About', 'https://subrata.tech/about/'],
      ['02', 'Services', 'https://subrata.tech/services/'],
      ['03', 'Projects', 'https://subrata.tech/projects/'],
      ['04', 'Achievements', 'https://subrata.tech/achievements/'],
      ['05', 'Tools', 'https://subrata.tech/'],
      ['06', 'Contact', 'https://subrata.tech/contact/']
    ];
    var header = document.createElement('header');
    header.className = 'st-topbar';
    header.innerHTML = '<div class="st-topbar-inner">' +
      '<a class="st-brand" href="https://subrata.tech" target="_blank" rel="noopener" aria-label="subrata.tech">' + svg + '<span class="st-word">subrata<span class="dot">.tech</span></span></a>' +
      '<nav class="st-nav" aria-label="Main navigation">' + links.map(function (l) { return '<a href="' + l[2] + '" target="_blank" rel="noopener"><i>' + l[0] + '</i>' + l[1] + '</a>'; }).join('') + '</nav>' +
      '<div class="st-topbar-right"><span class="st-time"><span class="live-dot"></span> DHAKA <b data-st-clock>--:--</b></span>' +
      '<a class="st-talk" href="https://subrata.tech/contact/" target="_blank" rel="noopener">Let\'s talk <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M7 17 17 7M8 7h9v9"/></svg></a></div></div>';
    document.body.insertBefore(header, document.body.firstChild);

    function tick() {
      try {
        var now = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Dhaka', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date());
        document.querySelectorAll('[data-st-clock]').forEach(function (el) { el.textContent = now; });
      } catch (e) {}
    }
    tick();
    setInterval(tick, 30000);

    // Hide duplicates of the brand logo inside the app chrome
    document.querySelectorAll('img[src*="assets/logo.png"]').forEach(function (img) {
      var wrap = img.closest('#logo-wrapper, .landing-header > a');
      if (wrap) wrap.style.display = 'none';
      else if (img.classList.contains('landing-logo')) img.style.display = 'none';
    });

    // Hide the top bar inside full-screen practice/player views
    function sync() {
      var hide = false;
      var pv = document.getElementById('practice-view');
      if (pv) { var cs = getComputedStyle(pv); if (cs.display !== 'none' && cs.visibility !== 'hidden') hide = true; }
      var player = document.getElementById('player-view');
      if (player && !player.classList.contains('hidden')) { var cs2 = getComputedStyle(player); if (cs2.display !== 'none' && cs2.visibility !== 'hidden') hide = true; }
      header.classList.toggle('is-hidden', hide);
      document.body.style.paddingTop = hide ? '0px' : '';
    }
    sync();
    var mo = new MutationObserver(sync);
    ['practice-view', 'player-view'].forEach(function (id) { var el = document.getElementById(id); if (el) mo.observe(el, { attributes: true, attributeFilter: ['style', 'class'] }); });
    setInterval(sync, 700);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
