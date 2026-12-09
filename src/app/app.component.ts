import { AfterViewInit, Component, NgZone, OnDestroy, inject, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
})
export class AppComponent implements AfterViewInit, OnDestroy {
  private zone = inject(NgZone);
  private mq = window.matchMedia('(max-width: 760px)');
  /** Phone layout: the phone hero and a floating "Ask my AI twin" button. */
  readonly narrow = signal(this.mq.matches);
  /** Hide the floating button while the chat or contact section is on screen. */
  readonly fabHidden = signal(false);
  private io?: IntersectionObserver;
  private onChange = (e: MediaQueryListEvent) => this.narrow.set(e.matches);

  constructor() {
    this.mq.addEventListener('change', this.onChange);
  }

  ngAfterViewInit(): void {
    if (typeof IntersectionObserver === 'undefined') return;
    const seen = new Set<string>();
    this.io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target.id) : seen.delete(e.target.id)));
      this.zone.run(() => this.fabHidden.set(seen.size > 0));
    }, { threshold: 0.05 });
    ['ask', 'contact'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) this.io!.observe(el);
    });
  }

  ngOnDestroy(): void {
    this.mq.removeEventListener('change', this.onChange);
    this.io?.disconnect();
  }
}
