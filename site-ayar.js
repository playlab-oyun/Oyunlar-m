// PlayLab ayarları. Kartları buradan değiştirebilirsin.
// Aynı bilgileri Firebase'de "ayar" düğümüne yazarsan GitHub'a dokunmadan da değiştirebilirsin.
window.PLAYLAB = {
  etiketler: ['Hepsi', 'Koşu', 'Refleks', 'Strateji', 'Tek Kişilik', 'Mobil Uyumlu', 'Yeni'],
  duyuru: {
    gorunur: true,                 // false yaparsan kart gizlenir
    rozet: 'Yeni Güncelleme',      // kartın köşesindeki durum etiketi
    surum: 'v3.1',                 // sürüm etiketi (boş bırakabilirsin)
    baslik: 'Yeni kapak ve simge!',
    aciklama: 'Gün Batımı Koşusu’nun kapak görseli ve simgesi yenilendi. Hemen oyna!',
    gorsel: 'kapak.png',           // resim adı ya da https:// ile başlayan adres (boşsa varsayılan görsel)
    oyun: 'gunbatimi'              // "Oyna" düğmesinin açacağı oyun
  },
  // İkinci etkinlik kartı (aynı alanlar; gorsel boşsa emoji görünür)
  duyuru2: {
    gorunur: true,
    rozet: 'Etkinlik',
    surum: '',
    baslik: 'Sıkılınca 1 el SatrançLab oyna',
    aciklama: 'Keyfin yerine gelsin! Yapay zekaya karşı maç kazan, altın topla, marketten özel yetenekler aç.',
    gorsel: 'satranc-kapak.png',
    emoji: '♟️',
    oyun: 'satranc'
  },
  oyunlar: [
    {
      id: 'gunbatimi',
      ad: 'Gün Batımı Koşusu',
      aciklama: 'Kardeşini kurtarmak için kaleye koş, düşmanları geç, altınları topla.',
      etiket: ['Koşu', 'Refleks', 'Tek Kişilik', 'Mobil Uyumlu', 'Yeni'],
      url: 'oyun.html',
      emoji: '🌅',
      ikon: 'ikon.png'              // oyun simgesi (boşsa emoji görünür)
    },
    {
      id: 'satranc',
      ad: 'Satranç Lab',
      aciklama: 'Yapay zekaya karşı satranç oyna, Elo seviyeni seç, altın topla ve özel yetenekler aç.',
      etiket: ['Strateji', 'Tek Kişilik', 'Mobil Uyumlu', 'Yeni'],
      url: 'satranc.html',
      emoji: '♟️',
      ikon: 'satranc-ikon.png'
    }
  ]
};
