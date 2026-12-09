// @ts-nocheck -- logic ported from the design canvas; values are plain JS objects.
import { Component, ViewEncapsulation } from '@angular/core';
import { DcSection } from '../../core/dc-section';
import { FitDirective } from '../../core/fit.directive';

@Component({
  selector: 'app-hero-mobile',
  standalone: true,
  imports: [FitDirective],
  templateUrl: './hero-mobile.component.html',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
})
export class HeroMobileComponent extends DcSection {
  constructor() {
    super();
    this.state = { mode: 0, seed: 1, auto: true, gen: 0 };
    const W = 330, H = 236, SUB = [[58, 84, "L"], [40, 132, "L"], [78, 178, "L"], [272, 84, "R"], [290, 132, "R"], [252, 178, "R"]], NAME = [[8.4, 31.2], [8.4, 21.2], [8.5, 26.1], [8.5, 36.1], [9.2, 28.8], [9.3, 33.8], [9.3, 23.7], [9.4, 18.7], [10.3, 26.1], [10.4, 36.0], [10.5, 31.3], [10.5, 21.2], [11.4, 28.8], [11.5, 23.8], [11.5, 18.6], [11.5, 33.6], [12.4, 21.1], [13.7, 18.5], [13.7, 28.5], [14.5, 31.2], [14.8, 21.3], [15.6, 18.6], [15.6, 28.6], [15.8, 33.7], [16.6, 31.1], [16.7, 36.3], [16.7, 21.3], [17.7, 33.7], [17.7, 28.6], [17.9, 23.5], [18.8, 36.0], [18.9, 26.1], [18.9, 21.3], [19.9, 28.5], [19.9, 23.7], [21.0, 26.0], [21.9, 58.5], [22.9, 61.0], [23.1, 56.1], [24.0, 58.8], [24.1, 63.6], [25.0, 66.0], [25.1, 31.0], [25.1, 36.0], [25.1, 56.1], [25.2, 61.2], [26.0, 68.6], [26.0, 28.6], [26.0, 33.6], [26.2, 63.8], [27.2, 26.3], [27.2, 31.1], [27.2, 36.2], [27.4, 66.3], [27.4, 71.0], [28.1, 28.6], [28.2, 23.5], [28.3, 68.5], [28.3, 33.6], [28.3, 73.7], [29.2, 71.1], [29.3, 21.2], [29.3, 26.1], [29.4, 31.3], [30.2, 68.5], [30.3, 73.5], [30.3, 23.6], [30.4, 18.8], [30.5, 33.5], [31.3, 71.1], [31.3, 61.3], [31.4, 66.3], [31.4, 31.2], [31.6, 21.1], [32.3, 33.5], [32.3, 18.7], [32.3, 63.6], [32.4, 58.7], [32.5, 23.8], [32.5, 68.5], [33.4, 26.1], [33.4, 56.0], [33.4, 21.0], [33.4, 61.0], [33.6, 66.1], [33.6, 31.3], [34.5, 23.6], [34.6, 33.7], [34.6, 63.5], [34.6, 28.8], [34.7, 58.6], [35.7, 36.0], [35.7, 56.1], [35.8, 31.3], [35.8, 26.2], [36.5, 33.5], [36.5, 28.5], [37.6, 36.2], [39.7, 71.0], [39.7, 61.1], [39.9, 66.0], [40.0, 56.0], [40.8, 73.6], [40.8, 63.6], [40.8, 68.6], [40.9, 58.7], [41.8, 71.1], [41.9, 66.0], [41.9, 56.0], [41.9, 31.0], [41.9, 26.0], [42.0, 61.3], [42.8, 58.5], [42.9, 23.7], [43.0, 73.8], [43.0, 68.6], [43.0, 33.7], [43.0, 28.8], [43.1, 63.5], [43.9, 21.0], [44.0, 71.2], [44.0, 26.3], [44.1, 36.1], [44.2, 31.0], [44.2, 56.3], [44.9, 73.7], [45.0, 28.5], [45.1, 63.8], [45.1, 23.7], [45.1, 33.5], [46.0, 21.2], [46.1, 71.0], [46.2, 36.3], [46.3, 56.2], [47.1, 33.5], [47.2, 63.5], [47.2, 18.5], [47.2, 73.6], [48.1, 56.1], [48.1, 21.3], [48.1, 36.1], [48.4, 71.3], [49.0, 38.8], [49.1, 18.7], [49.1, 73.7], [49.1, 28.8], [50.3, 36.2], [50.4, 21.3], [51.4, 18.8], [51.4, 28.5], [52.3, 61.2], [52.3, 56.0], [52.5, 66.2], [52.5, 71.0], [52.5, 21.2], [52.5, 36.2], [53.3, 28.6], [53.3, 23.6], [53.3, 73.5], [53.4, 68.5], [53.5, 33.7], [53.5, 58.6], [53.5, 63.6], [54.4, 61.2], [54.5, 71.1], [54.5, 31.2], [54.5, 56.1], [54.6, 36.1], [54.6, 66.2], [54.7, 21.3], [55.4, 28.8], [55.4, 73.5], [55.5, 58.8], [55.5, 33.5], [55.6, 68.8], [55.6, 23.7], [55.6, 63.7], [56.5, 56.2], [56.6, 71.0], [56.6, 31.1], [57.5, 73.6], [57.5, 28.8], [57.6, 63.8], [58.7, 71.3], [58.8, 56.3], [59.5, 73.5], [59.7, 63.6], [60.8, 26.2], [60.8, 56.0], [60.8, 21.3], [60.9, 71.3], [60.9, 36.3], [60.9, 31.1], [61.6, 23.6], [61.7, 28.7], [61.8, 73.8], [61.8, 18.6], [61.8, 63.7], [61.9, 33.5], [62.8, 21.0], [62.8, 36.0], [62.9, 31.3], [63.0, 26.2], [63.7, 33.7], [63.8, 23.7], [63.8, 18.7], [64.0, 28.7], [65.8, 28.5], [66.0, 58.7], [66.0, 68.8], [66.0, 63.7], [66.1, 73.6], [67.0, 61.1], [67.1, 66.1], [67.2, 71.3], [67.2, 56.0], [68.0, 58.7], [68.1, 68.7], [68.1, 28.6], [68.2, 63.5], [68.2, 73.5], [69.0, 61.2], [69.2, 56.0], [69.3, 66.1], [69.3, 71.3], [70.1, 28.6], [70.2, 63.5], [71.1, 21.0], [71.2, 31.1], [71.2, 36.1], [71.3, 66.3], [71.3, 26.0], [71.4, 56.2], [72.1, 23.6], [72.1, 33.5], [72.3, 28.8], [72.4, 63.8], [72.4, 68.7], [72.4, 18.6], [73.2, 26.3], [73.3, 21.1], [73.4, 56.1], [73.4, 66.2], [73.4, 31.2], [73.5, 71.1], [73.5, 36.1], [74.2, 68.8], [74.2, 23.6], [74.2, 73.5], [74.3, 28.7], [74.3, 58.6], [74.3, 18.7], [74.3, 33.7], [74.5, 63.5], [75.4, 61.3], [75.5, 56.3], [75.5, 71.2], [76.3, 73.7], [76.5, 63.6], [76.5, 58.7], [77.5, 61.2], [78.5, 28.7], [78.7, 33.7], [78.7, 18.5], [78.7, 23.7], [79.6, 31.1], [79.6, 26.3], [79.7, 36.2], [79.7, 21.2], [80.5, 18.5], [80.5, 33.7], [80.6, 23.8], [80.7, 28.5], [81.6, 31.0], [81.6, 21.1], [81.9, 26.3], [81.9, 36.0], [82.9, 33.5], [84.0, 36.1], [84.8, 38.7], [85.8, 36.2], [87.0, 33.6], [88.0, 31.0], [88.0, 26.3], [88.1, 21.1], [88.2, 36.2], [88.9, 23.6], [89.0, 33.5], [89.0, 28.7], [89.1, 18.7], [90.0, 21.2], [90.2, 26.3], [90.3, 31.1], [91.0, 28.8], [91.0, 18.5], [91.2, 33.7], [91.2, 23.5]];
    this.W = W; this.H = H;
    let s = 31;
    const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(2 * Math.PI * rnd());
    const inL = (x, y) => (x - 110) * (x - 110) + (y - 126) * (y - 126) < 84 * 84;
    const inR = (x, y) => (x - 220) * (x - 220) + (y - 126) * (y - 126) < 84 * 84;
    const shade = { L: ['var(--cy)', 'var(--cy2)', 'var(--cy)'], R: ['var(--vi)', 'var(--vi2)', 'var(--vi)'], P: ['var(--pk)', 'var(--pk2)', 'var(--pk)'] };
    const order = NAME.map((p, i) => i).sort((a, b) => NAME[a][0] - NAME[b][0]);
    const pts = NAME.map((p) => ({ nx: p[0] / 100 * W, ny: p[1] / 100 * H + 8 }));
    order.forEach((idx, r) => {
      const p = pts[idx];
      const k = r < 126 ? Math.floor(r / 42) : r >= 171 ? 3 + Math.floor((r - 171) / 42) : 6;
      let x, y, t = 0;
      if (k === 6) { do { x = 165 + gauss() * 9; y = 128 + gauss() * 17; t++; } while (!(inL(x, y) && inR(x, y)) && t < 80); }
      else {
        const c = SUB[k], left = c[2] === 'L';
        do { x = c[0] + gauss() * 11; y = c[1] + gauss() * 10; t++; } while (!((left ? inL(x, y) && !inR(x, y) : inR(x, y) && !inL(x, y)) && y > 24 && y < 216) && t < 80);
      }
      p.k = k; p.cx = x; p.cy = y;
      p.c = k === 6 ? shade.P[r % 3] : shade[SUB[k][2]][r % 3];
      const f = Math.min(1, Math.max(0, (p.nx / W - 0.08) / 0.84));
      p.nc = 'color-mix(in srgb, var(--vi) ' + Math.round(f * 100) + '%, var(--cy))';
      p.tw = 'animation: tw ' + (2.4 + (r % 6) * 0.5).toFixed(1) + 's ease-in-out ' + (-(r % 9) * 0.4).toFixed(1) + 's infinite';
    });
    this.pts = pts;
    const seg = { L: [], R: [], P: [] }, seen = {};
    pts.forEach((p, i) => {
      const near = [];
      pts.forEach((q, j) => { if (j !== i && q.k === p.k) near.push([(p.cx - q.cx) * (p.cx - q.cx) + (p.cy - q.cy) * (p.cy - q.cy), j]); });
      near.sort((a, b) => a[0] - b[0]);
      near.slice(0, 2).forEach((n) => {
        const key = Math.min(i, n[1]) + '-' + Math.max(i, n[1]);
        if (seen[key] || n[0] > 26 * 26) return;
        seen[key] = 1;
        const q = pts[n[1]];
        seg[p.k === 6 ? 'P' : p.k < 3 ? 'L' : 'R'].push('M' + p.cx.toFixed(1) + ' ' + p.cy.toFixed(1) + 'L' + q.cx.toFixed(1) + ' ' + q.cy.toFixed(1));
      });
    });
    this.edges = { L: "d: path('" + seg.L.join('') + "')", R: "d: path('" + seg.R.join('') + "')", P: "d: path('" + seg.P.join('') + "')" };
    this.dur = [1800, 4800, 9000];
  }
  componentDidMount() { this.k1 = setTimeout(() => this.go(1, true), 900); }
  componentWillUnmount() { clearTimeout(this.k1); clearTimeout(this.k2); }
  go(mode, auto) {
    clearTimeout(this.k1);
    this.setState({ mode: mode, seed: mode === 0 ? this.state.seed + 1 : this.state.seed, auto: auto, gen: this.state.gen + 1 });
    if (auto) this.k1 = setTimeout(() => this.go((mode + 1) % 3, true), this.dur[mode]);
  }
  pick(i) {
    clearTimeout(this.k2);
    this.go(i, false);
    this.k2 = setTimeout(() => this.go((i + 1) % 3, true), 15000);
  }
  renderVals() {
    const st = this.state, mode = st.mode, W = this.W, H = this.H, v = mode === 2;
    let s = st.seed * 7919 + 13;
    const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    const dots = this.pts.map((p, i) => {
      const rx = 8 + rnd() * (W - 16), ry = 14 + rnd() * (H - 28);
      const x = mode === 0 ? rx : mode === 1 ? p.nx : p.cx, y = mode === 0 ? ry : mode === 1 ? p.ny : p.cy;
      const col = mode === 0 ? 'var(--dim)' : mode === 1 ? p.nc : p.c;
      return {
        pos: 'left: ' + x.toFixed(1) + 'px; top: ' + y.toFixed(1) + 'px; transition-delay: ' + (((i * 37) % 60) * 0.011).toFixed(2) + 's',
        tw: v ? p.tw : '',
        dot: 'background-color: ' + col + '; box-shadow: ' + (mode === 0 ? 'none' : '0 0 7px ' + col)
      };
    });
    const stat = [['var(--am)', 'RANDOM INIT', 'epoch 0 · loss 2.310'], ['var(--em)', 'CONVERGED', 'epoch 300 · loss 0.012'], ['var(--em)', 'CLUSTERED', 'k = 7 · silhouette: excellent']];
    const AB = st.gen % 2 ? 'A' : 'B';
    return {
      dots: dots, edges: this.edges,
      ringStyle: 'opacity: ' + (v ? 1 : 0) + '; transition: opacity .9s ease ' + (v ? '.5s' : '0s'),
      edgeStyle: 'opacity: ' + (v ? 1 : 0) + '; transition: opacity .8s ease ' + (v ? '1.4s' : '0s'),
      showStyle: 'opacity: ' + (v ? 1 : 0),
      st: { dot: 'background: ' + stat[mode][0] + '; animation: mgpulse 1.6s infinite', label: stat[mode][1], text: stat[mode][2] },
      modes: ['Random', 'My name', 'Software ∩ ML'].map((n, i) => ({
        label: n,
        pick: () => this.pick(i),
        style: mode === i ? 'background: linear-gradient(100deg, rgba(var(--cy-rgb), .16), rgba(var(--vi-rgb), .2)); color: var(--tx); border: 1px solid rgba(var(--vi-rgb), .75)' : 'background: transparent; color: var(--tx2); border: 1px solid var(--line)',
        bar: mode === i && st.auto ? 'animation: tb' + AB + ' ' + (this.dur[i] / 1000) + 's linear both' : ''
      }))
    };
  }
}
