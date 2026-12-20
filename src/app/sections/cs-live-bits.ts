import { ChangeDetectionStrategy, Component, OnDestroy, inject, signal } from '@angular/core';
import { I18n } from '../services/i18n';
import { LiveDirective } from '../directives/live';

/**
 * "Almost full" → "More space": the app's first tutorial screen as a section.
 * While on screen, the drive's three red lights blink with the bar full, then the
 * photo/video segments shrink and the lights turn green; it repeats every ~7 s.
 * At rest (off screen, reduced motion, prerendered HTML) it shows the green end state.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'cs-story',
  imports: [LiveDirective],
  host: { style: 'display:contents' },
  template: `
    <section class="space band center" id="space" [class.full]="full()" csLive (csLiveChange)="live($event)"><div class="wrap">
      <div class="drive">
        <img class="d-green dk" src="img/drive-green.png" alt=""><img class="d-red dk" src="img/drive-red.png" alt="">
        <img class="d-green lt" src="img/drive-green-light.png" alt=""><img class="d-red lt" src="img/drive-red-light.png" alt="">
      </div>
      <h2 class="cs-h2">{{ i18n.t('حرّر المساحة', 'Free up space') }}</h2>
      <p class="cs-lede">{{ i18n.t('امسح ما لا تحتاجه بلمسات قليلة.', "Clear what you don't need in a few taps.") }}</p>
      <div class="store-bar">
        <div class="store-head"><span>iPhone</span><span class="state"><span class="f">{{ i18n.t('شبه ممتلئ', 'Almost full') }}</span><span class="k">{{ i18n.t('مساحة أكبر', 'More space') }}</span></span></div>
        <div class="bar"><i class="apps"></i><i class="photos"></i><i class="videos"></i><i class="msgs"></i><i class="ios"></i><i class="sys"></i></div>
        <div class="legend">
          <span><i style="--c:var(--c-red)"></i>{{ i18n.t('التطبيقات', 'Apps') }}</span><span><i style="--c:var(--c-yellow)"></i>{{ i18n.t('الصور', 'Photos') }}</span>
          <span><i style="--c:var(--c-purple)"></i>{{ i18n.t('فيديوهات', 'Videos') }}</span><span><i style="--c:var(--c-green)"></i>{{ i18n.t('الرسائل', 'Messages') }}</span>
          <span><i style="--c:var(--c-grey)"></i>iOS</span><span><i style="--c:var(--c-lgrey)"></i>{{ i18n.t('بيانات النظام', 'System Data') }}</span>
        </div>
      </div>
    </div></section>
  `,
})
export class CsStoryComponent implements OnDestroy {
  readonly i18n = inject(I18n);
  readonly full = signal(false);
  private timer?: ReturnType<typeof setTimeout>;

  live(on: boolean): void {
    clearTimeout(this.timer);
    if (!on) { this.full.set(false); return; }
    const run = () => {
      this.full.set(true);
      this.timer = setTimeout(() => {
        this.full.set(false);
        this.timer = setTimeout(run, 4800);
      }, 2200);
    };
    run();
  }

  ngOnDestroy(): void { clearTimeout(this.timer); }
}

/** Internet Speed card: the needle sweeps to a download figure, then to an upload figure, while on screen. */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'cs-gauge',
  host: { style: 'display:contents' },
  template: `
    <div class="gauge">
      <svg viewBox="0 0 200 118" aria-hidden="true">
        <defs><linearGradient id="cs-g1" x1="0" x2="1"><stop offset="0" stop-color="#30D158"/><stop offset=".55" stop-color="#0276FD"/><stop offset="1" stop-color="#BF5AF2"/></linearGradient></defs>
        <path d="M18 100 A82 82 0 0 1 182 100" fill="none" style="stroke:var(--c-track)" stroke-width="12" stroke-linecap="round"/>
        <path d="M18 100 A82 82 0 0 1 182 100" fill="none" stroke="url(#cs-g1)" stroke-width="12" stroke-linecap="round" opacity=".9"/>
        <g class="needle" [style.--a]="angle() + 'deg'"><line x1="100" y1="100" x2="100" y2="30" style="stroke:var(--c-fg)" stroke-width="4" stroke-linecap="round"/></g>
        <circle cx="100" cy="100" r="8" style="fill:var(--c-fg)"/>
      </svg>
      <div class="gread"><b class="tnum">{{ shown() }}</b><small>Mbps</small></div>
      <div class="gmini"><span>{{ i18n.t('التنزيل', 'Download') }}<b class="tnum">286</b></span><span>{{ i18n.t('الرفع', 'Upload') }}<b class="tnum">48</b></span><span>{{ i18n.t('بينغ', 'Ping') }}<b class="tnum">12 ms</b></span></div>
    </div>
  `,
})
export class CsGaugeComponent implements OnDestroy {
  readonly i18n = inject(I18n);
  readonly shown = signal(286);
  readonly angle = signal(-90 + (286 / 400) * 180);
  private timer?: ReturnType<typeof setTimeout>;
  private raf = 0;

