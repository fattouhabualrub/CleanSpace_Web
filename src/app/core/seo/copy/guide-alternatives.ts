import type { Lang } from '../../../services/i18n';
import type { PageCopy } from '../page-copy';

/**
 * Head copy of the cleaner apps comparison guide (/guides/cleanup-app-alternatives) in every locale, same budget as PAGE_COPY (title ≤ 60,
 * description ≤ 155). The page registers it with SeoService, so it ships in that page's chunk.
 */
export const ALTERNATIVES_COPY: Readonly<Record<Lang, PageCopy>> = {
  en: { title: 'Best iPhone cleaner app? An honest comparison', description: 'CleanSpace, Cleanup, Cleaner Kit and Apple’s Photos app side by side: features, free limits, prices and privacy labels. Dated and sourced.' },
  ar: { title: 'أفضل تطبيق لتنظيف الآيفون؟ مقارنة صريحة', description: 'CleanSpace وCleanup وCleaner Kit وتطبيق الصور من آبل جنبًا إلى جنب: الميزات، وحدود المجاني، والأسعار، وملصقات الخصوصية. بتاريخ ومصادر.' },
  de: { title: 'Beste Cleaner-App fürs iPhone? Ein ehrlicher Vergleich', description: 'CleanSpace, Cleanup, Cleaner Kit und Apples Fotos-App im Vergleich: Funktionen, Gratis-Limits, Preise und Datenschutz-Labels. Mit Datum und Quellen.' },
  es: { title: '¿La mejor app para limpiar el iPhone? Comparativa honesta', description: 'CleanSpace, Cleanup, Cleaner Kit y la app Fotos de Apple cara a cara: funciones, límites gratis, precios y etiquetas de privacidad. Con fecha y fuentes.' },
  fr: { title: 'Meilleure app de nettoyage iPhone ? Un comparatif honnête', description: 'CleanSpace, Cleanup, Cleaner Kit et l’app Photos d’Apple comparés : fonctions, limites gratuites, prix et étiquettes de confidentialité. Daté et sourcé.' },
  it: { title: 'Migliore app per pulire l’iPhone? Un confronto onesto', description: 'CleanSpace, Cleanup, Cleaner Kit e l’app Foto di Apple a confronto: funzioni, limiti gratuiti, prezzi ed etichette sulla privacy. Con data e fonti.' },
  nl: { title: 'Beste opruimapp voor de iPhone? Een eerlijke vergelijking', description: 'CleanSpace, Cleanup, Cleaner Kit en de Foto\'s-app van Apple naast elkaar: functies, gratis limieten, prijzen en privacylabels. Met datum en bronnen.' },
  pl: { title: 'Najlepsza aplikacja czyszcząca iPhone’a? Uczciwe porównanie', description: 'CleanSpace, Cleanup, Cleaner Kit i aplikacja Zdjęcia od Apple obok siebie: funkcje, darmowe limity, ceny i etykiety prywatności. Z datą i źródłami.' },
  'pt-BR': { title: 'Melhor app de limpeza para iPhone? Uma comparação honesta', description: 'CleanSpace, Cleanup, Cleaner Kit e o app Fotos da Apple lado a lado: recursos, limites grátis, preços e rótulos de privacidade. Com data e fontes.' },
  ru: { title: 'Лучшее приложение для очистки iPhone? Честное сравнение', description: 'CleanSpace, Cleanup, Cleaner Kit и «Фото» от Apple рядом: функции, бесплатные лимиты, цены и метки конфиденциальности. С датой и источниками.' },
  tr: { title: 'En iyi iPhone temizleme uygulaması? Dürüst bir karşılaştırma', description: 'CleanSpace, Cleanup, Cleaner Kit ve Apple\'ın Fotoğraflar\'ı yan yana: özellikler, ücretsiz sınırlar, fiyatlar ve gizlilik etiketleri. Tarihli ve kaynaklı.' },
  id: { title: 'Aplikasi pembersih iPhone terbaik? Perbandingan jujur', description: 'CleanSpace, Cleanup, Cleaner Kit, dan aplikasi Foto Apple berdampingan: fitur, batas gratis, harga, dan label privasi. Bertanggal dan bersumber.' },
  vi: { title: 'Ứng dụng dọn iPhone tốt nhất? So sánh thẳng thắn', description: 'CleanSpace, Cleanup, Cleaner Kit và ứng dụng Ảnh của Apple đặt cạnh nhau: tính năng, giới hạn miễn phí, giá và nhãn quyền riêng tư. Có ngày và nguồn.' },
  hi: { title: 'सबसे अच्छा iPhone क्लीनर ऐप? एक ईमानदार तुलना', description: 'CleanSpace, Cleanup, Cleaner Kit और Apple का “तस्वीरें” ऐप आमने-सामने: फ़ीचर, मुफ़्त सीमाएँ, क़ीमतें और गोपनीयता लेबल। तारीख़ और स्रोत के साथ।' },
  ja: { title: '最適なiPhoneクリーナーアプリは？正直な比較', description: 'CleanSpace、Cleanup、Cleaner Kit、Appleの「写真」アプリを並べて比較：機能、無料の範囲、価格、プライバシーラベル。日付と出典付き。' },
  ko: { title: '최고의 iPhone 정리 앱은? 솔직한 비교', description: 'CleanSpace, Cleanup, Cleaner Kit, Apple 사진 앱을 나란히 비교: 기능, 무료 한도, 가격, 개인정보 보호 레이블. 기준일과 출처 포함.' },
  'zh-Hans': { title: '最好的 iPhone 清理 App？一份坦诚的对比', description: 'CleanSpace、Cleanup、Cleaner Kit 与 Apple 的“照片”App 并排对比：功能、免费额度、价格和隐私标签。注明日期和来源。' },
  'zh-Hant': { title: '最好的 iPhone 清理 App？一份誠實的比較', description: 'CleanSpace、Cleanup、Cleaner Kit 與 Apple 的「照片」App 並列比較：功能、免費額度、價格和隱私權標籤。附日期與來源。' },
  fa: { title: 'بهترین برنامهٔ پاک‌سازی iPhone؟ یک مقایسهٔ صادقانه', description: 'CleanSpace، Cleanup، Cleaner Kit و برنامهٔ «عکس‌ها»ی Apple کنار هم: ویژگی‌ها، سقف استفادهٔ رایگان، قیمت‌ها و برچسب‌های حریم خصوصی. با تاریخ و منبع.' },
  ur: { title: 'iPhone صاف کرنے کی بہترین ایپ؟ ایک دیانتدار موازنہ', description: 'CleanSpace، Cleanup، Cleaner Kit اور Apple کی “تصویر” ایپ ساتھ ساتھ: خصوصیات، مفت حدیں، قیمتیں اور پرائیویسی لیبلز۔ تاریخ اور حوالوں کے ساتھ۔' },
  ckb: { title: 'باشترین ئەپی پاککردنەوەی iPhone؟ بەراوردێکی ڕاستگۆیانە', description: 'CleanSpace، Cleanup، Cleaner Kit و ئەپی «وێنەکان»ی Apple لە تەنیشت یەک: تایبەتمەندی، سنووری بەخۆڕایی، نرخ و نیشانەی پاراستنی زانیاری. بە بەروار و سەرچاوە.' },
};
