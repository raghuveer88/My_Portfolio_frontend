import { AfterViewInit, Directive, ElementRef, Input, OnDestroy } from '@angular/core';

/**
 * Scales a fixed-size visual (a plot, a graph) down to fit its container on
 * narrow screens. `appFit` is the visual's natural width in px.
 */
@Directive({ selector: '[appFit]', standalone: true })
export class FitDirective implements AfterViewInit, OnDestroy {
  @Input('appFit') natural: string | number = 0;
  private ro?: ResizeObserver;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    const parent = this.el.nativeElement.parentElement;
    if (!parent || typeof ResizeObserver === 'undefined') return;
    this.ro = new ResizeObserver(() => this.fit(parent));
    this.ro.observe(parent);
    this.fit(parent);
  }

  private fit(parent: HTMLElement): void {
    const w = Number(this.natural) || 0;
    if (!w) return;
    const cs = getComputedStyle(parent);
    const avail = parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const z = Math.min(1, Math.max(0.25, avail / w));
    this.el.nativeElement.style.maxWidth = 'none';
    (this.el.nativeElement.style as any).zoom = z < 0.999 ? String(z) : '';
  }

  ngOnDestroy(): void {
    this.ro?.disconnect();
  }
}
