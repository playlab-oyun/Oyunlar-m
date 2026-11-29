// Anlık oyuncu sayacı (Firebase Realtime Database)
(function () {
  var els = document.querySelectorAll('[data-canli]');
  function goster(n) { els.forEach(function (e) { e.textContent = n; }); }
  var cfg = window.FIREBASE_CONFIG;
  if (!cfg || !cfg.databaseURL || cfg.databaseURL.indexOf('BURAYA') > -1) { goster('–'); return; }
  function yukle(src, cb) { var s = document.createElement('script'); s.src = src; s.onload = cb; s.onerror = function () { goster('–'); }; document.head.appendChild(s); }
  var v = 'https://www.gstatic.com/firebasejs/10.12.2/';
  yukle(v + 'firebase-app-compat.js', function () {
    yukle(v + 'firebase-database-compat.js', function () {
      try {
        firebase.initializeApp(cfg);
        var db = firebase.database(), online = db.ref('online');
        online.on('value', function (s) { goster(s.numChildren()); });
        if (window.OYUNCU_OL) {
          var ben = online.push();
          db.ref('.info/connected').on('value', function (s) {
            if (s.val()) { ben.onDisconnect().remove(); ben.set(true); }
          });
        }
      } catch (e) { goster('–'); }
    });
  });
})();
