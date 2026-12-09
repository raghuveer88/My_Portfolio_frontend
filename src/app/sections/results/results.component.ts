// @ts-nocheck -- logic ported from the design canvas; values are plain JS objects.
import { Component, ViewEncapsulation } from '@angular/core';
import { DcSection } from '../../core/dc-section';

@Component({
  selector: 'app-results',
  standalone: true,
  templateUrl: './results.component.html',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
})
export class ResultsComponent extends DcSection {

  componentDidMount() {
    this.t0 = Date.now();
    this.iv = setInterval(() => this.forceUpdate(), 45);
  }
  componentWillUnmount() {
    clearInterval(this.iv);
  }
  renderVals() {
    const el = this.t0 ? (Date.now() - this.t0) % 11000 : 99999;
    const VI = 'var(--vi)', PK = 'var(--pk)', AM = 'var(--am)', CY = 'var(--cy)';
    const defs = [
      { name: 'MS, Computer Science', sub: 'Stony Brook University · 2024–26', metric: 'GPA', v: 3.8, max: 4, fmt: (x) => x.toFixed(2) + ' / 4', c: VI, badge: 'personal best' },
      { name: 'B.Tech, Computer Science & Eng.', sub: 'Mahindra University · 2018–22', metric: 'GPA', v: 8.6, max: 10, fmt: (x) => x.toFixed(1) + ' / 10', c: VI },
      { name: 'Humor classification, 15 classes', sub: 'Jokes Meet AI · fine-tuned DistilBERT', metric: 'accuracy', v: 83.1, max: 100, fmt: (x) => x.toFixed(1) + '%', c: PK },
      { name: 'University cricket, as captain', sub: 'Captain & club head', metric: 'win rate', v: 75, max: 100, fmt: (x) => Math.round(x) + '%', c: AM },
      { name: 'U-16 National Championships', sub: 'Represented Andhra Pradesh', metric: 'selected', v: 1, max: 1, fmt: (x) => (x >= 1 ? 'yes' : '…'), c: AM, badge: 'national' },
      { name: '24-hour hackathon', sub: 'Hybrid movie recommender', metric: 'rank', v: 1, max: 1, fmt: (x) => (x >= 1 ? '3rd' : '…'), c: CY }
    ];
    const rows = defs.map((d, i) => {
      const p = Math.max(0, Math.min(1, (el - 300 - i * 350) / 1300));
      const e = 1 - Math.pow(1 - p, 3);
      const val = d.v * e;
      const frac = d.metric === 'rank' ? 0.67 * e : (val / d.max);
      return {
        name: d.name, sub: d.sub, metric: d.metric,
        score: p <= 0 ? '—' : d.fmt(val),
        scoreStyle: 'color: ' + (p >= 1 ? d.c : 'var(--tx)'),
        badge: !!d.badge, badgeText: d.badge || '',
        badgeStyle: 'color: ' + d.c + '; border: 1px solid ' + d.c,
        bar: 'background: ' + d.c + '; box-shadow: 0 0 10px ' + d.c + '; width: ' + (frac * 100).toFixed(1) + '%'
      };
    });
    return { rows: rows };
  }
}
