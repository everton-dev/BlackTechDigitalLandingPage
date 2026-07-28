import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  computed,
  inject,
  viewChildren,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { TranslationService } from '../../core/i18n/translation.service';
import { SeoService } from '../../core/seo/seo.service';
import { TranslatePipe } from '../../shared/pipes/translate.pipe';
import { ProductCopy } from '../../core/i18n/translations/translation-keys.model';
import { LeadFormComponent } from './sections/lead-form/lead-form.component';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { ParallaxDirective } from '../../shared/directives/parallax.directive';

gsap.registerPlugin(ScrollTrigger);

interface ProductView extends ProductCopy {
  readonly id: 'realEstate' | 'music' | 'martialArts';
  readonly icon: string;
}

/**
 * Landing page container. Composes all marketing sections into a single,
 * mobile-first scannable page. Reads copy reactively from the dictionary so it
 * re-renders on language change, and applies SEO tags on init.
 */
@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [RouterLink, MatIconModule, TranslatePipe, LeadFormComponent, RevealDirective, ParallaxDirective],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.scss',
})
export class LandingComponent implements OnInit, AfterViewInit, OnDestroy {
  protected readonly i18n = inject(TranslationService);
  private readonly seo = inject(SeoService);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly hostRef = inject<ElementRef<HTMLElement>>(ElementRef);

  /** GSAP context scoped to this component — kills all triggers on destroy. */
  private ctx?: gsap.Context;

  protected readonly products = computed<ProductView[]>(() => {
    const p = this.i18n.dictionary().products;
    return [
      { id: 'realEstate', icon: 'apartment', ...p.realEstate },
      { id: 'music', icon: 'music_note', ...p.music },
      { id: 'martialArts', icon: 'sports_martial_arts', ...p.martialArts },
    ];
  });

  protected readonly steps = computed(
    () => this.i18n.dictionary().howItWorks.steps,
  );

  protected readonly pricingFeatures = computed(() => {
    const f = this.i18n.dictionary().pricing.features;
    return [f.whiteLabel, f.updates, f.support, f.hosting];
  });

  ngOnInit(): void {
    this.seo.update({ path: '' });
  }

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const host = this.hostRef.nativeElement;

    // gsap.context() scopes all animations + ScrollTriggers to this component.
    // Calling ctx.revert() in ngOnDestroy cleanly removes every trigger registered here.
    this.ctx = gsap.context(() => {
      this.setupAuroraParallax(host);
      this.setupHeroEntrance(host);
    }, host);
  }

  ngOnDestroy(): void {
    // Revert kills all tweens and ScrollTriggers created inside this context.
    this.ctx?.revert();
  }

  /**
   * Parallax effect on the hero aurora orbs.
   * Each orb drifts at a different speed relative to the scroll position,
   * giving the impression of depth layers behind the hero content.
   *
   * scrub: true → animation is directly driven by scroll progress (not time-based).
   * Using gsap.set inside onUpdate instead of a tween avoids conflict with the
   * existing CSS aurora-drift keyframe animations.
   */
  private setupAuroraParallax(host: HTMLElement): void {
    const aurora = host.querySelector('.hero-aurora');
    if (!aurora) return;

    const orbs = aurora.querySelectorAll<HTMLElement>('.aurora-orb');
    // Speeds intentionally differ so orbs appear at different Z depths.
    const speeds = [0.25, 0.45, 0.6];

    orbs.forEach((orb, i) => {
      const section = host.querySelector<HTMLElement>('.hero');
      if (!section) return;

      const travel = section.offsetHeight * speeds[i];

      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          // Offset the orb's translateY while preserving the CSS drift animation.
          // We use a CSS custom property so the CSS keyframe still controls X/scale.
          gsap.set(orb, { y: self.progress * travel * -1 });
        },
      });
    });
  }

  /**
   * Hero content entrance: hero badge, title, subtitle, and stats
   * cascade in on first load using a staggered timeline.
   * Runs once immediately (no scroll trigger needed for above-the-fold content).
   */
  private setupHeroEntrance(host: HTMLElement): void {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    const badge    = host.querySelector('.hero-badge-wrap');
    const title    = host.querySelector('.hero-title');
    const subtitle = host.querySelector('.hero-subtitle');
    const actions  = host.querySelector('.hero-actions');
    const trust    = host.querySelector('.hero-trust');
    const stats    = host.querySelector('.hero-stats');

    // Set invisible state first to prevent flash of visible content.
    gsap.set([badge, title, subtitle, actions, trust, stats], {
      opacity: 0,
      y: 30,
      willChange: 'transform, opacity',
    });

    tl.to(badge,    { opacity: 1, y: 0, duration: 0.6 }, 0.1)
      .to(title,    { opacity: 1, y: 0, duration: 0.7 }, 0.25)
      .to(subtitle, { opacity: 1, y: 0, duration: 0.6 }, 0.4)
      .to(actions,  { opacity: 1, y: 0, duration: 0.5 }, 0.55)
      .to(trust,    { opacity: 1, y: 0, duration: 0.5 }, 0.65)
      .to(stats,    { opacity: 1, y: 0, duration: 0.5 }, 0.75);
  }
}
