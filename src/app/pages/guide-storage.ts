import { ChangeDetectionStrategy, Component, DestroyRef, ElementRef, afterNextRender, computed, inject, signal } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { I18n } from '../services/i18n';
import { APP_STORE_URL, storeUrlFor } from '../services/app-links';
import { GoogleAnalyticsService } from '../core/services/google-analytics.service';
import { AppStoreBadgeComponent } from '../components/appstore-badge';
import { LiveDirective } from '../directives/live';
import { BRAND_LOGOS } from '../core/brand-logos';
import { STORAGE_FAQ } from '../core/content/guide-faq-storage';
import { StructuredDataService } from '../core/seo/structured-data.service';
import { STORAGE_COPY } from '../core/seo/copy/guide-storage';
import { SeoService } from '../core/seo/seo.service';

type Cat = 'apps' | 'photos' | 'videos' | 'msgs' | 'ios' | 'sys';

/**
 * Guide: "iPhone storage full? How to free up space without iCloud".
 *
 * Written the way answer engines quote pages: the question as the title, the
 * answer (with its facts: 30 days, 100 MB) in the first lines, then six steps
 * that each give the free built-in way next to the CleanSpace way, the limits,
 * and an FAQ. The storage calculator uses example figures and says so.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-guide-storage',
  imports: [RouterLink, AppStoreBadgeComponent, LiveDirective],
  templateUrl: './guide-storage.html',
})
export class GuideStorageComponent {
  readonly i18n = inject(I18n);
  readonly analytics = inject(GoogleAnalyticsService);
  readonly APP_STORE_URL = APP_STORE_URL;
  /** This guide's App Store campaign link (web_storage_<lang>), so App Analytics shows which guide brought first downloads. */
  readonly storeUrl = computed(() => storeUrlFor(`web_storage_${this.i18n.lang()}`));
  readonly waLogo: SafeHtml = inject(DomSanitizer).bypassSecurityTrustHtml(BRAND_LOGOS.whatsapp);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Last reviewed — shown in the visitor's language, with Latin digits like the rest of the site. */
  readonly updated = computed(() => {
    try {
      return new Intl.DateTimeFormat(`${this.i18n.lang()}-u-nu-latn`, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date('2026-12-04'));
    } catch {
      return '2026-12-04';
    }
  });

  readonly sections = [
    { id: 's1', ar: 'اعرف ما يملأ جهازك', en: 'See what is filling your iPhone' },
    { id: 'sim', ar: 'جرّب: كم مساحة ممكن تحرّر؟', en: 'Try it: how much could you free?' },
    { id: 's2', ar: 'احذف الصور المكررة والمتشابهة', en: 'Delete duplicate and similar photos' },
    { id: 's3', ar: 'صغّر الفيديوهات الكبيرة', en: 'Shrink large videos' },
    { id: 's4', ar: 'نظّف صور واتساب المحفوظة', en: 'Clear saved WhatsApp photos' },
    { id: 's5', ar: 'أفرغ «المحذوفة مؤخرًا»', en: 'Empty Recently Deleted' },
    { id: 's6', ar: 'أزل التطبيقات التي لا تستخدمها', en: "Remove apps you don't use" },
    { id: 'limits', ar: 'متى لا يكفي هذا؟', en: "When this isn't enough" },
    { id: 'faq', ar: 'أسئلة شائعة', en: 'FAQ' },
  ];
  readonly active = signal('s1');
  /** Rendered here and emitted as FAQPage by StructuredDataService, from the same array. */
  readonly faq = STORAGE_FAQ;

  // ---- storage calculator (example figures for a 128 GB iPhone) ----
  readonly simCats: { k: Cat }[] = [{ k: 'apps' }, { k: 'photos' }, { k: 'videos' }, { k: 'msgs' }, { k: 'ios' }, { k: 'sys' }];
  private readonly base: Record<Cat, number> = { apps: 38, photos: 34, videos: 28, msgs: 7, ios: 8, sys: 4 };
  readonly simRows: { ar: string; en: string; cat: Cat; gb: number }[] = [
    { ar: 'احذف المكرر والمتشابه', en: 'Delete duplicates & look-alikes', cat: 'photos', gb: 4.2 },
    { ar: 'صغّر الفيديوهات الكبيرة', en: 'Shrink large videos', cat: 'videos', gb: 9.5 },
    { ar: 'نظّف صور واتساب', en: 'Clear WhatsApp photos', cat: 'photos', gb: 3.6 },
    { ar: 'أفرغ «المحذوفة مؤخرًا»', en: 'Empty Recently Deleted', cat: 'photos', gb: 1.8 },
    { ar: 'ألغِ تحميل تطبيقات لا تستخدمها', en: "Offload apps you don't use", cat: 'apps', gb: 6 },
  ];
  readonly simOn = signal(this.simRows.map(() => false));
  readonly simUsed = computed(() => {
    const used = { ...this.base };
    this.simOn().forEach((on, i) => { if (on) used[this.simRows[i].cat] -= this.simRows[i].gb; });
    return used;
  });
  readonly simFree = computed(() => 128 - Object.values(this.simUsed()).reduce((a, b) => a + b, 0));
  readonly simOk = computed(() => this.simFree() / 128 >= 0.15);
  toggleSim(i: number): void {
    this.simOn.update((on) => on.map((v, j) => (j === i ? !v : v)));
  }

  // ---- phone bottom bar: after the short answer, hidden at the final download section ----
  readonly showBar = signal(false);

  constructor() {
    inject(SeoService).registerCopy('guides/iphone-storage-full', STORAGE_COPY);
    inject(StructuredDataService).registerFaq('guides/iphone-storage-full', this.faq);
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
