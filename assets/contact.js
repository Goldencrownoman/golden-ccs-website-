/* Golden City Crown – WhatsApp / email chooser used on every page */
(function () {
  var base = (document.currentScript && document.currentScript.src || '').replace(/assets\/contact\.js.*$/, '');
  var TEAM = [
    { name: 'Jawavi', role: 'Sales Officer', wa: '96879305368', tel: '+968 7930 5368', photo: base + 'assets/team/jawavi.jpg' },
    { name: 'Muthu', role: 'Sales Officer', wa: '96893223261', tel: '+968 9322 3261', photo: base + 'assets/team/muthu.jpg' }
  ];
  var css = '' +
    '.gcf{position:fixed;right:16px;bottom:16px;z-index:50;display:flex;flex-direction:column;gap:12px}' +
    '.gcf button{width:58px;height:58px;border-radius:50%;border:0;display:grid;place-items:center;box-shadow:0 6px 18px #0004;cursor:pointer}' +
    '.gcf .wa{background:#25D366}.gcf .em{background:#1F2A44}.gcf svg{width:30px;height:30px}' +
    '.gcd{position:fixed;inset:0;z-index:60;background:#0008;display:none;align-items:flex-end;justify-content:center;padding:16px}' +
    '.gcd.on{display:flex}@media(min-width:600px){.gcd{align-items:center}}' +
    '.gcp{background:#fff;color:#1B2333;border-radius:18px;width:min(440px,100%);overflow:hidden;font:16px/1.5 Inter,Arial,sans-serif}' +
    '.gch{background:#1F2A44;color:#fff;padding:16px 18px;display:flex;justify-content:space-between;align-items:center;gap:10px}' +
    '.gch.w{background:#075E54}.gch b{font:700 18px Montserrat,Arial,sans-serif}.gch small{display:block;opacity:.85;font-size:13px}' +
    '.gch button{background:none;border:0;color:#fff;font-size:28px;min-width:44px;min-height:44px;cursor:pointer;flex:none}' +
    '.gco{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:18px}' +
    '.gco button{border:1px solid #E6E0CC;background:#fff;border-radius:14px;padding:18px 10px;display:grid;justify-items:center;gap:8px;cursor:pointer;font:700 16px Montserrat,Arial,sans-serif;color:#1F2A44}' +
    '.gco button:hover,.gco button:focus-visible{border-color:#C9A227;background:#FBFAF6}' +
    '.gco span{width:60px;height:60px;border-radius:50%;display:grid;place-items:center}.gco svg{width:32px;height:32px}' +
    '.gcl{padding:10px}.gcl a{display:flex;gap:14px;align-items:center;padding:12px;border-radius:12px;text-decoration:none;color:#1B2333}' +
    '.gcl a:hover,.gcl a:focus-visible{background:#F0F5F1}' +
    '.gcl img{width:60px;height:60px;border-radius:50%;object-fit:cover;flex:none}' +
    '.gcl b{display:block;font:700 17px Montserrat,Arial,sans-serif}.gcl span{font-size:14px;color:#4A5366}' +
    '.gcl em{margin-left:auto;font-style:normal;background:#25D366;color:#fff;border-radius:999px;padding:6px 12px;font-weight:700;font-size:13px;flex:none}' +
    '.gcb{background:none;border:0;color:#8a6d12;font:600 14px Inter,Arial,sans-serif;padding:0 18px 16px;cursor:pointer}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var WA = '<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#fff" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.7c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7zm5.9-8c-.3-.2-1.9-1-2.2-1-.3-.1-.5-.2-.7.2l-1 1.2c-.2.2-.4.2-.7.1a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.8 5 2.1.9 3 1 4 .8.7-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.1-.3-.2-.6-.4z"/></svg>';
  var EM = '<svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="#D4AF37" stroke-width="2.4"><rect x="4" y="8" width="24" height="16" rx="2"/><path d="M5 9l11 9 11-9"/></svg>';
  var fab = document.createElement('div'); fab.className = 'gcf';
  fab.innerHTML = '<button type="button" class="wa" aria-label="Chat with our sales team on WhatsApp">' + WA + '</button>' +
    '<button type="button" class="em" aria-label="Send an email enquiry">' + EM + '</button>';
  document.body.appendChild(fab);
  var dlg = document.createElement('div'); dlg.className = 'gcd'; dlg.setAttribute('role', 'dialog'); dlg.setAttribute('aria-modal', 'true');
  dlg.innerHTML = '<div class="gcp"></div>'; document.body.appendChild(dlg);
  var box = dlg.firstChild, cur = { msg: '', subject: '' };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function head(t, s, w) { return '<div class="gch' + (w ? ' w' : '') + '"><div><b>' + t + '</b><small>' + s + '</small></div><button type="button" data-x aria-label="Close">×</button></div>'; }
  function show() { dlg.classList.add('on'); var f = box.querySelector('button'); if (f) f.focus(); }
  function choose() {
    box.innerHTML = head(cur.subject ? esc(cur.subject) : 'Contact our sales team', 'How would you like to contact us?') +
      '<div class="gco"><button type="button" data-go="wa"><span style="background:#25D366">' + WA + '</span>WhatsApp</button>' +
      '<button type="button" data-go="em"><span style="background:#1F2A44">' + EM + '</span>Email</button></div>';
    show();
  }
  function team(back) {
    var text = encodeURIComponent(cur.msg || 'Hello Golden City Crown, I have an enquiry.');
    box.innerHTML = head('Talk to our sales team', 'Choose who you want to chat with on WhatsApp', true) + '<div class="gcl">' +
      TEAM.map(function (p) {
        return '<a href="https://wa.me/' + p.wa + '?text=' + text + '" target="_blank" rel="noopener"><img src="' + esc(p.photo) + '" alt="' + esc(p.name) + '">' +
          '<div><b>' + esc(p.name) + '</b><span>' + esc(p.role) + ' · ' + esc(p.tel) + '</span></div><em>Chat</em></a>';
      }).join('') + '</div>' + (back ? '<button type="button" class="gcb" data-back>← Back</button>' : '');
    show();
  }
  function email() {
    try { localStorage.setItem('gcc-enquiry', JSON.stringify({ msg: cur.msg, subject: cur.subject })); } catch (e) {}
    var u = base + 'enquiry.html' + (location.protocol === 'https:' || location.protocol === 'http:' ? '?subject=' + encodeURIComponent(cur.subject || 'General enquiry') + '&item=' + encodeURIComponent(cur.msg || '') : '');
    var w = window.open(u, '_blank');
    if (!w) location.href = u;
    close();
  }
  function close() { dlg.classList.remove('on'); }
  fab.querySelector('.wa').addEventListener('click', function () { cur = { msg: '', subject: '' }; team(false); });
  fab.querySelector('.em').addEventListener('click', function () { cur = { msg: '', subject: 'General enquiry' }; email(); });
  dlg.addEventListener('click', function (e) {
    if (e.target === dlg || e.target.closest('[data-x]')) return close();
    if (e.target.closest('[data-back]')) return choose();
    var g = e.target.closest('[data-go]');
    if (g) g.getAttribute('data-go') === 'wa' ? team(true) : email();
  });

  // ---- Home-page parts assistant (animated helper) ----
  var ASSIST_ON = false; // parts assistant switched off for now (owner request 20-Dec-2026); set true to bring it back
  (function assistant() {
    if (!ASSIST_ON || !document.querySelector('.hero')) return;
    try { if (sessionStorage.getItem('gcc-assist-x')) return; } catch (e) {}
    var css = document.createElement('style');
    css.textContent =
      '.gca{position:fixed;left:16px;bottom:16px;z-index:49;display:flex;align-items:flex-end;gap:10px;max-width:min(360px,calc(100vw - 100px));opacity:0;transform:translateY(30px);transition:all .6s cubic-bezier(.2,.8,.2,1);font-family:Inter,Arial,sans-serif}' +
      '.gca.on{opacity:1;transform:none}' +
      '.gca .av{flex:0 0 74px;width:74px;height:74px;border-radius:50%;background:#1F2A44;border:3px solid #D4AF37;box-shadow:0 8px 22px #0005;overflow:hidden;cursor:pointer;animation:gcaBob 3s ease-in-out infinite}' +
      '.gca .av svg{width:100%;height:100%;display:block}.gca .arm{transform-origin:63px 62px;animation:gcaWave 1.6s ease-in-out 1s 3}' +
      '.gca .bb{position:relative;background:#fff;color:#1F2A44;border-radius:16px 16px 16px 4px;padding:14px 16px 12px;box-shadow:0 10px 30px #0003;border:1px solid #e9e2c9}' +
      '.gca .bb b{display:block;font:700 15px Montserrat,Arial,sans-serif;margin-bottom:4px}' +
      '.gca .bb p{margin:0;font-size:14px;line-height:1.45;min-height:3.9em}' +
      '.gca .bb p i{display:inline-block;width:2px;height:1em;background:#C9A227;vertical-align:-2px;margin-left:1px;animation:gcaBlink 1s steps(1) infinite}' +
      '.gca .go{margin-top:10px;display:inline-flex;align-items:center;gap:8px;border:0;cursor:pointer;background:#25D366;color:#fff;font:700 13px Montserrat,Arial,sans-serif;border-radius:999px;padding:8px 14px;opacity:0;transform:scale(.9);transition:all .4s}' +
      '.gca .go.on{opacity:1;transform:none}.gca .go svg{width:16px;height:16px}' +
      '.gca .gx{position:absolute;top:4px;right:6px;border:0;background:none;font-size:18px;line-height:1;color:#8a93a6;cursor:pointer;padding:4px}' +
      '.gca.mini .bb{display:none}' +
      '@keyframes gcaBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}' +
      '@keyframes gcaWave{0%,100%{transform:rotate(0)}25%{transform:rotate(-22deg)}75%{transform:rotate(14deg)}}' +
      '@keyframes gcaBlink{50%{opacity:0}}' +
      '@media (prefers-reduced-motion:reduce){.gca,.gca *{animation:none!important;transition:none!important}}' +
      '@media(max-width:560px){.gca .av{flex-basis:60px;width:60px;height:60px}.gca .bb p{font-size:13px}}';
    document.head.appendChild(css);
    var AV = '<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="#1F2A44"/>' +
      '<path d="M18 100c2-22 15-32 32-32s30 10 32 32z" fill="#D4AF37"/><path d="M42 68l8 12 8-12" fill="#fff"/>' +
      '<g class="arm"><path d="M70 74c6-6 9-14 8-24" stroke="#D4AF37" stroke-width="9" stroke-linecap="round" fill="none"/><circle cx="78" cy="47" r="6" fill="#E8B98F"/></g>' +
      '<circle cx="50" cy="44" r="18" fill="#E8B98F"/><path d="M32 42c0-13 8-20 18-20s18 7 18 20c-3-6-9-9-18-9s-15 3-18 9z" fill="#2B2B2B"/>' +
      '<circle cx="43" cy="45" r="2" fill="#1F2A44"/><circle cx="57" cy="45" r="2" fill="#1F2A44"/><path d="M44 52q6 5 12 0" stroke="#1F2A44" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<path d="M31 46v-4a19 19 0 0 1 38 0v4" stroke="#C9A227" stroke-width="3" fill="none"/><rect x="28" y="43" width="6" height="10" rx="3" fill="#C9A227"/><rect x="66" y="43" width="6" height="10" rx="3" fill="#C9A227"/><path d="M69 53q0 8-10 8" stroke="#C9A227" stroke-width="2" fill="none"/></svg>';
    var el = document.createElement('div'); el.className = 'gca'; el.setAttribute('role', 'complementary'); el.setAttribute('aria-label', 'Parts assistant');
    el.innerHTML = '<div class="av" title="Chat with our sales team">' + AV + '</div>' +
      '<div class="bb"><button type="button" class="gx" aria-label="Close">×</button><b>Buy your car parts on your own</b><p aria-live="polite"></p>' +
      '<button type="button" class="go">' + WA + 'Chat with our sales team</button></div>';
    document.body.appendChild(el);
    var msg = 'Share the part number or your car VIN and parts list. We assist and deliver to your hands in Muscat.';
    var p = el.querySelector('p'), go = el.querySelector('.go');
    function open() { cur = { msg: 'Hello Golden City Crown, I am looking for parts.\nVehicle (make / model / year / VIN): \nParts needed: ', subject: 'Parts enquiry' }; team(false); }
    go.addEventListener('click', open);
    el.querySelector('.av').addEventListener('click', function () { if (el.classList.contains('mini')) { el.classList.remove('mini'); } else open(); });
    el.querySelector('.gx').addEventListener('click', function () { el.classList.add('mini'); try { sessionStorage.setItem('gcc-assist-x', '1'); } catch (e) {} });
    setTimeout(function () {
      el.classList.add('on');
      var i = 0, reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduce) { p.textContent = msg; go.classList.add('on'); return; }
      (function type() {
        i++; p.innerHTML = esc(msg.slice(0, i)) + '<i></i>';
        if (i < msg.length) setTimeout(type, 28); else { p.textContent = msg; go.classList.add('on'); }
      })();
    }, 1800);
  })();
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-wa]');
    if (!b || dlg.contains(b)) return;
    e.preventDefault(); cur = { msg: b.getAttribute('data-wa') || '', subject: b.getAttribute('data-subject') || '' }; choose();
  });
})();
