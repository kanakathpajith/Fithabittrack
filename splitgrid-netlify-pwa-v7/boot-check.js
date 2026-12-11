// SplitGrid Boot Diagnostic Guard — ensures the user never sees a silent blank screen
(function () {
  function showFallback(reason) {
    var root = document.getElementById('app');
    if (!root || window.__SPLITGRID_BOOTED__) return;
    root.innerHTML =
      '<div style="max-width:560px;margin:48px auto;padding:24px;border-radius:14px;background:#111a2e;border:1px solid rgba(148,163,184,0.3);color:#f8fafc;font-family:system-ui,sans-serif;">' +
        '<h1 style="margin:0 0 8px;font-size:1.25rem;">SplitGrid did not finish loading</h1>' +
        '<p style="margin:0 0 14px;color:#cbd5e1;font-size:0.92rem;">' + reason + '</p>' +
        '<button id="sg-clear-sw-btn" style="min-height:44px;padding:0 16px;border-radius:10px;border:none;background:#a3e635;color:#0f172a;font-weight:700;cursor:pointer;">Clear Cached App &amp; Reload</button>' +
      '</div>';
    var btn = document.getElementById('sg-clear-sw-btn');
    if (btn) {
      btn.addEventListener('click', function () {
        var tasks = [];
        if ('serviceWorker' in navigator) {
          tasks.push(
            navigator.serviceWorker.getRegistrations().then(function (regs) {
              return Promise.all(regs.map(function (r) { return r.unregister(); }));
            })
          );
        }
        if ('caches' in window) {
          tasks.push(
            caches.keys().then(function (keys) {
              return Promise.all(keys.map(function (k) { return caches.delete(k); }));
            })
          );
        }
        Promise.all(tasks).finally(function () {
          window.location.reload();
        });
      });
    }
  }

  window.addEventListener('error', function (ev) {
    if (!window.__SPLITGRID_BOOTED__) {
      showFallback('Script error: ' + (ev && ev.message ? ev.message : 'Unable to load app.bundle.js.'));
    }
  });

  window.setTimeout(function () {
    if (!window.__SPLITGRID_BOOTED__) {
      showFallback('The main script (app.bundle.js) was not executed or an older cached Service Worker interfered. Click below to clear cached files and reload.');
    }
  }, 3000);
})();
