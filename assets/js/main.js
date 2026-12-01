/* Home: menu mobile, parallax, registro de visita e formulário (nome + WhatsApp) */
(function () {
  // Menu mobile: fecha ao escolher uma seção
  var mm = document.querySelector('details.mm');
  if (mm) mm.querySelectorAll('nav a').forEach(function (a) {
    a.addEventListener('click', function () { mm.removeAttribute('open'); });
  });

  // Parallax: CSS (scroll-driven) quando o navegador suporta; senão, JS leve
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cssPlx = window.CSS && CSS.supports && CSS.supports('animation-timeline: view()');
  if (!reduce && !cssPlx) {
    document.documentElement.classList.add('js-plx');
    var imgs = [].slice.call(document.querySelectorAll('.plx'));
    var ticking = false;
    var update = function () {
      var vh = window.innerHeight;
      imgs.forEach(function (img) {
        var box = img.parentNode.getBoundingClientRect();
        if (box.bottom < 0 || box.top > vh) return;
        var p = (vh - box.top) / (vh + box.height); // 0 → 1 enquanto a seção cruza a tela
        img.style.transform = 'translate3d(0,' + ((p - 0.5) * 28).toFixed(2) + '%,0)';
      });
      ticking = false;
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  if (window.LP) window.LP.trackVisit();

  var form = document.getElementById('lead-form');
  if (!form) return;
  var nome = document.getElementById('f-nome');
  var tel = document.getElementById('f-tel');
  var hp = document.getElementById('f-site');
  var btn = document.getElementById('f-btn');
  var btnTxt = document.getElementById('f-btn-txt');
  var msg = document.getElementById('f-msg');
  var fNome = document.getElementById('fld-nome');
  var fTel = document.getElementById('fld-tel');
  var C = window.LP_CONFIG || {};
  var label = btnTxt.textContent;
  var tried = false, busy = false, fails = 0;

  function mask(v) {
    var d = String(v || '').replace(/\D/g, '');
    if (d.length > 11 && d.indexOf('55') === 0) d = d.slice(2);
    d = d.slice(0, 11);
    if (!d.length) return '';
    if (d.length < 3) return '(' + d;
    if (d.length < 7) return '(' + d.slice(0, 2) + ') ' + d.slice(2);
    if (d.length < 11) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6);
    return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
  }
  function digits() { return tel.value.replace(/\D/g, ''); }
  function cleanName() { return nome.value.trim().replace(/\s+/g, ' '); }
  function nameOk() { return cleanName().length >= 3; }
  function telOk() {
    var d = digits();
    if (d.length !== 11) return false;
    if (d[0] === '0' || d[2] !== '9') return false;
    return !/^(\d)\1+$/.test(d);
  }
  function validate() {
    fNome.classList.toggle('bad', tried && !nameOk());
    fTel.classList.toggle('bad', tried && !telOk());
    nome.setAttribute('aria-invalid', tried && !nameOk() ? 'true' : 'false');
    tel.setAttribute('aria-invalid', tried && !telOk() ? 'true' : 'false');
    return nameOk() && telOk();
  }

  tel.addEventListener('input', function () {
    var end = tel.selectionStart === tel.value.length;
    tel.value = mask(tel.value);
    if (end) tel.setSelectionRange(tel.value.length, tel.value.length);
    if (tried) validate();
  });
  nome.addEventListener('input', function () { if (tried) validate(); });

  function newLeadId() {
    try { if (window.crypto && crypto.randomUUID) return crypto.randomUUID(); } catch (e) {}
    return 'vs-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  }
  function setBusy(on) {
    busy = on;
    btn.disabled = on;
    btnTxt.textContent = on ? 'Enviando…' : label;
  }
  function showError() {
    fails += 1;
    var num = String(C.WHATSAPP_NUMBER || '').replace(/\D/g, '');
    msg.textContent = 'Não foi possível enviar agora. Verifique sua conexão e tente de novo.';
    if (fails >= 2 && num.length >= 12) {
      msg.appendChild(document.createTextNode(' Se preferir, '));
      var a = document.createElement('a');
      a.href = 'https://wa.me/' + num; a.target = '_blank'; a.rel = 'noopener';
      a.textContent = 'fale direto pelo WhatsApp';
      msg.appendChild(a);
      msg.appendChild(document.createTextNode('.'));
    }
    msg.hidden = false;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (busy) return;
    tried = true;
    msg.hidden = true;
    if (!validate()) { (nameOk() ? tel : nome).focus(); return; }
    if (hp && hp.value) return; // bot

    var n = cleanName();
    var w = '55' + digits();
    setBusy(true);

    // Só segue para a /redirect depois que o Supabase confirmar a gravação
    var timedOut = false;
    var timer = setTimeout(function () { timedOut = true; setBusy(false); showError(); }, 12000);
    window.LP.saveLead(n, w).then(function () {
      if (timedOut) return;
      clearTimeout(timer);
      window.LP.store('lp_lead_nome', n.split(' ')[0]);
      window.LP.store('lp_lead_id', newLeadId());
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'lead_submit' });
      location.href = window.LP_REDIRECT || '/redirect';
    }).catch(function () {
      if (timedOut) return;
      clearTimeout(timer);
      setBusy(false);
      showError();
    });
  });
})();
