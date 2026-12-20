import {
  ChangeDetectionStrategy, Component, DOCUMENT, DestroyRef, ElementRef, ViewEncapsulation,
  afterNextRender, afterRenderEffect, computed, inject, signal, viewChild,
} from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { switchMap, map, startWith, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { I18n } from '../services/i18n';
import { LegalService, LegalDoc } from '../services/legal';
import { GoogleAnalyticsService } from '../core/services/google-analytics.service';

type State = { status: 'loading' } | { status: 'ok'; doc: LegalDoc } | { status: 'error' };

/** `title` is the heading's inner HTML without tags: entities (&rsquo; …) stay, the template renders it as HTML. */
interface Section { id: string; title: string; html: string }
interface Parts { lead: string; sections: Section[]; minutes: number }

/** Languages written without spaces between words: reading time counts characters instead. */
const CJK = new Set(['ja', 'zh-Hans', 'zh-Hant']);

/**
 * Terms & Privacy, in the approved redesign. The text itself is fetched live from the CleanSpace
 * Admin API (the single source of truth) in the visitor's language, re-fetched when the language
 * changes; route `data.type` = 'terms' | 'privacy'. This page only lays it out.
 *
 * The body is split at its <h2> headings: the part before the first heading becomes the lead card,
 * every heading becomes a numbered section with an id, so the table of contents (sticky on wide
 * screens, a folding list on phones) can link to it. A thin bar at the top shows reading progress
 * and the contents mark the section being read. Ends with a card: print, or write to us.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-legal-page',
  imports: [RouterLink],
  templateUrl: './legal-page.html',
  styleUrl: './legal-page.scss',
  // Global selectors (.cs .lgp-*), shipped with this page's chunk instead of the shared stylesheet.
  encapsulation: ViewEncapsulation.None,
})
export class LegalPageComponent {
  readonly i18n = inject(I18n);
  private readonly legal = inject(LegalService);
  private readonly dom = inject(DOCUMENT);
  private readonly analytics = inject(GoogleAnalyticsService);
  readonly type = (inject(ActivatedRoute).snapshot.data['type'] ?? 'terms') as 'terms' | 'privacy';

  private readonly state = toSignal(
    toObservable(this.i18n.lang).pipe(
      switchMap((loc) =>
        this.legal.get(this.type, loc).pipe(
          map((doc) => ({ status: 'ok', doc }) as State),
          startWith({ status: 'loading' } as State),
          catchError(() => {
            // The text comes from the admin panel; a failed load means visitors see an error box.
            this.analytics.event('content_load_error', { document_type: this.type, served_language: loc });
            return of({ status: 'error' } as State);
          }),
        ),
      ),
    ),
    { initialValue: { status: 'loading' } as State },
  );

  readonly loading = computed(() => this.state().status === 'loading');
  readonly errored = computed(() => this.state().status === 'error');
  readonly doc = computed<LegalDoc | null>(() => {
    const s = this.state();
    return s.status === 'ok' ? s.doc : null;
  });

  readonly parts = computed<Parts | null>(() => {
    const body = this.doc()?.body;
    if (!body) return null;
    const chunks = body.split(/<h2\b[^>]*>/i);
    const lead = chunks.shift()!.trim();
    const sections = chunks.map((c, i) => {
      const end = c.search(/<\/h2>/i);
      const title = end < 0 ? '' : c.slice(0, end).replace(/<[^>]+>/g, '').trim();
      return { id: `s${i + 1}`, title, html: (end < 0 ? c : c.slice(end + 5)).trim() };
    });
    // Plain text for the reading time: tags out, each entity counted as one character.
    const text = body.replace(/<[^>]+>/g, ' ').replace(/&[#\w]+;/g, '·');
    const served = this.doc()?.servedLocale ?? this.i18n.lang();
    const minutes = CJK.has(served)
      ? text.replace(/\s+/g, '').length / 400
      : text.split(/\s+/).filter(Boolean).length / 180;
    return { lead, sections, minutes: Math.max(1, Math.round(minutes)) };
  });

  /** The text's own direction: the API falls back to English when a language is missing. */
  readonly dir = computed(() => (this.doc()?.rtl ? 'rtl' : 'ltr'));

  readonly readTime = computed(() => {
    const n = this.parts()?.minutes ?? 1;
    if (this.i18n.lang() === 'ar') {
      // Arabic counts: 1 دقيقة, 2 دقيقتان, 3–10 دقائق, 11+ دقيقة.
      if (n === 1) return 'دقيقة قراءة';
      if (n === 2) return 'دقيقتان قراءة';
      return `${n.toLocaleString('ar')} ${n <= 10 ? 'دقائق' : 'دقيقة'} قراءة`;
    }
    return this.i18n.t('{n} دقائق قراءة', '{n} min read').replace('{n}', String(n));
  });

  /** The section being read (index into parts().sections). */
  readonly cur = signal(0);
  /** This page's own path, so contents links work (and can be shared) without the script. */
  readonly path = computed(() => this.i18n.to(`/${this.type}`));

  private readonly bar = viewChild<ElementRef<HTMLElement>>('bar');
  private readonly bodyEl = viewChild<ElementRef<HTMLElement>>('body');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const onScroll = () => this.measure();
      addEventListener('scroll', onScroll, { passive: true });
      addEventListener('resize', onScroll, { passive: true });
      destroyRef.onDestroy(() => {
        removeEventListener('scroll', onScroll);
        removeEventListener('resize', onScroll);
      });
    });
    // The text can arrive after the first render (a language switch re-fetches it): measure once it is in.
    afterRenderEffect(() => {
      this.parts();
      this.measure();
    });
  }

  /** Reading progress (written straight to the bar, no change detection) and the current section. */
  private measure(): void {
    const bar = this.bar()?.nativeElement;
    const body = this.bodyEl()?.nativeElement;
    if (!bar) return;
    if (!body) {
      bar.style.width = '0';
      return;
    }
    const r = body.getBoundingClientRect();
    const total = Math.max(r.height - innerHeight * 0.6, 1);
    bar.style.width = `${Math.max(0, Math.min(1, -r.top / total)) * 100}%`;
    const heads = body.querySelectorAll('h2');
    let cur = 0;
    heads.forEach((h, i) => {
      if (h.getBoundingClientRect().top < 140) cur = i;
    });
    // The last sections are too short to reach the top: once the text's end is on screen, mark the last one.
    if (heads.length && r.bottom < innerHeight - 40) cur = heads.length - 1;
    this.cur.set(cur);
  }

  /** Smooth jump to a section (the header is sticky; the headings carry a scroll margin). */
  go(e: MouseEvent, id: string, menu?: HTMLDetailsElement): void {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const el = this.dom.getElementById(id);
    if (!el) return;
    e.preventDefault();
    if (menu) menu.open = false;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(history.state, '', `${location.pathname}${location.search}#${id}`);
  }

  print(): void {
    if (typeof window !== 'undefined') window.print();
  }

  fallbackTitle(): string {
    return this.type === 'privacy'
      ? this.i18n.t('سياسة الخصوصية', 'Privacy Policy')
      : this.i18n.t('الشروط والأحكام', 'Terms & Conditions');
  }

  /** In the visitor's language, with Latin digits like the rest of the site. */
  formatDate(iso: string): string {
    const opts: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
    try {
      return new Intl.DateTimeFormat(`${this.i18n.lang()}-u-nu-latn`, opts).format(new Date(iso));
    } catch {
      return new Date(iso).toLocaleDateString('en', opts);
    }
  }
}
