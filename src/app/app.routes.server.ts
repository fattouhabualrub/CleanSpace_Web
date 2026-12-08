import { RenderMode, ServerRoute } from '@angular/ssr';
import { LANGUAGES } from './services/i18n';

/** One `{ lang }` per UI language — the parameter set every prefixed route expands over. */
const langParams = async () => LANGUAGES.map((l) => ({ lang: l.code }));

/**
 * Prerender every page in every language: 21 locales × 19 routes = 399 static
 * files. The site is fixed marketing copy, so there is nothing per-request to
 * compute, and static output is what the LiteSpeed host can serve.
 *
 * The bare root is deliberately *not* prerendered — .htaccess 301s it to the
 * visitor's language, so no crawler should ever be served an unprefixed page.
 * Unknown URLs are not prerendered either: the server answers them with a 404
 * status and the client shell, which renders the "not found" page.
 */
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Client },
  { path: ':lang', renderMode: RenderMode.Prerender, getPrerenderParams: langParams },
  { path: ':lang/download', renderMode: RenderMode.Prerender, getPrerenderParams: langParams },
  { path: ':lang/support', renderMode: RenderMode.Prerender, getPrerenderParams: langParams },
  { path: ':lang/privacy', renderMode: RenderMode.Prerender, getPrerenderParams: langParams },
  { path: ':lang/terms', renderMode: RenderMode.Prerender, getPrerenderParams: langParams },
  { path: ':lang/guides/iphone-storage-full', renderMode: RenderMode.Prerender, getPrerenderParams: langParams },
  { path: ':lang/guides/delete-duplicate-photos', renderMode: RenderMode.Prerender, getPrerenderParams: langParams },
  { path: ':lang/guides/whatsapp-storage', renderMode: RenderMode.Prerender, getPrerenderParams: langParams },
  { path: ':lang/guides/compress-iphone-video', renderMode: RenderMode.Prerender, getPrerenderParams: langParams },
  { path: ':lang/guides/icloud-storage-full', renderMode: RenderMode.Prerender, getPrerenderParams: langParams },
  { path: ':lang/guides/system-data', renderMode: RenderMode.Prerender, getPrerenderParams: langParams },
  { path: ':lang/guides/delete-screenshots', renderMode: RenderMode.Prerender, getPrerenderParams: langParams },
  { path: ':lang/guides/hide-photos', renderMode: RenderMode.Prerender, getPrerenderParams: langParams },
  { path: ':lang/guides/merge-duplicate-contacts', renderMode: RenderMode.Prerender, getPrerenderParams: langParams },
  { path: ':lang/guides/cleanup-app-alternatives', renderMode: RenderMode.Prerender, getPrerenderParams: langParams },
  { path: ':lang/guides/delete-duplicate-videos', renderMode: RenderMode.Prerender, getPrerenderParams: langParams },
  { path: ':lang/pricing', renderMode: RenderMode.Prerender, getPrerenderParams: langParams },
  { path: ':lang/tools/speaker-cleaner', renderMode: RenderMode.Prerender, getPrerenderParams: langParams },
  { path: ':lang/tools/internet-speed', renderMode: RenderMode.Prerender, getPrerenderParams: langParams },
  // /get is an alias that redirects to /download; nothing to prerender.
  { path: ':lang/get', renderMode: RenderMode.Client },
  { path: '**', renderMode: RenderMode.Client },
];
