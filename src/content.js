/**
 * Merkezi İçerik ve Yönlendirme Dosyası (Content)
 * ---------------------------------------------------------------------------
 * Marka adı, sahne sırası, menü etiketleri, tüm metinler, demoUrl,
 * ekip bilgileri, ekran görüntüsü yolları ve program kredisi ayarlarının
 * tamamını bu dosyadan yönetebilirsiniz.
 */

export const CONTENT = {
  // 1. Marka Adı (tüm sahneler buradan okur)
  brandName: 'Opsia',

  // 2. Program kredisi (false ise Hakkımızda Paragraf 4 ve ilgili rozetler gizlenir)
  showProgramCredit: true,
  programCreditText: 'She by Driventure 2026 programında geliştirildi',

  // 3. Sahne sırası (tek satırdan değiştirilebilir)
  scenes: ['intro', 'about', 'product', 'team'],

  // 4. Sahne adresleri, menü etiketleri ve sayfa başlıkları
  sceneMeta: {
    intro: {
      id: 'intro',
      route: '',
      hash: '#/',
      navLabel: 'Opsia',
      dotLabel: 'Giriş',
      pageTitle: 'Opsia',
    },
    about: {
      id: 'about',
      route: 'hakkimizda',
      hash: '#/hakkimizda',
      navLabel: 'Hakkımızda',
      dotLabel: 'Hakkımızda',
      pageTitle: 'Hakkımızda | Opsia',
    },
    product: {
      id: 'product',
      route: 'urunumuz',
      hash: '#/urunumuz',
      navLabel: 'Ürünümüz',
      dotLabel: 'Ürünümüz',
      pageTitle: 'Ürünümüz | Opsia',
    },
    team: {
      id: 'team',
      route: 'biz-kimiz',
      hash: '#/biz-kimiz',
      navLabel: 'Biz Kimiz',
      dotLabel: 'Biz Kimiz',
      pageTitle: 'Biz Kimiz | Opsia',
    },
  },

  // 5. Scene01Intro metinleri
  intro: {
    slogan: 'Ustanın bildiğini oyun gibi öğretiyoruz.',
    primaryCta: {
      label: 'Ürünümüzü Keşfet',
      target: 'product',
    },
    secondaryLinks: [
      { label: 'Hakkımızda', target: 'about' },
      { label: 'Biz Kimiz', target: 'team' },
    ],
  },

  // 6. Scene02About (Hakkımızda — yalnızca hikâye, ekip YOK)
  about: {
    eyebrow: 'Hakkımızda',
    title: 'Sahaya hazır başlasınlar.',
    paragraphs: [
      'Her fabrikada aynı sahne yaşanır. Yeni başlayan bir operatör, hücre durduğunda ne yapacağını bilemez ve ustaya koşar. Usta işini bırakıp adımları yeniden anlatır. Bu sırada hat bekler, acele artar ve kestirme yollar denenir.',
      'Bu yalnızca bir zaman kaybı değil, aynı zamanda bir iş sağlığı ve güvenliği riski. Nadir görülen bir arıza, yeni operatörün hiç karşılaşmadığı bir durumdur. Adım atlanabilir, kilit unutulabilir. Çünkü önemli bilgi çoğu zaman dokümanda değil, ustanın aklında.',
      'Opsia, yeni işe giren mavi yaka operatörleri sahaya çıkmadan önce hazırlayan oyunlaştırılmış bir eğitimdir. Ustanın bildiğini kısa senaryolara çeviriyoruz. Operatör kararını ekranda verir, yanlışını ekranda yapar, doğrusunu sahada uygular. Hedefimiz, ustaların üzerindeki yükü azaltmak, yeni operatörlerin sahaya daha rahat uyum sağlamasına yardımcı olmak ve güvenli çalışma alışkanlığını baştan kazandırmaktır.',
    ],
    // Yalnızca showProgramCredit: true iken gösterilir
    programParagraph:
      "Bu fikri, Turkishe programı kapsamında Ford Otosan ortaklığıyla yürütülen She by Driventure'da, beş kişilik ekibimizle prototipe dönüştürdük.",
    forWhoTitle: 'Kim için?',
    forWhoCards: [
      {
        icon: 'operator',
        title: 'Yeni operatör için',
        text: 'Sahaya çıkmadan, güvenli bir ortamda deneyerek öğrenir.',
      },
      {
        icon: 'master',
        title: 'Usta için',
        text: 'Aynı adımları defalarca anlatmak yerine bilgisini bir kez aktarır.',
      },
      {
        icon: 'safety',
        title: 'İş sağlığı ve güvenliği için',
        text: 'Güvenli müdahale alışkanlığı, kritik adımlar atlanmadan öğretilir.',
      },
    ],
  },

  // 7. Scene03Product (Ürünümüz)
  product: {
    eyebrow: 'Ürünümüz',
    subtitle: 'Ustanın bildiğini oyun gibi öğreten dijital eğitim.',
    description:
      "Opsia, robotik punta kaynak hücrelerindeki yeni operatörler için tasarlanmış kısa bir eğitim oyunudur. Hücre durduğunda ne yapılacağını, güvenli bir ortamda önceden öğretir. Tablet veya telefondan, QR kodla açılır. Robota, PLC'ye veya hat verisine bağlanmaz.",
    risksTitle: 'Üç riski ekrana taşıyoruz',
    risks: [
      {
        title: 'Adım atlanmaz',
        text: 'Adımlar sırayla gelir. Kişisel kilit adımı geçilmeden devam edilmez.',
      },
      {
        title: 'Hata ekranda yapılır',
        text: 'Yanlış seçim seviyeyi bitirir, ustanın kısa anlatımı nedenini gösterir. Yanlış öğrenmek sahada değil ekranda olur.',
      },
      {
        title: 'Kurum görür',
        text: "Hangi adımda takılındığı ve 'dur ve sor' kararları hücre ve vardiya özetine yansır.",
      },
    ],
    howItWorksTitle: 'Nasıl çalışır?',
    steps: [
      {
        number: '1',
        icon: 'eye',
        title: 'Durumu gör',
        text: 'Sahada karşılaşabileceğin kısa bir senaryo.',
      },
      {
        number: '2',
        icon: 'tap',
        title: 'Karar ver',
        text: 'Ekrandaki seçeneklerden birini seç. Zamanlayıcı yok.',
      },
      {
        number: '3',
        icon: 'check',
        title: 'Sonucu öğren',
        text: 'Doğru adımı gör, gerekirse tekrar et.',
      },
    ],
    gamesTitle: 'İki kısa oyun',
    games: [
      {
        title: 'Haftalık kontrol',
        meta: 'haftada bir, yaklaşık 3 dakika',
        text: "İstasyonu kontrol et, KKD'yi tak, elektrot başlığına bak, ilk kaynağı gözle kontrol et.",
      },
      {
        title: 'Hücre durdu',
        meta: 'nadir an, zamanlayıcı yok',
        text: 'Alarmı oku, lideri çağır, enerjiyi izole et, kilidini tak. Hız değil, doğru karar ödüllendirilir.',
      },
    ],
    // Oyun yayına çıkınca yalnızca bu satırı güncelleyin.
    // Beklenen biçim: "https://demo.markaniz.com/?vitrin=1"
    demoUrl: '',
    demoSection: {
      title: 'Ürünü deneyimleyin',
      description:
        'Demo ayrı bir web adresinde, yeni sekmede açılır. Böylece tanıtım sitesi ile ürün birbirinden bağımsız kalır.',
      buttonActiveLabel: 'Demoyu Aç',
      buttonSoonLabel: 'Yakında',
      note: 'Demo ayrı bir web sitesinde açılır.',
      qrCaption: 'Telefonunla okut',
      qrSoonText: 'Demo yakında yayında',
    },
    // Ekran görüntüsü yollarını buraya dizi olarak ekleyin (örn. ['/screens/01.png']).
    // Boşsa hata vermez; yer tutucu prototip ekranları döngüde gösterilir.
    screenshots: [],
    prototypeDisclaimer:
      'Gösterilen ekranlar prototiptendir; senaryo adımları örnektir ve kullanılacağı kurumun onaylı prosedürleriyle doğrulanır.',
  },

  // 8. Scene04Team (Biz Kimiz — 5 kişi, rol uydurulmaz)
  team: {
    eyebrow: 'Biz Kimiz',
    title: "Opsia'nın arkasındaki beş kişi",
    subtitle: "Bir figüre tıkla, LinkedIn'de tanış.",
    members: [
      {
        name: 'Esra Baş',
        role: '',
        linkedinUrl: '#',
        hairColor: '#2c1e16',
        hairStyle: 'bob',
        glasses: false,
        accessory: 'hardhat',
        outfit: 'blueCollar',
      },
      {
        name: 'Sıla Kavaklı',
        role: '',
        linkedinUrl: '#',
        hairColor: '#4b3022',
        hairStyle: 'ponytail',
        glasses: true,
        accessory: 'tablet',
        outfit: 'grayCollar',
      },
      {
        name: 'Duygu Bulut',
        role: '',
        linkedinUrl: '#',
        hairColor: '#1d1917',
        hairStyle: 'long',
        glasses: false,
        accessory: 'wrench',
        outfit: 'yellowHat',
      },
      {
        name: 'Melike Arslan',
        role: '',
        linkedinUrl: '#',
        hairColor: '#5c3824',
        hairStyle: 'shoulder',
        glasses: true,
        accessory: 'clipboard',
        outfit: 'blueCollar',
      },
      {
        name: 'Merve Kayrat',
        role: '',
        linkedinUrl: '#',
        hairColor: '#36261d',
        hairStyle: 'bun',
        glasses: false,
        accessory: 'badge',
        outfit: 'grayCollar',
      },
    ],
  },
};
