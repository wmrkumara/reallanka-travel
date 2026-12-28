// Visitor counting with Google Analytics. Nothing loads from Google until the visitor says yes.
// Open any page with ?me=1 to stop counting your own visits on that browser (?me=0 to undo).
(function () {
  var script = document.currentScript, id = script && script.dataset.id;
  if (!id) return;
  var KEY = 'reallanka_count', ME = 'reallanka_me';
  var memory = {};
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return memory[k] || null; } }
  function set(k, v) { memory[k] = v; try { localStorage.setItem(k, v); } catch (e) { /* private mode */ } }
  var me = (location.search.match(/[?&]me=([01])/) || [])[1];
  if (me) set(ME, me);
  var live = /(^|\.)reallanka\.com$/.test(location.hostname);
  var started = false;

  function start() {
    if (started || !live || get(ME) === '1') return;
    started = true;
    window['ga-disable-' + id] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' });
    window.gtag('js', new Date());
    window.gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(s);
  }
  function stop() {
    started = false;
    window['ga-disable-' + id] = true;
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (!/^_ga/.test(name)) return;
      ['', ';domain=' + location.hostname, ';domain=.' + location.hostname.replace(/^www\./, '')].forEach(function (d) {
        document.cookie = name + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/' + d;
      });
    });
  }
  function send(name, partner) {
    if (started && partner) window.gtag('event', name, { partner: partner });
  }
  function partnerOf(url) {
    if (/tp\.media.*airalo|\/\/([\w-]+\.)*airalo\.com/i.test(url)) return 'airalo';
    if (/tp\.media|\/\/([\w-]+\.)*aviasales\.com/i.test(url)) return 'aviasales';
    if (/\/\/([\w-]+\.)*booking\.com/i.test(url)) return 'booking';
    return '';
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (a) send('partner_click', partnerOf(a.href));
    if (e.target.closest && e.target.closest('[data-cookie-choice]')) ask();
  }, true);
  document.addEventListener('submit', function (e) {
    var f = e.target;
    send('partner_search', partnerOf(f.getAttribute('action') || '') || (f.id === 'flight-search' ? 'aviasales' : ''));
  }, true);

  var words = {
    en: ['May we count your visit? It helps us improve this site. Google Analytics uses cookies for this, only if you agree.', 'Yes, count it', 'No thanks', 'Cookie policy'],
    si: ['ඔබේ පැමිණීම ගණන් කරන්නට අවසරද? මෙම අඩවිය වැඩිදියුණු කිරීමට එය උපකාරී වේ. ඔබ එකඟ වුවහොත් පමණක් Google Analytics කුකීස් භාවිත කරයි.', 'ඔව්', 'එපා', 'කුකී ප්‍රතිපත්තිය'],
    ta: ['உங்கள் வருகையைக் கணக்கிடலாமா? இந்தத் தளத்தை மேம்படுத்த அது உதவும். நீங்கள் ஒப்புக்கொண்டால் மட்டுமே Google Analytics குக்கீகளைப் பயன்படுத்தும்.', 'ஆம்', 'வேண்டாம்', 'குக்கீ கொள்கை'],
    hi: ['क्या हम आपकी विज़िट गिन सकते हैं? इससे साइट को बेहतर बनाने में मदद मिलती है। आपकी सहमति पर ही Google Analytics कुकीज़ का उपयोग करेगा।', 'हाँ', 'नहीं', 'कुकी नीति']
  };
  function ask() {
    if (document.getElementById('count-ask')) return;
    var w = location.pathname === '/' && words[get('reallanka_travel_lang')] || words.en;
    var box = document.createElement('section');
    box.id = 'count-ask';
    box.setAttribute('aria-label', w[3]);
    box.innerHTML = '<style>#count-ask{position:fixed;left:12px;right:12px;bottom:12px;z-index:40;max-width:520px;margin:0 auto;background:#fff;color:#202B35;border:1px solid #cfd6da;border-radius:12px;box-shadow:0 8px 30px #102b3f40;padding:14px 16px;font:15px/1.5 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}#count-ask p{margin:0 0 10px}#count-ask a{color:#1677A8;text-decoration:underline}#count-ask div{display:flex;gap:10px}#count-ask button{flex:1;min-height:44px;border:2px solid #102B3F;border-radius:8px;background:#fff;color:#102B3F;font:600 15px system-ui,sans-serif;cursor:pointer}</style><p></p><div><button type="button"></button><button type="button"></button></div>';
    var p = box.querySelector('p'), b = box.querySelectorAll('button'), a = document.createElement('a');
    p.textContent = w[0] + ' ';
    a.href = '/cookie-policy/'; a.textContent = w[3];
    p.appendChild(a);
    b[0].textContent = w[1]; b[1].textContent = w[2];
    b[0].onclick = function () { set(KEY, 'yes'); box.remove(); start(); };
    b[1].onclick = function () { set(KEY, 'no'); box.remove(); stop(); };
    document.body.appendChild(box);
  }
  if (get(ME) === '1') return;
  if (get(KEY) === 'yes') start();
  else if (get(KEY) !== 'no') ask();
})();
