import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { I18n } from '../services/i18n';
import { APP_STORE_URL, storeUrlFor } from '../services/app-links';
import { GoogleAnalyticsService } from '../core/services/google-analytics.service';
import { Shots } from '../core/shots';
import { FAQ } from '../core/content/faq';
import { APP_RATING } from '../core/seo/app-rating';
import { MIN_RATINGS_SHOWN } from '../core/seo/structured-data.service';
import { AppStoreBadgeComponent } from '../components/appstore-badge';
import { CountUpDirective } from '../directives/count-up';
import { LiveDirective } from '../directives/live';
import { CsSwipeComponent } from '../sections/cs-swipe';
import { CsAirplaneComponent, CsGaugeComponent, CsStoryComponent } from '../sections/cs-live-bits';
import { BRAND_LOGOS } from '../core/brand-logos';

/** The redesign's home page. Copy is authored inline as i18n.t(ar, en); English keys reuse the old site's
 *  strings wherever the text is unchanged, so their 19-language translations carry over. */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-home',
  imports: [RouterLink, AppStoreBadgeComponent, CountUpDirective, LiveDirective, CsSwipeComponent, CsStoryComponent, CsGaugeComponent, CsAirplaneComponent],
  templateUrl: './home.html',
})
export class HomeComponent {
  readonly i18n = inject(I18n);
  readonly shots = inject(Shots);
  readonly analytics = inject(GoogleAnalyticsService);
  readonly APP_STORE_URL = APP_STORE_URL;
  /** Home's own App Store campaign link (web_home_<lang>), so its downloads show apart in App Analytics. */
  readonly storeUrl = computed(() => storeUrlFor(`web_home_${this.i18n.lang()}`));
  readonly rating = APP_RATING;
  readonly minRatings = MIN_RATINGS_SHOWN;

  /** The stars and the average only — the owner chose not to show how many ratings there are (2026-12-06). */
  ratingText(): string {
    return this.i18n
      .t('تقييم {v} من 5 على App Store', 'Rated {v} out of 5 on the App Store')
      .replace('{v}', this.rating.value.toFixed(1));
  }
  readonly five = [0, 1, 2, 3, 4];
  readonly faq = FAQ;

  /** The iPad's Home in this page's language, drawn by scripts/build-ipad-home.py for all 21. */
  ipad(scheme: 'dark' | 'light'): string {
    return `screens/ipad/home_${this.i18n.lang()}_${scheme}.webp`;
  }

  /** App logos (Simple Icons, CC0 — the same files the app's Albums tab uses). Our own constant, so trusted. */
  readonly logos: Record<'wa' | 'tg' | 'ig' | 'sc', SafeHtml>;

  private readonly names = this.i18n.languages.map((l) => l.native);
  readonly laneA = [...this.names.slice(0, 11), ...this.names.slice(0, 11)];
  readonly laneB = [...this.names.slice(11), ...this.names.slice(11)];

  constructor() {
    const s = inject(DomSanitizer);
    this.logos = {
      wa: s.bypassSecurityTrustHtml(BRAND_LOGOS.whatsapp),
      tg: s.bypassSecurityTrustHtml(BRAND_LOGOS.telegram),
      ig: s.bypassSecurityTrustHtml(BRAND_LOGOS.instagram),
      sc: s.bypassSecurityTrustHtml(BRAND_LOGOS.snapchat),
    };
  }

  /** One card per press; "next" runs toward the reading direction's end. */
  scrollRail(rail: HTMLElement, dir: number): void {
    const card = rail.querySelector('.cs-step');
    const step = (card?.getBoundingClientRect().width ?? 270) + 18;
    rail.scrollBy({ left: step * dir * (this.i18n.isRTL() ? -1 : 1), behavior: 'smooth' });
  }

