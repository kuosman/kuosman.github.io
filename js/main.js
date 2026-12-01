/* Site scripts: theme toggle, mobile menu, dropdowns, responsive table labels. No dependencies. */
(function () {
  'use strict';

  var root = document.documentElement;

  // --- Theme toggle -------------------------------------------------------
  var themeBtn = document.getElementById('theme-toggle');
  function setTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    }
    if (persist) {
      try { localStorage.setItem('theme', theme); } catch (e) { /* storage blocked */ }
    }
  }
  if (themeBtn) {
    setTheme(root.getAttribute('data-theme') || 'light', false);
    themeBtn.addEventListener('click', function () {
      setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
    });
  }
  // Follow system changes while the user has not chosen a theme
  if (window.matchMedia) {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var onChange = function (e) {
      var stored = null;
      try { stored = localStorage.getItem('theme'); } catch (err) { /* ignore */ }
      if (!stored) { setTheme(e.matches ? 'dark' : 'light', false); }
    };
    if (mq.addEventListener) { mq.addEventListener('change', onChange); }
  }

  // --- Mobile menu --------------------------------------------------------
  var nav = document.getElementById('site-nav');
  var menuBtn = document.querySelector('.menu-toggle');

  function setMenu(open) {
    if (!nav || !menuBtn) { return; }
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
    });
  }

  // --- Dropdowns ----------------------------------------------------------
  // Desktop (mouse): a menu opens when the pointer is over it and closes when the pointer leaves,
  // so only the menu under the pointer is open. Mobile / touch: tap toggles, one menu at a time.
  var subItems = document.querySelectorAll('.has-sub');
  var hoverMode = window.matchMedia ? window.matchMedia('(min-width: 900px) and (hover: hover)') : { matches: false };

  function setSub(item, open) {
    var btn = item.querySelector('.sub-toggle');
    item.classList.toggle('open', open);
    if (btn) { btn.setAttribute('aria-expanded', open ? 'true' : 'false'); }
  }
  function closeSubs(except) {
    Array.prototype.forEach.call(subItems, function (item) {
      if (item !== except) { setSub(item, false); }
    });
  }

  Array.prototype.forEach.call(subItems, function (item) {
    var btn = item.querySelector('.sub-toggle');
    var closeTimer = null;

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      // A mouse click in hover mode only makes sure the menu is open (it is already open from hovering).
      // Keyboard activation (detail === 0) and touch always toggle.
      var mouseClick = e.detail > 0 && hoverMode.matches;
      var open = mouseClick ? true : !item.classList.contains('open');
      closeSubs(item);
      setSub(item, open);
    });

    item.addEventListener('mouseenter', function () {
      if (!hoverMode.matches) { return; }
      clearTimeout(closeTimer);
      closeSubs(item);
      setSub(item, true);
    });
    item.addEventListener('mouseleave', function () {
      if (!hoverMode.matches) { return; }
      clearTimeout(closeTimer);
      closeTimer = setTimeout(function () { setSub(item, false); }, 150);
    });
    // Keyboard: close the menu when focus moves away from it
    item.addEventListener('focusout', function (e) {
      if (hoverMode.matches && e.relatedTarget && !item.contains(e.relatedTarget)) { setSub(item, false); }
    });
  });

  document.addEventListener('click', function (e) {
    if (nav && !nav.contains(e.target)) { closeSubs(null); }
    if (nav && menuBtn && !nav.contains(e.target) && !menuBtn.contains(e.target)) { setMenu(false); }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeSubs(null);
      setMenu(false);
    }
  });
  // --- Table cells get a data-label from their header (used by the mobile card layout)
  Array.prototype.forEach.call(document.querySelectorAll('.prose table'), function (table) {
    var headers = Array.prototype.map.call(table.querySelectorAll('thead th'), function (th) {
      return th.textContent.trim();
    });
    if (!headers.length) { return; }
    Array.prototype.forEach.call(table.querySelectorAll('tbody tr'), function (row) {
      Array.prototype.forEach.call(row.children, function (cell, i) {
        if (headers[i]) { cell.setAttribute('data-label', headers[i]); }
      });
    });
  });
})();
