import type { Lang } from '../../../services/i18n';
import type { PageCopy } from '../page-copy';

/**
 * Head copy of the Internet Speed tool page (/tools/internet-speed) in every locale, same budget as PAGE_COPY (title ≤ 60,
 * description ≤ 155). The page registers it with SeoService, so it ships in that page's chunk.
 */
export const SPEED_COPY: Readonly<Record<Lang, PageCopy>> = {
  en: { title: 'Internet speed test on iPhone: free, with no ads', description: 'Test download, upload, ping under load and jitter in about 30 seconds, and see if your connection is good for streaming, gaming and calls.' },
  ar: { title: 'اختبار سرعة الإنترنت على الآيفون: مجاني بلا إعلانات', description: 'اختبر التنزيل والرفع والبينغ أثناء التحميل والتذبذب في نحو 30 ثانية، واعرف إن كان اتصالك يصلح للبث والألعاب والمكالمات.' },
  de: { title: 'Internet-Speedtest auf dem iPhone: kostenlos, ohne Werbung', description: 'Teste Download, Upload, Ping unter Last und Jitter in etwa 30 Sekunden und sieh, ob deine Verbindung für Streaming, Gaming und Anrufe taugt.' },
  es: { title: 'Test de velocidad en el iPhone: gratis y sin anuncios', description: 'Mide la descarga, la subida, el ping bajo carga y el jitter en unos 30 segundos, y descubre si tu conexión sirve para streaming, juegos y llamadas.' },
  fr: { title: 'Test de débit Internet sur iPhone : gratuit et sans pub', description: 'Testez débits descendant et montant, ping sous charge et gigue en 30 secondes environ : votre connexion convient-elle au streaming, au jeu et aux appels ?' },
  it: { title: 'Test velocità Internet su iPhone: gratis e senza pubblicità', description: 'Misura download, upload, ping sotto carico e jitter in circa 30 secondi e scopri se la connessione è adatta a streaming, giochi e chiamate.' },
  nl: { title: 'Internetsnelheidstest op de iPhone: gratis, zonder reclame', description: 'Test download, upload, ping onder belasting en jitter in ongeveer 30 seconden, en zie of je verbinding geschikt is voor streamen, gamen en bellen.' },
  pl: { title: 'Test prędkości internetu na iPhonie: za darmo, bez reklam', description: 'Sprawdź pobieranie, wysyłanie, ping pod obciążeniem i jitter w około 30 sekund i zobacz, czy połączenie nadaje się do streamingu, gier i rozmów.' },
  'pt-BR': { title: 'Velocidade da internet no iPhone: teste grátis, sem anúncios', description: 'Teste download, upload, ping sob carga e jitter em cerca de 30 segundos e veja se sua conexão serve para streaming, jogos e chamadas.' },
  ru: { title: 'Тест скорости интернета на iPhone: бесплатно и без рекламы', description: 'Проверьте скачивание, отправку, пинг под нагрузкой и джиттер примерно за 30 секунд и узнайте, подходит ли подключение для видео, игр и звонков.' },
  tr: { title: 'iPhone\'da internet hız testi: ücretsiz ve reklamsız', description: 'İndirme, yükleme, yük altında ping ve jitter\'ı yaklaşık 30 saniyede test edin; bağlantınızın video, oyun ve aramalar için uygun olup olmadığını görün.' },
  id: { title: 'Tes kecepatan internet di iPhone: gratis, tanpa iklan', description: 'Uji unduh, unggah, ping saat dibebani, dan jitter dalam sekitar 30 detik, lalu lihat apakah koneksimu cocok untuk streaming, game, dan panggilan.' },
  vi: { title: 'Đo tốc độ internet trên iPhone: miễn phí, không quảng cáo', description: 'Đo tốc độ tải xuống, tải lên, ping khi tải nặng và jitter trong khoảng 30 giây, và xem kết nối có phù hợp để xem video, chơi game và gọi điện không.' },
  hi: { title: 'iPhone पर इंटरनेट स्पीड टेस्ट: मुफ़्त, बिना विज्ञापन', description: 'लगभग 30 सेकंड में डाउनलोड, अपलोड, लोड के दौरान पिंग और जिटर टेस्ट करें, और देखें कि आपका कनेक्शन स्ट्रीमिंग, गेमिंग और कॉल के लिए अच्छा है या नहीं।' },
  ja: { title: 'iPhoneの通信速度テスト：無料・広告なし', description: 'ダウンロード、アップロード、負荷時のPing、ジッターを約30秒でテストし、動画視聴、ゲーム、通話に向いている接続かを確認できます。' },
  ko: { title: 'iPhone 인터넷 속도 테스트: 무료, 광고 없음', description: '다운로드, 업로드, 부하 시 핑, 지터를 약 30초 만에 테스트하고, 연결이 스트리밍, 게임, 통화에 적합한지 확인하세요.' },
  'zh-Hans': { title: 'iPhone 网速测试：免费，无广告', description: '大约 30 秒测出下载、上传、负载下的 Ping 和抖动，看看你的网络是否适合看视频、玩游戏和通话。' },
  'zh-Hant': { title: 'iPhone 網速測試：免費、無廣告', description: '大約 30 秒測出下載、上傳、負載下的 Ping 和抖動，看看你的網路是否適合串流、遊戲和通話。' },
  fa: { title: 'تست سرعت اینترنت در iPhone: رایگان و بدون تبلیغات', description: 'دانلود، آپلود، پینگ زیر بار و جیتر را در حدود 30 ثانیه تست کنید و ببینید اتصالتان برای پخش ویدیو، بازی و تماس مناسب است یا نه.' },
  ur: { title: 'iPhone پر انٹرنیٹ اسپیڈ ٹیسٹ: مفت، بغیر اشتہارات', description: 'تقریباً 30 سیکنڈ میں ڈاؤن لوڈ، اپ لوڈ، لوڈ کے دوران پنگ اور جٹر ٹیسٹ کریں، اور دیکھیں کہ کنکشن اسٹریمنگ، گیمنگ اور کالز کے لیے اچھا ہے یا نہیں۔' },
  ckb: { title: 'تاقیکردنەوەی خێرایی ئینتەرنێت لە iPhone: خۆڕایی و بێ ڕیکلام', description: 'داگرتن، بارکردن، پینگ لە ژێر بار و لەرزین لە نزیکەی 30 چرکەدا تاقی بکەرەوە، و ببینە ئینتەرنێتەکەت بۆ پەخش، یاری و پەیوەندی باشە یان نا.' },
};
