import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, ViewEncapsulation, afterNextRender, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../../services/i18n';
import { storeUrlFor } from '../../services/app-links';
import { GoogleAnalyticsService } from '../../core/services/google-analytics.service';
import { AppStoreBadgeComponent } from '../../components/appstore-badge';
import { LiveDirective } from '../../directives/live';
import { Shots } from '../../core/shots';
import { StructuredDataService } from '../../core/seo/structured-data.service';
import { SeoService } from '../../core/seo/seo.service';
import type { Block, Guide, T } from './guide-kit.model';

/** iCloud+ storage tiers in GB (the free 5 GB first). Prices differ by country, so none are shown. */
const ICLOUD_TIERS = [5, 50, 200, 2048, 6144, 12288];

/** Slider stops for the speed estimate: Mbps for download, ms for the rest (index-based, so low values get room). */
type SpeedInput = 'down' | 'ping' | 'loaded' | 'jitter';
const SPEED_STEPS: Readonly<Record<SpeedInput, readonly number[]>> = {
  down: [1, 2, 5, 10, 20, 30, 50, 75, 100, 150, 200, 300, 500, 1000],
  ping: [5, 15, 20, 30, 40, 50, 75, 100, 150, 200, 300, 500],
  loaded: [5, 15, 20, 25, 30, 40, 50, 75, 100, 150, 200, 300, 500, 1000],
  jitter: [1, 3, 5, 10, 15, 20, 30, 50, 100, 200, 500],
};
const SPEED_USES: readonly T[] = [
  { ar: 'بث الفيديو', en: 'Video streaming' },
  { ar: 'ألعاب الإنترنت', en: 'Online gaming' },
  { ar: 'مكالمات الفيديو', en: 'Video calls' },
];
/** Index = score − 1 (1 bad … 5 great), the app's words. */
const SPEED_WORDS: readonly T[] = [
  { ar: 'سيئ', en: 'Bad' },
  { ar: 'ضعيف', en: 'Poor' },
  { ar: 'متوسط', en: 'Average' },
  { ar: 'جيد', en: 'Good' },
  { ar: 'ممتاز', en: 'Great' },
];

