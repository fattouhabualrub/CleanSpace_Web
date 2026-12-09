import type { Lang } from '../../../services/i18n';
import type { PageCopy } from '../page-copy';

/**
 * Head copy of the video compression guide (/guides/compress-iphone-video) in every locale, same
 * budget as PAGE_COPY (title ≤ 60, description ≤ 155). The page registers it with SeoService, so it
 * ships in that page's chunk instead of the shell every visitor downloads.
 */
export const VIDEO_COPY: Readonly<Record<Lang, PageCopy>> = {
  en: { title: 'Compress video on iPhone at the quality you choose', description: 'Record smaller with the right Camera settings, find your largest videos, trim or export them smaller, or compress them in CleanSpace, sound untouched.' },
  ar: { title: 'صغّر حجم الفيديو على الآيفون بالجودة التي تختارها', description: 'صوّر بحجم أصغر بإعدادات الكاميرا الصحيحة، واعثر على أكبر فيديوهاتك، وقصّها أو صدّرها بحجم أصغر، أو اضغطها في CleanSpace مع بقاء الصوت كما هو.' },
  de: { title: 'iPhone-Videos verkleinern – in der Qualität deiner Wahl', description: 'Mit den richtigen Kamera-Einstellungen kleiner filmen, die größten Videos finden, kürzen oder kleiner exportieren – oder in CleanSpace komprimieren.' },
  es: { title: 'Comprime vídeos en el iPhone con la calidad que elijas', description: 'Graba más ligero con los ajustes de Cámara, encuentra tus vídeos más grandes, recórtalos o expórtalos más pequeños, o comprímelos en CleanSpace.' },
  fr: { title: 'Compresser une vidéo sur iPhone à la qualité de votre choix', description: 'Filmez plus léger avec les bons réglages, trouvez vos plus grosses vidéos, coupez-les ou exportez-les plus petites, ou compressez-les dans CleanSpace.' },
  it: { title: 'Comprimi i video su iPhone con la qualità che scegli', description: 'Registra più leggero con le impostazioni giuste, trova i video più grandi, tagliali o esportali più piccoli, oppure comprimili in CleanSpace.' },
  nl: { title: 'Video\'s verkleinen op je iPhone in de kwaliteit die je kiest', description: 'Film kleiner met de juiste camera-instellingen, vind je grootste video’s, knip of exporteer ze kleiner, of comprimeer ze in CleanSpace.' },
  pl: { title: 'Zmniejsz wideo na iPhonie w jakości, którą wybierzesz', description: 'Nagrywaj mniejsze pliki dzięki ustawieniom aparatu, znajdź największe filmy, przytnij je lub wyeksportuj mniejsze albo skompresuj w CleanSpace.' },
  'pt-BR': { title: 'Comprima vídeos no iPhone na qualidade que você escolher', description: 'Grave menor com os ajustes certos da Câmera, encontre seus maiores vídeos, corte ou exporte menores, ou comprima no CleanSpace com o som intacto.' },
  ru: { title: 'Сжатие видео на iPhone в выбранном вами качестве', description: 'Снимайте компактнее с нужными настройками камеры, найдите самые большие видео, обрежьте или экспортируйте их меньше либо сожмите в CleanSpace.' },
  tr: { title: 'iPhone\'da videoyu seçtiğiniz kalitede küçültün', description: 'Doğru kamera ayarlarıyla daha küçük çekin, en büyük videolarınızı bulun, kırpın ya da küçük dışa aktarın veya CleanSpace ile sıkıştırın.' },
  id: { title: 'Kompres video di iPhone dengan kualitas pilihanmu', description: 'Rekam lebih kecil dengan pengaturan Kamera yang tepat, temukan video terbesar, potong atau ekspor lebih kecil, atau kompres di CleanSpace.' },
  vi: { title: 'Nén video trên iPhone với chất lượng bạn chọn', description: 'Quay nhẹ hơn với cài đặt Camera phù hợp, tìm video lớn nhất, cắt hoặc xuất nhỏ hơn, hoặc nén trong CleanSpace mà vẫn giữ nguyên âm thanh.' },
  hi: { title: 'iPhone पर अपनी चुनी हुई क्वालिटी में वीडियो कंप्रेस करें', description: 'सही कैमरा सेटिंग से छोटा रिकॉर्ड करें, सबसे बड़े वीडियो ढूँढें, उन्हें काटें या छोटा एक्सपोर्ट करें, या CleanSpace में कंप्रेस करें।' },
  ja: { title: 'iPhoneの動画を、選んだ画質で圧縮する', description: 'カメラ設定で小さく撮影し、大きな動画を見つけて、トリミングや小さめの書き出し、またはCleanSpaceで音声はそのまま圧縮する方法を解説。' },
  ko: { title: '원하는 화질로 iPhone 동영상 압축하기', description: '카메라 설정으로 작게 촬영하고, 가장 큰 동영상을 찾아 다듬거나 작게 내보내거나, CleanSpace에서 소리는 그대로 두고 압축하세요.' },
  'zh-Hans': { title: '在 iPhone 上按你选择的画质压缩视频', description: '用合适的相机设置拍得更小，找出最大的视频，剪辑或以更低分辨率导出，或在 CleanSpace 中压缩并保留原声。' },
  'zh-Hant': { title: '在 iPhone 上依你選擇的畫質壓縮影片', description: '用合適的相機設定拍得更小，找出最大的影片，剪輯或以較低解析度輸出，或在 CleanSpace 中壓縮並保留原聲。' },
  fa: { title: 'حجم ویدیو را در iPhone با کیفیتی که انتخاب می‌کنید کم کنید', description: 'با تنظیمات درست دوربین کم‌حجم‌تر فیلم بگیرید، بزرگ‌ترین ویدیوها را پیدا کنید، کوتاه یا کوچک‌تر خروجی بگیرید، یا در CleanSpace فشرده کنید.' },
  ur: { title: 'iPhone پر ویڈیو کو اپنی منتخب کردہ کوالٹی پر کمپریس کریں', description: 'کیمرہ کی درست سیٹنگ سے چھوٹی ویڈیو بنائیں، سب سے بڑی ویڈیوز ڈھونڈیں، انہیں کاٹیں یا چھوٹا ایکسپورٹ کریں، یا CleanSpace میں کمپریس کریں۔' },
  ckb: { title: 'ڤیدیۆ لە iPhone بپەستێنە بەو کوالیتییەی خۆت هەڵیدەبژێریت', description: 'بە ڕێکخستنی دروستی کامێرا بچووکتر تۆمار بکە، گەورەترین ڤیدیۆکان بدۆزەرەوە، بیانبڕە یان بچووکتر هەناردەیان بکە، یان لە CleanSpace پەستێنە.' },
};
