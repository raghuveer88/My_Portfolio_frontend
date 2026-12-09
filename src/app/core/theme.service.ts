import { Injectable, signal } from '@angular/core';

export type Theme = 'dark' | 'light';

/**
 * Dark/light theme. Light is the default; index.html applies the visitor's
 * saved choice (if any) before Angular boots, so there is no flash.
 */
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly key = 'rd-theme';
  readonly theme = signal<Theme>(this.initial());

  constructor() {
    this.apply(this.theme());
  }

  toggle(): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    this.apply(next);
    try { localStorage.setItem(this.key, next); } catch { /* private mode */ }
  }

  private initial(): Theme {
    const t = document.documentElement.getAttribute('data-theme');
    return t === 'dark' ? 'dark' : 'light';
  }

  private apply(t: Theme): void {
    document.documentElement.setAttribute('data-theme', t);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'dark' ? '#060A18' : '#F5F7FC');
  }
}
