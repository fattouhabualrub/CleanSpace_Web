import type { Lang } from '../../../services/i18n';
import type { PageCopy } from '../page-copy';

/**
 * Head copy of the iPhone storage full? guide (/guides/iphone-storage-full) in every locale, same budget as PAGE_COPY (title ≤ 60,
 * description ≤ 155). The page registers it with SeoService, so it ships in that page's chunk
 * instead of the shell every visitor downloads.
 */
export const STORAGE_COPY: Readonly<Record<Lang, PageCopy>> = {
  en: { title: 'iPhone storage full? Free up space without iCloud', description: 'See what fills your iPhone, delete duplicate photos, shrink videos and empty Recently Deleted. Six free steps, and how CleanSpace does them in one scan.' },
  ar: { title: 'ذاكرة الآيفون ممتلئة؟ حرّر المساحة بدون iCloud', description: 'اعرف ما يملأ جهازك، واحذف الصور المكررة، وصغّر الفيديوهات، وأفرغ «المحذوفة مؤخرًا». ست خطوات مجانية، وكيف يختصرها CleanSpace في فحص واحد.' },
  de: { title: 'iPhone-Speicher voll? Platz schaffen ohne iCloud', description: 'Sieh, was dein iPhone füllt, lösche doppelte Fotos, verkleinere Videos und leere „Zuletzt gelöscht“. Sechs Gratis-Schritte – oder ein Scan mit CleanSpace.' },
  es: { title: '¿iPhone sin espacio? Libera almacenamiento sin iCloud', description: 'Mira qué llena tu iPhone, borra fotos duplicadas, reduce vídeos y vacía «Eliminados». Seis pasos gratis, o un solo análisis con CleanSpace.' },
  fr: { title: 'Stockage iPhone saturé ? Libérez de l’espace sans iCloud', description: 'Voyez ce qui remplit l’iPhone, supprimez les doublons, réduisez les vidéos et videz « Supprimées récemment ». Six étapes gratuites, ou un scan CleanSpace.' },
  it: { title: 'Spazio iPhone esaurito? Libera memoria senza iCloud', description: 'Scopri cosa riempie il tuo iPhone, elimina le foto doppie, riduci i video e svuota «Eliminati di recente». Sei passi gratuiti, o una scansione CleanSpace.' },
  nl: { title: 'iPhone-opslag vol? Maak ruimte vrij zonder iCloud', description: 'Zie wat je iPhone vult, verwijder dubbele foto’s, verklein video’s en leeg ‘Recent verwijderd’. Zes gratis stappen, of één scan met CleanSpace.' },
  pl: { title: 'Pełna pamięć iPhone’a? Zwolnij miejsce bez iCloud', description: 'Sprawdź, co zapełnia iPhone’a, usuń duplikaty zdjęć, zmniejsz filmy i opróżnij „Ostatnio usunięte”. Sześć darmowych kroków albo jeden skan w CleanSpace.' },
  'pt-BR': { title: 'iPhone sem espaço? Libere armazenamento sem o iCloud', description: 'Veja o que enche seu iPhone, apague fotos duplicadas, reduza vídeos e esvazie “Apagados”. Seis passos grátis, ou uma única análise no CleanSpace.' },
  ru: { title: 'Память iPhone заполнена? Освободите место без iCloud', description: 'Узнайте, чем занят iPhone, удалите дубликаты фото, сожмите видео и очистите «Удалены недавно». Шесть бесплатных шагов или одна проверка в CleanSpace.' },
  tr: { title: 'iPhone saklama alanı dolu mu? iCloud olmadan yer açın', description: 'iPhone’u neyin doldurduğunu görün, kopyaları silin, videoları küçültün, Son Silinenler’i boşaltın. Altı ücretsiz adım ya da tek CleanSpace taraması.' },
  id: { title: 'Penyimpanan iPhone penuh? Kosongkan ruang tanpa iCloud', description: 'Lihat apa yang memenuhi iPhone-mu, hapus foto duplikat, kecilkan video, dan kosongkan Baru Dihapus. Enam langkah gratis, atau satu pindaian CleanSpace.' },
  vi: { title: 'Bộ nhớ iPhone đầy? Giải phóng dung lượng không cần iCloud', description: 'Xem thứ gì đang chiếm iPhone, xóa ảnh trùng lặp, thu nhỏ video và dọn Đã xóa gần đây. Sáu bước miễn phí, hoặc một lần quét với CleanSpace.' },
  hi: { title: 'iPhone की स्टोरेज भर गई? iCloud के बिना जगह खाली करें', description: 'देखें iPhone में क्या भरा है, डुप्लीकेट फ़ोटो हटाएँ, वीडियो छोटे करें और हालिया डिलीट किए गए खाली करें। छह मुफ़्त कदम, या CleanSpace में एक स्कैन।' },
  ja: { title: 'iPhoneのストレージがいっぱい？iCloudなしで空きを増やす', description: 'iPhoneの容量を何が占めているか確認し、重複した写真を削除、動画を縮小、「最近削除した項目」を空に。無料の6ステップ、CleanSpaceなら1回のスキャンで。' },
  ko: { title: 'iPhone 저장 공간이 가득 찼나요? iCloud 없이 공간 확보', description: 'iPhone을 무엇이 채우는지 확인하고, 중복 사진을 삭제하고, 동영상을 줄이고, 최근 삭제된 항목을 비우세요. 무료 6단계, 또는 CleanSpace로 한 번에 검사.' },
  'zh-Hans': { title: 'iPhone 存储空间已满？不用 iCloud 释放空间', description: '查看是什么占满了 iPhone，删除重复照片、压缩视频并清空“最近删除”。六个免费步骤，或用 CleanSpace 一次扫描完成。' },
  'zh-Hant': { title: 'iPhone 儲存空間已滿？不用 iCloud 釋放空間', description: '查看是什麼佔滿了 iPhone，刪除重複照片、壓縮影片並清空「最近刪除」。六個免費步驟，或用 CleanSpace 一次掃描完成。' },
  fa: { title: 'فضای iPhone پر شده؟ بدون iCloud فضا آزاد کنید', description: 'ببینید چه چیزی iPhone را پر کرده، عکس‌های تکراری را حذف کنید، ویدیوها را کوچک کنید و «اخیراً حذف‌شده» را خالی کنید. شش قدم رایگان یا یک اسکن با CleanSpace.' },
  ur: { title: 'iPhone کی اسٹوریج بھر گئی؟ iCloud کے بغیر جگہ خالی کریں', description: 'دیکھیں iPhone کو کیا بھر رہا ہے، نقل تصویریں حذف کریں، ویڈیوز چھوٹی کریں اور “حالیہ حذف کردہ” خالی کریں۔ چھ مفت مراحل، یا CleanSpace میں ایک اسکین۔' },
  ckb: { title: 'بیرگەی iPhone پڕە؟ بەبێ iCloud بۆشایی بکەرەوە', description: 'وێنە دووبارەکان بسڕەوە، ڤیدیۆکان بچووک بکەرەوە و «بەم دواییانە سڕاوەکان» بەتاڵ بکە. شەش هەنگاوی بێبەرامبەر، یان یەک پشکنین لە CleanSpace.' },
};
