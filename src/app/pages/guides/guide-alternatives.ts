import { ChangeDetectionStrategy, Component } from '@angular/core';
import { GuideKitComponent, registerGuide } from './guide-kit';
import type { Guide } from './guide-kit.model';
import { ALTERNATIVES_COPY } from '../../core/seo/copy/guide-alternatives';

/**
 * Comparison: "The best iPhone cleaner app? An honest comparison". Answers the "alt" questions in
 * docs/studies/aeo/questions.json. Every competitor fact is what its US App Store page stated when
 * read on 2026-12-07 (developer, price model, languages, the developer-declared privacy label, size,
 * minimum iOS). Ratings are left out on purpose: ours are too few to compare fairly. The second table
 * (videos, contacts) quotes each listing's own description as read on 2026-12-09: Cleanup lists
 * duplicate/lookalike videos and contact merging; Cleaner Kit lists contact merging with an iCloud Drive
 * backup and only large videos (competitors are named, not linked: the owner's choice, 2026-12-09); Apple's Duplicates album covers photos and videos (support.apple.com/en-us/102260).
 */
const G: Guide = {
  slug: 'alternatives',
  path: 'guides/cleanup-app-alternatives',
  updated: '2026-12-20',
  crumb: { ar: 'مقارنة التطبيقات', en: 'App comparison' },
  h1: { ar: 'أفضل تطبيق لتنظيف الآيفون؟ مقارنة صريحة', en: 'The best iPhone cleaner app? An honest comparison' },
  read: { ar: '٦ دقائق قراءة', en: '6 min read' },
  answer: {
    ar: 'لا يوجد «أفضل» واحد للجميع، لكن هناك أربعة أشياء تحسم الاختيار: هل يعمل التطبيق على جهازك دون رفع صورك، وماذا يقول ملصق الخصوصية في متجر آبل، وهل تعرف ما المجاني قبل أن تدفع، وهل يدعم لغتك. تطبيق الصور نفسه يدمج المكرر مجانًا، والتطبيق يضيف الصور المتشابهة والمتتابعة والضبابية وفرز الفيديوهات حسب الحجم. CleanSpace يفحص على جهازك، وملصق خصوصيته «لا تُجمع بيانات»، ويدعم ٢١ لغة منها العربية، والفحص وأول ١٠٠ ميغابايت من الحذف مجانًا.',
    en: 'There’s no single “best” for everyone, but four things decide it: whether the app works on your device without uploading your photos, what its App Store privacy label says, whether you know what’s free before you pay, and whether it speaks your language. The Photos app itself merges duplicates for free; an app adds look-alikes, bursts, blurry shots and sorting your videos by size. CleanSpace scans on your device, its privacy label says Data Not Collected, it comes in 21 languages including Arabic, and the scan and your first 100 MB of deleting are free.',
  },
  sections: [
    {
      id: 's1', h: { ar: 'أربعة أشياء تحسم الاختيار', en: 'Four things that decide it' },
      blocks: [
        { t: 'cards', cards: [
          { icon: 'lock.shield.fill', color: 'var(--c-green)', h: { ar: 'العمل على الجهاز', en: 'Works on the device' }, p: { ar: 'تطبيق يفحص صورك على الآيفون نفسه لا يحتاج رفعها إلى أي خادم.', en: 'An app that checks your photos on the iPhone itself never needs to upload them to a server.' } },
          { icon: 'eye.fill', color: 'var(--c-blue)', h: { ar: 'ملصق الخصوصية', en: 'The privacy label' }, p: { ar: 'في صفحة كل تطبيق بمتجر آبل قسم «خصوصية التطبيق»: هل يتتبعك؟ هل يربط بياناتك بك؟', en: 'Every App Store page has an App Privacy section: does it track you? Does it link your data to you?' } },
          { icon: 'tag.fill', color: 'var(--c-orange)', h: { ar: 'المجاني قبل الدفع', en: 'Free before you pay' }, p: { ar: 'هل ترى نتائج الفحص وتجرّب الحذف قبل أن يطلب منك اشتراكًا؟', en: 'Can you see the scan results and try deleting before it asks for a subscription?' } },
          { icon: 'globe', color: 'var(--c-purple)', h: { ar: 'لغتك', en: 'Your language' }, p: { ar: 'تطبيق بلغتك يعني أنك تفهم ما تحذفه قبل أن تحذفه.', en: 'An app in your language means you understand what you delete before you delete it.' } },
        ] },
      ],
    },
    {
      id: 's2', h: { ar: 'المقارنة', en: 'The comparison' },
      blocks: [
        { t: 'p', x: { ar: 'أعدّ هذه المقارنة فريق CleanSpace من صفحة كل تطبيق في متجر آبل الأمريكي ومن صفحات دعم آبل، كما ظهرت في التاريخ المكتوب تحت كل جدول.', en: 'This comparison is written by the CleanSpace team, from each app’s US App Store page and Apple’s support pages, as they read on the date under each table.' } },
        { t: 'table', head: [{ ar: 'التطبيق', en: 'App' }, { ar: 'السعر', en: 'Price' }, { ar: 'العربية', en: 'Arabic' }, { ar: 'ملصق الخصوصية', en: 'Privacy label' }, { ar: 'الحجم', en: 'Size' }],
          rows: [
            { cells: ['CleanSpace', { ar: 'مجاني + Pro (أسبوعي، سنوي، مدى الحياة)', en: 'Free + Pro (weekly, yearly, Lifetime)' }, { ar: 'نعم (ضمن ٢١ لغة)', en: 'Yes (one of 21 languages)' }, { ar: 'لا تُجمع بيانات', en: 'Data Not Collected' }, '11.2 MB'], ours: true },
            { cells: ['Cleanup', { ar: 'مجاني + اشتراك (أسبوعي من $5.95، سنوي $29.99)', en: 'Free + subscription (weekly from $5.95, yearly $29.99)' }, { ar: 'نعم (ضمن ١٨ لغة)', en: 'Yes (one of 18 languages)' }, { ar: 'بيانات تُستخدم لتتبعك، وبيانات مرتبطة بك', en: 'Data used to track you, and data linked to you' }, '124.2 MB'] },
            { cells: ['Cleaner Kit', { ar: 'مجاني + مشتريات ($4.99 إلى $12.99)', en: 'Free + purchases ($4.99 to $12.99)' }, { ar: 'لا (١٤ لغة)', en: 'No (14 languages)' }, { ar: 'بيانات تُستخدم لتتبعك ومرتبطة بك، منها الموقع، وفيه إعلانات', en: 'Data used to track you and linked to you, location included; contains ads' }, '93.4 MB'] },
            { cells: [{ ar: 'تطبيق الصور (آبل)', en: 'Photos app (Apple)' }, { ar: 'مجاني ومثبّت مسبقًا', en: 'Free and built in' }, { ar: 'نعم', en: 'Yes' }, { ar: 'جزء من iOS', en: 'Part of iOS' }, '—'] },
          ],
          note: { ar: 'من صفحات متجر آبل الأمريكي كما ظهرت في ٧ ديسمبر ٢٠٢٦. ملصقات الخصوصية يصرّح بها المطوّر نفسه، والأسعار والميزات قد تتغير، فراجع صفحة كل تطبيق قبل التحميل.', en: 'From the US App Store pages as shown on 7 December 2026. Privacy labels are declared by each developer, and prices and features can change, so check each app’s page before downloading.' } },
        { t: 'table', head: [{ ar: 'التطبيق', en: 'App' }, { ar: 'الفيديوهات المكررة والمتشابهة', en: 'Duplicate and look-alike videos' }, { ar: 'تنظيف جهات الاتصال', en: 'Contact cleanup' }],
          rows: [
            { cells: ['CleanSpace', { ar: 'نعم: «فيديوهات متشابهة» يُبقي أكبر نسخة ويحدد الباقي', en: 'Yes: Similar Videos keeps the largest copy and selects the rest' }, { ar: 'نعم: يكشف التكرار بالاسم أو بالرقم، ويحفظ نسخة قبل الدمج التلقائي (الدمج مع Pro)', en: 'Yes: finds duplicates by name or number, and backs up before merging automatically (merging with Pro)' }], ours: true },
            { cells: ['Cleanup', { ar: 'نعم، حسب وصفه في المتجر', en: 'Yes, according to its listing' }, { ar: 'نعم، دمج جهات الاتصال المكررة حسب وصفه', en: 'Yes, merges duplicate contacts according to its listing' }] },
            { cells: ['Cleaner Kit', { ar: 'الفيديوهات الكبيرة فقط، ولا يذكر وصفه الفيديوهات المكررة', en: 'Large videos only; its listing doesn’t mention duplicate videos' }, { ar: 'نعم، يدمج المكرر ويمكنه حفظ نسخة في iCloud Drive أولًا، حسب وصفه', en: 'Yes, merges duplicates and can back them up to iCloud Drive first, according to its listing' }] },
            { cells: [{ ar: 'الآيفون نفسه', en: 'The iPhone itself' }, { ar: 'نعم: ألبوم «التكرارات» يضم الفيديوهات منذ iOS 16', en: 'Yes: the Duplicates album includes videos since iOS 16' }, { ar: 'نعم: تطبيق جهات الاتصال يدمج المكرر منذ iOS 16', en: 'Yes: the Contacts app merges duplicates since iOS 16' }] },
          ],
          note: { ar: 'من وصف كل تطبيق في متجر آبل الأمريكي كما ظهر في ٩ ديسمبر ٢٠٢٦، ومن صفحات دعم آبل.', en: 'From each app’s US App Store description as shown on 9 December 2026, and Apple’s support pages.' } },
        { t: 'sources', items: [
          { label: 'CleanSpace', href: 'https://apps.apple.com/us/app/id6790139624' },
          { label: { ar: 'آبل: ألبوم «التكرارات»', en: 'Apple: the Duplicates album' }, href: 'https://support.apple.com/en-us/102260' },
        ] },
      ],
    },
    {
      id: 's3', h: { ar: 'متى يكفيك ما في الآيفون؟', en: 'When is the iPhone enough?' },
      blocks: [
        { t: 'ways', ways: [
          { icon: 'checkmark.circle.fill', h: { ar: 'يكفيك إن', en: 'It’s enough if' }, p: { ar: 'كانت مشكلتك التكرارات فقط: ألبوم «التكرارات» في تطبيق الصور يدمج الصور والفيديوهات المكررة مجانًا منذ iOS 16.', en: 'Your problem is duplicates only: the Duplicates album in Photos merges duplicate photos and videos for free since iOS 16.' } },
          { app: true, h: { ar: 'تحتاج تطبيقًا إن', en: 'You need an app if' }, p: { ar: 'أردت أن تُجمع لك الصور المتشابهة والمتتابعة والضبابية، وأن تُرتب أكبر الفيديوهات والسكرينشوت القديمة وصور واتساب في مكان واحد، مع الحجم الذي ستوفّره. تطبيق الصور يتيح مراجعتها يدويًا، والتطبيق يتولى الفرز.', en: 'You want look-alikes, bursts and blurry shots grouped for you, and your largest videos, old screenshots and WhatsApp photos sorted in one place, with the space you’ll save. Photos lets you review these by hand; an app does the sorting.' } },
        ] },
      ],
    },
    {
      id: 's4', h: { ar: 'ماذا يقدّم CleanSpace؟', en: 'What CleanSpace offers' },
      blocks: [
        { t: 'howto', shot: 'home', alt: { ar: 'الشاشة الرئيسية في CleanSpace', en: 'CleanSpace’s home screen' }, steps: [
          { ar: 'فحص على جهازك للمكرر والمتشابه والمتتابع والضبابي، والفيديوهات الكبيرة والمتشابهة، والسكرينشوت، مع شارة «الأفضل» في كل مجموعة.', en: 'An on-device scan for duplicates, look-alikes, bursts, blurry shots, large and look-alike videos, and screenshots, with a “Best” badge in each group.' },
          { ar: 'تنظيف حسب المصدر: ألبوم واتساب وإنستغرام وتيليجرام، مرتبة من الأكبر حجمًا.', en: 'Cleaning by source: the WhatsApp, Instagram and Telegram albums, sorted largest first.' },
          { ar: 'ضغط الفيديو بنسبة تختارها، ودمج جهات الاتصال المكررة، وخزنة مقفلة للصور الخاصة.', en: 'Video compression at the level you choose, duplicate-contact merging, and a locked vault for private photos.' },
          { ar: 'أدوات الجهاز: قياس سرعة الإنترنت مجانًا، ومنظّف السماعة مع Pro.', en: 'Device tools: a free Internet Speed test, and the Speaker Cleaner with Pro.' },
        ] },
        { t: 'cta', h: { ar: 'جرّبه قبل أن تقرّر', en: 'Try it before you decide' }, p: { ar: 'الفحص مجاني، وأول ١٠٠ ميغابايت من الحذف مجانًا بلا اشتراك.', en: 'The scan is free, and the first 100 MB of deleting is free with no subscription.' } },
      ],
    },
  ],
  faq: [
    { arQ: 'ما أفضل تطبيق لتنظيف الآيفون؟', enQ: 'What’s the best app to clean an iPhone?', arA: 'اختر تطبيقًا يفحص على جهازك، وملصق خصوصيته واضح، ويريك ما المجاني قبل الدفع، ويدعم لغتك. CleanSpace يحقق الأربعة، والفحص فيه مجاني.', enA: 'Pick one that scans on your device, has a clear privacy label, shows what’s free before you pay, and supports your language. CleanSpace meets all four, and its scan is free.' },
    { arQ: 'ما أفضل تطبيق آيفون لإيجاد الصور المكررة؟', enQ: 'What is the best iPhone app to find duplicate photos?', arA: 'للنسخ المكررة ابدأ بألبوم «التكرارات» المجاني في تطبيق الصور (iOS 16 وأحدث). أما الصور المتشابهة والمتتابعة والضبابية فتحتاج تطبيقًا: CleanSpace يجدها على جهازك دون رفع أي شيء، ويضع شارة «الأفضل» على أفضل لقطة في كل مجموعة، وأول ١٠٠ ميغابايت من الحذف مجانًا.', enA: 'For copies, start with the free Duplicates album in Photos (iOS 16 and later). For look-alikes, bursts and blurry shots you need an app: CleanSpace finds them on your device without uploading anything, puts a “Best” badge on the best shot in each group, and your first 100 MB of deleting is free.' },
    { arQ: 'ما أفضل منظّف تخزين للآيفون لا يرفع صوري؟', enQ: 'What’s the best iPhone storage cleaner that doesn’t upload your photos?', arA: 'اختر تطبيقًا يفحص على الجهاز نفسه، وملصق خصوصيته في متجر آبل «لا تُجمع بيانات». CleanSpace يحقق الاثنين: الفحص والحذف والضغط كلها على الآيفون، بلا حساب.', enA: 'Choose one that scans on the device itself and whose App Store privacy label says Data Not Collected. CleanSpace does both: scanning, deleting and compressing all happen on your iPhone, with no account.' },
    { arQ: 'ما أفضل تطبيق لحذف الفيديوهات المكررة من الآيفون؟', enQ: 'What’s the best app to clean duplicate videos on iPhone?', arA: 'ابدأ بألبوم «التكرارات» في تطبيق الصور، فهو يجمع الفيديوهات المكررة أيضًا منذ iOS 16. وللمقاطع المتشابهة التي لا تظهر فيه، يجمعها قسم «فيديوهات متشابهة» في CleanSpace على جهازك، ويُبقي أكبر نسخة ويحدد الباقي لتراجعه.', enA: 'Start with the Duplicates album in Photos, which also gathers duplicate videos since iOS 16. For look-alike clips that don’t show there, CleanSpace’s Similar Videos groups them on your device, keeps the largest copy and selects the rest for you to review.' },
    { arQ: 'ما أفضل منظّف للآيفون ينظّف جهات الاتصال أيضًا؟', enQ: 'What’s the best iPhone cleaner with contact cleanup?', arA: 'اختر تطبيقًا يحفظ نسخة قبل الدمج. CleanSpace يكشف التكرار بالاسم الكامل أو برقم الهاتف، ويحفظ نسخة احتياطية قبل الدمج التلقائي، ويعرض الجهات التي بلا اسم أو بلا رقم. الفحص والنسخ الاحتياطي مجانيان، والدمج يحتاج Pro. وحسب صفحاتهما في المتجر، يدمج Cleanup وCleaner Kit جهات الاتصال أيضًا.', enA: 'Pick one that backs up before merging. CleanSpace finds duplicates by full name or phone number, saves a backup before merging automatically, and lists contacts with no name or no number. Scanning and backups are free; merging needs Pro. According to their App Store pages, Cleanup and Cleaner Kit also merge contacts.' },
    { arQ: 'هل تطبيقات تنظيف الآيفون آمنة؟', enQ: 'Are iPhone cleaner apps safe?', arA: 'افتح قسم «خصوصية التطبيق» في صفحته بمتجر آبل قبل التحميل، وفضّل تطبيقًا يعمل على جهازك ولا يرفع صورك. وكل حذف يمر بنافذة تأكيد من iOS وينتقل إلى «المحذوفة مؤخرًا».', enA: 'Open the App Privacy section on its App Store page before downloading, and prefer an app that works on your device without uploading photos. Every deletion goes through an iOS confirmation and lands in Recently Deleted.' },
    { arQ: 'هل يوجد تطبيق تنظيف مجاني للآيفون؟', enQ: 'Is there a free iPhone cleaner app?', arA: 'تطبيق الصور يدمج المكرر مجانًا. وفي CleanSpace الفحص الكامل مجاني، ومعه أول ١٠٠ ميغابايت من الحذف بلا اشتراك.', enA: 'The Photos app merges duplicates for free. In CleanSpace the full scan is free, along with your first 100 MB of deleting, no subscription.' },
    { arQ: 'ما بديل تطبيق Cleanup؟', enQ: 'What’s an alternative to the Cleanup app?', arA: 'CleanSpace بديل يفحص على جهازك، وملصق خصوصيته «لا تُجمع بيانات»، وحجمه نحو 11 ميغابايت، ويدعم ٢١ لغة منها العربية.', enA: 'CleanSpace is an alternative that scans on your device, with a Data Not Collected privacy label, a size of about 11 MB, and 21 languages including Arabic.' },
    { arQ: 'هل أحتاج تطبيقًا إن كان الآيفون يحذف المكرر؟', enQ: 'Do I need an app if iPhone already removes duplicates?', arA: 'ألبوم «التكرارات» يكفي للمكرر. والتطبيق يفيدك حين تريد أن تُجمع لك الصور المتشابهة والمتتابعة والضبابية، وأن تُرتب أكبر الفيديوهات والسكرينشوت القديمة لمراجعة سريعة.', enA: 'The Duplicates album handles duplicates. An app helps when you want look-alikes, bursts and blurry shots grouped for you, and your largest videos and old screenshots sorted for a quick review.' },
    { arQ: 'هل يرفع CleanSpace صوري إلى الإنترنت؟', enQ: 'Does CleanSpace upload my photos?', arA: 'لا. الفحص والحذف يتمّان على جهازك بالكامل، ولا يحتاج التطبيق حسابًا.', enA: 'No. Scanning and deleting happen entirely on your device, and the app needs no account.' },
  ],
  related: [
    { to: '/pricing', icon: 'tag.fill', h: { ar: 'أسعار CleanSpace: ما المجاني وما يحتاج اشتراك Pro', en: 'CleanSpace pricing: what’s free and what needs Pro' }, more: { ar: 'الأسعار', en: 'Pricing' } },
    { to: '/guides/delete-duplicate-photos', icon: 'doc.text.magnifyingglass', h: { ar: 'كيف تحذف الصور المكررة والمتشابهة من الآيفون', en: 'How to delete duplicate and similar photos on iPhone' }, more: { ar: 'اقرأ الدليل', en: 'Read the guide' } },
    { to: '/guides/delete-duplicate-videos', icon: 'doc.text.magnifyingglass', h: { ar: 'كيف تحذف الفيديوهات المكررة من الآيفون', en: 'How to find and delete duplicate videos on iPhone' }, more: { ar: 'اقرأ الدليل', en: 'Read the guide' } },
  ],
  side: { h: { ar: 'جرّب قبل أن تقرّر', en: 'Try before you decide' }, p: { ar: 'الفحص مجاني وبلا حساب.', en: 'The scan is free, no account needed.' } },
  copy: ALTERNATIVES_COPY,
};

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-guide-alternatives',
  imports: [GuideKitComponent],
  template: '<app-guide-kit [g]="g" />',
})
export class GuideAlternativesComponent {
  readonly g = G;
  constructor() {
    registerGuide(G);
  }
}
