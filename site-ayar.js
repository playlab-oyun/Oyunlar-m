// PlayLab ayarları. Kartları buradan değiştirebilirsin.
// Aynı bilgileri Firebase'de "ayar" düğümüne yazarsan GitHub'a dokunmadan da değiştirebilirsin.
window.PLAYLAB = {
  etiketler: ['Hepsi', 'Koşu', 'Refleks', 'Tek Kişilik', 'Mobil Uyumlu', 'Yeni'],
  duyuru: {
    gorunur: true,                 // false yaparsan kart gizlenir
    rozet: 'Yeni Güncelleme',      // kartın köşesindeki durum etiketi
    surum: 'v3.1',                 // sürüm etiketi (boş bırakabilirsin)
    baslik: 'Yeni kapak ve simge!',
    aciklama: 'Gün Batımı Koşusu’nun kapak görseli ve simgesi yenilendi. Hemen oyna!',
    gorsel: 'kapak.png',           // resim adı ya da https:// ile başlayan adres (boşsa varsayılan görsel)
    oyun: 'gunbatimi'              // "Oyna" düğmesinin açacağı oyun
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
    }
  ]
};
