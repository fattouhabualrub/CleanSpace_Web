import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, ViewEncapsulation, afterNextRender, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../services/i18n';
import { APP_STORE_URL, storeUrlFor } from '../services/app-links';
import { GoogleAnalyticsService } from '../core/services/google-analytics.service';
import { AppStoreBadgeComponent } from '../components/appstore-badge';
import { LiveDirective } from '../directives/live';
import { Shots } from '../core/shots';
import { DUPLICATES_FAQ } from '../core/content/guide-faq-duplicates';
import { StructuredDataService } from '../core/seo/structured-data.service';
import { DUPLICATES_COPY } from '../core/seo/copy/guide-duplicates';
import { SeoService } from '../core/seo/seo.service';

/**
 * Guide: "How to delete duplicate and similar photos on iPhone" (approved prototype:
 * docs/studies/website/guide-duplicates.html in the app repo).
 *
 * Answers the "dups" questions people ask answer engines: the short answer first (the built-in
 * Duplicates album, what it misses, what CleanSpace adds), then the difference between copies and
 * look-alikes, the free steps, a small "pick the best" demo, the app's steps next to its real
 * screenshot, WhatsApp re-saves, Recently Deleted, and an FAQ that is also emitted as FAQPage.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-guide-duplicates',
  imports: [RouterLink, AppStoreBadgeComponent, LiveDirective],
  templateUrl: './guide-duplicates.html',
  styleUrl: './guide-duplicates.scss',
  // Global selectors (.cs .gd-*), shipped with this page's chunk instead of the shared stylesheet.
  encapsulation: ViewEncapsulation.None,
})
export class GuideDuplicatesComponent {
  readonly i18n = inject(I18n);
  readonly shots = inject(Shots);
  readonly analytics = inject(GoogleAnalyticsService);
  readonly APP_STORE_URL = APP_STORE_URL;
  /** This guide's App Store campaign link (web_duplicates_<lang>), so App Analytics shows which guide brought first downloads. */
  readonly storeUrl = computed(() => storeUrlFor(`web_duplicates_${this.i18n.lang()}`));
  readonly faq = DUPLICATES_FAQ;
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
    { id: 's1', ar: 'المكرر والمتشابه: ما الفرق؟', en: 'Duplicates vs. look-alikes' },
    { id: 's2', ar: 'الطريقة المجانية: ألبوم «التكرارات»', en: 'The free way: the Duplicates album' },
    { id: 's3', ar: 'اللقطات المتشابهة والمتتابعة', en: 'Similar shots and bursts' },
    { id: 'try', ar: 'جرّب: اختر الأفضل', en: 'Try it: pick the best' },
    { id: 's4', ar: 'مع CleanSpace خطوة بخطوة', en: 'With CleanSpace, step by step' },
    { id: 's5', ar: 'صور واتساب المحفوظة مرتين', en: 'WhatsApp photos saved twice' },
    { id: 's6', ar: 'أفرغ «المحذوفة مؤخرًا»', en: 'Empty Recently Deleted' },
    { id: 'faq', ar: 'أسئلة شائعة', en: 'FAQ' },
  ];
  readonly active = signal('s1');

  // ---- "pick the best" demo: four shots of one moment, the first is the keeper ----
  readonly picks = [
    { mb: 3.1, best: true, style: 'object-position:50% 35%' },
    { mb: 2.9, best: false, style: 'object-position:35% 40%;filter:blur(1.2px)' },
    { mb: 3.4, best: false, style: 'object-position:62% 30%;transform:scale(1.1)' },
    { mb: 2.8, best: false, style: 'object-position:45% 55%;filter:brightness(.82)' },
  ];
  readonly picked = signal(this.picks.map((p) => !p.best));
  readonly pickCount = computed(() => this.picked().filter(Boolean).length);
  readonly pickMb = computed(() => this.picked().reduce((s, on, i) => s + (on ? this.picks[i].mb : 0), 0));
  togglePick(i: number): void {
    this.picked.update((on) => on.map((v, j) => (j === i ? !v : v)));
  }

  // ---- phone bottom bar: after the short answer, hidden at the final download section ----
  readonly showBar = signal(false);

  constructor() {
    inject(SeoService).registerCopy('guides/delete-duplicate-photos', DUPLICATES_COPY);
    inject(StructuredDataService).registerFaq('guides/delete-duplicate-photos', this.faq);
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