  readonly tour = [
    { shot: 'home', arT: 'افحص مكتبتك كلها', enT: 'Scan your whole library',
      arD: 'فحص واحد يقيس كل صورة وفيديو على جهازك ويخبرك كم غيغابايت يمكن تحريرها — قبل أن تحذف أي شيء.',
      enD: 'One scan measures every photo and video on your device and tells you how many gigabytes you can reclaim — before you delete anything.' },
    { shot: 'duplicates', arT: 'المكرر مجمّع ومُختار مسبقاً', enT: 'Duplicates, grouped and pre-picked',
      arD: 'كل مجموعة تعرض عدد النسخ وحجمها، مع شارة «الأفضل» على الصورة التي ننصح بالاحتفاظ بها. حدّد الكل بضغطة.',
      enD: 'Every group shows how many copies it holds and what they weigh, with a “Best” badge on the one worth keeping. Select them all in a tap.' },
    { shot: 'swipe', arT: 'راجع بالسحب', enT: 'Review by swiping',
      arD: 'وضع السحب يعرض صورة واحدة في كل مرة: اسحب يميناً للاحتفاظ، يساراً للحذف. كل ما تحذفه يمرّ بسلة مؤقتة أولاً.',
      enD: 'Swipe mode shows one photo at a time: right to keep, left to delete. Everything you remove lands in a trash bin first.' },
    { shot: 'video', arT: 'اضغط الفيديو دون أن تفقده', enT: 'Compress video without losing it',
      arD: 'نعرض لك كم ستوفّر من كل مقطع قبل الضغط — غالباً عشرات الميغابايت للفيديو الواحد، بنفس المشهد.',
      enD: 'We show what each clip will save before you compress it — often tens of megabytes per video, same footage.' },
    { shot: 'vault', arT: 'اخفِ ما هو خاص', enT: 'Hide what’s private',
      arD: 'الخزنة السرية تنقل الصور خارج تطبيق الصور وتقفلها برمز أو Face ID، مشفّرة على جهازك وحده.',
      enD: 'The Secret Vault moves photos out of the Photos app and locks them behind a passcode or Face ID, encrypted on your device alone.' },
    { shot: 'memories', arT: 'نظّف ذكرياتك وأنت تتصفّحها', enT: 'Clean your memories as you browse',
      arD: '«في مثل هذا اليوم» تعيد لك صور السنوات الماضية، وتخبرك كم نسخة متشابهة فيها يمكن حذفها فوراً.',
      enD: '“On This Day” brings back photos from past years — and tells you how many look-alikes in them you can clear on the spot.' },
  ];

  readonly features = [
    { icon: 'hand.draw.fill', c: 'var(--c-purple)', s: '22px', arT: 'وضع السحب', enT: 'Swipe mode', arD: 'راجع صورك بسرعة — اسحب للاحتفاظ أو الحذف، مع سلة تراجع.', enD: 'Review fast — swipe to keep or delete, with an undo bin.' },
    { to: '/guides/hide-photos', icon: 'lock.fill', c: 'var(--c-pink)', s: '18px', arT: 'الخزنة السرية', enT: 'Secret Vault', arD: 'صور محمية برمز أو Face ID ومشفّرة على جهازك.', enD: 'Photos locked with a passcode or Face ID, encrypted on-device.' },
    { to: '/guides/merge-duplicate-contacts', icon: 'person.2.fill', c: 'var(--c-green)', s: '26px', arT: 'جهات الاتصال والنسخ الاحتياطي', enT: 'Contacts & backup', arD: 'ادمج المكرر، أكمل الناقص، مع نسخة احتياطية تُحفظ قبل الدمج التلقائي.', enD: 'Merge duplicates and complete partial cards, with a backup saved before automatic merging.' },
    { icon: 'folder.fill', c: 'var(--c-orange)', s: '22px', arT: 'الملفات والوثائق', enT: 'Files & documents', arD: 'افحص أي مجلد في «الملفات» ورتّب PDF والفيديو والصور حسب الحجم.', enD: 'Scan any folder in Files and rank PDFs, videos and images by size.' },
    { icon: 'rectangle.stack.fill', c: 'var(--c-teal)', s: '22px', arT: 'ألبومات ومجموعات ذكية', enT: 'Albums & smart collections', arD: 'يجمع صورك في مجموعات كالأشخاص والطبيعة والسفر — واحفظها كألبوم.', enD: 'Groups your photos into collections like People, Nature and Travel — save any as an album.' },
    { to: '/guides/compress-iphone-video', icon: 'video.fill', c: 'var(--c-yellow)', s: '22px', arT: 'ضغط وتحويل الوسائط', enT: 'Compress & convert', arD: 'صغّر الفيديو، وحوّل الصور الحية إلى صور ثابتة بضغطة.', enD: 'Shrink videos and convert Live Photos into stills in a tap.' },
    { icon: 'clock.arrow.circlepath', c: '#40C8E0', s: '22px', arT: 'في مثل هذا اليوم', enT: 'On This Day', arD: 'ذكريات السنوات الماضية، مع اقتراح ما يمكن تنظيفه منها.', enD: 'Memories from past years, with a suggestion of what to clean in them.' },
    { icon: 'chart.bar.fill', c: 'var(--c-blue)', s: '22px', arT: 'سجلّ التنظيف', enT: 'Cleaning history', arD: 'تتبّع كل ميغابايت حرّرته، بمخطط لآخر ١٤ يوماً.', enD: 'Track every megabyte you’ve freed, charted over the last 14 days.' },
    { icon: 'square.grid.2x2.fill', c: 'var(--c-indigo)', s: '22px', arT: 'ويدجت الشاشة الرئيسية', enT: 'Home Screen widgets', arD: 'المساحة والبطارية بنظرة واحدة، بخمس ثيمات ألوان.', enD: 'Storage and battery at a glance, in five colour themes.' },
    { icon: 'bell.fill', c: 'var(--c-red)', s: '19px', arT: 'تذكير بالتنظيف', enT: 'Cleanup reminders', arD: 'تنبيه أسبوعي أو شهري — أو أوقفه تماماً.', enD: 'A weekly or monthly nudge — or none at all.' },
    { icon: 'globe', c: '#0A84FF', s: '22px', arT: 'بـ 21 لغة', enT: 'In 21 languages', arD: 'واجهة كاملة بلغتك — بما فيها الكردية والعربية والفارسية.', enD: 'A fully localized interface in your language — including Kurdish, Arabic and Persian.' },
    { icon: 'lock.shield.fill', c: '#248A3D', s: '22px', arT: 'خصوصية كاملة', enT: 'Full privacy', arD: 'كل المعالجة على جهازك — لا يُرفع أي شيء إلى أي خادم.', enD: 'Everything runs on-device — nothing is uploaded anywhere.' },
  ];

