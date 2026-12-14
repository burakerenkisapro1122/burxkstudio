# Burxk Studio

Bold, modern game showcase site for **Burxk Studio** — built with React + Vite, dark Unreal-inspired styling, fully bilingual (English / Türkçe) with an EN/TR switch in the top navigation.

Covers and screenshots are **real image files**. If a file is missing, the site shows an honest "cover art pending" placeholder instead of generated or fake artwork.

## Çalıştırma / Run

```bash
npm.cmd install
npm.cmd run dev
```

Then open http://localhost:5173.

> PowerShell bu makinede `npm.ps1` çalıştırmayı engelliyor, o yüzden `npm.cmd` kullan.

## 🎮 Oyun medyası (kapak + ekran görüntüleri)

Her oyunun kendi klasörü var:

```

public/games/
├─ the-last-lesson/
│  ├─ cover.jpg          ← 16:9 kapak (hero, kart, modal)
│  ├─ screenshot-1.jpg   ← gerçek oyun içi görüntü
│  └─ ...
└─ slot-1/
   └─ cover.jpg          ← henüz yok, placeholder gösterilir
```

Klasör içindeki `README.md` dosyaları hangi dosyaların gerektiğini anlatır.

`src/data/games.js` içindeki medya alanları:

```js
coverImage: '/games/the-last-lesson/cover.jpg',
coverAlt: { en: '...', tr: '...' },
screenshots: [
  {
    src: '/games/the-last-lesson/screenshot-1.jpg',
    alt: { en: '...', tr: '...' },
    caption: { en: '...', tr: '...' },
  },
],
```

- `coverImage` boşsa veya dosya yoksa **“Cover art pending”** placeholder’ı görünür.
- `screenshots` boşsa modalda **tek ve dürüst bir boş durum** gösterilir.
- Gerçek olmayan (mock-up, konsept, AI) görüntüleri oyun içi ekran görüntüsü olarak ekleme.

## ⬇️ İndirme ve mağaza linkleri

**`src/data/games.js`** dosyasını aç:

```js
storeUrl: 'https://burxk-studio.itch.io/thelastlesson', // mağaza sayfası
links: {
  direct: '', // <- DİREKT indirme linkini buraya yapıştır
},
```

- `storeUrl` doluysa **“Download on itch.io”** butonu görünür (`target="_blank" rel="noopener noreferrer"`).
- `links.direct` doluysa **“Direct download”** butonu görünür.
- İkisi de boşsa pasif bir buton + “henüz indirme bağlantısı yok” notu gösterilir.
- Hero ve üst menüdeki “Play now” gerçek hedefe gider: `direct` → `storeUrl` → `#games`.

## 🌐 Dil / Language

- Sağ üstteki **EN / TR** anahtarı ile dil değişir.
- Seçim tarayıcıda saklanır (`localStorage`), sayfa yenilenince korunur.
- Türkçe tarayıcıda site otomatik **TR** açılır.
- Link ile dil zorlamak için: `?lang=tr` veya `?lang=en`
- Arayüz metinleri: `src/i18n/translations.js`
- Oyun metinleri: `src/data/games.js` içindeki `en` ve `tr` blokları
- Sistem gereksinimi etiketleri: `src/i18n/translations.js` → `sysreq`

## 🎨 Logo değiştirme

Logo dosyası: **`public/logos/logo.svg`**

- Kendi logonu aynı isimle (`logo.svg`) buraya koy → başka hiçbir şey yapmana gerek yok.
- Farklı isim/format kullanacaksan `src/config.js` içindeki `logo` yolunu ve `index.html` favicon satırını güncelle.
- Detaylar: `public/logos/README.md`

## ⚙️ Diğer ayarlar

| Ne | Nerede |
|---|---|
| E-posta (`burxkstudio@gmail.com`) | `src/config.js` → `email` |
| itch.io stüdyo adresi | `src/config.js` → `itchStudio` |
| Navbar yazısı (BURXK / STUDIO) | `src/config.js` → `wordmarkTop` / `wordmarkBottom` |
| Oyun adı, açıklama, etiketler, medya, linkler, gereksinimler (EN + TR) | `src/data/games.js` |
| Renk paleti / fontlar | `src/styles/global.css` → `:root` |

## 📁 Yapı

```
src/
├─ App.jsx                 app shell + scroll reveal + modal state
├─ config.js               site-wide settings (email, itch.io, logo, wordmark)
├─ i18n/
│  ├─ LanguageProvider.jsx language state, persistence, document lang/title
│  └─ translations.js      all UI strings (EN + TR)
├─ data/games.js           game content, media, links, requirements (EN + TR)
├─ components/
│  ├─ Logo.jsx             logo image (reads src/config.js)
│  ├─ LanguageSwitch.jsx   EN / TR toggle
│  ├─ Navbar.jsx           sticky nav + real game CTA
│  ├─ Hero.jsx             featured game, real links, technical chips
│  ├─ Marquee.jsx          scrolling tech strip
│  ├─ GameGrid.jsx         game list + working filter tabs
│  ├─ GameCard.jsx         real cover + meta card (calm prototype card)
│  ├─ GameMedia.jsx        cover image + honest missing-file fallback
│  ├─ GameModal.jsx        detail dialog + aligned requirements
│  ├─ ScreenshotGallery.jsx screenshots, lightbox, keyboard navigation
│  ├─ About.jsx            studio section
│  └─ Footer.jsx           contact + real links
└─ styles/global.css       design tokens + all styling

public/games/the-last-lesson/   ← cover + real screenshots
public/games/slot-1/            ← media for the unannounced project
public/logos/logo.svg           ← logonu buradan değiştir
```

## Build

```bash
npm.cmd run build
npm.cmd run preview
```

Bu proje JavaScript kullanıyor (TypeScript yok), bu yüzden ayrı bir `typecheck`
script’i bulunmuyor. `npm.cmd run build` derleme/sözdizimi kontrolü olarak çalışır.

## Git

```bash
git log --oneline
git status
```

To publish on GitHub:

```bash
git remote add origin https://github.com/<kullanici>/<repo>.git
git push -u origin main
```
