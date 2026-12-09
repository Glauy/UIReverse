/* premium-ui-reverse — workspace dashboard filters.
   Progressive enhancement: all cards stay visible without JS. */

(function () {
  'use strict';

  var search = document.getElementById('dash-search');
  var site = document.getElementById('dash-site');
  var status = document.getElementById('dash-status');
  var clear = document.getElementById('dash-clear');
  var count = document.getElementById('dash-count');
  var empty = document.getElementById('dash-empty');
  var cards = Array.prototype.slice.call(document.querySelectorAll('.run-card'));

  if (!search || !site || !status || !count || !cards.length) return;

  function apply() {
    var query = (search.value || '').trim().toLowerCase();
    var siteValue = site.value;
    var statusValue = status.value;
    var visible = 0;

    cards.forEach(function (card) {
      var haystack = (card.getAttribute('data-search') || '').toLowerCase();
      var matchesQuery = !query || haystack.indexOf(query) !== -1;
      var matchesSite = !siteValue || card.getAttribute('data-site') === siteValue;
      var matchesStatus = !statusValue || card.getAttribute('data-status') === statusValue;
      var visibleCard = matchesQuery && matchesSite && matchesStatus;
      card.hidden = !visibleCard;
      if (visibleCard) visible += 1;
    });

    count.textContent = 'Showing ' + visible + ' / ' + cards.length + ' runs';
    if (empty) empty.hidden = visible !== 0;
  }

  [search, site, status].forEach(function (control) {
    control.addEventListener('input', apply);
    control.addEventListener('change', apply);
  });

  if (clear) {
    clear.addEventListener('click', function () {
      search.value = '';
      site.value = '';
      status.value = '';
      apply();
      search.focus();
    });
  }

  apply();
})();
