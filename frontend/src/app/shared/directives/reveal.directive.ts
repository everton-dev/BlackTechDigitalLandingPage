import {
  Directive,
  ElementRef,
  Input,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  inject,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import gsap from 'gsap';

export type RevealDirection = 'up' | 'left' | 'right';

/**
 * Scroll-reveal directive — add `appReveal` to any element to animate it
 * into view when it enters the viewport.
 *
 * Usage:
 *   <div appReveal>...</div>
 *   <div appReveal revealDirection="left" [revealDelay]="0.2">...</div>
 */
@Directive({
  selector: '[appReveal]',
  standalone: true,
})
export class RevealDirective implements OnInit, OnDestroy {
  /** Delay before the entrance animation starts (seconds). Useful for stagger groups. */
  @Input() revealDelay: number = 0;

  /** Axis from which the element slides in. Defaults to 'up'. */
  @Input() revealDirection: RevealDirection = 'up';

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);

  private observer?: IntersectionObserver;

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const el = this.el.nativeElement;

    // Set the initial invisible state via GSAP (avoids FOUC from CSS classes).
    gsap.set(el, this.buildFrom());

    // Observe with a bottom-inset margin so the animation fires slightly before
    // the element reaches the very bottom of the viewport — feels more natural.
    this.observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry.isIntersecting) return;

        gsap.to(el, {
          ...this.buildTo(),
          duration: 0.7,
          delay: this.revealDelay,
          ease: 'power3.out',
          // Animate only transform + opacity — compositor-thread properties only.
          overwrite: 'auto',
        });

        // Each element animates in once; disconnect to free memory.
        this.observer?.disconnect();
        this.observer = undefined;
      },
      {
        threshold: 0.12,
        // Fire 60 px before the element hits the viewport bottom.
        rootMargin: '0px 0px -60px 0px',
      },
    );

    this.observer.observe(el);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  private buildFrom(): gsap.TweenVars {
    const offset = 40;
    const from: gsap.TweenVars = { opacity: 0, willChange: 'transform, opacity' };
    if (this.revealDirection === 'up')    from['y'] = offset;
    if (this.revealDirection === 'left')  from['x'] = offset;
    if (this.revealDirection === 'right') from['x'] = -offset;
    return from;
  }

  private buildTo(): gsap.TweenVars {
    const to: gsap.TweenVars = { opacity: 1 };
    if (this.revealDirection === 'up')    to['y'] = 0;
    if (this.revealDirection === 'left')  to['x'] = 0;
    if (this.revealDirection === 'right') to['x'] = 0;
    return to;
  }
}
