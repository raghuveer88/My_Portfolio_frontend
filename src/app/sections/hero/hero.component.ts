// @ts-nocheck -- logic ported from the design canvas; values are plain JS objects.
import { Component, ViewEncapsulation } from '@angular/core';
import { DcSection } from '../../core/dc-section';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
})
export class HeroComponent extends DcSection {

  constructor() {
    super();
    this.state = { mode: 0, seed: 1, auto: true, gen: 0, ex: null };
    const W = 544, H = 480, SUB = [["backend & APIs", 100, 178, "L"], ["web apps", 74, 270, "L"], ["systems", 130, 352, "L"], ["LLMs & agents", 444, 178, "R"], ["retrieval", 470, 270, "R"], ["applied ML", 414, 352, "R"]], NAME = [[8.4, 31.2], [8.4, 21.2], [8.5, 26.1], [8.5, 36.1], [9.2, 28.8], [9.3, 33.8], [9.3, 23.7], [9.4, 18.7], [10.3, 26.1], [10.4, 36.0], [10.5, 31.3], [10.5, 21.2], [11.4, 28.8], [11.5, 23.8], [11.5, 18.6], [11.5, 33.6], [12.4, 21.1], [13.7, 18.5], [13.7, 28.5], [14.5, 31.2], [14.8, 21.3], [15.6, 18.6], [15.6, 28.6], [15.8, 33.7], [16.6, 31.1], [16.7, 36.3], [16.7, 21.3], [17.7, 33.7], [17.7, 28.6], [17.9, 23.5], [18.8, 36.0], [18.9, 26.1], [18.9, 21.3], [19.9, 28.5], [19.9, 23.7], [21.0, 26.0], [21.9, 58.5], [22.9, 61.0], [23.1, 56.1], [24.0, 58.8], [24.1, 63.6], [25.0, 66.0], [25.1, 31.0], [25.1, 36.0], [25.1, 56.1], [25.2, 61.2], [26.0, 68.6], [26.0, 28.6], [26.0, 33.6], [26.2, 63.8], [27.2, 26.3], [27.2, 31.1], [27.2, 36.2], [27.4, 66.3], [27.4, 71.0], [28.1, 28.6], [28.2, 23.5], [28.3, 68.5], [28.3, 33.6], [28.3, 73.7], [29.2, 71.1], [29.3, 21.2], [29.3, 26.1], [29.4, 31.3], [30.2, 68.5], [30.3, 73.5], [30.3, 23.6], [30.4, 18.8], [30.5, 33.5], [31.3, 71.1], [31.3, 61.3], [31.4, 66.3], [31.4, 31.2], [31.6, 21.1], [32.3, 33.5], [32.3, 18.7], [32.3, 63.6], [32.4, 58.7], [32.5, 23.8], [32.5, 68.5], [33.4, 26.1], [33.4, 56.0], [33.4, 21.0], [33.4, 61.0], [33.6, 66.1], [33.6, 31.3], [34.5, 23.6], [34.6, 33.7], [34.6, 63.5], [34.6, 28.8], [34.7, 58.6], [35.7, 36.0], [35.7, 56.1], [35.8, 31.3], [35.8, 26.2], [36.5, 33.5], [36.5, 28.5], [37.6, 36.2], [39.7, 71.0], [39.7, 61.1], [39.9, 66.0], [40.0, 56.0], [40.8, 73.6], [40.8, 63.6], [40.8, 68.6], [40.9, 58.7], [41.8, 71.1], [41.9, 66.0], [41.9, 56.0], [41.9, 31.0], [41.9, 26.0], [42.0, 61.3], [42.8, 58.5], [42.9, 23.7], [43.0, 73.8], [43.0, 68.6], [43.0, 33.7], [43.0, 28.8], [43.1, 63.5], [43.9, 21.0], [44.0, 71.2], [44.0, 26.3], [44.1, 36.1], [44.2, 31.0], [44.2, 56.3], [44.9, 73.7], [45.0, 28.5], [45.1, 63.8], [45.1, 23.7], [45.1, 33.5], [46.0, 21.2], [46.1, 71.0], [46.2, 36.3], [46.3, 56.2], [47.1, 33.5], [47.2, 63.5], [47.2, 18.5], [47.2, 73.6], [48.1, 56.1], [48.1, 21.3], [48.1, 36.1], [48.4, 71.3], [49.0, 38.8], [49.1, 18.7], [49.1, 73.7], [49.1, 28.8], [50.3, 36.2], [50.4, 21.3], [51.4, 18.8], [51.4, 28.5], [52.3, 61.2], [52.3, 56.0], [52.5, 66.2], [52.5, 71.0], [52.5, 21.2], [52.5, 36.2], [53.3, 28.6], [53.3, 23.6], [53.3, 73.5], [53.4, 68.5], [53.5, 33.7], [53.5, 58.6], [53.5, 63.6], [54.4, 61.2], [54.5, 71.1], [54.5, 31.2], [54.5, 56.1], [54.6, 36.1], [54.6, 66.2], [54.7, 21.3], [55.4, 28.8], [55.4, 73.5], [55.5, 58.8], [55.5, 33.5], [55.6, 68.8], [55.6, 23.7], [55.6, 63.7], [56.5, 56.2], [56.6, 71.0], [56.6, 31.1], [57.5, 73.6], [57.5, 28.8], [57.6, 63.8], [58.7, 71.3], [58.8, 56.3], [59.5, 73.5], [59.7, 63.6], [60.8, 26.2], [60.8, 56.0], [60.8, 21.3], [60.9, 71.3], [60.9, 36.3], [60.9, 31.1], [61.6, 23.6], [61.7, 28.7], [61.8, 73.8], [61.8, 18.6], [61.8, 63.7], [61.9, 33.5], [62.8, 21.0], [62.8, 36.0], [62.9, 31.3], [63.0, 26.2], [63.7, 33.7], [63.8, 23.7], [63.8, 18.7], [64.0, 28.7], [65.8, 28.5], [66.0, 58.7], [66.0, 68.8], [66.0, 63.7], [66.1, 73.6], [67.0, 61.1], [67.1, 66.1], [67.2, 71.3], [67.2, 56.0], [68.0, 58.7], [68.1, 68.7], [68.1, 28.6], [68.2, 63.5], [68.2, 73.5], [69.0, 61.2], [69.2, 56.0], [69.3, 66.1], [69.3, 71.3], [70.1, 28.6], [70.2, 63.5], [71.1, 21.0], [71.2, 31.1], [71.2, 36.1], [71.3, 66.3], [71.3, 26.0], [71.4, 56.2], [72.1, 23.6], [72.1, 33.5], [72.3, 28.8], [72.4, 63.8], [72.4, 68.7], [72.4, 18.6], [73.2, 26.3], [73.3, 21.1], [73.4, 56.1], [73.4, 66.2], [73.4, 31.2], [73.5, 71.1], [73.5, 36.1], [74.2, 68.8], [74.2, 23.6], [74.2, 73.5], [74.3, 28.7], [74.3, 58.6], [74.3, 18.7], [74.3, 33.7], [74.5, 63.5], [75.4, 61.3], [75.5, 56.3], [75.5, 71.2], [76.3, 73.7], [76.5, 63.6], [76.5, 58.7], [77.5, 61.2], [78.5, 28.7], [78.7, 33.7], [78.7, 18.5], [78.7, 23.7], [79.6, 31.1], [79.6, 26.3], [79.7, 36.2], [79.7, 21.2], [80.5, 18.5], [80.5, 33.7], [80.6, 23.8], [80.7, 28.5], [81.6, 31.0], [81.6, 21.1], [81.9, 26.3], [81.9, 36.0], [82.9, 33.5], [84.0, 36.1], [84.8, 38.7], [85.8, 36.2], [87.0, 33.6], [88.0, 31.0], [88.0, 26.3], [88.1, 21.1], [88.2, 36.2], [88.9, 23.6], [89.0, 33.5], [89.0, 28.7], [89.1, 18.7], [90.0, 21.2], [90.2, 26.3], [90.3, 31.1], [91.0, 28.8], [91.0, 18.5], [91.2, 33.7], [91.2, 23.5]];
    this.SUB = SUB; this.W = W; this.H = H;
    let s = 99;
    const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(2 * Math.PI * rnd());
    const inL = (x, y) => (x - 182) * (x - 182) + (y - 259) * (y - 259) < 141 * 141;
    const inR = (x, y) => (x - 362) * (x - 362) + (y - 259) * (y - 259) < 141 * 141;
    const shade = { L: ['var(--cy)', 'var(--cy2)', 'var(--cy)'], R: ['var(--vi)', 'var(--vi2)', 'var(--vi)'], P: ['var(--pk)', 'var(--pk2)', 'var(--pk)'] };
    // name points, left letters flow to the software side, right letters to ML, the middle to the overlap
    const order = NAME.map((p, i) => i).sort((a, b) => NAME[a][0] - NAME[b][0]);
    const pts = NAME.map((p) => ({ nx: p[0] / 100 * W, ny: p[1] / 100 * H + 14 }));
    order.forEach((idx, r) => {
      const p = pts[idx];
      let k;
      if (r < 126) k = Math.floor(r / 42);
      else if (r >= 171) k = 3 + Math.floor((r - 171) / 42);
      else k = 6;
      let x, y, t = 0;
      if (k === 6) {
        do { x = 272 + gauss() * 17; y = 262 + gauss() * 30; t++; } while (!(inL(x, y) && inR(x, y)) && t < 80);
      } else {
        const c = SUB[k], left = c[3] === 'L';
        do { x = c[1] + gauss() * 20; y = c[2] + gauss() * 18; t++; } while (!((left ? inL(x, y) && !inR(x, y) : inR(x, y) && !inL(x, y)) && y > 40 && y < 440) && t < 80);
      }
      p.k = k; p.cx = x; p.cy = y;
      p.c = k === 6 ? shade.P[r % 3] : shade[SUB[k][3]][r % 3];
      const f = Math.min(1, Math.max(0, (p.nx / W - 0.08) / 0.84));
      p.nc = 'color-mix(in srgb, var(--vi) ' + Math.round(f * 100) + '%, var(--cy))';
    });
    pts.forEach((p, i) => { p.tw = 'animation: tw ' + (2.4 + (i % 6) * 0.5).toFixed(1) + 's ease-in-out ' + (-(i % 9) * 0.4).toFixed(1) + 's infinite'; });
    this.pts = pts;
    const seg = { L: [], R: [], P: [] }, seen = {};
    pts.forEach((p, i) => {
      const near = [];
      pts.forEach((q, j) => { if (j !== i && q.k === p.k) near.push([(p.cx - q.cx) * (p.cx - q.cx) + (p.cy - q.cy) * (p.cy - q.cy), j]); });
      near.sort((a, b) => a[0] - b[0]);
      near.slice(0, 2).forEach((n) => {
        const key = Math.min(i, n[1]) + '-' + Math.max(i, n[1]);
        if (seen[key] || n[0] > 46 * 46) return;
        seen[key] = 1;
        const q = pts[n[1]];
        seg[p.k === 6 ? 'P' : p.k < 3 ? 'L' : 'R'].push('M' + p.cx.toFixed(1) + ' ' + p.cy.toFixed(1) + 'L' + q.cx.toFixed(1) + ' ' + q.cy.toFixed(1));
      });
    });
    this.edges = { L: "d: path('" + seg.L.join('') + "')", R: "d: path('" + seg.R.join('') + "')", P: "d: path('" + seg.P.join('') + "')" };
    this.hub = SUB.map((c, k) => {
      let best = -1, bd = 1e9;
      pts.forEach((p, i) => { if (p.k === k) { const d = (p.cx - c[1]) * (p.cx - c[1]) + (p.cy - c[2]) * (p.cy - c[2]); if (d < bd) { bd = d; best = i; } } });
      return best;
    });
    this.talk = [
      [0, 3, 'Need an endpoint? I can serve that.'],
      [3, 1, 'Streaming tokens. Render them nicely?'],
      [4, 2, 'Found 12 chunks. Are they cached?'],
      [2, 5, 'Your batch is ready.'],
      [5, 0, "Model's trained. Where do I deploy?"],
      [1, 4, 'The user typed something vague again.']
    ];
    this.n = 0;
    this.dur = [1800, 4800, 11000];
  }
  componentDidMount() {
    this.t0 = Date.now();
    this.cv = setInterval(() => { if (Date.now() - this.t0 > 1700) clearInterval(this.cv); this.forceUpdate(); }, 60);
    this.k1 = setTimeout(() => this.go(1, true), 900);
  }
  componentWillUnmount() { [this.k1, this.k2, this.k3].forEach(clearTimeout); clearInterval(this.cv); clearInterval(this.xv); }
  go(mode, auto) {
    clearTimeout(this.k1); clearTimeout(this.k3); clearInterval(this.xv);
    const seed = mode === 0 ? this.state.seed + 1 : this.state.seed;
    this.setState({ mode: mode, seed: seed, auto: auto, gen: this.state.gen + 1, ex: null });
    if (mode === 2) {
      this.k3 = setTimeout(() => { this.say(); this.xv = setInterval(() => this.say(), 3400); }, 1500);
    }
    if (auto) this.k1 = setTimeout(() => this.go((mode + 1) % 3, true), this.dur[mode]);
  }
  pick(i) {
    clearTimeout(this.k2);
    this.go(i, false);
    this.k2 = setTimeout(() => this.go((i + 1) % 3, true), 15000);
  }
  say() {
    this.n++;
    this.setState({ ex: { n: this.n, i: (this.n - 1) % this.talk.length } });
  }
  renderVals() {
    const st = this.state, mode = st.mode, W = this.W, H = this.H, SUB = this.SUB, v = mode === 2;
    let s = st.seed * 7919 + 13;
    const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    const ex = st.ex, tk = ex ? this.talk[ex.i] : null, AB = ex && ex.n % 2 ? 'A' : 'B';
    const dst = tk ? this.hub[tk[1]] : -1;
    const dots = this.pts.map((p, i) => {
      const rx = 14 + rnd() * (W - 28), ry = 40 + rnd() * (H - 80);
      let x, y, col, glow;
      if (mode === 0) { x = rx; y = ry; col = 'var(--dim)'; glow = 'none'; }
      else if (mode === 1) { x = p.nx; y = p.ny; col = p.nc; glow = '0 0 9px ' + p.nc; }
      else { x = p.cx; y = p.cy; col = p.c; glow = '0 0 9px ' + p.c; }
      return {
        pos: 'left: ' + x.toFixed(1) + 'px; top: ' + y.toFixed(1) + 'px; transition-delay: ' + (((i * 37) % 60) * 0.011).toFixed(2) + 's',
        tw: v ? p.tw : '',
        dot: 'background-color: ' + col + '; box-shadow: ' + glow + (i === dst ? '; animation: po' + AB + ' .8s ease-out 1.95s' : '')
      };
    });
    const subs = SUB.map((c, k) => {
      const col = c[3] === 'L' ? 'var(--cy)' : 'var(--vi)';
      const on = tk && (tk[0] === k || tk[1] === k);
      return {
        t: c[0],
        pos: 'left: ' + c[1] + 'px; top: ' + (c[2] - 32) + 'px; opacity: ' + (v ? 1 : 0) + '; transition-delay: ' + (v ? 0.9 + k * 0.07 : 0).toFixed(2) + 's',
        style: 'color: ' + col + '; border: 1px solid ' + (on ? col : 'rgba(var(--grid-rgb), .3)') + (tk && tk[0] === k ? '; box-shadow: 0 0 14px -2px ' + col : '')
      };
    });
    let exv = { trail: 'opacity: 0', head: '', ripple: '', bubble: 'opacity: 0; left: 0; top: 0; pointer-events: none', from: '', fromStyle: '', msg: '', lens: '' };
    if (tk && v) {
      const a = SUB[tk[0]], b = SUB[tk[1]], ha = this.pts[this.hub[tk[0]]], hb = this.pts[this.hub[tk[1]]];
      const cy = 2 * 300 - (ha.cy + hb.cy) / 2;
      const d = 'M' + ha.cx.toFixed(1) + ' ' + ha.cy.toFixed(1) + ' Q272 ' + cy.toFixed(1) + ' ' + hb.cx.toFixed(1) + ' ' + hb.cy.toFixed(1);
      const ease = ' 1.6s cubic-bezier(.45,0,.55,1) .35s both', left = a[3] === 'L';
      exv = {
        trail: "d: path('" + d + "'); animation: tr" + AB + ease,
        head: "offset-path: path('" + d + "'); animation: tv" + AB + ease,
        ripple: 'left: ' + hb.cx.toFixed(1) + 'px; top: ' + hb.cy.toFixed(1) + 'px; animation: ri' + AB + ' 1s ease-out 1.95s forwards',
        bubble: (left ? 'left: ' + Math.max(8, a[1] - 50) + 'px' : 'right: ' + Math.max(8, W - a[1] - 50) + 'px') + '; bottom: ' + (H - (a[2] - 46)) + 'px; border: 1px solid ' + (left ? 'rgba(var(--cy-rgb), .55)' : 'rgba(var(--vi-rgb), .6)') + '; text-align: ' + (left ? 'left' : 'right') + '; animation: bu' + AB + ' 3.1s ease both',
        from: a[0] + ' → ' + b[0],
        fromStyle: 'color: ' + (left ? 'var(--cy)' : 'var(--vi)'),
        msg: tk[2],
        lens: 'animation: gl' + AB + ' .9s ease 1.05s'
      };
    }
    const names = ['Random init', 'Embed my name', 'Software ∩ ML'];
    const caps = [
      'Random initialisation. Every model starts here, and so did I.',
      'Converged on a name: 297 points, zero overfitting. Probably.',
      'Two clusters, one engineer. The overlap is where I work best: real products with a model inside.'
    ];
    const stat = [['var(--am)', 'epoch 0 · loss 2.310'], ['var(--em)', 'epoch 300 · loss 0.012 (suspiciously low)'], ['var(--em)', 'k = 7 · silhouette: excellent (self-assessed)']];
    const p = this.t0 ? Math.min(1, (Date.now() - this.t0) / 1500) : 0;
    const e = 1 - Math.pow(1 - p, 3);
    const AB2 = st.gen % 2 ? 'A' : 'B';
    return {
      dots: dots, subs: subs, ex: exv, edges: this.edges,
      ringStyle: 'opacity: ' + (v ? 1 : 0) + '; transition: opacity .9s ease ' + (v ? '.5s' : '0s'),
      edgeStyle: 'opacity: ' + (v ? 1 : 0) + '; transition: opacity .8s ease ' + (v ? '1.4s' : '0s'),
      showStyle: 'opacity: ' + (v ? 1 : 0),
      st: { dot: 'background: ' + stat[mode][0] + '; animation: pulse 1.6s infinite', text: stat[mode][1] },
      caption: caps[mode],
      modes: names.map((n, i) => ({
        n: '0' + (i + 1), label: n,
        pick: () => this.pick(i),
        style: mode === i ? 'background: linear-gradient(100deg, rgba(var(--cy-rgb), .16), rgba(var(--vi-rgb), .2)); color: var(--tx); border: 1px solid rgba(var(--vi-rgb), .75)' : 'background: transparent; color: var(--tx2); border: 1px solid var(--line)',
        bar: mode === i && st.auto ? 'animation: tb' + AB2 + ' ' + (this.dur[i] / 1000) + 's linear both' : ''
      })),
      stats: [
        { v: (3.8 * e).toFixed(2), l: 'MS GPA · Stony Brook', style: 'color: var(--vi)' },
        { v: '3rd', l: 'place, 24h hackathon', style: 'color: var(--pk)' },
        { v: 'U-16', l: 'national-level cricket', style: 'color: var(--am)' }
      ]
    };
  }
}
