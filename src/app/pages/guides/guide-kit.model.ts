import type { Lang } from '../../services/i18n';
import type { PageCopy } from '../../core/seo/page-copy';
import type { FaqItem } from '../../core/content/faq';

/** One text in the two authored languages; the other 19 come from the dictionary (English is the key). */
export interface T { ar: string; en: string }

/** The building blocks a guide section is made of — the same pieces the approved guides use. */
export type Block =
  | { t: 'p'; x: T }
  | { t: 'steps'; items: T[] }
  | { t: 'path'; parts: T[] }
  | { t: 'note'; x: T; icon?: string; tip?: boolean }
  | { t: 'ways'; ways: { icon?: string; app?: boolean; h: T; p: T; path?: T[] }[] }
  | { t: 'cards'; cards: { icon: string; color: string; h: T; p: T }[] }
  | { t: 'howto'; shot?: string; alt: T; steps: T[] }
  | { t: 'table'; head: T[]; rows: { cells: (T | string)[]; ours?: boolean }[]; note?: T }
  | { t: 'calc'; kind: 'icloud' | 'speed' | 'shots' }
  | { t: 'cta'; h: T; p: T }
  | { t: 'limit'; x: T }
  /** Outside sources, shown as a short line of links under a table or claim. */
  | { t: 'sources'; items: { label: T | string; href: string }[] };

export interface Section { id: string; h: T; num?: boolean; blocks: Block[] }

/** Everything one guide page needs; the page component only hands this to GuideKitComponent. */
export interface Guide {
  /** Campaign + analytics key: web_<slug>_<lang>, guide_<slug>_*. */
  slug: string;
  /** Route path under the language, e.g. 'guides/icloud-storage-full'. */
  path: string;
  crumb: T;
  /** The middle breadcrumb: the guides list (default), the tools list, or none (top-level pages). */
  parent?: 'guides' | 'tools' | 'none';
  h1: T;
  read: T;
  updated: string;
  answer: T;
  sections: Section[];
  faq: readonly FaqItem[];
  related: { to: string; icon: string; h: T; more: T }[];
  side: { h: T; p: T };
  copy: Readonly<Record<Lang, PageCopy>>;
}
