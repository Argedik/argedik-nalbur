import {
  AiHighlight,
  ComplianceHighlight,
  ContactLink,
  FooterLink,
  GalleryShot,
  HeroColor,
  HeroStat,
  InventoryProduct,
  NavLink,
  ProductHighlight,
  QuoteCombo,
  QuoteFaq,
  ServiceOffering,
  SocialShowcase,
  TimelineStep,
} from "@/types/content";

export const navLinks: NavLink[] = [
  { label: "Ana sayfa", href: "/" },
  { label: "Hizmetler", href: "/#hizmetler" },
  { label: "Ürün Reyonu", href: "/urunler" },
  { label: "Teklif Al", href: "/teklif" },
  { label: "Galeri", href: "/#galeri" },
  { label: "AI Sunum", href: "/#ai-sunum" },
];

export const heroStats: HeroStat[] = [
  { label: "Tamamlanan proje", value: "120+" },
  { label: "Boyanan m²", value: "18.000" },
  { label: "Teslim süresi", value: "48 saat" },
];

export const colorPalette: HeroColor[] = [
  {
    name: "Kum beji",
    code: "#f2e4d6",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Adaçayı dokusu",
    code: "#8da394",
    image: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Gece mavisi",
    code: "#1f2f3a",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Terracotta",
    code: "#c97841",
    image: "https://images.unsplash.com/photo-1472220625704-91e1462799b2?auto=format&fit=crop&w=1200&q=80",
  },
];

export const HERO_BASE_IMAGE =
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80";

export const serviceCatalog: ServiceOffering[] = [
  {
    title: "Nalbur & E-Ticaret",
    description: "Hırdavat, el aletleri ve yapı kimyasallarını tek tıkla müşterinize ulaştırın.",
    features: ["Hızlı stok görünürlüğü", "Online sipariş akışı", "Mağazadan teslim"],
    badge: "market",
  },
  {
    title: "Boya Badana",
    description: "İster tek oda, ister komple bina... Renk danışmanlığı ve uygulama birlikte.",
    features: ["Nem ölçümü", "Renk eşleme", "Yüzey hazırlığı"],
    badge: "ustalık",
  },
  {
    title: "Dekorasyon Sunumu",
    description: "Yaptığınız işlerin videosunu ve fotoğrafını Instagram, YouTube linkleriyle sergileyin.",
    features: ["Link arşivi", "Video yer paylaşımı", "PDF fiyat listesi"],
    badge: "sunum",
  },
];

export const productHighlights: ProductHighlight[] = [
  {
    name: "Mineral Doku Koleksiyonu",
    description: "İnce dokulu, nefes alan iç cephe boyaları ve tamamlayıcı ipek mat vernikler.",
    priceRange: "₺650 - ₺2.400",
    tags: ["Nefes alan", "LEED uyumlu", "Pastel ton"],
  },
  {
    name: "Profesyonel Usta Seti",
    description: "Teleskopik merdiven, rulolar, spatulalar ve zımparalar tek kutuda.",
    priceRange: "₺3.800",
    tags: ["Hazır set", "Kolay taşıma", "Garanti"],
  },
  {
    name: "Akıllı Onarım Köşesi",
    description: "Çatlak tamir macunları, silikonlar ve hızlı kuruyan astarlarla bakım rutini.",
    priceRange: "₺180 - ₺980",
    tags: ["Hızlı teslim", "UV dayanımı", "Düşük koku"],
  },
];

export const craftsmanshipTimeline: TimelineStep[] = [
  {
    title: "Keşif & Ölçüm",
    detail: "Rutubet, ışık ve kullanım alışkanlıklarına göre renk seçimi yapıyoruz.",
    duration: "1 gün",
  },
  {
    title: "Hazırlık & Alışveriş",
    detail: "Nalbur stoklarımızdan eksikleri tamamlıyor, müşteriye özel sepet oluşturuyoruz.",
    duration: "2-3 gün",
  },
  {
    title: "Uygulama & Teslim",
    detail: "Yüzey tamiri, boya, dekor aksesuar ve dijital rapor ile kapanış.",
    duration: "48 saat",
  },
];

