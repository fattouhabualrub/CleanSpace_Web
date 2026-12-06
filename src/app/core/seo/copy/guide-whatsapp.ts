import type { Lang } from '../../../services/i18n';
import type { PageCopy } from '../page-copy';

/**
 * Head copy of the WhatsApp guide (/guides/whatsapp-storage) in every locale, same budget as PAGE_COPY (title ≤ 60,
 * description ≤ 155). The page registers it with SeoService, so it ships in that page's chunk
 * instead of the shell every visitor downloads.
 */
export const WHATSAPP_COPY: Readonly<Record<Lang, PageCopy>> = {
  en: { title: 'WhatsApp filling your iPhone? Delete photos, stop saving', description: 'Turn off Save to Photos, clear large media in Manage storage and clean the WhatsApp album in Photos. Step by step, plus what each one can and can’t delete.' },
  ar: { title: 'واتساب يملأ ذاكرة الآيفون؟ احذف صوره وأوقف حفظها', description: 'أطفئ «حفظ في الصور»، واحذف الوسائط الكبيرة من «إدارة مساحة التخزين»، ونظّف ألبوم واتساب في الصور. خطوة بخطوة، مع ما يحذفه كل مكان وما لا يحذفه.' },
  de: { title: 'WhatsApp füllt dein iPhone? Fotos löschen, Sichern stoppen', description: 'Schalte das Sichern in Fotos aus, lösche große Medien in WhatsApps Speicherverwaltung und räume das WhatsApp-Album in Fotos auf. Schritt für Schritt.' },
  es: { title: '¿WhatsApp llena tu iPhone? Borra fotos y deja de guardarlas', description: 'Desactiva el guardado en Fotos, borra los archivos grandes desde el almacenamiento de WhatsApp y limpia el álbum de WhatsApp en Fotos. Paso a paso.' },
  fr: { title: 'WhatsApp remplit votre iPhone ? Supprimez et stoppez', description: 'Désactivez l’enregistrement dans Photos, supprimez les gros médias depuis le stockage de WhatsApp et nettoyez l’album WhatsApp dans Photos. Pas à pas.' },
  it: { title: 'WhatsApp riempie l’iPhone? Elimina foto, stop al salvataggio', description: 'Disattiva il salvataggio in Foto, elimina i media pesanti dallo spazio di WhatsApp e pulisci l’album WhatsApp in Foto. Passo passo.' },
  nl: { title: 'WhatsApp vult je iPhone? Foto’s wissen en niet meer bewaren', description: 'Zet bewaren in Foto’s uit, wis grote media via de opslag van WhatsApp en ruim het WhatsApp-album in Foto’s op. Stap voor stap uitgelegd.' },
  pl: { title: 'WhatsApp zapełnia iPhone’a? Usuń zdjęcia i wyłącz zapis', description: 'Wyłącz zapisywanie w Zdjęciach, usuń duże multimedia w pamięci WhatsAppa i wyczyść album WhatsApp w Zdjęciach. Krok po kroku.' },
  'pt-BR': { title: 'WhatsApp enchendo o iPhone? Apague fotos e pare de salvar', description: 'Desative o salvamento no Fotos, apague mídias grandes no armazenamento do WhatsApp e limpe o álbum do WhatsApp no Fotos. Passo a passo.' },
  ru: { title: 'WhatsApp забил память iPhone? Удалите фото и отключите', description: 'Отключите сохранение в Фото, удалите крупные медиа в хранилище WhatsApp и очистите альбом WhatsApp в Фото. Пошаговая инструкция.' },
  tr: { title: 'WhatsApp iPhone’u dolduruyor mu? Fotoğrafları silin', description: 'Fotoğraflar’a kaydetmeyi kapatın, WhatsApp depolamasından büyük medyaları silin ve Fotoğraflar’daki WhatsApp albümünü temizleyin. Adım adım.' },
  id: { title: 'WhatsApp memenuhi iPhone? Hapus foto dan hentikan simpan', description: 'Matikan simpan ke Foto, hapus media besar di penyimpanan WhatsApp, dan bersihkan album WhatsApp di Foto. Langkah demi langkah.' },
  vi: { title: 'WhatsApp làm đầy iPhone? Xóa ảnh và ngừng lưu', description: 'Tắt lưu vào Ảnh, xóa tệp lớn trong dung lượng của WhatsApp và dọn album WhatsApp trong Ảnh. Hướng dẫn từng bước.' },
  hi: { title: 'WhatsApp से iPhone भर गया? फ़ोटो हटाएँ, सेव होना रोकें', description: 'तस्वीरों में सेव होना बंद करें, WhatsApp स्टोरेज से बड़ी मीडिया हटाएँ और तस्वीरें ऐप का WhatsApp एल्बम साफ़ करें। कदम दर कदम।' },
  ja: { title: 'WhatsAppでiPhoneがいっぱい？写真を削除し保存を止める', description: '写真への保存をオフにし、WhatsAppのストレージで大きなメディアを削除、写真アプリのWhatsAppアルバムも整理。手順を順に解説します。' },
  ko: { title: 'WhatsApp이 iPhone을 채우나요? 사진 삭제와 저장 끄기', description: '사진 저장을 끄고, WhatsApp 저장 공간에서 큰 미디어를 지우고, 사진 앱의 WhatsApp 앨범을 정리하세요. 단계별로 안내합니다.' },
  'zh-Hans': { title: 'WhatsApp 占满 iPhone？删除照片并停止保存', description: '关闭保存到照片，在 WhatsApp 存储空间中删除大文件，并清理“照片”中的 WhatsApp 相簿。一步步讲清楚。' },
  'zh-Hant': { title: 'WhatsApp 塞滿 iPhone？刪除照片並停止儲存', description: '關閉儲存到照片，在 WhatsApp 儲存空間中刪除大型檔案，並清理「照片」中的 WhatsApp 相簿。一步步說明。' },
  fa: { title: 'واتس‌اپ حافظه iPhone را پر کرده؟ عکس‌ها را پاک کنید', description: 'ذخیره در عکس‌ها را خاموش کنید، رسانه‌های بزرگ را از فضای ذخیره‌سازی واتس‌اپ پاک کنید و آلبوم واتس‌اپ را در عکس‌ها تمیز کنید. قدم به قدم.' },
  ur: { title: 'واٹس ایپ نے iPhone بھر دیا؟ تصویریں حذف کریں، محفوظ کرنا بند', description: 'تصاویر میں محفوظ کرنا بند کریں، واٹس ایپ اسٹوریج سے بڑی میڈیا حذف کریں اور تصویریں ایپ میں واٹس ایپ البم صاف کریں۔ قدم بہ قدم۔' },
  ckb: { title: 'واتسئاپ بیرگەی iPhone پڕ کردووە؟ وێنەکان بسڕەوە', description: 'پاشەکەوتکردن لە وێنەکان بکوژێنەوە، میدیا گەورەکان لە بیرگەی واتسئاپ بسڕەوە و ئەلبوومی واتسئاپ لە وێنەکان پاک بکەرەوە. هەنگاو بە هەنگاو.' },
};
