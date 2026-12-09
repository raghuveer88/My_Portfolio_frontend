import { AfterViewInit, ChangeDetectorRef, Directive, ElementRef, OnDestroy, OnInit, inject } from '@angular/core';

/**
 * Base for the animated sections. Each section keeps a `state`, and
 * `renderVals()` turns it into the values the template shows (`v`).
 * Timelines start the first time the section scrolls into view.
 */
@Directive()
export abstract class DcSection implements OnInit, AfterViewInit, OnDestroy {
  state: any = {};
  v: any = {};
  protected host: ElementRef<HTMLElement> = inject(ElementRef);
  private cdr = inject(ChangeDetectorRef);
  private io?: IntersectionObserver;
  private started = false;
  private destroyed = false;

  abstract renderVals(): any;
  componentDidMount?(): void;
  componentWillUnmount?(): void;

  setState(patch: any): void {
    if (this.destroyed) return;
    Object.assign(this.state, typeof patch === 'function' ? patch(this.state) : patch);
    this.refresh();
  }

  forceUpdate(): void {
    if (!this.destroyed) this.refresh();
  }

  protected refresh(): void {
    this.v = this.renderVals();
    this.cdr.markForCheck();
  }

  ngOnInit(): void {
    this.refresh();
  }

  ngAfterViewInit(): void {
    if (typeof IntersectionObserver === 'undefined') {
      setTimeout(() => this.start());
      return;
    }
    this.io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        this.io?.disconnect();
        this.start();
      }
    }, { threshold: 0.12 });
    this.io.observe(this.host.nativeElement);
  }

  private start(): void {
    if (this.started || this.destroyed) return;
    this.started = true;
    this.componentDidMount?.();
  }

  ngOnDestroy(): void {
    this.destroyed = true;
    this.io?.disconnect();
    this.componentWillUnmount?.();
  }
}
