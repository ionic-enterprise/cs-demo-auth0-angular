import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';
import { provideAuth0, AuthService } from '@auth0/auth0-angular';
import { mergeMap } from 'rxjs/operators';
import { Browser } from '@capacitor/browser';
import { App } from '@capacitor/app';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';
import { inject, NgZone, provideAppInitializer } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { environment } from './environments/environment';

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideAuth0(environment.authConfig),
    provideRouter(routes, withPreloading(PreloadAllModules)),
    provideHttpClient(),

    // AppInitializer: sets up a Capacitor deep-link listener to process Auth0 redirects on iOS/Android.
    // Why: On native, Auth0 sends users back to the app using a custom scheme (e.g., io.ionic.starter://callback).
    // This listener catches that URL, hands it to Auth0 SDK for parsing (code/error/state), and then closes the in-app browser.
    // see: https://angular.dev/api/core/provideAppInitializer
    provideAppInitializer(() => {
      // Lazy DI within initializer scope
      const authService = inject(AuthService);
      const ngZone = inject(NgZone);
      // The redirect URI configured for Auth0; used to detect callback URLs
      const redirectUri = environment.authConfig?.authorizationParams?.redirect_uri;

      // Subscribe to the OS-level URL open event (e.g., app resumes via custom scheme)
      App.addListener('appUrlOpen', ({ url }) => {
          // Must run inside NgZone so Angular change detection sees the auth state updates
          // See: https://capacitorjs.com/docs/guides/angular
          ngZone.run(() => {
            // Ignore unrelated deep links and only handle Auth0 callback URLs
            if (redirectUri && url?.startsWith(redirectUri)) {
              // If the URL is an authentication callback URL, it should include state and either code or error
            if (
              url.includes('state=') &&
              (url.includes('error=') || url.includes('code='))
            ) {
              // Hand the full URL to the Auth0 SDK; then close the in-app browser (SafariViewController/Custom Tabs)
              authService
                .handleRedirectCallback(url)
                .pipe(mergeMap(() => Browser.close()))
                .subscribe();
            } else {
              // Not an auth callback (or missing expected params) — still close the browser UI
              Browser.close();
            }
          }
        });
      });

    })
  ],
});
