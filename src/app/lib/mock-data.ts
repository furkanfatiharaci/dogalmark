export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  imageUrl: string;
  isNew?: boolean;
  isFeatured?: boolean;
  isBestSeller?: boolean;
}

export interface Campaign {
  title: string;
  description: string;
  imageUrl: string;
  badge: string;
  buttonText: string;
  link: string;
  imageHint: string;
}

export const CATEGORIES = [
  { id: 'meyve-sebze', name: 'Meyve & Sebze', icon: 'Apple' },
  { id: 'bakliyat-tahil', name: 'Bakliyat & Tahıl', icon: 'Wheat' },
  { id: 'kahvaltilik', name: 'Kahvaltılık', icon: 'Milk' },
  { id: 'yag-sirke-sos', name: 'Yağ, Sirke & Sos', icon: 'Droplets' },
  { id: 'kuruyemis-kuru-meyve', name: 'Kuruyemiş & Kuru Meyve', icon: 'Grape' },
  { id: 'atistirmalik', name: 'Atıştırmalık', icon: 'Cookie' },
  { id: 'icecek', name: 'İçecek', icon: 'Coffee' },
  { id: 'bebek-cocuk', name: 'Bebek & Çocuk', icon: 'Baby' },
  { id: 'kisisel-bakim', name: 'Kişisel Bakım', icon: 'Sparkles' },
  { id: 'ekolojik-temizlik', name: 'Ekolojik Temizlik', icon: 'Leaf' },
];

