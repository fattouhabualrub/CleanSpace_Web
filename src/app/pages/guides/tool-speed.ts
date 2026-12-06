import { ChangeDetectionStrategy, Component } from '@angular/core';
import { GuideKitComponent, registerGuide } from './guide-kit';
import type { Guide } from './guide-kit.model';
import { SPEED_COPY } from '../../core/seo/copy/tool-speed';

/**
 * Tool page: the Internet Speed test in the app's Tools tab. App facts (Dev, SpeedTest.swift +
 * SpeedTestView.swift): download, upload, ping when idle and under load, and jitter, against the
 * nearest Cloudflare server; 12 s each way (8 s on mobile data / Low Data Mode, capped at 150 MB down
 * + 50 MB up); "Runs for about 30 seconds"; at most 10 tests an hour, 30 s apart; the last 20 results
 * under "Recent tests"; rates video streaming, online gaming and video calls from 1 to 5; free.
 * The estimate on this page runs the app's own scoring (SpeedExperience) in guide-kit.ts.
 */
const G: Guide = {
  slug: 'speed',
  path: 'tools/internet-speed',
  parent: 'tools',
  updated: '2026-12-07',
  crumb: { ar: 'سرعة الإنترنت', en: 'Internet Speed' },
  h1: { ar: 'اختبار سرعة الإنترنت على الآيفون: مجاني وبلا إعلانات', en: 'Internet speed test on iPhone: free, with no ads' },
  read: { ar: '٤ دقائق قراءة', en: '4 min read' },
  answer: {
    ar: 'في CleanSpace افتح «الأدوات» ثم «سرعة الإنترنت» واضغط «ابدأ». خلال نحو 30 ثانية يقيس التطبيق سرعة التنزيل والرفع، والبينغ بدون حمل وأثناء التحميل، والتذبذب، على أقرب خادم Cloudflare، ثم يخبرك إن كان اتصالك يصلح لبث الفيديو والألعاب ومكالمات الفيديو. الاختبار مجاني بالكامل، وعلى بيانات الجوال يكون أقصر ولا يستهلك أكثر من 200 MB.',
    en: 'In CleanSpace open Tools, then Internet Speed, and tap Start. In about 30 seconds the app measures download and upload speed, ping when idle and under load, and jitter, against the nearest Cloudflare server, then tells you whether your connection is good for video streaming, gaming and video calls. The test is completely free, and on mobile data it’s shorter and uses at most 200 MB.',
  },
  sections: [
    {
      id: 's1', h: { ar: 'كيف تختبر سرعة الإنترنت', en: 'How to test your internet speed' },
      blocks: [
        { t: 'howto', alt: { ar: 'اختبار سرعة الإنترنت في CleanSpace', en: 'The internet speed test in CleanSpace' }, steps: [
          { ar: 'افتح تبويب «الأدوات» في CleanSpace، ثم «سرعة الإنترنت».', en: 'Open the Tools tab in CleanSpace, then Internet Speed.' },
          { ar: 'اضغط «ابدأ». يبحث التطبيق عن أقرب خادم، ثم يقيس البينغ، فالتنزيل، فالرفع.', en: 'Tap Start. The app finds the nearest server, then measures ping, download, then upload.' },
          { ar: 'اقرأ النتيجة: السرعتان بالميغابت في الثانية (Mbps)، والبينغ والتذبذب بالمللي ثانية (ms)، وتحتها «ما يصلح له هذا الاتصال».', en: 'Read the result: both speeds in megabits per second (Mbps), ping and jitter in milliseconds (ms), and below them What this connection is good for.' },
          { ar: 'تبقى آخر 20 نتيجة في «الاختبارات الأخيرة»، لتقارن الواي فاي ببيانات الجوال أو غرفة بغرفة.', en: 'The last 20 results stay under Recent tests, so you can compare Wi-Fi with mobile data, or one room with another.' },
        ] },
        { t: 'path', parts: [{ ar: 'الأدوات', en: 'Tools' }, { ar: 'الجهاز', en: 'Device' }, { ar: 'سرعة الإنترنت', en: 'Internet Speed' }] },
        { t: 'limit', x: { ar: 'اختبار السرعة مجاني بالكامل، بلا اشتراك وبلا إعلانات.', en: 'The speed test is completely free, with no subscription and no ads.' } },
      ],
    },
    {
      id: 'try', num: false, h: { ar: 'جرّب: ماذا تعني أرقامك؟', en: 'Try it: what do your numbers mean?' },
      blocks: [
        { t: 'p', x: { ar: 'حرّك المؤشرات حسب نتيجة اختبارك، لترى ما يصلح له اتصالك بنفس طريقة التطبيق.', en: 'Move the sliders to your test result to see what your connection is good for, the same way the app rates it.' } },
        { t: 'calc', kind: 'speed' },
      ],
    },
    {
      id: 's2', h: { ar: 'ماذا يعني كل رقم', en: 'What each number means' },
      blocks: [
        { t: 'table', head: [{ ar: 'القياس', en: 'Measure' }, { ar: 'ماذا يعني', en: 'What it means' }, { ar: 'ما يُعدّ جيدًا', en: 'What counts as good' }],
          rows: [
            { cells: [{ ar: 'التنزيل', en: 'Download' }, { ar: 'سرعة وصول البيانات إليك: الفيديو والتحميل وفتح الصفحات.', en: 'How fast data reaches you: video, downloads and loading pages.' }, { ar: '50 Mbps أو أكثر لبث مريح، و100 أو أكثر للأفضل', en: '50 Mbps or more for smooth streaming, 100 or more for the best' }] },
            { cells: [{ ar: 'الرفع', en: 'Upload' }, { ar: 'سرعة خروج البيانات منك: إرسال الفيديو والنسخ الاحتياطي.', en: 'How fast data leaves you: sending videos and backups.' }, { ar: 'كلما زاد أسرع الإرسال', en: 'The higher, the faster you send' }] },
            { cells: [{ ar: 'البينغ بدون حمل', en: 'Ping when idle' }, { ar: 'زمن ذهاب الإشارة وعودتها حين لا يكون الاتصال مشغولًا.', en: 'The round trip time when the connection isn’t busy.' }, { ar: 'أقل من 20 ms ممتاز، وحتى 50 مقبول', en: 'Under 20 ms is great, up to 50 is fine' }] },
            { cells: [{ ar: 'البينغ أثناء التحميل', en: 'Ping under load' }, { ar: 'البينغ نفسه أثناء التنزيل أو الرفع. إن قفز كثيرًا تتقطع الألعاب والمكالمات حين يحمّل شيء آخر.', en: 'The same ping during download or upload. If it jumps a lot, games and calls stutter while something else downloads.' }, { ar: 'أن يزيد أقل من 20 ms عن البينغ بدون حمل', en: 'Less than 20 ms above the idle ping' }] },
            { cells: [{ ar: 'التذبذب', en: 'Jitter' }, { ar: 'مقدار تغيّر البينغ من لحظة لأخرى. الكبير منه يقطّع الصوت في المكالمات.', en: 'How much ping changes from moment to moment. A lot of it breaks up voice on calls.' }, { ar: 'أقل من 10 ms', en: 'Under 10 ms' }] },
          ] },
        { t: 'note', x: { ar: 'للألعاب ومكالمات الفيديو، البينغ والتذبذب أهم من السرعة: اتصال بـ 30 Mbps وبينغ منخفض أفضل للعب من 300 Mbps وبينغ مرتفع.', en: 'For gaming and video calls, ping and jitter matter more than speed: 30 Mbps with low ping beats 300 Mbps with high ping for play.' } },
      ],
    },
    {
      id: 's3', h: { ar: 'كم يستهلك الاختبار من البيانات؟', en: 'How much data does the test use?' },
      blocks: [
        { t: 'cards', cards: [
          { icon: 'house.fill', color: 'var(--c-blue)', h: { ar: 'على الواي فاي', en: 'On Wi-Fi' }, p: { ar: 'يستغرق نحو 30 ثانية، ويزداد استهلاك البيانات كلما زادت سرعتك.', en: 'Runs for about 30 seconds, and data use grows with your speed.' } },
          { icon: 'iphone.gen3', color: 'var(--c-green)', h: { ar: 'على بيانات الجوال', en: 'On mobile data' }, p: { ar: 'يكون الاختبار أقصر ولا يستهلك أكثر من 200 MB، ويخبرك التطبيق بذلك قبل أن يبدأ.', en: 'The test is shorter and uses at most 200 MB, and the app tells you so before it starts.' } },
        ] },
        { t: 'p', x: { ar: 'يمكنك إجراء 10 اختبارات كحد أقصى في الساعة، بفاصل 30 ثانية بين الاختبار والآخر، حتى لا يستهلك الاختبار باقتك أو يضغط على الخادم.', en: 'You can run up to 10 tests an hour, 30 seconds apart, so testing doesn’t eat your data plan or load the server.' } },
      ],
    },
    {
      id: 's4', h: { ar: 'الإنترنت بطيء؟ جرّب هذا أولًا', en: 'Slow internet? Try this first' },
      blocks: [
        { t: 'steps', items: [
          { ar: 'اختبر قرب الراوتر ثم في الغرفة التي تشكو منها: إن اختلفت النتيجة كثيرًا فالمشكلة في تغطية الواي فاي لا في الخط.', en: 'Test next to the router, then in the room you’re having trouble in: if the results differ a lot, the problem is Wi-Fi coverage, not the line.' },
          { ar: 'إن كان البينغ أثناء التحميل أعلى بكثير منه بدون حمل، فأوقف التنزيلات والتحديثات والنسخ الاحتياطي على الأجهزة الأخرى، وأعد الاختبار.', en: 'If ping under load is much higher than idle ping, pause downloads, updates and backups on your other devices, and test again.' },
          { ar: 'أعد تشغيل الراوتر والجوال، ثم قارن النتيجة بنتيجتك السابقة في «الاختبارات الأخيرة».', en: 'Restart the router and the phone, then compare with your earlier result under Recent tests.' },
          { ar: 'إن بقيت السرعة أقل بكثير مما تدفع ثمنه في أوقات مختلفة من اليوم، فاعرض النتائج على مزوّد الخدمة.', en: 'If speed stays well below what you pay for at different times of day, show the results to your provider.' },
        ] },
        { t: 'cta', h: { ar: 'اختبر اتصالك مجانًا', en: 'Test your connection for free' }, p: { ar: 'تنزيل ورفع وبينغ وتذبذب في نحو 30 ثانية، بلا اشتراك.', en: 'Download, upload, ping and jitter in about 30 seconds, with no subscription.' } },
      ],
    },
  ],
  faq: [
    { arQ: 'كيف أختبر سرعة الإنترنت على الآيفون؟', enQ: 'How do I test internet speed on iPhone?', arA: 'افتح «الأدوات» في CleanSpace، ثم «سرعة الإنترنت»، واضغط «ابدأ». تحصل خلال نحو 30 ثانية على سرعة التنزيل والرفع والبينغ والتذبذب.', enA: 'Open Tools in CleanSpace, then Internet Speed, and tap Start. In about 30 seconds you get download and upload speed, ping and jitter.' },
    { arQ: 'ما هي سرعة الإنترنت الجيدة؟', enQ: 'What is a good internet speed?', arA: 'لبث الفيديو، 50 Mbps أو أكثر مريحة و100 أو أكثر للأفضل. وللألعاب والمكالمات، البينغ تحت 20 ms والتذبذب تحت 10 ms أهم من السرعة.', enA: 'For streaming, 50 Mbps or more is comfortable and 100 or more is best. For gaming and calls, ping under 20 ms and jitter under 10 ms matter more than speed.' },
    { arQ: 'ما هو البينغ وما هو التذبذب؟', enQ: 'What are ping and jitter?', arA: 'البينغ هو زمن ذهاب الإشارة إلى الخادم وعودتها بالمللي ثانية. والتذبذب هو مقدار تغيّر البينغ من لحظة لأخرى. كلاهما كلما قلّ كان أفضل.', enA: 'Ping is the time a signal takes to reach the server and come back, in milliseconds. Jitter is how much ping changes from moment to moment. Lower is better for both.' },
    { arQ: 'لماذا يقيس التطبيق البينغ أثناء التحميل؟', enQ: 'Why does the app measure ping under load?', arA: 'لأن اتصالات كثيرة تبدو سريعة وهي فارغة، ثم يقفز البينغ حين يحمّل شيء آخر، فتتقطع الألعاب والمكالمات. هذا القياس يكشف ذلك.', enA: 'Because many connections look fast when idle, then ping jumps when something else downloads, and games and calls stutter. This measure shows it.' },
    { arQ: 'هل يستهلك اختبار السرعة بيانات الجوال؟', enQ: 'Does the speed test use mobile data?', arA: 'نعم، لكن على بيانات الجوال يكون الاختبار أقصر ولا يستهلك أكثر من 200 MB، ويخبرك التطبيق بذلك قبل أن يبدأ.', enA: 'Yes, but on mobile data the test is shorter and uses at most 200 MB, and the app tells you so before it starts.' },
    { arQ: 'هل اختبار السرعة مجاني؟', enQ: 'Is the speed test free?', arA: 'نعم، مجاني بالكامل بلا اشتراك وبلا إعلانات، حتى 10 اختبارات في الساعة.', enA: 'Yes, completely free with no subscription and no ads, up to 10 tests an hour.' },
  ],
  related: [
    { to: '/tools/speaker-cleaner', icon: 'speaker.wave.3.fill', h: { ar: 'منظف السماعة: أخرج الماء والغبار من سماعة الآيفون', en: 'Speaker Cleaner: get water and dust out of your iPhone speaker' }, more: { ar: 'جرّب الأداة', en: 'Try the tool' } },
    { to: '/guides/iphone-storage-full', icon: 'doc.text.magnifyingglass', h: { ar: 'ذاكرة الآيفون ممتلئة؟ هكذا تحرّر المساحة بدون iCloud', en: 'iPhone storage full? How to free up space without iCloud' }, more: { ar: 'اقرأ الدليل', en: 'Read the guide' } },
    { to: '/pricing', icon: 'tag.fill', h: { ar: 'أسعار CleanSpace: ما المجاني وما يحتاج اشتراك Pro', en: 'CleanSpace pricing: what’s free and what needs Pro' }, more: { ar: 'الأسعار', en: 'Pricing' } },
  ],
  side: { h: { ar: 'اختبر اتصالك', en: 'Test your connection' }, p: { ar: 'مجاني بالكامل، في نحو 30 ثانية.', en: 'Completely free, in about 30 seconds.' } },
  copy: SPEED_COPY,
};

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-tool-speed',
  imports: [GuideKitComponent],
  template: '<app-guide-kit [g]="g" />',
})
export class ToolSpeedComponent {
  readonly g = G;
  constructor() {
    registerGuide(G);
  }
}
