import { ChangeDetectionStrategy, Component, HostListener, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../services/i18n';
import { storeUrlFor } from '../services/app-links';
import { GoogleAnalyticsService } from '../core/services/google-analytics.service';
import { LanguagePickerComponent } from './language-picker';
import { ThemeToggleComponent } from './theme-toggle';

/**
 * The redesign's header: logo, section links, theme switch, language, download,
 * and on phones/tablets (≤1000 px) a menu button that opens the same links as a
 * sheet under the header. The sheet closes on a link tap, on scroll, on Escape,
 * and when the window grows past the breakpoint.
 *
 * `display: contents` on the host lets the inner <header> stick to the top of
 * the whole page instead of only its own box.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-header',
  imports: [RouterLink, LanguagePickerComponent, ThemeToggleComponent],
  host: { style: 'display:contents' },
  template: `
    <a class="skip-link" href="#main-content">{{ i18n.t('تخطَّ إلى المحتوى', 'Skip to content') }}</a>
    <header class="top cs-surface" #bar>
      <div class="wrap top-in">
        <a class="cs-brand" [routerLink]="i18n.to('/')" [attr.aria-label]="i18n.t('كلين سبيس — الصفحة الرئيسية', 'CleanSpace — home')">
          <img class="dk" src="img/mark.png" alt="" width="28" height="28">
          <img class="lt" src="img/mark-blue.png" alt="" width="28" height="28">
          <img class="wm dk" src="img/wordmark-white.png" alt="CleanSpace" height="15">
          <img class="wm lt" src="img/wordmark-ink.png" alt="CleanSpace" height="15">
        </a>
        <nav class="cs-nav" [attr.aria-label]="i18n.t('الأقسام', 'Sections')">
          <a [routerLink]="i18n.to('/')" fragment="features">{{ i18n.t('الميزات', 'Features') }}</a>
          <a [routerLink]="i18n.to('/')" fragment="tools">{{ i18n.t('الأدوات', 'Tools') }}</a>
          <a [routerLink]="i18n.to('/')" fragment="pricing">{{ i18n.t('الأسعار', 'Plans') }}</a>
          <a [routerLink]="i18n.to('/')" fragment="guides">{{ i18n.t('الأدلة', 'Guides') }}</a>
          <a [routerLink]="i18n.to('/support')">{{ i18n.t('الدعم', 'Support') }}</a>
        </nav>
        <div class="top-actions">
          <app-theme-toggle />
          <app-language-picker class="top-lang" />
          <a class="cs-btn btn-blue sm" [href]="storeUrl()" target="_blank" rel="noopener noreferrer"
             (click)="analytics.downloadClick('header')">{{ i18n.t('حمّل الآن', 'Get the App') }}</a>
          <button class="burger" type="button" [attr.aria-expanded]="open()" aria-controls="cs-menu"
                  [attr.aria-label]="i18n.t('القائمة', 'Menu')" (click)="toggle(bar)"><i></i><i></i><i></i></button>
        </div>
      </div>
    </header>
    <nav class="menu cs-surface" id="cs-menu" [hidden]="!open()" [style.top.px]="menuTop()"
         [attr.aria-label]="i18n.t('القائمة', 'Menu')" (click)="onMenuClick($event)">
      <div class="wrap">
        <a [routerLink]="i18n.to('/')" fragment="features">{{ i18n.t('الميزات', 'Features') }}</a>
        <a [routerLink]="i18n.to('/')" fragment="sources">{{ i18n.t('التنظيف حسب المصدر', 'Clean by source') }}</a>
        <a [routerLink]="i18n.to('/')" fragment="tools">{{ i18n.t('الأدوات', 'Tools') }} <span class="new">{{ i18n.t('جديد', 'New') }}</span></a>
        <a [routerLink]="i18n.to('/')" fragment="pricing">{{ i18n.t('الأسعار', 'Plans') }}</a>
        <a [routerLink]="i18n.to('/')" fragment="guides">{{ i18n.t('الأدلة', 'Guides') }}</a>
        <a [routerLink]="i18n.to('/support')">{{ i18n.t('الدعم', 'Support') }}</a>
        <div class="menu-foot">
          <app-language-picker />
          <a class="cs-btn btn-blue" [href]="storeUrl()" target="_blank" rel="noopener noreferrer"
             (click)="analytics.downloadClick('menu')">{{ i18n.t('حمّل التطبيق', 'Get the app') }}</a>
        </div>
      </div>
    </nav>
  `,
})
export class HeaderComponent {
  readonly i18n = inject(I18n);
  /** The header's "Get the App" button has its own campaign link (web_header_<lang>). */
  readonly storeUrl = computed(() => storeUrlFor(`web_header_${this.i18n.lang()}`));
  readonly analytics = inject(GoogleAnalyticsService);
  readonly open = signal(false);
  readonly menuTop = signal(0);

  toggle(bar: HTMLElement): void {
    if (!this.open()) {
      this.menuTop.set(bar.getBoundingClientRect().bottom);
      this.analytics.interaction('menu_open', undefined, 'header');
    }
    this.open.update((v) => !v);
  }

  onMenuClick(e: Event): void {
    if ((e.target as HTMLElement).closest('a')) this.open.set(false);
  }

  @HostListener('window:scroll')
  @HostListener('window:keydown.escape')
  close(): void {
    if (this.open()) this.open.set(false);
  }

  @HostListener('window:resize')
  onResize(): void {
    if (window.innerWidth > 1000) this.close();
  }
}
