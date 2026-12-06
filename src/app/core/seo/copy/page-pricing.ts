import type { Lang } from '../../../services/i18n';
import type { PageCopy } from '../page-copy';

/**
 * Head copy of the pricing page (/pricing) in every locale, same budget as PAGE_COPY (title ≤ 60,
 * description ≤ 155). The page registers it with SeoService, so it ships in that page's chunk.
 */
export const PRICING_COPY: Readonly<Record<Lang, PageCopy>> = {
  en: { title: 'CleanSpace pricing: what’s free and what needs Pro', description: 'The scan and your first 100 MB of deleting are free. See what Pro adds, the weekly, yearly and Lifetime plans, the 7-day trial, and how to cancel.' },
  ar: { title: 'أسعار CleanSpace: ما المجاني وما يحتاج Pro', description: 'الفحص وأول ١٠٠ ميغابايت من الحذف مجانًا. اعرف ما يضيفه Pro، والخطط الأسبوعية والسنوية و«مدى الحياة»، والتجربة المجانية، وكيف تلغي.' },
  de: { title: 'CleanSpace-Preise: was kostenlos ist und was Pro braucht', description: 'Scan und erste 100 MB Löschen sind kostenlos. Was Pro bietet, die Tarife Wöchentlich, Jährlich und Lebenslang, die 7-Tage-Testphase und wie du kündigst.' },
  es: { title: 'Precios de CleanSpace: qué es gratis y qué requiere Pro', description: 'El análisis y tus primeros 100 MB de borrado son gratis. Qué añade Pro, los planes semanal, anual y De por vida, la prueba de 7 días y cómo cancelar.' },
  fr: { title: 'Tarifs CleanSpace : ce qui est gratuit et ce qui demande Pro', description: 'Analyse et 100 premiers Mo de suppression gratuits. Ce qu’ajoute Pro, les formules hebdomadaire, annuelle et À vie, l’essai de 7 jours et la résiliation.' },
  it: { title: 'Prezzi di CleanSpace: cosa è gratis e cosa richiede Pro', description: 'Scansione e primi 100 MB di eliminazione gratis. Scopri cosa aggiunge Pro, i piani settimanale, annuale e A vita, la prova di 7 giorni e come disdire.' },
  nl: { title: 'Prijzen van CleanSpace: wat is gratis en wat vraagt Pro?', description: 'Scan en eerste 100 MB verwijderen zijn gratis. Zie wat Pro toevoegt, de abonnementen wekelijks, jaarlijks en Levenslang, de 7 proefdagen en hoe je opzegt.' },
  pl: { title: 'Cennik CleanSpace: co jest za darmo, a co wymaga Pro', description: 'Skanowanie i pierwsze 100 MB usuwania są za darmo. Zobacz, co daje Pro, plany tygodniowy, roczny i dożywotni, 7-dniowy okres próbny i jak anulować.' },
  'pt-BR': { title: 'Preços do CleanSpace: o que é grátis e o que precisa do Pro', description: 'A varredura e apagar os primeiros 100 MB são grátis. Veja o que o Pro inclui, os planos semanal, anual e Vitalício, o teste de 7 dias e como cancelar.' },
  ru: { title: 'Цены CleanSpace: что бесплатно, а что требует Pro', description: 'Сканирование и удаление первых 100 МБ бесплатны. Что даёт Pro, тарифы на неделю, год и «Навсегда», 7 дней бесплатно и как отменить подписку.' },
  tr: { title: 'CleanSpace fiyatları: neler ücretsiz, neler Pro gerektirir', description: 'Tarama ve ilk 100 MB\'lık silme ücretsizdir. Pro\'nun neler eklediğini, haftalık, yıllık ve Ömür boyu planları, 7 günlük denemeyi ve iptal yolunu görün.' },
  id: { title: 'Harga CleanSpace: apa yang gratis dan apa yang perlu Pro', description: 'Pemindaian dan 100 MB pertama penghapusan gratis. Lihat tambahan Pro, paket mingguan, tahunan, dan Seumur hidup, uji coba 7 hari, serta cara membatalkan.' },
  vi: { title: 'Bảng giá CleanSpace: miễn phí những gì và cần Pro cho gì', description: 'Quét và 100 MB xóa đầu tiên đều miễn phí. Xem Pro có thêm gì, các gói hàng tuần, hàng năm và Trọn đời, bản dùng thử 7 ngày và cách hủy.' },
  hi: { title: 'CleanSpace की क़ीमतें: क्या मुफ़्त है और किसके लिए Pro चाहिए', description: 'स्कैन और डिलीट करने के पहले 100 MB मुफ़्त हैं। देखें Pro में क्या जुड़ता है, साप्ताहिक, वार्षिक और आजीवन प्लान, 7 दिन का ट्रायल, और रद्द करने का तरीक़ा।' },
  ja: { title: 'CleanSpaceの料金：無料の範囲とProが必要な機能', description: 'スキャンと最初の100 MBの削除は無料。Proで追加される機能、週額・年額・買い切りプラン、7日間の無料トライアル、解約方法を確認できます。' },
  ko: { title: 'CleanSpace 가격: 무료 범위와 Pro가 필요한 기능', description: '스캔과 처음 100 MB 삭제는 무료입니다. Pro가 더해 주는 기능, 주간·연간·평생 이용 요금제, 7일 무료 체험, 취소 방법을 확인하세요.' },
  'zh-Hans': { title: 'CleanSpace 价格：哪些免费，哪些需要 Pro', description: '扫描和前 100 MB 的删除免费。了解 Pro 新增的功能，周付、年付和终身版方案，7 天试用，以及如何取消。' },
  'zh-Hant': { title: 'CleanSpace 價格：哪些免費，哪些需要 Pro', description: '掃描和前 100 MB 的刪除免費。了解 Pro 新增的功能，週付、年付和終身版方案，7 天試用，以及如何取消。' },
  fa: { title: 'قیمت CleanSpace: چه چیزی رایگان است و چه چیزی Pro می‌خواهد', description: 'اسکن و 100 MB اول حذف رایگان است. ببینید Pro چه اضافه می‌کند، پلن‌های هفتگی، سالانه و مادام‌العمر، دورهٔ آزمایشی 7 روزه و نحوهٔ لغو.' },
  ur: { title: 'CleanSpace کی قیمتیں: کیا مفت ہے اور کس کے لیے Pro چاہیے', description: 'اسکین اور حذف کرنے کے پہلے 100 MB مفت ہیں۔ دیکھیں Pro کیا شامل کرتا ہے، ہفتہ وار، سالانہ اور لائف ٹائم پلانز، 7 دن کی آزمائش، اور منسوخی کا طریقہ۔' },
  ckb: { title: 'نرخەکانی CleanSpace: چی بەخۆڕاییە و چی پێویستی بە Pro هەیە', description: 'پشکنین و یەکەم 100 MB ـی سڕینەوە بەخۆڕایین. ببینە Pro چی زیاد دەکات، پلانە هەفتانە و ساڵانە و هەتاهەتاییەکان، تاقیکردنەوەی 7 ڕۆژە، و چۆنیەتی هەڵوەشاندنەوە.' },
};
