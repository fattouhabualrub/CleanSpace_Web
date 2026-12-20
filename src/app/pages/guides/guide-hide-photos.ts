import { ChangeDetectionStrategy, Component } from '@angular/core';
import { GuideKitComponent, registerGuide } from './guide-kit';
import type { Guide } from './guide-kit.model';
import { HIDE_PHOTOS_COPY } from '../../core/seo/copy/guide-hide-photos';

/**
 * Guide: hide and lock photos on iPhone. Answers the "vault" questions in
 * docs/studies/aeo/questions.json. Apple: the Hidden album (under Utilities) is locked with Face ID /
 * Touch ID / the device passcode since iOS 16, and can be removed from view; hidden photos still sync
 * with iCloud Photos. App facts (Dev): the vault has its own 4-digit passcode, optional Face ID,
 * a growing lockout after 5 wrong tries, AES-GCM encryption on the device only (not in iCloud or
 * backups, unrecoverable), and asks before removing originals (which then go to Recently Deleted). In app
 * 2.1.0 adding to the vault needs Pro; opening it, viewing, saving back to Photos and deleting
 * inside it stay free.
 */
const G: Guide = {
  slug: 'hide-photos',
  path: 'guides/hide-photos',
  updated: '2026-12-20',
  crumb: { ar: 'إخفاء الصور', en: 'Hide photos' },
  h1: { ar: 'كيف تخفي الصور وتقفلها على الآيفون', en: 'How to hide and lock photos on iPhone' },
  read: { ar: '٥ دقائق قراءة', en: '5 min read' },
  answer: {
    ar: 'في تطبيق الصور افتح الصورة واضغط زر المزيد ثم «إخفاء»، فتنتقل إلى ألبوم «المخفية» ضمن «أخرى»، وهو مقفل ببصمة الوجه أو الإصبع أو رمز الجوال منذ iOS 16. لكن من يعرف رمز جوالك يستطيع فتحه، وإن كانت «صور iCloud» مفعّلة فالصور تبقى في iCloud. إن أردت قفلًا منفصلًا، فخزنة CleanSpace لها رمز خاص من ٤ أرقام، وتشفّر الصور على جهازك فقط. انتبه: ما في الخزنة لا يُحفظ في iCloud ولا في النسخ الاحتياطية، فاحتفظ بنسخة مما لا تريد خسارته.',
    en: 'In the Photos app, open the photo, tap the More button, then Hide: it moves to the Hidden album under Utilities, which is locked with Face ID, Touch ID or your phone’s passcode since iOS 16. But anyone who knows your phone passcode can open it, and if iCloud Photos is on, the photos stay in iCloud. If you want a separate lock, the CleanSpace vault has its own 4-digit passcode and encrypts photos on your device only. Note: what’s in the vault isn’t saved to iCloud or backups, so keep a copy of anything you can’t afford to lose.',
  },
  sections: [
    {
      id: 's1', h: { ar: 'ألبوم «المخفية» في تطبيق الصور', en: 'The Hidden album in Photos' },
      blocks: [
        { t: 'steps', items: [
          { ar: 'افتح الصورة أو الفيديو، اضغط زر المزيد (النقاط الثلاث)، ثم «إخفاء».', en: 'Open the photo or video, tap the More button (three dots), then Hide.' },
          { ar: 'تجد ما أخفيته في ألبوم «المخفية» ضمن «أخرى»، ويُفتح ببصمة الوجه أو الإصبع أو رمز الجوال.', en: 'You’ll find what you hid in the Hidden album under Utilities, which opens with Face ID, Touch ID or your phone’s passcode.' },
          { ar: 'ويمكنك إخفاء الألبوم نفسه من القائمة من إعدادات تطبيق الصور.', en: 'You can also hide the album itself from the list in the Photos settings.' },
        ] },
        { t: 'path', parts: [{ ar: 'الصور', en: 'Photos' }, { ar: 'أخرى', en: 'Utilities' }, { ar: 'المخفية', en: 'Hidden' }] },
        { t: 'note', x: { ar: 'قفل «المخفية» هو قفل جوالك نفسه: من يعرف رمز الجوال يفتحه. وإن كانت «صور iCloud» مفعّلة، فالصور المخفية تبقى فيها وتظهر على أجهزتك الأخرى بعد فتح القفل.', en: 'The Hidden album’s lock is your phone’s own lock: anyone who knows the passcode can open it. And if iCloud Photos is on, hidden photos stay in it and show on your other devices once unlocked.' } },
      ],
    },
    {
      id: 's2', h: { ar: 'قفل منفصل: خزنة CleanSpace', en: 'A separate lock: the CleanSpace vault' },
      blocks: [
        { t: 'howto', shot: 'vault', alt: { ar: 'الخزنة في CleanSpace', en: 'The vault in CleanSpace' }, steps: [
          { ar: 'افتح «الخزنة» واختر رمزًا من ٤ أرقام. ومن زر المزيد داخل الخزنة يمكنك تفعيل «استخدام Face ID».', en: 'Open the Vault and choose a 4-digit passcode. From the More button inside the vault you can turn on Use Face ID.' },
          { ar: 'اضغط «استيراد صورة أو مقطع فيديو» لتختار من مكتبتك، أو «التقاط صورة أو مقطع فيديو» من الكاميرا مباشرة.', en: 'Tap Import a photo or video to pick from your library, or Capture a photo or video straight from the camera.' },
          { ar: 'يسألك التطبيق: «حذف النسخ الأصلية من مكتبة الصور؟». إن وافقت تنتقل إلى «المحذوفة مؤخرًا»، فأفرغها لتختفي تمامًا.', en: 'The app asks whether to remove the originals from your photo library. If you agree they move to Recently Deleted, so empty it for them to be gone for good.' },
          { ar: 'بعد ٥ محاولات خاطئة يقفل التطبيق الخزنة لثوانٍ تزيد مع كل محاولة.', en: 'After 5 wrong tries the app locks the vault for a few seconds, longer with every try.' },
        ] },
        { t: 'limit', x: { ar: 'إضافة الصور أو الفيديوهات إلى الخزنة تحتاج اشتراك Pro. أما فتحها وإرجاع ما فيها إلى تطبيق الصور والحذف منها فمجانية.', en: 'Adding photos or videos to the vault needs Pro. Opening it, saving back to Photos and deleting inside it stay free.' } },
      ],
    },
    {
      id: 's3', h: { ar: 'الفرق بين الطريقتين', en: 'The difference between the two' },
      blocks: [
        { t: 'table', head: [{ ar: '', en: '' }, { ar: 'ألبوم «المخفية»', en: 'Hidden album' }, { ar: 'خزنة CleanSpace', en: 'CleanSpace vault' }],
          rows: [
            { cells: [{ ar: 'القفل', en: 'Lock' }, { ar: 'رمز الجوال أو بصمته', en: 'The phone’s passcode or Face ID' }, { ar: 'رمز خاص من ٤ أرقام، وبصمة اختيارية', en: 'Its own 4-digit passcode, optional Face ID' }] },
            { cells: [{ ar: 'iCloud', en: 'iCloud' }, { ar: 'نعم، مع «صور iCloud»', en: 'Yes, with iCloud Photos' }, { ar: 'لا: على هذا الجهاز فقط', en: 'No: on this device only' }] },
            { cells: [{ ar: 'التشفير', en: 'Encryption' }, { ar: 'حماية iOS العادية', en: 'iOS’s standard protection' }, { ar: 'تشفير إضافي داخل التطبيق', en: 'Extra encryption inside the app' }] },
            { cells: [{ ar: 'إن فقدت الجوال', en: 'If you lose the phone' }, { ar: 'تبقى في iCloud إن كانت «صور iCloud» مفعّلة', en: 'They stay in iCloud if iCloud Photos is on' }, { ar: 'تضيع مع الجوال', en: 'They’re lost with the phone' }] },
            { cells: [{ ar: 'السعر', en: 'Price' }, { ar: 'مجاني', en: 'Free' }, { ar: 'مع Pro', en: 'With Pro' }] },
          ] },
        { t: 'note', x: { ar: 'لأن الخزنة لا تُحفظ في iCloud ولا في النسخ الاحتياطية، فحذف التطبيق أو فقدان الجوال يعني فقدان ما فيها. احتفظ بنسخة في مكان آمن مما لا تريد خسارته.', en: 'Because the vault isn’t saved to iCloud or backups, deleting the app or losing the phone means losing what’s inside. Keep a copy somewhere safe of anything you can’t afford to lose.' } },
        { t: 'cta', h: { ar: 'اقفل صورك في الخزنة', en: 'Lock your photos in the vault' }, p: { ar: 'رمز خاص منفصل عن رمز جوالك، وتشفير على جهازك. إضافة الصور تحتاج اشتراك Pro.', en: 'Its own passcode, separate from your phone’s, and encryption on your device. Adding photos needs Pro.' } },
      ],
    },
  ],
  faq: [
    { arQ: 'كيف أخفي صورة في الآيفون؟', enQ: 'How do I hide a photo on iPhone?', arA: 'افتح الصورة واضغط زر المزيد ثم «إخفاء». تنتقل إلى ألبوم «المخفية» ضمن «أخرى».', enA: 'Open the photo, tap the More button, then Hide. It moves to the Hidden album under Utilities.' },
    { arQ: 'هل ألبوم «المخفية» مقفل؟', enQ: 'Is the Hidden album locked?', arA: 'نعم، منذ iOS 16 يُفتح ببصمة الوجه أو الإصبع أو رمز الجوال. لكن من يعرف رمز جوالك يستطيع فتحه.', enA: 'Yes, since iOS 16 it opens with Face ID, Touch ID or your phone’s passcode. But anyone who knows your passcode can open it.' },
    { arQ: 'كيف أقفل الصور برمز غير رمز الجوال؟', enQ: 'How do I lock photos with a passcode other than my phone’s?', arA: 'استخدم خزنة مثل خزنة CleanSpace: رمز خاص من ٤ أرقام، وتشفير على جهازك. وإضافة الصور إليها تحتاج اشتراك Pro.', enA: 'Use a vault like the CleanSpace vault: its own 4-digit passcode and encryption on your device. Adding photos to it needs Pro.' },
    { arQ: 'هل الصور المخفية تبقى في iCloud؟', enQ: 'Do hidden photos stay in iCloud?', arA: 'نعم إن كانت «صور iCloud» مفعّلة: صور ألبوم «المخفية» تبقى فيها. أما خزنة CleanSpace فتبقى على جهازك فقط.', enA: 'Yes, if iCloud Photos is on: photos in the Hidden album stay in it. The CleanSpace vault stays on your device only.' },
    { arQ: 'ماذا يحدث لصور الخزنة إن حذفت التطبيق؟', enQ: 'What happens to vault photos if I delete the app?', arA: 'تُحذف معه، لأنها محفوظة داخل التطبيق فقط ولا تدخل iCloud ولا النسخ الاحتياطية. أخرج ما تحتاجه قبل حذف التطبيق.', enA: 'They’re deleted with it, because they’re stored inside the app only and aren’t in iCloud or backups. Take out what you need before deleting the app.' },
    { arQ: 'نسيت رمز الخزنة، ماذا أفعل؟', enQ: 'I forgot my vault passcode. What now?', arA: 'اضغط «نسيت رمز الدخول؟»: يتحقق التطبيق أنك صاحب الجهاز ويبقي محتوى الخزنة. وإن تعذّر ذلك، فالخيار الوحيد مسح الخزنة.', enA: 'Tap Forgot passcode?: the app checks you’re the device owner and keeps the vault’s contents. If that fails, the only option is to erase the vault.' },
  ],
  related: [
    { to: '/guides/delete-duplicate-photos', icon: 'doc.text.magnifyingglass', h: { ar: 'كيف تحذف الصور المكررة والمتشابهة من الآيفون', en: 'How to delete duplicate and similar photos on iPhone' }, more: { ar: 'اقرأ الدليل', en: 'Read the guide' } },
    { to: '/guides/icloud-storage-full', icon: 'doc.text.magnifyingglass', h: { ar: 'تخزين iCloud ممتلئ؟ هكذا تفرّغه دون أن تدفع أكثر', en: 'iCloud storage full? How to free it up without paying more' }, more: { ar: 'اقرأ الدليل', en: 'Read the guide' } },
    { to: '/pricing', icon: 'tag.fill', h: { ar: 'أسعار CleanSpace: ما المجاني وما يحتاج اشتراك Pro', en: 'CleanSpace pricing: what’s free and what needs Pro' }, more: { ar: 'الأسعار', en: 'Pricing' } },
  ],
  side: { h: { ar: 'قفل منفصل لصورك', en: 'A separate lock for your photos' }, p: { ar: 'رمز خاص منفصل عن رمز جوالك، وتشفير على جهازك. إضافة الصور تحتاج اشتراك Pro.', en: 'Its own passcode, separate from your phone’s, and encryption on your device. Adding photos needs Pro.' } },
  copy: HIDE_PHOTOS_COPY,
};

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-guide-hide-photos',
  imports: [GuideKitComponent],
  template: '<app-guide-kit [g]="g" />',
})
export class GuideHidePhotosComponent {
  readonly g = G;
  constructor() {
    registerGuide(G);
  }
}
