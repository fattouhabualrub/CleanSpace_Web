import type { Lang } from '../../../services/i18n';
import type { PageCopy } from '../page-copy';

/**
 * Head copy of the hide photos guide (/guides/hide-photos) in every locale, same budget as PAGE_COPY (title ≤ 60,
 * description ≤ 155). The page registers it with SeoService, so it ships in that page's chunk.
 */
export const HIDE_PHOTOS_COPY: Readonly<Record<Lang, PageCopy>> = {
  en: { title: 'How to hide and lock photos on iPhone', description: 'Use the Hidden album, locked with Face ID, or a vault with its own passcode that keeps photos on your iPhone only. The difference, step by step.' },
  ar: { title: 'كيف تخفي الصور وتقفلها على الآيفون', description: 'استخدم ألبوم «المخفية» المقفل ببصمة الوجه، أو خزنة برمز خاص تبقي الصور على جوالك فقط. الفرق بينهما، خطوة بخطوة.' },
  de: { title: 'So versteckst und sperrst du Fotos auf dem iPhone', description: 'Nutze das Album „Ausgeblendet“ mit Face ID oder einen Tresor mit eigenem Code, der Fotos nur auf dem iPhone behält. Der Unterschied, Schritt für Schritt.' },
  es: { title: 'Cómo ocultar y bloquear fotos en el iPhone', description: 'Usa el álbum «Oculto», bloqueado con Face ID, o una bóveda con su propio código que guarda las fotos solo en tu iPhone. La diferencia, paso a paso.' },
  fr: { title: 'Comment masquer et verrouiller des photos sur l’iPhone', description: 'L’album « Masquées », verrouillé par Face ID, ou un coffre-fort avec son propre code qui garde les photos sur votre iPhone : la différence, pas à pas.' },
  it: { title: 'Come nascondere e bloccare le foto su iPhone', description: 'Usa l’album Nascosti, bloccato con Face ID, o una cassaforte con un proprio codice che tiene le foto solo sull’iPhone. La differenza, passo passo.' },
  nl: { title: 'Zo verberg en vergrendel je foto\'s op je iPhone', description: 'Gebruik het album Verborgen, vergrendeld met Face ID, of een kluis met een eigen code die foto\'s alleen op je iPhone houdt. Het verschil, stap voor stap.' },
  pl: { title: 'Jak ukryć i zablokować zdjęcia na iPhonie', description: 'Użyj albumu Ukryte, blokowanego Face ID, albo sejfu z własnym kodem, który trzyma zdjęcia tylko na iPhonie. Różnica krok po kroku.' },
  'pt-BR': { title: 'Como ocultar e bloquear fotos no iPhone', description: 'Use o álbum Ocultos, trancado com Face ID, ou um cofre com código próprio que mantém as fotos só no seu iPhone. A diferença, passo a passo.' },
  ru: { title: 'Как скрыть фото на iPhone и защитить их паролем', description: 'Альбом «Скрытые» с Face ID или хранилище со своим код-паролем, где фото есть только на вашем iPhone. Чем они отличаются — шаг за шагом.' },
  tr: { title: 'iPhone\'da fotoğraflar nasıl gizlenir ve kilitlenir', description: 'Face ID ile kilitlenen Gizlenmiş albümünü ya da fotoğrafları yalnızca iPhone\'unuzda tutan, kendi parolası olan bir kasayı kullanın. Farkı adım adım.' },
  id: { title: 'Cara menyembunyikan dan mengunci foto di iPhone', description: 'Pakai album Disembunyikan yang dikunci Face ID, atau brankas berkode sandi sendiri yang menyimpan foto hanya di iPhone-mu. Bedanya, langkah demi langkah.' },
  vi: { title: 'Cách ẩn và khóa ảnh trên iPhone', description: 'Dùng album Bị ẩn khóa bằng Face ID, hoặc một két có mật mã riêng giữ ảnh chỉ trên iPhone của bạn. Khác biệt giữa hai cách, từng bước một.' },
  hi: { title: 'iPhone पर तस्वीरें कैसे छिपाएँ और लॉक करें', description: 'Face ID से लॉक “छिपाया गया” एल्बम इस्तेमाल करें, या अपने पासकोड वाला वॉल्ट जो तस्वीरें सिर्फ़ आपके iPhone पर रखता है। दोनों का फ़र्क़, स्टेप-बाय-स्टेप।' },
  ja: { title: 'iPhoneで写真を非表示にしてロックする方法', description: 'Face IDでロックされる「非表示」アルバムか、写真をiPhone内だけに保管する独自のパスコード付きの金庫か。その違いを手順とともに解説します。' },
  ko: { title: 'iPhone에서 사진을 가리고 잠그는 방법', description: 'Face ID로 잠기는 ‘가려진 항목’ 앨범, 또는 자체 암호로 사진을 iPhone에만 보관하는 비밀 보관함. 두 방법의 차이를 단계별로 알아보세요.' },
  'zh-Hans': { title: '如何在 iPhone 上隐藏并锁定照片', description: '使用由面容 ID 锁定的“已隐藏”相簿，或使用有独立密码、只把照片保存在 iPhone 上的保险箱。逐步说明两者的区别。' },
  'zh-Hant': { title: '如何在 iPhone 上隱藏並鎖定照片', description: '使用以 Face ID 鎖定的「已隱藏」相簿，或使用有獨立密碼、只把照片存放在 iPhone 上的保險箱。逐步說明兩者的差別。' },
  fa: { title: 'چطور عکس‌ها را در iPhone پنهان و قفل کنیم', description: 'از آلبوم «پنهان» که با Face ID قفل می‌شود استفاده کنید، یا گاوصندوقی با رمز مخصوص خودش که عکس‌ها را فقط روی iPhone شما نگه می‌دارد. تفاوتشان، گام‌به‌گام.' },
  ur: { title: 'iPhone پر تصاویر کیسے چھپائیں اور لاک کریں', description: 'Face ID سے مقفل “پوشیدہ” البم استعمال کریں، یا اپنے پاس کوڈ والا والٹ جو تصاویر صرف آپ کے iPhone پر رکھتا ہے۔ دونوں میں فرق، مرحلہ وار۔' },
  ckb: { title: 'چۆن وێنەکان لە iPhone بشاریتەوە و دایانبخەیت', description: 'ئەلبومی «شاراوە»ی داخراو بە Face ID هەڵبژێرە، یان قاسەیەک بە ژمارەی نهێنیی خۆی کە وێنەکان تەنها لە iPhone ـەکەتدا هەڵدەگرێت. جیاوازییەکە هەنگاو بە هەنگاو.' },
};
