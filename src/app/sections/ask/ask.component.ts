// @ts-nocheck -- template values are plain JS objects, like the other sections.
import { Component, ViewEncapsulation, inject } from '@angular/core';
import { DcSection } from '../../core/dc-section';
import { ChatService } from '../../chat/chat.service';
import { ChatStoreService } from '../../chat/chat-store.service';

interface Msg {
  role: 'user' | 'bot';
  text: string;          // user text, or the bot's full reply once it arrives
  t0: number;            // when the message was created
  tReply?: number;       // when the reply arrived (starts the typing effect)
  pending?: boolean;     // waiting for the backend
  instant?: boolean;     // restored from history: no typing effect
}

/**
 * "Ask my AI twin": a chat with RaghuveerAI, the Flask backend at /api/chat.
 * While the request is in flight the "How it answers" steps light up; the reply
 * is then typed out. The conversation is kept for the browser session.
 */
@Component({
  selector: 'app-ask',
  standalone: true,
  templateUrl: './ask.component.html',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
})
export class AskComponent extends DcSection {
  private chat = inject(ChatService);
  private store = inject(ChatStoreService);
  private iv: any = null;

  readonly CHIPS = [
    ["Roles you're after?", 'What roles are you looking for?'],
    ['Where have you worked?', 'Where have you worked?'],
    ['Best project?', 'Which project should I look at first?'],
    ['Tech stack?', "What's your tech stack?"],
    ['Education?', 'Tell me about your education.'],
    ['The cricket thing?', "What's the cricket thing about?"],
    ['Tell me a joke', 'Tell me a joke.'],
    ['How do I reach you?', 'How do I reach you?'],
  ];

  constructor() {
    super();
    const past = this.store.load().slice(-12);
    this.state = {
      msgs: past.map((m) => ({ role: m.role === 'user' ? 'user' : 'bot', text: m.content, t0: 0, tReply: 0, instant: true })),
      draft: '',
    };
  }

  componentWillUnmount() {
    clearInterval(this.iv);
  }

  /** Re-render while something is moving (thinking dots, typing), then stop. */
  private animate() {
    if (this.iv) return;
    this.iv = setInterval(() => {
      this.forceUpdate();
      this.scrollLog();
      if (!this.busy()) { clearInterval(this.iv); this.iv = null; }
    }, 40);
  }

  private busy(): boolean {
    const now = Date.now();
    return this.state.msgs.some((m) => m.role === 'bot' && (m.pending || (!m.instant && m.tReply && now - m.tReply < m.text.length * 18 + 400)));
  }

  private scrollLog() {
    const el = document.getElementById('ask-log');
    if (el) el.scrollTop = el.scrollHeight;
  }

  async ask(text: string) {
    text = (text || '').trim();
    if (!text || this.state.msgs.some((m) => m.pending)) return;
    const now = Date.now();
    const bot: Msg = { role: 'bot', text: '', t0: now, pending: true };
    const history = this.state.msgs
      .filter((m) => !m.pending && m.text)
      .map((m) => ({ role: m.role === 'user' ? 'user' : 'assistant', content: m.text }));
    history.push({ role: 'user', content: text });
    this.setState({ msgs: this.state.msgs.concat([{ role: 'user', text: text, t0: now }, bot]).slice(-14), draft: '' });
    this.animate();
    setTimeout(() => this.scrollLog());

    let reply = '';
    try {
      reply = (await this.chat.send(history.slice(-12))).trim();
    } catch {
      reply = '';
    }
    if (!reply) {
      reply = "Sorry, I can't reach my brain right now. Try again in a minute, or use the Contact section below.";
    } else {
      this.store.save(history.concat([{ role: 'assistant', content: reply }]).slice(-12));
    }
    bot.text = reply;
    bot.pending = false;
    bot.tReply = Date.now();
    this.setState({ msgs: this.state.msgs.slice() });
    this.animate();
  }

  renderVals() {
    const now = Date.now();
    const st = this.state;
    let last = null;
    const msgs = st.msgs.map((m) => {
      if (m.role === 'user') {
        return {
          bot: false, text: m.text, thinking: false, caret: false, showSources: false, sources: [],
          wrap: 'justify-content: flex-end',
          bubble: 'background: var(--ubg); border: 1px solid var(--line2); border-radius: 14px 14px 4px 14px; color: var(--tx); max-width: 80%; white-space: pre-wrap',
        };
      }
      const n = m.instant ? m.text.length : m.pending ? 0 : Math.floor((now - m.tReply) / 18);
      const done = !m.pending && n >= m.text.length;
      last = { pending: !!m.pending, done: done, t0: m.t0 };
      return {
        bot: true, text: m.text.slice(0, n), thinking: !!m.pending, caret: !m.pending && !done,
        showSources: false, sources: [],
        wrap: 'justify-content: flex-start',
        bubble: 'background: var(--vbg); border: 1px solid var(--vline); border-radius: 14px 14px 14px 4px; color: var(--tx); white-space: pre-wrap',
      };
    });

    // which step of "How it answers" is lit: 0 typing, 1 reading, 2 model, 3 answer
    let phase = -1;
    if (last && last.pending) phase = now - last.t0 < 700 ? 1 : 2;
    else if (last && !last.done) phase = 3;
    else if (st.draft) phase = 0;
    const S = [
      ['Q', 'Your question', 'anything a recruiter would ask'],
      ['CTX', 'My documents', 'resume · LinkedIn · profile'],
      ['LLM', 'Model, in my voice', 'short, plain, no made-up facts'],
      ['OUT', 'The answer', 'typed back here, in my words'],
    ];
    const steps = S.map((s, i) => {
      const on = i === phase;
      const past = phase > i || (phase === -1 && last && last.done);
      return {
        n: s[0], t: s[1], d: s[2],
        badge: on ? 'background: var(--vi); color: var(--bg); box-shadow: 0 0 18px -2px var(--vi)'
          : past ? 'background: rgba(var(--em-rgb), .12); color: var(--em); border: 1px solid var(--em)'
          : 'background: var(--raise); color: var(--tx3); border: 1px solid var(--line)',
        titleStyle: on ? 'color: var(--tx)' : 'color: var(--tx2)',
      };
    });
    const waiting = st.msgs.some((m) => m.pending);
    const statusLine = phase === 1 ? 'reading my notes…' : phase === 2 ? 'thinking…' : phase === 3 ? 'typing…' : 'online · grounded in my resume, LinkedIn and profile';
    return {
      msgs: msgs,
      empty: st.msgs.length === 0,
      statusLine: statusLine,
      chips: this.CHIPS.map((c) => ({ label: c[0], ask: () => this.ask(c[1]) })),
      inputVal: st.draft,
      inputBorder: st.draft ? 'var(--vi)' : 'var(--line)',
      onType: (e) => this.setState({ draft: e.target.value }),
      submit: (e) => {
        if (e && e.preventDefault) e.preventDefault();
        if (!waiting) this.ask(st.draft);
      },
      steps: steps,
      pulse: 'top: ' + (phase < 0 ? 24 : 24 + Math.min(3, phase) * 58) + 'px; opacity: ' + (phase < 0 ? 0 : 1),
      srcs: [
        { name: 'resume.txt', score: 'every answer' },
        { name: 'linkedin.txt', score: 'every answer' },
        { name: 'profile.json', score: 'every answer' },
      ],
      noSrc: false,
      srcCount: '3 files',
    };
  }
}
