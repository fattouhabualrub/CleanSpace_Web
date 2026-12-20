import { ChangeDetectionStrategy, Component } from '@angular/core';
import { GuideKitComponent, registerGuide } from './guide-kit';
import type { Guide } from './guide-kit.model';
import { CONTACTS_COPY } from '../../core/seo/copy/guide-contacts';

/**
 * Guide: find and merge duplicate contacts on iPhone. Apple: since iOS 16 the Contacts app shows a
 * duplicates notice under your own card and can merge them. App facts (Dev): duplicates are contacts
 * with the same first and last name or a shared phone number (last 10 digits; email isn't used);
 * "No name or no number" lists incomplete contacts; "Merge N automatically" merges only groups whose
 * names all match and saves a "Before merge" backup first; merging one group makes no automatic backup
 * (use Backups › Back up now). In app 2.1.0 scanning, backups and restoring are free, deleting is free
 * for 10 contacts in all (then Pro), and merging, sharing a backup and fixing numbers need Pro.
 */
const G: Guide = {
  slug: 'contacts',
  path: 'guides/merge-duplicate-contacts',
  updated: '2026-12-20',
  crumb: { ar: 'جهات الاتصال المكررة', en: 'Duplicate contacts' },
  h1: { ar: 'كيف تدمج جهات الاتصال المكررة على الآيفون', en: 'How to merge duplicate contacts on iPhone' },
  read: { ar: '٥ دقائق قراءة', en: '5 min read' },
  answer: {
    ar: 'افتح تطبيق جهات الاتصال: إن وجد الآيفون تكرارات يظهر تنبيه تحت بطاقتك في أعلى القائمة، اضغطه ثم ادمجها. لكنه لا يلتقط كل تكرار، مثل جهتين بالرقم نفسه واسمين مختلفين. CleanSpace يجمع الجهات المتشابهة بالاسم الكامل أو برقم الهاتف، ويحفظ نسخة احتياطية قبل الدمج التلقائي، ويعرض الجهات التي بلا اسم أو بلا رقم لتحذفها، وأول ١٠ منها مجانًا. الدمج نفسه يحتاج اشتراك Pro.',
    en: 'Open the Contacts app: if your iPhone finds duplicates, a notice shows under your card at the top of the list; tap it, then merge them. But it doesn’t catch every duplicate, such as two contacts with the same number and different names. CleanSpace groups similar contacts by full name or phone number, saves a backup before merging automatically, and lists contacts with no name or no number so you can delete them, the first 10 for free. Merging itself needs Pro.',
  },
  sections: [
    {
      id: 's1', h: { ar: 'أداة آبل في تطبيق جهات الاتصال', en: 'Apple’s tool in the Contacts app' },
      blocks: [
        { t: 'steps', items: [
          { ar: 'افتح تطبيق جهات الاتصال (iOS 16 أو أحدث).', en: 'Open the Contacts app (iOS 16 or later).' },
          { ar: 'إن وجد الجوال تكرارات يظهر تنبيه تحت بطاقتك في أعلى القائمة. اضغطه لترى القائمة.', en: 'If the phone finds duplicates, a notice shows under your card at the top of the list. Tap it to see them.' },
          { ar: 'ادمجها كلها مرة واحدة، أو افتح كل مجموعة وادمجها وحدها.', en: 'Merge them all at once, or open each group and merge it on its own.' },
        ] },
        { t: 'note', x: { ar: 'إن لم يظهر التنبيه فالجوال لم يجد تكرارات يعرفها. هذا لا يعني أن قائمتك نظيفة: جهتان باسمين مختلفين ورقم واحد لا تظهران عادة.', en: 'If no notice shows, the phone found no duplicates it recognises. That doesn’t mean your list is clean: two contacts with different names and one number usually don’t show.' } },
      ],
    },
    {
      id: 's2', h: { ar: 'ادمجها مع CleanSpace', en: 'Merge them with CleanSpace' },
      blocks: [
        { t: 'howto', alt: { ar: 'جهات الاتصال في CleanSpace', en: 'Contacts in CleanSpace' }, steps: [
          { ar: 'من الشاشة الرئيسية اضغط «جهات الاتصال»، واسمح للتطبيق بالوصول إليها.', en: 'On the Home screen tap Contacts, and allow the app to access them.' },
          { ar: 'في «المكررة» تجد الجهات المتشابهة مجمّعة: نفس الاسم الأول والأخير، أو رقم هاتف مشترك.', en: 'Under Duplicates you’ll find similar contacts grouped: the same first and last name, or a shared phone number.' },
          { ar: 'اضغط «دمج N تلقائيًا» لتدمج المجموعات التي تتطابق أسماؤها كلها. يحفظ التطبيق نسخة احتياطية باسم «قبل الدمج» أولًا.', en: 'Tap Merge N automatically to merge the groups whose names all match. The app saves a Before merge backup first.' },
          { ar: 'أو افتح أي مجموعة واختر «دمج في بطاقة واحدة»، أو «حفظ الباقي كجهة اتصال منفصلة» إن لم تكن كلها الشخص نفسه.', en: 'Or open any group and choose Merge into one card, or Save the rest as a separate contact if they aren’t all the same person.' },
        ] },
        { t: 'path', parts: [{ ar: 'الرئيسية', en: 'Home' }, { ar: 'جهات الاتصال', en: 'Contacts' }] },
        { t: 'note', tip: true, icon: 'clock.arrow.circlepath', x: { ar: 'دمج مجموعة واحدة لا يحفظ نسخة تلقائيًا. قبل أن تبدأ، افتح «النسخ الاحتياطي» واضغط «انسخ الآن»، فتستطيع الاستعادة إن غيّرت رأيك.', en: 'Merging a single group doesn’t save a backup automatically. Before you start, open Backups and tap Back up now, so you can restore if you change your mind.' } },
        { t: 'limit', x: { ar: 'الفحص والنسخ الاحتياطي مجانيان، والدمج يحتاج اشتراك Pro.', en: 'Scanning and backups are free; merging needs Pro.' } },
      ],
    },
    {
      id: 's3', h: { ar: 'جهات بلا اسم أو بلا رقم', en: 'Contacts with no name or no number' },
      blocks: [
        { t: 'p', x: { ar: 'جهات قديمة بلا اسم، أو باسم بلا رقم، تملأ القائمة وتربك البحث. في CleanSpace افتح «غير المكتملة» لتراها كلها في مكان واحد، وحدّد ما لا تحتاجه واحذفه. أول ١٠ جهات تحذفها مجانية، والحذف لا يمكن التراجع عنه، فراجع القائمة أولًا.', en: 'Old contacts with no name, or a name with no number, clutter the list and confuse search. In CleanSpace open Incomplete to see them all in one place, then select what you don’t need and delete it. Your first 10 deletions are free, and deleting can’t be undone, so check the list first.' } },
      ],
    },
    {
      id: 's4', h: { ar: 'كيف يقرّر التطبيق أن جهتين مكررتان', en: 'How the app decides two contacts are duplicates' },
      blocks: [
        { t: 'table', head: [{ ar: 'الحالة', en: 'Case' }, { ar: 'تُعدّ مكررة؟', en: 'Counted as duplicate?' }],
          rows: [
            { cells: [{ ar: 'نفس الاسم الأول والأخير', en: 'Same first and last name' }, { ar: 'نعم', en: 'Yes' }] },
            { cells: [{ ar: 'رقم هاتف مشترك، ولو اختلفت الصيغة (+962 أو 07)', en: 'A shared phone number, even in a different format (+44 or 07)' }, { ar: 'نعم، بمقارنة آخر ١٠ أرقام', en: 'Yes, by comparing the last 10 digits' }] },
            { cells: [{ ar: 'بريد إلكتروني مشترك فقط', en: 'Only a shared email' }, { ar: 'لا', en: 'No' }] },
            { cells: [{ ar: 'أرقام قصيرة (أقل من ٧ أرقام)', en: 'Short numbers (under 7 digits)' }, { ar: 'لا، تُتجاهل', en: 'No, they’re ignored' }] },
          ] },
        { t: 'p', x: { ar: 'الدمج التلقائي يقتصر على المجموعات التي تتطابق أسماؤها كلها. أما المجموعات المتشابهة بالرقم فقط فتراجعها وتدمجها بنفسك، لأن الرقم الواحد قد يكون لشخصين (مثل رقم البيت).', en: 'Automatic merge is limited to groups whose names all match. Groups that only share a number you review and merge yourself, because one number can belong to two people (such as a home phone).' } },
        { t: 'cta', h: { ar: 'نظّف جهات الاتصال بأمان', en: 'Clean up your contacts safely' }, p: { ar: 'الفحص والنسخ الاحتياطي مجانيان، والتطبيق يحفظ نسخة قبل الدمج التلقائي.', en: 'Scanning and backups are free, and the app saves a backup before merging automatically.' } },
      ],
    },
  ],
  faq: [
    { arQ: 'كيف أدمج جهات الاتصال المكررة في الآيفون؟', enQ: 'How do I merge duplicate contacts on iPhone?', arA: 'في تطبيق جهات الاتصال (iOS 16 أو أحدث) يظهر تنبيه تحت بطاقتك إن وُجدت تكرارات، اضغطه ثم ادمج. وإن أردت أن تلتقط التكرارات بالرقم أيضًا، فاستخدم تطبيقًا مثل CleanSpace.', enA: 'In the Contacts app (iOS 16 or later), a notice shows under your card if there are duplicates; tap it, then merge. To also catch duplicates by number, use an app like CleanSpace.' },
    { arQ: 'لماذا لا يظهر تنبيه التكرارات في جهات الاتصال؟', enQ: 'Why don’t I see the duplicates notice in Contacts?', arA: 'لأن الجوال لم يجد تكرارات يعرفها. لكنه قد لا يلتقط جهتين برقم واحد واسمين مختلفين.', enA: 'Because the phone found no duplicates it recognises. But it may miss two contacts with one number and different names.' },
    { arQ: 'هل الدمج يحذف أرقامًا أو بريدًا؟', enQ: 'Does merging delete numbers or emails?', arA: 'لا. في CleanSpace كل مجموعة تصبح جهة واحدة تحتفظ بكل رقم وبريد.', enA: 'No. In CleanSpace each group becomes one contact that keeps every number and email.' },
    { arQ: 'هل أستطيع التراجع عن الدمج؟', enQ: 'Can I undo a merge?', arA: 'نعم إن كانت لديك نسخة: الدمج التلقائي يحفظ نسخة «قبل الدمج» أولًا، ويمكنك الاستعادة من «النسخ الاحتياطي». ودمج مجموعة واحدة لا يحفظ نسخة تلقائيًا، فاضغط «انسخ الآن» قبله.', enA: 'Yes, if you have a backup: automatic merge saves a Before merge backup first, and you can restore it from Backups. Merging a single group doesn’t save one automatically, so tap Back up now first.' },
    { arQ: 'هل دمج جهات الاتصال مجاني في CleanSpace؟', enQ: 'Is merging contacts free in CleanSpace?', arA: 'الفحص والنسخ الاحتياطي والاستعادة مجانية، وكذلك حذف أول ١٠ جهات اتصال. الدمج يحتاج اشتراك Pro.', enA: 'Scanning, backups and restoring are free, and so is deleting your first 10 contacts. Merging needs Pro.' },
    { arQ: 'هل تُرفع جهات اتصالي إلى أي خادم؟', enQ: 'Are my contacts uploaded to any server?', arA: 'لا. الفحص والدمج والنسخ الاحتياطي تتم كلها على جوالك.', enA: 'No. Scanning, merging and backups all happen on your phone.' },
  ],
  related: [
    { to: '/guides/delete-duplicate-photos', icon: 'doc.text.magnifyingglass', h: { ar: 'كيف تحذف الصور المكررة والمتشابهة من الآيفون', en: 'How to delete duplicate and similar photos on iPhone' }, more: { ar: 'اقرأ الدليل', en: 'Read the guide' } },
    { to: '/guides/iphone-storage-full', icon: 'doc.text.magnifyingglass', h: { ar: 'ذاكرة الآيفون ممتلئة؟ هكذا تحرّر المساحة بدون iCloud', en: 'iPhone storage full? How to free up space without iCloud' }, more: { ar: 'اقرأ الدليل', en: 'Read the guide' } },
    { to: '/pricing', icon: 'tag.fill', h: { ar: 'أسعار CleanSpace: ما المجاني وما يحتاج اشتراك Pro', en: 'CleanSpace pricing: what’s free and what needs Pro' }, more: { ar: 'الأسعار', en: 'Pricing' } },
  ],
  side: { h: { ar: 'جهات اتصال أنظف', en: 'Cleaner contacts' }, p: { ar: 'الفحص والنسخ الاحتياطي مجانيان.', en: 'Scanning and backups are free.' } },
  copy: CONTACTS_COPY,
};

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-guide-contacts',
  imports: [GuideKitComponent],
  template: '<app-guide-kit [g]="g" />',
})
export class GuideContactsComponent {
  readonly g = G;
  constructor() {
    registerGuide(G);
  }
}