/**
 * Renders a question guide from its data (see guide-kit.model.ts), in the approved guide design:
 * breadcrumbs, the short answer first, numbered sections built from a small set of blocks, the FAQ
 * (also emitted as FAQPage), related guides, the side table of contents and the download bands.
 *
 * One renderer instead of one hand-written template per guide keeps every guide identical in
 * structure, and each guide's own text ships in that guide's chunk only. Every download button opens
 * the guide's App Store campaign link (web_<slug>_<lang>).
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-guide-kit',
  imports: [RouterLink, AppStoreBadgeComponent, LiveDirective],
  templateUrl: './guide-kit.html',
  styleUrl: './guide-kit.scss',
  // Global selectors (.cs .gk-*), shipped with the guide chunks instead of the shared stylesheet.
  encapsulation: ViewEncapsulation.None,
})
export class GuideKitComponent {
  readonly g = input.required<Guide>();

  readonly i18n = inject(I18n);
  readonly shots = inject(Shots);
  readonly analytics = inject(GoogleAnalyticsService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly storeUrl = computed(() => storeUrlFor(`web_${this.g().slug}_${this.i18n.lang()}`));
  readonly placement = (where: string) => `guide_${this.g().slug}_${where}`;

  /** Last reviewed — in the visitor's language, with Latin digits like the rest of the site. */
  readonly updated = computed(() => {
    try {
      return new Intl.DateTimeFormat(`${this.i18n.lang()}-u-nu-latn`, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(this.g().updated));
    } catch {
      return this.g().updated;
    }
  });

  /** Section numbers, counting only the numbered sections (the demo and the FAQ have none). */
  readonly numbers = computed(() => {
    let n = 0;
    return this.g().sections.map((s) => (s.num === false ? 0 : ++n));
  });
  readonly active = signal('');

  t(x: T): string {
    return this.i18n.t(x.ar, x.en);
  }
  cell(c: T | string): string {
    return typeof c === 'string' ? c : this.t(c);
  }
  isText(c: T | string): boolean {
    return typeof c !== 'string';
  }
  asBlock<K extends Block['t']>(b: Block, _k: K): Extract<Block, { t: K }> {
    return b as Extract<Block, { t: K }>;
  }

  // ---- iCloud plan estimate ----
  readonly usedGb = signal(60);
  readonly tier = computed(() => ICLOUD_TIERS.find((t) => t >= this.usedGb()) ?? ICLOUD_TIERS[ICLOUD_TIERS.length - 1]);
  /** How much to delete to drop one tier (or into the free 5 GB). */
  readonly toLower = computed(() => {
    const i = ICLOUD_TIERS.indexOf(this.tier());
    return i <= 0 ? 0 : Math.max(0, this.usedGb() - ICLOUD_TIERS[i - 1]);
  });
  readonly lowerTier = computed(() => {
    const i = ICLOUD_TIERS.indexOf(this.tier());
    return i <= 0 ? 0 : ICLOUD_TIERS[i - 1];
  });
  size(gb: number): string {
    return gb >= 1024 ? `${+(gb / 1024).toFixed(1)} TB` : `${gb} GB`;
  }
  onUsed(e: Event): void {
    this.usedGb.set(+(e.target as HTMLInputElement).value);
  }

  // ---- What a connection is good for: the app's own scoring (SpeedExperience in SpeedTest.swift) ----
  readonly speedSteps = SPEED_STEPS;
  readonly speedAt = signal<Record<SpeedInput, number>>({ down: 8, ping: 1, loaded: 3, jitter: 1 });
  speedValue(k: SpeedInput): number {
    return SPEED_STEPS[k][this.speedAt()[k]];
  }
  onSpeed(k: SpeedInput, e: Event): void {
    const i = +(e.target as HTMLInputElement).value;
    this.speedAt.update((v) => ({ ...v, [k]: i }));
  }
  readonly speedScores = computed(() => {
    const down = this.speedValue('down'), idle = this.speedValue('ping'), jitter = this.speedValue('jitter');
    const loaded = Math.max(idle, this.speedValue('loaded'));
    const pts = (v: number, br: number[], aw: number[]) => aw[br.filter((x) => v >= x).length];
    const lat = pts(idle, [10, 20, 50, 100, 500], [20, 10, 5, 0, -10, -20]);
    const inc = pts(loaded - idle, [10, 20, 50, 100, 500], [20, 10, 5, 0, -10, -20]);
    const jit = pts(jitter, [10, 20, 100, 500], [10, 5, 0, -10, -20]);
    const dn = pts(down, [1, 10, 50, 100], [0, 5, 10, 20, 30]);
    const score = (total: number, bands: number[], scale: number) => 1 + bands.filter((x) => Math.max(0, total) >= x * scale).length;
    return [
      { h: SPEED_USES[0], icon: 'play.tv.fill', n: score(lat + dn + inc, [15, 20, 40, 60], 70 / 80) },
      { h: SPEED_USES[1], icon: 'gamecontroller.fill', n: score(lat + inc, [5, 15, 25, 30], 40 / 50) },
      { h: SPEED_USES[2], icon: 'video.fill', n: score(lat + jit + inc, [5, 15, 25, 40], 50 / 60) },
    ];
  });
  readonly speedWords = SPEED_WORDS;

  // ---- phone bottom bar: after the short answer, hidden at the final download section ----
  readonly showBar = signal(false);

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') return;
      const root = this.host.nativeElement;
      const toc = new IntersectionObserver((es) => {
        for (const e of es) if (e.isIntersecting) this.active.set(e.target.id);
      }, { rootMargin: '-30% 0px -60% 0px' });
      this.g().sections.forEach((s) => { const el = root.querySelector('#' + s.id); if (el) toc.observe(el); });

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

/**
 * Registers a guide's head copy and FAQPage. Call it from the guide page's constructor: the page is
 * created before NavigationEnd, so SeoService and StructuredDataService find them on the first write.
 */
export function registerGuide(g: Guide): void {
  inject(SeoService).registerCopy(g.path, g.copy);
  inject(StructuredDataService).registerFaq(g.path, g.faq);
}
