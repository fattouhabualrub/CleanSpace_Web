import type { FaqItem } from './faq';

/**
 * FAQ of the guide "How to shrink videos on iPhone" (/guides/compress-iphone-video), authored once:
 * the guide renders it and registers it with StructuredDataService (FAQPage). Kept in its own file
 * so it ships in that guide's chunk only. Sizes are Apple's own; the CleanSpace facts come from the
 * app (audio passed through untouched, original to Recently Deleted, compression is Pro).
 */
export const VIDEO_FAQ: readonly FaqItem[] = [
  {
    arQ: 'هل يوجد في الآيفون خيار لضغط الفيديو؟',
    enQ: 'Does iPhone have an option to compress video?',
    arA: 'لا يوجد زر مباشر في تطبيق الصور. يمكنك تصغير ما تصوّره لاحقًا من إعدادات الكاميرا، وقصّ الفيديو أو تصديره بدقة أقل من iMovie، أو استخدام تطبيق ضغط.',
    enA: 'There’s no direct button in the Photos app. You can make future recordings smaller in Camera settings, trim a video or export it at a lower resolution in iMovie, or use a compression app.',
  },
  {
    arQ: 'هل ضغط الفيديو يخرب الصوت؟',
    enQ: 'Does compressing a video ruin the sound?',
    arA: 'في CleanSpace لا: الصوت يُنسخ كما هو دون إعادة ترميز، والصورة وحدها تُضغط.',
    enA: 'Not in CleanSpace: the sound is copied as it is, without re-encoding; only the picture is compressed.',
  },
  {
    arQ: 'كم يأخذ فيديو 4K على الآيفون؟',
    enQ: 'How much space does 4K video take on iPhone?',
    arA: 'بحسب آبل، نحو 170 ميغابايت للدقيقة بدقة 4K و30 إطارًا، ونحو 400 ميغابايت بـ60 إطارًا، بتنسيق «كفاءة عالية».',
    enA: 'According to Apple, about 170 MB a minute in 4K at 30 fps and about 400 MB at 60 fps, in the High Efficiency format.',
  },
  {
    arQ: 'كيف أعرف أكبر الفيديوهات في جوالي؟',
    enQ: 'How do I find the largest videos on my phone?',
    arA: 'تطبيق الصور لا يرتّبها حسب الحجم. قد تجد «مراجعة الفيديوهات الشخصية» في الإعدادات ‹ عام ‹ تخزين iPhone ‹ الصور، أو يرتّبها لك CleanSpace من الأكبر مع حجم كل واحد.',
    enA: 'The Photos app doesn’t sort them by size. You may find Review Personal Videos in Settings › General › iPhone Storage › Photos, or CleanSpace sorts them for you largest first, with each one’s size.',
  },
  {
    arQ: 'هل أخسر الفيديو الأصلي بعد الضغط؟',
    enQ: 'Do I lose the original video after compressing?',
    arA: 'في CleanSpace ينتقل الأصل إلى «المحذوفة مؤخرًا» بعد تأكيدك، فيبقى ٣٠ يومًا تستطيع استرجاعه خلالها.',
    enA: 'In CleanSpace the original moves to Recently Deleted once you confirm, so it stays there for 30 days and you can get it back.',
  },
  {
    arQ: 'هل ضغط الفيديو في CleanSpace مجاني؟',
    enQ: 'Is video compression in CleanSpace free?',
    arA: 'فحص الفيديوهات وترتيبها حسب الحجم مجانيان، أما الضغط نفسه فميزة ضمن الاشتراك.',
    enA: 'Scanning your videos and sorting them by size is free; the compression itself is part of the subscription.',
  },
  {
    arQ: 'كيف أرسل فيديو كبيرًا بحجم أصغر؟',
    enQ: 'How do I send a big video at a smaller size?',
    arA: 'واتساب يضغط الفيديو تلقائيًا عند الإرسال، إلا إذا أرسلته بجودة HD أو كمستند. وإن أردت التحكم بالحجم، اضغطه أولًا ثم أرسل النسخة الأصغر.',
    enA: 'WhatsApp compresses videos automatically when sending, unless you send them in HD or as a document. If you want control over the size, compress it first and send the smaller copy.',
  },
];
