import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18n } from '../services/i18n';
import { GoogleAnalyticsService } from '../core/services/google-analytics.service';

/**
 * "Page not found". Rendered for any URL no route matches, in the URL's language.
 * The server answers those URLs with a real 404 status (.htaccess: R=404 +
 * ErrorDocument → the client shell), and SeoService marks this page noindex.
 * The "0" of 404 is the app's drive icon with its red lights blinking.
 */
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-not-found',
  imports: [RouterLink],
  templateUrl: './not-found.html',
})
export class NotFoundComponent {
  readonly i18n = inject(I18n);

  constructor() {
    // Which broken address was opened, and from where — to find and fix bad links.
    inject(GoogleAnalyticsService).notFound();
  }
}
