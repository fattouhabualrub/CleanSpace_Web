import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../services/i18n';
import { ConsentService } from '../core/consent';

/** The redesign's footer: brand line plus five link columns, including the new tool and guide pages. */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-footer',
  imports: [RouterLink],
  host: { style: 'display:contents' },
  template: `
    <footer class="foot cs-surface">
      <div class="wrap foot-in">
        <div>
          <a class="cs-brand" [routerLink]="i18n.to('/')" style="display:flex;margin:0" [attr.aria-label]="i18n.t('كلين سبيس — الصفحة الرئيسية', 'CleanSpace — home')">
            <img class="dk" src="img/mark.png" alt="" width="28" height="28"><img class="lt" src="img/mark-blue.png" alt="" width="28" height="28">
            <img class="wm dk" src="img/wordmark-white.png" alt="CleanSpace" height="15"><img class="wm lt" src="img/wordmark-ink.png" alt="CleanSpace" height="15">
          </a>
          <p class="about">{{ i18n.t('منظّف ذكي وخاص لجهازك — كل المعالجة تبقى على جهازك.', 'A smart, private cleaner for your device — all processing stays on-device.') }}<br><span dir="ltr">© {{ year }} CleanSpace</span></p>
        </div>
        <div>
          <h4>{{ i18n.t('المنتج', 'Product') }}</h4>
          <a [routerLink]="i18n.to('/')" fragment="features">{{ i18n.t('الميزات', 'Features') }}</a>
          <a [routerLink]="i18n.to('/')" fragment="tools">{{ i18n.t('الأدوات', 'Tools') }}</a>
          <a [routerLink]="i18n.to('/pricing')">{{ i18n.t('الأسعار', 'Plans') }}</a>
          <a [routerLink]="i18n.to('/download')">{{ i18n.t('تحميل التطبيق', 'Download the app') }}</a>
        </div>
        <div>
          <h4>{{ i18n.t('الميزات', 'Features') }}</h4>
          <a [routerLink]="i18n.to('/')" fragment="finds">{{ i18n.t('الصور المكررة', 'Duplicate photos') }}</a>
          <a [routerLink]="i18n.to('/')" fragment="features">{{ i18n.t('ضغط الفيديو', 'Video compression') }}</a>
          <a [routerLink]="i18n.to('/')" fragment="swipe">{{ i18n.t('وضع السحب', 'Swipe mode') }}</a>
          <a [routerLink]="i18n.to('/guides/hide-photos')">{{ i18n.t('الخزنة السرية', 'Secret Vault') }}</a>
          <a [routerLink]="i18n.to('/')" fragment="sources">{{ i18n.t('التنظيف حسب المصدر', 'Clean by source') }}</a>
        </div>
        <div>
          <h4>{{ i18n.t('الأدوات', 'Tools') }}</h4>
          <a [routerLink]="i18n.to('/tools/speaker-cleaner')">{{ i18n.t('منظّف السماعة', 'Speaker Cleaner') }}</a>
          <a [routerLink]="i18n.to('/tools/internet-speed')">{{ i18n.t('سرعة الإنترنت', 'Internet Speed') }}</a>
        </div>
        <div>
          <h4>{{ i18n.t('الأدلة', 'Guides') }}</h4>
          <a [routerLink]="i18n.to('/guides/iphone-storage-full')">{{ i18n.t('ذاكرة ممتلئة', 'Storage full') }}</a>
          <a [routerLink]="i18n.to('/guides/delete-duplicate-photos')">{{ i18n.t('الصور المكررة', 'Duplicate photos') }}</a>
          <a [routerLink]="i18n.to('/guides/whatsapp-storage')">{{ i18n.t('صور واتساب', 'WhatsApp photos') }}</a>
          <a [routerLink]="i18n.to('/guides/compress-iphone-video')">{{ i18n.t('ضغط الفيديو', 'Compress video') }}</a>
          <a [routerLink]="i18n.to('/guides/delete-duplicate-videos')">{{ i18n.t('الفيديوهات المكررة', 'Duplicate videos') }}</a>
          <a [routerLink]="i18n.to('/guides/icloud-storage-full')">{{ i18n.t('iCloud ممتلئ', 'iCloud full') }}</a>
          <a [routerLink]="i18n.to('/guides/merge-duplicate-contacts')">{{ i18n.t('جهات الاتصال المكررة', 'Duplicate contacts') }}</a>
          <a [routerLink]="i18n.to('/guides/cleanup-app-alternatives')">{{ i18n.t('مقارنة التطبيقات', 'Compare apps') }}</a>
          <a [routerLink]="i18n.to('/')" fragment="guides">{{ i18n.t('كل الأدلة', 'All guides') }}</a>
        </div>
        <div>
          <h4>{{ i18n.t('قانوني وتواصل', 'Legal & contact') }}</h4>
          <a [routerLink]="i18n.to('/privacy')">{{ i18n.t('سياسة الخصوصية', 'Privacy Policy') }}</a>
          <a [routerLink]="i18n.to('/terms')">{{ i18n.t('الشروط والأحكام', 'Terms & Conditions') }}</a>
          <a [routerLink]="i18n.to('/support')">{{ i18n.t('الدعم', 'Support') }}</a>
          <a href="mailto:support@cleaningspace.app">{{ i18n.t('راسلنا', 'Contact us') }}</a>
          <button type="button" class="foot-btn" (click)="consent.reopen()">{{ i18n.t('إعدادات الخصوصية', 'Privacy settings') }}</button>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly i18n = inject(I18n);
  readonly consent = inject(ConsentService);
  readonly year = 2026;
}
