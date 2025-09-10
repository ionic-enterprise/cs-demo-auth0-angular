import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AuthService } from '@auth0/auth0-angular';
import { IonButton, IonHeader, IonToolbar, IonTitle, IonContent } from '@ionic/angular/standalone';
import { UserProfileComponent } from '../user-profile/user-profile.component';
import { Browser } from '@capacitor/browser';
import { Capacitor } from '@capacitor/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonButton, IonHeader, IonToolbar, IonTitle, IonContent, AsyncPipe, UserProfileComponent],
})
export class HomePage {
  private readonly authService = inject(AuthService);
  isAuthenticated$ = this.authService.isAuthenticated$;
  user$ = this.authService.user$;
  constructor() {}

   login() {
    this.authService
      .loginWithRedirect({
        async openUrl(url: string) {
          return Browser.open({ url, windowName: '_self' });
        }
      })
      .subscribe();
  }
  logout() {
    this.authService
      .logout({
        logoutParams: {
          returnTo: Capacitor.isNativePlatform() ? 'io.ionic.starter://callback' : 'http://localhost:8100/home',
        },
        async openUrl(url: string) {
          return Browser.open({ url, windowName: '_self' });
        }
      })
      .subscribe();
  }
}
