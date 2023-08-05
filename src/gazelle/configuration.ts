import { ComponentConfiguration } from '../bezel/configuration';

/**
 * Configuration for the buildifier module.
 */
export interface GazelleConfiguration extends ComponentConfiguration {
  githubOwner: string;
  githubRepo: string;
  githubRelease: string;
  executable: string | undefined;
  options: string[] | undefined;
}
