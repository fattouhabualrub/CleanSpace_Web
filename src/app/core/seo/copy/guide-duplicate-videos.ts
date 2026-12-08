import type { Lang } from '../../../services/i18n';
import type { PageCopy } from '../page-copy';

/**
 * Head copy of the duplicate videos guide (/guides/delete-duplicate-videos) in every locale, same budget as PAGE_COPY (title ≤ 60,
 * description ≤ 155). The page registers it with SeoService, so it ships in that page's chunk.
 */
export const DUPLICATE_VIDEOS_COPY: Readonly<Record<Lang, PageCopy>> = {
  en: { title: 'Delete duplicate videos on iPhone: Photos and CleanSpace', description: 'Find duplicate videos with the Duplicates album in Photos, then clear look-alike clips on your device with CleanSpace’s Similar Videos. Step by step.' },
  ar: { title: 'احذف الفيديوهات المكررة من الآيفون: الصور وCleanSpace', description: 'اعثر على الفيديوهات المكررة بألبوم «التكرارات» في تطبيق الصور، ثم احذف المقاطع المتشابهة على جهازك بقسم «فيديوهات متشابهة» في CleanSpace. خطوة بخطوة.' },
  de: { title: 'Doppelte Videos am iPhone löschen: Fotos und CleanSpace', description: 'Finde doppelte Videos mit dem Album „Duplikate“ in Fotos und lösche ähnliche Clips auf dem Gerät mit „Ähnliche Videos“ von CleanSpace. Schritt für Schritt.' },
  es: { title: 'Borrar vídeos duplicados en el iPhone: Fotos y CleanSpace', description: 'Encuentra vídeos duplicados con el álbum «Duplicados» de Fotos y borra clips parecidos en tu dispositivo con «Videos similares» de CleanSpace. Paso a paso.' },
  fr: { title: 'Supprimer vidéos en double sur iPhone : Photos et CleanSpace', description: 'Vidéos en double : l’album « Doublons » de Photos, puis « Vidéos similaires » de CleanSpace pour effacer les clips semblables sur l’appareil. Pas à pas.' },
  it: { title: 'Eliminare i video duplicati su iPhone: Foto e CleanSpace', description: 'Trova i video duplicati con l’album «Duplicati» di Foto, poi elimina le clip simili sul tuo dispositivo con «Video simili» di CleanSpace. Passo passo.' },
  nl: { title: 'Dubbele video\'s verwijderen op iPhone: Foto\'s en CleanSpace', description: 'Vind dubbele video\'s met \'Dubbele onderdelen\' in Foto\'s en wis gelijkende clips op je toestel met \'Gelijkende video\'s\' van CleanSpace. Stap voor stap.' },
  pl: { title: 'Usuń zduplikowane filmy z iPhone’a: Zdjęcia i CleanSpace', description: 'Znajdź zduplikowane filmy w albumie Duplikaty w Zdjęciach, a potem usuń podobne klipy na urządzeniu w sekcji Podobne wideo w CleanSpace. Krok po kroku.' },
  'pt-BR': { title: 'Apagar vídeos duplicados no iPhone: Fotos e CleanSpace', description: 'Encontre vídeos duplicados no álbum Duplicatas do app Fotos e depois apague clipes parecidos no aparelho com Vídeos parecidos do CleanSpace. Passo a passo.' },
  ru: { title: 'Как удалить дубликаты видео на iPhone: «Фото» и CleanSpace', description: 'Найдите дубликаты видео в альбоме «Дубликаты» в «Фото», затем удалите похожие ролики на устройстве в разделе «Похожие видео» в CleanSpace. Пошагово.' },
  tr: { title: 'iPhone\'da yinelenen video silme: Fotoğraflar ve CleanSpace', description: 'Yinelenen videoları Fotoğraflar\'daki Yinelenenler albümüyle bulun, benzer klipleri ise CleanSpace\'teki Benzer Videolar ile cihazınızda silin. Adım adım.' },
  id: { title: 'Hapus video duplikat di iPhone: Foto dan CleanSpace', description: 'Temukan video duplikat dengan album Duplikat di Foto, lalu bersihkan klip mirip di perangkatmu dengan Video Serupa dari CleanSpace. Langkah demi langkah.' },
  vi: { title: 'Xóa video trùng lặp trên iPhone: Ảnh và CleanSpace', description: 'Tìm video trùng lặp bằng album Mục trùng lặp trong Ảnh, rồi dọn các clip tương tự ngay trên máy với Video tương tự của CleanSpace. Hướng dẫn từng bước.' },
  hi: { title: 'iPhone से डुप्लिकेट वीडियो हटाएँ: तस्वीरें ऐप और CleanSpace', description: '“तस्वीरें” ऐप के “डुप्लिकेट” एल्बम से डुप्लिकेट वीडियो ढूँढें, फिर CleanSpace के “मिलते-जुलते वीडियो” से डिवाइस पर ही एक जैसे क्लिप हटाएँ। स्टेप-बाय-स्टेप।' },
  ja: { title: 'iPhoneで重複した動画を削除する方法：「写真」とCleanSpace', description: '「写真」の「重複項目」アルバムで重複した動画を見つけ、CleanSpaceの「類似動画」でよく似たクリップを端末上で削除。手順を順に解説します。' },
  ko: { title: 'iPhone 중복 동영상 삭제: 사진 앱과 CleanSpace', description: '사진 앱의 ‘중복된 항목’ 앨범으로 중복 동영상을 찾은 다음, CleanSpace의 ‘유사한 비디오’로 비슷한 클립을 기기 안에서 정리하세요. 단계별 안내.' },
  'zh-Hans': { title: '删除 iPhone 上的重复视频：“照片”App 和 CleanSpace', description: '用“照片”中的“重复项目”相簿找出重复视频，再用 CleanSpace 的“相似视频”在你的设备上清除相似片段。分步说明。' },
  'zh-Hant': { title: '刪除 iPhone 上的重複影片：「照片」App 與 CleanSpace', description: '用「照片」中的「重複項目」相簿找出重複影片，再用 CleanSpace 的「相似影片」在你的裝置上清除相似片段。逐步說明。' },
  fa: { title: 'حذف ویدیوهای تکراری در iPhone: «عکس‌ها» و CleanSpace', description: 'ویدیوهای تکراری را با آلبوم «موارد تکراری» در «عکس‌ها» پیدا کنید و کلیپ‌های مشابه را با «ویدیوهای مشابه» در CleanSpace روی دستگاهتان پاک کنید. گام‌به‌گام.' },
  ur: { title: 'iPhone پر نقل ویڈیوز حذف کریں: “تصویر” ایپ اور CleanSpace', description: '“تصویر” ایپ کے “نقلیں” البم سے نقل ویڈیوز تلاش کریں، پھر CleanSpace کی “ملتی جلتی ویڈیوز” سے ملتے جلتے کلپس اپنے فون پر صاف کریں۔ مرحلہ وار۔' },
  ckb: { title: 'سڕینەوەی ڤیدیۆ دووبارەکان لە iPhone: «وێنەکان» و CleanSpace', description: 'ڤیدیۆ دووبارەکان بە ئەلبومی «دووبارەکان»ی «وێنەکان» بدۆزەرەوە و کلیپی لەیەکچوو بە «ڤیدیۆ لێکچووەکان»ی CleanSpace لەسەر ئامێرەکەت بسڕەوە. هەنگاو بە هەنگاو.' },
};
