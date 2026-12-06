import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, ViewEncapsulation, afterNextRender, computed, inject, signal } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { I18n } from '../services/i18n';
import { APP_STORE_URL, storeUrlFor } from '../services/app-links';
import { GoogleAnalyticsService } from '../core/services/google-analytics.service';
import { AppStoreBadgeComponent } from '../components/appstore-badge';
import { LiveDirective } from '../directives/live';
import { Shots } from '../core/shots';
import { BRAND_LOGOS } from '../core/brand-logos';
import { WHATSAPP_FAQ } from '../core/content/guide-faq-whatsapp';
import { StructuredDataService } from '../core/seo/structured-data.service';
import { WHATSAPP_COPY } from '../core/seo/copy/guide-whatsapp';
import { SeoService } from '../core/seo/seo.service';

/** Rough sizes behind the yearly estimate (WhatsApp's standard quality). Shown under the result. */
const PHOTO_MB = 0.2;
const VIDEO_MB = 3;

/**
 * Guide: "WhatsApp filling up your iPhone? How to delete its photos and stop saving them" (approved
 * prototype: docs/studies/website/guide-whatsapp.html in the app repo).
 *
 * Answers the "chat" questions people ask answer engines: the two places WhatsApp keeps media, how
 * to stop "Save to Photos", WhatsApp's own Manage storage (permanent, only for you), a yearly
 * estimate, the app's WhatsApp album next to its real screenshot, a parents' checklist, other
 * messaging apps, Recently Deleted, and an FAQ that is also emitted as FAQPage.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-guide-whatsapp',
  imports: [RouterLink, AppStoreBadgeComponent, LiveDirective],
  templateUrl: './guide-whatsapp.html',
  styleUrl: './guide-whatsapp.scss',
  // Global selectors (.cs .gw-*), shipped with this page's chunk instead of the shared stylesheet.
  encapsulation: ViewEncapsulation.None,
})
export class GuideWhatsappComponent {
  readonly i18n = inject(I18n);
  readonly shots = inject(Shots);
  readonly analytics = inject(GoogleAnalyticsService);
  readonly APP_STORE_URL = APP_STORE_URL;
  /** This guide's App Store campaign link (web_whatsapp_<lang>), so App Analytics shows which guide brought first downloads. */
  readonly storeUrl = computed(() => storeUrlFor(`web_whatsapp_${this.i18n.lang()}`));
  readonly faq = WHATSAPP_FAQ;
  readonly waLogo: SafeHtml = inject(DomSanitizer).bypassSecurityTrustHtml(BRAND_LOGOS.whatsapp);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Last reviewed — in the visitor's language, with Latin digits like the rest of the site. */
  readonly updated = computed(() => {
    try {
      return new Intl.DateTimeFormat(`${this.i18n.lang()}-u-nu-latn`, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date('2026-12-06'));
    } catch {
      return '2026-12-06';
    }
  });

  readonly sections = [
    { id: 's1', ar: 'أين تذهب مساحة واتساب؟', en: 'Where WhatsApp’s space goes' },
    { id: 's2', ar: 'أوقف حفظ الصور تلقائيًا', en: 'Stop saving photos automatically' },
    { id: 's3', ar: 'احذف الوسائط داخل واتساب', en: 'Delete media inside WhatsApp' },
    { id: 'try', ar: 'احسب: كم يأخذ واتساب في سنة؟', en: 'Estimate: how much WhatsApp takes in a year' },
    { id: 's4', ar: 'نظّف ألبوم واتساب مع CleanSpace', en: 'Clean the WhatsApp album with CleanSpace' },
    { id: 's5', ar: 'تنظّف جوال أمك أو أبيك؟', en: 'Cleaning a parent’s phone?' },
    { id: 's6', ar: 'تيليجرام وإنستغرام وسناب', en: 'Telegram, Instagram and Snapchat' },
    { id: 's7', ar: 'أفرغ «المحذوفة مؤخرًا»', en: 'Empty Recently Deleted' },
    { id: 'faq', ar: 'أسئلة شائعة', en: 'FAQ' },
  ];
  readonly active = signal('s1');

  /** Six of the site's photos, shown as chat bubbles (first three) and as the Photos album. */
  readonly pics = ['baby', 'birthday', 'friends', 'kid-curls', 'puppy', 'santorini'];

  // ---- the "Save to Photos" switch in section 2 (a picture of the setting, so it just flips) ----
  readonly saveOn = signal(true);

  // ---- yearly estimate ----
  readonly photosDay = signal(40);
  readonly videosDay = signal(5);
  readonly calcSave = signal(true);
  readonly yearGb = computed(() => ((this.photosDay() * PHOTO_MB + this.videosDay() * VIDEO_MB) * 365) / 1024);
  gb(n: number): string {
    return `${n.toFixed(1)} GB`;
  }
  onRange(which: 'p' | 'v', e: Event): void {
    const v = +(e.target as HTMLInputElement).value;
    (which === 'p' ? this.photosDay : this.videosDay).set(v);
  }

  // ---- parents' checklist ----
  readonly steps = [
    { ar: 'أوقف «حفظ في الصور» من إعدادات الدردشات', en: 'Turn off Save to Photos in chat settings', tAr: 'دقيقة', tEn: '1 min' },
    { ar: 'في واتساب: إدارة مساحة التخزين ‹ العناصر الكبيرة', en: 'In WhatsApp: Manage storage › large items', tAr: '٣ دقائق', tEn: '3 min' },
    { ar: 'اجعل تنزيل الفيديو التلقائي على «Wi-Fi» أو «أبدًا»', en: 'Set video auto-download to Wi-Fi or Never', tAr: 'دقيقة', tEn: '1 min' },
    { ar: 'في CleanSpace: الألبومات ‹ WhatsApp ‹ الأكبر حجمًا', en: 'In CleanSpace: Albums › WhatsApp › Largest', tAr: '٤ دقائق', tEn: '4 min' },
    { ar: 'أفرغ «المحذوفة مؤخرًا»', en: 'Empty Recently Deleted', tAr: 'دقيقة', tEn: '1 min' },
  ];
  readonly done = signal(this.steps.map(() => false));
  toggleStep(i: number): void {
    this.done.update((d) => d.map((v, j) => (j === i ? !v : v)));
  }

  // ---- phone bottom bar: after the short answer, hidden at the final download section ----
  readonly showBar = signal(false);

  constructor() {
    inject(SeoService).registerCopy('guides/whatsapp-storage', WHATSAPP_COPY);
    inject(StructuredDataService).registerFaq('guides/whatsapp-storage', this.faq);
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') return;
      const root = this.host.nativeElement;
      const toc = new IntersectionObserver((es) => {
        for (const e of es) if (e.isIntersecting) this.active.set(e.target.id);
      }, { rootMargin: '-30% 0px -60% 0px' });
      this.sections.forEach((s) => { const el = root.querySelector('#' + s.id); if (el) toc.observe(el); });

      let past = false, end = false;
      const sync = () => this.showBar.set(past && !end);
      const a = new IntersectionObserver(([e]) => { past = !e.isIntersecting && e.boundingClientRect.top < 0; sync(); });
      const b = new IntersectionObserver(([e]) => { end = e.isIntersecting; sync(); });
      const answer = root.querySelector('.answer'), get = root.querySelector('#get');
      if (answer) a.observe(answer);
      if (get) b.observe(get);
      destroy.onDestroy(() => { toc.disconnect(); a.disconnect(); b.disconnect(); });
    });
  }
}