export const galleryImages: GalleryShot[] = [
  {
    src: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=900&q=80",
    title: "Salon boyası",
    category: "İç cephe",
  },
  {
    src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80",
    title: "Endüstriyel raf",
    category: "Nalbur",
  },
  {
    src: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=80",
    title: "Dış cephe",
    category: "Boya",
  },
  {
    src: "https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=900&q=80",
    title: "Renk danışmanlığı",
    category: "Dekorasyon",
  },
  {
    src: "https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=900&q=80",
    title: "Usta ekibi",
    category: "Atölye",
  },
  {
    src: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=900&q=80",
    title: "Merdiven boyası",
    category: "İç mimari",
  },
  {
    src: "https://images.unsplash.com/photo-1472220625704-91e1462799b2?auto=format&fit=crop&w=900&q=80",
    title: "El aletleri",
    category: "Nalbur",
  },
  {
    src: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=900&q=80",
    title: "Atölye masası",
    category: "Workshop",
  },
  {
    src: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=80",
    title: "Detay çözümleri",
    category: "Dekor",
  },
];

export const socialShowcases: SocialShowcase[] = [
  {
    platform: "Instagram",
    handle: "@argedik.nalbur",
    description: "Günlük iş hikayeleri, time-lapse videolar ve renk karşılaştırmaları.",
    url: "https://instagram.com",
    accent: "terra",
  },
  {
    platform: "YouTube",
    handle: "Argedik Ustalık Kanalı",
    description: "Boya teknikleri, nalbur turu ve önce-sonra serileri.",
    url: "https://youtube.com",
    accent: "deep",
  },
  {
    platform: "Pinterest",
    handle: "Dekor moodboard",
    description: "Müşteriye sunulacak tematik panoları buradan bağlayın.",
    url: "https://pinterest.com",
    accent: "sage",
  },
];

export const aiVisualHighlights: AiHighlight[] = [
  {
    title: "ChatGPT render stüdyosu",
    description: "Çalışma brifingini metin olarak gönderiyoruz, ChatGPT görsel konsept çıkartıyor.",
    detail: "45 sn içinde 4 varyasyon",
  },
  {
    title: "Saha fotoğrafı + AI makyajı",
    description: "Gerçek şantiye karelerini yapay zeka ile dekore edip teklif ekliyoruz.",
    detail: "ölçülendirilmiş PDF",
  },
  {
    title: "Paylaşılabilir link",
    description: "WhatsApp, Google Drive veya Instagram Reels açıklamasına tek bağlantı.",
    detail: "şifreli arşiv",
  },
];

export const contactLinks: ContactLink[] = [
  { label: "WhatsApp", value: "+90 531 385 72 96", href: "https://wa.me/905313857296" },
  { label: "Instagram", value: "@argedik.nalbur", href: "https://instagram.com" },
  { label: "YouTube", value: "Argedik Ustalık", href: "https://youtube.com" },
  { label: "E-posta", value: "iletisim@argedik.com", href: "mailto:iletisim@argedik.com" },
];

export const complianceHighlights: ComplianceHighlight[] = [
  {
    title: "KVKK & veri saklama",
    detail: "Müşteri talepleri 6698 sayılı kanuna göre 2 yıl şifreli depolanır.",
  },
  {
    title: "Mesafeli satış",
    detail: "Ticaret Bakanlığı şablonuna uygun sözleşme mail ile otomatik gönderilir.",
  },
  {
    title: "Google işletme yönergeleri",
    detail: "Konum doğrulaması tamamlandı, görseller ChatGPT etiketiyle işaretlenir.",
  },
];

export const footerLinks: FooterLink[] = [
  { label: "KVKK Politikası", href: "#" },
  { label: "Mesafeli Satış Sözleşmesi", href: "#" },
  { label: "Google Uyum Notu", href: "#" },
  { label: "Vergi Levhası", href: "#" },
];

export const quoteBasePrice = 1850;

