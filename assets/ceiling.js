// Freshness computation. Reads data-verified on any element, adds a dot class.
// Runs on DOM ready. No network, no tracking, no dependencies.
(function () {
  var els = document.querySelectorAll('[data-verified]');
  if (!els.length) return;
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  els.forEach(function (el) {
    var d = new Date(el.dataset.verified + 'T00:00:00');
    if (isNaN(d)) return;
    var days = Math.floor((today - d) / 86400000);
    var state = days <= 30 ? 'fresh' : days <= 60 ? 'aging' : days <= 90 ? 'stale' : 'overdue';
    el.classList.add('freshness-dot', state);
    el.title = days + ' days since last verification';
  });
})();
