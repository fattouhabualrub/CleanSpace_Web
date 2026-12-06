import { DOCUMENT, Directive, ElementRef, OnDestroy, afterNextRender, inject, output } from '@angular/core';
import { prefersReducedMotion } from './motion';

/**
 * Adds `live` to its element while a quarter of it is on screen, and removes it
 * when it leaves. The redesign's loops (drifting photos, the storage bar, the
 * speaker rings, the language lanes) only animate under `.live`, so nothing
 * moves off-screen — that is what keeps scrolling light on phones.
 *
 * `csLiveChange` reports the same state to components that run timers.
 * Reduced motion: the class is never added, so every section stays at rest.
 */
@Directive({ selector: '[csLive]' })
export class LiveDirective implements OnDestroy {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly doc = inject(DOCUMENT);
  readonly csLiveChange = output<boolean>();
  private obs?: IntersectionObserver;

  constructor() {
    afterNextRender(() => {
      if (typeof IntersectionObserver === 'undefined') return;
      const reduce = prefersReducedMotion(this.doc);
      const node = this.el.nativeElement;
      this.obs = new IntersectionObserver(
        ([entry]) => {
          const on = entry.isIntersecting && !reduce;
          node.classList.toggle('live', on);
          this.csLiveChange.emit(entry.isIntersecting && !reduce);
        },
        { threshold: 0.25 },
      );
      this.obs.observe(node);
    });
  }

  ngOnDestroy(): void {
    this.obs?.disconnect();
  }
}
