import { ChangeDetectionStrategy, Component } from '@angular/core';
import { GuideKitComponent, registerGuide } from './guide-kit';
import type { Guide } from './guide-kit.model';
import { DUPLICATE_VIDEOS_COPY } from '../../core/seo/copy/guide-duplicate-videos';

/**
 * Guide: find and delete duplicate videos on iPhone. Apple (support.apple.com/en-us/102260, read
 * 2026-12-09): since iOS 16 the Duplicates album under Utilities holds duplicate photos AND videos;
 * Apple doesn't define how close a copy must be, so this page doesn't either. App facts (Dev,
 * ScanCoordinator + CleanCategory): "Similar Videos" ("Repeated video clips") clusters videos by
 * their feature prints on the device, keeps the largest copy of each group and pre-selects the rest;
 * Large Videos, Short Videos (10 s or less) and Screen Recordings are flat shelves that pre-select
 * nothing. Deleting is free up to the first 100 MB in total, then Pro.
 */
const G: Guide = {
  slug: 'duplicate-videos',
  path: 'guides/delete-duplicate-videos',
  updated: '2026-12-09',
  crumb: { ar: 'الفيديوهات المكررة', en: 'Duplicate videos' },
  h1: { ar: 'كيف تحذف الفيديوهات المكررة من الآيفون', en: 'How to find and delete duplicate videos on iPhone' },
  read: { ar: '٤ دقائق قراءة', en: '4 min read' },
  answer: {
    ar: 'منذ iOS 16 يجمع ألبوم «التكرارات» في تطبيق الصور الصور والفيديوهات المكررة: افتحه من «أخرى» واضغط «دمج». أما المقاطع المتشابهة، مثل عدة تصويرات للحظة نفسها، فلا تظهر فيه. في CleanSpace يجمع قسم «فيديوهات متشابهة» هذه المقاطع على جهازك، ويُبقي أكبر نسخة في كل مجموعة ويحدد الباقي لتراجعه قبل الحذف. وما تحذفه يبقى في «المحذوفة مؤخرًا» ٣٠ يومًا قبل أن يختفي.',
    en: 'Since iOS 16, the Duplicates album in the Photos app gathers duplicate photos and videos: open it under Utilities and tap Merge. Look-alike clips, such as several takes of the same moment, don’t show there. In CleanSpace, Similar Videos groups those clips on your device, keeps the largest copy in each group and selects the rest for you to review before deleting. Whatever you delete stays in Recently Deleted for 30 days before it’s gone.',
  },
  sections: [
    {
      id: 's1', h: { ar: 'ألبوم «التكرارات» في تطبيق الصور', en: 'The Duplicates album in Photos' },
      blocks: [
        { t: 'steps', items: [
          { ar: 'افتح تطبيق الصور، وانزل إلى «أخرى» ثم «التكرارات».', en: 'Open the Photos app, scroll down to Utilities, then Duplicates.' },
          { ar: 'راجع كل مجموعة: الفيديوهات والصور المكررة تظهر معًا، جنبًا إلى جنب.', en: 'Check each group: duplicate videos and photos show together, side by side.' },
          { ar: 'اضغط «دمج» بجانب المجموعة، أو «تحديد» ثم اختر عدة مجموعات وادمجها مرة واحدة.', en: 'Tap Merge next to a group, or tap Select, choose several groups and merge them at once.' },
        ] },
        { t: 'path', parts: [{ ar: 'الصور', en: 'Photos' }, { ar: 'أخرى', en: 'Utilities' }, { ar: 'التكرارات', en: 'Duplicates' }] },
        { t: 'note', x: { ar: 'الدمج يُبقي نسخة واحدة وينقل الباقي إلى «المحذوفة مؤخرًا». وإن لم تجد الألبوم، فالآيفون لم ينتهِ من فهرسة مكتبتك بعد، أو لم يجد تكرارات.', en: 'Merging keeps one copy and moves the rest to Recently Deleted. If you can’t find the album, your iPhone hasn’t finished indexing your library yet, or it found no duplicates.' } },
      ],
    },
    {
      id: 's2', h: { ar: 'المقاطع المتشابهة مع CleanSpace', en: 'Look-alike clips with CleanSpace' },
      blocks: [
        { t: 'howto', alt: { ar: 'الفيديوهات المتشابهة في CleanSpace', en: 'Similar Videos in CleanSpace' }, steps: [
          { ar: 'في CleanSpace، ضمن قسم «تنظيف»، اضغط «فيديوهات متشابهة».', en: 'In CleanSpace, under Clean up, tap Similar Videos.' },
          { ar: 'كل مجموعة فيها مقاطع متشابهة: الفيديو نفسه محفوظًا مرتين، أو عدة تصويرات للحظة نفسها.', en: 'Each group holds clips that look alike: the same video saved twice, or several takes of the same moment.' },
          { ar: 'يُبقي التطبيق أكبر نسخة في كل مجموعة ويحدد الباقي، ويمكنك تغيير التحديد قبل الحذف.', en: 'The app keeps the largest copy in each group and selects the rest, and you can change the selection before deleting.' },
          { ar: 'اضغط «حذف» وأكّد في نافذة iOS. تنتقل المقاطع إلى «المحذوفة مؤخرًا».', en: 'Tap Delete and confirm in the iOS window. The clips move to Recently Deleted.' },
        ] },
        { t: 'path', parts: [{ ar: 'تنظيف', en: 'Clean up' }, { ar: 'فيديوهات متشابهة', en: 'Similar Videos' }] },
        { t: 'limit', x: { ar: 'الفحص مجاني، وأول ١٠٠ ميغابايت من الحذف مجانًا. بعدها تحتاج اشتراك Pro.', en: 'The scan is free, and so is your first 100 MB of deleting. After that you need Pro.' } },
      ],
    },
    {
      id: 's3', h: { ar: 'فيديوهات أخرى تستحق المراجعة', en: 'Other videos worth a look' },
      blocks: [
        { t: 'cards', cards: [
          { icon: 'video.fill', color: 'var(--c-blue)', h: { ar: 'فيديوهات كبيرة الحجم', en: 'Large Videos' }, p: { ar: 'كل فيديوهاتك مرتبة من الأكبر حجمًا، فتبدأ بما يوفر أكثر.', en: 'All your videos sorted largest first, so you start with what saves the most.' } },
          { icon: 'timer', color: 'var(--c-orange)', h: { ar: 'فيديوهات قصيرة', en: 'Short Videos' }, p: { ar: 'مقاطع مدتها 10 ثوانٍ أو أقل، وكثير منها صُوّر بالخطأ.', en: 'Clips of 10 seconds or less, many of them recorded by accident.' } },
          { icon: 'play.fill', color: 'var(--c-red)', h: { ar: 'تسجيلات الشاشة', en: 'Screen Recordings' }, p: { ar: 'فيديوهات سجّلتها لشاشتك ونسيتها، وبعضها يأخذ مساحة كبيرة.', en: 'Videos of your screen you recorded and forgot, some of them large.' } },
          { icon: 'square.on.square.fill', color: 'var(--c-purple)', h: { ar: 'ضغط الفيديو', en: 'Video compression' }, p: { ar: 'للفيديوهات التي تريد إبقاءها: صغّر حجمها بالنسبة التي تختارها (مع Pro).', en: 'For the videos you want to keep: shrink them at the level you choose (with Pro).' } },
        ] },
      ],
    },
    {
      id: 's4', h: { ar: 'قبل أن تحذف', en: 'Before you delete' },
      blocks: [
        { t: 'steps', items: [
          { ar: 'إن كانت «صور iCloud» مفعّلة، فالحذف من الآيفون يحذف المقطع من iCloud ومن أجهزتك الأخرى أيضًا.', en: 'If iCloud Photos is on, deleting from your iPhone also deletes the clip from iCloud and your other devices.' },
          { ar: 'شغّل المقطع قبل حذفه إن لم تكن متأكدًا، فالمقاطع المتشابهة قد تختلف في لحظة مهمة.', en: 'Play a clip before deleting it if you’re not sure: look-alike clips can differ at a moment that matters.' },
          { ar: 'بعد الحذف، أفرغ «المحذوفة مؤخرًا» لتحصل على المساحة الآن بدل انتظار ٣٠ يومًا. الإفراغ نهائي، فراجع ما فيه أولًا أو احذف عناصر بعينها بدل «حذف الكل».', en: 'After deleting, empty Recently Deleted to get the space back now instead of in 30 days. Emptying it is permanent, so check what’s in it first, or delete chosen items instead of Delete All.' },
        ] },
        { t: 'cta', h: { ar: 'اعثر على المقاطع المكررة مجانًا', en: 'Find repeated clips for free' }, p: { ar: 'الفحص على جهازك ومجاني، وأول ١٠٠ ميغابايت من الحذف بلا اشتراك.', en: 'The scan runs on your device for free, and your first 100 MB of deleting needs no subscription.' } },
      ],
    },
  ],
  faq: [
    { arQ: 'ما أفضل تطبيق لحذف الفيديوهات المكررة من الآيفون؟', enQ: 'What’s the best app to clean duplicate videos on iPhone?', arA: 'ابدأ بألبوم «التكرارات» في تطبيق الصور، فهو يجمع الفيديوهات المكررة أيضًا منذ iOS 16. وللمقاطع المتشابهة التي لا تظهر فيه، يجمعها قسم «فيديوهات متشابهة» في CleanSpace على جهازك، ويُبقي أكبر نسخة ويحدد الباقي لتراجعه.', enA: 'Start with the Duplicates album in Photos, which also gathers duplicate videos since iOS 16. For look-alike clips that don’t show there, CleanSpace’s Similar Videos groups them on your device, keeps the largest copy and selects the rest for you to review.' },
    { arQ: 'هل يجد الآيفون الفيديوهات المكررة؟', enQ: 'Does iPhone find duplicate videos?', arA: 'نعم. منذ iOS 16 يضم ألبوم «التكرارات» في تطبيق الصور الفيديوهات المكررة إلى جانب الصور، وتجده ضمن «أخرى».', enA: 'Yes. Since iOS 16 the Duplicates album in Photos includes duplicate videos as well as photos. You’ll find it under Utilities.' },
    { arQ: 'لماذا لا أرى ألبوم «التكرارات»؟', enQ: 'Why don’t I see the Duplicates album?', arA: 'يظهر بعد أن ينتهي الآيفون من فهرسة مكتبتك، وقد يأخذ ذلك وقتًا في المكتبات الكبيرة، ولا يظهر إلا إن وجد تكرارات.', enA: 'It appears once your iPhone has finished indexing your library, which can take a while for large libraries, and only if it has found duplicates.' },
    { arQ: 'أي نسخة يُبقي CleanSpace؟', enQ: 'Which copy does CleanSpace keep?', arA: 'أكبر نسخة في كل مجموعة، وهي غالبًا الأعلى جودة. الباقي يكون محددًا، ويمكنك تغيير التحديد قبل الحذف.', enA: 'The largest copy in each group, usually the highest quality. The others are selected, and you can change the selection before deleting.' },
    { arQ: 'أين تذهب الفيديوهات بعد حذفها؟', enQ: 'Where do videos go after I delete them?', arA: 'إلى «المحذوفة مؤخرًا»، وتبقى فيه ٣٠ يومًا. أفرغه لتحصل على المساحة فورًا.', enA: 'To Recently Deleted, where they stay for 30 days. Empty it to get the space back right away.' },
    { arQ: 'هل حذف الفيديوهات المكررة مجاني في CleanSpace؟', enQ: 'Is deleting duplicate videos free in CleanSpace?', arA: 'الفحص مجاني، وأول ١٠٠ ميغابايت من الحذف مجانًا أيضًا. بعدها تحتاج اشتراك Pro.', enA: 'The scan is free, and so is your first 100 MB of deleting. After that you need Pro.' },
    { arQ: 'هل يرفع CleanSpace فيديوهاتي إلى الإنترنت؟', enQ: 'Does CleanSpace upload my videos?', arA: 'لا. البحث والحذف يتمّان على الآيفون نفسه، ولا يحتاج التطبيق حسابًا.', enA: 'No. Finding and deleting happen on your iPhone itself, and the app needs no account.' },
  ],
  related: [
    { to: '/guides/compress-iphone-video', icon: 'doc.text.magnifyingglass', h: { ar: 'كيف تصغّر حجم الفيديو على الآيفون بالجودة التي تختارها', en: 'How to shrink videos on iPhone at the quality you choose' }, more: { ar: 'اقرأ الدليل', en: 'Read the guide' } },
    { to: '/guides/delete-duplicate-photos', icon: 'doc.text.magnifyingglass', h: { ar: 'كيف تحذف الصور المكررة والمتشابهة من الآيفون', en: 'How to delete duplicate and similar photos on iPhone' }, more: { ar: 'اقرأ الدليل', en: 'Read the guide' } },
    { to: '/guides/cleanup-app-alternatives', icon: 'doc.text.magnifyingglass', h: { ar: 'أفضل تطبيق لتنظيف الآيفون؟ مقارنة صريحة', en: 'The best iPhone cleaner app? An honest comparison' }, more: { ar: 'اقرأ المقارنة', en: 'Read the comparison' } },
  ],
  side: { h: { ar: 'اعثر على المقاطع المكررة', en: 'Find repeated clips' }, p: { ar: 'الفحص مجاني وعلى جهازك.', en: 'The scan is free and runs on your device.' } },
  copy: DUPLICATE_VIDEOS_COPY,
};

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-guide-duplicate-videos',
  imports: [GuideKitComponent],
  template: '<app-guide-kit [g]="g" />',
})
export class GuideDuplicateVideosComponent {
  readonly g = G;
  constructor() {
    registerGuide(G);
  }
}
