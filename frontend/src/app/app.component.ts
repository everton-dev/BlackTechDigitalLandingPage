import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './layout/header/header.component';
import { FooterComponent } from './layout/footer/footer.component';
import { ScrollService } from './core/scroll/scroll.service';

/**
 * Root application shell: persistent header + footer wrap the routed content.
 * Initialises the global smooth-scroll service here so it is alive for the
 * entire session regardless of which route is active.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  template: `
    <app-header />
    <main id="main-content">
      <router-outlet />
    </main>
    <app-footer />
  `,
  styles: [
    `
      :host {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
      }
      main {
        flex: 1 1 auto;
      }
    `,
  ],
})
export class AppComponent implements OnInit, OnDestroy {
  private readonly scroll = inject(ScrollService);

  ngOnInit(): void {
    this.scroll.init();
  }

  ngOnDestroy(): void {
    this.scroll.ngOnDestroy();
  }
}
