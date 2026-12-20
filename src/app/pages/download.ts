import {
  ChangeDetectionStrategy,
  ViewEncapsulation,
  Component,
  DestroyRef,
  ElementRef,
  OnDestroy,
  OnInit,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../services/i18n';
import {
  APP_STORE_URL,
  detectInAppBrowser,
  detectPlatform,
  storeUrlFor,
  type InAppBrowser,
  type Platform,
} from '../services/app-links';
import { AppStoreBadgeComponent } from '../components/appstore-badge';
import { GoogleAnalyticsService } from '../core/services/google-analytics.service';
import { APP_RATING } from '../core/seo/app-rating';
import { MIN_RATINGS_SHOWN } from '../core/seo/structured-data.service';

/** The phone story, in order. Each phase adds a class; the side card and the 1-2-3 strip follow it. */
enum Ph { Idle, Ring, Installed, Tap, Open, Scan, Scanned, Review, Marks, Press, Vanish, Done, Fade }

/** A plausible 128 GB iPhone: today 122 GB used; cleaning frees 28.4 GB, all of it photos and videos. */
const USED = 122;
const FREED = 28.4;
const DELETED = 1284;
/** How long the download ring takes to fill; the CSS boot animation uses the same 1.6 s. */
const RING = 1600;

/**
 * /download — the smart link for QR codes, bios and ads, in the approved redesign.
 *
 * The visitor's device decides the download box: on iOS the store opens by itself (a button
 * appears only if it didn't), Messenger/Facebook's in-app browsers get the button straight away
 * plus how to escape to a real browser, Android is told the app is for iPhone and iPad only (with a
 * link to copy), and a computer gets a QR code to scan with an iPhone or iPad.
 *
 * Beside it a phone plays the whole story — the App Store download ring fills on the home screen,
 * the app opens from its icon, scans, shows the duplicates it keeps and deletes, and frees the
 * space — while an iPhone Storage card shrinks only the photos band (the app never touches apps
 * or the system). The loop runs only while the stage is on screen and the tab is visible.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-download',
  imports: [RouterLink, AppStoreBadgeComponent],
  templateUrl: './download.html',
  styleUrl: './download.scss',
  // Global selectors (.cs .dlp-* / .spp-*), shipped with this page's chunk instead of the shared stylesheet.
  encapsulation: ViewEncapsulation.None,
})
export class DownloadPageComponent implements OnInit, OnDestroy {
  readonly i18n = inject(I18n);
  readonly analytics = inject(GoogleAnalyticsService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly rating = APP_RATING;
  readonly minRatings = MIN_RATINGS_SHOWN;
  readonly five = [0, 1, 2, 3, 4];

  // ── who is visiting ─────────────────────────────────────────────────────────
  readonly platform = signal<Platform>('desktop');
  readonly storeUrl = signal(APP_STORE_URL);
  readonly inApp = signal<InAppBrowser>(null);
  /** Meta's in-app browsers: the button at once (Messenger never follows the hand-off). */
  readonly tapOnly = computed(() => this.inApp() === 'messenger' || this.inApp() === 'facebook');
  private readonly campaign = signal<string | null>(null);
  readonly trackParams = computed(() => ({ campaign_token: this.campaign() ?? '(none)', in_app: this.inApp() ?? 'none' }));
  private readonly attempting = signal(false);
  readonly redirecting = computed(() => this.attempting() && this.platform() === 'ios');
  readonly copied = signal(false);

  // ── the phone story ─────────────────────────────────────────────────────────
  readonly Ph = Ph;
  readonly ph = signal<Ph>(Ph.Idle);
  /** True for a frame while the story snaps back to the start, so nothing animates backwards. */
  readonly snap = signal(false);
  readonly found = signal(0);
  readonly used = signal(USED);
  readonly freed = signal(0);
  readonly deleted = signal(0);
  /** The calendar widget shows today, in the page's language. */
  readonly today = signal({ day: '4', weekday: '' });
  /** Side card: 0 almost full · 1 scanning · 2 deleting · 3 freed. */
  readonly card = computed(() => { const p = this.ph(); return p >= Ph.Done ? 3 : p >= Ph.Vanish ? 2 : p >= Ph.Scan ? 1 : 0; });
  /** 1-2-3 strip: which step is running (-1: none) and how many are done. */
  readonly stepOn = computed(() => { const p = this.ph(); return p >= Ph.Done ? -1 : p >= Ph.Scanned ? 2 : p >= Ph.Open ? 1 : p >= Ph.Ring ? 0 : -1; });
  readonly stepsDone = computed(() => { const p = this.ph(); return p >= Ph.Done ? 3 : p >= Ph.Scanned ? 2 : p >= Ph.Open ? 1 : 0; });

  readonly groups = [
    ['santorini', 'santorini', 'santorini'],
    ['puppy', 'puppy', 'puppy'],
    ['pyramids', 'pyramids2', 'pyramids3'],
    ['kid-sea', 'kid-sea', 'blur-kid-sea'],
  ];
  readonly fly = ['santorini', 'puppy', 'maldives', 'pyramids2', 'kid-sea', 'eiffel'];
  /** The home screen around the downloading icon: generic glyphs in Apple-like colours, iOS's own app names. */
  readonly homeApps = [
    { i: 'camera.fill', c: '#8E8E93', ar: 'الكاميرا', en: 'Camera' },
    { i: 'photo.on.rectangle.fill', c: '#FF9F0A', ar: 'الصور', en: 'Photos' },
    { i: 'map.fill', c: '#34C759', ar: 'الخرائط', en: 'Maps' },
    { i: 'music.note', c: '#FF2D55', ar: 'الموسيقى', en: 'Music' },
    { i: 'book.fill', c: '#FF9500', ar: 'الكتب', en: 'Books' },
    { slot: true, i: '', c: '', ar: '', en: '' },
    { i: 'timer', c: '#1C1C1E', ar: 'الساعة', en: 'Clock' },
    { i: 'gearshape.fill', c: '#8E8E93', ar: 'الإعدادات', en: 'Settings' },
  ];
  readonly dock = [
    { i: 'message.fill', c: '#30D158' }, { i: 'envelope.fill', c: '#0A84FF' }, { i: 'globe', c: '#0A84FF' }, { i: 'music.note', c: '#FF2D55' },
  ];
  /** What the scan finds. Sums to 28.4 GB, the figure the rest of the site uses. */
  readonly foundRows = [
    { i: 'video.fill', c: 'var(--c-purple)', ar: 'الفيديوهات الكبيرة', en: 'Large videos', gb: 11.2 },
    { i: 'square.on.square.fill', c: 'var(--c-blue)', ar: 'الصور المكررة', en: 'Duplicate photos', gb: 6.4 },
    { i: 'photo.on.rectangle.fill', c: 'var(--c-teal)', ar: 'الصور المتشابهة', en: 'Similar photos', gb: 5.8 },
    { i: 'rectangle.stack.fill', c: 'var(--c-orange)', ar: 'اللقطات المتتابعة', en: 'Burst photos', gb: 2.4 },
    { i: 'iphone.gen3', c: 'var(--c-green)', ar: 'السكرينشوت', en: 'Screenshots', gb: 1.3 },
    { i: 'eye.fill', c: 'var(--c-pink)', ar: 'الصور غير الواضحة', en: 'Blurry photos', gb: 1.3 },
  ];
  readonly steps = [
    { ar: 'تحميل', en: 'Install' }, { ar: 'فحص', en: 'Scan' }, { ar: 'تحرير', en: 'Free up' },
  ];
  readonly legend = [
    { c: 'var(--c-red)', ar: 'الصور والفيديوهات', en: 'Photos & videos' }, { c: 'var(--c-orange)', ar: 'التطبيقات', en: 'Apps' },
    { c: 'var(--c-green)', ar: 'الرسائل', en: 'Messages' }, { c: 'var(--c-grey)', ar: 'النظام', en: 'System' },
  ];
  readonly sparks = [
    { c: 'var(--c-green)', x: -70, y: -60, d: 0 }, { c: 'var(--c-teal)', x: 64, y: -70, d: 0.05 }, { c: 'var(--c-yellow)', x: -84, y: 18, d: 0.1 },
    { c: 'var(--c-blue)', x: 80, y: 10, d: 0.12 }, { c: 'var(--c-green)', x: -40, y: 74, d: 0.16 }, { c: 'var(--c-pink)', x: 46, y: 70, d: 0.2 },
    { c: 'var(--c-teal)', x: 0, y: -92, d: 0.08 }, { c: 'var(--c-yellow)', x: 96, y: -36, d: 0.18 },
  ];
  readonly freedSize = FREED.toFixed(1);

  private timers: number[] = [];
  private rafs: number[] = [];
  private running = false;
  private firstRun = true;
  /** True until the first loop ends: the ring is driven by a CSS animation from first paint. */
  readonly boot = signal(true);
  private readonly onPageShow = (e: PageTransitionEvent) => { if (e.persisted) { this.giveUp(); this.trackReturn(); } };
  /** Where the visit came from, for analytics: an ad/campaign link, a QR scan, or anything else. */
  private source: 'campaign' | 'qr' | 'direct' = 'direct';
  /** The page went to the background after the hand-off (the App Store opened). */
  private leftForStore = false;
  private returnTracked = false;
  private readonly onVisibility = () => {
    if (document.visibilityState === 'hidden') this.leftForStore = true;
    else if (this.leftForStore) this.trackReturn();
  };

  constructor() {
    const destroy = inject(DestroyRef);
    this.setToday();
    afterNextRender(() => {
      const root = this.host.nativeElement;
      this.setToday();
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { this.still(); return; }
      // Start at once — the story is the page's hero, and waiting for the observer's first report
      // left it frozen on browsers that deliver that report late. The observer only pauses the loop
      // while the phone is off screen, and resumes it when it scrolls back in.
      this.play();
      const phone = root.querySelector('.dlp-phcol');
      let io: IntersectionObserver | undefined;
      if (phone && typeof IntersectionObserver !== 'undefined') {
        io = new IntersectionObserver(([e]) => {
          if (e.isIntersecting && !this.running) this.play();
          else if (!e.isIntersecting && this.running) this.stop();
        }, { threshold: 0.1 });
        io.observe(phone);
      }
      const vis = () => { if (document.hidden) this.stop(); else if (!this.running && (!phone || this.inView(phone))) this.play(); };
      document.addEventListener('visibilitychange', vis);
      addEventListener('resize', this.origin);
      destroy.onDestroy(() => {
        io?.disconnect();
        document.removeEventListener('visibilitychange', vis);
        removeEventListener('resize', this.origin);
        this.stop();
      });
    });
  }

  // ── visitor logic (unchanged from the previous page) ───────────────────────
  ngOnInit(): void {
    if (typeof window === 'undefined') return;
    const platform = detectPlatform();
    this.platform.set(platform);
    // ?ct=<campaign> (e.g. from an ad) turns the store link into an App Store Connect campaign link.
    const params = new URLSearchParams(window.location.search);
    this.campaign.set(params.get('ct'));
    // No ?ct: the page's own campaign, web_qr_<lang> for QR scans (?ref=qr) and web_download_<lang>
    // otherwise, so direct visits and scans show apart in App Analytics.
    const own = params.get('ref') === 'qr' ? 'web_qr' : 'web_download';
    this.storeUrl.set(storeUrlFor(this.campaign() ?? `${own}_${this.i18n.lang()}`));
    this.inApp.set(detectInAppBrowser());
    this.source = this.campaign() ? 'campaign' : params.get('ref') === 'qr' ? 'qr' : 'direct';
    // Which box this visitor got: the automatic hand-off, the button only (Meta's in-app browsers),
    // the Android notice or the desktop QR code — split by campaign and in-app browser.
    const flow = platform === 'android' ? 'android' : platform === 'desktop' ? 'desktop' : this.tapOnly() ? 'tap_only' : 'auto';
    this.analytics.event('download_page_open', { platform, flow, entry_source: this.source, ...this.trackParams() });

    if (platform !== 'ios') return;
    // Messenger ignores the automatic hand-off: the button is shown straight away instead.
    if (this.inApp() === 'messenger') return;
    const target = this.storeUrl();
    if (!this.tapOnly()) this.attempting.set(true);
    // Most iOS visitors never see a button, so count the automatic hand-off (QR scans arrive with ?ref=qr).
    const viaQr = params.get('ref') === 'qr';
    this.analytics.downloadClick(viaQr ? 'download_page_qr' : 'download_page_auto', 'auto', this.trackParams());
    window.location.href = target;
    document.addEventListener('visibilitychange', this.onVisibility);
    if (this.tapOnly()) return;
    // Still here after this? The hand-off didn't take — show the button. Coming back from the
    // store restores this page from bfcache; don't fire the redirect again.
    window.setTimeout(() => {
      // Still on screen: the store didn't open by itself, so the visitor now sees the button.
      if (document.visibilityState === 'visible' && !this.leftForStore) {
        this.analytics.event('download_fallback_shown', { entry_source: this.source, ...this.trackParams() });
      }
      this.giveUp();
    }, 1800);
    window.addEventListener('pageshow', this.onPageShow);
  }

  ngOnDestroy(): void {
    if (typeof window === 'undefined') return;
    window.removeEventListener('pageshow', this.onPageShow);
    document.removeEventListener('visibilitychange', this.onVisibility);
  }

  private giveUp(): void { this.attempting.set(false); }

  /** The visitor came back to this page from the App Store (whether or not they installed). */
  private trackReturn(): void {
    if (this.returnTracked) return;
    this.returnTracked = true;
    this.analytics.event('download_page_return', { entry_source: this.source, ...this.trackParams() });
  }

  ratingLabel(): string {
    return this.i18n
      .t('تقييم {v} من 5 على App Store', 'Rated {v} out of 5 on the App Store')
      .replace('{v}', this.rating.value.toFixed(1));
  }

  /** "1,284" with the language's own separators but Latin digits, like every other figure on the site. */
  num(n: number, digits = 0): string {
    return new Intl.NumberFormat(`${this.i18n.lang()}-u-nu-latn`, { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n);
  }

  async copyLink(): Promise<void> {
    let outcome = 'copied';
    try { await navigator.clipboard.writeText('https://cleaningspace.app/get'); } catch { outcome = 'failed'; /* the link is on screen anyway */ }
    this.analytics.event('copy_link', { link_url: '/get', outcome, area: 'download_page', platform: this.platform(), entry_source: this.source, ...this.trackParams() });
    this.copied.set(true);
    window.setTimeout(() => this.copied.set(false), 1800);
  }

  // ── the story ───────────────────────────────────────────────────────────────
  private play(): void {
    // The very first run picks up where the CSS-only ring (started at first paint, before any script)
    // has got to, so the page moves from the first frame and nothing restarts when the script arrives.
    let skip = 0;
    if (this.firstRun) {
      this.firstRun = false;
      const paint = performance.getEntriesByName('first-contentful-paint')[0]?.startTime ?? performance.now();
      skip = Math.max(0, Math.min(performance.now() - paint, RING));
    } else {
      this.reset();
    }
    this.origin();
    this.running = true;
    const at = (ms: number, fn: () => void) => this.timers.push(window.setTimeout(fn, Math.max(0, ms - skip)));
    at(0, () => this.ph.set(Ph.Ring));                  // the App Store ring fills on the home screen
    at(RING + 150, () => this.ph.set(Ph.Installed));
    at(RING + 450, () => this.ph.set(Ph.Tap));
    at(RING + 700, () => this.ph.set(Ph.Open));         // the app grows out of its icon
    at(RING + 1150, () => { this.ph.set(Ph.Scan); this.count(this.found, 0, FREED, 2000); });
    at(RING + 3300, () => this.ph.set(Ph.Scanned));
    at(RING + 3650, () => this.ph.set(Ph.Review));      // the duplicates screen slides in
    at(RING + 4000, () => this.ph.set(Ph.Marks));       // «Best» / «Duplicate»
    at(RING + 5500, () => this.ph.set(Ph.Press));
    at(RING + 5750, () => {                             // duplicates vanish, the photos band shrinks
      this.ph.set(Ph.Vanish);
      this.count(this.used, USED, USED - FREED, 1400);
      this.count(this.freed, 0, FREED, 1400);
    });
    at(RING + 6600, () => { this.ph.set(Ph.Done); this.count(this.deleted, 0, DELETED, 1500); });
    at(RING + 10400, () => this.ph.set(Ph.Fade));
    at(RING + 10850, () => { if (this.running) this.play(); });
  }

  replay(): void {
    if (typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.play();
  }

  private stop(): void { this.running = false; this.reset(); }

  private reset(): void {
    this.timers.forEach(clearTimeout); this.timers = [];
    this.rafs.forEach(cancelAnimationFrame); this.rafs = [];
    this.snap.set(true);
    this.boot.set(false);
    this.ph.set(Ph.Idle);
    this.found.set(0); this.used.set(USED); this.freed.set(0); this.deleted.set(0);
    // Two frames to apply the reset without transitions; the timer covers browsers that hold frames back.
    requestAnimationFrame(() => requestAnimationFrame(() => this.snap.set(false)));
    this.timers.push(window.setTimeout(() => this.snap.set(false), 50));
  }

  /** Reduced motion: the finished state, nothing moving. */
  private still(): void {
    this.ph.set(Ph.Done);
    this.found.set(FREED); this.used.set(USED - FREED); this.freed.set(FREED); this.deleted.set(DELETED);
  }

  private count(sig: { set(v: number): void }, from: number, to: number, ms: number): void {
    const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - p, 3);
      sig.set(from + (to - from) * e);
      if (p < 1) this.rafs.push(requestAnimationFrame(step));
    };
    this.rafs.push(requestAnimationFrame(step));
  }

  /** The app opens from where its icon sits on the home screen. */
  private readonly origin = () => {
    const root = this.host.nativeElement;
    const icon = root.querySelector('.dlp-slot .dlp-ic');
    const screen = root.querySelector('.dlp-screen');
    const phone = root.querySelector<HTMLElement>('.dlp-phone');
    if (!icon || !screen || !phone) return;
    const a = icon.getBoundingClientRect(), b = screen.getBoundingClientRect();
    phone.style.setProperty('--ox', `${a.left + a.width / 2 - b.left}px`);
    phone.style.setProperty('--oy', `${a.top + a.height / 2 - b.top}px`);
  };

  private inView(el: Element): boolean {
    const r = el.getBoundingClientRect();
    return r.bottom > 0 && r.top < innerHeight;
  }

  private setToday(): void {
    const d = new Date(), lang = this.i18n.lang();
    this.today.set({
      day: new Intl.NumberFormat(`${lang}-u-nu-latn`).format(d.getDate()),
      weekday: new Intl.DateTimeFormat(`${lang}-u-nu-latn`, { weekday: 'long' }).format(d),
    });
  }
}
