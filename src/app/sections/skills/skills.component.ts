// @ts-nocheck -- logic ported from the design canvas; values are plain JS objects.
import { Component, ViewEncapsulation } from '@angular/core';
import { DcSection } from '../../core/dc-section';
import { FitDirective } from '../../core/fit.directive';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [FitDirective],
  templateUrl: './skills.component.html',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
})
export class SkillsComponent extends DcSection {

  constructor() {
    super();
    this.G = {"skills":[{"n":"JavaScript","c":"lang","x":428,"y":68,"side":"t","deg":1},{"n":"C","c":"lang","x":516,"y":59,"side":"t","deg":1},{"n":"TypeScript","c":"lang","x":605,"y":59,"side":"t","deg":1},{"n":"Python","c":"lang","x":692,"y":68,"side":"t","deg":5},{"n":"OpenAI API","c":"ml","x":774,"y":86,"side":"t","deg":2},{"n":"LangChain","c":"ml","x":847,"y":112,"side":"r","deg":1},{"n":"HuggingFace","c":"ml","x":908,"y":145,"side":"r","deg":2},{"n":"QLoRA","c":"ml","x":955,"y":183,"side":"r","deg":1},{"n":"PyTorch","c":"ml","x":986,"y":226,"side":"r","deg":1},{"n":"Transformers","c":"ml","x":999,"y":271,"side":"r","deg":2},{"n":"Sentence-BERT","c":"ml","x":995,"y":316,"side":"r","deg":1},{"n":"UMAP","c":"ml","x":973,"y":360,"side":"r","deg":1},{"n":"HDBSCAN","c":"ml","x":933,"y":401,"side":"r","deg":1},{"n":"scikit-learn","c":"ml","x":879,"y":436,"side":"r","deg":1},{"n":"pandas","c":"ml","x":811,"y":466,"side":"b","deg":1},{"n":"ChromaDB","c":"infra","x":733,"y":488,"side":"b","deg":2},{"n":"Google Cloud","c":"infra","x":648,"y":501,"side":"b","deg":1},{"n":"Docker","c":"infra","x":560,"y":506,"side":"b","deg":1},{"n":"MySQL","c":"infra","x":471,"y":501,"side":"b","deg":1},{"n":"MongoDB","c":"infra","x":386,"y":488,"side":"b","deg":2},{"n":"POSIX","c":"infra","x":309,"y":466,"side":"b","deg":1},{"n":"Socket.IO","c":"web","x":241,"y":436,"side":"l","deg":1},{"n":"WebRTC","c":"web","x":187,"y":400,"side":"l","deg":1},{"n":"MPEG-DASH","c":"web","x":147,"y":360,"side":"l","deg":1},{"n":"WebSocket","c":"web","x":125,"y":316,"side":"l","deg":1},{"n":"Express","c":"web","x":121,"y":271,"side":"l","deg":3},{"n":"Node.js","c":"web","x":134,"y":226,"side":"l","deg":3},{"n":"React","c":"web","x":165,"y":183,"side":"l","deg":2},{"n":"Gradio","c":"web","x":212,"y":145,"side":"l","deg":1},{"n":"Angular","c":"web","x":274,"y":112,"side":"l","deg":1},{"n":"FastAPI","c":"web","x":347,"y":86,"side":"t","deg":1}],"work":[{"n":"Shell in C","k":"swe","x":359,"y":209,"skills":["C","POSIX"]},{"n":"Asset AI","k":"both","x":502,"y":163,"skills":["Python","FastAPI","Angular","TypeScript","OpenAI API","MySQL","ChromaDB","Docker","Google Cloud"]},{"n":"RAG assistant","k":"both","x":672,"y":173,"skills":["Python","LangChain","OpenAI API","ChromaDB","HuggingFace","Gradio"]},{"n":"Price predictor","k":"ml","x":789,"y":234,"skills":["Python","PyTorch","Transformers","HuggingFace","QLoRA"]},{"n":"Jokes Meet AI","k":"ml","x":800,"y":317,"skills":["Python","Sentence-BERT","HDBSCAN","UMAP","Transformers"]},{"n":"WC predictor","k":"ml","x":698,"y":384,"skills":["Python","pandas","scikit-learn"]},{"n":"Faculty forum","k":"swe","x":531,"y":403,"skills":["React","Node.js","Express","MongoDB","WebSocket"]},{"n":"DASH + P2P","k":"swe","x":378,"y":366,"skills":["MPEG-DASH","WebRTC","JavaScript","Node.js","Express","Socket.IO"]},{"n":"Bike tracker","k":"swe","x":310,"y":289,"skills":["React","Node.js","Express","MongoDB"]}]};
    this.state = { act: 0, hoverSkill: null, hoverWork: null };
  }
  componentDidMount() {
    this.iv = setInterval(() => {
      if (this.state.hoverSkill || this.state.hoverWork !== null) return;
      this.setState({ act: (this.state.act + 1) % this.G.work.length });
    }, 2600);
  }
  componentWillUnmount() {
    clearInterval(this.iv);
  }
  renderVals() {
    const G = this.G;
    const st = this.state;
    const col = { lang: 'var(--am)', web: 'var(--cy)', ml: 'var(--vi)', infra: 'var(--em)' };
    const kcol = { swe: 'var(--cy)', ml: 'var(--vi)', both: 'var(--pk)' };
    const S = {};
    G.skills.forEach((s) => { S[s.n] = s; });
    const wIdx = st.hoverWork !== null ? st.hoverWork : st.act;
    const skillMode = !!st.hoverSkill;
    const activeSkills = {};
    const activeWork = {};
    if (skillMode) {
      activeSkills[st.hoverSkill] = true;
      G.work.forEach((w, i) => { if (w.skills.indexOf(st.hoverSkill) >= 0) activeWork[i] = true; });
    } else {
      activeWork[wIdx] = true;
      G.work[wIdx].skills.forEach((n) => { activeSkills[n] = true; });
    }
    const edges = [];
    const pulses = [];
    let count = 0;
    G.work.forEach((w, i) => {
      w.skills.forEach((n, k) => {
        const s = S[n];
        count++;
        const on = skillMode ? (n === st.hoverSkill && activeWork[i]) : activeWork[i];
        edges.push({
          d: 'M' + s.x + ' ' + s.y + ' L' + w.x + ' ' + w.y,
          style: on ? 'stroke: ' + col[s.c] + '; stroke-width: 2.2; opacity: 1; filter: drop-shadow(0 0 4px ' + col[s.c] + ')' : 'stroke: var(--edge); stroke-width: 1; opacity: .8'
        });
        if (on) {
          const p = skillMode ? 'M' + w.x + ' ' + w.y + ' L' + s.x + ' ' + s.y : 'M' + s.x + ' ' + s.y + ' L' + w.x + ' ' + w.y;
          pulses.push({ style: 'background: ' + col[s.c] + '; box-shadow: 0 0 10px ' + col[s.c] + "; offset-path: path('" + p + "'); animation-delay: " + ((k % 5) * 0.22).toFixed(2) + 's' });
        }
      });
    });
    const skills = G.skills.map((s) => {
      const r = Math.round(5 + s.deg * 0.8);
      const on = !!activeSkills[s.n];
      let lab;
      if (s.side === 'l') lab = 'right: ' + (r + 7) + 'px; top: -8px; text-align: right';
      else if (s.side === 'r') lab = 'left: ' + (r + 7) + 'px; top: -8px';
      else if (s.side === 't') lab = 'left: 0; transform: translateX(-50%); top: ' + (-r - 20) + 'px';
      else lab = 'left: 0; transform: translateX(-50%); top: ' + (r + 4) + 'px';
      return {
        n: s.n,
        pos: 'left: ' + s.x + 'px; top: ' + s.y + 'px; opacity: ' + (on ? 1 : 0.4),
        dot: 'left: ' + (-r) + 'px; top: ' + (-r) + 'px; width: ' + (2 * r) + 'px; height: ' + (2 * r) + 'px; background: ' + col[s.c] + '; transform: scale(' + (on ? 1.3 : 1) + '); box-shadow: ' + (on ? '0 0 16px ' + col[s.c] : 'none'),
        lab: lab,
        enter: () => this.setState({ hoverSkill: s.n, hoverWork: null })
      };
    });
    const work = G.work.map((w, i) => {
      const on = !!activeWork[i];
      const c = kcol[w.k];
      return {
        n: w.n,
        style: 'left: ' + w.x + 'px; top: ' + w.y + 'px; border: 1px solid ' + c + '; ' + (on ? 'background: ' + c + '; color: var(--bg); box-shadow: 0 0 24px -2px ' + c + '; z-index: 2' : 'background: var(--card); color: var(--tx)'),
        enter: () => this.setState({ hoverWork: i, hoverSkill: null })
      };
    });
    let infoTitle, infoText;
    if (skillMode) {
      const used = G.work.filter((w) => w.skills.indexOf(st.hoverSkill) >= 0).map((w) => w.n);
      infoTitle = st.hoverSkill + ':';
      infoText = 'used in ' + used.length + (used.length === 1 ? ' build' : ' builds') + ' (' + used.join(', ') + ').';
    } else {
      const w = G.work[wIdx];
      infoTitle = w.n + ':';
      infoText = 'built with ' + w.skills.length + ' tools: ' + w.skills.join(', ') + '.';
    }
    return {
      edges: edges, pulses: pulses, skills: skills, work: work, edgeCount: count,
      infoTitle: infoTitle, infoText: infoText,
      leave: () => this.setState({ hoverSkill: null, hoverWork: null })
    };
  }
}