  private to(mbps: number): void {
    this.angle.set(-90 + Math.min(1, mbps / 400) * 180);
    cancelAnimationFrame(this.raf);
    const from = this.shown(), t0 = performance.now();
    const step = (t: number) => {
      const p = Math.max(0, Math.min(1, (t - t0) / 1400));
      this.shown.set(Math.round(from + (mbps - from) * (1 - Math.pow(1 - p, 3))));
      if (p < 1) this.raf = requestAnimationFrame(step);
    };
    this.raf = requestAnimationFrame(step);
  }

  live(on: boolean): void {
    clearTimeout(this.timer);
    if (!on) return;
    const run = () => {
      this.to(0);
      this.timer = setTimeout(() => {
        this.to(286);
        this.timer = setTimeout(() => { this.to(48); this.timer = setTimeout(run, 2600); }, 2600);
      }, 700);
    };
    run();
  }

  ngOnDestroy(): void {
    clearTimeout(this.timer);
    // Also runs while prerendering on the server, where there is no animation frame API.
    if (typeof cancelAnimationFrame !== 'undefined') cancelAnimationFrame(this.raf);
  }
}

/** Privacy demo: switch airplane mode on and the scan keeps going — nothing is ever uploaded. */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'cs-airplane',
  imports: [LiveDirective],
  host: { style: 'display:contents' },
  template: `
    <div class="demo" csLive>
      <div class="row"><span class="ri" style="--c:var(--c-orange)"><img src="img/ic/airplane.svg" alt=""></span><span>{{ i18n.t('وضع الطيران', 'Airplane mode') }}</span>
        <button class="switch" type="button" role="switch" [attr.aria-checked]="plane()" [attr.aria-label]="i18n.t('وضع الطيران', 'Airplane mode')" data-ga="airplane_toggle" [attr.data-ga-value]="plane() ? 'off' : 'on'" (click)="plane.set(!plane())"></button></div>
      <div class="row"><span class="ri" style="--c:var(--c-green)"><img src="img/ic/wifi.slash.svg" alt=""></span><span>{{ i18n.t('بيانات الجوال', 'Mobile data') }}</span>
        <span class="offline" style="flex:0">{{ plane() ? i18n.t('متوقف', 'Off') : i18n.t('متصل', 'On') }}</span></div>
      <div class="scanbox"><div class="t"><span>{{ i18n.t('جارٍ الفحص…', 'Scanning…') }}</span><span class="offline">{{ plane() ? i18n.t('بدون إنترنت', 'Works offline') : i18n.t('متصل بالإنترنت', 'Online') }}</span></div><div class="prog"><i></i></div></div>
      <div class="zero"><b>0</b><span>{{ i18n.t('صورة تُرفع إلى أي مكان', 'photos uploaded anywhere') }}</span></div>
      <div class="try">{{ i18n.t('جرّب: فعّل وضع الطيران', 'Try it: turn on airplane mode') }}</div>
    </div>
  `,
})
export class CsAirplaneComponent {
  readonly i18n = inject(I18n);
  readonly plane = signal(false);
}