export const quoteCombos: QuoteCombo[] = [
  {
    id: "serviceType",
    label: "Hizmet tipi",
    helper: "Boya/badana ve dekorasyon ihtiyacınızı seçin",
    options: [
      { label: "İç cephe boya", value: "ic-boya", priceImpact: 2200, description: "Silinebilir saten boya" },
      { label: "Dış cephe + izolasyon", value: "dis-izolasyon", priceImpact: 3200, description: "Isı-su yalıtımı dahil" },
      { label: "Dekoratif panel & çıta", value: "dekor-panel", priceImpact: 2800, description: "TV ünitesi, duvar çıtası" },
      { label: "Komple tadilat eşlik", value: "komple", priceImpact: 4200, description: "Boya + marangoz + elektrik" },
    ],
  },
  {
    id: "areaSize",
    label: "Alan büyüklüğü",
    helper: "Metrekareye göre işçilik süresi hesaplarız",
    options: [
      { label: "0-60 m²", value: "0-60", priceImpact: 650 },
      { label: "60-120 m²", value: "60-120", priceImpact: 1150 },
      { label: "120-200 m²", value: "120-200", priceImpact: 1850 },
      { label: "200+ m²", value: "200+", priceImpact: 2650 },
    ],
  },
  {
    id: "finishType",
    label: "Teslim tercihi",
    helper: "Tempo ve bitiş dokularından birini seçin",
    options: [
      { label: "Klasik teslim (3-4 gün)", value: "klasik", priceImpact: 0 },
      { label: "Hızlı boya (48 saat)", value: "hizli", priceImpact: 750 },
      { label: "Premium dekor + stilist", value: "premium", priceImpact: 1450 },
    ],
  },
];

export const quoteFaqs: QuoteFaq[] = [
  {
    question: "Hangi duvar hazırlıkları fiyata dahil?",
    answer: "Çatlak dolgusu, zımpara, astar ve yüzey temizliği standart pakette yer alır; ekstra tadilat gereksinimi ayrıca listelenir.",
  },
  {
    question: "Boyalar kokusuz mu?",
    answer: "İç mekânlarda düşük VOC’lu, kokusuz su bazlı ürünler kullanıyor, teslim öncesi havalandırma sağlıyoruz.",
  },
  {
    question: "Renk danışmanlığı veriyor musunuz?",
    answer: "Online palet paylaşımı, ChatGPT görsel destek ve numune kartelası ücretsizdir.",
  },
  {
    question: "Ödeme planı nasıl?",
    answer: "Keşif onayı sonrası %30 kapora, iş bitiminde kalan bakiyeyi tahsil ediyoruz.",
  },
];

