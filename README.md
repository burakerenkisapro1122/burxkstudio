# Burxk Studio

Bold, modern game showcase site for **Burxk Studio** — built with React + Vite, styled after Unreal Engine, with procedural cover art (no image files required).

## Çalıştırma / Run

```bash
npm.cmd install
npm.cmd run dev
```

Then open http://localhost:5173.

> PowerShell bu makinede `npm.ps1` çalıştırmayı engelliyor, o yüzden `npm.cmd` kullan.

## ⬇️ İndirme linkleri nereye yapıştırılır?

**`src/data/games.js`** dosyasını aç. Her oyunun `links` bölümü var:

```js
links: {
  direct: '', // <- DİREKT indirme linkini buraya yapıştır
  itch: '',   // <- itch.io sayfa linkini buraya yapıştır
},
```

- `direct` doluysa **“Direct download”** butonu görünür.
- `itch` doluysa **“Download on itch.io”** butonu görünür.
- Boş bırakılan linkin butonu otomatik gizlenir.

Örnek:

```js
links: {
  direct: 'https://drive.google.com/dosya-linkin',
  itch: 'https://burxkstudio.itch.io/the-last-lesson',
},
```

## 🎨 Logo değiştirme

Logo dosyası: **`public/logos/logo.svg`**

- Kendi logonu aynı isimle (`logo.svg`) buraya koy → başka hiçbir şey yapmana gerek yok.
- Farklı isim/format kullanacaksan `src/config.js` içindeki `logo` yolunu ve `index.html` favicon satırını güncelle.
- Detaylar: `public/logos/README.md`

## ⚙️ Diğer ayarlar

| Ne | Nerede |
|---|---|
| E-posta (`burxkstudio@gmail.com`) | `src/config.js` → `email` |
| Navbar yazısı (BURXK / STUDIO) | `src/config.js` → `wordmarkTop` / `wordmarkBottom` |
| Oyun adı, açıklama, etiketler, renkler, fiyat/durum, sistem gereksinimleri | `src/data/games.js` |
| Renk paleti / fontlar | `src/styles/global.css` → `:root` |
| Sosyal medya linkleri | `src/components/Footer.jsx` |

## 📁 Yapı

```
src/
├─ App.jsx                 app shell + scroll reveal + modal state
├─ config.js               site-wide settings (email, logo path, wordmark)
├─ data/games.js           all game content + download links
├─ components/
│  ├─ Logo.jsx             logo image (reads src/config.js)
│  ├─ Navbar.jsx           sticky glass nav + mobile menu
│  ├─ Hero.jsx             headline, CTA, featured game
│  ├─ Marquee.jsx          scrolling tech strip
│  ├─ GameGrid.jsx         portfolio grid
│  ├─ GameCard.jsx         cover + meta card
│  ├─ GameModal.jsx        detail dialog (focus trap, Esc, scroll lock)
│  ├─ About.jsx            studio section
│  └─ Footer.jsx           contact + socials
└─ styles/global.css       design tokens + all styling

public/logos/logo.svg      ← logonu buradan değiştir
```

## Build

```bash
npm.cmd run build
npm.cmd run preview
```

## Git

Repository initialized with the first commit:

```bash
git log --oneline
git status
```

To publish on GitHub: create an empty repo, then

```bash
git remote add origin https://github.com/<kullanici>/<repo>.git
git push -u origin main
```
