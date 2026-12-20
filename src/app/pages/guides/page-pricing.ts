import { ChangeDetectionStrategy, Component } from '@angular/core';
import { GuideKitComponent, registerGuide } from './guide-kit';
import type { Guide } from './guide-kit.model';
import { PRICING_COPY } from '../../core/seo/copy/page-pricing';

/**
 * Pricing page: what's free, what Pro adds, the plans, and how to cancel or restore. Answers the
 * "price" questions in docs/studies/aeo/questions.json. Facts from the app (2.1.0): the free tier is the
 * full scan plus 100 MB of deleting, deleting 10 contacts in all, and contact scans, backups and
 * restores; Pro-only = unlimited deleting, video compression, Live Photo conversion, contact merging,
 * adding to the vault (opening, viewing, saving back and deleting inside stay free) and the Speaker
 * Cleaner; Internet Speed is free;
 * cancel in Settings › Apple Account › Subscriptions; Restore Purchases in the app's Settings. Plan
 * wording and prices match the home page's pricing section (US prices, shown in the visitor's currency
 * inside the app).
 */
const G: Guide = {
  slug: 'pricing',
  path: 'pricing',
  parent: 'none',
  updated: '2026-12-20',
  crumb: { ar: 'الأسعار', en: 'Pricing' },
  h1: { ar: 'أسعار CleanSpace: ما المجاني وما يحتاج اشتراك Pro', en: 'CleanSpace pricing: what’s free and what needs Pro' },
  read: { ar: '٤ دقائق قراءة', en: '4 min read' },
  answer: {
    ar: 'تحميل CleanSpace مجاني، والفحص الكامل ونتائجه مجانية دائمًا، ومعها أول ١٠٠ ميغابايت من الحذف بلا أي اشتراك. اشتراك Pro يفتح الحذف بلا حدود، وضغط الفيديو، وتحويل الصور الحية إلى صور عادية، ودمج جهات الاتصال المكررة، وإضافة الصور إلى الخزنة، ومنظّف السماعة. الخطط: أسبوعية تبدأ بـ٧ أيام مجانًا، وسنوية، و«مدى الحياة» بدفعة واحدة بلا تجديد. يُدفع المبلغ عبر حساب Apple، ويمكنك الإلغاء في أي وقت من الإعدادات ‹ حساب Apple ‹ الاشتراكات.',
    en: 'CleanSpace is free to download, the full scan and its results are always free, and so is your first 100 MB of deleting, with no subscription. Pro unlocks unlimited deleting, video compression, turning Live Photos into regular photos, merging duplicate contacts, adding photos to the vault and the Speaker Cleaner. The plans: weekly, starting with 7 days free; yearly; and Lifetime, a one-time payment with no renewal. You pay through your Apple Account and can cancel anytime in Settings › Apple Account › Subscriptions.',
  },
  sections: [
    {
      id: 's1', h: { ar: 'ما المجاني؟', en: 'What’s free?' },
      blocks: [
        { t: 'cards', cards: [
          { icon: 'magnifyingglass', color: 'var(--c-blue)', h: { ar: 'الفحص الكامل', en: 'The full scan' }, p: { ar: 'المكرر والمتشابه والفيديوهات الكبيرة والسكرينشوت والضبابية، مع حجم كل فئة. دائمًا مجاني.', en: 'Duplicates, look-alikes, large videos, screenshots and blurry photos, with each category’s size. Always free.' } },
          { icon: 'trash.fill', color: 'var(--c-red)', h: { ar: 'أول ١٠٠ ميغابايت', en: 'Your first 100 MB' }, p: { ar: 'تحذف بها ما تريد من الصور والفيديو والملفات بلا اشتراك. «الوضع جانبًا للمراجعة» لا يُحسب منها.', en: 'Delete whatever photos, videos and files you like, no subscription. Setting items aside for review doesn’t count.' } },
          { icon: 'person.2.fill', color: 'var(--c-green)', h: { ar: 'جهات الاتصال', en: 'Contacts' }, p: { ar: 'الفحص والنسخ الاحتياطي والاستعادة مجانية، وكذلك حذف أول ١٠ جهات اتصال. الدمج يحتاج اشتراك Pro.', en: 'Scanning, backups and restoring are free, and so is deleting your first 10 contacts. Merging needs Pro.' } },
          { icon: 'speedometer', color: 'var(--c-teal)', h: { ar: 'سرعة الإنترنت', en: 'Internet Speed' }, p: { ar: 'اختبار السرعة مجاني بالكامل، بلا اشتراك وبلا إعلانات.', en: 'The speed test is completely free, with no subscription and no ads.' } },
        ] },
      ],
    },
    {
      id: 's2', h: { ar: 'المجاني مقابل Pro', en: 'Free vs Pro' },
      blocks: [
        { t: 'table', head: [{ ar: 'الميزة', en: 'Feature' }, { ar: 'مجاني', en: 'Free' }, { ar: 'Pro', en: 'Pro' }],
          rows: [
            { cells: [{ ar: 'الفحص والنتائج', en: 'Scan and results' }, '✓', '✓'] },
            { cells: [{ ar: 'الحذف', en: 'Deleting' }, { ar: 'حتى ١٠٠ ميغابايت', en: 'Up to 100 MB' }, { ar: 'بلا حدود', en: 'Unlimited' }] },
            { cells: [{ ar: 'ضغط الفيديو', en: 'Video compression' }, '—', '✓'] },
            { cells: [{ ar: 'تحويل الصور الحية', en: 'Live Photo conversion' }, '—', '✓'] },
            { cells: [{ ar: 'دمج جهات الاتصال المكررة', en: 'Merging duplicate contacts' }, { ar: 'الفحص والنسخ الاحتياطي', en: 'Scan and backups' }, '✓'] },
            { cells: [{ ar: 'حذف جهات الاتصال', en: 'Deleting contacts' }, { ar: 'أول ١٠', en: 'First 10' }, { ar: 'بلا حدود', en: 'Unlimited' }] },
            { cells: [{ ar: 'الخزنة', en: 'Vault' }, '—', '✓'] },
            { cells: [{ ar: 'منظّف السماعة', en: 'Speaker Cleaner' }, '—', '✓'] },
            { cells: [{ ar: 'سرعة الإنترنت', en: 'Internet Speed' }, '✓', '✓'] },
          ] },
      ],
    },
    {
      id: 's3', h: { ar: 'الخطط', en: 'The plans' },
      blocks: [
        { t: 'table', head: [{ ar: 'الخطة', en: 'Plan' }, { ar: 'السعر', en: 'Price' }, { ar: 'ملاحظات', en: 'Notes' }],
          rows: [
            { cells: [{ ar: 'أسبوعي', en: 'Weekly' }, '$6.99', { ar: '٧ أيام مجانًا أولًا، تجربة واحدة لكل حساب Apple.', en: '7 days free first, one trial per Apple Account.' }] },
            { cells: [{ ar: 'سنوي', en: 'Yearly' }, '$19.99', { ar: 'تظهر غالبًا كعرض خاص بخصم ٥٠٪ داخل التطبيق.', en: 'Usually offered as a special deal at 50% off inside the app.' }] },
            { cells: [{ ar: 'مدى الحياة', en: 'Lifetime' }, '$39.99', { ar: 'دفعة واحدة، بلا تجديد ولا اشتراك.', en: 'One payment, no renewal, no subscription.' }], ours: true },
          ],
          note: { ar: 'الأسعار بالدولار الأمريكي توضيحية، وتظهر بعملتك داخل التطبيق قبل أن تدفع. الخطتان الأسبوعية والسنوية تتجددان تلقائيًا ما لم يُوقف التجديد قبل ٢٤ ساعة من نهاية الفترة.', en: 'US dollar prices are illustrative and appear in your currency inside the app before you pay. The weekly and yearly plans renew automatically unless auto-renew is turned off at least 24 hours before the period ends.' } },
      ],
    },
    {
      id: 's4', h: { ar: 'كيف تلغي أو تستعيد اشتراكك', en: 'How to cancel or restore' },
      blocks: [
        { t: 'ways', ways: [
          { icon: 'xmark', h: { ar: 'الإلغاء', en: 'Cancel' }, p: { ar: 'من إعدادات الآيفون: اضغط اسمك ثم «الاشتراكات»، واختر CleanSpace وألغِ. يبقى Pro حتى نهاية الفترة المدفوعة.', en: 'In your iPhone’s Settings: tap your name, then Subscriptions, choose CleanSpace and cancel. Pro stays until the end of the paid period.' }, path: [{ ar: 'الإعدادات', en: 'Settings' }, { ar: 'حساب Apple', en: 'Apple Account' }, { ar: 'الاشتراكات', en: 'Subscriptions' }] },
          { icon: 'arrow.uturn.backward', h: { ar: 'الاستعادة', en: 'Restore' }, p: { ar: 'على جهاز جديد أو بعد إعادة التثبيت: افتح إعدادات CleanSpace واضغط «استعادة المشتريات» بنفس حساب Apple.', en: 'On a new device or after reinstalling: open CleanSpace’s Settings and tap Restore Purchases with the same Apple Account.' } },
        ] },
      ],
    },
    {
      id: 's5', h: { ar: 'أي خطة تناسبك؟', en: 'Which plan suits you?' },
      blocks: [
        { t: 'steps', items: [
          { ar: 'ابدأ مجانًا: افحص جهازك واحذف أول ١٠٠ ميغابايت لترى إن كان التطبيق يناسبك.', en: 'Start free: scan your phone and delete your first 100 MB to see if the app suits you.' },
          { ar: 'لتنظيف كبير مرة واحدة: جرّب الأسبوعي بأيامه السبعة المجانية، وألغِ قبل نهايتها إن لم تحتجه.', en: 'For one big clean-up: try weekly with its 7 free days, and cancel before they end if you don’t need it.' },
          { ar: 'إن كنت تنظّف جوالك باستمرار: «مدى الحياة» أوفر على المدى الطويل، بلا تجديد.', en: 'If you clean your phone regularly: Lifetime saves the most in the long run, with no renewal.' },
        ] },
        { t: 'cta', h: { ar: 'جرّب الفحص مجانًا', en: 'Try the scan for free' }, p: { ar: 'بلا حساب وبلا اشتراك. أول ١٠٠ ميغابايت من الحذف مجانًا.', en: 'No account, no subscription. Your first 100 MB of deleting is free.' } },
      ],
    },
  ],
  faq: [
    { arQ: 'هل CleanSpace مجاني؟', enQ: 'Is CleanSpace free?', arA: 'التحميل والفحص الكامل مجانيان، ومعهما أول ١٠٠ ميغابايت من الحذف. الحذف بلا حدود وبعض الميزات تحتاج اشتراك Pro.', enA: 'Downloading and the full scan are free, along with your first 100 MB of deleting. Unlimited deleting and some features need Pro.' },
    { arQ: 'ما الميزات المدفوعة في CleanSpace؟', enQ: 'Which CleanSpace features are paid?', arA: 'الحذف بعد أول ١٠٠ ميغابايت، وضغط الفيديو، وتحويل الصور الحية، ودمج جهات الاتصال، وحذف أكثر من ١٠ جهات اتصال، وإضافة الصور إلى الخزنة، ومنظّف السماعة.', enA: 'Deleting beyond your first 100 MB, video compression, Live Photo conversion, merging contacts, deleting more than 10 contacts, adding photos to the vault, and the Speaker Cleaner.' },
    { arQ: 'هل تتحول التجربة المجانية إلى اشتراك مدفوع؟', enQ: 'Does the free trial turn into a paid subscription?', arA: 'نعم، تتحول إلى اشتراك أسبوعي ما لم تلغِ قبل ٢٤ ساعة على الأقل من نهايتها. ويذكّرك التطبيق قبل انتهائها بيوم.', enA: 'Yes, it becomes a weekly subscription unless you cancel at least 24 hours before it ends. The app reminds you a day before it ends.' },
    { arQ: 'كيف ألغي اشتراك CleanSpace؟', enQ: 'How do I cancel my CleanSpace subscription?', arA: 'من الإعدادات ‹ حساب Apple ‹ الاشتراكات، اختر CleanSpace وألغِ. يبقى Pro حتى نهاية الفترة المدفوعة.', enA: 'In Settings › Apple Account › Subscriptions, choose CleanSpace and cancel. Pro stays until the end of the paid period.' },
    { arQ: 'هل خطة «مدى الحياة» دفعة واحدة؟', enQ: 'Is the Lifetime plan a one-time payment?', arA: 'نعم، تدفع مرة واحدة ولا تتجدد، وتبقى لك ميزات Pro على حساب Apple نفسه.', enA: 'Yes, you pay once and it never renews, and Pro stays yours on the same Apple Account.' },
    { arQ: 'هل أستعيد مشترياتي على جهاز جديد؟', enQ: 'Can I restore my purchase on a new device?', arA: 'نعم، افتح إعدادات CleanSpace واضغط «استعادة المشتريات» بنفس حساب Apple.', enA: 'Yes, open CleanSpace’s Settings and tap Restore Purchases with the same Apple Account.' },
  ],
  related: [
    { to: '/guides/cleanup-app-alternatives', icon: 'doc.text.magnifyingglass', h: { ar: 'أفضل تطبيق لتنظيف الآيفون؟ مقارنة صريحة', en: 'The best iPhone cleaner app? An honest comparison' }, more: { ar: 'اقرأ المقارنة', en: 'Read the comparison' } },
    { to: '/guides/delete-duplicate-photos', icon: 'doc.text.magnifyingglass', h: { ar: 'كيف تحذف الصور المكررة والمتشابهة من الآيفون', en: 'How to delete duplicate and similar photos on iPhone' }, more: { ar: 'اقرأ الدليل', en: 'Read the guide' } },
    { to: '/support', icon: 'bubble.left.and.text.bubble.right.fill', h: { ar: 'الدعم والأسئلة', en: 'Support and questions' }, more: { ar: 'صفحة الدعم', en: 'Support page' } },
  ],
  side: { h: { ar: 'ابدأ مجانًا', en: 'Start free' }, p: { ar: 'الفحص مجاني وأول ١٠٠ ميغابايت من الحذف بلا اشتراك.', en: 'The scan is free and your first 100 MB of deleting needs no subscription.' } },
  copy: PRICING_COPY,
};

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-page-pricing',
  imports: [GuideKitComponent],
  template: '<app-guide-kit [g]="g" />',
})
export class PagePricingComponent {
  readonly g = G;
  constructor() {
    registerGuide(G);
  }
}
