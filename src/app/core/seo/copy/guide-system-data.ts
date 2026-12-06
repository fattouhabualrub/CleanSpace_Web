import type { Lang } from '../../../services/i18n';
import type { PageCopy } from '../page-copy';

/**
 * Head copy of the System Data guide (/guides/system-data) in every locale, same budget as PAGE_COPY (title ≤ 60,
 * description ≤ 155). The page registers it with SeoService, so it ships in that page's chunk.
 */
export const SYSTEM_DATA_COPY: Readonly<Record<Lang, PageCopy>> = {
  en: { title: 'What is System Data on iPhone, and how do you shrink it?', description: 'System Data is iOS’s caches, logs and update files. See what it holds, five steps that shrink it, Apple’s free storage tools, and what no app can clear.' },
  ar: { title: 'ما هي «بيانات النظام» في الآيفون وكيف تصغّرها؟', description: '«بيانات النظام» ملفات مؤقتة وسجلات وتحديثات يديرها iOS. اعرف ما فيها، وخمس خطوات تصغّرها، وأدوات آبل المجانية، وما لا يستطيع أي تطبيق مسحه.' },
  de: { title: 'iPhone-Systemdaten: Was ist das und wie verkleinerst du sie?', description: 'Systemdaten sind Caches, Protokolle und Update-Dateien von iOS: Inhalt, fünf Schritte zum Verkleinern, Apples Gratis-Tools und was keine App löschen kann.' },
  es: { title: '¿Qué son los datos del sistema del iPhone y cómo reducirlos?', description: 'Los datos del sistema son cachés, registros y actualizaciones de iOS: cinco pasos para reducirlos, herramientas gratis de Apple y lo que ninguna app borra.' },
  fr: { title: 'Données système iPhone : c’est quoi et comment les réduire ?', description: 'Les données système : caches, journaux et mises à jour d’iOS. Cinq étapes pour les réduire, les outils gratuits d’Apple et ce qu’aucune app n’efface.' },
  it: { title: 'Cosa sono i Dati di sistema su iPhone e come ridurli?', description: 'Dati di sistema: cache, log e aggiornamenti di iOS. Cosa contengono, 5 passaggi per ridurli, gli strumenti gratis di Apple e cosa nessuna app cancella.' },
  nl: { title: 'Wat is Systeemdata op de iPhone, en hoe maak je het kleiner?', description: 'Systeemdata: de caches, logbestanden en updates van iOS. Wat erin zit, 5 stappen om het te verkleinen, Apples gratis tools en wat geen app kan wissen.' },
  pl: { title: 'Czym są Dane systemowe na iPhonie i jak je zmniejszyć?', description: 'Dane systemowe to cache, logi i uaktualnienia iOS. Co zawierają, 5 kroków, by je zmniejszyć, darmowe narzędzia Apple i czego nie usunie żadna aplikacja.' },
  'pt-BR': { title: 'O que são os Dados do Sistema no iPhone e como reduzi-los?', description: 'Dados do Sistema: caches, registros e atualizações do iOS. O que há neles, 5 passos para reduzi-los, ferramentas grátis da Apple e o que nenhum app limpa.' },
  ru: { title: 'Что такое «Системные данные» на iPhone и как их уменьшить?', description: '«Системные данные» — кэши, журналы и обновления iOS. Что в них, 5 шагов к уменьшению, бесплатные инструменты Apple и что не очистит ни одно приложение.' },
  tr: { title: 'iPhone\'da Sistem Verileri nedir ve nasıl küçültülür?', description: 'Sistem Verileri: iOS önbellekleri, günlükleri ve güncellemeleri. İçeriği, küçülten 5 adım, Apple\'ın ücretsiz araçları ve hiçbir uygulamanın silemedikleri.' },
  id: { title: 'Apa itu Data Sistem di iPhone, dan cara mengecilkannya?', description: 'Data Sistem itu cache, log, file pembaruan iOS. Lihat isinya, lima langkah mengecilkannya, alat gratis Apple, dan yang tak bisa dihapus aplikasi mana pun.' },
  vi: { title: 'Dữ liệu hệ thống trên iPhone là gì và cách thu nhỏ?', description: 'Dữ liệu hệ thống là bộ nhớ đệm, nhật ký, tệp cập nhật iOS. Xem nó chứa gì, năm bước thu nhỏ, công cụ miễn phí của Apple và thứ không ứng dụng nào xóa được.' },
  hi: { title: 'iPhone पर सिस्टम डेटा क्या है, और इसे कैसे घटाएँ?', description: 'सिस्टम डेटा यानी iOS के कैश, लॉग और अपडेट फ़ाइलें। इसमें क्या है, घटाने के पाँच स्टेप, Apple के मुफ़्त स्टोरेज टूल्स, और वह जो कोई ऐप साफ़ नहीं कर सकता।' },
  ja: { title: 'iPhoneの「システムデータ」とは？減らす方法は？', description: '「システムデータ」はiOSのキャッシュ、ログ、アップデートファイルです。中身、減らすための5つの手順、Appleの無料ストレージツール、どのアプリにも消去できないものを解説。' },
  ko: { title: 'iPhone 시스템 데이터란? 어떻게 줄일까요?', description: '시스템 데이터는 iOS의 캐시, 로그, 업데이트 파일입니다. 무엇이 들어 있는지, 줄이는 5단계, Apple의 무료 저장 공간 도구, 어떤 앱도 지울 수 없는 것을 확인하세요.' },
  'zh-Hans': { title: 'iPhone 上的“系统数据”是什么？如何减小？', description: '“系统数据”是 iOS 的缓存、日志和更新文件。了解其中内容、减小它的五个步骤、Apple 的免费储存工具，以及任何 App 都无法清除的部分。' },
  'zh-Hant': { title: 'iPhone 上的「系統資料」是什麼？要怎麼縮小？', description: '「系統資料」是 iOS 的快取、記錄檔和更新檔。了解其中內容、縮小它的五個步驟、Apple 的免費儲存空間工具，以及任何 App 都無法清除的部分。' },
  fa: { title: '«داده‌های سیستم» در iPhone چیست و چطور کمش کنیم؟', description: '«داده‌های سیستم» حافظهٔ پنهان، گزارش‌ها و فایل‌های به‌روزرسانی iOS است. محتوایش، پنج قدم برای کوچک کردنش، ابزارهای رایگان Apple و آنچه هیچ اپی پاک نمی‌کند.' },
  ur: { title: 'iPhone پر “سسٹم ڈیٹا” کیا ہے، اور اسے کیسے کم کریں؟', description: '“سسٹم ڈیٹا” iOS کا کیش، لاگز اور اپ ڈیٹ فائلیں ہیں۔ اس میں کیا ہے، اسے کم کرنے کے پانچ قدم، Apple کے مفت اسٹوریج ٹولز، اور وہ جو کوئی ایپ صاف نہیں کر سکتی۔' },
  ckb: { title: '«داتای سیستەم» لە iPhone چییە، و چۆن بچووکی بکەیتەوە؟', description: '«داتای سیستەم» کاش و تۆمار و فایلی نوێکردنەوەی iOS ـە. ناوەڕۆکەکەی، پێنج هەنگاوی بچووککردنەوە، ئامرازە بەخۆڕاییەکانی Apple و ئەوەی هیچ ئەپێک پاکی ناکاتەوە.' },
};
