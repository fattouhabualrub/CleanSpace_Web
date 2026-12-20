import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { I18n } from '../services/i18n';
import { GoogleAnalyticsService } from '../core/services/google-analytics.service';

type Photo = { src: string; mb: number; date: string };
const PHOTOS: Photo[] = [
  { src: 'santorini', mb: 3.8, date: '2026-09-17' },
  { src: 'petra', mb: 2.4, date: '2026-08-02' },
  { src: 'puppy', mb: 4.6, date: '2026-02-11' },
  { src: 'burj', mb: 3.1, date: '2026-01-09' },
  { src: 'maldives', mb: 2.7, date: '2025-12-28' },
  { src: 'kid-curls', mb: 3.3, date: '2025-11-03' },
];

/**
 * "Try it right here": the app's swipe mode in the page. Drag a card (finger or
 * mouse) or use the buttons — left deletes, right keeps. Deleted photos drop into
 * the bin card, which counts them, shows what is in the bin and what was freed,
 * and only shows Undo / Empty when they would do something.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'cs-swipe',
  host: { style: 'display:contents' },
  template: `
    <div class="deck-wrap">
      <div class="deck" (pointerdown)="down($event)" (pointermove)="move($event)" (pointerup)="up()" (pointercancel)="up()">
        @for (p of stack(); track p.src; let i = $index) {
          <div class="pc" [class.drag]="dragging() && i === stack().length - 1"
               [style.--i]="stack().length - 1 - i" [style.zIndex]="i"
               [style.transform]="i === stack().length - 1 ? topTransform() : null"
               [style.opacity]="i === stack().length - 1 && flying() ? 0 : null">
            <img [src]="'tiles/' + p.src + '.webp'" alt="" draggable="false">
            <span class="stamp del" [style.opacity]="i === stack().length - 1 ? delOpacity() : 0">{{ i18n.t('حذف', 'Delete') }}</span>
            <span class="stamp keep" [style.opacity]="i === stack().length - 1 ? keepOpacity() : 0">{{ i18n.t('احتفاظ', 'Keep') }}</span>
            <div class="meta"><span><bdi>{{ p.mb.toFixed(1) }} MB</bdi></span><span>{{ when(p.date) }}</span></div>
          </div>
        }
        @if (!queue().length) {
          <div class="deck-done"><img src="img/ic/checkmark.circle.fill.svg" alt="">{{ i18n.t('كل شيء نظيف!', 'All clean!') }}
            <button class="cs-btn btn-blue sm" type="button" (click)="reset()">{{ i18n.t('ابدأ من جديد', 'Start over') }}</button></div>
        }
      </div>
      <div class="deck-ctrl">
        <button class="round del" type="button" (click)="decide(-1)" [attr.aria-label]="i18n.t('حذف', 'Delete')"><img src="img/ic/trash.fill.svg" alt=""></button>
        <span class="hint">{{ i18n.t('اسحب يميناً للاحتفاظ، يساراً للحذف', 'Swipe right to keep · left to delete') }}</span>
        <button class="round keep" type="button" (click)="decide(1)" [attr.aria-label]="i18n.t('احتفاظ', 'Keep')"><img src="img/ic/checkmark.svg" alt=""></button>
      </div>
    </div>
    <div class="sw-tray">
      <div class="tray" aria-live="polite">
        <div class="tray-top">
          <span class="tray-ic"><img src="img/ic/trash.fill.svg" alt=""></span>
          <div class="tray-title"><b>{{ i18n.t('سلة المحذوفات', 'Trash') }}</b><small>{{ hint() }}</small></div>
          <span class="tray-count tnum" [class.bump]="bump()">{{ trash().length }}</span>
        </div>
        <div class="tray-thumbs">
          @for (p of lastTrashed(); track $index; let first = $first) {
            <img [class.nw]="first && fresh()" [src]="'tiles/' + p.src + '.webp'" alt="">
          }
          @for (s of slots(); track $index) { <i></i> }
        </div>
        <div class="tray-stats">
          <div><small>{{ i18n.t('في السلة', 'In the trash') }}</small><b class="tnum"><bdi>{{ inBin().toFixed(1) }} MB</bdi></b></div>
          <div><small>{{ i18n.t('تم تحريره', 'Freed') }}</small><b class="tnum ok" [class.flash]="flash()"><bdi>{{ freed().toFixed(1) }} MB</bdi></b></div>
        </div>
        <div class="tray-btns">
          <button class="cs-btn btn-ghost sm" type="button" [disabled]="!history().length" (click)="undo()"><img src="img/ic/arrow.uturn.backward.svg" alt="">{{ i18n.t('تراجع', 'Undo') }}</button>
          <button class="cs-btn btn-red sm" type="button" [disabled]="!trash().length" (click)="empty()"><img src="img/ic/trash.fill.svg" alt="">{{ i18n.t('أفرغ السلة', 'Empty the trash') }}</button>
        </div>
      </div>
    </div>
  `,
})
export class CsSwipeComponent {
  readonly i18n = inject(I18n);
  private readonly analytics = inject(GoogleAnalyticsService);

  readonly queue = signal<Photo[]>([...PHOTOS]);
  readonly trash = signal<Photo[]>([]);
  readonly history = signal<[Photo, number][]>([]);
  readonly freed = signal(0);
  readonly fresh = signal(false);
  readonly bump = signal(false);
  readonly flash = signal(false);

  readonly dx = signal(0);
  readonly dragging = signal(false);
  readonly flying = signal(false);
  private startX = 0;

  /** Bottom card first, so the top card is rendered last. */
  readonly stack = computed(() => [...this.queue()].reverse());
  readonly inBin = computed(() => this.trash().reduce((s, p) => s + p.mb, 0));
  readonly lastTrashed = computed(() => this.trash().slice(-5).reverse());
  readonly slots = computed(() => Array(5 - this.lastTrashed().length));
  readonly topTransform = computed(() => {
    const dx = this.dx();
    return dx ? `translateX(${dx}px) rotate(${dx / 18}deg)` : null;
  });
  readonly delOpacity = computed(() => Math.max(0, -this.dx() / 90));
  readonly keepOpacity = computed(() => Math.max(0, this.dx() / 90));

  readonly hint = computed(() => {
    const n = this.trash().length;
    if (n) return this.photos(n) + ' · ' + this.i18n.t('تُحذف نهائيًا عند الإفراغ', 'deleted for good when you empty it');
    return this.freed()
      ? this.i18n.t('تم الإفراغ. اسحب صورًا أخرى لليسار', 'Emptied. Swipe more photos left')
      : this.i18n.t('اسحب صورة لليسار لتنتقل هنا', 'Swipe a photo left to move it here');
  });

  /** Arabic has its own plural forms; other languages get "n photos" from the dictionary. */
  private photos(n: number): string {
    if (this.i18n.lang() === 'ar') return n === 1 ? 'صورة واحدة' : n === 2 ? 'صورتان' : n <= 10 ? `${n} صور` : `${n} صورة`;
    return n === 1 ? this.i18n.t('صورة واحدة', '1 photo') : this.i18n.t('{n} صور', '{n} photos').replace('{n}', String(n));
  }

  when(iso: string): string {
    try {
      return new Intl.DateTimeFormat(`${this.i18n.lang()}-u-nu-latn`, { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(iso));
    } catch {
      return iso;
    }
  }

  down(e: PointerEvent): void {
    // Only the top card (the last one in the stack) can be dragged.
    const cards = (e.currentTarget as HTMLElement).querySelectorAll('.pc');
    const top = cards[cards.length - 1];
    if (!top || !top.contains(e.target as Node) || this.flying()) return;
    this.startX = e.clientX;
    this.dragging.set(true);
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  }

  move(e: PointerEvent): void {
    if (this.dragging()) this.dx.set(e.clientX - this.startX);
  }

  up(): void {
    if (!this.dragging()) return;
    this.dragging.set(false);
    const dx = this.dx();
    if (Math.abs(dx) > 90) this.decide(dx < 0 ? -1 : 1, 'swipe');
    else this.dx.set(0);
  }

  /** Keep (1) or delete (-1) the top photo; `via` says whether it was swiped or a button was pressed. */
  decide(dir: number, via: 'button' | 'swipe' = 'button'): void {
    const top = this.queue()[0];
    if (!top || this.flying()) return;
    this.analytics.interaction(dir < 0 ? 'swipe_delete' : 'swipe_keep', via, 'swipe');
    this.dx.set(dir * 420);
    this.flying.set(true);
    setTimeout(() => {
      this.queue.update((q) => q.slice(1));
      this.history.update((h) => [...h, [top, dir]]);
      if (dir < 0) {
        this.trash.update((t) => [...t, top]);
        this.fresh.set(true);
        this.bump.set(true);
        setTimeout(() => this.bump.set(false), 260);
      } else {
        this.fresh.set(false);
      }
      this.dx.set(0);
      this.flying.set(false);
    }, 320);
  }

  undo(): void {
    const last = this.history().at(-1);
    if (!last) return;
    const [p, dir] = last;
    this.analytics.interaction('swipe_undo', undefined, 'swipe');
    this.history.update((h) => h.slice(0, -1));
    if (dir < 0) this.trash.update((t) => { const i = t.lastIndexOf(p); return i < 0 ? t : [...t.slice(0, i), ...t.slice(i + 1)]; });
    this.queue.update((q) => [p, ...q]);
    this.fresh.set(false);
  }

  empty(): void {
    this.analytics.interaction('swipe_empty_trash', this.trash().length, 'swipe');
    this.freed.update((f) => f + this.inBin());
    this.trash.set([]);
    this.history.update((h) => h.filter(([, d]) => d > 0));
    this.fresh.set(false);
    this.flash.set(false);
    setTimeout(() => this.flash.set(true));
  }

  reset(): void {
    this.analytics.interaction('swipe_restart', undefined, 'swipe');
    this.queue.set([...PHOTOS]);
    this.trash.set([]);
    this.history.set([]);
    this.freed.set(0);
  }
}
