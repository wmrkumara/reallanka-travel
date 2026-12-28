// Trip cost calculator. Prices are listed on the page; keep both in step.
(function () {
  var f = document.getElementById('cost'), out = document.getElementById('cost-out');
  if (!f || !out) return;
  var RS = 333;
  function n(k) { return Math.max(0, parseFloat(f.elements[k].value) || 0); }
  function on(k) { return f.elements[k].checked; }
  function usd(v) { return 'US$' + Math.round(v).toLocaleString('en-US'); }
  function run() {
    var a = Math.round(n('adults')), k = Math.round(n('kids')), p = a + k, days = Math.round(n('days'));
    if (!a || !days) { out.textContent = 'Please enter at least one adult and one day.'; return; }
    var t = 0;
    if (on('sigiriya')) t += a * 35 + k * 20;
    if (on('tooth')) t += p * 3000 / RS;
    if (on('garden')) t += (a * 3540 + k * 1770) / RS;
    if (on('train')) t += p * 1200 / RS;
    if (on('yala')) { var j = Math.ceil(p / 6); t += (a * 25 + k * 15 + j * 10) * 1.18 + j * (16900 + 300) / RS; }
    if (on('whales')) t += p * 13000 / RS;
    var rows = [['Tickets and trips', t], ['Car and driver', n('car') * days], ['Hotels, ' + (days - 1) + ' nights', n('hotel') * n('rooms') * (days - 1)], ['Food', n('food') * p * days], ['Flights', n('flights')]];
    var sum = rows.reduce(function (s, r) { return s + r[1]; }, 0);
    out.innerHTML = '<strong>About ' + usd(sum) + ' in total, or ' + usd(sum / p) + ' per person</strong><br>' +
      rows.filter(function (r) { return r[1] > 0; }).map(function (r) { return r[0] + ': ' + usd(r[1]); }).join('<br>');
  }
  f.addEventListener('input', run);
  f.addEventListener('submit', function (e) { e.preventDefault(); });
  run();
})();
