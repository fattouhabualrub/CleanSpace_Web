import { ChangeDetectionStrategy, Component } from '@angular/core';
import { GuideKitComponent, registerGuide } from './guide-kit';
import type { Guide } from './guide-kit.model';
import { SYSTEM_DATA_COPY } from '../../core/seo/copy/guide-system-data';

/**
 * Guide: "What is System Data on iPhone, and how do you shrink it?" — plus the free tools Apple
 * already gives you. Answers the "builtin" questions in docs/studies/aeo/questions.json. Honest about
 * the limit: no app can clear another app's caches or System Data (iOS sandbox).
 */
const G: Guide = {
  slug: 'system-data',
  path: 'guides/system-data',
  updated: '2026-12-07',
  crumb: { ar: 'بيانات النظام', en: 'System Data' },
  h1: { ar: 'ما هي «بيانات النظام» في الآيفون، وكيف تصغّرها؟', en: 'What is System Data on iPhone, and how do you shrink it?' },
  read: { ar: '٥ دقائق قراءة', en: '5 min read' },
  answer: {
    ar: '«بيانات النظام» هي الجزء الرمادي في الإعدادات ‹ عام ‹ تخزين iPhone: ملفات مؤقتة وذاكرة تخزين التطبيقات وسجلات وأصوات Siri وغيرها. يديرها iOS بنفسه، فيكبر حجمها ويصغر، ولا يوجد زر لحذفها مباشرة. لتصغيرها: أعد تشغيل الآيفون، وامسح سجل Safari وبيانات المواقع، وفرّغ أو احذف التطبيقات التي تكبر بياناتها، وحدّث iOS. ولا يستطيع أي تطبيق، ومنه CleanSpace، مسح بيانات النظام أو ذاكرة التطبيقات الأخرى، لكنه يوفّر لك مساحة أكبر عادةً من الصور والفيديو.',
    en: 'System Data is the grey part of Settings › General › iPhone Storage: temporary files, app caches, logs, Siri voices and more. iOS manages it itself, so it grows and shrinks, and there’s no button to delete it directly. To shrink it: restart your iPhone, clear Safari’s history and website data, offload or delete apps whose data keeps growing, and update iOS. No app, CleanSpace included, can clear System Data or other apps’ caches, but photos and videos usually free far more space.',
  },
  sections: [
    {
      id: 's1', h: { ar: 'ماذا يوجد داخل «بيانات النظام»؟', en: 'What’s inside System Data?' },
      blocks: [
        { t: 'p', x: { ar: 'هي كل ما لا يندرج تحت تطبيق بعينه: ذاكرة تخزين مؤقتة للتطبيقات والبث، وسجلات النظام، وملفات تحديثات لم تُثبَّت بعد، وأصوات Siri والخطوط والقواميس. حجمها يتغير من يوم لآخر، وقد يرتفع بعد تحديث أو مشاهدة كثير من الفيديو.', en: 'It’s everything that doesn’t belong to one app: temporary caches for apps and streaming, system logs, updates not yet installed, Siri voices, fonts and dictionaries. Its size changes from day to day, and it can jump after an update or a lot of video streaming.' } },
        { t: 'table', head: [{ ar: 'القسم في «تخزين iPhone»', en: 'Item in iPhone Storage' }, { ar: 'هل تستطيع تصغيره؟', en: 'Can you shrink it?' }],
          rows: [
            { cells: [{ ar: 'iOS', en: 'iOS' }, { ar: 'لا: هو النظام نفسه.', en: 'No: it’s the system itself.' }] },
            { cells: [{ ar: 'بيانات النظام', en: 'System Data' }, { ar: 'جزئيًا، بالخطوات في هذه الصفحة.', en: 'Partly, with the steps on this page.' }] },
            { cells: [{ ar: 'التطبيقات', en: 'Apps' }, { ar: 'نعم: بتفريغها أو حذفها.', en: 'Yes: by offloading or deleting them.' }] },
            { cells: [{ ar: 'الصور', en: 'Photos' }, { ar: 'نعم: وهي غالبًا الأكبر.', en: 'Yes: and they’re usually the biggest.' }] },
            { cells: [{ ar: 'الرسائل', en: 'Messages' }, { ar: 'نعم: بحذف المرفقات والمحادثات القديمة.', en: 'Yes: by deleting attachments and old conversations.' }] },
          ] },
      ],
    },
    {
      id: 's2', h: { ar: 'خمس خطوات تصغّر «بيانات النظام»', en: 'Five steps that shrink System Data' },
      blocks: [
        { t: 'steps', items: [
          { ar: 'أعد تشغيل الآيفون: يمسح iOS جزءًا من الملفات المؤقتة عند التشغيل.', en: 'Restart your iPhone: iOS clears some temporary files when it starts up.' },
          { ar: 'امسح سجل Safari وبيانات المواقع من إعدادات Safari. ستحتاج لتسجيل الدخول إلى بعض المواقع مجددًا.', en: 'Clear Safari’s history and website data in Safari’s settings. You’ll need to sign in to some sites again.' },
          { ar: 'في تطبيقات البث والتواصل، احذف التنزيلات القديمة وامسح ذاكرة التخزين المؤقت من إعدادات كل تطبيق إن وُجد الخيار.', en: 'In streaming and social apps, delete old downloads and clear the cache in each app’s settings if it offers it.' },
          { ar: 'ثبّت آخر تحديث لـ iOS: ملفات التحديث التي تنتظر التثبيت تُحسب من بيانات النظام.', en: 'Install the latest iOS update: update files waiting to be installed count as System Data.' },
          { ar: 'إن بقيت كبيرة جدًا، فالحل الأخير نسخة احتياطية ثم استعادة الآيفون منها.', en: 'If it stays very large, the last resort is a backup and then restoring your iPhone from it.' },
        ] },
        { t: 'path', parts: [{ ar: 'الإعدادات', en: 'Settings' }, { ar: 'عام', en: 'General' }, { ar: 'تخزين iPhone', en: 'iPhone Storage' }] },
      ],
    },
    {
      id: 's3', h: { ar: 'أدوات آبل المجانية الموجودة عندك', en: 'Apple’s free tools you already have' },
      blocks: [
        { t: 'cards', cards: [
          { icon: 'square.grid.2x2.fill', color: 'var(--c-blue)', h: { ar: 'تفريغ التطبيقات غير المستخدمة', en: 'Offload Unused Apps' }, p: { ar: 'يحذف التطبيقات التي لا تستخدمها ويبقي بياناتها، فتعود كما كانت إن ثبّتها من جديد.', en: 'Removes apps you don’t use but keeps their data, so they come back as they were if you reinstall.' } },
          { icon: 'trash.fill', color: 'var(--c-red)', h: { ar: 'تفريغ تطبيق أو حذفه', en: 'Offload or delete an app' }, p: { ar: 'اضغط أي تطبيق في «تخزين iPhone» لترى حجمه وحجم بياناته، ثم فرّغه أو احذفه.', en: 'Tap any app in iPhone Storage to see its size and its data’s size, then offload or delete it.' } },
          { icon: 'message.fill', color: 'var(--c-green)', h: { ar: 'المرفقات الكبيرة', en: 'Large attachments' }, p: { ar: 'يقترح الآيفون أحيانًا مراجعة المرفقات الكبيرة في الرسائل لتحذف منها.', en: 'Your iPhone sometimes suggests reviewing large attachments in Messages so you can delete them.' } },
          { icon: 'clock.arrow.circlepath', color: 'var(--c-orange)', h: { ar: 'المحذوفة مؤخرًا', en: 'Recently Deleted' }, p: { ar: 'ما تحذفه من الصور يبقى ٣٠ يومًا. أفرغ الألبوم لتعود المساحة فورًا.', en: 'What you delete from Photos stays for 30 days. Empty the album to get the space back now.' } },
        ] },
      ],
    },
    {
      id: 's4', h: { ar: 'أين يساعدك CleanSpace، وأين لا', en: 'Where CleanSpace helps, and where it can’t' },
      blocks: [
        { t: 'ways', ways: [
          { icon: 'xmark', h: { ar: 'لا يستطيع', en: 'It can’t' }, p: { ar: 'مسح «بيانات النظام» أو ذاكرة التطبيقات الأخرى: iOS يعزل ملفات كل تطبيق، ولا يسمح لأي تطبيق بالوصول إليها.', en: 'Clear System Data or other apps’ caches: iOS keeps each app’s files separate and lets no app reach them.' } },
          { app: true, h: { ar: 'يستطيع', en: 'It can' }, p: { ar: 'إيجاد ما يأخذ أكبر مساحة عادةً: الصور المكررة والمتشابهة، والفيديوهات الكبيرة، والسكرينشوت، والصور الضبابية، وجهات الاتصال المكررة.', en: 'Find what usually takes the most space: duplicate and similar photos, large videos, screenshots, blurry photos and duplicate contacts.' } },
        ] },
        { t: 'cta', h: { ar: 'اعرف ما يأخذ مساحة جوالك', en: 'See what fills your phone' }, p: { ar: 'الفحص مجاني، وأول ١٠٠ ميغابايت من الحذف مجانًا بلا اشتراك.', en: 'The scan is free, and the first 100 MB of deleting is free with no subscription.' } },
      ],
    },
  ],
  faq: [
    { arQ: 'ما هي «بيانات النظام» في الآيفون؟', enQ: 'What is System Data on iPhone?', arA: 'ملفات يديرها iOS ولا تتبع تطبيقًا بعينه: ذاكرة تخزين مؤقتة، وسجلات، وملفات تحديثات، وأصوات Siri وغيرها. يكبر حجمها ويصغر وحده.', enA: 'Files iOS manages that don’t belong to one app: caches, logs, update files, Siri voices and more. Its size grows and shrinks on its own.' },
    { arQ: 'لماذا «بيانات النظام» كبيرة جدًا؟', enQ: 'Why is System Data so big?', arA: 'غالبًا بسبب ذاكرة البث والتطبيقات، أو تحديث لم يُثبَّت، أو سجلات تراكمت. إعادة التشغيل وتثبيت التحديث ومسح بيانات Safari تصغّرها عادة.', enA: 'Usually streaming and app caches, an update not yet installed, or piled-up logs. Restarting, installing the update and clearing Safari data usually shrink it.' },
    { arQ: 'هل أستطيع حذف «بيانات النظام» مباشرة؟', enQ: 'Can I delete System Data directly?', arA: 'لا يوجد زر لذلك في iOS. تصغر بالخطوات غير المباشرة، والحل الأخير نسخة احتياطية ثم استعادة الآيفون.', enA: 'iOS has no button for it. It shrinks through indirect steps, and the last resort is a backup and then restoring the iPhone.' },
    { arQ: 'ما الفرق بين تفريغ التطبيق وحذفه؟', enQ: 'What’s the difference between offloading and deleting an app?', arA: 'التفريغ يحذف التطبيق ويبقي بياناته، فيعود كما كان عند تثبيته. الحذف يزيل التطبيق وبياناته معًا.', enA: 'Offloading removes the app but keeps its data, so it comes back as it was when reinstalled. Deleting removes the app and its data together.' },
    { arQ: 'هل يمسح CleanSpace ذاكرة التطبيقات أو «بيانات النظام»؟', enQ: 'Does CleanSpace clear app caches or System Data?', arA: 'لا، ولا أي تطبيق آخر: iOS يمنع التطبيقات من الوصول إلى ملفات بعضها. CleanSpace ينظّف الصور والفيديو وجهات الاتصال.', enA: 'No, and neither can any other app: iOS stops apps from reaching each other’s files. CleanSpace cleans photos, videos and contacts.' },
    { arQ: 'كم أستطيع أن أحذف مجانًا؟', enQ: 'How much can I delete for free?', arA: 'الفحص الكامل مجاني، وأول ١٠٠ ميغابايت من الحذف مجانية بلا اشتراك.', enA: 'The full scan is free, and the first 100 MB of deleting is free with no subscription.' },
  ],
  related: [
    { to: '/guides/iphone-storage-full', icon: 'doc.text.magnifyingglass', h: { ar: 'ذاكرة الآيفون ممتلئة؟ هكذا تحرّر المساحة بدون iCloud', en: 'iPhone storage full? How to free up space without iCloud' }, more: { ar: 'اقرأ الدليل', en: 'Read the guide' } },
    { to: '/guides/icloud-storage-full', icon: 'doc.text.magnifyingglass', h: { ar: 'تخزين iCloud ممتلئ؟ هكذا تفرّغه دون أن تدفع أكثر', en: 'iCloud storage full? How to free it up without paying more' }, more: { ar: 'اقرأ الدليل', en: 'Read the guide' } },
    { to: '/guides/compress-iphone-video', icon: 'doc.text.magnifyingglass', h: { ar: 'كيف تصغّر حجم الفيديو على الآيفون بالجودة التي تختارها', en: 'How to shrink videos on iPhone at the quality you choose' }, more: { ar: 'اقرأ الدليل', en: 'Read the guide' } },
  ],
  side: { h: { ar: 'ابدأ بالأكبر', en: 'Start with the biggest' }, p: { ar: 'الصور والفيديو تأخذ عادةً أكثر من «بيانات النظام». افحصها مجانًا.', en: 'Photos and videos usually take more than System Data. Scan them for free.' } },
  copy: SYSTEM_DATA_COPY,
};

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-guide-system-data',
  imports: [GuideKitComponent],
  template: '<app-guide-kit [g]="g" />',
})
export class GuideSystemDataComponent {
  readonly g = G;
  constructor() {
    registerGuide(G);
  }
}
