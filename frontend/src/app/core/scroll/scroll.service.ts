import { Injectable, NgZone, OnDestroy, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

@Injectable({ providedIn: 'root' })
export class ScrollService implements OnDestroy {
  private readonly ngZone = inject(NgZone);
  private readonly platformId = inject(PLATFORM_ID);

  private lenis?: Lenis;
  // Keep a stable reference so we can remove the exact same function from the ticker.
  private readonly rafCallback = (time: number): void => {
    this.lenis?.raf(time * 1000);
  };

  /**
   * Initialise smooth scroll and wire Lenis → ScrollTrigger.
   * Must be called once from the root shell (AppComponent.ngOnInit).
   * No-op when running in SSR context.
   */
  init(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    // Run entirely outside Angular's Zone so the RAF loop never
    // triggers change detection on every animation frame.
    this.ngZone.runOutsideAngular(() => {
      this.lenis = new Lenis({
        // Duration in seconds for the inertia decay (higher = heavier feel).
        duration: 1.2,
        // Smooth cubic ease that matches the site's --ease-premium feel.
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        // Prevent Lenis from conflicting with touch momentum on iOS.
        touchMultiplier: 1.5,
      });

      // Keep ScrollTrigger's internal scroll position in sync with Lenis.
      // Without this, GSAP would read native scrollY (always 0 with Lenis).
      this.lenis.on('scroll', ScrollTrigger.update);

      // Feed Lenis into the GSAP ticker instead of using its own RAF loop.
      // This keeps both systems on the same frame and avoids double-RAF overhead.
      gsap.ticker.add(this.rafCallback);

      // Disable GSAP's built-in lag smoothing to prevent jitter when the tab
      // regains focus after being hidden (Lenis handles this itself).
      gsap.ticker.lagSmoothing(0);
    });
  }

  /** Return the raw Lenis instance for programmatic scrollTo calls if needed. */
  getLenis(): Lenis | undefined {
    return this.lenis;
  }

  ngOnDestroy(): void {
    this.lenis?.destroy();
    gsap.ticker.remove(this.rafCallback);
  }
}
