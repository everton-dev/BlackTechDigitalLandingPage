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
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Parallax directive — moves the host element vertically at a fraction of
 * the scroll speed, creating a depth illusion.
 *
 * Usage:
 *   <div appParallax [parallaxSpeed]="0.3">...</div>
 *
 * parallaxSpeed:
 *   0   = no movement (same as normal scroll)
 *   0.3 = moves at 30% of the scroll distance (subtle)
 *   0.6 = moves at 60% (pronounced)
 *   Negative values move in the opposite direction.
 */
@Directive({
  selector: '[appParallax]',
  standalone: true,
})
export class ParallaxDirective implements OnInit, OnDestroy {
  /** Fraction of the scroll distance to translate the element. Default 0.3. */
  @Input() parallaxSpeed: number = 0.3;

  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly platformId = inject(PLATFORM_ID);

  private trigger?: ScrollTrigger;

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const el = this.el.nativeElement;
    const section = el.closest('section') ?? el.parentElement ?? document.body;
    const travel = section.offsetHeight * this.parallaxSpeed;

    // scrub: true means the animation is directly driven by the scroll position —
    // no play/pause, just a 1:1 mapping. This is more performant than a scroll listener.
    this.trigger = ScrollTrigger.create({
      trigger: section,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        // Translate only on the Y axis using transform — compositor-thread only.
        gsap.set(el, {
          y: self.progress * travel * -1,
          willChange: 'transform',
        });
      },
    });
  }

  ngOnDestroy(): void {
    this.trigger?.kill();
  }
}
