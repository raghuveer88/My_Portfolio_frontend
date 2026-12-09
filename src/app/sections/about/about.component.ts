// @ts-nocheck -- logic ported from the design canvas; values are plain JS objects.
import { Component, ViewEncapsulation } from '@angular/core';
import { DcSection } from '../../core/dc-section';
import { FitDirective } from '../../core/fit.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [FitDirective],
  templateUrl: './about.component.html',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
})
export class AboutComponent extends DcSection {

  constructor() {
    super();
    this.state = { head: 0, cyc: 0 };
  }
  componentDidMount() {
    this.t0 = Date.now();
    this.iv = setInterval(() => this.setState({ head: (this.state.head + 1) % 3, cyc: this.state.cyc + 1 }), 3200);
    this.iv2 = setInterval(() => this.forceUpdate(), 1500);
  }
  componentWillUnmount() {
    clearInterval(this.iv);
    clearInterval(this.iv2);
  }
  renderVals() {
    const words = ['I', 'build', 'software', 'and', 'ML', 'systems'];
    const widths = words.map((w) => Math.round(w.length * 9 + 26));
    const cx = [];
    let acc = 0;
    widths.forEach((w) => { cx.push(acc + w / 2); acc += w + 8; });
    const total = acc - 8;
    const CY = 'var(--cy)', VI = 'var(--vi)', PK = 'var(--pk)';
    const heads = [
      { name: 'what I build', col: CY, note: 'Head 1 links the verb to what it makes: software, and ML systems.', a: [[1, 2, 0.95], [1, 5, 0.75], [4, 5, 0.85]] },
      { name: 'both sides', col: VI, note: 'Head 2 refuses to pick a side. Software and ML attend to each other, which is exactly the point.', a: [[2, 4, 0.95], [3, 2, 0.45], [3, 4, 0.45]] },
      { name: 'the overlap', col: PK, note: 'Head 3 finds the overlap: both end up as systems that real people use.', a: [[2, 5, 0.9], [4, 5, 0.9], [0, 1, 0.55]] }
    ];
    const h = heads[this.state.head];
    const anim = this.state.cyc % 2 ? 'drA' : 'drB';
    const weight = words.map(() => 0);
    const arcs = h.a.map((p, i) => {
      const x1 = cx[p[0]], x2 = cx[p[1]];
      const ht = Math.min(86, 24 + Math.abs(x2 - x1) * 0.34);
      weight[p[0]] = Math.max(weight[p[0]], p[2]);
      weight[p[1]] = Math.max(weight[p[1]], p[2]);
      return {
        d: 'M' + x1.toFixed(0) + ' 92 C ' + x1.toFixed(0) + ' ' + (92 - ht).toFixed(0) + ', ' + x2.toFixed(0) + ' ' + (92 - ht).toFixed(0) + ', ' + x2.toFixed(0) + ' 92',
        style: 'stroke: ' + h.col + '; stroke-width: ' + (1.5 + p[2] * 3.5).toFixed(1) + '; opacity: ' + (0.35 + p[2] * 0.65).toFixed(2) + '; filter: drop-shadow(0 0 4px ' + h.col + '); animation: ' + anim + ' .9s ease-out both; animation-delay: ' + (i * 0.15).toFixed(2) + 's'
      };
    });
    const tokens = words.map((w, i) => {
      const k = weight[i];
      const st = k > 0.8 ? 'background: ' + h.col + '; color: var(--bg); border: 1px solid ' + h.col + '; box-shadow: 0 0 18px -2px ' + h.col
        : k > 0 ? 'background: rgba(var(--vi-rgb), .14); color: var(--tx); border: 1px solid ' + h.col
        : 'background: var(--raise); color: var(--tx2); border: 1px solid var(--line)';
      return { w: w, style: 'width: ' + widths[i] + 'px; ' + st };
    });
    const views = this.t0 ? 1204 + Math.floor((Date.now() - this.t0) / 1500) : 1204;
    return {
      views: views.toLocaleString('en-US'),
      head: this.state.head + 1, headName: h.name, headNote: h.note,
      arcs: arcs, tokens: tokens, tw: total + 'px', twn: total,
      markers: [{"x": "63px", "y": "145px", "d": "0.88s", "lab": "B.Tech starts", "ly": "top: -30px"}, {"x": "251px", "y": "67px", "d": "3.83s", "lab": "Clarivate", "ly": "top: 14px"}, {"x": "279px", "y": "60px", "d": "4.23s", "lab": "ADP", "ly": "top: -30px"}, {"x": "391px", "y": "53px", "d": "5.73s", "lab": "Stony Brook", "ly": "top: 14px"}, {"x": "434px", "y": "45px", "d": "6.33s", "lab": "Kloudspot", "ly": "top: -30px"}, {"x": "489px", "y": "45px", "d": "7.06s", "lab": "MS done", "ly": "top: 14px"}],
      rows: [
        { k: 'MODEL', v: 'raghuveer-v2026 · software + ML engineer.' },
        { k: 'ROLES', v: 'Software engineering (backend, full-stack) and ML engineering (LLMs, retrieval, applied ML). Same person, both hats.' },
        { k: 'TRAINING DATA', v: 'B.Tech CSE, Mahindra University (2018–22) · MS CS, Stony Brook University (2024–26) · industry experience at Clarivate, ADP and Kloudspot.' },
        { k: 'FINE-TUNED ON', v: 'National-level cricket (U-16, Andhra Pradesh), 1M+ jokes and a healthy number of stack traces.' },
        { k: 'EVALUATION', v: 'GPA 3.80 / 4.0 (MS) · 8.6 / 10 (B.Tech). Full results in §06.' },
        { k: 'KNOWN LIMITATIONS', v: 'Will bring up cricket if prompted. Occasionally if not.' },
        { k: 'LICENSE', v: 'Open to software engineering and ML roles.' }
      ]
    };
  }
}
