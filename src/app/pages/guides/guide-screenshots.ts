import { ChangeDetectionStrategy, Component } from '@angular/core';
import { GuideKitComponent, registerGuide } from './guide-kit';
import type { Guide } from './guide-kit.model';
import { SCREENSHOTS_COPY } from '../../core/seo/copy/guide-screenshots';

/**
 * Guide: screenshots, bursts and blurry photos. Answers the "shots" questions in
 * docs/studies/aeo/questions.json. App facts (Dev): the Screenshots screen covers iOS-tagged
 * screenshots only (screen recordings live in Large Videos), groups them on the device into
 * Codes & QR / Receipts / Old (over 90 days) / Other, nothing is preselected; Blurry Photos checks
 * edge sharpness on the device; Burst Photos keeps the shot iOS itself picked and preselects the rest.
 */
const G: Guide = {
  slug: 'screenshots',
  path: 'guides/delete-screenshots',
  updated: '2026-12-07',
  crumb: { ar: 'السكرينشوت والضبابية', en: 'Screenshots and blurry photos' },
  h1: { ar: 'كيف تحذف السكرينشوت والصور المتتابعة والضبابية من الآيفون', en: 'How to delete screenshots, bursts and blurry photos on iPhone' },
  read: { ar: '٥ دقائق قراءة', en: '5 min read' },
  answer: {
    ar: 'تطبيق الصور يجمع لقطات الشاشة في ألبوم «لقطات شاشة» ضمن «أنواع الوسائط»، فتحددها هناك وتحذفها، لكنه لا يفرّق بين لقطة فيها رمز أو فاتورة تحتاجها ولقطة نسيتها منذ أشهر. الصور المتتابعة تختار منها اللقطة التي تريدها وتحذف الباقي، والضبابية لا يجمعها تطبيق الصور أصلًا. يفرز CleanSpace السكرينشوت على جهازك إلى رموز وفواتير وقديمة وأخرى، ويجمع الصور المتتابعة والضبابية في فئات خاصة، فتحذف بثقة. بعدها أفرغ «المحذوفة مؤخرًا».',
    en: 'The Photos app gathers screenshots in the Screenshots album under Media Types, where you can select and delete them, but it can’t tell a screenshot with a code or receipt you need from one you forgot months ago. With bursts you keep the shot you want and delete the rest, and Photos doesn’t gather blurry photos at all. CleanSpace sorts screenshots on your device into codes, receipts, old and other, and puts bursts and blurry photos in their own categories, so you delete with confidence. Then empty Recently Deleted.',
  },
  sections: [
    {
      id: 's1', h: { ar: 'السكرينشوت في تطبيق الصور', en: 'Screenshots in the Photos app' },
      blocks: [
        { t: 'steps', items: [
          { ar: 'افتح تطبيق الصور وانزل إلى «أنواع الوسائط»، ثم اضغط «لقطات شاشة».', en: 'Open the Photos app, scroll down to Media Types, then tap Screenshots.' },
          { ar: 'اضغط «تحديد»، ثم اسحب إصبعك فوق الصور لتحديد كثير منها مرة واحدة.', en: 'Tap Select, then drag your finger across the photos to select many at once.' },
          { ar: 'اضغط زر الحذف. تنتقل الصور إلى «المحذوفة مؤخرًا».', en: 'Tap the delete button. The photos move to Recently Deleted.' },
        ] },
        { t: 'path', parts: [{ ar: 'الصور', en: 'Photos' }, { ar: 'أنواع الوسائط', en: 'Media Types' }, { ar: 'لقطات شاشة', en: 'Screenshots' }] },
        { t: 'note', x: { ar: 'تسجيلات الشاشة ليست سكرينشوت: تجدها في «تسجيلات الشاشة» ضمن «أنواع الوسائط»، وهي فيديو قد يكون حجمه كبيرًا.', en: 'Screen recordings aren’t screenshots: you’ll find them under Screen Recordings in Media Types, and they’re video that can be large.' } },
      ],
    },
    {
      id: 's2', h: { ar: 'فرز السكرينشوت مع CleanSpace', en: 'Sorting screenshots with CleanSpace' },
      blocks: [
        { t: 'p', x: { ar: 'يقرأ CleanSpace النص داخل لقطات الشاشة على جهازك، دون رفعها، ثم يفرزها في مجموعات تسهّل القرار:', en: 'CleanSpace reads the text inside screenshots on your device, without uploading them, then sorts them into groups that make the decision easy:' } },
        { t: 'cards', cards: [
          { icon: 'square.grid.2x2.fill', color: 'var(--c-blue)', h: { ar: 'رموز QR والأكواد', en: 'Codes & QR' }, p: { ar: 'رموز دخول وتذاكر وأكواد خصم. راجعها قبل الحذف.', en: 'Sign-in codes, tickets and discount codes. Review them before deleting.' } },
          { icon: 'doc.fill', color: 'var(--c-green)', h: { ar: 'إيصالات وفواتير', en: 'Receipts' }, p: { ar: 'فواتير وتحويلات. احتفظ بما تحتاجه واحذف الباقي.', en: 'Bills and transfers. Keep what you need and delete the rest.' } },
          { icon: 'clock.arrow.circlepath', color: 'var(--c-orange)', h: { ar: 'قديمة', en: 'Old' }, p: { ar: 'لقطات عمرها أكثر من ٩٠ يومًا، وغالبًا لم تعد تحتاجها.', en: 'Screenshots older than 90 days, which you usually no longer need.' } },
          { icon: 'photo.stack.fill', color: 'var(--c-purple)', h: { ar: 'أخرى', en: 'Other' }, p: { ar: 'كل ما تبقى، مرتبة بالتاريخ لتمر عليها بسرعة.', en: 'Everything else, sorted by date so you can go through them fast.' } },
        ] },
        { t: 'steps', items: [
          { ar: 'من الرئيسية افتح «لقطات الشاشة»، واختر مجموعة من «التصنيف والترتيب».', en: 'From Home open Screenshots, and pick a group from Filter & sort.' },
          { ar: 'لا يُحدَّد شيء مسبقًا: اضغط الصور التي تريد حذفها، أو حدّد يومًا كاملًا، أو «تحديد الكل».', en: 'Nothing is preselected: tap the photos you want to delete, select a whole day, or tap Select All.' },
          { ar: 'اضغط «حذف • توفير»، أو ضعها جانبًا للمراجعة لاحقًا دون حذف.', en: 'Tap Delete • free, or set them aside to review later without deleting.' },
        ] },
      ],
    },
    {
      id: 's3', h: { ar: 'الصور المتتابعة', en: 'Burst photos' },
      blocks: [
        { t: 'ways', ways: [
          { icon: 'gearshape.fill', h: { ar: 'بدون تطبيق', en: 'Without an app' }, p: { ar: 'افتح الصورة المتتابعة في تطبيق الصور، اضغط «تحديد»، اختر اللقطات التي تريدها، ثم اختر إبقاء ما حددته فقط.', en: 'Open the burst in Photos, tap Select, choose the shots you want, then Keep Only Favorites.' } },
          { app: true, h: { ar: 'مع CleanSpace', en: 'With CleanSpace' }, p: { ar: 'فئة «صور متتابعة» تجمع كل مجموعة، وتبقي اللقطة التي اختارها iOS نفسه وتحدد الباقي للحذف. أنت تراجع وتؤكد.', en: 'The Burst Photos category gathers each burst, keeps the shot iOS itself picked and selects the rest for deletion. You review and confirm.' } },
        ] },
      ],
    },
    {
      id: 's4', h: { ar: 'الصور الضبابية', en: 'Blurry photos' },
      blocks: [
        { t: 'p', x: { ar: 'تطبيق الصور لا يجمع الصور المهزوزة أو غير الواضحة. يفحص CleanSpace حدّة كل صورة على جهازك، ويعرض فئة «صور ضبابية» مرتبة من الأكثر ضبابية، ولا يحدد شيئًا للحذف وحده: القرار لك، لأن صورة غير واضحة قد تكون ذكرى عزيزة.', en: 'The Photos app doesn’t gather shaky or out-of-focus photos. CleanSpace checks each photo’s sharpness on your device and shows a Blurry Photos category, blurriest first, and selects nothing on its own: the call is yours, because a blurry photo can still be a precious memory.' } },
        { t: 'cta', h: { ar: 'اعرف كم سكرينشوت عندك', en: 'See how many screenshots you have' }, p: { ar: 'الفحص مجاني، وأول ١٠٠ ميغابايت من الحذف مجانًا بلا اشتراك.', en: 'The scan is free, and the first 100 MB of deleting is free with no subscription.' } },
      ],
    },
    {
      id: 's5', h: { ar: 'أفرغ «المحذوفة مؤخرًا»', en: 'Empty Recently Deleted' },
      blocks: [
        { t: 'p', x: { ar: 'ما تحذفه يبقى في ألبوم «المحذوفة مؤخرًا» ٣٠ يومًا، ولا تعود المساحة قبل ذلك. افتح الألبوم واضغط «حذف الكل» لتعود المساحة الآن.', en: 'What you delete stays in the Recently Deleted album for 30 days, and the space doesn’t come back before that. Open the album and tap Delete All to get the space back now.' } },
        { t: 'path', parts: [{ ar: 'الصور', en: 'Photos' }, { ar: 'أخرى', en: 'Utilities' }, { ar: 'المحذوفة مؤخرًا', en: 'Recently Deleted' }] },
      ],
    },
  ],
  faq: [
    { arQ: 'كيف أحذف كل السكرينشوت من الآيفون مرة واحدة؟', enQ: 'How do I delete all screenshots on iPhone at once?', arA: 'افتح الصور ‹ أنواع الوسائط ‹ لقطات شاشة، اضغط «تحديد» واسحب إصبعك فوق الصور، ثم احذفها. وفي CleanSpace تستطيع «تحديد الكل» داخل أي مجموعة.', enA: 'Open Photos › Media Types › Screenshots, tap Select and drag across the photos, then delete them. In CleanSpace you can use Select All inside any group.' },
    { arQ: 'كيف أحذف السكرينشوت القديمة فقط؟', enQ: 'How do I delete only old screenshots?', arA: 'في CleanSpace اختر مجموعة «قديمة»: لقطات عمرها أكثر من ٩٠ يومًا، فتراجعها وتحذفها معًا.', enA: 'In CleanSpace choose the Old group: screenshots older than 90 days, which you can review and delete together.' },
    { arQ: 'هل يحذف CleanSpace تسجيلات الشاشة؟', enQ: 'Does CleanSpace delete screen recordings?', arA: 'تسجيلات الشاشة فيديو، فتظهر مع الفيديوهات الكبيرة لا مع لقطات الشاشة.', enA: 'Screen recordings are video, so they show up with the large videos, not with screenshots.' },
    { arQ: 'كيف أحذف الصور المتتابعة وأبقي أفضل لقطة؟', enQ: 'How do I delete burst photos and keep the best shot?', arA: 'في تطبيق الصور افتح الصورة واضغط «تحديد» واختر ما تريد ثم أبقِ ما حددته فقط. وفي CleanSpace تبقى اللقطة التي اختارها iOS ويُحدَّد الباقي.', enA: 'In Photos open the burst, tap Select, choose what you want, then Keep Only Favorites. In CleanSpace the shot iOS picked stays and the rest are selected.' },
    { arQ: 'كيف أجد الصور الضبابية في الآيفون؟', enQ: 'How do I find blurry photos on iPhone?', arA: 'تطبيق الصور لا يجمعها. CleanSpace يفحص حدّة الصور على جهازك ويعرضها في فئة «صور ضبابية» من الأكثر ضبابية.', enA: 'The Photos app doesn’t gather them. CleanSpace checks photos’ sharpness on your device and lists them in Blurry Photos, blurriest first.' },
    { arQ: 'هل يقرأ CleanSpace صوري على الإنترنت؟', enQ: 'Does CleanSpace read my photos online?', arA: 'لا. قراءة النص والفحص يتمّان على جهازك بالكامل، ولا تُرفع أي صورة.', enA: 'No. Reading text and scanning happen entirely on your device, and no photo is uploaded.' },
  ],
  related: [
    { to: '/guides/delete-duplicate-photos', icon: 'doc.text.magnifyingglass', h: { ar: 'كيف تحذف الصور المكررة والمتشابهة من الآيفون', en: 'How to delete duplicate and similar photos on iPhone' }, more: { ar: 'اقرأ الدليل', en: 'Read the guide' } },
    { to: '/guides/whatsapp-storage', icon: 'doc.text.magnifyingglass', h: { ar: 'واتساب يملأ ذاكرة الآيفون؟ هكذا تحذف صوره وتوقف حفظها', en: 'WhatsApp filling up your iPhone? How to delete its photos and stop saving them' }, more: { ar: 'اقرأ الدليل', en: 'Read the guide' } },
    { to: '/guides/iphone-storage-full', icon: 'doc.text.magnifyingglass', h: { ar: 'ذاكرة الآيفون ممتلئة؟ هكذا تحرّر المساحة بدون iCloud', en: 'iPhone storage full? How to free up space without iCloud' }, more: { ar: 'اقرأ الدليل', en: 'Read the guide' } },
  ],
  side: { h: { ar: 'افرز لقطات الشاشة', en: 'Sort your screenshots' }, p: { ar: 'افحص جهازك مجانًا قبل أن تحذف أي شيء.', en: 'Scan your iPhone for free before you delete anything.' } },
  copy: SCREENSHOTS_COPY,
};

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-guide-screenshots',
  imports: [GuideKitComponent],
  template: '<app-guide-kit [g]="g" />',
})
export class GuideScreenshotsComponent {
  readonly g = G;
  constructor() {
    registerGuide(G);
  }
}
