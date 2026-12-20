import { ApplicationConfig, ErrorHandler, inject, provideAppInitializer, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { provideHttpClient, withFetch } from '@angular/common/http';

import { routes } from './app.routes';
import { GoogleAnalyticsService } from './core/services/google-analytics.service';
import { AnalyticsErrorHandler } from './core/services/analytics-error-handler';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    // Console logging as before, plus a GA `exception` event for errors visitors hit.
    { provide: ErrorHandler, useClass: AnalyticsErrorHandler },
    // Reuses the prerendered DOM instead of throwing it away, and replays clicks
    // that land before the bundle is interactive.
    provideClientHydration(withEventReplay()),
    provideHttpClient(withFetch()),
    provideRouter(
      routes,
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
    ),
    // Runs before the router's first navigation, so the initial page_view is caught, and starts
    // the site-wide listeners (links, questions, controls, scrolling, sections).
    provideAppInitializer(() => inject(GoogleAnalyticsService).init()),
  ],
};
