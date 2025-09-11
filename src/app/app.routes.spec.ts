import { routes } from './app.routes';

describe('App Routes', () => {
  it('should define home path and default redirect', () => {
    expect(routes.length).toBeGreaterThan(0);
    const home = routes.find(r => r.path === 'home');
    expect(home).toBeTruthy();
    expect(typeof (home as any).loadComponent).toBe('function');

    const root = routes.find(r => r.path === '');
    expect(root).toBeTruthy();
    expect((root as any).redirectTo).toBe('home');
    expect((root as any).pathMatch).toBe('full');
  });
});
