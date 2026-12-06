import type { Lang } from '../../../services/i18n';
import type { PageCopy } from '../page-copy';

/**
 * Head copy of the screenshots guide (/guides/delete-screenshots) in every locale, same budget as PAGE_COPY (title ≤ 60,
 * description ≤ 155). The page registers it with SeoService, so it ships in that page's chunk.
 */
export const SCREENSHOTS_COPY: Readonly<Record<Lang, PageCopy>> = {
  en: { title: 'Delete screenshots, bursts and blurry photos on iPhone', description: 'Find every screenshot in the Photos app, keep only the best shot of a burst, and clear blurry photos in bulk. Step by step, free to start.' },
  ar: { title: 'احذف السكرينشوت والصور المتتابعة والضبابية من الآيفون', description: 'اعثر على كل لقطات الشاشة في تطبيق الصور، واحتفظ بأفضل لقطة من الصور المتتابعة، واحذف الصور الضبابية دفعة واحدة. خطوة بخطوة ومجانًا للبدء.' },
  de: { title: 'Screenshots, Serienbilder, unscharfe Fotos am iPhone löschen', description: 'Finde alle Screenshots in der Fotos-App, behalte nur die beste Aufnahme einer Serie, lösche unscharfe Fotos gesammelt. Schritt für Schritt, gratis starten.' },
  es: { title: 'Borrar capturas, ráfagas y fotos borrosas en el iPhone', description: 'Encuentra todas las capturas en la app Fotos, quédate con la mejor toma de cada ráfaga y borra fotos borrosas en bloque. Paso a paso y gratis para empezar.' },
  fr: { title: 'Supprimer captures, rafales et photos floues sur l’iPhone', description: 'Trouvez chaque capture d’écran dans Photos, gardez le meilleur cliché d’une rafale, supprimez les photos floues en masse. Pas à pas, gratuit au départ.' },
  it: { title: 'Eliminare screenshot, raffiche e foto sfocate su iPhone', description: 'Trova ogni screenshot nell’app Foto, tieni solo lo scatto migliore di una raffica ed elimina in blocco le foto sfocate. Passo passo, gratis per iniziare.' },
  nl: { title: 'Schermafbeeldingen, bursts en wazige foto\'s wissen op iPhone', description: 'Vind elke schermafbeelding in de Foto\'s-app, houd alleen de beste opname van een burst en wis wazige foto\'s in bulk. Stap voor stap, gratis om te beginnen.' },
  pl: { title: 'Usuń zrzuty ekranu, serie i nieostre zdjęcia z iPhone’a', description: 'Znajdź każdy zrzut ekranu w aplikacji Zdjęcia, zachowaj najlepsze ujęcie z serii i usuń nieostre zdjęcia hurtem. Krok po kroku, na start za darmo.' },
  'pt-BR': { title: 'Apague capturas de tela, rajadas e fotos borradas no iPhone', description: 'Ache todas as capturas de tela no app Fotos, fique só com a melhor foto de cada rajada e limpe fotos borradas em massa. Passo a passo, grátis para começar.' },
  ru: { title: 'Как удалить скриншоты, серии и размытые фото на iPhone', description: 'Найдите все скриншоты в «Фото», оставьте лучший кадр из каждой серии и удалите размытые фото разом. Пошагово, начать можно бесплатно.' },
  tr: { title: 'iPhone\'da ekran görüntüsü, seri ve bulanık fotoğraf silme', description: 'Fotoğraflar\'daki tüm ekran görüntülerini bulun, seri çekimden yalnızca en iyi kareyi tutun, bulanık fotoğrafları toplu silin. Adım adım, ücretsiz başlayın.' },
  id: { title: 'Hapus tangkapan layar, foto beruntun & buram di iPhone', description: 'Temukan semua tangkapan layar di Foto, simpan hanya jepretan terbaik foto beruntun, dan hapus foto buram sekaligus. Langkah demi langkah, mulai gratis.' },
  vi: { title: 'Xóa ảnh chụp màn hình, ảnh liên tiếp và ảnh mờ trên iPhone', description: 'Tìm mọi ảnh chụp màn hình trong ứng dụng Ảnh, chỉ giữ tấm đẹp nhất trong loạt ảnh chụp liên tiếp và dọn ảnh mờ hàng loạt. Từng bước, bắt đầu miễn phí.' },
  hi: { title: 'iPhone पर स्क्रीनशॉट, बर्स्ट और धुंधली तस्वीरें हटाएँ', description: '“तस्वीरें” ऐप में हर स्क्रीनशॉट ढूँढें, बर्स्ट का सिर्फ़ सबसे अच्छा शॉट रखें, और धुंधली तस्वीरें एक साथ हटाएँ। स्टेप-बाय-स्टेप, शुरुआत मुफ़्त।' },
  ja: { title: 'iPhoneのスクリーンショット・連写・ぼやけた写真を削除', description: '「写真」アプリですべてのスクリーンショットを見つけ、連写はベストな1枚だけを残し、ぼやけた写真はまとめて削除。手順を解説し、無料で始められます。' },
  ko: { title: 'iPhone 스크린샷, 연속 촬영 사진, 흐린 사진 삭제하기', description: '사진 앱에서 모든 스크린샷을 찾고, 연속 촬영 사진은 가장 좋은 한 장만 남기고, 흐린 사진은 한꺼번에 정리하세요. 단계별 안내, 무료로 시작.' },
  'zh-Hans': { title: '删除 iPhone 上的截图、连拍和模糊照片', description: '在“照片”App 中找出所有截图，连拍只保留最好的一张，并批量清除模糊照片。分步说明，免费开始。' },
  'zh-Hant': { title: '刪除 iPhone 上的螢幕截圖、連拍和模糊照片', description: '在「照片」App 中找出所有螢幕截圖，連拍只保留最好的一張，並一次清除模糊照片。逐步說明，免費開始。' },
  fa: { title: 'حذف اسکرین‌شات‌ها، عکس‌های پشت‌سرهم و تار در iPhone', description: 'همهٔ اسکرین‌شات‌ها را در «عکس‌ها» پیدا کنید، از عکس‌های پشت‌سرهم فقط بهترین را نگه دارید و عکس‌های تار را یک‌جا پاک کنید. گام‌به‌گام و رایگان برای شروع.' },
  ur: { title: 'iPhone سے اسکرین شاٹس، برسٹ اور دھندلی تصاویر حذف کریں', description: '“تصویر” ایپ میں ہر اسکرین شاٹ ڈھونڈیں، برسٹ میں سے صرف بہترین شاٹ رکھیں، اور دھندلی تصاویر ایک ساتھ صاف کریں۔ مرحلہ وار، شروع کرنا مفت۔' },
  ckb: { title: 'سکرینشۆت و وێنە زنجیرەیی و ناڕوونەکان لە iPhone بسڕەوە', description: 'هەموو سکرینشۆتێک لە «وێنەکان» بدۆزەرەوە، لە زنجیرەوێنەکان تەنها باشترین بهێڵەوە، و وێنە ناڕوونەکان بە کۆمەڵ بسڕەوە. هەنگاو بە هەنگاو، دەستپێکردن بەخۆڕاییە.' },
};