  readonly steps = [
    { arT: 'افحص', enT: 'Scan', arD: 'يحلّل CleanSpace مكتبتك بالكامل على جهازك — بدون إنترنت.', enD: 'CleanSpace analyzes your whole library on-device — no internet needed.' },
    { arT: 'راجع', enT: 'Review', arD: 'شاهد المكرر والمتشابه والفيديوهات الكبيرة، وكم مساحة يمكنك تحريرها.', enD: 'See duplicates, look-alikes and large videos — and how much you can reclaim.' },
    { arT: 'حرّر المساحة', enT: 'Free up space', arD: 'احذف ما لا تحتاجه بضغطة — احتفظ بالأفضل واحذف الباقي.', enD: 'Delete what you don’t need in a tap — keep the best, remove the rest.' },
  ];

  readonly proFeatures = [
    { ar: 'إزالة غير محدودة للمكرر والمتشابه', en: 'Unlimited duplicate & similar removal' },
    { ar: 'ضغط الفيديو وتحويل الصور الحية', en: 'Video compression & Live→Still' },
    { ar: 'الخزنة السرية', en: 'Secret Vault' },
    { ar: 'منظّف السماعة', en: 'Speaker Cleaner' },
    { ar: 'بدون إعلانات', en: 'No ads' },
    { ar: 'دعم بأولوية', en: 'Priority support' },
  ];

  readonly compare: { ar: string; en: string; free: boolean; noteAr?: string; noteEn?: string }[] = [
    { ar: 'فحص التخزين وتحليل المكتبة', en: 'Storage scan & library analysis', free: true },
    { ar: 'اكتشاف المكرر والمتشابه', en: 'Find duplicates & look-alikes', free: true },
    { ar: 'حذف المكرر والمتشابه', en: 'Delete duplicates & look-alikes', free: true, noteAr: 'أول ١٠٠ م.ب', noteEn: 'First 100 MB' },
    { ar: 'ضغط الفيديو وتحويل الصور الحية', en: 'Video compression & Live→Still', free: false },
    { ar: 'دمج جهات الاتصال المكررة', en: 'Merge duplicate contacts', free: false },
    { ar: 'الخزنة السرية المشفّرة', en: 'Encrypted Secret Vault', free: false },
    { ar: 'منظّف السماعة', en: 'Speaker Cleaner', free: false },
    { ar: 'تنظيف بلا حدود', en: 'Unlimited cleaning', free: false },
    { ar: 'بدون إعلانات', en: 'No ads', free: false },
    { ar: 'دعم بأولوية', en: 'Priority support', free: false },
  ];
}
