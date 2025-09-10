import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';
import { provideAuth0 } from '@auth0/auth0-angular';
import { Capacitor } from '@capacitor/core';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideAuth0({
      clientId: 'yLasZNUGkZ19DGEjTmAITBfGXzqbvd00',
      domain: 'dev-2uspt-sz.us.auth0.com',
      useRefreshTokens: true,
      useRefreshTokensFallback: false,
      authorizationParams: {
        redirect_uri: Capacitor.isNativePlatform() ? 'io.ionic.starter://callback' : 'http://localhost:8100/home'
      }
    }),
    provideRouter(routes, withPreloading(PreloadAllModules)),
  ],
});
