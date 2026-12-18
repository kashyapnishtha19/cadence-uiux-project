/* ============================================================
   Cadence — Extended Views
   Invest & Learn · Shared & Splits · Design System · Case Study
   ============================================================ */
window.Cadence = window.Cadence || {};

(function (C) {
  const esc = C.esc;

  /* ------------------------------------------------------------
     5. INVEST & LEARN
     ------------------------------------------------------------ */
  C.renderInvest = function () {
    const inv = C.state.data.invest;
    const profile = C.RISK_PROFILES[inv.profile] || C.RISK_PROFILES.balanced;
    const series = C.computeCompoundSeries(inv.monthly, inv.years, inv.rate);
    const finalPt = series[series.length - 1];

    return `
      <div class="page-header">
        <div>
          <div class="card-eyebrow">Jargon-Free Wealth Building</div>
          <h1>Invest & Learn</h1>
          <p>Explore how modest, steady student contributions compound over time—paired with plain-English guides.</p>
        </div>
        <span class="badge badge-slate">${C.icon('info', 13)} Educational simulator · not financial advice</span>
      </div>

      <div class="grid-asym" style="margin-bottom:20px;">
        <div class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">Compound growth simulator</h2>
              <p class="card-subtitle">Drag sliders to compare total contributions against market growth.</p>
            </div>
            <div style="text-align:right;">
              <div class="card-subtitle">Projected in ${inv.years} yrs</div>
              <div class="serif tabular" style="font-size:1.75rem;color:var(--accent-sage);" id="inv-total-label">${C.fmt(finalPt.balance, { decimals: 0 })}</div>
            </div>
          </div>

          <div id="inv-chart-box">${C.chartCompound(series)}</div>

          <div style="display:flex;gap:16px;font-size:11.5px;margin:8px 0 18px;flex-wrap:wrap;">
            <span style="display:inline-flex;align-items:center;gap:6px;"><span style="width:12px;height:3px;background:var(--accent-sage);border-radius:2px;"></span>Projected Balance: <strong id="inv-bal-pill">${C.fmt(finalPt.balance, { decimals: 0 })}</strong></span>
            <span style="display:inline-flex;align-items:center;gap:6px;"><span style="width:12px;height:0;border-top:2px dashed var(--accent-slate);"></span>You Contribute: <strong id="inv-con-pill">${C.fmt(finalPt.contributed, { decimals: 0 })}</strong></span>
            <span style="display:inline-flex;align-items:center;gap:6px;color:var(--accent-sage);">Free Growth: <strong id="inv-grow-pill">${C.fmt(finalPt.growth, { decimals: 0 })}</strong></span>
          </div>

          <div class="grid-3" style="gap:16px;padding-top:14px;border-top:1px solid var(--border-hairline);">
            <div>
              <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px;">
                <span class="muted">Monthly amount</span>
                <strong class="tabular" id="inv-monthly-val">${C.fmt(inv.monthly, { decimals: 0 })}</strong>
              </div>
              <input class="slider" id="inv-monthly" type="range" min="25" max="600" step="25" value="${inv.monthly}"/>
            </div>
            <div>
              <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px;">
                <span class="muted">Time horizon</span>
                <strong class="tabular" id="inv-years-val">${inv.years} years</strong>
              </div>
              <input class="slider" id="inv-years" type="range" min="3" max="30" step="1" value="${inv.years}"/>
            </div>
            <div>
              <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:6px;">
                <span class="muted">Est. annual return</span>
                <strong class="tabular" id="inv-rate-val">${inv.rate}%</strong>
              </div>
              <input class="slider" id="inv-rate" type="range" min="3" max="11" step="0.5" value="${inv.rate}"/>
            </div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">Starter portfolio blend</h2>
              <p class="card-subtitle">Pick a comfort level to preview allocations.</p>
            </div>
          </div>

          <div class="tabs" style="width:100%;margin-bottom:14px;display:grid;grid-template-columns:repeat(3,1fr);">
            ${Object.keys(C.RISK_PROFILES).map(key => `
              <button class="tab-btn ${inv.profile === key ? 'active' : ''}" data-action="set-risk" data-profile="${key}">
                ${C.RISK_PROFILES[key].label}
              </button>
            `).join('')}
          </div>

          <p class="muted" style="font-size:13px;margin:0 0 12px;">${esc(profile.desc)}</p>

          <div class="alloc-bar">
            ${profile.alloc.map(a => `<div class="alloc-seg" style="width:${a.pct}%;background:${a.color};" title="${esc(a.name)}: ${a.pct}%"></div>`).join('')}
          </div>

          <div class="stack-16" style="gap:10px;margin-top:16px;">
            ${profile.alloc.map(a => `
              <div style="display:flex;align-items:center;justify-content:space-between;font-size:13px;">
                <span style="display:flex;align-items:center;gap:8px;">
                  <span style="width:9px;height:9px;border-radius:3px;background:${a.color};"></span>${esc(a.name)}
                </span>
                <strong class="tabular">${a.pct}%</strong>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div style="margin-bottom:12px;">
        <h2 class="serif" style="font-size:1.5rem;margin:0 0 4px;">Editorial Money Guides</h2>
        <p class="muted" style="font-size:13px;margin:0;">Short, readable essays written for first-decade earners.</p>
      </div>
      <div class="grid-3">
        ${C.MONEY_GUIDES.map(g => `
          <article class="card card-interactive guide-card" data-action="open-guide" data-id="${esc(g.id)}" role="button" tabindex="0">
            <div>
              <div style="display:flex;align-items:center;justify-content:space-between;">
                <span class="badge badge-slate">${esc(g.tag)}</span>
                <span class="subtle" style="font-size:11px;">${esc(g.readTime)}</span>
              </div>
              <h3 class="guide-title">${esc(g.title)}</h3>
              <p class="muted" style="font-size:13px;margin:0;">${esc(g.summary)}</p>
            </div>
            <div style="display:flex;align-items:center;gap:5px;font-size:12.5px;font-weight:600;color:var(--accent-sage);">
              Read guide ${C.icon('arrowRight', 14)}
            </div>
          </article>
        `).join('')}
      </div>
    `;
  };

  /* ------------------------------------------------------------
     6. SHARED & SPLITS
     ------------------------------------------------------------ */
  C.renderSplits = function () {
    const d = C.state.data;
    const filter = C.state.splitFilter;
    const owedToYou = d.splits.filter(s => s.balance > 0).reduce((s, x) => s + x.balance, 0);
    const youOwe = d.splits.filter(s => s.balance < 0).reduce((s, x) => s + Math.abs(x.balance), 0);
    const net = owedToYou - youOwe;

    const list = d.splits.filter(s => {
      if (filter === 'Owed') return s.balance > 0;
      if (filter === 'Owe') return s.balance < 0;
      return true;
    });

    return `
      <div class="page-header">
        <div>
          <div class="card-eyebrow">Roommates & Shared Bills</div>
          <h1>Shared & Splits</h1>
          <p>Log shared groceries, rent, and brunch once—settle one clean net balance at the end of the month.</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-primary" data-action="open-add-split">${C.icon('plus', 15)} Split a bill</button>
        </div>
      </div>

      <div class="grid-3" style="margin-bottom:20px;">
        <div class="kpi-card">
          <div class="kpi-label"><span>Net Balance</span> ${C.icon('users', 14)}</div>
          <div class="kpi-value tabular" style="color:${net >= 0 ? 'var(--accent-sage)' : 'var(--accent-terracotta)'};">${C.fmt(net, { plus: true })}</div>
          <div class="kpi-delta ${net >= 0 ? 'up' : 'down'}">${net >= 0 ? 'Overall owed to you' : 'Overall you owe'}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label"><span>Owed to You</span> ${C.icon('arrowDown', 14)}</div>
          <div class="kpi-value tabular">${C.fmt(owedToYou)}</div>
          <div class="kpi-delta up">${d.splits.filter(s => s.balance > 0).length} open items</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label"><span>You Owe</span> ${C.icon('arrowUp', 14)}</div>
          <div class="kpi-value tabular">${C.fmt(youOwe)}</div>
          <div class="kpi-delta down">${d.splits.filter(s => s.balance < 0).length} open item</div>
        </div>
      </div>

      <div class="card" style="padding:0;overflow:hidden;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:16px 18px;border-bottom:1px solid var(--border-hairline);flex-wrap:wrap;gap:10px;">
          <h2 class="card-title" style="margin:0;">Open shared expenses</h2>
          <div class="tabs">
            ${['All', 'Owed', 'Owe'].map(t => `
              <button class="tab-btn ${filter === t ? 'active' : ''}" data-action="set-split-filter" data-filter="${t}">${t === 'Owed' ? 'Owed to you' : (t === 'Owe' ? 'You owe' : 'All')}</button>
            `).join('')}
          </div>
        </div>
        ${list.length > 0 ? list.map(s => `
          <div style="display:flex;align-items:center;justify-content:space-between;gap:14px;padding:14px 18px;border-bottom:1px solid var(--border-hairline);flex-wrap:wrap;">
            <div style="display:flex;align-items:center;gap:12px;min-width:200px;">
              <div class="tx-icon badge-${s.balance >= 0 ? 'sage' : 'terracotta'}">${C.icon('users', 16)}</div>
              <div>
                <div style="font-weight:600;font-size:14px;">${esc(s.title)}</div>
                <div class="tx-meta">${esc(s.person)} · ${esc(s.date)} · Total ${C.fmt(s.total)} (your share ${C.fmt(s.yourShare)})</div>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:12px;">
              <div style="text-align:right;">
                <div class="tabular" style="font-weight:600;color:${s.balance >= 0 ? 'var(--accent-sage)' : 'var(--accent-terracotta)'};">${C.fmt(s.balance, { plus: true })}</div>
                <div class="subtle" style="font-size:11px;">${s.balance >= 0 ? 'owed to you' : 'you owe'}</div>
              </div>
              <button class="btn btn-secondary btn-sm" data-action="settle-split" data-id="${esc(s.id)}">${C.icon('check', 13)} Settle</button>
            </div>
          </div>
        `).join('') : `<div class="empty-state">${C.icon('check', 28)}<p>All settled up! Zero awkward IOUs remaining.</p></div>`}
      </div>
    `;
  };

  /* ------------------------------------------------------------
     7. DESIGN SYSTEM / UI KIT
     ------------------------------------------------------------ */
  C.renderDesignSystem = function () {
    return `
      <div class="page-header">
        <div>
          <div class="card-eyebrow">Living Component Specification</div>
          <h1>Design System</h1>
          <p>Semantic color tokens with WCAG AA/AAA contrast ratios, editorial typography scale, spacing grid, and interactive UI states. Click any swatch to copy its HEX code.</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-secondary" data-action="toggle-wireframe">${C.icon('layers', 15)} Toggle Wireframe</button>
          <button class="btn btn-primary" data-action="toggle-theme">${C.icon(C.state.theme === 'dark' ? 'sun' : 'moon', 15)} Switch Theme</button>
        </div>
      </div>

      <div class="card" style="margin-bottom:18px;">
        <div class="card-header">
          <div>
            <h2 class="card-title">01 · Color Palette & Accessibility</h2>
            <p class="card-subtitle">Warm editorial alabaster reduces visual fatigue vs stark #FFFFFF while keeping calm, high-contrast legibility.</p>
          </div>
        </div>
        <div class="swatch-grid">
          ${C.DESIGN_TOKENS_META.map(t => `
            <button class="swatch" data-action="copy-hex" data-hex="${esc(t.hex)}" title="Click to copy ${esc(t.hex)}">
              <div class="swatch-color" style="background:${esc(t.hex)};"></div>
              <div class="swatch-info">
                <div class="swatch-name">${esc(t.name)}</div>
                <div class="mono subtle" style="font-size:11px;">${esc(t.hex)} · ${esc(t.token)}</div>
                <div style="margin-top:4px;font-size:11px;color:var(--accent-sage);font-weight:500;">${esc(t.contrast)}</div>
              </div>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="grid-asym" style="margin-bottom:18px;">
        <div class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">02 · Typography Scale</h2>
              <p class="card-subtitle">Newsreader (editorial display serif) paired with Inter (tabular UI sans).</p>
            </div>
          </div>
          <div class="type-row">
            <div class="mono subtle" style="font-size:11px;">Display Hero · 44px<br>Newsreader 500</div>
            <div class="serif" style="font-size:2.3rem;line-height:1.05;">$1,420.50</div>
          </div>
          <div class="type-row">
            <div class="mono subtle" style="font-size:11px;">Page Title · 36px<br>Newsreader 500</div>
            <div class="serif" style="font-size:1.9rem;line-height:1.1;">Good morning, Maya.</div>
          </div>
          <div class="type-row">
            <div class="mono subtle" style="font-size:11px;">Section Heading · 20px<br>Inter 600</div>
            <div style="font-size:1.25rem;font-weight:600;letter-spacing:-0.015em;">Budget Envelopes</div>
          </div>
          <div class="type-row">
            <div class="mono subtle" style="font-size:11px;">Body Copy · 14.6px<br>Inter 400</div>
            <div style="font-size:0.9125rem;color:var(--text-secondary);">Separating committed bills from free cash reduces everyday money anxiety.</div>
          </div>
          <div class="type-row">
            <div class="mono subtle" style="font-size:11px;">Eyebrow / Token · 11px<br>Inter 600 Uppercase</div>
            <div class="card-eyebrow" style="margin:0;">Safe to spend · after bills</div>
          </div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">03 · Interactive Primitives</h2>
              <p class="card-subtitle">Reusable buttons, status badges, and controls.</p>
            </div>
          </div>
          <div class="card-eyebrow">Buttons</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px;">
            <button class="btn btn-primary">Primary</button>
            <button class="btn btn-sage">Confirm</button>
            <button class="btn btn-secondary">Secondary</button>
            <button class="btn btn-danger">Alert</button>
            <button class="btn btn-ghost">Ghost</button>
          </div>

          <div class="card-eyebrow">Semantic Badges</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px;">
            <span class="badge badge-sage">On Track</span>
            <span class="badge badge-ochre">Nearing Limit</span>
            <span class="badge badge-terracotta">Over Budget</span>
            <span class="badge badge-slate">Investing</span>
            <span class="badge badge-plum">Shared</span>
          </div>

          <div class="card-eyebrow">Accessibility Checklist</div>
          <ul style="margin:8px 0 0;padding-left:18px;font-size:13px;color:var(--text-secondary);line-height:1.7;">
            <li>Minimum <strong>4.5:1</strong> WCAG AA contrast across all text & badges</li>
            <li>Keyboard-navigable modals, drawers & <code>Ctrl/Cmd + K</code> palette</li>
            <li>Tabular numerals (<code>tabular-nums</code>) for aligned financial scanning</li>
            <li>Dual color + text/icon cues (never color alone for overspend state)</li>
          </ul>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">04 · Spacing Grid (4px Base)</h2>
            <p class="card-subtitle">Consistent spatial rhythm creates calm editorial hierarchy.</p>
          </div>
        </div>
        <div style="display:flex;align-items:flex-end;gap:14px;flex-wrap:wrap;">
          ${[4, 8, 12, 16, 20, 24, 32, 40, 48].map(px => `
            <div style="text-align:center;">
              <div style="width:${px}px;height:${px}px;background:var(--accent-sage-soft);border:1px solid var(--accent-sage);border-radius:4px;margin:0 auto 6px;"></div>
              <div class="mono" style="font-size:10.5px;color:var(--text-secondary);">${px}px</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  };

  /* ------------------------------------------------------------
     8. EMBEDDED UI/UX CASE STUDY DECK
     ------------------------------------------------------------ */
  C.renderCaseStudy = function () {
    const cs = C.CASE_STUDY;

    return `
      <div class="cs-hero">
        <div class="card-eyebrow" style="color:rgba(248,247,244,0.6);">UI/UX Major Project · Complete Case Study</div>
        <h2>Cadence — Making personal finance calm & readable.</h2>
        <p style="max-width:62ch;opacity:0.84;font-size:15px;margin:0;">
          Students and young adults don't abandon budgeting apps because they hate saving—they leave because spreadsheets and noisy red dashboards trigger financial anxiety. Cadence reframes money around a single editorial daily pace metric.
        </p>
        <div class="cs-meta-grid">
          <div><span>Role</span>Lead Product & UX Designer</div>
          <div><span>Timeline</span>10 Weeks · Capstone</div>
          <div><span>Research Sample</span>Survey n=48 · 8 Interviews</div>
          <div><span>Final SUS Score</span>86 / 100 (Grade A)</div>
        </div>
      </div>

      <!-- Problem & HMW -->
      <div class="grid-2" style="margin-bottom:18px;">
        <div class="card">
          <div class="cs-section-num">01 / PROBLEM STATEMENT</div>
          <h3 class="serif" style="font-size:1.5rem;margin:0 0 8px;">Raw bank balances disguise true affordability.</h3>
          <p class="muted" style="font-size:13.5px;margin:0;">
            Checking accounts lump upcoming rent, subscriptions, and shared roommate bills together with disposable cash. Combined with jargon-heavy investing screens, first-time earners feel perpetually behind and abandon tracking tools within three weeks.
          </p>
        </div>
        <div class="card" style="background:var(--accent-sage-soft);border-color:var(--accent-sage-border);">
          <div class="cs-section-num">02 / HOW MIGHT WE</div>
          <h3 class="serif" style="font-size:1.5rem;margin:0 0 8px;color:var(--accent-sage);">Design for clarity over guilt?</h3>
          <p style="font-size:13.5px;margin:0;color:var(--text-primary);">
            “How might we help students and young adults know what they can safely spend <em>today</em>, build saving habits automatically, and grasp long-term investing without overwhelming dashboards or shame-based nudges?”
          </p>
        </div>
      </div>

      <!-- Quantitative Research -->
      <div class="card" style="margin-bottom:18px;">
        <div class="card-header">
          <div>
            <div class="cs-section-num">03 / USER RESEARCH SYNTHESIS</div>
            <h2 class="card-title">Key findings from student survey (n = 48) & interviews (n = 8)</h2>
          </div>
          <span class="badge">Ages 19–26</span>
        </div>
        <div class="grid-2" style="gap:16px 28px;">
          ${cs.researchStats.map(r => `
            <div>
              <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px;">
                <span style="font-weight:500;">${esc(r.label)}</span>
                <strong class="tabular">${r.pct}%</strong>
              </div>
              <div class="progress-track" style="height:9px;">
                <div class="progress-fill slate" style="width:${r.pct}%;"></div>
              </div>
              <div class="subtle" style="font-size:11px;margin-top:4px;">${esc(r.note)}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Personas -->
      <div class="grid-2" style="margin-bottom:18px;">
        <div class="card">
          <div class="cs-section-num">04 / PRIMARY PERSONA</div>
          <div class="persona-header">
            <div class="persona-avatar" style="background:var(--accent-sage-soft);color:var(--accent-sage);border:1px solid var(--accent-sage-border);">ML</div>
            <div>
              <h3 class="serif" style="font-size:1.35rem;margin:0;">Maya Lin, 22</h3>
              <div class="muted" style="font-size:12.5px;">Final-year UX Student · Part-time Intern ($2,450/mo)</div>
            </div>
          </div>
          <p style="font-style:italic;font-size:13px;color:var(--text-secondary);border-left:2px solid var(--accent-sage);padding-left:12px;margin:0 0 12px;">
            “I just want to glance at an app for 10 seconds and know if buying a latte puts my rent at risk.”
          </p>
          <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.6;">
            <strong>Goals:</strong> Build a 3-month buffer, save for Kyoto grad trip, stop doing roommate math in Notes.<br>
            <strong>Pain Points:</strong> Red overspend alerts trigger avoidance; hates manual CSV categorization.
          </div>
        </div>

        <div class="card">
          <div class="cs-section-num">04 / SECONDARY PERSONA</div>
          <div class="persona-header">
            <div class="persona-avatar" style="background:var(--accent-slate-soft);color:var(--accent-slate);border:1px solid var(--border-hairline);">AR</div>
            <div>
              <h3 class="serif" style="font-size:1.35rem;margin:0;">Arjun Rao, 24</h3>
              <div class="muted" style="font-size:12.5px;">Junior Frontend Engineer · First Full-Time Job</div>
            </div>
          </div>
          <p style="font-style:italic;font-size:13px;color:var(--text-secondary);border-left:2px solid var(--accent-slate);padding-left:12px;margin:0 0 12px;">
            “Investing apps look like airplane cockpits. I just want to see what $150/month becomes in ten years.”
          </p>
          <div style="font-size:12.5px;color:var(--text-secondary);line-height:1.6;">
            <strong>Goals:</strong> Start low-fee index investing safely, automate transfers on payday.<br>
            <strong>Pain Points:</strong> Overwhelmed by candlesticks & acronyms; keeps too much idle cash.
          </div>
        </div>
      </div>

      <!-- Core User Flow -->
      <div class="card" style="margin-bottom:18px;">
        <div class="cs-section-num">05 / PRIMARY USER FLOW</div>
        <h2 class="card-title" style="margin-bottom:10px;">Weekly Check-In & Expense Rebalancing Flow</h2>
        <div class="flow-strip">
          <div class="flow-node"><strong>1. Open Brief</strong>Glance Safe-to-Spend & daily pace</div>
          <span class="flow-arrow">→</span>
          <div class="flow-node"><strong>2. Notice Nudge</strong>Dining at 107% — brunch split pending</div>
          <span class="flow-arrow">→</span>
          <div class="flow-node"><strong>3. Log / Settle</strong>Record split or adjust slider +$20</div>
          <span class="flow-arrow">→</span>
          <div class="flow-node"><strong>4. Instant Sync</strong>Charts, KPIs & pace recalculate live</div>
          <span class="flow-arrow">→</span>
          <div class="flow-node" style="background:var(--accent-sage-soft);border-color:var(--accent-sage-border);"><strong>5. Calm Exit</strong>Confidence restored in &lt; 25 seconds</div>
        </div>
      </div>

      <!-- Usability Testing -->
      <div class="card" style="margin-bottom:18px;">
        <div class="card-header">
          <div>
            <div class="cs-section-num">06 / USABILITY TESTING (V1 → V2 ITERATION)</div>
            <h2 class="card-title">Task completion rate improved from 65% to 98% average</h2>
            <p class="card-subtitle">Moderated think-aloud sessions (n = 8 per round) comparing lo-fi wireframes vs hi-fi prototype.</p>
          </div>
          <span class="badge badge-sage">SUS: 64 → 86</span>
        </div>
        <div style="overflow-x:auto;">
          <table style="width:100%;border-collapse:collapse;font-size:13px;">
            <thead>
              <tr style="border-bottom:1px solid var(--border-hairline);text-align:left;color:var(--text-tertiary);font-size:11.5px;text-transform:uppercase;">
                <th style="padding:10px 8px;">Core Task</th>
                <th style="padding:10px 8px;">v1 Wireframe</th>
                <th style="padding:10px 8px;">v2 Hi-Fi</th>
                <th style="padding:10px 8px;">Avg Time (v2)</th>
              </tr>
            </thead>
            <tbody>
              ${cs.usabilityResults.map(u => `
                <tr style="border-bottom:1px solid var(--border-hairline);">
                  <td style="padding:11px 8px;font-weight:500;">${esc(u.task)}</td>
                  <td style="padding:11px 8px;" class="tabular muted">${u.v1}%</td>
                  <td style="padding:11px 8px;" class="tabular"><strong style="color:var(--accent-sage);">${u.v2}%</strong> <span class="badge badge-sage" style="margin-left:6px;">+${u.v2 - u.v1}%</span></td>
                  <td style="padding:11px 8px;" class="tabular muted">${esc(u.time)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:8px;">
        <button class="btn btn-primary" data-action="nav" data-route="overview">Explore Live Prototype ${C.icon('arrowRight', 15)}</button>
        <button class="btn btn-secondary" data-action="toggle-wireframe">${C.icon('layers', 15)} Inspect Lo-Fi Wireframe Mode</button>
        <button class="btn btn-secondary" data-action="open-onboarding">${C.icon('sparkle', 15)} Replay Onboarding Flow</button>
      </div>
    `;
  };
})(window.Cadence);
