# Cadence — UI/UX Major Project

An editorial, modern-minimal personal finance web application designed for students and young adults. Built as a complete major project submission containing both a **fully interactive clickable prototype** and a **comprehensive UI/UX case study report**.

## Quick Start (Zero Build Step!)

No `npm install`, bundler, or server is required—just open [`index.html`](index.html) directly in any modern browser (Chrome, Edge, Safari, Firefox).

- All state changes persist automatically via `localStorage`.
- Click **Reset** in the top presentation bar anytime to restore the clean demo dataset.
- Works completely offline (includes graceful system typography fallbacks if Google Fonts cannot load).

## Publish Live on GitHub Pages

1. Push or upload this folder to a public GitHub repository (e.g., `cadence-uiux-project`).
2. Go to **Settings → Pages** in your repository.
3. Under **Build and deployment**, select **Deploy from a branch** → `main` → `/ (root)` → **Save**.
4. Your live interactive prototype will be available at `https://<your-username>.github.io/cadence-uiux-project/` within ~1 minute.

*(A `.nojekyll` file is already included so GitHub Pages serves all assets cleanly.)*

## Evaluator Presentation Toolbar

The slim dark bar at the very top of the screen is built specifically for demos, viva presentations, and faculty review:

| Control | Purpose |
| :--- | :--- |
| **Prototype / Wireframe / Case Study** | Switch instantly between the Hi-Fi prototype, a structural **Lo-Fi Wireframe Blueprint Mode**, and the embedded **Case Study Presentation Deck**. |
| **Desktop / Tablet / Mobile** | Preview responsive layouts (`full width`, `768px`, and `390px` phone frame) live without resizing your browser. |
| **Onboarding** | Replay the 3-step first-run onboarding UX flow. |
| **Reset** | Restore all sample transactions, budgets, goals, and splits. |

## What's Inside

1. **Overview Dashboard** — Safe-to-Spend hero metric, daily pace badge, dynamic weekly spending velocity SVG chart, dark editorial brief card, 4 KPI cards, upcoming bills strip with `Mark paid`, recent activity, and envelope health snapshot.
2. **Budgets & Envelopes** — Zero-based monthly allocation sliders with live updates, spending breakdown donut chart, overspend nudges, and one-click `Auto-balance`.
3. **Transactions Ledger** — Real-time search, category dropdown, Expense/Income tabs, slide-over receipt/detail drawer (edit category, notes, delete, one-click `Split in half`), `+ Log transaction` modal, and real **CSV Export**.
4. **Goals & Vaults** — Circular SVG progress rings, spare-change round-up toggles, `Contribute` modal with quick amounts, and `+ New vault` creation.
5. **Invest & Learn** — Interactive compound growth simulator (sliders + live dual-curve SVG chart), Conservative/Balanced/Growth portfolio blend explorer, and editorial **Money Guides** modal reader.
6. **Shared & Splits** — Roommate expense tracker, net balance cards, filter tabs, settle-up workflow, and `+ Split a bill` calculator.
7. **Design System** — Living UI kit featuring click-to-copy color swatches with WCAG AA/AAA contrast ratios, typography scale, spacing grid, primitives, and accessibility checklist.
8. **Case Study** — Both embedded interactively inside the app **and** documented in full in [`CASE_STUDY.md`](CASE_STUDY.md).

**Shortcuts:** Press `Ctrl+K` / `Cmd+K` anywhere to launch the Command Palette, or `Esc` to close modals/drawers.

## Suggested 3-Minute Viva / Demo Script

1. **Set the scene (30s):** Start on **Case Study** → explain the *fake bank balance* insight (`79%` of students overspent bill money).
2. **Show evolution (30s):** Toggle **Wireframe** mode on Overview to contrast lo-fi structural hierarchy against the editorial Hi-Fi UI.
3. **Prove interactivity (60s):** Log a new expense or mark a bill paid → show Safe-to-Spend and charts update live. Open **Budgets** and drag the Dining slider.
4. **Highlight delight (30s):** Open **Invest & Learn** and slide the horizon from 10 to 25 years. Switch to **Dark Theme** and **Mobile (390px)** preview.
5. **Close with rigor (30s):** Show **Design System** WCAG contrast ratings + usability test lift (**SUS 64 → 86**).

## File Structure

```text
cadence-uiux-project/
├── index.html          # Semantic shell, evaluator bar, modals & mounts
├── css/
│   ├── tokens.css      # Light/dark editorial design tokens
│   ├── base.css        # Layout shell, sidebar, topbar, responsive frames
│   ├── components.css  # Reusable components + Lo-Fi Wireframe mode
│   └── views.css       # View-specific responsive grids & cards
├── js/
│   ├── icons.js        # Inline stroke SVG icon library
│   ├── data.js         # Realistic demo data, research metrics & guides
│   ├── state.js        # State store, localStorage sync & finance math
│   ├── charts.js       # Zero-dependency SVG charts
│   ├── views-core.js   # Overview, Budgets, Transactions, Goals
│   ├── views-extra.js  # Invest, Splits, Design System, Case Study
│   └── app.js          # Router, modals, drawer, onboarding & Cmd+K
├── CASE_STUDY.md       # Full academic UI/UX case study report
└── README.md           # Project guide & viva script
```

## License

Released under the [MIT License](LICENSE).
