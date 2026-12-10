# Logo klasörü / Logo folder

Logonu buradan değiştirebilirsin.

## Nasıl değiştirilir?

1. Bu klasördeki `logo.svg` dosyasını kendi logonla değiştir.
   - Önerilen: kare (1:1), şeffaf arka planlı SVG veya 512×512 PNG.
   - Dosya adını `logo.svg` olarak bırakırsan **hiçbir kod değiştirmen gerekmez**.
2. Farklı bir dosya adı/formatı kullanacaksan (ör. `logo.png`):
   - `src/config.js` içindeki `logo: '/logos/logo.svg'` satırını
     `logo: '/logos/logo.png'` olarak güncelle.
   - `index.html` içindeki favicon satırını da aynı dosyaya yönlendir.
3. Navbar'daki yazı (BURXK / STUDIO) logonun parçası değildir;
   `src/config.js` içindeki `wordmarkTop` ve `wordmarkBottom` ile değiştirilir.

> Not: Tarayıcı önbelleği eski logoyu gösterebilir; sayfayı Ctrl+F5 ile yenile.
