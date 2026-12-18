/* ============================================================
   Cadence — App Router, Interactions, Modals & Command Palette
   ============================================================ */
window.Cadence = window.Cadence || {};

(function (C) {
  const esc = C.esc;

  const ROUTES = {
    overview:     { label: 'Overview',         icon: 'home',     group: 'Money',  render: () => C.renderOverview() },
    budgets:      { label: 'Budgets',          icon: 'wallet',   group: 'Money',  render: () => C.renderBudgets() },
    transactions: { label: 'Transactions',     icon: 'list',     group: 'Money',  render: () => C.renderTransactions() },
    goals:        { label: 'Goals & Vaults',   icon: 'target',   group: 'Future', render: () => C.renderGoals() },
    invest:       { label: 'Invest & Learn',   icon: 'trending', group: 'Future', render: () => C.renderInvest() },
    splits:       { label: 'Shared & Splits',  icon: 'users',    group: 'Future', render: () => C.renderSplits() },
    design:       { label: 'Design System',    icon: 'palette',  group: 'Project', render: () => C.renderDesignSystem() },
    casestudy:    { label: 'Case Study',       icon: 'book',     group: 'Project', render: () => C.renderCaseStudy() }
  };

  /* ------------------------------------------------------------
     Toast Feedback
     ------------------------------------------------------------ */
  C.toast = function (msg) {
    const box = document.getElementById('toast-container');
    if (!box) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `${C.icon('check', 15)}<span>${esc(msg)}</span>`;
    box.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 220ms ease';
      setTimeout(() => el.remove(), 240);
    }, 2600);
  };

  /* ------------------------------------------------------------
     Shell & View Rendering
     ------------------------------------------------------------ */
  function renderNav() {
    const m = C.getMetrics();
    const groups = ['Money', 'Future', 'Project'];
    const sidebar = document.getElementById('sidebar-nav');
    if (sidebar) {
      sidebar.innerHTML = groups.map(g => {
        const items = Object.entries(ROUTES).filter(([, r]) => r.group === g);
        return `
          <div class="nav-section-label">${g}</div>
          <div class="nav-list">
            ${items.map(([key, r]) => {
              let pill = '';
              if (key === 'budgets' && m.overBudgets.length > 0) {
                pill = `<span class="nav-pill warn">${m.overBudgets.length} over</span>`;
              } else if (key === 'splits' && C.state.data.splits.length > 0) {
                pill = `<span class="nav-pill">${C.state.data.splits.length}</span>`;
              }
              return `
                <button class="nav-item ${C.state.route === key ? 'active' : ''}" data-action="nav" data-route="${key}">
                  ${C.icon(r.icon, 17)}<span>${r.label}</span>${pill}
                </button>
              `;
            }).join('')}
          </div>
        `;
      }).join('');
    }

    const bottom = document.getElementById('bottom-nav');
    if (bottom) {
      const mobileKeys = ['overview', 'budgets', 'transactions', 'goals', 'casestudy'];
      bottom.innerHTML = mobileKeys.map(k => `
        <button class="${C.state.route === k ? 'active' : ''}" data-action="nav" data-route="${k}">
          ${C.icon(ROUTES[k].icon, 19)}
          <span>${k === 'casestudy' ? 'Study' : ROUTES[k].label.split(' ')[0]}</span>
        </button>
      `).join('');
    }
  }

  function renderNotifications() {
    const notifs = C.state.data.notifications;
    const unread = notifs.filter(n => !n.read).length;
    const dot = document.getElementById('notif-dot');
    if (dot) dot.style.display = unread > 0 ? 'block' : 'none';

    const list = document.getElementById('notif-list');
    if (list) {
      list.innerHTML = notifs.map(n => {
        const cls = n.type === 'alert' ? 'terracotta' : (n.type === 'sage' ? 'sage' : 'ochre');
        const ic = n.type === 'alert' ? 'alert' : (n.type === 'sage' ? 'sparkle' : 'calendar');
        return `
          <div class="notif-item" style="${n.read ? 'opacity:0.65;' : ''}">
            <div class="notif-icon badge-${cls}">${C.icon(ic, 14)}</div>
            <div style="flex:1;">
              <div style="font-weight:600;color:var(--text-primary);margin-bottom:2px;">${esc(n.title)}</div>
              <div class="muted" style="line-height:1.4;">${esc(n.body)}</div>
              <div class="subtle" style="font-size:10.5px;margin-top:4px;">${esc(n.time)}</div>
            </div>
          </div>
        `;
      }).join('');
    }
  }

  function syncEvalToolbar() {
    document.querySelectorAll('[data-eval-mode]').forEach(btn => {
      const mode = btn.getAttribute('data-eval-mode');
      const active = (mode === 'wireframe' && C.state.wireframe)
        || (mode === 'casestudy' && !C.state.wireframe && C.state.route === 'casestudy')
        || (mode === 'prototype' && !C.state.wireframe && C.state.route !== 'casestudy');
      btn.classList.toggle('active', active);
    });

    document.querySelectorAll('[data-device]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-device') === C.state.device);
    });

    const stage = document.getElementById('viewport-stage');
    if (stage) {
      stage.classList.remove('preview-active', 'preview-tablet', 'preview-mobile');
      if (C.state.device === 'tablet') {
        stage.classList.add('preview-active', 'preview-tablet');
      } else if (C.state.device === 'mobile') {
        stage.classList.add('preview-active', 'preview-mobile');
      }
    }

    document.body.classList.toggle('wireframe-mode', C.state.wireframe);
    document.documentElement.setAttribute('data-theme', C.state.theme);

    const themeIcon = document.getElementById('theme-toggle-btn');
    if (themeIcon) {
      themeIcon.innerHTML = C.icon(C.state.theme === 'dark' ? 'sun' : 'moon', 16);
    }
  }

  C.render = function () {
    const r = ROUTES[C.state.route] || ROUTES.overview;
    const crumb = document.getElementById('crumb-current');
    if (crumb) crumb.textContent = r.label;

    const main = document.getElementById('main-content');
    if (main) {
      main.innerHTML = `
        <div class="wireframe-banner">
          <span>[ LO-FI WIREFRAME MODE ] · Showing structural hierarchy &amp; spacing grid</span>
          <button class="btn btn-sm" style="border:1px solid #444;padding:3px 9px;" data-action="exit-wireframe">Exit Wireframe</button>
        </div>
        <div class="view-enter">${r.render()}</div>
      `;
    }

    renderNav();
    renderNotifications();
    syncEvalToolbar();
    bindViewInputs();
  };

  C.navigate = function (route) {
    if (!ROUTES[route]) return;
    C.state.route = route;
    C.render();
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  /* ------------------------------------------------------------
     Inline Input Bindings (Search, Sliders, Calculator)
     ------------------------------------------------------------ */
  function bindViewInputs() {
    // Transaction search & category filter
    const searchEl = document.getElementById('tx-search');
    if (searchEl) {
      searchEl.addEventListener('input', e => {
        C.state.txFilter.query = e.target.value;
        const pos = e.target.selectionStart;
        C.render();
        const next = document.getElementById('tx-search');
        if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch (_) {} }
      });
    }

    const catEl = document.getElementById('tx-cat-filter');
    if (catEl) {
      catEl.addEventListener('change', e => {
        C.state.txFilter.category = e.target.value;
        C.render();
      });
    }

    // Budget sliders (smooth live feedback + re-render on release)
    document.querySelectorAll('[data-budget-slider]').forEach(sl => {
      sl.addEventListener('input', e => {
        const id = e.target.getAttribute('data-budget-slider');
        const val = Number(e.target.value);
        const b = C.state.data.budgets.find(x => x.id === id);
        if (b) {
          b.limit = val;
          const lbl = document.querySelector(`[data-budget-val="${id}"]`);
          if (lbl) lbl.textContent = C.fmt(val, { decimals: 0 });
        }
      });
      sl.addEventListener('change', () => {
        C.saveState();
        C.render();
      });
    });

    // Invest compound calculator sliders
    const invM = document.getElementById('inv-monthly');
    const invY = document.getElementById('inv-years');
    const invR = document.getElementById('inv-rate');
    if (invM && invY && invR) {
      const updateCalc = () => {
        const inv = C.state.data.invest;
        inv.monthly = Number(invM.value);
        inv.years = Number(invY.value);
        inv.rate = Number(invR.value);

        document.getElementById('inv-monthly-val').textContent = C.fmt(inv.monthly, { decimals: 0 });
        document.getElementById('inv-years-val').textContent = `${inv.years} years`;
        document.getElementById('inv-rate-val').textContent = `${inv.rate}%`;

        const pts = C.computeCompoundSeries(inv.monthly, inv.years, inv.rate);
        const last = pts[pts.length - 1];
        document.getElementById('inv-chart-box').innerHTML = C.chartCompound(pts);
        document.getElementById('inv-total-label').textContent = C.fmt(last.balance, { decimals: 0 });
        document.getElementById('inv-bal-pill').textContent = C.fmt(last.balance, { decimals: 0 });
        document.getElementById('inv-con-pill').textContent = C.fmt(last.contributed, { decimals: 0 });
        document.getElementById('inv-grow-pill').textContent = C.fmt(last.growth, { decimals: 0 });
        C.saveState();
      };
      invM.addEventListener('input', updateCalc);
      invY.addEventListener('input', updateCalc);
      invR.addEventListener('input', updateCalc);
    }
  }

  /* ------------------------------------------------------------
     Modal / Drawer Helper
     ------------------------------------------------------------ */
  function openOverlay(html, opts) {
    const ov = document.getElementById('modal-overlay');
    if (!ov) return;
    ov.classList.toggle('drawer-mode', !!(opts && opts.drawer));
    ov.innerHTML = html;
    requestAnimationFrame(() => ov.classList.add('open'));
  }

  function closeOverlay() {
    const ov = document.getElementById('modal-overlay');
    if (!ov) return;
    ov.classList.remove('open');
    setTimeout(() => { ov.innerHTML = ''; ov.classList.remove('drawer-mode'); }, 220);
  }

  /* Add Transaction Modal */
  function openAddTxModal() {
    const cats = Object.keys(C.CATEGORIES).filter(c => c !== 'Savings');
    openOverlay(`
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="tx-modal-title">
        <div class="modal-head">
          <div>
            <h3 id="tx-modal-title">Log Transaction</h3>
            <div class="card-subtitle">Updates Safe-to-Spend, charts &amp; envelopes instantly.</div>
          </div>
          <button class="btn-icon" data-action="close-modal" aria-label="Close">${C.icon('close', 18)}</button>
        </div>
        <form id="add-tx-form">
          <div class="modal-body">
            <div class="field">
              <label>Merchant or description</label>
              <input class="input" name="merchant" required placeholder="e.g. Trader Joe’s Market"/>
            </div>
            <div class="field-row">
              <div class="field">
                <label>Amount ($)</label>
                <input class="input tabular" name="amount" type="number" step="0.01" min="0.01" required placeholder="24.50"/>
              </div>
              <div class="field">
                <label>Type</label>
                <select class="select" name="type">
                  <option value="expense">Expense (−)</option>
                  <option value="income">Income (+)</option>
                </select>
              </div>
            </div>
            <div class="field-row">
              <div class="field">
                <label>Category</label>
                <select class="select" name="category">
                  ${cats.map(c => `<option value="${esc(c)}" ${c === 'Dining' ? 'selected' : ''}>${esc(c)}</option>`).join('')}
                </select>
              </div>
              <div class="field">
                <label>Account</label>
                <select class="select" name="account">
                  <option>Credit Card</option>
                  <option>Debit Card</option>
                  <option>Checking</option>
                </select>
              </div>
            </div>
            <div class="field-row">
              <div class="field">
                <label>Date</label>
                <input class="input" name="date" type="date" value="2026-12-19" required/>
              </div>
              <div class="field" style="justify-content:center;padding-top:16px;">
                <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
                  <input type="checkbox" name="recurring"/> Mark as recurring
                </label>
              </div>
            </div>
            <div class="field" style="margin-bottom:0;">
              <label>Note (optional)</label>
              <input class="input" name="note" placeholder="Coffee with studio group..."/>
            </div>
          </div>
          <div class="modal-foot">
            <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
            <button type="submit" class="btn btn-primary">${C.icon('plus', 15)} Save transaction</button>
          </div>
        </form>
      </div>
    `);
  }

  /* Transaction Detail Drawer */
  function openTxDrawer(id) {
    const tx = C.state.data.transactions.find(t => t.id === id);
    if (!tx) return;
    const cat = C.CATEGORIES[tx.category] || { icon: 'bag', color: 'slate' };
    openOverlay(`
      <aside class="drawer" role="dialog" aria-modal="true" aria-label="Transaction details">
        <div class="modal-head">
          <div style="display:flex;align-items:center;gap:10px;">
            <div class="tx-icon badge-${cat.color}">${C.icon(cat.icon, 16)}</div>
            <div>
              <h3 style="font-size:1.25rem;">${esc(tx.merchant)}</h3>
              <div class="card-subtitle">${C.fmtDate(tx.date)} · ${esc(tx.account)}</div>
            </div>
          </div>
          <button class="btn-icon" data-action="close-modal" aria-label="Close">${C.icon('close', 18)}</button>
        </div>
        <div class="drawer-body">
          <div style="padding:18px;background:var(--bg-subtle);border-radius:12px;text-align:center;margin-bottom:20px;">
            <div class="card-eyebrow" style="margin-bottom:4px;">${tx.amount >= 0 ? 'Incoming Credit' : 'Cleared Expense'}</div>
            <div class="serif tabular" style="font-size:2.4rem;color:${tx.amount >= 0 ? 'var(--accent-sage)' : 'var(--text-primary)'};">${C.fmt(tx.amount, { plus: true })}</div>
            <span class="badge badge-${cat.color}" style="margin-top:8px;">${esc(tx.category)}</span>
          </div>

          <div class="field">
            <label>Category</label>
            <select class="select" id="drawer-cat-select" data-id="${esc(tx.id)}">
              ${Object.keys(C.CATEGORIES).filter(c => c !== 'Savings').map(c => `<option value="${esc(c)}" ${tx.category === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
            </select>
          </div>

          <div class="field">
            <label>Personal note</label>
            <textarea class="textarea" id="drawer-note-input" data-id="${esc(tx.id)}">${esc(tx.note || '')}</textarea>
          </div>

          <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 0;border-top:1px solid var(--border-hairline);border-bottom:1px solid var(--border-hairline);font-size:13px;">
            <span>Recurring transaction</span>
            <span class="badge">${tx.recurring ? 'Yes · Monthly' : 'One-time'}</span>
          </div>

          ${tx.amount < 0 ? `
            <div style="margin-top:16px;">
              <button class="btn btn-secondary" style="width:100%;" data-action="quick-split-tx" data-id="${esc(tx.id)}">
                ${C.icon('users', 15)} Split this expense in half (${C.fmt(Math.abs(tx.amount) / 2)})
              </button>
            </div>
          ` : ''}
        </div>
        <div class="modal-foot" style="justify-content:space-between;">
          <button class="btn btn-danger btn-sm" data-action="delete-tx" data-id="${esc(tx.id)}">${C.icon('trash', 14)} Delete</button>
          <button class="btn btn-primary btn-sm" data-action="save-tx-drawer" data-id="${esc(tx.id)}">Save changes</button>
        </div>
      </aside>
    `, { drawer: true });
  }

  /* Add Goal Modal */
  function openAddGoalModal() {
    openOverlay(`
      <div class="modal" role="dialog" aria-modal="true">
        <div class="modal-head">
          <h3>Create Savings Vault</h3>
          <button class="btn-icon" data-action="close-modal">${C.icon('close', 18)}</button>
        </div>
        <form id="add-goal-form">
          <div class="modal-body">
            <div class="field">
              <label>Vault name</label>
              <input class="input" name="name" required placeholder="e.g. Summer Studio Camera"/>
            </div>
            <div class="field-row">
              <div class="field">
                <label>Target amount ($)</label>
                <input class="input tabular" name="target" type="number" min="50" step="10" required placeholder="1200"/>
              </div>
              <div class="field">
                <label>Starting deposit ($)</label>
                <input class="input tabular" name="current" type="number" min="0" step="10" value="100"/>
              </div>
            </div>
            <div class="field-row">
              <div class="field">
                <label>Monthly auto-save ($)</label>
                <input class="input tabular" name="monthlyAuto" type="number" min="10" step="10" value="100"/>
              </div>
              <div class="field">
                <label>Target date</label>
                <input class="input" name="targetDate" placeholder="Aug 2027" value="Aug 2027"/>
              </div>
            </div>
            <div class="field" style="margin-bottom:0;">
              <label>Short motivation</label>
              <input class="input" name="desc" placeholder="Why this matters to you..."/>
            </div>
          </div>
          <div class="modal-foot">
            <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
            <button type="submit" class="btn btn-primary">Create vault</button>
          </div>
        </form>
      </div>
    `);
  }

  /* Contribute to Goal Modal */
  function openContributeModal(goalId) {
    const g = C.state.data.goals.find(x => x.id === goalId);
    if (!g) return;
    openOverlay(`
      <div class="modal" role="dialog" aria-modal="true">
        <div class="modal-head">
          <div>
            <h3>Add to ${esc(g.name)}</h3>
            <div class="card-subtitle">${C.fmt(g.current, { decimals: 0 })} saved of ${C.fmt(g.target, { decimals: 0 })}</div>
          </div>
          <button class="btn-icon" data-action="close-modal">${C.icon('close', 18)}</button>
        </div>
        <form id="contribute-form" data-id="${esc(g.id)}">
          <div class="modal-body">
            <div class="field">
              <label>Contribution amount ($)</label>
              <input class="input tabular" name="amount" type="number" min="1" step="1" value="50" required/>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${[25, 50, 100, 200].map(a => `<button type="button" class="btn btn-secondary btn-sm" data-quick-amt="${a}">+$${a}</button>`).join('')}
            </div>
          </div>
          <div class="modal-foot">
            <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
            <button type="submit" class="btn btn-sage">Confirm transfer</button>
          </div>
        </form>
      </div>
    `);
  }

  /* Split a Bill Modal */
  function openAddSplitModal() {
    openOverlay(`
      <div class="modal" role="dialog" aria-modal="true">
        <div class="modal-head">
          <h3>Split a Shared Bill</h3>
          <button class="btn-icon" data-action="close-modal">${C.icon('close', 18)}</button>
        </div>
        <form id="add-split-form">
          <div class="modal-body">
            <div class="field">
              <label>Expense description</label>
              <input class="input" name="title" required placeholder="e.g. Trader Joe’s Groceries"/>
            </div>
            <div class="field-row">
              <div class="field">
                <label>Total bill ($)</label>
                <input class="input tabular" name="total" type="number" min="1" step="0.01" required placeholder="60.00"/>
              </div>
              <div class="field">
                <label>Split between (# people)</label>
                <input class="input tabular" name="people" type="number" min="2" max="12" value="2" required/>
              </div>
            </div>
            <div class="field-row">
              <div class="field">
                <label>With whom?</label>
                <input class="input" name="person" required placeholder="Priya K."/>
              </div>
              <div class="field">
                <label>Who paid?</label>
                <select class="select" name="payer">
                  <option value="you">I paid (they owe me)</option>
                  <option value="them">They paid (I owe them)</option>
                </select>
              </div>
            </div>
          </div>
          <div class="modal-foot">
            <button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button>
            <button type="submit" class="btn btn-primary">Add split</button>
          </div>
        </form>
      </div>
    `);
  }

  /* Guide Reader Modal */
  function openGuideModal(id) {
    const g = C.MONEY_GUIDES.find(x => x.id === id);
    if (!g) return;
    openOverlay(`
      <div class="modal modal-lg" role="dialog" aria-modal="true">
        <div class="modal-head">
          <div>
            <span class="badge badge-slate" style="margin-bottom:6px;">${esc(g.tag)} · ${esc(g.readTime)}</span>
            <h3>${esc(g.title)}</h3>
          </div>
          <button class="btn-icon" data-action="close-modal">${C.icon('close', 18)}</button>
        </div>
        <div class="modal-body" style="font-size:15px;line-height:1.72;color:var(--text-secondary);">
          <p class="serif" style="font-size:1.18rem;color:var(--text-primary);margin-top:0;">${esc(g.summary)}</p>
          <hr class="hairline"/>
          ${g.body.map(p => `<p>${esc(p)}</p>`).join('')}
        </div>
        <div class="modal-foot">
          <button class="btn btn-primary" data-action="close-modal">Done reading</button>
        </div>
      </div>
    `);
  }

  /* Interactive 3-Step Onboarding Modal (For Evaluator Demo) */
  let onboardStep = 1;
  let onboardGoal = 'Build a calm 3-month emergency buffer';
  function openOnboardingModal(step) {
    onboardStep = step || 1;
    let body = '';
    if (onboardStep === 1) {
      body = `
        <div class="card-eyebrow">Welcome to Cadence · Step 1 of 3</div>
        <h3 class="serif" style="font-size:1.7rem;margin:4px 0 8px;">Money should feel quiet, not noisy.</h3>
        <p class="muted" style="font-size:14px;margin:0 0 18px;">Instead of bombarding you with red alerts and 25 pie charts, Cadence centers on one honest metric: what is <strong>safe to spend today</strong>.</p>
        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;">
          <div style="padding:12px;background:var(--bg-subtle);border-radius:10px;font-size:12px;"><strong>1. Separate</strong><div class="muted" style="margin-top:4px;">Bills stay untouched automatically.</div></div>
          <div style="padding:12px;background:var(--bg-subtle);border-radius:10px;font-size:12px;"><strong>2. Pace</strong><div class="muted" style="margin-top:4px;">Check one daily rhythm number.</div></div>
          <div style="padding:12px;background:var(--bg-subtle);border-radius:10px;font-size:12px;"><strong>3. Grow</strong><div class="muted" style="margin-top:4px;">Automate small vaults &amp; index plans.</div></div>
        </div>
      `;
    } else if (onboardStep === 2) {
      const choices = [
        'Build a calm 3-month emergency buffer',
        'Stop accidentally spending rent & bill money',
        'Start investing $75–$150/mo without jargon',
        'Split rent and groceries cleanly with roommates'
      ];
      body = `
        <div class="card-eyebrow">Personalize Focus · Step 2 of 3</div>
        <h3 class="serif" style="font-size:1.6rem;margin:4px 0 14px;">What matters most this semester?</h3>
        <div class="stack-16" style="gap:8px;">
          ${choices.map(c => `
            <button type="button" class="onboarding-choice ${onboardGoal === c ? 'selected' : ''}" data-onboard-goal="${esc(c)}">
              <span style="margin-top:2px;color:var(--accent-sage);">${C.icon(onboardGoal === c ? 'check' : 'target', 16)}</span>
              <span style="font-size:13.5px;font-weight:500;">${esc(c)}</span>
            </button>
          `).join('')}
        </div>
      `;
    } else {
      body = `
        <div class="card-eyebrow">Baseline Rhythm · Step 3 of 3</div>
        <h3 class="serif" style="font-size:1.6rem;margin:4px 0 10px;">Set your monthly take-home income</h3>
        <p class="muted" style="font-size:13.5px;margin:0 0 14px;">You can tweak this anytime from Budgets. Cadence uses it to calculate your safe daily pace.</p>
        <div class="field">
          <label>Monthly income ($)</label>
          <input class="input tabular" id="onboard-income" type="number" min="200" step="50" value="${C.state.data.user.monthlyIncome}"/>
        </div>
      `;
    }

    openOverlay(`
      <div class="modal" role="dialog" aria-modal="true">
        <div class="modal-head" style="border-bottom:none;padding-bottom:6px;">
          <div class="step-dots">
            <span class="step-dot ${onboardStep === 1 ? 'active' : ''}"></span>
            <span class="step-dot ${onboardStep === 2 ? 'active' : ''}"></span>
            <span class="step-dot ${onboardStep === 3 ? 'active' : ''}"></span>
          </div>
          <button class="btn-icon" data-action="close-modal">${C.icon('close', 18)}</button>
        </div>
        <div class="modal-body" style="padding-top:8px;">${body}</div>
        <div class="modal-foot" style="justify-content:space-between;">
          ${onboardStep > 1
            ? `<button class="btn btn-ghost" data-action="onboard-step" data-step="${onboardStep - 1}">Back</button>`
            : `<button class="btn btn-ghost" data-action="close-modal">Skip</button>`}
          ${onboardStep < 3
            ? `<button class="btn btn-primary" data-action="onboard-step" data-step="${onboardStep + 1}">Continue ${C.icon('arrowRight', 14)}</button>`
            : `<button class="btn btn-sage" data-action="finish-onboarding">Launch Cadence ${C.icon('check', 14)}</button>`}
        </div>
      </div>
    `);
  }

  /* Command Palette (Ctrl/Cmd + K) */
  function openCommandPalette() {
    const items = [
      ...Object.entries(ROUTES).map(([k, r]) => ({ label: `Go to ${r.label}`, hint: r.group, icon: r.icon, action: () => C.navigate(k) })),
      { label: 'Log a new expense or income', hint: 'Quick add', icon: 'plus', action: openAddTxModal },
      { label: 'Toggle Wireframe Mode', hint: 'Lo-Fi / Hi-Fi', icon: 'layers', action: () => { C.state.wireframe = !C.state.wireframe; C.render(); C.toast(C.state.wireframe ? 'Lo-Fi Wireframe Mode enabled' : 'Hi-Fi Prototype restored'); } },
      { label: 'Switch Light / Dark Editorial Theme', hint: 'Theme', icon: 'moon', action: () => { C.state.theme = C.state.theme === 'dark' ? 'light' : 'dark'; C.render(); } },
      { label: 'Replay 3-step Onboarding Tour', hint: 'UX Demo', icon: 'sparkle', action: () => openOnboardingModal(1) },
      { label: 'Reset Demo Data', hint: 'Restore defaults', icon: 'refresh', action: () => { C.resetDemoData(); C.render(); C.toast('Demo data restored to defaults'); } }
    ];

    openOverlay(`
      <div class="modal cmd-modal" role="dialog" aria-modal="true" aria-label="Command palette">
        <div class="cmd-input-wrap">
          ${C.icon('search', 17)}
          <input class="cmd-input" id="cmd-input" placeholder="Jump to view or run an action..." autocomplete="off"/>
          <span class="kbd">ESC</span>
        </div>
        <div class="cmd-list" id="cmd-list"></div>
      </div>
    `);

    const renderList = q => {
      const filtered = items.filter(i => i.label.toLowerCase().includes(q.toLowerCase()));
      const listEl = document.getElementById('cmd-list');
      if (!listEl) return;
      listEl.innerHTML = filtered.map((it, idx) => `
        <button class="cmd-item" data-cmd-idx="${idx}">
          ${C.icon(it.icon, 16)}<span>${esc(it.label)}</span><span class="cmd-hint">${esc(it.hint)}</span>
        </button>
      `).join('') || `<div class="empty-state" style="padding:20px;">No matching commands</div>`;
      listEl.querySelectorAll('[data-cmd-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          const picked = filtered[Number(btn.getAttribute('data-cmd-idx'))];
          closeOverlay();
          if (picked) picked.action();
        });
      });
    };
    renderList('');
    const inp = document.getElementById('cmd-input');
    if (inp) {
      inp.focus();
      inp.addEventListener('input', e => renderList(e.target.value));
    }
  }

  /* CSV Export */
  function exportCSV() {
    const rows = [['Date', 'Merchant', 'Category', 'Account', 'Amount', 'Recurring', 'Note']];
    C.state.data.transactions.forEach(t => {
      rows.push([t.date, `"${t.merchant.replace(/"/g, '""')}"`, t.category, t.account, t.amount.toFixed(2), t.recurring ? 'Yes' : 'No', `"${(t.note || '').replace(/"/g, '""')}"`]);
    });
    const blob = new Blob([rows.map(r => r.join(',')).join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'cadence-transactions-dec-2026.csv';
    a.click();
    URL.revokeObjectURL(url);
    C.toast('Exported transactions CSV');
  }

  /* ------------------------------------------------------------
     Global Click & Form Event Delegation
     ------------------------------------------------------------ */
  document.addEventListener('click', e => {
    // Close notifications popover when clicking outside
    const pop = document.getElementById('notif-popover');
    if (pop && pop.classList.contains('open') && !e.target.closest('.popover-anchor')) {
      pop.classList.remove('open');
    }

    // Eval toolbar mode switcher
    const evalBtn = e.target.closest('[data-eval-mode]');
    if (evalBtn) {
      const m = evalBtn.getAttribute('data-eval-mode');
      if (m === 'wireframe') {
        C.state.wireframe = true;
        C.toast('Wireframe mode active');
      } else if (m === 'casestudy') {
        C.state.wireframe = false;
        C.state.route = 'casestudy';
      } else {
        C.state.wireframe = false;
        if (C.state.route === 'casestudy') C.state.route = 'overview';
      }
      C.render();
      return;
    }

    // Device preview switcher
    const devBtn = e.target.closest('[data-device]');
    if (devBtn) {
      C.state.device = devBtn.getAttribute('data-device');
      syncEvalToolbar();
      return;
    }

    // Quick amount chip inside Contribute modal
    const qAmt = e.target.closest('[data-quick-amt]');
    if (qAmt) {
      const form = document.getElementById('contribute-form');
      if (form) form.querySelector('[name="amount"]').value = qAmt.getAttribute('data-quick-amt');
      return;
    }

    // Onboarding goal choice
    const obGoal = e.target.closest('[data-onboard-goal]');
    if (obGoal) {
      onboardGoal = obGoal.getAttribute('data-onboard-goal');
      openOnboardingModal(2);
      return;
    }

    // Click backdrop to close modal
    if (e.target.id === 'modal-overlay') {
      closeOverlay();
      return;
    }

    const act = e.target.closest('[data-action]');
    if (!act) return;
    const action = act.getAttribute('data-action');
    const id = act.getAttribute('data-id');

    switch (action) {
      case 'nav':
        C.navigate(act.getAttribute('data-route'));
        break;
      case 'toggle-theme':
        C.state.theme = C.state.theme === 'dark' ? 'light' : 'dark';
        C.render();
        break;
      case 'toggle-wireframe':
        C.state.wireframe = !C.state.wireframe;
        C.render();
        C.toast(C.state.wireframe ? 'Lo-Fi Wireframe Mode on' : 'Hi-Fi UI restored');
        break;
      case 'exit-wireframe':
        C.state.wireframe = false;
        C.render();
        break;
      case 'toggle-notif': {
        const p = document.getElementById('notif-popover');
        if (p) {
          p.classList.toggle('open');
          if (p.classList.contains('open')) {
            C.state.data.notifications.forEach(n => n.read = true);
            C.saveState();
            renderNotifications();
          }
        }
        break;
      }
      case 'open-cmd':
        openCommandPalette();
        break;
      case 'close-modal':
        closeOverlay();
        break;
      case 'open-add-tx':
        openAddTxModal();
        break;
      case 'open-tx':
        openTxDrawer(id);
        break;
      case 'delete-tx':
        C.state.data.transactions = C.state.data.transactions.filter(t => t.id !== id);
        C.saveState();
        closeOverlay();
        C.render();
        C.toast('Transaction removed');
        break;
      case 'save-tx-drawer': {
        const tx = C.state.data.transactions.find(t => t.id === id);
        if (tx) {
          tx.category = document.getElementById('drawer-cat-select').value;
          tx.note = document.getElementById('drawer-note-input').value.trim();
          C.saveState();
          C.render();
          C.toast('Transaction updated');
        }
        closeOverlay();
        break;
      }
      case 'quick-split-tx': {
        const tx = C.state.data.transactions.find(t => t.id === id);
        if (tx) {
          const half = Math.abs(tx.amount) / 2;
          C.state.data.splits.unshift({
            id: 'sp-' + Date.now(),
            title: tx.merchant,
            total: Math.abs(tx.amount),
            yourShare: half,
            balance: half,
            person: 'Roommate',
            status: 'owed',
            date: C.fmtDate(tx.date)
          });
          C.saveState();
          closeOverlay();
          C.navigate('splits');
          C.toast(`Added ${C.fmt(half)} split request`);
        }
        break;
      }
      case 'toggle-bill': {
        const b = C.state.data.upcomingBills.find(x => x.id === id);
        if (b) {
          b.paid = !b.paid;
          C.saveState();
          C.render();
          C.toast(b.paid ? `${b.name} marked paid` : `${b.name} moved back to upcoming`);
        }
        break;
      }
      case 'auto-balance': {
        const m = C.getMetrics();
        C.state.data.budgets.forEach(b => {
          const spent = m.spentByCat[b.category] || 0;
          if (spent > b.limit) b.limit = Math.ceil((spent + 15) / 10) * 10;
        });
        C.saveState();
        C.render();
        C.toast('Envelopes smoothly balanced to current pace');
        break;
      }
      case 'set-tx-type':
        C.state.txFilter.type = act.getAttribute('data-type');
        C.render();
        break;
      case 'clear-tx-filter':
        C.state.txFilter = { query: '', category: 'All', type: 'All' };
        C.render();
        break;
      case 'export-csv':
        exportCSV();
        break;
      case 'open-add-goal':
        openAddGoalModal();
        break;
      case 'open-contribute':
        openContributeModal(id);
        break;
      case 'set-risk': {
        const prof = act.getAttribute('data-profile');
        C.state.data.invest.profile = prof;
        C.state.data.invest.rate = C.RISK_PROFILES[prof].expectedRate;
        C.saveState();
        C.render();
        break;
      }
      case 'open-guide':
        openGuideModal(id);
        break;
      case 'open-add-split':
        openAddSplitModal();
        break;
      case 'set-split-filter':
        C.state.splitFilter = act.getAttribute('data-filter');
        C.render();
        break;
      case 'settle-split':
        C.state.data.splits = C.state.data.splits.filter(s => s.id !== id);
        C.saveState();
        C.render();
        C.toast('Split settled & cleared');
        break;
      case 'copy-hex': {
        const hex = act.getAttribute('data-hex');
        if (navigator.clipboard) navigator.clipboard.writeText(hex).catch(() => {});
        C.toast(`Copied ${hex} to clipboard`);
        break;
      }
      case 'open-onboarding':
        openOnboardingModal(1);
        break;
      case 'onboard-step':
        openOnboardingModal(Number(act.getAttribute('data-step')));
        break;
      case 'finish-onboarding': {
        const incEl = document.getElementById('onboard-income');
        if (incEl && Number(incEl.value) >= 200) {
          C.state.data.user.monthlyIncome = Number(incEl.value);
        }
        C.state.data.user.focusGoal = onboardGoal;
        C.saveState();
        closeOverlay();
        C.navigate('overview');
        C.toast('Onboarding saved — welcome to Cadence!');
        break;
      }
      case 'reset-demo':
        C.resetDemoData();
        C.render();
        C.toast('Demo data restored');
        break;
    }
  });

  /* Toggle round-up checkbox */
  document.addEventListener('change', e => {
    if (e.target.matches('[data-action="toggle-roundup"]')) {
      const g = C.state.data.goals.find(x => x.id === e.target.getAttribute('data-id'));
      if (g) {
        g.roundUp = e.target.checked;
        C.saveState();
        C.render();
        C.toast(`Round-ups ${g.roundUp ? 'enabled' : 'paused'} for ${g.name}`);
      }
    }
  });

  /* Form Submissions */
  document.addEventListener('submit', e => {
    if (e.target.id === 'add-tx-form') {
      e.preventDefault();
      const fd = new FormData(e.target);
      const rawAmt = Math.abs(Number(fd.get('amount')));
      const isInc = fd.get('type') === 'income';
      C.state.data.transactions.unshift({
        id: 'tx-' + Date.now(),
        merchant: String(fd.get('merchant')).trim(),
        category: isInc ? 'Income' : String(fd.get('category')),
        amount: isInc ? rawAmt : -rawAmt,
        date: String(fd.get('date')),
        account: String(fd.get('account')),
        recurring: !!fd.get('recurring'),
        note: String(fd.get('note') || '').trim()
      });
      C.saveState();
      closeOverlay();
      C.render();
      C.toast(isInc ? `Added +${C.fmt(rawAmt)} income` : `Logged ${C.fmt(rawAmt)} expense`);
    } else if (e.target.id === 'add-goal-form') {
      e.preventDefault();
      const fd = new FormData(e.target);
      const palette = ['#1F5E4B', '#355070', '#6C4D6E', '#9A6B1E', '#B64B38'];
      C.state.data.goals.push({
        id: 'g-' + Date.now(),
        name: String(fd.get('name')).trim(),
        target: Number(fd.get('target')),
        current: Number(fd.get('current') || 0),
        monthlyAuto: Number(fd.get('monthlyAuto') || 50),
        targetDate: String(fd.get('targetDate') || 'Dec 2027'),
        roundUp: true,
        color: palette[C.state.data.goals.length % palette.length],
        desc: String(fd.get('desc') || 'Custom savings vault').trim()
      });
      C.saveState();
      closeOverlay();
      C.render();
      C.toast('New savings vault created');
    } else if (e.target.id === 'contribute-form') {
      e.preventDefault();
      const gid = e.target.getAttribute('data-id');
      const amt = Number(new FormData(e.target).get('amount'));
      const g = C.state.data.goals.find(x => x.id === gid);
      if (g && amt > 0) {
        g.current += amt;
        C.saveState();
        closeOverlay();
        C.render();
        C.toast(`Added ${C.fmt(amt, { decimals: 0 })} to ${g.name}`);
      }
    } else if (e.target.id === 'add-split-form') {
      e.preventDefault();
      const fd = new FormData(e.target);
      const total = Number(fd.get('total'));
      const people = Math.max(2, Number(fd.get('people')));
      const share = total / people;
      const youPaid = fd.get('payer') === 'you';
      const balance = youPaid ? total - share : -share;
      C.state.data.splits.unshift({
        id: 'sp-' + Date.now(),
        title: String(fd.get('title')).trim(),
        total,
        yourShare: share,
        balance,
        person: String(fd.get('person')).trim(),
        status: youPaid ? 'owed' : 'owe',
        date: 'Dec 19'
      });
      C.saveState();
      closeOverlay();
      C.render();
      C.toast('Shared bill added');
    }
  });

  /* Keyboard Shortcuts */
  document.addEventListener('keydown', e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openCommandPalette();
    } else if (e.key === 'Escape') {
      closeOverlay();
      const pop = document.getElementById('notif-popover');
      if (pop) pop.classList.remove('open');
    }
  });

  /* Boot */
  document.addEventListener('DOMContentLoaded', () => {
    C.render();
  });
})(window.Cadence);
