import { ErrorHandler, Injectable, Injector, inject } from '@angular/core';
import { GoogleAnalyticsService } from './google-analytics.service';

/**
 * Angular's own error handling (it logs to the console), plus a GA `exception` event so script
 * errors visitors hit — a page that failed to load after an update, a broken demo — show up in
 * the reports. With provideBrowserGlobalErrorListeners, uncaught errors and rejected promises
 * outside Angular arrive here too. The analytics service is looked up lazily, so an error raised
 * while it is being created can't loop back into it.
 */
@Injectable()
export class AnalyticsErrorHandler extends ErrorHandler {
  private readonly injector = inject(Injector);

  override handleError(error: unknown): void {
    super.handleError(error);
    try {
      this.injector.get(GoogleAnalyticsService).exception(error);
    } catch {
      /* reporting must never throw */
    }
  }
}