export const CAMPAIGNS: Campaign[] = [
  {
    title: "Organik Kahvaltı Paketi",
    description: "Bal, tahin, zeytin ve reçel çeşitlerinde haftaya doğal başlangıç.",
    imageUrl: "https://images.unsplash.com/photo-1493770348161-369560ae357d?auto=format&fit=crop&w=1200&q=80",
    badge: "Haftanın Sepeti",
    buttonText: "Paketi İncele",
    link: "/category/kahvaltilik",
    imageHint: "organic breakfast"
  },
  {
    title: "Bakliyat & Tahıl Fırsatları",
    description: "Günlük mutfağın temel ürünlerinde katkısız, doyurucu seçenekler.",
    imageUrl: "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&w=1200&q=80",
    badge: "Stoklu Al",
    buttonText: "Kilerimi Doldur",
    link: "/category/bakliyat-tahil",
    imageHint: "organic grains"
  },
  {
    title: "Soğuk Sıkım Lezzetler",
    description: "Zeytinyağı, sirke ve doğal soslarla sofrana temiz içerik ekle.",
    imageUrl: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=1200&q=80",
    badge: "Yeni Hasat",
    buttonText: "Göz At",
    link: "/category/yag-sirke-sos",
    imageHint: "olive oil"
  },
  {
    title: "Ekolojik Ev Bakımı",
    description: "Bitkisel içerikli temizlik ve bakım ürünleriyle evde ferah dokunuş.",
    imageUrl: "https://images.unsplash.com/photo-1584949514490-73fc1a12b836?auto=format&fit=crop&w=1200&q=80",
    badge: "Doğa Dostu",
    buttonText: "Keşfet",
    link: "/category/ekolojik-temizlik",
    imageHint: "eco cleaning"
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Organik Kırmızı Mercimek 1 kg',
    category: 'bakliyat-tahil',
    description: 'Sertifikalı üretimden gelen, çorba ve ana yemekler için katkısız kırmızı mercimek.',
    price: 145,
    imageUrl: "https://images.unsplash.com/photo-1515543237350-b3eea1ec8082?auto=format&fit=crop&w=800&q=80",
    isBestSeller: true
  },
  {
    id: 'p2',
    name: 'Organik Nohut 1 kg',
    category: 'bakliyat-tahil',
    description: 'Geleneksel yemekler ve humus tarifleri için iri taneli organik nohut.',
    price: 165,
    imageUrl: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80",
    isFeatured: true
  },
  {
    id: 'p3',
    name: 'Siyez Bulguru 750 g',
    category: 'bakliyat-tahil',
    description: 'Taş değirmende işlenmiş, lif oranı yüksek yerli siyez bulguru.',
    price: 118,
    imageUrl: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80",
    isNew: true
  },
  {
    id: 'p4',
    name: 'Soğuk Sıkım Zeytinyağı 1 L',
    category: 'yag-sirke-sos',
    description: 'Erken hasat zeytinlerden düşük asitli, meyvemsi aromalı natürel sızma zeytinyağı.',
    price: 620,
    imageUrl: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=800&q=80",
    isBestSeller: true
  },
  {
    id: 'p5',
    name: 'Organik Elma Sirkesi 500 ml',
    category: 'yag-sirke-sos',
    description: 'Doğal fermantasyonla üretilmiş, filtre edilmemiş organik elma sirkesi.',
    price: 135,
    imageUrl: "https://images.unsplash.com/photo-1603052875302-d376b7c0638a?auto=format&fit=crop&w=800&q=80",
    isFeatured: true
  },
  {
    id: 'p6',
    name: 'Ham Bal 850 g',
    category: 'kahvaltilik',
    description: 'Isıl işlem görmemiş, yoğun aromalı doğal çiçek balı.',
    price: 390,
    imageUrl: "https://images.unsplash.com/photo-1587049352851-8d4e89133924?auto=format&fit=crop&w=800&q=80",
    isFeatured: true
  },
  {
    id: 'p7',
    name: 'Katkısız Tahin 600 g',
    category: 'kahvaltilik',
    description: 'Taş değirmende çekilmiş susamdan, ilave şeker ve koruyucu içermeyen tahin.',
    price: 245,
    imageUrl: "https://images.unsplash.com/photo-1606914469633-bd39206ea739?auto=format&fit=crop&w=800&q=80",
    isBestSeller: true
  },
  {
    id: 'p8',
    name: 'Organik Çilek Reçeli 330 g',
    category: 'kahvaltilik',
    description: 'Yüksek meyve oranlı, rafine şeker yerine doğal pancar şekeriyle hazırlanmış reçel.',
    price: 155,
    imageUrl: "https://images.unsplash.com/photo-1603532648955-039310d9ed75?auto=format&fit=crop&w=800&q=80",
    isNew: true
  },
  {
    id: 'p9',
    name: 'Mevsim Sebze Sepeti',
    category: 'meyve-sebze',
    description: 'Mevsimine uygun domates, salatalık, biber ve yeşilliklerden oluşan taze sepet.',
    price: 299,
    imageUrl: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80",
    isNew: true
  },
  {
    id: 'p10',
    name: 'Organik Elma 1 kg',
    category: 'meyve-sebze',
    description: 'İlaç kalıntısı analizlerinden geçmiş, çıtır dokulu mevsim elmaları.',
    price: 95,
    imageUrl: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=800&q=80",
    isFeatured: true
  },
  {
    id: 'p11',
    name: 'Çiğ Badem 500 g',
    category: 'kuruyemis-kuru-meyve',
    description: 'Kavrulmamış, tuzsuz ve doğal yağını koruyan yerli badem.',
    price: 280,
    imageUrl: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=800&q=80",
    isBestSeller: true
  },
  {
    id: 'p12',
    name: 'Gün Kurusu Kayısı 500 g',
    category: 'kuruyemis-kuru-meyve',
    description: 'Kükürt kullanılmadan güneşte kurutulmuş, yumuşak dokulu Malatya kayısısı.',
    price: 210,
    imageUrl: "https://images.unsplash.com/photo-1596591606975-97ee5cef3a1e?auto=format&fit=crop&w=800&q=80",
    isNew: true
  },
  {
    id: 'p13',
    name: 'Glutensiz Granola 300 g',
    category: 'atistirmalik',
    description: 'Yulaf, kuruyemiş ve kuru meyvelerle hazırlanmış rafine şekersiz granola.',
    price: 175,
    imageUrl: "https://images.unsplash.com/photo-1517093157656-b9eccef91cb1?auto=format&fit=crop&w=800&q=80",
    isFeatured: true
  },
  {
    id: 'p14',
    name: 'Organik Bitter Çikolata %70',
    category: 'atistirmalik',
    description: 'Yüksek kakao oranlı, palm yağı içermeyen yoğun aromalı bitter çikolata.',
    price: 98,
    imageUrl: "https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=800&q=80",
    isBestSeller: true
  },
  {
    id: 'p15',
    name: 'Kombucha Zencefil 250 ml',
    category: 'icecek',
    description: 'Canlı kültürlerle fermente edilmiş, ferah zencefil aromalı kombucha.',
    price: 75,
    imageUrl: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=800&q=80",
    isNew: true
  },
  {
    id: 'p16',
    name: 'Organik Filtre Kahve 250 g',
    category: 'icecek',
    description: 'Orta kavrum, dengeli asiditeye sahip aromatik organik kahve çekirdeği.',
    price: 245,
    imageUrl: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=800&q=80",
    isFeatured: true
  },
  {
    id: 'p17',
    name: 'Bebek Organik Elma Püresi',
    category: 'bebek-cocuk',
    description: 'İlave şeker içermeyen, tek içerikli organik elma püresi.',
    price: 68,
    imageUrl: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=800&q=80",
    isNew: true
  },
  {
    id: 'p18',
    name: 'Doğal Katı Şampuan',
    category: 'kisisel-bakim',
    description: 'Plastiksiz ambalajlı, bitkisel yağlarla hazırlanmış doğal saç bakım ürünü.',
    price: 160,
    imageUrl: "https://images.unsplash.com/photo-1607006483224-9b1f4f08bbd7?auto=format&fit=crop&w=800&q=80",
    isFeatured: true
  },
  {
    id: 'p19',
    name: 'Bitkisel Yüzey Temizleyici 1 L',
    category: 'ekolojik-temizlik',
    description: 'Biyolojik olarak çözünebilen içerikli, ferah kokulu ekolojik yüzey temizleyici.',
    price: 140,
    imageUrl: "https://images.unsplash.com/photo-1584949514490-73fc1a12b836?auto=format&fit=crop&w=800&q=80",
    isBestSeller: true
  },
  {
    id: 'p20',
    name: 'Doğal Çamaşır Deterjanı 1.5 L',
    category: 'ekolojik-temizlik',
    description: 'Fosfat ve klor içermeyen, hassas ciltlere uygun bitkisel formüllü deterjan.',
    price: 230,
    imageUrl: "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=800&q=80",
    isNew: true
  }
];
