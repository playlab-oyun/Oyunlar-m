// PlayLab ayarları. Kartları buradan değiştirebilirsin.
// Aynı bilgileri Firebase'de "ayar" düğümüne yazarsan GitHub'a dokunmadan da değiştirebilirsin.
window.PLAYLAB = {
  etiketler: ['Hepsi', 'Koşu', 'Refleks', 'Tek Kişilik', 'Mobil Uyumlu', 'Yeni'],
  duyuru: {
    gorunur: true,                 // false yaparsan kart gizlenir
    rozet: 'Yeni Güncelleme',      // kartın köşesindeki durum etiketi
    surum: 'v3.0',                 // sürüm etiketi (boş bırakabilirsin)
    baslik: 'Gölge Kale macerası başladı!',
    aciklama: '3 Chapter, 90 bölüm ve Efe’yi kurtarma hikâyesi seni bekliyor.',
    gorsel: '',                    // https:// ile başlayan bir resim adresi (boşsa varsayılan görsel)
    oyun: 'gunbatimi'              // "Oyna" düğmesinin açacağı oyun
  },
  oyunlar: [
    {
      id: 'gunbatimi',
      ad: 'Gün Batımı Koşusu',
      aciklama: 'Kardeşini kurtarmak için kaleye koş, düşmanları geç, altınları topla.',
      etiket: ['Koşu', 'Refleks', 'Tek Kişilik', 'Mobil Uyumlu', 'Yeni'],
      url: 'oyun.html',
      emoji: '🌅'
    }
  ]
};
