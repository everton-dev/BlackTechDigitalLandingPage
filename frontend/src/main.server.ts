import { bootstrapApplication, BootstrapContext } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { config } from './app/app.config.server';

/**
 * Server bootstrap. Angular 20 requires the BootstrapContext to be forwarded to
 * bootstrapApplication so the server platform is wired correctly (fixes NG0401:
 * "Missing Platform" during SSR render / route extraction).
 */
const bootstrap = (context: BootstrapContext) =>
  bootstrapApplication(AppComponent, config, context);

export default bootstrap;
