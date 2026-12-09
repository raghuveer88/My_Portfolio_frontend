// @ts-nocheck -- logic ported from the design canvas; values are plain JS objects.
import { Component, ViewEncapsulation } from '@angular/core';
import { DcSection } from '../../core/dc-section';

@Component({
  selector: 'app-contact',
  standalone: true,
  templateUrl: './contact.component.html',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
})
export class ContactComponent extends DcSection {
  year = new Date().getFullYear();


  constructor() {
    super();
    this.state = { copied: false };
    const P = 'var(--tx3)', K = 'var(--vi)', S = 'var(--em)', N = 'var(--am)', A = 'var(--cy)';
    this.REQ = [['{\n  ', P], ['"from"', K], [': ', P], ['"you"', S], [',\n  ', P], ['"looking_for"', K], [': ', P], ['"Software / ML engineer"', S], [',\n  ', P], ['"message"', K], [': ', P], ['"Let\'s talk about your team"', S], ['\n}', P]];
    this.RES = [['{\n  ', P], ['"reply"', K], [': ', P], ['"Hi! Thanks for stopping by. I\'d love to chat."', S], [',\n  ', P], ['"open_to"', K], [': ', P], ['[', P], ['"Software Engineering"', A], [', ', P], ['"ML Engineering"', K], ['],\n  ', P], ['"email"', K], [': ', P], ['"s.r.draksharam@gmail.com"', S], [',\n  ', P], ['"linkedin"', K], [': ', P], ['"linkedin.com/in/raghuveer-draksharam"', S], [',\n  ', P], ['"github"', K], [': ', P], ['"github.com/raghuveer88"', S], [',\n  ', P], ['"based_in"', K], [': ', P], ['"Stony Brook, NY"', S], [',\n  ', P], ['"mood"', K], [': ', P], ['"optimistic"', S], [',\n  ', P], ['"tokens_used"', K], [': ', P], ['42', N], ['\n}', P]];
  }
  componentDidMount() {
    this.t0 = Date.now();
    this.iv = setInterval(() => {
      if (Date.now() - this.t0 > 16000) this.t0 = Date.now();
      this.forceUpdate();
    }, 40);
  }
  componentWillUnmount() {
    clearInterval(this.iv);
    clearTimeout(this.ct);
  }
  reveal(segs, n) {
    const out = [];
    let left = n;
    for (let i = 0; i < segs.length && left > 0; i++) {
      const t = segs[i][0];
      out.push({ t: t.slice(0, left), c: segs[i][1] });
      left -= t.length;
    }
    return out;
  }
  renderVals() {
    const el = this.t0 ? Date.now() - this.t0 : 99999;
    const reqLen = this.REQ.reduce((a, s) => a + s[0].length, 0);
    const resLen = this.RES.reduce((a, s) => a + s[0].length, 0);
    const nReq = Math.floor(el / 12);
    const sendAt = reqLen * 12 + 400;
    const firstTok = sendAt + 480;
    const nRes = el > firstTok ? Math.floor((el - firstTok) / 13) : 0;
    const done = nRes >= resLen;
    return {
      req: this.reveal(this.REQ, nReq),
      res: this.reveal(this.RES, nRes),
      busy: el > sendAt && !done,
      status: el < sendAt ? 'composing…' : el < firstTok ? 'sending…' : done ? '200 OK · 118 ms to first token' : 'streaming…',
      code: el < firstTok ? 'waiting' : '200 OK',
      codeColor: el < firstTok ? 'var(--tx3)' : 'var(--em)',
      send: () => { this.t0 = Date.now() - reqLen * 12; this.forceUpdate(); },
      copy: () => {
        try { navigator.clipboard.writeText('s.r.draksharam@gmail.com'); } catch (e) {}
        this.setState({ copied: true });
        clearTimeout(this.ct);
        this.ct = setTimeout(() => this.setState({ copied: false }), 2000);
      },
      copyLabel: this.state.copied ? 'copied!' : 'copy'
    };
  }
}
