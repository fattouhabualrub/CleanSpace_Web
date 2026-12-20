import { ChangeDetectionStrategy, Component, ViewEncapsulation, afterNextRender, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../services/i18n';
import { GoogleAnalyticsService } from '../core/services/google-analytics.service';

interface Answer {
  icon: string;
  color: string;
  ar: [string, string];
  en: [string, string];
  /** An internal page ('/guides/…') or a home section ('#privacy'), with its link label. */
  link?: { to: string; fragment?: string; ar: string; en: string };
}

interface Topic { icon: string; ar: string; en: string }

/**
 * Support / contact, in the approved redesign.
 *
 * Quick answers first (most problems have a one-step fix), with an instant search that folds
 * Arabic letter variants. Then the two addresses and a form: the site is static, so the form
 * composes a ready email (topic as the subject, an optional device line the visitor can see) and
 * opens the mail app — nothing leaves the device until they press send.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-support',
  imports: [RouterLink],
  templateUrl: './support.html',
  styleUrl: './support.scss',
  // Global selectors (.cs .dlp-* / .spp-*), shipped with this page's chunk instead of the shared stylesheet.
  encapsulation: ViewEncapsulation.None,
})
export class SupportPageComponent {
  readonly i18n = inject(I18n);
  private readonly analytics = inject(GoogleAnalyticsService);
  private searchTimer: ReturnType<typeof setTimeout> | undefined;

  readonly answers: Answer[] = [
    {
      icon: 'trash.fill', color: 'var(--c-red)',
      ar: ['حذفت صوراً ولم تزد المساحة', 'ما تحذفه ينتقل إلى ألبوم «المحذوفة مؤخرًا» ويبقى فيه 30 يوماً. افتح هذا الألبوم في تطبيق الصور واضغط «حذف الكل» لتحرير المساحة فوراً.'],
      en: ['I deleted photos but got no space back', 'Deleted items move to the Recently Deleted album and stay there for 30 days. Open that album in the Photos app and tap Delete All to free the space right away.'],
      link: { to: '/guides/iphone-storage-full', ar: 'دليل تحرير المساحة', en: 'The free-up-space guide' },
    },
    {
      icon: 'photo.stack.fill', color: 'var(--c-orange)',
      ar: ['التطبيق لا يرى كل صوري', 'غالباً سمحت بالوصول إلى صور محددة فقط. افتح الإعدادات وابحث عن CleanSpace، ثم اضغط الصور واختر «الوصول الكامل»، وأعد الفحص.'],
      en: ['The app doesn’t see all my photos', 'You probably allowed access to selected photos only. Open Settings, search for CleanSpace, tap Photos and choose Full Access, then scan again.'],
    },
    {
      icon: 'clock.arrow.circlepath', color: 'var(--c-blue)',
      ar: ['اشتريت Pro ولم يظهر', 'افتح CleanSpace ‹ الإعدادات واضغط «استعادة المشتريات» وأنت مسجّل بنفس حساب Apple الذي اشتريت به.'],
      en: ['I bought Pro but it isn’t showing', 'Open CleanSpace › Settings and tap Restore Purchases while signed in with the Apple Account you bought it with.'],
    },
    {
      icon: 'gearshape.fill', color: 'var(--c-grey)',
      ar: ['إدارة الاشتراك أو إلغاؤه', 'الاشتراكات تديرها Apple: افتح الإعدادات ‹ اسمك ‹ الاشتراكات ‹ CleanSpace. يبقى Pro فعّالاً حتى نهاية الفترة المدفوعة.'],
      en: ['Manage or cancel a subscription', 'Apple manages subscriptions: open Settings › your name › Subscriptions › CleanSpace. Pro stays active until the end of the paid period.'],
    },
    {
      icon: 'lock.shield.fill', color: 'var(--c-green)',
      ar: ['هل تُرفع صوري إلى أي مكان؟', 'لا. الفحص والمقارنة والحذف كلها تتم على جهازك، وصورك لا تغادره، ولا تحتاج حساباً.'],
      en: ['Are my photos uploaded anywhere?', 'No. Scanning, comparing and deleting all happen on your device; your photos never leave it, and you don’t need an account.'],
      link: { to: '/', fragment: 'privacy', ar: 'عن الخصوصية', en: 'About privacy' },
    },
    {
      icon: 'magnifyingglass', color: 'var(--c-purple)',
      ar: ['الفحص بطيء أو توقّف', 'المكتبات الكبيرة تأخذ وقتاً في أول فحص. أبقِ التطبيق مفتوحاً والشاشة مضاءة، وإن كانت صورك في iCloud فاتصل بشبكة Wi-Fi.'],
      en: ['The scan is slow or stopped', 'Large libraries take a while on the first scan. Keep the app open and the screen on, and if your photos are in iCloud, connect to Wi-Fi.'],
    },
  ];

  readonly topics: Topic[] = [
    { icon: 'wrench.and.screwdriver.fill', ar: 'مشكلة تقنية', en: 'Technical problem' },
    { icon: 'tag.fill', ar: 'الاشتراك والدفع', en: 'Subscription & billing' },
    { icon: 'sparkles', ar: 'اقتراح', en: 'Suggestion' },
    { icon: 'bubble.left.and.text.bubble.right.fill', ar: 'شيء آخر', en: 'Something else' },
  ];

  readonly query = signal('');
  readonly topic = signal(0);
  readonly withDevice = signal(true);
  readonly sent = signal(false);
  readonly badMail = signal(false);
  readonly badMsg = signal(false);
  /** Set in the browser from the user agent; the visitor sees exactly what would be sent. */
  readonly device = signal('');

  /** Which answers match the search (every word must appear in the question or its answer). */
  readonly shown = computed(() => {
    const words = this.fold(this.query()).split(/\s+/).filter(Boolean);
    return this.answers.map((a) => {
      const text = this.fold(this.i18n.t(a.ar[0], a.en[0]) + ' ' + this.i18n.t(a.ar[1], a.en[1]));
      return words.every((w) => text.includes(w));
    });
  });
  readonly none = computed(() => !this.shown().some(Boolean));

  constructor() {
    afterNextRender(() => {
      const ua = navigator.userAgent;
      const ios = /OS (\d+)_(\d+)/.exec(ua);
      const model = /iPad/.test(ua) ? 'iPad' : /iPhone/.test(ua) ? 'iPhone' : /Android/.test(ua) ? 'Android' : /Mac/.test(ua) ? 'Mac' : 'Windows';
      this.device.set([model, ios ? `iOS ${ios[1]}.${ios[2]}` : null, this.i18n.current().native].filter(Boolean).join(' · '));
    });
  }

  /** Lower-case, and fold Arabic variants (أ إ آ → ا, ة → ه, ى → ي, no tashkeel) so searches forgive spelling. */
  private fold(s: string): string {
    return s.toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[ً-ْ]/g, '');
  }

  onSearch(v: string, details: HTMLCollectionOf<Element>): void {
    this.query.set(v);
    // Reported once the visitor stops typing, with how many answers matched (0 = a question we don't answer yet).
    clearTimeout(this.searchTimer);
    this.searchTimer = setTimeout(() => {
      if (v.trim()) this.analytics.search(v, this.shown().filter(Boolean).length, 'support');
    }, 1200);
    // Open the first match, so a one-word search lands straight on the answer.
    if (!v.trim()) return;
    const first = this.shown().indexOf(true);
    const el = details.item(first) as HTMLDetailsElement | null;
    if (el) el.open = true;
  }

  send(email: string, message: string, e: Event): void {
    e.preventDefault();
    const okMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const okMsg = message.trim().length > 0;
    this.badMail.set(!okMail);
    this.badMsg.set(!okMsg);
    const t = this.topics[this.topic()];
    // No address or text is sent to analytics — only the topic and whether the draft opened.
    this.analytics.event('support_form_submit', {
      topic: t.en,
      include_device: this.withDevice() && !!this.device() ? 'yes' : 'no',
      outcome: okMail && okMsg ? 'mail_opened' : !okMail && !okMsg ? 'missing_email_and_message' : !okMail ? 'invalid_email' : 'empty_message',
    });
    if (!okMail || !okMsg) return;
    const subject = encodeURIComponent('CleanSpace — ' + this.i18n.t(t.ar, t.en));
    const body = encodeURIComponent(message.trim() + '\n\n— ' + email.trim() + (this.withDevice() && this.device() ? '\n' + this.device() : ''));
    if (typeof window !== 'undefined') window.location.href = `mailto:support@cleaningspace.app?subject=${subject}&body=${body}`;
    this.sent.set(true);
  }
}
