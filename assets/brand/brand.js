(function(){
  function addBrand(){
    if (document.querySelector('.brand-floating')) return;
    var a = document.createElement('a');
    a.className = 'brand-floating';
    a.href = 'https://subrata.tech'; a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('aria-label', 'subrata.tech');
    a.title = 'subrata.tech';
    a.innerHTML = '<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><defs><linearGradient id="stb-g" gradientUnits="userSpaceOnUse" x1="8" y1="6" x2="33" y2="35"><stop offset="0" stop-color="#0891b2"/><stop offset="1" stop-color="#7c3aed"/></linearGradient></defs>' +
      '<g fill="none" stroke="url(#stb-g)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5.5C12.2 5.5 11.6 7.6 11.6 10.4V15.2C11.6 17.7 10.4 19.2 7.6 20C10.4 20.8 11.6 22.3 11.6 24.8V29.6C11.6 32.4 12.2 34.5 15 34.5"/><path d="M25 5.5C27.8 5.5 28.4 7.6 28.4 10.4V15.2C28.4 17.7 29.6 19.2 32.4 20C29.6 20.8 28.4 22.3 28.4 24.8V29.6C28.4 32.4 27.8 34.5 25 34.5"/></g>' +
      '<g class="bug-a" fill="none" stroke="url(#stb-g)" stroke-width="1.5" stroke-linecap="round"><path d="M18.7 15.6C18.1 14.1 17.4 13.2 16.4 12.7M21.3 15.6C21.9 14.1 22.6 13.2 23.6 12.7"/></g>' +
      '<g class="bug-l" fill="none" stroke="url(#stb-g)" stroke-width="1.5" stroke-linecap="round"><path d="M16.2 20.6L13.5 19M23.8 20.6L26.5 19M15.7 23.3H12.8M24.3 23.3H27.2M16.2 26L13.5 27.7M23.8 26L26.5 27.7"/></g>' +
      '<g class="bug-b"><ellipse cx="20" cy="23.1" rx="4.3" ry="5.2" fill="url(#stb-g)"/><circle cx="20" cy="16.7" r="2.1" fill="url(#stb-g)"/><path d="M20 19.6V27.6" stroke="#ffffff" stroke-width="1" stroke-linecap="round" opacity=".8"/></g></svg>' +
      '<span>subrata<span class="dot">.tech</span></span>';
    document.body.appendChild(a);
    function syncVisibility(){
      var hide = false;
      var pv = document.getElementById('practice-view');
      if (pv) { var cs = getComputedStyle(pv); if (cs.display !== 'none' && cs.visibility !== 'hidden') hide = true; }
      var player = document.getElementById('player-view');
      if (player) { var cs2 = getComputedStyle(player); if (cs2.display !== 'none' && cs2.visibility !== 'hidden') hide = true; }
      a.classList.toggle('is-hidden', hide);
    }
    syncVisibility();
    var mo = new MutationObserver(syncVisibility);
    ['practice-view', 'player-view'].forEach(function (id) { var el = document.getElementById(id); if (el) mo.observe(el, { attributes: true, attributeFilter: ['style', 'class'] }); });
    setInterval(syncVisibility, 700);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addBrand); else addBrand();
})();
