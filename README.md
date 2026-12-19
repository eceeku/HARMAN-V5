# HARMAN | Aroma Atölyesi

Web Tasarımı dersi kapsamında hazırlanan özgün, kurgusal bir aroma kataloğu ve etkileşimli mağaza arayüzü prototipi. **Gerçek satış, ödeme, sevkiyat veya sipariş aktarımı yapılmaz.** Demo sepet sadece tarayıcı belleğinde tutulur; iletişim formu da veri kaydetmez.

## Bağlantılar
- [Figma — masaüstü ve mobil wireframe](https://www.figma.com/design/cO2wQIEnuK97Yus5vxDHcb)
- [GitHub — HARMAN-V5](https://github.com/eceeku/HARMAN-V5)
- [Canlı site — InfinityFree](https://eceeku.gt.tc/) (HTML, CSS, JS ve PHP yayında).

## Görsel kimlik
Karanlık tema: `#121B17`, `#203028`, `#CAA76B`, `#F2EADC`. Aydınlık tema: `#FAF7EF`, `#F0ECE1`, `#80551D`. Google Fonts: DM Sans ve Playfair Display.

## Teknolojiler ve özellikler
- HTML5: header, nav, main, section, article, figure, address, footer; görsellerde alt metin.
- CSS3: Flexbox, Grid, media queries; masaüstü ve mobil düzenler.
- JavaScript: kategori filtreleme, mobil menü, sağ alt karanlık/aydınlık tema (localStorage), 1–12 aroma profili ve %100 dengeleme, kurgusal gıda aroması örnek sepeti, iletişim formu doğrulaması ve karakter sayacı.
- PHP: `islem.php` POST verisini doğrular, trim/htmlspecialchars ile temizler ve onay sayfası döndürür; veri kaydetmez.

## XAMPP ile çalıştırma
Dosyaların bulunduğu `harman-tutun-evi` klasörünü `C:\xampp\htdocs` içine kopyalayın. Apache'yi başlatın. http://localhost/harman-tutun-evi/ adresini açın. MySQL gerekmiyor. PHP 8 ve mbstring özelliği gerekir.

## Tasarım görselleri
- [Masaüstü wireframe](https://www.figma.com/design/cO2wQIEnuK97Yus5vxDHcb?node-id=1-2)
- [Mobil wireframe](https://www.figma.com/design/cO2wQIEnuK97Yus5vxDHcb?node-id=1-61)

Canlı masaüstü sayfası, tema geçişi ve aroma ekleme işlemi 19 Aralık 2026 tarihinde tarayıcıda doğrulandı. İletişim formu boş alanları engelledi ve test POST isteği PHP onay sayfasına ulaştı. Mobil ekran görüntüsü ve canlı ekran görüntülerinin README'ye eklenmesi henüz tamamlanmadı.
