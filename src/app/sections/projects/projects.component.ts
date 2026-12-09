// @ts-nocheck -- logic ported from the design canvas; values are plain JS objects.
import { Component, ViewEncapsulation } from '@angular/core';
import { DcSection } from '../../core/dc-section';
import { FitDirective } from '../../core/fit.directive';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [FitDirective],
  templateUrl: './projects.component.html',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
})
export class ProjectsComponent extends DcSection {

  constructor() {
    super();
    this.state = { q: 0, prev: 0, at: 0, cyc: 0 };
    this.P = [{"id": "asset", "title": "Asset AI", "meta": "2025 \u00b7 personal", "k": "both", "x": 50, "y": 40, "side": "r", "link": "https://github.com/raghuveer88/Asset_project", "sub": "An AI analyst for apartment portfolios: 107k+ rent-roll rows, RAG over 139 property pages, 15+ tool-calling workflows and an Angular dashboard."}, {"id": "rag", "title": "AI Knowledge Worker", "meta": "2025 \u00b7 personal", "k": "both", "x": 52, "y": 68, "side": "r", "link": "https://github.com/raghuveer88/RAG_for_documents", "sub": "Ask your company docs anything: chunk, embed and retrieve from ChromaDB, then answer with context in a Gradio chat."}, {"id": "price", "title": "LLM Price Predictor", "meta": "2025 \u00b7 course", "k": "ml", "x": 82, "y": 30, "side": "l", "link": "https://github.com/raghuveer88/QLORA-Price-prredictor", "sub": "Llama-3.2-3B fine-tuned with QLoRA on 200K product descriptions to guess what things cost."}, {"id": "jokes", "title": "Jokes Meet AI", "meta": "2025 \u00b7 course", "k": "ml", "x": 86, "y": 54, "side": "l", "link": "https://github.com/raghuveer88/Joke-Clustering-and-Predictions/tree/main", "sub": "1M+ jokes embedded with Sentence-BERT, 15 humor clusters via UMAP + HDBSCAN, and a DistilBERT classifier at 83.1%."}, {"id": "icc", "title": "ICC World Cup 2019 Predictor", "meta": "2019 \u00b7 campus", "k": "ml", "x": 78, "y": 84, "side": "l", "link": "https://github.com/raghuveer88/ICC-2019-WC-prediction", "sub": "Calibrated match-win probabilities from Elo, form and venue features, plus Monte Carlo tournament odds."}, {"id": "dash", "title": "Hybrid DASH + P2P Video", "meta": "2025 \u00b7 campus", "k": "swe", "x": 16, "y": 62, "side": "r", "link": "https://github.com/raghuveer88/Collaborative-Video-Delivey-Merging-Dash-and-P2P", "sub": "MPEG-DASH streaming where WebRTC peers swap segments, with an instant CDN fallback when peers drop."}, {"id": "shell", "title": "Shell in C", "meta": "2025 \u00b7 campus", "k": "swe", "x": 14, "y": 38, "side": "r", "link": "https://github.com/raghuveer88/Shell-in-c", "sub": "A Unix-style shell with parsing, history recall, background jobs and signal-safe job control on fork/exec."}, {"id": "forum", "title": "Faculty Availability Forum", "meta": "2021 \u00b7 campus", "k": "swe", "x": 24, "y": 24, "side": "r", "link": "", "sub": "Live faculty status over WebSockets plus discussion threads. Student waits went from hours to minutes."}, {"id": "bike", "title": "Rental Bike Tracker", "meta": "2021 \u00b7 campus", "k": "swe", "x": 26, "y": 74, "side": "r", "link": "", "sub": "Mobile and web bike rentals with fare estimates, route optimisation, Google Maps and a virtual wallet."}];
    this.Q = [{"label": "LLMs & agents", "text": "projects with LLMs and agents", "x": 62, "y": 46, "note": "LLM work lives in the overlap and on the ML side. Asset AI and the RAG assistant are full products, not just notebooks.", "s": {"asset": 0.94, "rag": 0.91, "price": 0.83, "jokes": 0.62, "icc": 0.3, "forum": 0.22, "dash": 0.18, "bike": 0.14, "shell": 0.1}}, {"label": "Backend & APIs", "text": "backend services and APIs", "x": 36, "y": 46, "note": "The software side: APIs, databases and the apps on top. Asset AI ranks first because it is a FastAPI + Angular product before it is an AI demo.", "s": {"asset": 0.9, "rag": 0.82, "forum": 0.8, "bike": 0.76, "dash": 0.71, "shell": 0.55, "price": 0.3, "icc": 0.24, "jokes": 0.2}}, {"label": "Real-time systems", "text": "real-time and low-level systems", "x": 18, "y": 50, "note": "WebRTC peer meshes, WebSockets and fork/exec. Things that have to work right now, not eventually.", "s": {"dash": 0.93, "forum": 0.88, "shell": 0.84, "bike": 0.7, "asset": 0.45, "rag": 0.3, "icc": 0.2, "price": 0.15, "jokes": 0.12}}, {"label": "Classic ML", "text": "classic machine learning", "x": 82, "y": 66, "note": "Embeddings, clustering, calibrated probabilities and fine-tuning: the classic toolbox, pointed at slightly unusual problems.", "s": {"icc": 0.92, "jokes": 0.86, "price": 0.7, "asset": 0.48, "rag": 0.4, "forum": 0.15, "bike": 0.14, "dash": 0.12, "shell": 0.09}}, {"label": "Anything cricket", "text": "anything involving cricket", "x": 74, "y": 80, "note": "One direct hit: the World Cup predictor. The jokes model ranks second, because cricket commentary is basically comedy.", "s": {"icc": 0.97, "jokes": 0.41, "price": 0.3, "asset": 0.22, "dash": 0.14, "rag": 0.13, "forum": 0.12, "bike": 0.11, "shell": 0.08}}, {"label": "Make me laugh", "text": "make me laugh", "x": 84, "y": 46, "note": "Nearest neighbour: a model that has read over a million jokes. Results may contain puns.", "s": {"jokes": 0.96, "icc": 0.36, "rag": 0.3, "asset": 0.27, "price": 0.25, "forum": 0.2, "bike": 0.18, "dash": 0.14, "shell": 0.12}}];
  }
  componentDidMount() {
    this.pause = 0;
    this.setState({ at: Date.now() });
    this.tk = setInterval(() => this.forceUpdate(), 60);
    this.iv = setInterval(() => {
      if (Date.now() < this.pause) return;
      this.go((this.state.q + 1) % this.Q.length);
    }, 6500);
  }
  componentWillUnmount() {
    clearInterval(this.tk);
    clearInterval(this.iv);
  }
  go(i) {
    this.setState({ prev: this.state.q, q: i, at: Date.now(), cyc: this.state.cyc + 1 });
  }
  renderVals() {
    const st = this.state;
    const Q = this.Q[st.q];
    const n = st.at ? Math.floor((Date.now() - st.at) / 42) : Q.text.length;
    const ready = n >= Q.text.length + 6;
    const use = ready ? Q : this.Q[st.prev];
    const ranked = this.P.slice().sort((a, b) => use.s[b.id] - use.s[a.id]);
    const rank = {};
    ranked.forEach((p, i) => { rank[p.id] = i; });
    const K = { swe: ['SWE', 'var(--cy)'], ml: ['ML', 'var(--vi)'], both: ['SWE + ML', 'var(--pk)'] };
    const items = this.P.map((p) => {
      const r = rank[p.id];
      const kc = K[p.k];
      const top = r < 3;
      return {
        rank: r + 1, title: p.title, meta: p.meta, sub: p.sub, c: kc[1], kind: kc[0],
        badge: 'color: ' + kc[1] + '; border: 1px solid ' + kc[1] + '; background: rgba(var(--inv-rgb), .03)',
        score: use.s[p.id].toFixed(2), bar: Math.round(use.s[p.id] * 100) + '%',
        link: p.link, hasLink: !!p.link, noLink: !p.link,
        style: 'top: calc(' + r + ' * var(--row-step)); ' + (top ? 'border-color: ' + kc[1] + '; background: var(--vbg); box-shadow: 0 0 0 1px ' + kc[1] + ', 0 0 28px -8px ' + kc[1] : 'box-shadow: none')
      };
    });
    const W = 480, H = 460;
    const sx = use.x / 100 * W, sy = use.y / 100 * H;
    const anim = st.cyc % 2 ? 'lnA' : 'lnB';
    const lines = ranked.slice(0, 3).map((p, i) => ({
      d: 'M' + sx.toFixed(0) + ' ' + sy.toFixed(0) + ' L' + (p.x / 100 * W).toFixed(0) + ' ' + (p.y / 100 * H).toFixed(0),
      style: 'opacity: ' + (ready ? 0.9 - i * 0.22 : 0.12) + '; animation: ' + anim + ' .7s ease-out both; animation-delay: ' + (0.1 + i * 0.12).toFixed(2) + 's'
    }));
    const pts = this.P.map((p) => {
      const top = ready && rank[p.id] < 3;
      const c = K[p.k][1];
      return {
        x: p.x + '%', y: p.y + '%', c: c, name: p.title, top: top,
        dot: top ? 'transform: scale(1.3); box-shadow: 0 0 14px ' + c : 'transform: scale(1); box-shadow: 0 0 6px ' + c,
        lab: (p.side === 'l' ? 'right: 12px; text-align: right' : 'left: 12px') + '; ' + (top ? 'opacity: 1; color: var(--tx)' : 'opacity: .75; color: var(--tx2)')
      };
    });
    return {
      typed: Q.text.slice(0, Math.min(n, Q.text.length)),
      meta: ready ? 'k = 9 · cosine · 12 ms' : 'embedding query…',
      chips: this.Q.map((q, i) => ({
        label: q.label,
        pick: () => { this.pause = Date.now() + 15000; this.go(i); },
        style: st.q === i ? 'background: var(--tx); color: var(--bg); border: 1px solid var(--tx)' : 'background: transparent; color: var(--tx2); border: 1px solid var(--line)'
      })),
      items: items, lines: lines, pts: pts,
      star: 'left: ' + use.x + '%; top: ' + use.y + '%',
      note: use.note
    };
  }
}
