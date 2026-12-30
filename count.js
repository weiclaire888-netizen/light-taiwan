// 只計算人次：多少人來過、開始玩、答了幾題、有沒有連線。不會傳出作答內容、名字或任何個人資料。
(() => {
  const BASE = 'https://abacus.jasoncameron.dev/hit/light-taiwan-tw-6q3v/';
  let st; try { st = localStorage; st.getItem('x'); } catch (e) { return; }
  if (location.hostname !== 'weiclaire888-netizen.github.io' || navigator.webdriver || st.getItem('light-me')) return;
  const hit = k => fetch(BASE + k, { mode: 'cors', credentials: 'omit', referrerPolicy: 'no-referrer', keepalive: true }).catch(() => {});
  const once = (f, k, v = '1') => { try { if (st.getItem('light-c-' + f) === v) return; st.setItem('light-c-' + f, v); } catch (e) { return; } hit(k); };
  const day = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Taipei' }), d = day();
  once('people', 'people'); once('day', 'day-' + d, d);
  try { if (!sessionStorage.getItem('light-c')) { sessionStorage.setItem('light-c', '1'); hit('visits'); } } catch (e) {}
  addEventListener('lt-use', e => { const k = e.detail || {};
    if (k.n) { const t = day(); once('use', 'use-' + t, t); [1, 5, 20].forEach(n => { if (k.n >= n) once('ans' + n, 'ans' + n); }); }
    if (k.net) { once('net', 'net'); hit('rooms'); }
    if (k.round) hit('rounds');
    if (k.hit) once('f-' + k.hit, 'f-' + k.hit);
  });
})();