export const inventoryProducts: InventoryProduct[] = [
  {
    id: "ic-saten",
    name: "ProLine Saten İç Cephe",
    category: "Boya",
    description: "Yüksek silinebilirlik, mat ipek dokusu, düşük VOC",
    price: "₺1.250",
    stock: "Stokta",
    tags: ["Silinebilir", "Kokusuz"],
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80",
    badge: "Favori",
  },
  {
    id: "dis-silikon",
    name: "ShieldMax Dış Cephe",
    category: "Boya",
    description: "UV dayanımlı silikonlu dış cephe boyası",
    price: "₺1.780",
    stock: "Yeni stok",
    tags: ["UV", "Yağmur kalkanı"],
    image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "tavan-astar",
    name: "SuBaz Tavan Astarı",
    category: "Astar",
    description: "Damlama yapmayan, tavan çatlaklarını stabilize eder",
    price: "₺420",
    stock: "Stokta",
    tags: ["Mat", "Hızlı kurur"],
    image: "https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "rulo-set",
    name: "VelvetPro Rulo Seti",
    category: "Aksesuar",
    description: "Mikrofiber rulo, kestirme fırça ve boya ızgarası",
    price: "₺560",
    stock: "Sınırlı",
    tags: ["Set", "Yıkanabilir"],
    image: "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "maskeleme",
    name: "Ceritape Maskeleme Bandı",
    category: "Tüketim",
    description: "UV’ye dayanıklı, iz bırakmayan maskeleme bandı",
    price: "₺95",
    stock: "Stokta",
    tags: ["UV", "İz bırakmaz"],
    image: "https://images.unsplash.com/photo-1472220625704-91e1462799b2?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "zımpara",
    name: "Dual Grid Zımpara Süngeri",
    category: "Aksesuar",
    description: "Köşe ve yüzeylere uygun çift taraflı sünger",
    price: "₺70",
    stock: "Stokta",
    tags: ["Köşe dostu", "Yeniden kullanılabilir"],
    image: "https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "macun",
    name: "FlexFill Ultra Macun",
    category: "Dolgu",
    description: "Çatlak kapatan, elastik beyaz iç cephe macunu",
    price: "₺210",
    stock: "Stokta",
    tags: ["Elastik", "Hızlı kurur"],
    image: "https://images.unsplash.com/photo-1499955085172-a104c9463ece?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "spatula",
    name: "SteelTouch Spatula Trio",
    category: "El Aleti",
    description: "Paslanmaz üçlü spatula seti, ahşap sap",
    price: "₺460",
    stock: "Stokta",
    tags: ["Paslanmaz", "Ergonomik"],
    image: "https://images.unsplash.com/photo-1475778057357-d35f37fa89dd?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "merdiven",
    name: "AluStep Teleskopik Merdiven",
    category: "Ekipman",
    description: "4.6 m’ye kadar açılan hafif alüminyum merdiven",
    price: "₺4.350",
    stock: "Sınırlı",
    tags: ["Teleskopik", "Taşınabilir"],
    image: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "hava-tabancasi",
    name: "AirMist Boya Tabancası",
    category: "Ekipman",
    description: "HVLP sistem, eşit püskürtme ve minimum sıçrama",
    price: "₺8.900",
    stock: "Ön sipariş",
    tags: ["HVLP", "Profesyonel"],
    image: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "renk-kartela",
    name: "360° Renk Kartelası",
    category: "Sunum",
    description: "Mat, saten ve parlak tonları içeren katlanır kartela",
    price: "₺320",
    stock: "Stokta",
    tags: ["Sunum", "Renk eşleme"],
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "laser-metre",
    name: "LineCheck Lazer Metre",
    category: "Ölçüm",
    description: "50 m menzil, bluetooth ile teklif formlarına aktarım",
    price: "₺2.150",
    stock: "Stokta",
    tags: ["Bluetooth", "Şarjlı"],
    image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "kompresor",
    name: "SilentAir Kompresör",
    category: "Ekipman",
    description: "Sessiz çalışma, boya tabancalarıyla uyumlu",
    price: "₺9.750",
    stock: "Ön sipariş",
    tags: ["Sessiz", "Taşınabilir"],
    image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "bambu-maskeleme",
    name: "Bambu Zemin Örtüsü",
    category: "Koruma",
    description: "Kaymaz, tekrar kullanılabilir zemin örtüsü",
    price: "₺380",
    stock: "Stokta",
    tags: ["Kaymaz", "Yıkanabilir"],
    image: "https://images.unsplash.com/photo-1503389152951-9f343605f61e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "ustaprime",
    name: "UstaPrime Astar",
    category: "Astar",
    description: "Düşük emişli yüzeyler için çapraz bağlanmış astar",
    price: "₺540",
    stock: "Yeni stok",
    tags: ["Nem bariyeri", "Hızlı kurur"],
    image: "https://images.unsplash.com/photo-1451976426598-a7593bd6d0b2?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "mikro-sepet",
    name: "Mikro Elyaf Mini Rulo",
    category: "Aksesuar",
    description: "Çıtalar ve nişler için mini rulo seti",
    price: "₺210",
    stock: "Stokta",
    tags: ["Detay", "İz bırakmaz"],
    image: "https://images.unsplash.com/photo-1489417139533-915815598d31?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "hediye-kit",
    name: "Müşteri Teslim Kiti",
    category: "Sunum",
    description: "Koku giderici, mikrofiber bez ve renk kartı",
    price: "₺295",
    stock: "Stokta",
    tags: ["Teslim hediyesi", "Markalı"],
    image: "https://images.unsplash.com/photo-1515165562835-c4c6b22b7818?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "akrilik-silikon",
    name: "SeamLock Akrilik Silikon",
    category: "Dolgu",
    description: "Pencere ve süpürgelikler için boyanabilir silikon",
    price: "₺160",
    stock: "Stokta",
    tags: ["Boyanabilir", "Esnek"],
    image: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "parke-koruyucu",
    name: "FloorGuard Şerit",
    category: "Koruma",
    description: "Parkeleri koruyan köpük + kraft şerit",
    price: "₺310",
    stock: "Sınırlı",
    tags: ["Parke dostu", "İz bırakmaz"],
    image: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "duvar-panel",
    name: "NeoMold Panel",
    category: "Dekor",
    description: "Boyanabilir polimer duvar paneli, çıta planı",
    price: "₺1.180",
    stock: "Stokta",
    tags: ["Boyanabilir", "Hafif"],
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "sprey-vern",
    name: "SilkTouch Vernik",
    category: "Koruma",
    description: "Ahşap detaylarda ipeksi mat koruyucu",
    price: "₺540",
    stock: "Stokta",
    tags: ["İç/dış", "UV"],
    image: "https://images.unsplash.com/photo-1475778057357-d35f37fa89dd?auto=format&fit=crop&w=800&q=80",
  },
];

export const MAX_GALLERY_ITEMS = 50;
