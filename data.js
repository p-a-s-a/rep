/**
 * ============================================================================
 * NEOPASS — İçerik Yönetim Dosyası (data.js)
 * ============================================================================
 * Yeni bir sanat eseri veya blog yazısı eklemek için yalnızca bu dosyadaki
 * listelere yeni bir nesne eklemeniz yeterlidir; HTML/CSS'e dokunmanız gerekmez.
 */

window.NEOPASS_DATA = {
  site: {
    name: "NEOPASS",
    tagline:
      "NEOPASS; ışık, gölge ve malzemenin sessiz diyaloğuna odaklanan kişisel bir sanat galerisi ve düşünce arşivi.",
    email: "iletisim@neopass.art",
    location: "İstanbul · Atölye & Dijital Arşiv",
    year: 2026
  },

  /* ==========================================================================
     SANAT GALERİSİ ESERLERİ
     ratio: "portrait" (3:4), "landscape" (4:3) veya "square" (1:1)
     ========================================================================== */
  artworks: [
    {
      id: "np-01",
      code: "NP—01",
      title: "Gece Ufku I",
      category: "Resim",
      year: "2026",
      medium: "Keten üzerine yağlı boya ve spatula",
      dimensions: "110 × 145 cm",
      ratio: "portrait",
      layout: "narrow",
      featured: true,
      image: "assets/nocturne-study.jpg",
      story:
        "Alacakaranlığın tamamen söndüğü anda ufuk çizgisinde asılı kalan son sıcak ışık izi. Yoğun katmanlı koyu indigo ve kömür siyahı yüzeyin arasından tek bir aşı boyası yarık geçer."
    },
    {
      id: "np-02",
      code: "NP—02",
      title: "Sessiz Monolit",
      category: "Fotoğraf",
      year: "2026",
      medium: "Gümüş jelatin baskı · 120 mm orta format",
      dimensions: "80 × 60 cm",
      ratio: "landscape",
      layout: "wide",
      image: "assets/silent-monolith.jpg",
      story:
        "Brütalist beton bir avluda öğleden sonra ışığının yalnızca yirmi dakika boyunca çizdiği kusursuz diyagonal. Mimari ağırlık ile geçici ışığın karşıtlığı üzerine bir çalışma."
    },
    {
      id: "np-03",
      code: "NP—03",
      title: "Kehribar Aşınması",
      category: "Resim",
      year: "2025",
      medium: "Tuval üzerine mineral harç, kömür ve bronz pigment",
      dimensions: "95 × 95 cm",
      ratio: "square",
      layout: "wide",
      image: "assets/amber-erosion.jpg",
      story:
        "Volkanik bazalt dokularını andıran mat koyu kabukların çatlaklarından sızan sıcak toprak ve eskitilmiş bronz damarları. Zamanın yüzeyde bıraktığı doğal hafızayı araştırır."
    },
    {
      id: "np-04",
      code: "NP—04",
      title: "Obsidyen Kırılma",
      category: "Enstalasyon",
      year: "2026",
      medium: "Füme cam prizma, yönlendirilmiş sıcak ışık ve sis",
      dimensions: "240 × 45 × 45 cm",
      ratio: "portrait",
      layout: "narrow",
      image: "assets/glass-refraction.jpg",
      story:
        "Karanlık bir sergi odasının merkezinde duran füme cam monolit, yukarıdan düşen tek bir şampanya tonlu ışık demetini mekâna sessizce kırarak dağıtır."
    },
    {
      id: "np-05",
      code: "NP—05",
      title: "Kuru Haşhaş ve Gölge",
      category: "Fotoğraf",
      year: "2025",
      medium: "Arşivsel pigment baskı · Pamuklu fine-art kâğıt",
      dimensions: "70 × 52 cm",
      ratio: "landscape",
      layout: "wide",
      image: "assets/botanical-shadow.jpg",
      story:
        "Klasik chiaroscuro natürmort geleneğine çağdaş ve yalın bir bakış. Tek bir yan ışık altında kurutulmuş haşhaş başları, zeytin dalları ve mat siyah taş çömlek."
    },
    {
      id: "np-06",
      code: "NP—06",
      title: "Yankı Formu",
      category: "Heykel",
      year: "2025",
      medium: "El oyması yakılmış sedir ağacı (Shou Sugi Ban) ve bazalt kaide",
      dimensions: "42 × 36 × 34 cm",
      ratio: "square",
      layout: "narrow",
      image: "assets/echo-vessel.jpg",
      story:
        "Ateşle karbonize edilen sedir ağacının damarları, akışkan kıvrımlarla oyularak ışığı yutan ve yalnızca sırt çizgilerinde geri veren organik bir kütleye dönüştürüldü."
    }
  ],

  /* ==========================================================================
     BLOG / YAZILAR
     ========================================================================== */
  posts: [
    {
      id: "karanlik-mekanda-isigi-duymak",
      title: "Karanlık Mekânda Işığı Duymak: Müze Estetiği Üzerine",
      tag: "Işık & Gölge",
      date: "18 Aralık 2026",
      readTime: "4 dk okuma",
      featured: true,
      cover: "assets/glass-refraction.jpg",
      excerpt:
        "Beyaz küp galerilerin parlak duvarları her şeyi aynı anda görünür kılar; oysa karanlık bir zemin izleyicinin gözünü yavaşlatır ve esere kendi nefes alanını verir.",
      quote:
        "Gölge, ışığın yokluğu değil; bakışın dinlenip derinleştiği sessiz bir çerçevedir.",
      content: [
        "Çağdaş sergi alanlarının büyük kısmı uzun yıllardır 'beyaz küp' geleneğiyle tasarlandı. Nötr olduğu düşünülen bembeyaz duvarlar ve homojen tavan aydınlatması, eseri çevresinden soyutlamayı amaçlıyordu. Ancak günümüzün aşırı parlak ekran çağında, gözümüz zaten her an yüksek ışığa maruz kalıyor.",
        "Koyu antrasit ya da mat siyah bir sergi duvarına yaklaştığınızda ilk fark ettiğiniz şey yavaşlamadır. Göz bebeği genişler, çevresel gürültü geri çekilir ve yalnızca eser üzerinde toplanan yumuşak ışık öne çıkar. Renkler bağırmak zorunda kalmaz; en küçük bir aşı boyası fırça izi ya da ham keten dokusu bile kendini duyurur.",
        "NEOPASS'ı tasarlarken de tam olarak bu hissi dijital alana taşımak istedim. Hızlı kaydırılıp tüketilen bir akış yerine, ziyaretçinin tek bir eserin önünde duraklayabileceği, detayları büyütebileceği ve okurken gözünün yorulmayacağı dingin bir müze odası."
      ]
    },
    {
      id: "ham-keten-ve-mineral-doku",
      title: "Ham Keten, Kömür ve Mineral Harç: Yüzeyle Çalışmak",
      tag: "Malzeme",
      date: "04 Aralık 2026",
      readTime: "3 dk okuma",
      cover: "assets/amber-erosion.jpg",
      excerpt:
        "Pürüzsüz bir tuval yerine çatlayan, ışığı kıran ve dokunulduğunda ağırlığını hissettiren mineral yüzeyler hazırlamanın atölyedeki küçük ritüelleri.",
      quote:
        "Malzeme bazen sanatçının planını bozar; en dürüst kompozisyonlar tam o kırılmada doğar.",
      content: [
        "Bir yüzeyle çalışırken en sevdiğim an, kontrolün kısmen malzemeye geçtiği eşiktir. Mermer tozu, doğal kömür pigmenti ve keten yağı birleştiğinde kuruma süreci her mevsimde farklı tepki verir.",
        "Kehribar Aşınması serisinde katmanları bilerek kalın bırakıp yavaş kurumaya bıraktım. Oluşan ince çatlak hatları fırçayla taklit edilemeyecek kadar doğal bir geometri üretti. Ardından o yarıklara sürülen sıcak toprak ve bronz pigmenti, karanlık kütlenin içinden gelen bir ışık hissi yarattı.",
        "Dijital çağda fiziksel dokunun hâlâ bu kadar güçlü olmasının sebebi belki de kusursuz olmamasıdır. Her çatlak ve spatula izi, o günkü atölye sıcaklığının ve ışığının sessiz bir kaydı olarak kalır."
      ]
    },
    {
      id: "brutalist-beton-ve-yirmi-dakika",
      title: "Brütalist Betonda Yirmi Dakikalık Işık",
      tag: "Atölye Notları",
      date: "19 Kasım 2026",
      readTime: "3 dk okuma",
      cover: "assets/silent-monolith.jpg",
      excerpt:
        "Mimari fotoğrafçılıkta en iyi ekipman çoğu zaman objektif değil, ışığın bir köşeye ne zaman düşeceğini bekleyebilme sabrıdır.",
      quote:
        "Beton yüzyıllarca kıpırdamadan durur; ama üzerine düşen tek bir ışık çizgisi onu her dakika başka bir yapıya çevirir.",
      content: [
        "Sessiz Monolit'i çekmeden önce aynı avluya üç farklı gün, farklı saatlerde geri döndüm. Sabah ışığı duvarları düzleştiriyor, öğle güneşi ise tüm hacmi sertçe kesiyordu.",
        "Saat dört buçuğa yaklaşırken üst açıklıktan sızan tek bir hüzme, merdiven boşluğunun köşesiyle kusursuz bir açı yakaladı. O çizginin beton üzerindeki dengesi yalnızca yirmi dakika sürdü. Orta format filmde yalnızca üç kare çektim; çünkü bazen doğru anı çoğaltmaya çalışmak, o anın dinginliğini bozar."
      ]
    },
    {
      id: "dijital-arsiv-nasil-kurulur",
      title: "Bir Sanatçının Kendi Dijital Arşivini Kurma Rehberi",
      tag: "Sergi & Kürasyon",
      date: "02 Kasım 2026",
      readTime: "5 dk okuma",
      cover: "assets/botanical-shadow.jpg",
      excerpt:
        "Sosyal medya algoritmalarına bağlı kalmadan, kendi alan adınızda hızlı, kalıcı ve zamansız bir eser arşivi oluşturmanın temel ilkeleri.",
      quote:
        "Sosyal medya bir vitrin olabilir; ama kalıcı arşiviniz mutlaka kendi anahtarını taşıdığınız bir odada durmalıdır.",
      content: [
        "Sosyal platformlar işlerimizi yeni insanlara ulaştırmakta faydalı olsa da, yıllar içinde üretilen bir külliyatı kronolojik ve bağlamlı biçimde sunmak için tasarlanmamıştır. Görseller sıkıştırılır, eski işler akışın dibinde kaybolur.",
        "Kendi alan adınız altında duran sade bir statik site ise hem hızı hem de bağımsızlığıyla bambaşka bir alan açar. Her eserin teknik künyesi, üretim yılı ve arkasındaki notlar tek bir düzenli arşivde yaşar.",
        "İyi bir dijital portföyün kuralı basittir: Tasarım eserin önüne geçmemeli, okuma deneyimi sakin olmalı ve yeni bir eser eklemek saatler değil dakikalar sürmelidir."
      ]
    }
  ],

  /* ==========================================================================
     HAKKIMDA & SERGİ KRONOLOJİSİ
     ========================================================================== */
  about: {
    statement:
      "Çalışmalarımda karanlık yüzeylerin dinginliği ile tekil ışık kaynaklarının yarattığı dramatik kırılmaları araştırıyorum.",
    paragraphs: [
      "NEOPASS, resim, analog fotoğraf, heykel ve mekânsal ışık denemelerinin bir araya geldiği disiplinlerarası bir üretim alanıdır. Amacım, izleyiciye yüksek sesli görseller sunmak yerine yavaşlamaya davet eden, doku ve boşluğun ağırlığını hissettiren eserler üretmek.",
      "Bu sitede hem güncel sergi ve koleksiyon arşivimi hem de atölye süreçlerime, okuduğum metinlere ve malzeme denemelerime dair yazılarımı düzenli olarak paylaşıyorum."
    ],
    timeline: [
      { year: "2026", event: "NEOPASS Dijital Arşiv & Yayın Lansmanı", place: "İstanbul" },
      { year: "2025", event: "“Gölge ve Hacim” Karma Sergi", place: "Karaköy, İstanbul" },
      { year: "2024", event: "Karanlık Oda & Orta Format Seri Çalışmaları", place: "Atölye" },
      { year: "2023", event: "Malzeme, Pigment ve Yüzey Araştırmaları", place: "Bağımsız Proje" }
    ]
  },

  /* ==========================================================================
     SOSYAL MEDYA BAĞLANTILARI
     ========================================================================== */
  socials: [
    { name: "Instagram", handle: "@neopass", url: "https://instagram.com" },
    { name: "Behance", handle: "neopass", url: "https://behance.net" },
    { name: "X / Twitter", handle: "@neopass", url: "https://x.com" },
    { name: "GitHub", handle: "neopass", url: "https://github.com" }
  ]
};
