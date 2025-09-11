import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, BehaviorSubject } from 'rxjs';
import { HomePage } from './home.page';
import { AuthService } from '@auth0/auth0-angular';
import { Browser } from '@capacitor/browser';
import { Capacitor } from '@capacitor/core';

describe('HomePage', () => {
  let component: HomePage;
  let fixture: ComponentFixture<HomePage>;

  const isAuthenticated$ = new BehaviorSubject<boolean>(false);
  const user$ = new BehaviorSubject<any>(null);

  const authMock: jasmine.SpyObj<AuthService> = jasmine.createSpyObj<AuthService>('AuthService', [
    'loginWithRedirect',
    'logout'
  ], {
    isAuthenticated$: isAuthenticated$.asObservable(),
    user$: user$.asObservable()
  } as any);

  beforeEach(async () => {
    authMock.loginWithRedirect.and.returnValue(of(void 0));
    authMock.logout.and.returnValue(of(void 0));

    await TestBed.configureTestingModule({
      imports: [HomePage],
      providers: [{ provide: AuthService, useValue: authMock }]
    }).compileComponents();

    fixture = TestBed.createComponent(HomePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('login() should call Auth0 with a custom openUrl callback', () => {
    component.login();
    expect(authMock.loginWithRedirect).toHaveBeenCalled();
    const args = authMock.loginWithRedirect.calls.mostRecent().args[0] as any;
    expect(typeof args.openUrl).toBe('function');
  });

  it('logout() should call Auth0 with returnTo based on platform and a custom openUrl', () => {
    // Force web environment
    const nativeSpy = spyOn(Capacitor, 'isNativePlatform').and.returnValue(false);

    component.logout();
    expect(authMock.logout).toHaveBeenCalled();
    const args = authMock.logout.calls.mostRecent().args[0] as any;
    expect(args.logoutParams.returnTo).toBe('http://localhost:8100/home');
    expect(typeof args.openUrl).toBe('function');
    expect(nativeSpy).toHaveBeenCalled();
  });

  it('template should show Login button when not authenticated and Logout when authenticated', () => {
    // Not authenticated
    isAuthenticated$.next(false);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('ion-button[color="success"]')).toBeTruthy();
    expect(compiled.querySelector('ion-button[color="danger"]')).toBeFalsy();

    // Authenticated
    isAuthenticated$.next(true);
    fixture.detectChanges();
    expect(compiled.querySelector('app-user-profile')).toBeTruthy();
    expect(compiled.querySelector('ion-button[color="danger"]')).toBeTruthy();
    expect(compiled.querySelector('ion-button[color="success"]')).toBeFalsy();
  });
});
