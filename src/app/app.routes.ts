import { Routes } from '@angular/router';
import { langGuard } from './services/lang-route';

/** Route paths under a language prefix, used for prerendering and the sitemap. */
export const PAGE_PATHS = ['', 'download', 'support', 'privacy', 'terms', 'guides/iphone-storage-full', 'guides/delete-duplicate-photos', 'guides/whatsapp-storage', 'guides/compress-iphone-video', 'tools/speaker-cleaner'] as const;

// Every page is its own chunk: a visitor landing on /download (an ad, a QR code) downloads the
// shell plus that page only, not the home page's large template, so the page comes alive sooner.
const home = () => import('./pages/home').then((m) => m.HomeComponent);
const notFound = () => import('./pages/not-found').then((m) => m.NotFoundComponent);
const legal = () => import('./pages/legal-page').then((m) => m.LegalPageComponent);

/**
 * The site's pages. Built fresh per call so the prefixed branch and the bare
 * branch never share route config objects.
 */
const pages = (): Routes => [
  { path: '', loadComponent: home },
  { path: 'download', loadComponent: () => import('./pages/download').then((m) => m.DownloadPageComponent) },
  // Short alias for QR codes / bio links.
  { path: 'get', redirectTo: 'download' },
  { path: 'support', loadComponent: () => import('./pages/support').then((m) => m.SupportPageComponent) },
  { path: 'terms', loadComponent: legal, data: { type: 'terms' } },
  { path: 'privacy', loadComponent: legal, data: { type: 'privacy' } },
  // Question pages (guides) and tool pages, one URL per question / tool.
  { path: 'guides/iphone-storage-full', loadComponent: () => import('./pages/guide-storage').then((m) => m.GuideStorageComponent) },
  { path: 'guides/delete-duplicate-photos', loadComponent: () => import('./pages/guide-duplicates').then((m) => m.GuideDuplicatesComponent) },
  { path: 'guides/whatsapp-storage', loadComponent: () => import('./pages/guide-whatsapp').then((m) => m.GuideWhatsappComponent) },
  { path: 'guides/compress-iphone-video', loadComponent: () => import('./pages/guide-video').then((m) => m.GuideVideoComponent) },
  { path: 'tools/speaker-cleaner', loadComponent: () => import('./pages/tool-speaker').then((m) => m.ToolSpeakerComponent) },
  // Anything else under a language: a real "not found" in that language. The
  // server sends these URLs with a 404 status (see public/.htaccess).
  { path: '**', loadComponent: notFound, data: { notFound: true } },
];

export const routes: Routes = [
  // /<lang>/… — e.g. /en/download, /ar/download. langGuard applies the language;
  // when the first segment *isn't* a language (a bare /download, /support…) the
  // same guard redirects to the prefixed form, so every URL ends up localized.
  { path: ':lang', canActivate: [langGuard], children: pages() },
  // The bare root has no first segment for :lang to match.
  { path: '', canActivate: [langGuard], children: [{ path: '', loadComponent: home }] },
  { path: '**', loadComponent: notFound, data: { notFound: true } },
];
