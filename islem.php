<?php
// Eğitim amaçlı iletişim formu: sipariş, ödeme veya ürün satışı işlemez.
declare(strict_types=1);
header('Content-Type: text/html; charset=UTF-8');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: index.html#iletisim', true, 303);
    exit;
}
function clean(string $value): string {
    return htmlspecialchars(trim($value), ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}
$name = clean((string)($_POST['name'] ?? ''));
$emailRaw = trim((string)($_POST['email'] ?? ''));
$email = clean($emailRaw);
$message = clean((string)($_POST['message'] ?? ''));
$valid = $name !== '' && mb_strlen($name, 'UTF-8') >= 2 && mb_strlen($name, 'UTF-8') <= 90
    && filter_var($emailRaw, FILTER_VALIDATE_EMAIL) !== false && strlen($emailRaw) <= 150
    && mb_strlen($message, 'UTF-8') >= 10 && mb_strlen($message, 'UTF-8') <= 1000;
$status = $valid ? 'Mesajınız alındı' : 'Form kontrolü başarısız';
http_response_code($valid ? 200 : 422);
?>
<!doctype html>
<html lang="tr"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title><?php echo $status; ?> | HARMAN</title><link rel="stylesheet" href="style.css"></head><body><main class="section"><div class="container" style="max-width:760px"><p class="eyebrow">HARMAN / İLETİŞİM</p><h1 style="font-family:Georgia,serif;font-size:clamp(36px,6vw,64px)"><?php echo $status; ?></h1><?php if ($valid): ?><p>Form verileri PHP tarafında doğrulandı. Aşağıda gönderdiğiniz bilgilerin özeti yer alıyor.</p><article class="product" style="padding:28px;overflow-wrap:anywhere"><p><strong>Ad soyad:</strong> <?php echo $name; ?></p><p><strong>E-posta:</strong> <?php echo $email; ?></p><p><strong>Mesaj:</strong></p><p><?php echo nl2br($message); ?></p></article><?php else: ?><p>Adınızı, geçerli bir e-posta adresini ve en az 10 karakterlik bir mesajı kontrol edip tekrar deneyin.</p><?php endif; ?><p style="margin-top:32px"><a class="btn primary" href="index.html#iletisim">Siteye dön</a></p><p class="tiny">Eğitim amaçlı demo. Form verileri dosyaya kaydedilmez.</p></div></main></body></html>
