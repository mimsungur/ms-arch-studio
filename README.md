# MS Arch Studio — Web Sitesi Taslağı

Bu proje **MS Arch Studio** için hazırlanmış, kurulum/derleme gerektirmeyen, tamamen ücretsiz barındırılabilen çift dilli (**TR / EN**) kurumsal mimarlık portfolyosu ve AutoCAD plugin mağazası web sitesidir.

## Dosya Yapısı
- `index.html` — Sayfa iskeleti ve tüm bölümler
- `styles.css` — Mimari editoryal (açık tema) + AutoCAD viewport (koyu mağaza bandı) tasarım sistemi
- `data.js` — **Tüm projeler, AutoCAD plugin'leri, fiyatlar, ödeme linkleri ve TR/EN metinler**
- `app.js` — TR/EN anlık dil değişimi, portfolyo/plugin filtreleme, Öğrenci/Ofis lisans geçişi, detay modalları
- `assets/` — Mimari ve CAD görselleri

## Kendi Plugin ve Projelerinizi Nasıl Eklersiniz?
1. Görsellerinizi `assets/` klasörüne koyun.
2. `data.js` dosyasını açın:
   - `MS_SITE_CONFIG` içinden e-posta, sosyal medya ve ücretsiz iletişim formu (Web3Forms / Formspree) bağlantınızı güncelleyin.
   - `MS_PROJECTS` dizisinden kendi portfolyo projelerinizi ekleyin/düzenleyin.
   - `MS_PLUGINS` dizisinden kendi AutoCAD plugin'lerinizin adlarını, komutlarını, fiyatlarını ve **Lemon Squeezy / Gumroad / Shopier** ürün linklerinizi (`buyUrl`) yapıştırın.

## Ücretsiz Yayınlama (0 TL Hosting)
Bu klasörü hiçbir derleme (build) işlemine gerek kalmadan şu platformlardan birine sürükleyip bırakarak veya GitHub üzerinden bağlayarak saniyeler içinde ücretsiz yayınlayabilirsiniz:
- **Cloudflare Pages** (Ücretsiz sınırsız trafik, özel domain desteği)
- **Vercel** (Ücretsiz, otomatik SSL)
- **GitHub Pages** (Ücretsiz)
