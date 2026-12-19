(function () {
  var root = document.documentElement;
  var toggle = document.querySelector('[data-theme-toggle]');
  var tabButtons = Array.prototype.slice.call(document.querySelectorAll('.tab[data-tab]'));
  var validViews = ['about', 'projects', 'background'];

  function syncToggle(theme) {
    if (!toggle) return;
    var isDark = theme === 'dark';
    var nextLabel = isDark ? 'Switch to light theme' : 'Switch to dark theme';
    toggle.setAttribute('aria-pressed', String(isDark));
    toggle.setAttribute('aria-label', nextLabel);
    toggle.setAttribute('title', nextLabel);
  }

  syncToggle(root.getAttribute('data-theme') || 'light');

  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      syncToggle(next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) {
        // Ignore storage errors in restricted contexts
      }
    });
  }

  function normalizeView(raw) {
    var key = (raw || '').replace(/^#/, '').toLowerCase();
    return validViews.indexOf(key) !== -1 ? key : 'about';
  }

  function setView(view, updateHash, focusTab) {
    var next = normalizeView(view);
    root.setAttribute('data-view', next);

    tabButtons.forEach(function (btn) {
      var active = btn.getAttribute('data-tab') === next;
      btn.setAttribute('aria-selected', String(active));
      btn.setAttribute('tabindex', active ? '0' : '-1');
      if (active && focusTab) {
        btn.focus();
      }
    });

    if (updateHash) {
      var targetHash = '#' + next;
      if (window.location.hash !== targetHash) {
        history.pushState(null, '', targetHash);
      }
    }
  }

  tabButtons.forEach(function (btn, index) {
    btn.addEventListener('click', function () {
      setView(btn.getAttribute('data-tab'), true, false);
    });

    btn.addEventListener('keydown', function (event) {
      var nextIndex = null;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabButtons.length;
      if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabButtons.length) % tabButtons.length;
      if (event.key === 'Home') nextIndex = 0;
      if (event.key === 'End') nextIndex = tabButtons.length - 1;
      if (nextIndex === null) return;
      event.preventDefault();
      setView(tabButtons[nextIndex].getAttribute('data-tab'), true, true);
    });
  });

  window.addEventListener('hashchange', function () {
    setView(window.location.hash, false, false);
  });

  setView(window.location.hash, false, false);
})();
