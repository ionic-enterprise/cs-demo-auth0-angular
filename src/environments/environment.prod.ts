/**
 * @packageDocumentation
 * Production environment configuration for the application.
 *
 * This file is selected by the Angular CLI via file replacements when building with
 * the production configuration. It composes the shared base configuration and
 * explicitly enables production mode.
 *
 * @remarks
 * Centralizing production-specific overrides here preserves a single source of truth
 * while keeping the configuration strongly typed across environments.
 *
 * @see ./environment.base — shared defaults used in all environments
 * @see ./environment.model — `Environment` type ensuring a consistent config shape
 */

/**
 * Type-only import of the `Environment` contract used to validate the exported
 * configuration object at compile time.
 */

/**
 * Import of the shared base configuration that provides defaults common to all
 * environments. These values are spread into the production configuration.
 */

/**
 * Exported production environment configuration.
 *
 * - Inherits all properties from the shared base configuration
 * - Overrides the `production` flag to `true` to enable Angular optimizations
 *
 */
import { Environment } from './environment.model';
import { environment as base } from './environment.base';


export const environment: Environment = {
  ...base,
  production: true
};
