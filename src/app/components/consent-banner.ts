import { ChangeDetectionStrategy, Component, afterNextRender, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs/operators';
import { toLangCode } from '../services/lang-route';
import { I18n } from '../services/i18n';
import { ConsentService } from '../core/consent';

/**
 * Asks visitors in Europe whether Google Analytics may run, and reopens from the footer for anyone.
 *
 * Both answers are buttons of the same size and look, as EU regulators require refusing to be as
 * easy as agreeing. It never covers the page or takes focus, and is drawn only in the browser after
 * hydration, so the prerendered pages are unchanged.
 *
 * It doesn't ask on its own on /download: there it would cover the App Store button that ad
 * visitors came for. Those visitors are simply not measured until they agree on another page.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-consent-banner',
  imports: [RouterLink],
  host: { style: 'display:contents' },
  template: `
    @if (shown()) {
      <section class="cb" role="dialog" aria-modal="false" aria-labelledby="cb-title" aria-describedby="cb-text" data-ga-area="consent">
        <div class="cb-head">
          <span class="cb-ic" aria-hidden="true"><img src="img/ic/chart.bar.fill.svg" alt="" width="18" height="18"></span>
          <h2 id="cb-title">{{ i18n.t('خصوصيتك', 'Your privacy') }}</h2>
        </div>
        <p id="cb-text">
          {{ i18n.t('نستخدم ملفات تعريف الارتباط من Google Analytics لنعرف أي الصفحات تفيد الزوار ونحسّنها. لا إعلانات ولا بيع للبيانات، ويمكنك تغيير اختيارك في أي وقت من «إعدادات الخصوصية» أسفل الصفحة.', 'We use Google Analytics cookies to see which pages help visitors, so we can improve them. No ads and no selling of data, and you can change your choice anytime from “Privacy settings” at the bottom of the page.') }}
          <a [routerLink]="i18n.to('/privacy')">{{ i18n.t('سياسة الخصوصية', 'Privacy Policy') }}</a>
        </p>
        <div class="cb-btns">
          <button type="button" class="cb-btn" (click)="consent.choose('denied')">{{ i18n.t('رفض', 'Decline') }}</button>
          <button type="button" class="cb-btn" (click)="consent.choose('granted')">{{ i18n.t('موافق', 'Accept') }}</button>
        </div>
      </section>
    }
  `,
  styles: `
    .cb {
      position: fixed; z-index: 25;
      inset-inline: max(12px, env(safe-area-inset-left, 0px)) max(12px, env(safe-area-inset-right, 0px));
      bottom: calc(12px + env(safe-area-inset-bottom, 0px));
      margin-inline: auto; max-width: 440px; box-sizing: border-box;
      padding: 18px 18px 16px;
      background: var(--c-card); color: var(--c-fg); font-family: var(--c-font);
      border: 1px solid var(--c-rim); border-radius: var(--c-r-md); box-shadow: var(--c-card-shadow);
      animation: cb-in .35s cubic-bezier(.2, .8, .2, 1) both;
    }
    @media (min-width: 760px) {
      .cb { inset-inline: auto 24px; bottom: calc(24px + env(safe-area-inset-bottom, 0px)); }
    }
    .cb-head { display: flex; align-items: center; gap: 10px; }
    .cb-ic {
      flex: none; width: 32px; height: 32px; border-radius: 9px; background: var(--c-blue);
      display: grid; place-items: center;
    }
    .cb-ic img { display: block; width: 17px; height: auto; }
    h2 { margin: 0; font-size: 17px; font-weight: 800; line-height: 1.3; }
    p { margin: 10px 0 14px; font-size: 14px; line-height: 1.6; color: var(--c-sub); }
    p a { color: var(--c-blue); font-weight: 600; white-space: nowrap; }
    .cb-btns { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .cb-btn {
      font: inherit; font-size: 15px; font-weight: 700; color: var(--c-fg);
      background: var(--c-card2); border: 0; border-radius: 99px; padding: 11px 16px; cursor: pointer;
      transition: transform .15s ease, background-color .15s ease;
    }
    .cb-btn:hover { background: var(--c-track); }
    .cb-btn:active { transform: scale(.97); }
    @keyframes cb-in { from { opacity: 0; transform: translateY(16px); } }
    @media (prefers-reduced-motion: reduce) { .cb { animation: none; } }
  `,
})
export class ConsentBannerComponent {
  readonly i18n = inject(I18n);
  readonly consent = inject(ConsentService);

  /** Set after the first browser render, so hydration matches the prerendered page. */
  private readonly ready = signal(false);

  private readonly router = inject(Router);
  private readonly url = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map(() => this.router.url),
    ),
    { initialValue: this.router.url },
  );
  private readonly onDownloadPage = computed(() => {
    const segments = this.url().split(/[?#]/)[0].split('/').filter(Boolean);
    if (toLangCode(segments[0])) segments.shift();
    return segments[0] === 'download';
  });

  readonly shown = computed(
    () => this.ready() && (this.consent.requested() || (this.consent.asking() && !this.onDownloadPage())),
  );

  constructor() {
    afterNextRender(() => this.ready.set(true));
  }
}
