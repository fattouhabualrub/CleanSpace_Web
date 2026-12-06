import type { Lang } from '../../../services/i18n';
import type { PageCopy } from '../page-copy';

/**
 * Head copy of the iCloud storage guide (/guides/icloud-storage-full) in every locale, same budget as PAGE_COPY (title ≤ 60,
 * description ≤ 155). The page registers it with SeoService, so it ships in that page's chunk.
 */
export const ICLOUD_COPY: Readonly<Record<Lang, PageCopy>> = {
  en: { title: 'iCloud storage full? Free it up without paying more', description: 'See what fills iCloud, delete old backups, trim Messages and remove duplicate photos and big videos that sync to iCloud. Step by step.' },
  ar: { title: 'تخزين iCloud ممتلئ؟ فرّغه دون أن تدفع أكثر', description: 'اعرف ما يملأ iCloud، واحذف النسخ الاحتياطية القديمة، وخفّف الرسائل، واحذف الصور المكررة والفيديوهات الكبيرة التي تُرفع إليه. خطوة بخطوة.' },
  de: { title: 'iCloud-Speicher voll? Freigeben, ohne mehr zu zahlen', description: 'Sieh, was iCloud füllt, lösche alte Backups, kürze Nachrichten und entferne doppelte Fotos und große Videos, die in iCloud landen. Schritt für Schritt.' },
  es: { title: '¿iCloud lleno? Cómo liberar espacio sin pagar más', description: 'Mira qué llena iCloud, borra copias antiguas, reduce Mensajes y elimina fotos duplicadas y vídeos grandes que se sincronizan con iCloud. Paso a paso.' },
  fr: { title: 'Stockage iCloud saturé ? Libérez-le sans payer plus', description: 'Voyez ce qui remplit iCloud, supprimez les vieilles sauvegardes, allégez Messages et retirez doublons et grosses vidéos synchronisés sur iCloud. Pas à pas.' },
  it: { title: 'Spazio iCloud esaurito? Liberalo senza pagare di più', description: 'Scopri cosa riempie iCloud, elimina i vecchi backup, alleggerisci Messaggi e rimuovi foto duplicate e video pesanti sincronizzati su iCloud. Passo passo.' },
  nl: { title: 'iCloud-opslag vol? Maak ruimte vrij zonder meer te betalen', description: 'Zie wat iCloud vult, verwijder oude reservekopieën, beperk Berichten en wis dubbele foto\'s en grote video\'s die naar iCloud synchroniseren. Stap voor stap.' },
  pl: { title: 'Pełna pamięć iCloud? Zwolnij ją bez dopłacania', description: 'Sprawdź, co zapełnia iCloud, usuń stare kopie zapasowe, odchudź Wiadomości i usuń duplikaty zdjęć i duże filmy synchronizowane z iCloud. Krok po kroku.' },
  'pt-BR': { title: 'Armazenamento do iCloud cheio? Libere sem pagar mais', description: 'Veja o que enche o iCloud, apague backups antigos, enxugue as Mensagens e remova fotos duplicadas e vídeos grandes que vão para o iCloud. Passo a passo.' },
  ru: { title: 'Хранилище iCloud заполнено? Освободите его без доплаты', description: 'Узнайте, чем занят iCloud, удалите старые копии, сократите «Сообщения» и уберите дубликаты фото и большие видео, которые попадают в iCloud. Пошагово.' },
  tr: { title: 'iCloud saklama alanı dolu mu? Daha fazla ödemeden boşaltın', description: 'iCloud\'u neyin doldurduğunu görün, eski yedekleri silin, Mesajlar\'ı azaltın, iCloud\'a giden yinelenen fotoğrafları ve büyük videoları kaldırın. Adım adım.' },
  id: { title: 'Penyimpanan iCloud penuh? Kosongkan tanpa bayar lebih', description: 'Lihat apa yang memenuhi iCloud, hapus cadangan lama, rampingkan Pesan, serta hapus foto duplikat dan video besar yang tersinkron. Langkah demi langkah.' },
  vi: { title: 'Bộ nhớ iCloud đầy? Giải phóng mà không phải trả thêm', description: 'Xem thứ gì làm đầy iCloud, xóa bản sao lưu cũ, dọn Tin nhắn và xóa ảnh trùng lặp, video lớn đồng bộ lên iCloud. Hướng dẫn từng bước.' },
  hi: { title: 'iCloud स्टोरेज भर गई? ज़्यादा पैसे दिए बिना जगह बनाएँ', description: 'देखें कि iCloud किससे भरा है, पुराने बैकअप डिलीट करें, संदेश कम करें, और iCloud में सिंक होने वाली डुप्लिकेट तस्वीरें व बड़े वीडियो हटाएँ। स्टेप-बाय-स्टेप।' },
  ja: { title: 'iCloudストレージがいっぱい？追加料金なしで空ける方法', description: 'iCloudを埋めているものを確認し、古いバックアップを削除、メッセージを減らし、iCloudに同期される重複写真や大きな動画を削除。手順を順に解説します。' },
  ko: { title: 'iCloud 저장 공간이 가득 찼나요? 돈 더 내지 않고 비우기', description: 'iCloud를 채우는 것을 확인하고, 오래된 백업을 삭제하고, 메시지를 줄이고, iCloud에 동기화되는 중복 사진과 대용량 동영상을 삭제하세요. 단계별 안내.' },
  'zh-Hans': { title: 'iCloud 储存空间已满？不多花钱也能释放', description: '查看是什么占满了 iCloud，删除旧备份，精简信息，并移除同步到 iCloud 的重复照片和大视频。分步说明。' },
  'zh-Hant': { title: 'iCloud 儲存空間已滿？不用多花錢也能釋放', description: '查看是什麼塞滿了 iCloud、刪除舊備份、精簡訊息，並移除同步到 iCloud 的重複照片和大型影片。逐步說明。' },
  fa: { title: 'فضای iCloud پر شده؟ بدون پرداخت بیشتر آزادش کنید', description: 'ببینید چه چیزی iCloud را پر کرده، پشتیبان‌های قدیمی، عکس‌های تکراری و ویدیوهای حجیمِ همگام با iCloud را حذف و «پیام‌ها» را سبک کنید. گام‌به‌گام.' },
  ur: { title: 'iCloud اسٹوریج بھر گئی؟ مزید ادائیگی کے بغیر خالی کریں', description: 'دیکھیں iCloud کو کیا بھرتا ہے، پرانے بیک اپس حذف کریں، پیغامات کم کریں، اور iCloud سے ہم آہنگ ہونے والی نقل تصاویر اور بڑی ویڈیوز ہٹائیں۔ مرحلہ وار۔' },
  ckb: { title: 'بیرگەی iCloud پڕە؟ بەبێ پارەی زیاتر بۆشایی ڕزگار بکە', description: 'ببینە چی iCloud پڕ دەکاتەوە، پاڵپشتە کۆنەکان بسڕەوە، پەیامەکان کەم بکەرەوە، و وێنە دووبارە و ڤیدیۆ گەورەکانی هاوکات لەگەڵ iCloud لاببە. هەنگاو بە هەنگاو.' },
};
