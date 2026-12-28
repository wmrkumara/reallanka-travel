// Flight search: builds a search link and opens it on the partner's own site.
(function () {
  var tabs = document.querySelectorAll('[data-tab]');
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      tabs.forEach(function (o) { o.setAttribute('aria-pressed', String(o === t)); });
      document.querySelectorAll('[data-panel]').forEach(function (p) { p.hidden = p.dataset.panel !== t.dataset.tab; });
    });
  });
})();

// Flight search and route cards.
(function () {
  var form = document.getElementById('flight-search');
  if (!form) return;
  var depart = form.elements.depart, back = form.elements.back;
  function iso(d) { return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); }
  var today = new Date();
  depart.min = back.min = iso(today);
  depart.value = iso(new Date(today.getTime() + 45 * 86400000));
  back.value = iso(new Date(today.getTime() + 59 * 86400000));
  depart.addEventListener('change', function () {
    back.min = depart.value;
    if (back.value && back.value < depart.value) back.value = depart.value;
  });
  function dm(v) { return v.slice(8, 10) + v.slice(5, 7); }
  // Each page has its own sub ID, so reports show which page earned.
  var page = location.pathname.replace(/^\/|\/$/g, '').replace(/[^a-z0-9]+/g, '_') || 'home';
  var base = (form.dataset.affiliate || '').replace('sub_id=reallanka_web', 'sub_id=reallanka_' + page);
  function out(u) { return base ? base + encodeURIComponent(u) : u; }
  document.querySelectorAll('a[data-from]').forEach(function (a) {
    a.href = out('https://www.aviasales.com/search/' + a.dataset.from + dm(depart.value) + 'CMB' + dm(back.value) + '1');
    if (base) a.rel = 'sponsored nofollow noopener';
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    var url = 'https://www.aviasales.com/search/' + f.from.value + dm(f.depart.value) + 'CMB' +
      (f.back.value ? dm(f.back.value) : '') + f.adults.value;
        window.open(out(url), '_blank', 'noopener');
  });
})();
