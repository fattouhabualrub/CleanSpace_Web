import { ChangeDetectionStrategy, Component } from '@angular/core';
import { GuideKitComponent, registerGuide } from './guide-kit';
import type { Guide } from './guide-kit.model';
import { ICLOUD_COPY } from '../../core/seo/copy/guide-icloud';

/**
 * Guide: "iCloud storage full? How to free it up without paying more". Answers the "icloud" questions
 * in docs/studies/aeo/questions.json. Apple facts: 5 GB free; iCloud+ tiers 50 GB, 200 GB, 2 TB, 6 TB,
 * 12 TB; Optimize iPhone Storage saves iPhone space, not iCloud space; deleting with iCloud Photos on
 * removes the item from every device and from iCloud.
 */
const G: Guide = {
  slug: 'icloud',
  path: 'guides/icloud-storage-full',
  updated: '2026-12-09',
  crumb: { ar: 'تخزين iCloud', en: 'iCloud storage' },
  h1: { ar: 'تخزين iCloud ممتلئ؟ هكذا تفرّغه دون أن تدفع أكثر', en: 'iCloud storage full? How to free it up without paying more' },
  read: { ar: '٦ دقائق قراءة', en: '6 min read' },
  answer: {
    ar: 'كل حساب Apple يأتي بـ5 غيغابايت مجانية فقط، وأكثر ما يملؤها الصور والفيديو والنسخ الاحتياطية للأجهزة والرسائل. افتح الإعدادات ‹ اسمك ‹ iCloud لترى ما يأخذ المساحة. احذف النسخ الاحتياطية لأجهزة لم تعد تستخدمها، واستثنِ التطبيقات الكبيرة من النسخ الاحتياطي، واجعل الرسائل تُحذف بعد سنة. وأهم خطوة: إن كانت «صور iCloud» مفعّلة، فكل صورة مكررة أو فيديو كبير تحذفه من الآيفون يوفّر مساحة في iCloud أيضًا، وهنا يساعدك CleanSpace على إيجادها بسرعة. أما «تحسين تخزين iPhone» فيوفّر مساحة الجوال فقط، لا مساحة iCloud.',
    en: 'Every Apple Account comes with just 5 GB free, and photos, videos, device backups and messages fill it most. Open Settings › your name › iCloud to see what takes the space. Delete backups of devices you no longer use, leave big apps out of the backup, and have messages deleted after a year. The biggest step: if iCloud Photos is on, every duplicate photo or large video you delete from your iPhone frees iCloud space too, and that’s where CleanSpace helps you find them fast. Optimize iPhone Storage saves space on the phone only, not in iCloud.',
  },
  sections: [
    {
      id: 's1', h: { ar: 'ما الذي يملأ iCloud؟', en: 'What fills iCloud?' },
      blocks: [
        { t: 'p', x: { ar: 'أربعة أشياء تأخذ أغلب المساحة عادة:', en: 'Four things usually take most of the space:' } },
        { t: 'cards', cards: [
          { icon: 'photo.stack.fill', color: 'var(--c-blue)', h: { ar: 'الصور والفيديو', en: 'Photos and videos' }, p: { ar: 'مع «صور iCloud» تُرفع المكتبة كلها، بما فيها المكرر والمتشابه والفيديوهات الطويلة.', en: 'With iCloud Photos the whole library is uploaded, duplicates, look-alikes and long videos included.' } },
          { icon: 'iphone.gen3', color: 'var(--c-purple)', h: { ar: 'النسخ الاحتياطية', en: 'Backups' }, p: { ar: 'نسخة لكل جهاز، وقد تبقى نسخ أجهزة قديمة بعتها أو بدّلتها.', en: 'One per device, and backups of old devices you sold or replaced can linger.' } },
          { icon: 'message.fill', color: 'var(--c-green)', h: { ar: 'الرسائل', en: 'Messages' }, p: { ar: 'مع «الرسائل في iCloud» تُحفظ المحادثات ومرفقاتها من صور وفيديو.', en: 'With Messages in iCloud, conversations and their photo and video attachments are stored.' } },
          { icon: 'folder.fill', color: 'var(--c-orange)', h: { ar: 'iCloud Drive وغيره', en: 'iCloud Drive and more' }, p: { ar: 'الملفات والمستندات، وبيانات بعض التطبيقات، والبريد إن كنت تستخدم بريد iCloud.', en: 'Files and documents, some apps’ data, and Mail if you use iCloud Mail.' } },
        ] },
      ],
    },
    {
      id: 's2', h: { ar: 'اعرف ما يأخذ المساحة', en: 'See what takes the space' },
      blocks: [
        { t: 'steps', items: [
          { ar: 'افتح الإعدادات واضغط اسمك في الأعلى، ثم iCloud.', en: 'Open Settings, tap your name at the top, then iCloud.' },
          { ar: 'يظهر شريط ملوّن بالمساحة المستخدمة. اضغط «إدارة التخزين» لترى كل نوع وحجمه، مرتبًا من الأكبر.', en: 'A coloured bar shows the space used. Tap Manage Storage to see each kind and its size, largest first.' },
        ] },
        { t: 'path', parts: [{ ar: 'الإعدادات', en: 'Settings' }, { ar: 'اسمك', en: 'Your name' }, { ar: 'iCloud', en: 'iCloud' }, { ar: 'إدارة التخزين', en: 'Manage Storage' }] },
      ],
    },
    {
      id: 's3', h: { ar: 'احذف النسخ الاحتياطية القديمة', en: 'Delete old backups' },
      blocks: [
        { t: 'ways', ways: [
          { icon: 'trash.fill', h: { ar: 'نسخ الأجهزة القديمة', en: 'Old devices’ backups' }, p: { ar: 'من «إدارة التخزين» افتح «النسخ الاحتياطية»، اختر جهازًا لم تعد تستخدمه ولا تحتاج استرجاعه، واحذف نسخته. لا تحذف نسخة جهاز تستخدمه: حذفها يوقف النسخ الاحتياطي على iCloud لذلك الجهاز.', en: 'In Manage Storage, open Backups, pick a device you no longer use and won’t need to restore, and delete its backup. Don’t delete the backup of a device you still use: deleting it turns off iCloud Backup for that device.' } },
          { icon: 'gearshape.fill', h: { ar: 'استثنِ التطبيقات الكبيرة', en: 'Leave big apps out' }, p: { ar: 'افتح نسخة جهازك الحالي في «النسخ الاحتياطية»، وأطفئ التطبيقات التي لا تحتاج حفظ بياناتها. القائمة مرتبة من الأكبر.', en: 'Open your current device’s backup in Backups and turn off apps whose data you don’t need saved. The list is sorted largest first.' } },
        ] },
        { t: 'note', x: { ar: 'إن كانت «صور iCloud» مفعّلة، فالصور لا تدخل في النسخة الاحتياطية أصلًا لأنها محفوظة في iCloud بطريقة أخرى. لذلك لا يوفّر إطفاء «الصور» من النسخة الاحتياطية شيئًا في هذه الحالة.', en: 'If iCloud Photos is on, photos aren’t part of the backup at all, because iCloud already keeps them another way. So turning Photos off in the backup saves nothing in that case.' }, icon: 'exclamationmark.triangle.fill' },
      ],
    },
    {
      id: 'try', num: false, h: { ar: 'احسب: هل تحتاج خطة أكبر؟', en: 'Estimate: do you need a bigger plan?' },
      blocks: [
        { t: 'p', x: { ar: 'حرّك المؤشر حسب المساحة التي تستخدمها في iCloud، لترى الخطة التي تكفيك وكم يجب أن تحذف لتنزل خطة.', en: 'Move the slider to the iCloud space you use to see the plan you need, and how much to delete to drop a plan.' } },
        { t: 'calc', kind: 'icloud' },
      ],
    },
    {
      id: 's4', h: { ar: 'خفّف الصور والفيديو في iCloud', en: 'Slim down photos and videos in iCloud' },
      blocks: [
        { t: 'p', x: { ar: 'مع «صور iCloud»، ما تحذفه من تطبيق الصور على الآيفون يُحذف من iCloud ومن كل أجهزتك. هذه أسرع طريقة لتوفير مساحة كبيرة، بشرط أن تختار بعناية ما تحذفه.', en: 'With iCloud Photos, what you delete in the Photos app on your iPhone is deleted from iCloud and from all your devices. It’s the fastest way to free a lot of space, as long as you choose carefully what to delete.' } },
        { t: 'howto', shot: 'home', alt: { ar: 'الشاشة الرئيسية في CleanSpace وفيها المساحة التي يمكن توفيرها', en: 'CleanSpace’s home screen showing the space you can free' }, steps: [
          { ar: 'افتح CleanSpace واترك الفحص يكتمل. يتم على جهازك، ولا يرفع أي صورة.', en: 'Open CleanSpace and let the scan finish. It runs on your device and uploads no photos.' },
          { ar: 'ابدأ بالأكبر: الفيديوهات الكبيرة، ثم الصور المكررة والمتشابهة، ثم السكرينشوت.', en: 'Start with the biggest: large videos, then duplicate and similar photos, then screenshots.' },
          { ar: 'احذف ما لا تحتاجه. ينتقل إلى «المحذوفة مؤخرًا» ويُحذف من iCloud أيضًا.', en: 'Delete what you don’t need. It moves to Recently Deleted and is removed from iCloud too.' },
          { ar: 'أفرغ «المحذوفة مؤخرًا» في تطبيق الصور لتعود المساحة فورًا.', en: 'Empty Recently Deleted in the Photos app to get the space back right away.' },
        ] },
        { t: 'limit', x: { ar: 'يفحص CleanSpace الصور الموجودة على جوالك ولا ينزّل شيئًا من iCloud. فإن كان «تحسين تخزين iPhone» مفعّلًا، فالصور المحفوظة في iCloud فقط لا تدخل في فحص المكرر والمتشابه.', en: 'CleanSpace checks the photos stored on your phone and downloads nothing from iCloud. So with Optimize iPhone Storage on, photos kept only in iCloud aren’t part of the duplicate and look-alike check.' } },
        { t: 'note', tip: true, icon: 'iphone.gen3', x: { ar: '«تحسين تخزين iPhone» يبقي نسخًا صغيرة على الجوال والأصل في iCloud. يوفّر مساحة الآيفون، لكنه لا يوفّر شيئًا من مساحة iCloud.', en: 'Optimize iPhone Storage keeps small copies on the phone and the originals in iCloud. It saves iPhone space, but none of your iCloud space.' } },
        { t: 'cta', h: { ar: 'اعرف كم يمكنك أن توفّر', en: 'See how much you can free' }, p: { ar: 'الفحص مجاني، وأول ١٠٠ ميغابايت من الحذف مجانًا بلا اشتراك.', en: 'The scan is free, and the first 100 MB of deleting is free with no subscription.' } },
      ],
    },
    {
      id: 's5', h: { ar: 'الرسائل ومرفقاتها', en: 'Messages and their attachments' },
      blocks: [
        { t: 'steps', items: [
          { ar: 'من الإعدادات ‹ الرسائل ‹ «الاحتفاظ بالرسائل»، اختر سنة واحدة بدل «للأبد». تُحذف الأقدم تلقائيًا.', en: 'In Settings › Messages › Keep Messages, choose 1 Year instead of Forever. Older ones are deleted automatically.' },
          { ar: 'في «إدارة التخزين» افتح «الرسائل»: تجد المحادثات الأثقل والمرفقات الكبيرة، واحذف منها ما لا تحتاجه.', en: 'In Manage Storage, open Messages: you’ll find the heaviest conversations and large attachments, and can delete what you don’t need.' },
        ] },
      ],
    },
    {
      id: 's6', h: { ar: 'أخطاء شائعة تجنّبها', en: 'Common mistakes to avoid' },
      blocks: [
        { t: 'ways', ways: [
          { icon: 'xmark', h: { ar: 'إطفاء «صور iCloud»', en: 'Turning off iCloud Photos' }, p: { ar: 'لا يحذف صورك من iCloud ولا يوفّر مساحته. الصور تبقى هناك حتى تحذفها.', en: 'It doesn’t delete your photos from iCloud or free its space. They stay there until you delete them.' } },
          { icon: 'xmark', h: { ar: 'الحذف من iCloud.com', en: 'Deleting on iCloud.com' }, p: { ar: 'يحذف الصورة من كل أجهزتك أيضًا، تمامًا مثل الحذف من الآيفون. احذف عن قصد.', en: 'It deletes the photo from all your devices too, just like deleting on the iPhone. Delete on purpose.' } },
        ] },
        { t: 'note', tip: true, icon: 'person.2.fill', x: { ar: 'الألبومات المشتركة لا تُحسب من مساحة iCloud الخاصة بك، لذلك لا داعي لحذفها لتوفير المساحة.', en: 'Shared albums don’t count toward your iCloud storage, so there’s no need to delete them to save space.' } },
      ],
    },
  ],
  faq: [
    { arQ: 'كم مساحة iCloud المجانية؟', enQ: 'How much free iCloud storage do I get?', arA: '5 غيغابايت لكل حساب Apple. وما زاد عن ذلك يحتاج خطة iCloud+‏: 50 أو 200 غيغابايت، أو 2 أو 6 أو 12 تيرابايت.', enA: '5 GB per Apple Account. Anything beyond that needs an iCloud+ plan: 50 or 200 GB, or 2, 6 or 12 TB.' },
    { arQ: 'لماذا امتلأ iCloud رغم أن الآيفون فيه مساحة؟', enQ: 'Why is iCloud full when my iPhone has space?', arA: 'لأنهما مساحتان مختلفتان: iCloud يحفظ الصور والنسخ الاحتياطية والرسائل لكل أجهزتك، و5 غيغابايت المجانية تمتلئ بسرعة.', enA: 'Because they’re two different storages: iCloud keeps photos, backups and messages for all your devices, and the free 5 GB fills up quickly.' },
    { arQ: 'هل حذف الصور من الآيفون يحذفها من iCloud؟', enQ: 'Does deleting photos from iPhone delete them from iCloud?', arA: 'نعم، إذا كانت «صور iCloud» مفعّلة: الحذف ينعكس على iCloud وكل أجهزتك، ويمكنك استرجاعها خلال ٣٠ يومًا من «المحذوفة مؤخرًا».', enA: 'Yes, if iCloud Photos is on: the deletion applies to iCloud and all your devices, and you can get them back within 30 days from Recently Deleted.' },
    { arQ: 'هل «تحسين تخزين iPhone» يوفّر مساحة iCloud؟', enQ: 'Does Optimize iPhone Storage free iCloud space?', arA: 'لا. يبقي الأصول في iCloud ونسخًا أصغر على الجوال، فيوفّر مساحة الآيفون فقط.', enA: 'No. It keeps the originals in iCloud and smaller copies on the phone, so it only saves iPhone space.' },
    { arQ: 'هل حذف النسخة الاحتياطية القديمة آمن؟', enQ: 'Is it safe to delete an old backup?', arA: 'نعم، إن كانت لجهاز لم تعد تحتاج استرجاعه. أما إن حذفت نسخة جهاز تستخدمه، فيتوقف النسخ الاحتياطي على iCloud له، فأعد تشغيله من الإعدادات وتأكد من تاريخ آخر نسخة.', enA: 'Yes, if it’s for a device you no longer need to restore. If you delete the backup of a device you still use, iCloud Backup turns off for it, so turn it back on in Settings and check the date of the latest backup.' },
    { arQ: 'كيف أوقف امتلاء iCloud بالرسائل؟', enQ: 'How do I stop Messages filling iCloud?', arA: 'من الإعدادات ‹ الرسائل ‹ «الاحتفاظ بالرسائل» اختر سنة واحدة، واحذف المرفقات الكبيرة من «إدارة التخزين».', enA: 'In Settings › Messages › Keep Messages choose 1 Year, and delete large attachments from Manage Storage.' },
    { arQ: 'هل يحتاج CleanSpace حساب iCloud أو يرفع صوري؟', enQ: 'Does CleanSpace need my iCloud account or upload my photos?', arA: 'لا. يعمل على جهازك بالكامل، وما تحذفه فيه يُحذف عبر تطبيق الصور، فيصل الحذف إلى iCloud إن كانت «صور iCloud» مفعّلة.', enA: 'No. It works entirely on your device, and what you delete in it is deleted through the Photos app, so the deletion reaches iCloud if iCloud Photos is on.' },
  ],
  related: [
    { to: '/guides/delete-duplicate-photos', icon: 'doc.text.magnifyingglass', h: { ar: 'كيف تحذف الصور المكررة والمتشابهة من الآيفون', en: 'How to delete duplicate and similar photos on iPhone' }, more: { ar: 'اقرأ الدليل', en: 'Read the guide' } },
    { to: '/guides/compress-iphone-video', icon: 'doc.text.magnifyingglass', h: { ar: 'كيف تصغّر حجم الفيديو على الآيفون بالجودة التي تختارها', en: 'How to shrink videos on iPhone at the quality you choose' }, more: { ar: 'اقرأ الدليل', en: 'Read the guide' } },
    { to: '/guides/iphone-storage-full', icon: 'doc.text.magnifyingglass', h: { ar: 'ذاكرة الآيفون ممتلئة؟ هكذا تحرّر المساحة بدون iCloud', en: 'iPhone storage full? How to free up space without iCloud' }, more: { ar: 'اقرأ الدليل', en: 'Read the guide' } },
  ],
  side: { h: { ar: 'اعرف ما يمكنك حذفه', en: 'See what you can delete' }, p: { ar: 'افحص جهازك مجانًا قبل أن تحذف أي شيء.', en: 'Scan your iPhone for free before you delete anything.' } },
  copy: ICLOUD_COPY,
};

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-guide-icloud',
  imports: [GuideKitComponent],
  template: '<app-guide-kit [g]="g" />',
})
export class GuideIcloudComponent {
  readonly g = G;
  constructor() {
    registerGuide(G);
  }
}
