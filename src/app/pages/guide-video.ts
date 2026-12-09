import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, ViewEncapsulation, afterNextRender, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../services/i18n';
import { APP_STORE_URL, storeUrlFor } from '../services/app-links';
import { GoogleAnalyticsService } from '../core/services/google-analytics.service';
import { AppStoreBadgeComponent } from '../components/appstore-badge';
import { LiveDirective } from '../directives/live';
import { Shots } from '../core/shots';
import { VIDEO_FAQ } from '../core/content/guide-faq-video';
import { StructuredDataService } from '../core/seo/structured-data.service';
import { VIDEO_COPY } from '../core/seo/copy/guide-video';
import { SeoService } from '../core/seo/seo.service';

/** Apple's estimate of one minute of video in the High Efficiency format, biggest first (MB). */
const RATES = [
  { id: '4K · 60', mb: 400 },
  { id: '4K · 30', mb: 170 },
  { id: '1080p · 60', mb: 90 },
  { id: '1080p · 30', mb: 60 },
] as const;
/** The setting the "you'd save" figure compares against. */
const BASE_MB = 60;

/**
 * Guide: "How to shrink videos on iPhone at the quality you choose" (approved prototype:
 * docs/studies/website/guide-video.html in the app repo).
 *
 * Answers the "video" questions people ask answer engines: why video is big (Apple's per-minute
 * sizes, ProRes), Camera settings for smaller recordings, finding the largest videos, a yearly
 * estimate, trimming / iMovie without an app, the app's compression next to its real Videos
 * screen (and that compression is part of the subscription), quality per level, Recently Deleted,
 * and an FAQ that is also emitted as FAQPage.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-guide-video',
  imports: [RouterLink, AppStoreBadgeComponent, LiveDirective],
  templateUrl: './guide-video.html',
  styleUrl: './guide-video.scss',
  // Global selectors (.cs .gv-*), shipped with this page's chunk instead of the shared stylesheet.
  encapsulation: ViewEncapsulation.None,
})
export class GuideVideoComponent {
  readonly i18n = inject(I18n);
  readonly shots = inject(Shots);
  readonly analytics = inject(GoogleAnalyticsService);
  readonly APP_STORE_URL = APP_STORE_URL;
  /** This guide's App Store campaign link (web_video_<lang>), so App Analytics shows which guide brought first downloads. */
  readonly storeUrl = computed(() => storeUrlFor(`web_video_${this.i18n.lang()}`));
  readonly faq = VIDEO_FAQ;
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
    { id: 's1', ar: 'لماذا يأخذ الفيديو كل هذه المساحة؟', en: 'Why video takes so much space' },
    { id: 's2', ar: 'صوّر بحجم أصغر من الآن', en: 'Record smaller from now on' },
    { id: 's3', ar: 'اعثر على أكبر الفيديوهات', en: 'Find the largest videos' },
    { id: 'try', ar: 'احسب: كم يأخذ تصويرك في سنة؟', en: 'Estimate: how much your recording takes in a year' },
    { id: 's4', ar: 'صغّر الفيديوهات بدون تطبيق', en: 'Shrink videos without an app' },
    { id: 's5', ar: 'اضغط الفيديو مع CleanSpace', en: 'Compress video with CleanSpace' },
    { id: 's6', ar: 'هل يخسر الفيديو جودته؟', en: 'Does the video lose quality?' },
    { id: 's7', ar: 'أفرغ «المحذوفة مؤخرًا»', en: 'Empty Recently Deleted' },
    { id: 'faq', ar: 'أسئلة شائعة', en: 'FAQ' },
  ];
  readonly active = signal('s1');

  // ---- per-minute sizes (section 1) and the yearly estimate ----
  readonly rates = RATES;
  barWidth(mb: number): string {
    return `${(mb / RATES[0].mb) * 100}%`;
  }
  readonly rate = signal<number>(RATES[0].mb);
  readonly minutes = signal(5);
  readonly yearMb = computed(() => this.minutes() * 52 * this.rate());
  readonly saveMb = computed(() => Math.max(0, this.yearMb() - this.minutes() * 52 * BASE_MB));
  gb(mb: number): string {
    return `${(mb / 1024).toFixed(1)} GB`;
  }
  onMinutes(e: Event): void {
    this.minutes.set(+(e.target as HTMLInputElement).value);
  }

  // ---- phone bottom bar: after the short answer, hidden at the final download section ----
  readonly showBar = signal(false);

  constructor() {
    inject(SeoService).registerCopy('guides/compress-iphone-video', VIDEO_COPY);
    inject(StructuredDataService).registerFaq('guides/compress-iphone-video', this.faq);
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
