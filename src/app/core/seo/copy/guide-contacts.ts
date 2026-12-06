import type { Lang } from '../../../services/i18n';
import type { PageCopy } from '../page-copy';

/**
 * Head copy of the duplicate contacts guide (/guides/merge-duplicate-contacts) in every locale, same budget as PAGE_COPY (title ≤ 60,
 * description ≤ 155). The page registers it with SeoService, so it ships in that page's chunk.
 */
export const CONTACTS_COPY: Readonly<Record<Lang, PageCopy>> = {
  en: { title: 'How to merge duplicate contacts on iPhone', description: 'Merge duplicate contacts with Apple’s Contacts app or CleanSpace, catch duplicates by name or number, back up first, and clear contacts with no number.' },
  ar: { title: 'كيف تدمج جهات الاتصال المكررة على الآيفون', description: 'ادمج الجهات المكررة بتطبيق جهات الاتصال أو بـ CleanSpace، والتقط التكرار بالاسم أو بالرقم، واحفظ نسخة أولًا، واحذف الجهات بلا رقم.' },
  de: { title: 'So führst du doppelte Kontakte auf dem iPhone zusammen', description: 'Doppelte Kontakte per Kontakte-App oder CleanSpace zusammenführen, Duplikate nach Name oder Nummer finden, vorher sichern und Kontakte ohne Nummer löschen.' },
  es: { title: 'Cómo fusionar contactos duplicados en el iPhone', description: 'Fusiona contactos duplicados con la app Contactos o CleanSpace, detéctalos por nombre o número, haz antes una copia y borra los que no tienen número.' },
  fr: { title: 'Comment fusionner les contacts en double sur l’iPhone', description: 'Fusionnez les doublons avec l’app Contacts ou CleanSpace, repérez-les par nom ou numéro, sauvegardez d’abord et supprimez les contacts sans numéro.' },
  it: { title: 'Come unire i contatti duplicati su iPhone', description: 'Unisci i contatti duplicati con l’app Contatti di Apple o CleanSpace, trovali per nome o numero, fai prima un backup ed elimina i contatti senza numero.' },
  nl: { title: 'Zo voeg je dubbele contacten samen op je iPhone', description: 'Voeg dubbele contacten samen met Contacten van Apple of CleanSpace, vind ze op naam of nummer, maak eerst een back-up en wis contacten zonder nummer.' },
  pl: { title: 'Jak scalić duplikaty kontaktów na iPhonie', description: 'Scal duplikaty w aplikacji Kontakty od Apple lub w CleanSpace, wyłap je po nazwie lub numerze, zrób kopię zapasową i usuń kontakty bez numeru.' },
  'pt-BR': { title: 'Como mesclar contatos duplicados no iPhone', description: 'Mescle contatos duplicados com o app Contatos da Apple ou o CleanSpace, ache duplicatas por nome ou número, faça backup antes e limpe contatos sem número.' },
  ru: { title: 'Как объединить дубликаты контактов на iPhone', description: 'Объедините дубликаты в «Контактах» Apple или в CleanSpace, найдите их по имени или номеру, сделайте резервную копию и удалите контакты без номера.' },
  tr: { title: 'iPhone\'da yinelenen kişiler nasıl birleştirilir', description: 'Yinelenen kişileri Apple\'ın Kişiler uygulaması veya CleanSpace ile birleştirin, ada ya da numaraya göre bulun, önce yedekleyin, numarasız kişileri silin.' },
  id: { title: 'Cara menggabungkan kontak duplikat di iPhone', description: 'Gabungkan kontak duplikat lewat Kontak Apple atau CleanSpace, temukan duplikat menurut nama atau nomor, cadangkan dulu, dan hapus kontak tanpa nomor.' },
  vi: { title: 'Cách gộp danh bạ trùng lặp trên iPhone', description: 'Gộp danh bạ trùng lặp bằng ứng dụng Danh bạ của Apple hoặc CleanSpace, tìm trùng theo tên hoặc số, sao lưu trước và dọn liên hệ không có số.' },
  hi: { title: 'iPhone पर डुप्लिकेट संपर्क कैसे मर्ज करें', description: 'Apple के “संपर्क” ऐप या CleanSpace से डुप्लिकेट संपर्क मर्ज करें, नाम या नंबर से डुप्लिकेट पकड़ें, पहले बैकअप लें, और बिना नंबर वाले संपर्क हटाएँ।' },
  ja: { title: 'iPhoneで重複した連絡先を統合する方法', description: 'Appleの「連絡先」アプリやCleanSpaceで重複した連絡先を統合。名前や番号で重複を見つけ、先にバックアップを取り、番号のない連絡先を削除します。' },
  ko: { title: 'iPhone에서 중복 연락처를 병합하는 방법', description: 'Apple 연락처 앱이나 CleanSpace로 중복 연락처를 병합하세요. 이름이나 번호로 중복을 찾고, 먼저 백업하고, 번호 없는 연락처를 정리하세요.' },
  'zh-Hans': { title: '如何在 iPhone 上合并重复联系人', description: '用 Apple 的“通讯录”App 或 CleanSpace 合并重复联系人，按姓名或号码找出重复项，先备份，再清理没有号码的联系人。' },
  'zh-Hant': { title: '如何在 iPhone 上合併重複聯絡人', description: '用 Apple 的「聯絡人」App 或 CleanSpace 合併重複聯絡人，依姓名或號碼找出重複項目，先備份，再清除沒有號碼的聯絡人。' },
  fa: { title: 'چطور مخاطبین تکراری را در iPhone ادغام کنیم', description: 'مخاطبین تکراری را با «مخاطبین» Apple یا CleanSpace ادغام کنید، تکراری‌ها را با نام یا شماره بیابید، اول پشتیبان بگیرید و مخاطبین بی‌شماره را پاک کنید.' },
  ur: { title: 'iPhone پر نقل رابطے کیسے ضم کریں', description: 'Apple کی “رابطے” ایپ یا CleanSpace سے نقل رابطے ضم کریں، نام یا نمبر سے نقلیں پکڑیں، پہلے بیک اپ لیں، اور بغیر نمبر والے رابطے صاف کریں۔' },
  ckb: { title: 'چۆن پەیوەندییە دووبارەکان لە iPhone تێکەڵ بکەیت', description: 'پەیوەندییە دووبارەکان بە «پەیوەندییەکان»ی Apple یان CleanSpace تێکەڵ بکە، بە ناو یان ژمارە بیاندۆزەرەوە، سەرەتا پاڵپشت بکە و پەیوەندیی بێ ژمارە بسڕەوە.' },
};
