import { DOCUMENT, Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type ConsentChoice = 'granted' | 'denied';

const KEY = 'cs-consent';
/** Ask again after a year, as EU regulators expect a choice to be renewed. */
const MAX_AGE_MS = 365 * 24 * 60 * 60 * 1000;

/**
 * Time zones of the EU/EEA, the UK and Switzerland, including EU territories outside Europe.
 * A static site can't see the visitor's country, and the time zone is a private, local signal:
 * nothing leaves the browser to decide this. Turkey and Russia also use Europe/ zones and so are
 * asked too, which is harmless.
 */
const CONSENT_ZONES =
  /^(Europe\/|Atlantic\/(Canary|Madeira|Azores|Reykjavik|Faroe)$|Arctic\/Longyearbyen$|Asia\/(Nicosia|Famagusta)$|Indian\/(Reunion|Mayotte)$|America\/(Guadeloupe|Martinique|Cayenne|St_Barthelemy|Marigot)$)/;

/**
 * The visitor's answer to "may we use Google Analytics?".
 *
 * Visitors in Europe (by time zone) are asked first and nothing is measured until they agree.
 * Elsewhere analytics run as before, and anyone can still say no from the footer's
 * "Privacy settings". The answer is kept in localStorage, not in a cookie.
 * `?consent=show` opens the question on any page, to check how it looks.
 */
@Injectable({ providedIn: 'root' })
export class ConsentService {
  private readonly browser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly doc = inject(DOCUMENT);

  /** The saved answer, or null when there is none (or it is over a year old). */
  readonly choice = signal<ConsentChoice | null>(this.browser ? read() : null);
  /** Whether the visitor appears to be where the law asks for consent before analytics. */
  readonly required = this.browser ? inConsentZone() : true;
  /** Opened from the footer, or with ?consent=show. */
  private readonly reopened = signal(
    this.browser && new URLSearchParams(this.doc.defaultView?.location.search ?? '').get('consent') === 'show',
  );

  /** Analytics may run: the visitor agreed, or wasn't asked and hasn't said no. */
  readonly allowsAnalytics = computed(
    () => this.browser && (this.choice() === 'granted' || (this.choice() === null && !this.required)),
  );

  /** Asked on its own: the visitor is in Europe and hasn't answered yet. */
  readonly asking = computed(() => this.browser && this.required && this.choice() === null);
  /** Asked for: footer → Privacy settings, or ?consent=show. */
  readonly requested = this.reopened.asReadonly();

  choose(choice: ConsentChoice): void {
    this.choice.set(choice);
    this.reopened.set(false);
    try {
      localStorage.setItem(KEY, JSON.stringify({ choice, at: Date.now() }));
    } catch {
      /* Safari private mode throws on write — the answer still holds for this visit. */
    }
  }

  /** Shows the question again (footer → Privacy settings). */
  reopen(): void {
    this.reopened.set(true);
  }
}

function read(): ConsentChoice | null {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null') as { choice?: unknown; at?: unknown } | null;
    if (!saved || (saved.choice !== 'granted' && saved.choice !== 'denied')) return null;
    if (typeof saved.at !== 'number' || Date.now() - saved.at > MAX_AGE_MS) return null;
    return saved.choice;
  } catch {
    return null;
  }
}

function inConsentZone(): boolean {
  try {
    return CONSENT_ZONES.test(Intl.DateTimeFormat().resolvedOptions().timeZone ?? '');
  } catch {
    // No time zone to go by: ask, to be safe.
    return true;
  }
}
