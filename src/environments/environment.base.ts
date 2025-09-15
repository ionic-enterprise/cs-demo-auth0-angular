// Base Environment configuration with all default values
import { Capacitor } from '@capacitor/core';
import { Environment } from './environment.model';

export const environment: Environment = {
  production: false,
  authConfig: {
      clientId: 'yLasZNUGkZ19DGEjTmAITBfGXzqbvd00',
      domain: 'dev-2uspt-sz.us.auth0.com',
      useRefreshTokens: true,
      useRefreshTokensFallback: false,
      authorizationParams: {
        redirect_uri: Capacitor.isNativePlatform() ? 'io.ionic.starter://callback' : 'http://localhost:8100/home'
      }
    }
};
