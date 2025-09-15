// Central interface for environment configuration used across the app.
// Keep properties optional when they may not exist in every build target.

import { AuthConfig } from "@auth0/auth0-angular";


export interface Environment {
  production: boolean;
  authConfig?: AuthConfig;
  // Add any additional cross-environment flags or settings here
  [key: string]: any;
}
