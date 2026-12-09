import { Component, NgZone, OnDestroy, OnInit, inject, signal } from '@angular/core';
import { ThemeService } from '../core/theme.service';

interface NavLink { id: string; label: string; }

@Component({
  selector: 'app-nav',
  standalone: true,
  templateUrl: './nav.component.html',
})
export class NavComponent implements OnInit, OnDestroy {
  readonly theme = inject(ThemeService);
  private zone = inject(NgZone);

  readonly links: NavLink[] = [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'results', label: 'Results' },
    { id: 'contact', label: 'Contact' },
  ];
  readonly active = signal('home');
  readonly open = signal(false);
  private ticking = false;
  private lockUntil = 0;

  private onScroll = () => {
    if (this.ticking) return;
    this.ticking = true;
    requestAnimationFrame(() => {
      this.ticking = false;
      if (Date.now() < this.lockUntil) return;
      const line = window.scrollY + 90;
      let current = 'home';
      for (const id of ['home', 'about', 'experience', 'projects', 'skills', 'results', 'ask', 'contact']) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= line) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = 'contact';
      if (current !== this.active()) this.zone.run(() => this.active.set(current));
    });
  };

  ngOnInit(): void {
    this.zone.runOutsideAngular(() => {
      window.addEventListener('scroll', this.onScroll, { passive: true });
      window.addEventListener('resize', this.onScroll, { passive: true });
    });
    this.onScroll();
  }

  ngOnDestroy(): void {
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onScroll);
  }

  go(id: string): void {
    this.active.set(id);
    this.lockUntil = Date.now() + 900;
    this.open.set(false);
  }
}
