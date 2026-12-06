import type { Lang } from '../../../services/i18n';
import type { PageCopy } from '../page-copy';

/**
 * Head copy of the video compression guide (/guides/compress-iphone-video) in every locale, same
 * budget as PAGE_COPY (title ≤ 60, description ≤ 155). The page registers it with SeoService, so it
 * ships in that page's chunk instead of the shell every visitor downloads.
 */
export const VIDEO_COPY: Readonly<Record<Lang, PageCopy>> = {
  en: { title: 'How to compress video on iPhone without losing quality', description: 'Record smaller with the right Camera settings, find your largest videos, trim or export them smaller, or compress them in CleanSpace, sound untouched.' },
  ar: { title: 'كيف تصغّر حجم الفيديو على الآيفون دون خسارة الجودة', description: 'صوّر بحجم أصغر بإعدادات الكاميرا الصحيحة، واعثر على أكبر فيديوهاتك، وقصّها أو صدّرها بحجم أصغر، أو اضغطها في CleanSpace مع بقاء الصوت كما هو.' },
  de: { title: 'Videos auf dem iPhone verkleinern ohne Qualitätsverlust', description: 'Mit den richtigen Kamera-Einstellungen kleiner filmen, die größten Videos finden, kürzen oder kleiner exportieren – oder in CleanSpace komprimieren.' },
  es: { title: 'Cómo comprimir vídeos en el iPhone sin perder calidad', description: 'Graba más ligero con los ajustes de Cámara, encuentra tus vídeos más grandes, recórtalos o expórtalos más pequeños, o comprímelos en CleanSpace.' },
  fr: { title: 'Compresser une vidéo sur iPhone sans perdre en qualité', description: 'Filmez plus léger avec les bons réglages, trouvez vos plus grosses vidéos, coupez-les ou exportez-les plus petites, ou compressez-les dans CleanSpace.' },
  it: { title: 'Come comprimere i video su iPhone senza perdere qualità', description: 'Registra più leggero con le impostazioni giuste, trova i video più grandi, tagliali o esportali più piccoli, oppure comprimili in CleanSpace.' },
  nl: { title: 'Video’s verkleinen op je iPhone zonder kwaliteitsverlies', description: 'Film kleiner met de juiste camera-instellingen, vind je grootste video’s, knip of exporteer ze kleiner, of comprimeer ze in CleanSpace.' },
  pl: { title: 'Jak zmniejszyć wideo na iPhonie bez utraty jakości', description: 'Nagrywaj mniejsze pliki dzięki ustawieniom aparatu, znajdź największe filmy, przytnij je lub wyeksportuj mniejsze albo skompresuj w CleanSpace.' },
  'pt-BR': { title: 'Como comprimir vídeos no iPhone sem perder qualidade', description: 'Grave menor com os ajustes certos da Câmera, encontre seus maiores vídeos, corte ou exporte menores, ou comprima no CleanSpace com o som intacto.' },
  ru: { title: 'Как сжать видео на iPhone без потери качества', description: 'Снимайте компактнее с нужными настройками камеры, найдите самые большие видео, обрежьте или экспортируйте их меньше либо сожмите в CleanSpace.' },
  tr: { title: 'iPhone’da videoyu kaliteyi bozmadan küçültme', description: 'Doğru kamera ayarlarıyla daha küçük çekin, en büyük videolarınızı bulun, kırpın ya da küçük dışa aktarın veya CleanSpace ile sıkıştırın.' },
  id: { title: 'Cara mengecilkan video di iPhone tanpa mengurangi kualitas', description: 'Rekam lebih kecil dengan pengaturan Kamera yang tepat, temukan video terbesar, potong atau ekspor lebih kecil, atau kompres di CleanSpace.' },
  vi: { title: 'Cách nén video trên iPhone mà không giảm chất lượng', description: 'Quay nhẹ hơn với cài đặt Camera phù hợp, tìm video lớn nhất, cắt hoặc xuất nhỏ hơn, hoặc nén trong CleanSpace mà vẫn giữ nguyên âm thanh.' },
  hi: { title: 'iPhone पर वीडियो को बिना क्वालिटी खोए छोटा कैसे करें', description: 'सही कैमरा सेटिंग से छोटा रिकॉर्ड करें, सबसे बड़े वीडियो ढूँढें, उन्हें काटें या छोटा एक्सपोर्ट करें, या CleanSpace में कंप्रेस करें।' },
  ja: { title: 'iPhoneで画質を落とさずに動画を小さくする方法', description: 'カメラ設定で小さく撮影し、大きな動画を見つけて、トリミングや小さめの書き出し、またはCleanSpaceで音声はそのまま圧縮する方法を解説。' },
  ko: { title: 'iPhone에서 화질 손실 없이 동영상 용량 줄이는 방법', description: '카메라 설정으로 작게 촬영하고, 가장 큰 동영상을 찾아 다듬거나 작게 내보내거나, CleanSpace에서 소리는 그대로 두고 압축하세요.' },
  'zh-Hans': { title: '如何在 iPhone 上压缩视频而不损失画质', description: '用合适的相机设置拍得更小，找出最大的视频，剪辑或以更低分辨率导出，或在 CleanSpace 中压缩并保留原声。' },
  'zh-Hant': { title: '如何在 iPhone 上壓縮影片而不損失畫質', description: '用合適的相機設定拍得更小，找出最大的影片，剪輯或以較低解析度輸出，或在 CleanSpace 中壓縮並保留原聲。' },
  fa: { title: 'چطور حجم ویدیو را در iPhone بدون افت کیفیت کم کنیم', description: 'با تنظیمات درست دوربین کم‌حجم‌تر فیلم بگیرید، بزرگ‌ترین ویدیوها را پیدا کنید، کوتاه یا کوچک‌تر خروجی بگیرید، یا در CleanSpace فشرده کنید.' },
  ur: { title: 'iPhone پر ویڈیو کو معیار کھوئے بغیر چھوٹا کیسے کریں', description: 'کیمرہ کی درست سیٹنگ سے چھوٹی ویڈیو بنائیں، سب سے بڑی ویڈیوز ڈھونڈیں، انہیں کاٹیں یا چھوٹا ایکسپورٹ کریں، یا CleanSpace میں کمپریس کریں۔' },
  ckb: { title: 'چۆن ڤیدیۆ لە iPhone بچووک بکەیتەوە بەبێ کەمبوونی کوالیتی', description: 'بە ڕێکخستنی دروستی کامێرا بچووکتر تۆمار بکە، گەورەترین ڤیدیۆکان بدۆزەرەوە، بیانبڕە یان بچووکتر هەناردەیان بکە، یان لە CleanSpace پەستێنە.' },
};
