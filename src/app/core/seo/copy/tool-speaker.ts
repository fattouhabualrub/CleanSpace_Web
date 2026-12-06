import type { Lang } from '../../../services/i18n';
import type { PageCopy } from '../page-copy';

/**
 * Head copy of the Speaker Cleaner tool page (/tools/speaker-cleaner) in every locale, same budget as PAGE_COPY (title ≤ 60,
 * description ≤ 155). The page registers it with SeoService, so it ships in that page's chunk
 * instead of the shell every visitor downloads.
 */
export const SPEAKER_COPY: Readonly<Record<Lang, PageCopy>> = {
  en: { title: 'Speaker Cleaner: eject water from your iPhone speaker', description: 'A 165 Hz tone for 30 seconds pushes water out of your iPhone speaker; 200 Hz shakes loose dust. Works on headphones too, fully offline — in CleanSpace.' },
  ar: { title: 'منظّف السماعة: أخرج الماء من سماعة الآيفون', description: 'نغمة 165 هرتز لمدة 30 ثانية تطرد الماء من سماعة الآيفون، و200 هرتز للغبار. يعمل على سماعات الرأس أيضًا، وبدون إنترنت — في CleanSpace.' },
  de: { title: 'Lautsprecher-Reiniger: Wasser aus dem iPhone-Lautsprecher', description: 'Ein 165-Hz-Ton drückt in 30 Sekunden Wasser aus dem iPhone-Lautsprecher, 200 Hz lösen Staub. Auch für Kopfhörer, komplett offline – in CleanSpace.' },
  es: { title: 'Limpiador de altavoz: saca el agua del altavoz del iPhone', description: 'Un tono de 165 Hz durante 30 segundos expulsa el agua del altavoz del iPhone; 200 Hz suelta el polvo. También con auriculares, sin conexión, en CleanSpace.' },
  fr: { title: 'Nettoyeur de haut-parleur : chassez l’eau de votre iPhone', description: 'Un son de 165 Hz pendant 30 secondes chasse l’eau du haut-parleur ; 200 Hz décolle la poussière. Aussi pour écouteurs, hors ligne, dans CleanSpace.' },
  it: { title: 'Pulizia altoparlante: togli l’acqua dall’iPhone', description: 'Un tono a 165 Hz per 30 secondi spinge fuori l’acqua dall’altoparlante dell’iPhone; 200 Hz smuove la polvere. Anche per le cuffie e offline, in CleanSpace.' },
  nl: { title: 'Speakerreiniger: haal water uit je iPhone-speaker', description: 'Een toon van 165 Hz duwt in 30 seconden water uit de speaker van je iPhone; 200 Hz maakt stof los. Ook voor koptelefoons, volledig offline, in CleanSpace.' },
  pl: { title: 'Czyszczenie głośnika: usuń wodę z głośnika iPhone’a', description: 'Dźwięk 165 Hz przez 30 sekund wypycha wodę z głośnika iPhone’a, a 200 Hz usuwa kurz. Działa też ze słuchawkami i bez internetu — w CleanSpace.' },
  'pt-BR': { title: 'Limpador de alto-falante: tire a água do iPhone', description: 'Um som de 165 Hz por 30 segundos expulsa a água do alto-falante do iPhone; 200 Hz solta a poeira. Funciona com fones e sem internet, no CleanSpace.' },
  ru: { title: 'Очистка динамика: удалите воду из динамика iPhone', description: 'Сигнал 165 Hz за 30 секунд выталкивает воду из динамика iPhone, а 200 Hz — пыль. Работает и с наушниками, полностью офлайн, в CleanSpace.' },
  tr: { title: 'Hoparlör Temizleyici: iPhone hoparlöründeki suyu atın', description: '30 saniyelik 165 Hz ses, iPhone hoparlöründeki suyu dışarı iter; 200 Hz tozu gevşetir. Kulaklıklarda da çalışır, tamamen çevrimdışı — CleanSpace’te.' },
  id: { title: 'Pembersih Speaker: keluarkan air dari speaker iPhone', description: 'Nada 165 Hz selama 30 detik mendorong air keluar dari speaker iPhone; 200 Hz merontokkan debu. Bisa untuk headphone, sepenuhnya offline — di CleanSpace.' },
  vi: { title: 'Làm sạch loa: đẩy nước ra khỏi loa iPhone', description: 'Âm 165 Hz trong 30 giây đẩy nước ra khỏi loa iPhone; 200 Hz làm bong bụi. Dùng được cho tai nghe, hoàn toàn ngoại tuyến — trong CleanSpace.' },
  hi: { title: 'स्पीकर क्लीनर: iPhone स्पीकर से पानी निकालें', description: '30 सेकंड की 165 Hz टोन iPhone स्पीकर से पानी बाहर धकेलती है; 200 Hz धूल ढीली करती है। हेडफ़ोन पर भी, पूरी तरह ऑफ़लाइन — CleanSpace में।' },
  ja: { title: 'スピーカークリーナー：iPhoneのスピーカーから水を出す', description: '165 Hzの音を30秒鳴らしてiPhoneのスピーカーから水を押し出し、200 Hzでほこりを浮かせます。ヘッドフォンにも対応、完全オフライン。CleanSpaceで。' },
  ko: { title: '스피커 청소: iPhone 스피커에서 물 빼내기', description: '165 Hz 소리를 30초 동안 재생해 iPhone 스피커의 물을 밀어내고, 200 Hz로 먼지를 털어냅니다. 헤드폰도 지원하며 완전 오프라인 — CleanSpace에서.' },
  'zh-Hans': { title: '扬声器清洁：排出 iPhone 扬声器里的水', description: '165 Hz 声音播放 30 秒，把水从 iPhone 扬声器中推出；200 Hz 可震松灰尘。也适用于耳机，完全离线——尽在 CleanSpace。' },
  'zh-Hant': { title: '揚聲器清潔：排出 iPhone 揚聲器裡的水', description: '165 Hz 聲音播放 30 秒，把水從 iPhone 揚聲器中推出；200 Hz 可震鬆灰塵。也適用於耳機，完全離線——盡在 CleanSpace。' },
  fa: { title: 'پاک‌کننده بلندگو: آب را از بلندگوی iPhone بیرون کنید', description: 'صدای 165 Hz در 30 ثانیه آب را از بلندگوی iPhone بیرون می‌راند و 200 Hz گرد و غبار را جدا می‌کند. برای هدفون هم، کاملاً آفلاین — در CleanSpace.' },
  ur: { title: 'اسپیکر کلینر: iPhone کے اسپیکر سے پانی نکالیں', description: '30 سیکنڈ کی 165 Hz ٹون iPhone کے اسپیکر سے پانی باہر دھکیلتی ہے؛ 200 Hz دھول ڈھیلی کرتی ہے۔ ہیڈ فون پر بھی، مکمل آف لائن — CleanSpace میں۔' },
  ckb: { title: 'پاککەرەوەی بڵندگۆ: ئاو لە بڵندگۆی iPhone دەربکە', description: 'دەنگی 165 Hz لە 30 چرکەدا ئاو لە بڵندگۆی iPhone دەردەکات و 200 Hz تۆز لادەبات. بۆ هێدفۆنیش، بە تەواوی بەبێ ئینتەرنێت — لە CleanSpace.' },
};
