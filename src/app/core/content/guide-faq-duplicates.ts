import type { FaqItem } from './faq';

/**
 * FAQ of the guide "How to delete duplicate and similar photos on iPhone" (/guides/delete-duplicate-photos), authored once: the guide renders it and registers it
 * with StructuredDataService, which emits it as FAQPage for that URL, so the page and the markup
 * can't drift. Kept in its own file so it ships in that guide's chunk only, not in the shell.
 * Questions are worded the way people ask answer engines (docs/studies/aeo/questions.json in the
 * app repo).
 */
export const DUPLICATES_FAQ: readonly FaqItem[] = [
  {
    arQ: 'هل الآيفون فيه ميزة لحذف الصور المكررة؟',
    enQ: 'Does iPhone have a built-in way to delete duplicate photos?',
    arA: 'نعم، منذ iOS 16: ألبوم «التكرارات» في تطبيق الصور يجمع الصور والفيديوهات المكررة ويتيح دمجها. لكنه لا يشمل اللقطات المتشابهة ولا المتتابعة.',
    enA: 'Yes, since iOS 16: the Duplicates album in the Photos app gathers duplicate photos and videos and lets you merge them. It doesn’t include similar shots or bursts.',
  },
  {
    arQ: 'لماذا لا يظهر ألبوم «التكرارات» أو لا يعرض كل الصور؟',
    enQ: 'Why is the Duplicates album missing or not showing all my duplicates?',
    arA: 'يظهر بعد أن ينتهي الآيفون من فهرسة المكتبة، وقد يستغرق ذلك أيامًا في المكتبات الكبيرة، ولا يظهر إلا إن وجد تكرارات. وهو لا يعرض الصور المتشابهة.',
    enA: 'It appears once your iPhone has finished indexing the library, which can take days for a large one, and only if it has found duplicates. It doesn’t show similar photos.',
  },
  {
    arQ: 'كيف أحذف الصور المتشابهة وأحتفظ بأحلاها؟',
    enQ: 'How do I delete similar photos and keep the best one?',
    arA: 'تطبيق الصور لا يجمع المتشابهة، فإما أن تقارنها يدويًا، أو تستخدم تطبيقًا مثل CleanSpace يجمعها ويختار الأوضح منها تلقائيًا.',
    enA: 'The Photos app doesn’t group similar shots, so either compare them by hand or use an app like CleanSpace, which groups them and picks the sharpest one for you.',
  },
  {
    arQ: 'إذا حذفت الصور المكررة، هل تُحذف من iCloud؟',
    enQ: 'If I delete duplicate photos, are they deleted from iCloud too?',
    arA: 'نعم، إذا كانت «صور iCloud» مفعّلة: الحذف ينعكس على كل أجهزتك، فتتوفر مساحة iCloud أيضًا.',
    enA: 'Yes, if iCloud Photos is on: the deletion applies to all your devices, so you free iCloud space too.',
  },
  {
    arQ: 'حذفت صورة بالغلط، هل أستطيع استرجاعها؟',
    enQ: 'I deleted a photo by mistake. Can I get it back?',
    arA: 'نعم، خلال ٣٠ يومًا من ألبوم «المحذوفة مؤخرًا» في تطبيق الصور، ما لم تفرغه.',
    enA: 'Yes, within 30 days, from the Recently Deleted album in the Photos app, unless you have emptied it.',
  },
  {
    arQ: 'هل يرفع CleanSpace صوري إلى الإنترنت؟',
    enQ: 'Does CleanSpace upload my photos?',
    arA: 'لا. المقارنة والحذف يتمّان على جهازك بالكامل، ولا يحتاج التطبيق حسابًا ولا اتصالًا.',
    enA: 'No. Comparing and deleting happen entirely on your device, and the app needs no account and no connection.',
  },
  {
    arQ: 'كم أستطيع أن أحذف مجانًا؟',
    enQ: 'How much can I delete for free?',
    arA: 'الفحص الكامل واكتشاف المكرر والمتشابه مجانيان، وأول ١٠٠ ميغابايت من الحذف مجانية بلا اشتراك.',
    enA: 'The full scan and finding duplicates and look-alikes are free, and the first 100 MB of deleting is free with no subscription.',
  },
];
