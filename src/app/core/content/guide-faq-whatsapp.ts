import type { FaqItem } from './faq';

/**
 * FAQ of the guide "WhatsApp filling up your iPhone?" (/guides/whatsapp-storage), authored once: the
 * guide renders it and registers it with StructuredDataService, which emits it as FAQPage for that
 * URL. Kept in its own file so it ships in that guide's chunk only. WhatsApp's labels and the
 * "permanent / only for you" facts come from WhatsApp's own Help Center (iPhone).
 */
export const WHATSAPP_FAQ: readonly FaqItem[] = [
  {
    arQ: 'لماذا يأخذ واتساب مساحة كبيرة على الآيفون؟',
    enQ: 'Why does WhatsApp take up so much space on iPhone?',
    arA: 'لأنه يحتفظ بكل صورة وفيديو ورسالة صوتية تصلك في المحادثات والمجموعات، ويحفظ أيضًا نسخة من الصور والفيديوهات في تطبيق الصور ما دام «حفظ في الصور» مفعّلًا، وهو مفعّل افتراضيًا. والمجموعات النشطة أكثر ما يملؤه.',
    enA: 'Because it keeps every photo, video and voice message you receive in chats and groups, and also saves a copy of photos and videos to the Photos app as long as Save to Photos is on, which it is by default. Busy groups fill it the most.',
  },
  {
    arQ: 'كيف أوقف حفظ صور واتساب في الآيفون؟',
    enQ: 'How do I stop WhatsApp from saving photos to my iPhone?',
    arA: 'من واتساب ‹ الإعدادات ‹ الدردشات، أطفئ «حفظ في الصور». ولدردشة واحدة: اضغط اسمها ‹ «حفظ في الصور» ‹ «أبدًا».',
    enA: 'In WhatsApp › Settings › Chats, turn off Save to Photos. For one chat: tap its name › Save to Photos › Never.',
  },
  {
    arQ: 'إذا حذفت صورة من الصور، هل تُحذف من واتساب؟',
    enQ: 'If I delete a photo from Photos, is it deleted from WhatsApp?',
    arA: 'لا. النسخة في الصور والنسخة داخل واتساب ملفان منفصلان؛ احذف كل واحدة من مكانها.',
    enA: 'No. The copy in Photos and the one inside WhatsApp are separate files; delete each one where it is.',
  },
  {
    arQ: 'هل أستطيع استرجاع وسائط حذفتها من داخل واتساب؟',
    enQ: 'Can I get back media I deleted inside WhatsApp?',
    arA: 'بحسب واتساب، الحذف من «إدارة مساحة التخزين» نهائي، ولا يمكن إعادة تنزيل العنصر من الدردشة. أما ما تحذفه من تطبيق الصور فيبقى ٣٠ يومًا في «المحذوفة مؤخرًا».',
    enA: 'According to WhatsApp, deleting from Manage storage is permanent, and the item can’t be downloaded again from the chat. What you delete from the Photos app stays in Recently Deleted for 30 days.',
  },
  {
    arQ: 'هل يُحذف ما أحذفه عند الآخرين في المجموعة؟',
    enQ: 'Does deleting remove it for others in the group?',
    arA: 'لا. الحذف من مساحة التخزين يحذف العنصر لديك فقط، ويبقى عند الآخرين.',
    enA: 'No. Deleting from storage removes the item only for you; others keep it.',
  },
  {
    arQ: 'هل يستطيع CleanSpace حذف الوسائط داخل واتساب؟',
    enQ: 'Can CleanSpace delete media inside WhatsApp?',
    arA: 'لا، ولا أي تطبيق آخر: iOS يعزل ملفات كل تطبيق. ينظّف CleanSpace النسخ المحفوظة في مكتبة الصور، وينظّف واتساب ما بداخله من «إدارة مساحة التخزين».',
    enA: 'No, and neither can any other app: iOS keeps each app’s files separate. CleanSpace cleans the copies saved to your photo library, and WhatsApp cleans what’s inside it from Manage storage.',
  },
  {
    arQ: 'كم أستطيع أن أحذف مجانًا؟',
    enQ: 'How much can I delete for free?',
    arA: 'الفحص الكامل مجاني، وأول ١٠٠ ميغابايت من الحذف مجانية بلا اشتراك.',
    enA: 'The full scan is free, and the first 100 MB of deleting is free with no subscription.',
  },
];
