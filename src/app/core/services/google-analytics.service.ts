import { DOCUMENT, DestroyRef, Injectable, PLATFORM_ID, effect, inject, untracked } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { I18n } from '../../services/i18n';
import { toLangCode } from '../../services/lang-route';
import { ConsentService } from '../consent';

/** Parameters accepted by a gtag command (GA4 event/config params). */
export type GtagParams = Record<string, unknown>;

/** The subset of the gtag.js API this app uses. */
type GtagFn = {
  (command: 'js', config: Date): void;
  (command: 'config', targetId: string, params?: GtagParams): void;
  (command: 'event', eventName: string, params?: GtagParams): void;
  (command: 'consent', action: 'default' | 'update', params: GtagParams): void;
};

declare global {
  interface Window {
    /** gtag.js command queue. Absent until init() runs (or GA is disabled). */
    dataLayer?: unknown[];
    /** gtag.js entry point. Absent until init() runs (or GA is disabled). */
    gtag?: GtagFn;
  }
}

/** How far down a page counts as a milestone for `scroll_depth`. */
const SCROLL_MARKS = [25, 50, 75, 100] as const;
/** GA4 drops parameter values past 100 characters (page_* fields allow more). */
const MAX_VALUE = 100;
/** A demo pressed over and over is still one story: stop reporting a control after this many presses per page. */
const MAX_PER_CONTROL = 25;
/** Hosts whose links are App Store hand-offs, already counted as `download_click`. */
const STORE_HOST = /(^|\.)(apps|itunes)\.apple\.com$/;
/**
 * Where Google's Consent Mode starts with analytics off: the EU/EEA, the UK and Switzerland. A safety
 * net for a visitor there whose time zone didn't trigger the question (GA then sends only
 * cookieless pings). Everywhere else GA behaves as before.
 */
const CONSENT_REGIONS = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU',
  'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH',
];

/**
 * Google Analytics 4 — every event the site sends goes through here.
 *
 * Everything is inert unless we're in a browser *and* a measurement ID is configured, so the server
 * render never touches window/document and production-only IDs keep local traffic out. In
 * development `analyticsLog` prints each event to the console instead, so the tracking can be
 * checked without sending anything. On the live site `?ga_debug=1` turns on GA's DebugView.
 *
 * What is measured (every event also carries `site_language`, the page's UI language):
 * - page_view            per page; anchor jumps on the same page are not new pages
 * - download_click       any route to the App Store (placement, trigger click|auto, campaign)
 * - download_page_open / download_fallback_shown / download_page_return   the /download smart link
 * - link_click           internal, anchor, external and email links (link_type, link_url, area)
 * - faq_open             a question opened by the visitor (faq_question, faq_position, area)
 * - section_view         a page section reaching the middle of the screen (section_id)
 * - scroll_depth         25/50/75/100 % of the page (percent_scrolled)
 * - ui_interaction       demos, menus and other controls (control, control_value, area)
 * - language_change / theme_change / copy_link / search / support_form_submit /
 *   speaker_preview / page_not_found / exception
 *
 * Nothing personal is sent: no email, no message text, and search terms have emails and long
 * numbers masked.
 *
 * Consent: gtag.js is loaded only once ConsentService allows analytics. Visitors in Europe are
 * asked first, and until they agree nothing is loaded or sent; when they agree, the page they are
 * on is reported. Saying no later stops sending and removes GA's cookies.
 */
