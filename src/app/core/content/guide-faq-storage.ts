import type { FaqItem } from './faq';

/**
 * FAQ of the guide "iPhone storage full?" (/guides/iphone-storage-full), authored once: the guide renders it and registers it
 * with StructuredDataService, which emits it as FAQPage for that URL, so the page and the markup
 * can't drift. Kept in its own file so it ships in that guide's chunk only, not in the shell.
 * Questions are worded the way people ask answer engines (docs/studies/aeo/questions.json in the
 * app repo).
 */
export const STORAGE_FAQ: readonly FaqItem[] = [
  {
    arQ: 'هل حذف الصور من الآيفون يحذفها من iCloud؟',
    enQ: 'Does deleting photos from iPhone delete them from iCloud?',
    arA: 'نعم، إذا كانت «صور iCloud» مفعّلة: الحذف ينعكس على كل أجهزتك، كما لو حذفتها من تطبيق الصور مباشرة.',
    enA: 'Yes, if iCloud Photos is on: the deletion applies to all your devices, just as if you deleted them in the Photos app.',
  },
  {
    arQ: 'هل يرفع CleanSpace صوري إلى الإنترنت؟',
    enQ: 'Does CleanSpace upload my photos?',
    arA: 'لا. الفحص والحذف يتمّان على جهازك بالكامل، ويعمل التطبيق حتى بدون اتصال.',
    enA: 'No. Scanning and deleting happen entirely on your device, and the app works even offline.',
  },
  {
    arQ: 'كم أستطيع أن أنظف مجانًا؟',
    enQ: 'How much can I clean for free?',
    arA: 'الفحص الكامل واكتشاف المكرر والمتشابه مجانيان، وأول ١٠٠ ميغابايت من الحذف مجانية بلا اشتراك.',
    enA: 'The full scan and finding duplicates and look-alikes are free, and the first 100 MB of cleaning is free with no subscription.',
  },
];
