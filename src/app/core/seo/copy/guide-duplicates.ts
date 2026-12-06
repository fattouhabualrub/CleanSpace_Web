import type { Lang } from '../../../services/i18n';
import type { PageCopy } from '../page-copy';

/**
 * Head copy of the duplicate photos guide (/guides/delete-duplicate-photos) in every locale, same budget as PAGE_COPY (title ≤ 60,
 * description ≤ 155). The page registers it with SeoService, so it ships in that page's chunk
 * instead of the shell every visitor downloads.
 */
export const DUPLICATES_COPY: Readonly<Record<Lang, PageCopy>> = {
  en: { title: 'How to delete duplicate and similar photos on iPhone', description: 'Use the free Duplicates album in Photos, then clear the similar shots and WhatsApp copies it misses. Step by step, and how CleanSpace keeps the best one.' },
  ar: { title: 'كيف تحذف الصور المكررة والمتشابهة من الآيفون', description: 'استخدم ألبوم «التكرارات» المجاني في تطبيق الصور، ثم احذف اللقطات المتشابهة ونسخ واتساب التي يفوتها. خطوة بخطوة، وكيف يبقي CleanSpace الصورة الأفضل.' },
  de: { title: 'Doppelte und ähnliche Fotos auf dem iPhone löschen', description: 'Nutze das Gratis-Album „Duplikate“ in Fotos und lösche dann ähnliche Aufnahmen und WhatsApp-Kopien, die es übersieht. CleanSpace behält das beste Foto.' },
  es: { title: 'Cómo borrar fotos duplicadas y similares en el iPhone', description: 'Usa el álbum gratis «Duplicados» de Fotos y borra las fotos parecidas y copias de WhatsApp que se le escapan. Paso a paso, y CleanSpace guarda la mejor.' },
  fr: { title: 'Supprimer les photos en double et similaires sur iPhone', description: 'Utilisez l’album gratuit « Doublons » de Photos, puis effacez les photos similaires et copies WhatsApp qu’il oublie. CleanSpace garde la meilleure.' },
  it: { title: 'Come eliminare foto doppie e simili su iPhone', description: 'Usa l’album gratuito «Duplicati» di Foto, poi elimina gli scatti simili e le copie di WhatsApp che non trova. Passo passo; CleanSpace tiene la migliore.' },
  nl: { title: 'Dubbele en vergelijkbare foto’s verwijderen op je iPhone', description: 'Gebruik het gratis album ‘Dubbele onderdelen’ in Foto’s en wis dan lijkende foto’s en WhatsApp-kopieën die het mist. CleanSpace houdt de beste over.' },
  pl: { title: 'Jak usunąć duplikaty i podobne zdjęcia z iPhone’a', description: 'Użyj darmowego albumu „Duplikaty” w Zdjęciach, a potem usuń podobne ujęcia i kopie z WhatsAppa, których nie widzi. CleanSpace zostawi najlepsze.' },
  'pt-BR': { title: 'Como apagar fotos duplicadas e parecidas no iPhone', description: 'Use o álbum grátis “Duplicatas” do Fotos e apague as fotos parecidas e cópias do WhatsApp que ele deixa passar. Passo a passo: CleanSpace guarda a melhor.' },
  ru: { title: 'Как удалить дубликаты и похожие фото на iPhone', description: 'Используйте бесплатный альбом «Дубликаты» в Фото, затем удалите похожие снимки и копии из WhatsApp, которые он пропускает. CleanSpace оставит лучшее.' },
  tr: { title: 'iPhone’da kopya ve benzer fotoğraflar nasıl silinir?', description: 'Fotoğraflar’daki ücretsiz Yinelenenler albümünü kullanın, sonra kaçırdığı benzer çekimleri ve WhatsApp kopyalarını silin. CleanSpace en iyisini saklar.' },
  id: { title: 'Cara menghapus foto duplikat dan mirip di iPhone', description: 'Pakai album Duplikat gratis di Foto, lalu hapus foto mirip dan salinan WhatsApp yang terlewat. Langkah demi langkah, dan CleanSpace menyimpan yang terbaik.' },
  vi: { title: 'Cách xóa ảnh trùng lặp và ảnh tương tự trên iPhone', description: 'Dùng album Mục trùng lặp miễn phí trong Ảnh, rồi xóa ảnh gần giống và bản sao WhatsApp mà album bỏ sót. Từng bước, và CleanSpace giữ lại ảnh đẹp nhất.' },
  hi: { title: 'iPhone से डुप्लिकेट और मिलती-जुलती फ़ोटो कैसे हटाएँ', description: 'तस्वीरें ऐप का मुफ़्त डुप्लिकेट एल्बम इस्तेमाल करें, फिर वे मिलती-जुलती फ़ोटो और WhatsApp कॉपी हटाएँ जो वह छोड़ देता है। CleanSpace बेस्ट फ़ोटो रखता है।' },
  ja: { title: 'iPhoneの重複写真と似た写真を削除する方法', description: '写真アプリの無料の「重複項目」アルバムを使い、そこに出ない似た写真やWhatsAppのコピーも削除。手順を順に解説し、CleanSpaceならベストの1枚を残せます。' },
  ko: { title: 'iPhone에서 중복 사진과 비슷한 사진 삭제하는 방법', description: '사진 앱의 무료 ‘중복된 항목’ 앨범을 쓰고, 앨범이 놓치는 비슷한 사진과 WhatsApp 사본도 지우세요. 단계별 안내와 함께 CleanSpace가 베스트 사진을 남겨 줍니다.' },
  'zh-Hans': { title: '如何删除 iPhone 上的重复照片和相似照片', description: '先用“照片”中免费的“重复项目”相簿，再删除它漏掉的相似照片和 WhatsApp 副本。一步步教你，以及 CleanSpace 如何保留最佳的一张。' },
  'zh-Hant': { title: '如何刪除 iPhone 上的重複照片和相似照片', description: '先用「照片」中免費的「重複項目」相簿，再刪除它漏掉的相似照片和 WhatsApp 副本。一步步教你，以及 CleanSpace 如何保留最佳的一張。' },
  fa: { title: 'چطور عکس‌های تکراری و مشابه را از iPhone حذف کنیم', description: 'از آلبوم رایگان «موارد تکراری» در عکس‌ها استفاده کنید، بعد عکس‌های مشابه و کپی‌های WhatsApp را که جا می‌اندازد حذف کنید. CleanSpace بهترین را نگه می‌دارد.' },
  ur: { title: 'iPhone سے نقل اور ملتی جلتی تصویریں کیسے حذف کریں', description: 'تصویریں ایپ کا مفت “نقلیں” البم استعمال کریں، پھر وہ ملتی جلتی تصویریں اور WhatsApp کاپیاں حذف کریں جو یہ چھوڑتا ہے۔ CleanSpace بہترین رکھتا ہے۔' },
  ckb: { title: 'چۆن وێنە دووبارە و هاوشێوەکان لە iPhone بسڕیتەوە', description: 'ئەلبوومی بێبەرامبەری «دووبارەکان» لە وێنەکان بەکاربهێنە، پاشان وێنە هاوشێوەکان و کۆپییەکانی WhatsApp بسڕەوە. CleanSpace باشترینەکە دەهێڵێتەوە.' },
};
