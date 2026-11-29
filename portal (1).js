// PlayLab ana sayfa: filtreler, duyuru kartı, devam kartı, oyun kartları, puan ve yorumlar
(function () {
  var A = window.PLAYLAB, $ = function (s) { return document.querySelector(s); };
  var ayar = JSON.parse(JSON.stringify(A)), aktif = 'Hepsi', say = {}, db = null, secim = 0;
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function resim(e, u) { if (u && /^(https:\/\/|[\w\-\/.]+\.(png|jpe?g|webp|gif|svg)$)/i.test(u)) e.style.backgroundImage = 'url("' + encodeURI(u) + '")'; }
  function bul(id) { return ayar.oyunlar.filter(function (g) { return g.id === id; })[0] || ayar.oyunlar[0]; }
  function CH(L) { return L <= 20 ? 1 : L <= 50 ? 2 : 3; }
  function LI(L) { return L <= 20 ? L : L <= 50 ? L - 20 : L - 50; }
  function ikon(g) { var i = el('div', 'ikon', g.ikon ? null : (g.emoji || '🎮')); if (g.ikon) { resim(i, g.ikon); i.style.backgroundSize = 'cover'; } return i; }
  function yazi(n) { return '★★★★★'.slice(0, n) + '☆☆☆☆☆'.slice(0, 5 - n); }

  function etiketler() {
    var n = $('#chips'); n.textContent = '';
    ayar.etiketler.forEach(function (t) {
      var b = el('button', 'chip' + (t === aktif ? ' on' : ''), t);
      b.onclick = function () { aktif = t; etiketler(); liste(); };
      n.appendChild(b);
    });
  }
  function duyuru() {
    var d = ayar.duyuru, s = $('#s-duyuru');
    if (!d || !d.gorunur) { s.hidden = true; return; }
    s.hidden = false;
    var b = $('#duyuru'); b.textContent = '';
    var art = el('div', 'art'); resim(art, d.gorsel);
    if (!d.gorsel) art.appendChild(el('span', 'emo', '🌅'));
    art.appendChild(el('span', 'rozet', [d.rozet, d.surum].filter(Boolean).join(' · ')));
    b.appendChild(art);
    var alt = el('div', 'alt'), m = el('div', 'metin');
    m.appendChild(el('b', null, d.baslik)); m.appendChild(el('p', 'mut', d.aciklama));
    alt.appendChild(m);
    var bt = el('button', 'btn', 'Oyna'); bt.onclick = function () { ac(d.oyun); };
    alt.appendChild(bt); b.appendChild(alt);
  }
  function devam() {
    var s = $('#s-devam'), k = null, son = null;
    try { k = JSON.parse(localStorage.getItem('gbk3')); } catch (e) {}
    try { son = JSON.parse(localStorage.getItem('pl_son')); } catch (e) {}
    if (!k || !(k.lvl > 1 || k.coins > 0 || k.cpi >= 0)) { s.hidden = true; return; }
    var g = bul('gunbatimi'), c = $('#devam'), L = k.lvl || 1;
    s.hidden = false; c.textContent = ''; c.className = 'kart';
    c.appendChild(ikon(g));
    var m = el('div', 'metin');
    m.appendChild(el('b', null, g.ad));
    m.appendChild(el('p', null, 'Chapter ' + CH(L) + ' · Bölüm ' + LI(L) + (k.cpi >= 0 ? ' · kontrol noktası' : '')));
    m.appendChild(el('p', 'mut', 'Altın: ' + (k.coins || 0) + (son ? ' · Son oynanma: ' + new Date(son.zaman).toLocaleDateString('tr-TR') : '')));
    c.appendChild(m);
    var b = el('button', 'btn', 'Devam et'); b.onclick = function () { ac(g.id); };
    c.appendChild(b);
  }
  function liste() {
    var n = $('#oyunlar'); n.textContent = '';
    ayar.oyunlar.filter(function (g) { return aktif === 'Hepsi' || (g.etiket || []).indexOf(aktif) > -1; }).forEach(function (g) {
      var k = el('div', 'kart'); k.appendChild(ikon(g));
      var m = el('div', 'metin');
      m.appendChild(el('b', null, g.ad)); m.appendChild(el('p', 'mut', g.aciklama));
      var t = el('div', 'etk');
      (g.etiket || []).slice(0, 3).forEach(function (x) { t.appendChild(el('span', 'mini', x)); });
      m.appendChild(t);
      var c = el('p', 'canli'); c.appendChild(el('span', 'dot'));
      var nb = el('b', null, say[g.id] || 0); nb.setAttribute('data-n', g.id);
      c.appendChild(nb); c.appendChild(document.createTextNode(' kişi oynuyor'));
      m.appendChild(c); k.appendChild(m);
      var b = el('button', 'btn', 'Oyna'); b.onclick = function () { ac(g.id); };
      k.appendChild(b); n.appendChild(k);
    });
    if (!n.children.length) n.appendChild(el('p', 'mut', 'Bu türde henüz oyun yok.'));
  }
  function sayilar() {
    var top = 0; for (var k in say) top += say[k];
    $('#toplam').textContent = db ? top : '–';
    document.querySelectorAll('[data-n]').forEach(function (e) { e.textContent = say[e.getAttribute('data-n')] || 0; });
  }
  // Oyunu aç: her seferinde en güncel dosya yüklenir, güncelle düğmesi yok
  function ac(id) {
    var g = bul(id);
    try { localStorage.setItem('pl_son', JSON.stringify({ oyun: g.id, zaman: Date.now() })); } catch (e) {}
    $('#sbaslik').textContent = g.ad;
    $('#cerceve').src = g.url + '?t=' + Date.now();
    $('#sheet').classList.add('acik'); document.body.style.overflow = 'hidden';
    history.pushState({ m: 1 }, '');
  }
  function kapat() {
    $('#sheet').classList.remove('acik'); $('#cerceve').src = 'about:blank';
    document.body.style.overflow = ''; devam();
  }
  $('#geri').onclick = function () { if (history.state && history.state.m) history.back(); else kapat(); };
  addEventListener('popstate', function () { if ($('#sheet').classList.contains('acik')) kapat(); });
  // Puanlar ve yorumlar
  function yorumGoster(l) {
    var top = 0; l.forEach(function (x) { top += x.yildiz; });
    var ort = l.length ? top / l.length : 0;
    $('#ort').textContent = l.length ? ort.toFixed(1) : '–';
    $('#ortyil').textContent = l.length ? yazi(Math.round(ort)) : '';
    $('#say').textContent = l.length + ' puan';
    var n = $('#yorumlar'); n.textContent = '';
    l.filter(function (x) { return x.onay && x.metin; }).slice(-10).reverse().forEach(function (x) {
      var d = el('div', 'yorum'); d.appendChild(el('div', 'yil', yazi(x.yildiz))); d.appendChild(el('p', null, x.metin)); n.appendChild(d);
    });
  }
  function yerel() { var l = []; try { l = JSON.parse(localStorage.getItem('pl_yorumlar')) || []; } catch (e) {} yorumGoster(l); }
  function yildizSec(n) {
    secim = n; var k = $('#yildiz'); k.textContent = '';
    for (var i = 1; i <= 5; i++) (function (i) {
      var b = el('button', i <= n ? 'on' : '', '★'); b.onclick = function () { yildizSec(i); }; k.appendChild(b);
    })(i);
  }
  $('#gonder').onclick = function () {
    var ms = $('#mesaj'), m = $('#metin').value.trim();
    if (!secim) { ms.textContent = 'Önce yıldız seç.'; return; }
    if (/@|\d{7,}/.test(m)) { ms.textContent = 'Telefon ya da e-posta gibi kişisel bilgi yazma.'; return; }
    var son = +localStorage.getItem('pl_yt') || 0;
    if (Date.now() - son < 864e5) { ms.textContent = 'Bugün zaten yorum bıraktın, yarın tekrar dene.'; return; }
    var v = { yildiz: secim, metin: m.slice(0, 200), zaman: Date.now(), onay: false };
    function bitti() {
      try { localStorage.setItem('pl_yt', Date.now()); } catch (e) {}
      ms.textContent = db ? 'Teşekkürler! Yorumun onaylandıktan sonra görünecek.' : 'Teşekkürler!';
      $('#metin').value = ''; yildizSec(0);
    }
    if (db) db.ref('yorumlar').push(v).then(bitti, function () { ms.textContent = 'Gönderilemedi, sonra tekrar dene.'; });
    else { var l = []; try { l = JSON.parse(localStorage.getItem('pl_yorumlar')) || []; } catch (e) {} v.onay = true; l.push(v); localStorage.setItem('pl_yorumlar', JSON.stringify(l)); yorumGoster(l); bitti(); }
  };
  // Firebase
  function yukle(src, cb) { var s = document.createElement('script'); s.src = src; s.onload = cb; document.head.appendChild(s); }
  function fb() {
    var c = window.FIREBASE_CONFIG;
    if (!c || !c.databaseURL || c.databaseURL.indexOf('BURAYA') > -1) { yerel(); return; }
    var v = 'https://www.gstatic.com/firebasejs/10.12.2/';
    yukle(v + 'firebase-app-compat.js', function () {
      yukle(v + 'firebase-database-compat.js', function () {
        try {
          firebase.initializeApp(c); db = firebase.database();
          db.ref('online').on('value', function (s) { say = {}; s.forEach(function (o) { say[o.key] = o.numChildren(); }); sayilar(); });
          db.ref('ayar').on('value', function (s) {
            var x = s.val(); if (!x) return;
            if (x.duyuru) Object.assign(ayar.duyuru, x.duyuru);
            if (x.oyunlar) Object.keys(x.oyunlar).forEach(function (k) { var g = ayar.oyunlar.filter(function (o) { return o.id === k; })[0]; if (g) Object.assign(g, x.oyunlar[k]); });
            duyuru(); liste();
          });
          db.ref('yorumlar').orderByChild('zaman').limitToLast(50).on('value', function (s) { var l = []; s.forEach(function (o) { l.push(o.val()); }); yorumGoster(l); });
        } catch (e) { yerel(); }
      });
    });
  }
  etiketler(); duyuru(); devam(); liste(); yildizSec(0); fb();
})();
