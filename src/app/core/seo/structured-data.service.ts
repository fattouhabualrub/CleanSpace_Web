import { DOCUMENT, Injectable, inject } from '@angular/core';
import { environment } from '../../../environments/environment';
import { I18n, LANGUAGES, type Lang } from '../../services/i18n';
import { APP_NAME, APP_SHORT_NAME, OG_IMAGE_PATH } from '../brand';
import { SEO_COPY } from './seo-copy';
import { FAQ, type FaqItem } from '../content/faq';

/** Marks the nodes this service owns, so it can replace exactly its own. */
const OWNED = 'data-jsonld';

/**
 * Who stands behind the app, as the owner confirmed on 2026-12-09: Animi-soft is the
 * company (the App Store seller and the publisher of this site), and 2Advanced is the
 * developer name the App Store shows. Both are named so the markup matches the listing.
 */
const PUBLISHER = { '@type': 'Organization', name: 'Animi-soft' } as const;
const DEVELOPER = { '@type': 'Organization', name: '2Advanced' } as const;

/** Below this many App Store ratings the stars aren't shown on the page at all. */
export const MIN_RATINGS_SHOWN = 3;

/**
 * Emits JSON-LD per locale at render time.
 *
 * Previously both blocks were hardcoded English in index.html, which meant an
 * Arabic page shipped English FAQ schema — a structured-data mismatch that can
 * earn a manual action. Every block here is built from the same strings the
 * page renders in the active locale.
 */
@Injectable({ providedIn: 'root' })
export class StructuredDataService {
  private readonly doc = inject(DOCUMENT);
  private readonly i18n = inject(I18n);

  private readonly site = environment.siteUrl;

  /** Page FAQs registered by lazy pages (guides), keyed by path, so their text stays in their chunk. */
  private readonly pageFaqs = new Map<string, readonly FaqItem[]>();
  /** The path the owned blocks currently describe. */
  private current: string | null = null;

  /**
   * A page with its own FAQ (a guide) registers it on creation. The page is created before
   * NavigationEnd, so update() usually finds it here; if update() already ran for this path
   * (first render), the FAQPage block is emitted right away.
   */
  registerFaq(path: string, items: readonly FaqItem[]): void {
    this.pageFaqs.set(path, items);
    if (this.current !== path) return;
    this.doc.head.querySelectorAll(`script[${OWNED}="faq"]`).forEach((n) => n.remove());
    this.emit('faq', this.faqPage(items, this.i18n.lang()));
  }

  /** Rewrites all owned JSON-LD blocks for the active locale and given path. */
  update(path: string): void {
    const lang = this.i18n.lang();
    const clean = path.replace(/^\/+|\/+$/g, '');
    const url = clean ? `${this.site}/${lang}/${clean}` : `${this.site}/${lang}`;
    // The rating and the FAQ are only printed on the home page, and markup may
    // only describe what the page itself shows.
    const isHome = clean === '';
    this.current = clean;

    this.doc.head.querySelectorAll(`script[${OWNED}]`).forEach((n) => n.remove());

    this.emit('website', {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: APP_SHORT_NAME,
      alternateName: APP_NAME,
      url: `${this.site}/${lang}`,
      inLanguage: LANGUAGES.map((l) => l.code),
      publisher: PUBLISHER,
    });

    // The brand as an entity: name, logo and the store listing it is known by.
    // This is what search engines use for the logo and knowledge panel.
    this.emit('org', {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: APP_SHORT_NAME,
      url: this.site,
      logo: `${this.site}/icon-512.png`,
      email: 'support@cleaningspace.app',
      sameAs: [environment.appStoreUrl],
      parentOrganization: PUBLISHER,
    });

    this.emit('app', {
      '@context': 'https://schema.org',
      '@type': 'MobileApplication',
      name: APP_NAME,
      alternateName: APP_SHORT_NAME,
      operatingSystem: 'iOS 16.0 or later, iPadOS 16.0 or later',
      availableOnDevice: 'iPhone, iPad',
      applicationCategory: 'UtilitiesApplication',
      description: SEO_COPY[lang].description,
      url,
      author: DEVELOPER,
      publisher: PUBLISHER,
      installUrl: environment.appStoreUrl,
      image: `${this.site}${OG_IMAGE_PATH}`,
      inLanguage: LANGUAGES.map((l) => l.code),
      offers: [
        { '@type': 'Offer', price: '0', priceCurrency: 'USD', name: 'Free — scan & analyze' },
        { '@type': 'Offer', price: '6.99', priceCurrency: 'USD', name: 'Pro Weekly' },
        { '@type': 'Offer', price: '19.99', priceCurrency: 'USD', name: 'Pro Yearly' },
        { '@type': 'Offer', price: '39.99', priceCurrency: 'USD', name: 'Pro Lifetime' },
      ],
      featureList: FEATURE_LIST[lang] ?? FEATURE_LIST['en'],
      // No aggregateRating: the pages show the average but not the number of ratings (the owner's
      // choice, 2026-12-06), and Google requires the count, which markup may only claim if shown.
    });

    // The FAQ renders translated in every locale (ar/en inline, the rest from the
    // dictionary, which is loaded before the page is prerendered), so the schema
    // is built from the very same i18n.t() calls and always mirrors the page.
    // Guides carry their own FAQ, rendered by the guide page and registered via registerFaq().
    const faq = isHome ? FAQ : this.pageFaqs.get(clean);
    if (faq) this.emit('faq', this.faqPage(faq, lang));
  }

  private faqPage(items: readonly FaqItem[], lang: Lang) {
    return {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: lang,
      mainEntity: items.map((q) => ({
        '@type': 'Question',
        name: this.i18n.t(q.arQ, q.enQ),
        acceptedAnswer: { '@type': 'Answer', text: this.i18n.t(q.arA, q.enA) },
      })),
    };
  }

  private emit(id: string, data: unknown): void {
    const script = this.doc.createElement('script');
    script.setAttribute('type', 'application/ld+json');
    script.setAttribute(OWNED, id);
    script.textContent = JSON.stringify(data);
    this.doc.head.appendChild(script);
  }
}

/** Localized only where the page itself is localized; others fall back to English. */
const FEATURE_LIST: Partial<Record<Lang, string[]>> = {
  en: [
    'Duplicate, similar, burst and blurry photo detection',
    'Screenshot, large-video and similar-video cleanup',
    'Video compression and Live-to-Still conversion',
    'Swipe-to-clean review mode with an undo bin',
    'Encrypted Secret Vault',
    'Duplicate contact merging and contact backup',
    'Files & Documents folder scanning',
    'Albums and smart collections',
    'On This Day memories',
    'Cleaning history',
    'Home Screen widgets',
    '21 languages',
    'Fully on-device — no uploads',
  ],
  ar: [
    'اكتشاف الصور المكررة والمتشابهة واللقطات المتتابعة وغير الواضحة',
    'تنظيف السكرينشوت والفيديوهات الكبيرة والمتشابهة',
    'ضغط الفيديو وتحويل Live إلى صورة ثابتة',
    'وضع المراجعة بالسحب مع سلة للتراجع',
    'الخزنة السرية المشفّرة',
    'دمج جهات الاتصال المكررة والنسخ الاحتياطي لها',
    'فحص مجلدات الملفات والوثائق',
    'الألبومات والمجموعات الذكية',
    'ذكريات «في مثل هذا اليوم»',
    'سجلّ التنظيف',
    'أدوات الشاشة الرئيسية',
    '21 لغة',
    'كل المعالجة على الجهاز — بدون رفع',
  ],
};