@Injectable({ providedIn: 'root' })
export class GoogleAnalyticsService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly i18n = inject(I18n);
  private readonly consent = inject(ConsentService);

  private readonly measurementId = environment.gaMeasurementId;
  private readonly logToConsole = environment.analyticsLog;
  private started = false;
  private gtagLoaded = false;
  /** The last page_view, re-sent when the visitor agrees on that page. */
  private lastPageView: GtagParams | null = null;
  /** That page_view was not sent, because the visitor hadn't agreed yet. */
  private pageViewHeld = false;

  /** The page (path + query, no #fragment) the last page_view was sent for. */
  private currentPage: string | null = null;
  /** Full URL of the previous page, sent as page_referrer for in-site moves. */
  private previousUrl: string | null = null;
  private scrollMarksHit = new Set<number>();
  private scrollFrame = 0;
  private sectionObserver: IntersectionObserver | null = null;
  private sectionScans: number[] = [];
  private controlCounts = new Map<string, number>();
  private lastSearch = '';
  private reportedErrors = new Set<string>();

  /** Sending to GA: browser + configured + allowed by the visitor. */
  private get sending(): boolean {
    return isPlatformBrowser(this.platformId) && this.measurementId.length > 0 && this.consent.allowsAnalytics();
  }

  /** Measuring at all: sending, or logging to the console in development. */
  private get active(): boolean {
    return isPlatformBrowser(this.platformId) && (this.measurementId.length > 0 || this.logToConsole);
  }

  /** The window behind the injected document — null on the server. */
  private get window(): (Window & typeof globalThis) | null {
    return this.document.defaultView;
  }

  constructor() {
    // Loads GA when the visitor agrees, and turns it off when they change their mind.
    effect(() => {
      const allowed = this.consent.allowsAnalytics();
      untracked(() => this.applyConsent(allowed));
    });
  }

  /**
   * Loads gtag.js (when allowed), then reports a page_view per page and starts the page-wide listeners (links,
   * questions, controls, scrolling, sections). Safe to call more than once — later calls are no-ops.
   */
  init(): void {
    const win = this.window;
    if (!this.active || this.started || !win) return;
    this.started = true;

    if (this.sending) this.loadGtag(win);

    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      // The page's title is written by another NavigationEnd listener that runs after this one,
      // so the page view waits a microtask to report the new page's title, not the previous one's.
      .subscribe((e) => queueMicrotask(() => this.onNavigated(e.urlAfterRedirects)));

    const doc = this.document;
    doc.addEventListener('click', this.onClick, { capture: true, passive: true });
    win.addEventListener('scroll', this.onScroll, { passive: true });
    this.destroyRef.onDestroy(() => {
      doc.removeEventListener('click', this.onClick, { capture: true });
      win.removeEventListener('scroll', this.onScroll);
      this.sectionObserver?.disconnect();
    });
  }

  private loadGtag(win: Window & typeof globalThis): void {
    this.gtagLoaded = true;
    win.dataLayer = win.dataLayer ?? [];
    // gtag.js reads its queue as arguments objects, so this shim must not be an arrow function.
    win.gtag = function gtag(): void {
      win.dataLayer?.push(arguments);
    } as GtagFn;

    // Consent Mode must be set before config. Ads stay off in Europe: the visitor is asked about
    // analytics only.
    win.gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      region: CONSENT_REGIONS,
    });
    if (this.consent.choice() === 'granted') win.gtag('consent', 'update', { analytics_storage: 'granted' });

    win.gtag('js', new Date());
    const debug = new URLSearchParams(win.location.search).get('ga_debug') === '1';
    // Page views are sent by hand: in a single-page app the automatic one fires on the first load
    // only, and enabling both double-counts that first view.
    win.gtag('config', this.measurementId, { send_page_view: false, ...(debug ? { debug_mode: true } : {}) });

    const script = this.document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(this.measurementId)}`;
    this.document.head.appendChild(script);
  }

  /** Follows the visitor's answer once the service has started. */
  private applyConsent(allowed: boolean): void {
    const win = this.window;
    if (!this.started || !win) return;
    if (this.measurementId) {
      if (allowed && !this.gtagLoaded) {
        this.loadGtag(win);
      } else if (this.gtagLoaded) {
        // Only an explicit answer overrides the regional default set in loadGtag().
        const choice = this.consent.choice();
        if (choice) win.gtag?.('consent', 'update', { analytics_storage: choice });
        if (!allowed) this.removeGaCookies();
      }
    }
    // They agreed on this page: count it, since its page_view was held back.
    if (allowed && this.pageViewHeld && this.lastPageView) {
      this.pageViewHeld = false;
      this.event('page_view', this.lastPageView);
    }
  }

  /** Deletes GA's cookies (_ga, _ga_<id>, _gid) on this host and its parent domains. */
  private removeGaCookies(): void {
    const doc = this.document;
    const host = doc.defaultView?.location.hostname ?? '';
    const parts = host.split('.');
    const domains = [''];
    for (let i = 0; i < parts.length - 1; i++) domains.push('.' + parts.slice(i).join('.'));
    const names = doc.cookie
      .split(';')
      .map((c) => c.trim().split('=')[0])
      .filter((n) => n === '_ga' || n === '_gid' || n.startsWith('_ga_'));
    for (const name of names) {
      for (const d of domains) doc.cookie = `${name}=; Max-Age=0; path=/${d ? `; domain=${d}` : ''}`;
    }
  }

  // ── sending ──────────────────────────────────────────────────────────────────

  /**
   * Sends a GA4 event, e.g. event('copy_link', { area: 'download_page' }). Adds `site_language`,
   * drops empty values and trims long ones. A no-op when analytics are off.
   *
   * Never name a parameter campaign, source, medium, term, content or language: GA4 reads
   * those as traffic-source or browser fields, so they would rewrite "where visitors came
   * from". Hence entry_source, document_type and site_language.
   */
  event(name: string, params: GtagParams = {}): void {
    if (!this.active) return;
    const out: GtagParams = { site_language: this.i18n.lang() };
    for (const [k, v] of Object.entries(params)) {
      if (v === undefined || v === null || v === '') continue;
      out[k] = typeof v === 'string' && !k.startsWith('page_') ? v.slice(0, MAX_VALUE) : v;
    }
    if (this.logToConsole) console.info('[analytics]', name, out, this.consent.allowsAnalytics() ? '' : '(held: no consent)');
    if (this.sending) this.window?.gtag?.('event', name, out);
  }

  /**
   * The site's primary conversion: someone heading to the App Store.
   *
   * One event name for every route to the store, with `placement` saying which control was used
   * and `trigger` separating a real tap from the /download page's automatic hand-off — so
   * auto-redirects can be included or excluded in GA without needing a second event name.
   */
  downloadClick(placement: string, trigger: 'click' | 'auto' = 'click', extra?: GtagParams): void {
    this.event('download_click', { store: 'app_store', placement, trigger, ...extra });
  }

  /** A demo or control was used. Repeats of one control stop being reported after a while. */
  interaction(control: string, value?: string | number, area?: string): void {
    const n = (this.controlCounts.get(control) ?? 0) + 1;
    this.controlCounts.set(control, n);
    if (n > MAX_PER_CONTROL) return;
    this.event('ui_interaction', { control, control_value: value === undefined ? undefined : String(value), area });
  }

  /** The language picker moved the site from one language to another. */
  languageChange(from: string, to: string, el?: Element | null): void {
    if (from === to) return;
    this.event('language_change', { from_language: from, to_language: to, area: el ? this.areaOf(el) : undefined });
  }

  /**
   * A search typed into the site (the support answers). Emails and long numbers are masked so
   * nothing personal reaches GA; the same term isn't sent twice in a row.
   */
  search(term: string, results: number, area: string): void {
    const clean = term
      .trim()
      .replace(/\S+@\S+/g, '[email]')
      .replace(/\d{5,}/g, '[number]')
      .replace(/\s+/g, ' ')
      .toLowerCase();
    if (clean.length < 2 || clean === this.lastSearch) return;
    this.lastSearch = clean;
    this.event('search', { search_term: clean, results, area });
  }

  /** The "page not found" page was shown; from_url says which page sent the visitor here. */
  notFound(): void {
    const win = this.window;
    if (!win) return;
    this.event('page_not_found', {
      missing_path: win.location.pathname + win.location.search,
      from_url: this.previousUrl ?? (this.document.referrer || '(direct)'),
    });
  }

  /** An unexpected script error (the first few distinct ones per visit). */
  exception(error: unknown): void {
    const text = error instanceof Error ? `${error.name}: ${error.message}` : String(error);
    const description = text.replace(/\s+/g, ' ').slice(0, MAX_VALUE);
    if (this.reportedErrors.has(description) || this.reportedErrors.size >= 10) return;
    this.reportedErrors.add(description);
    this.event('exception', { description, fatal: false });
  }

  /**
   * Where on the page an element sits, for the `area` parameter: an explicit data-ga-area, then
   * the header, menu, footer, table of contents, breadcrumbs or sidebar, then the id of the
   * section around it (e.g. "pricing", "faq", "more"), else "content".
   */
  areaOf(el: Element): string {
    const tagged = el.closest('[data-ga-area]');
    if (tagged) return tagged.getAttribute('data-ga-area') || 'content';
    if (el.closest('#cs-menu')) return 'menu';
    if (el.closest('header')) return 'header';
    if (el.closest('footer')) return 'footer';
    if (el.closest('.toc, .toc-m, .lgp-toc, .lgp-tocm')) return 'toc';
    if (el.closest('nav.crumbs')) return 'breadcrumb';
    if (el.closest('aside')) return 'side';
    const section = el.closest('section[id]');
    return section?.id || 'content';
  }

  // ── pages ────────────────────────────────────────────────────────────────────

  private onNavigated(url: string): void {
    const win = this.window;
    if (!win) return;
    const page = url.split('#')[0];
    // A jump to an anchor on the same page (the header's "Plans" on the home page) is not a new page.
    if (page === this.currentPage) return;
    const first = this.currentPage === null;
    this.currentPage = page;

    this.scrollMarksHit = new Set();
    this.controlCounts.clear();
    this.watchSections();

    this.lastPageView = {
      page_path: page,
      page_location: win.location.href,
      page_title: this.document.title,
      // After the first page, the page the visitor came from on this site (GA would otherwise
      // repeat the original external referrer on every page of the visit).
      page_referrer: first ? undefined : this.previousUrl ?? undefined,
    };
    this.pageViewHeld = !this.consent.allowsAnalytics();
    this.event('page_view', this.lastPageView);
    this.previousUrl = win.location.href;
  }

  // ── clicks: links, questions, controls ───────────────────────────────────────

  private readonly onClick = (ev: MouseEvent): void => {
    const target = ev.target as Element | null;
    if (!target || typeof target.closest !== 'function') return;

    const summary = target.closest('summary');
    const details = summary?.parentElement;
    if (details instanceof HTMLDetailsElement) {
      this.onDetailsClick(details, summary!);
      return;
    }

    const control = target.closest<HTMLElement>('[data-ga]');
    if (control) this.interaction(control.dataset['ga']!, control.dataset['gaValue'], this.areaOf(control));

    const link = target.closest<HTMLAnchorElement>('a[href]');
    if (link) this.onLinkClick(link);
  };

  /**
   * A <summary> was pressed. Runs before the browser toggles it, so `open` is still the old state.
   * Opening a question counts as faq_open; opening the phone-size "On this page" list is a
   * ui_interaction. Closing is not reported.
   */
  private onDetailsClick(details: HTMLDetailsElement, summary: Element): void {
    if (details.open) return;
    if (details.matches('.toc-m, .lgp-tocm')) {
      this.interaction('toc_mobile_open', undefined, 'toc');
      return;
    }
    const siblings = details.parentElement ? Array.from(details.parentElement.children).filter((c) => c.tagName === 'DETAILS') : [details];
    this.event('faq_open', {
      faq_question: (summary.textContent || '').replace(/\s+/g, ' ').trim(),
      faq_position: siblings.indexOf(details) + 1,
      area: this.areaOf(details),
    });
  }

  private onLinkClick(a: HTMLAnchorElement): void {
    const win = this.window;
    if (!win || a.hasAttribute('data-ga-skip')) return;
    let url: URL;
    try {
      url = new URL(a.href, win.location.href);
    } catch {
      return;
    }
    const area = this.areaOf(a);
    const text = (a.textContent || a.getAttribute('aria-label') || '').replace(/\s+/g, ' ').trim();

    if (url.protocol === 'mailto:') {
      this.event('link_click', { link_type: 'email', link_url: url.pathname, area });
      return;
    }
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
    // App Store links report themselves as download_click.
    if (STORE_HOST.test(url.hostname)) return;

    if (url.origin !== win.location.origin) {
      this.event('link_click', { link_type: 'external', link_url: url.href, link_domain: url.hostname, link_text: text, area });
    } else if (url.pathname === win.location.pathname && url.hash) {
      this.event('link_click', { link_type: 'anchor', link_url: url.hash, link_text: text, area });
    } else {
      this.event('link_click', { link_type: 'internal', link_url: this.withoutLang(url.pathname) + url.hash, link_text: text, area });
    }
  }

  /** '/ar/guides/x' → '/guides/x', so the same link reads the same in every language. */
  private withoutLang(path: string): string {
    const parts = path.split('/').filter(Boolean);
    if (parts.length && toLangCode(parts[0])) parts.shift();
    return '/' + parts.join('/');
  }

  // ── scrolling and sections ───────────────────────────────────────────────────

  private readonly onScroll = (): void => {
    if (this.scrollFrame || !this.window) return;
    this.scrollFrame = this.window.requestAnimationFrame(() => {
      this.scrollFrame = 0;
      const win = this.window!;
      const room = this.document.documentElement.scrollHeight - win.innerHeight;
      if (room <= 0) return;
      const pct = Math.min(100, ((win.scrollY + 2) / room) * 100);
      for (const mark of SCROLL_MARKS) {
        if (pct >= mark && !this.scrollMarksHit.has(mark)) {
          this.scrollMarksHit.add(mark);
          this.event('scroll_depth', { percent_scrolled: mark });
        }
      }
    });
  };

  /**
   * Reports each `<section id>` of the page once, when it reaches the middle of the screen. The new
   * page renders after NavigationEnd, so the sections are collected shortly after it (and once more
   * for anything drawn a little later).
   */
  private watchSections(): void {
    const win = this.window;
    if (!win || typeof IntersectionObserver === 'undefined') return;
    this.sectionObserver?.disconnect();
    this.sectionScans.forEach((t) => win.clearTimeout(t));
    const seen = new Set<string>();
    const watched = new WeakSet<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          if (seen.has(el.id)) continue;
          seen.add(el.id);
          this.event('section_view', { section_id: el.id, section_title: this.headingText(el) });
        }
      },
      { rootMargin: '0px 0px -50% 0px' },
    );
    this.sectionObserver = observer;
    const scan = () =>
      this.document.querySelectorAll('section[id]').forEach((el) => {
        if (!watched.has(el)) {
          watched.add(el);
          observer.observe(el);
        }
      });
    this.sectionScans = [win.setTimeout(scan, 300), win.setTimeout(scan, 1500)];
  }

  /** A section's heading as the visitor reads it, without the guides' step-number badge (<span class="n">). */
  private headingText(section: Element): string {
    const heading = section.querySelector('h1, h2');
    if (!heading) return '';
    const copy = heading.cloneNode(true) as Element;
    copy.querySelectorAll('.n').forEach((n) => n.remove());
    return (copy.textContent || '').replace(/\s+/g, ' ').trim();
  }
}
