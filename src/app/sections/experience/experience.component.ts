// @ts-nocheck -- logic ported from the design canvas; values are plain JS objects.
import { Component, ViewEncapsulation } from '@angular/core';
import { DcSection } from '../../core/dc-section';

@Component({
  selector: 'app-experience',
  standalone: true,
  templateUrl: './experience.component.html',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
})
export class ExperienceComponent extends DcSection {

  componentDidMount() {
    this.t0 = Date.now();
    this.iv = setInterval(() => this.forceUpdate(), 33);
  }
  componentWillUnmount() {
    clearInterval(this.iv);
  }
  renderVals() {
    const M = 102;
    const el = this.t0 ? (Date.now() - this.t0) % 13500 : 99999;
    const m = Math.min(M, (el / 11000) * M);
    const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const mi = Math.min(M - 1, Math.floor(m));
    const CY = 'var(--cy)', VI = 'var(--vi)';
    const L = [
      { name: 'mahindra · b.tech', s: 7, e: 52, c: VI },
      { name: 'clarivate', s: 48, e: 54, c: CY },
      { name: 'adp', s: 54, e: 79, c: CY },
      { name: 'stony brook · ms', s: 79, e: 100, c: VI },
      { name: 'kloudspot', s: 88, e: 92, c: CY }
    ];
    const lanes = L.map((d) => {
      const f = Math.max(0, Math.min(1, (m - d.s) / (d.e - d.s)));
      return {
        name: d.name,
        left: (d.s / M * 100).toFixed(2) + '%',
        width: ((d.e - d.s) / M * 100).toFixed(2) + '%',
        fill: 'background: ' + d.c + '; box-shadow: 0 0 14px ' + d.c + '; transform: scaleX(' + f.toFixed(3) + ')'
      };
    });
    const J = [
      { co: 'Clarivate', mono: 'C', loc: 'Noida, India', role: 'Software Engineer Intern', dates: 'Jan 2022 – Jun 2022', s: 48, e: 54, c: 'var(--cy)' },
      { co: 'ADP', mono: 'A', loc: 'Hyderabad, India', role: 'Software Engineer (Member Technical)', dates: 'Jul 2022 – Jul 2024', s: 54, e: 79, c: 'var(--pk)' },
      { co: 'Kloudspot', mono: 'K', loc: 'Sunnyvale, CA', role: 'Software Engineer Intern', dates: 'May 2025 – Aug 2025', s: 88, e: 92, c: 'var(--vi)' }
    ];
    const jobs = J.map((d) => {
      let status, chip, dot, row = '';
      if (m < d.s) { status = 'pending'; chip = 'border: 1px solid var(--dim); color: var(--tx3)'; dot = 'background: var(--dim)'; }
      else if (m < d.e) { status = 'running'; chip = 'border: 1px solid var(--cy); color: var(--cy); background: rgba(var(--cy-rgb), .08)'; dot = 'background: var(--cy); animation: runp 1.2s infinite'; row = 'background: rgba(var(--cy-rgb), .06)'; }
      else { status = 'finished'; chip = 'border: 1px solid var(--em); color: var(--em); background: rgba(var(--em-rgb), .08)'; dot = 'background: var(--em)'; }
      return { co: d.co, mono: d.mono, loc: d.loc, role: d.role, dates: d.dates, c: d.c, status: status, chip: chip, dot: dot, row: row };
    });
    const years = [0, 12, 24, 36, 48, 60, 72, 84, 96].map((v, i) => ({ t: String(2018 + i), left: (v / M * 100).toFixed(2) + '%' }));
    return {
      lanes: lanes, jobs: jobs, years: years,
      when: mon[mi % 12] + ' ' + (2018 + Math.floor(mi / 12)),
      playhead: 'left: calc(150px + (100% - 150px) * ' + (m / M).toFixed(4) + ')'
    };
  }
}
