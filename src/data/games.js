// All game content lives here.
//
// MEDIA
//   Put real files in /public/games/<game-id>/:
//     cover.jpg          — 16:9 cover used by the hero, cards and modal banner
//     screenshot-1.jpg   — real in-game screenshot (never mock-ups or concept art)
//   Then fill coverImage / screenshots below. If a file is missing the site
//   shows an honest "cover art pending" placeholder instead of fake artwork.
//
// LINKS
//   storeUrl      -> public store page (itch.io). Leave '' to hide the button.
//   links.direct  -> direct download URL. Leave '' to hide the button.
//
// Each game has shared, language-neutral fields plus an `en` and a `tr` block.
export const games = [
  {
    id: 'the-last-lesson',
    title: 'The Last Lesson',
    releaseLabel: '2026',
    engine: 'Unreal Engine 5',
    platforms: ['PC'],
    status: 'released', // released | inDevelopment | earlyAccess
    availability: 'free', // free | comingSoon
    coverImage: '/games/the-last-lesson/cover.jpg',
    coverAlt: {
      en: 'Cover art for The Last Lesson',
      tr: 'The Last Lesson kapak görseli',
    },
    // TODO: add real in-game screenshots to /public/games/the-last-lesson/.
    // Do not use mock-ups, concept art or AI images labelled as gameplay.
screenshots: [
  {
    src: '/games/the-last-lesson/screenshot-1.jpg',
    alt: { en: 'The Last Lesson screenshot 1', tr: 'The Last Lesson ekran görüntüsü 1' },
    caption: { en: '', tr: '' },
  },
  {
    src: '/games/the-last-lesson/screenshot-2.jpg',
    alt: { en: 'The Last Lesson screenshot 2', tr: 'The Last Lesson ekran görüntüsü 2' },
    caption: { en: '', tr: '' },
  },
  {
    src: '/games/the-last-lesson/screenshot-3.jpg',
    alt: { en: 'The Last Lesson screenshot 3', tr: 'The Last Lesson ekran görüntüsü 3' },
    caption: { en: '', tr: '' },
  },
  {
    src: '/games/the-last-lesson/screenshot-4.jpg',
    alt: { en: 'The Last Lesson screenshot 4', tr: 'The Last Lesson ekran görüntüsü 4' },
    caption: { en: '', tr: '' },
  },
],

    storeUrl: 'https://burxk-studio.itch.io/thelastlesson',
    links: {
      direct: '', // <- paste your DIRECT download link here
    },
    en: {
      genre: 'Horror',
      tagline: 'Some lessons stay with you forever.',
      description:
        'The Last Lesson is Burxk Studio’s debut release — a short single-player horror game built in Unreal Engine 5. It is not a big game, and almost any modern PC can run it. Play at your own pace and follow the story through to the end.',
      tags: ['Singleplayer', 'Horror', 'Atmospheric'],
      // TODO: replace these placeholders with verified facts from the final build.
      features: [
        'Single-player horror experience built in Unreal Engine 5',
        'TODO: Estimated playtime — confirm with the final build',
        'TODO: Camera perspective — first-person or third-person',
        'TODO: Controller support — confirm which input devices are tested',
      ],
      // TODO: verify these values on real hardware before publishing them
      // as final requirements. They describe the current build, not a benchmark.
      requirements: {
        minimum: {
          os: 'Windows 10 (64-bit) — Unreal Engine 5 has no 32-bit support',
          cpu: '4-core Intel Core i5 or AMD Ryzen 3 class',
          memory: '8 GB RAM (a background browser may cause stutter)',
          gpu: 'DirectX 12 + Shader Model 6 (SM6), 4 GB VRAM (GTX 1650 / RX 570 class)',
          storage: '4–5 GB free space (1.5 GB download plus room for extraction)',
          lumen: 'DirectX 12 + SM6 required if Lumen, Nanite or Virtual Shadow Maps are enabled',
          raytracing:
            'Hardware-accelerated Lumen needs NVIDIA RTX 2000, AMD RX 6000 or Intel Arc A-series or newer',
          software:
            'Up-to-date GPU drivers; Visual C++ Redistributable and DirectX components if not bundled',
          controls: 'Keyboard and mouse',
        },
      },
    },
    tr: {
      genre: 'Korku',
      tagline: 'Bazı dersler peşini asla bırakmaz.',
      description:
        'The Last Lesson, Burxk Studio’nun ilk oyunu — Unreal Engine 5 ile geliştirilen kısa ve tek oyunculu bir korku oyunu. Büyük bir oyun değil; neredeyse her modern PC çalıştırabilir. Kendi temponuzda oynayın ve hikâyeyi sonuna kadar takip edin.',
      tags: ['Tek Oyunculu', 'Korku', 'Atmosferik'],
      // TODO: bu yer tutucuları final sürümden doğrulanmış bilgilerle değiştir.
      features: [
        'Unreal Engine 5 ile geliştirilen tek oyunculu korku deneyimi',
        'TODO: Tahmini oynanış süresi — final sürümle doğrula',
        'TODO: Kamera açısı — birinci şahıs veya üçüncü şahıs',
        'TODO: Kontrolcü desteği — test edilen giriş aygıtlarını doğrula',
      ],
      // TODO: bu değerleri yayınlamadan önce gerçek donanımda doğrula.
      // Mevcut sürümü anlatır; ölçümlenmiş bir test sonucu değildir.
      requirements: {
        minimum: {
          os: 'Windows 10 (64-bit) — Unreal Engine 5 32-bit desteklemez',
          cpu: '4 çekirdekli Intel Core i5 veya AMD Ryzen 3 sınıfı',
          memory: '8 GB RAM (arka planda açık tarayıcı takılmaya neden olabilir)',
          gpu: 'DirectX 12 + Shader Model 6 (SM6), 4 GB VRAM (GTX 1650 / RX 570 sınıfı)',
          storage: '4–5 GB boş alan (1.5 GB indirme ve çıkarma payı ile)',
          lumen: 'Lumen, Nanite veya Virtual Shadow Maps açıksa DirectX 12 + SM6 gerekir',
          raytracing:
            'Donanım hızlandırmalı Lumen için NVIDIA RTX 2000, AMD RX 6000 veya Intel Arc A serisi ve üstü gerekir',
          software:
            'Güncel ekran kartı sürücüsü; paketle gelmiyorsa Visual C++ Redistributable ve DirectX bileşenleri',
          controls: 'Klavye ve fare',
        },
      },
    },
  },
  {
    id: 'slot-1',
    title: 'Slot 1',
    releaseLabel: 'TBA',
    engine: 'Unreal Engine 5',
    platforms: ['PC'],
    status: 'inDevelopment',
    availability: 'comingSoon',
    coverImage: '/games/slot-1/cover.jpg',
    coverAlt: {
      en: 'Cover art for the next Burxk Studio project',
      tr: 'Burxk Studio’nun bir sonraki projesinin kapak görseli',
    },
    screenshots: [], // no public media yet
    storeUrl: '', // no public store page yet
    links: {
      direct: '', // leave empty while in development
    },
    en: {
      genre: 'Unannounced project',
      tagline: 'A working title for the next Burxk Studio project.',
      description:
        '“Slot 1” is a working title, not a public game yet. The project is still in development: the world, the mechanics and the release window are not public. No screenshots or download are available.',
      tags: [],
      features: [],
    },
    tr: {
      genre: 'Duyurulmamış proje',
      tagline: 'Burxk Studio’nun bir sonraki projesi için geçici bir ad.',
      description:
        '“Slot 1” herkese açık bir oyun değil, geçici bir çalışma adı. Proje hâlâ geliştirme aşamasında: dünya, mekanikler ve çıkış zamanı henüz açıklanmadı. Ekran görüntüsü veya indirme bulunmuyor.',
      tags: [],
      features: [],
    },
  },
]
