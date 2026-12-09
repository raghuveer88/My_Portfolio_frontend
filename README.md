# Raghuveer Draksharam · portfolio (Angular)

Single-page portfolio, "latent space" design: Software + ML engineer, with a dark and a light theme.

Live: https://raghuveer-draksharam.netlify.app/

## Run locally

```bash
npm install
npm start            # http://localhost:4200
```

Production build (uses `src/environments/environment.prod.ts`, so the chat talks to the deployed backend):

```bash
npx ng build --configuration production
```

Note: plain `ng build` uses the **development** configuration (see `defaultConfiguration` in `angular.json`), where the chat points at `http://localhost:5000`. Make sure the hosting build command uses `--configuration production`.

## What's where

```
src/
  index.html                 applies the theme before first paint (visitor's saved choice, else light)
  styles.css                 page, nav, responsive rules, reduced-motion
  styles/tokens.css          theme colours as CSS variables (dark + light)
  styles/sections.css        animations and hover styles used by the sections
  app/
    app.component.*          page shell: nav, the eight sections, phone "Ask my AI twin" button
    layout/nav.component.*   sticky nav, scroll-spy, theme toggle, phone menu
    core/theme.service.ts    dark/light toggle, remembered in localStorage
    core/dc-section.ts       base class: a section keeps `state`, `renderVals()` turns it into what the template shows (`v`); timelines start when the section scrolls into view
    core/fit.directive.ts    scales fixed-size visuals (plots, graph) to fit narrow screens
    sections/
      hero/ hero-mobile/     intro + the latent space (Random init / Embed my name / Software ∩ ML)
      about/                 model card, attention map, training curve
      experience/            timeline + roles and dates (company, title, dates only)
      projects/              "ask my projects anything" re-ranking demo + embedding map
      skills/                tools ↔ projects graph
      results/               leaderboard, podium, Reviewer #2
      ask/                   "Ask my AI twin": real chat with the backend
      contact/               the say-hi "endpoint", direct links, footer
    chat/                    ChatService (POST /api/chat) and session history
```

**Editing text:** each section's words live in its `*.component.html` (static text) or at the top of its `*.component.ts` (lists such as projects, skills, chat chips).

**Colours:** never hard-code a hex in a section. Use the variables in `styles/tokens.css` (`var(--cy)` software, `var(--vi)` ML, `var(--pk)` both, `var(--tx)`, `var(--card)`, …) so both themes keep working.

## AI twin backend

`src/app/chat/chat.service.ts` posts `{ messages: [{ role, content }] }` to `${environment.apiBase}/api/chat` and expects `{ reply }`. The backend lives in the separate `my_portfolio_vercel_backend` repo (Flask on Vercel).
