/* ============================================================
   Cadence — Core Finance Views
   Overview · Budgets & Envelopes · Transactions · Goals & Vaults
   ============================================================ */
window.Cadence = window.Cadence || {};

(function (C) {
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  C.esc = esc;

  function txRowHtml(tx) {
    const cat = C.CATEGORIES[tx.category] || { icon: 'bag', color: 'slate' };
    const isInc = tx.amount >= 0;
    return `
      <div class="tx-row" data-action="open-tx" data-id="${esc(tx.id)}" role="button" tabindex="0">
        <div class="tx-icon badge-${cat.color}">${C.icon(cat.icon, 16)}</div>
        <div style="min-width:0;">
          <div class="tx-merchant">${esc(tx.merchant)}</div>
          <div class="tx-meta">${esc(tx.account)}${tx.recurring ? ' · Recurring' : ''}</div>
        </div>
        <div class="tx-col-hide"><span class="badge badge-${cat.color}">${esc(tx.category)}</span></div>
        <div class="tx-col-hide muted" style="font-size:12.5px;">${C.fmtDate(tx.date)}</div>
        <div class="tx-amt ${isInc ? 'income' : 'expense'}">${C.fmt(tx.amount, { plus: true })}</div>
      </div>
    `;
  }

  /* ------------------------------------------------------------
     1. OVERVIEW DASHBOARD
     ------------------------------------------------------------ */
  C.renderOverview = function () {
    const d = C.state.data;
    const m = C.getMetrics();
    const recent = [...d.transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
    const topBudgets = d.budgets.slice(0, 4);

    // Update final week bar dynamically with latest spending delta
    const baseSpent = C.INITIAL_DATA.transactions.filter(t => t.amount < 0).reduce((s, t) => s + Math.abs(t.amount), 0);
    const deltaSpent = m.spending - baseSpent;
    const velocity = d.weeklyVelocity.map((w, i) =>
      i === d.weeklyVelocity.length - 1
        ? { ...w, spent: Math.max(0, Math.round(w.spent + deltaSpent)) }
        : w
    );

    const overNote = m.overBudgets.length > 0
      ? `One quiet nudge: ${m.overBudgets[0].category} is ${C.fmt((m.spentByCat[m.overBudgets[0].category] || 0) - m.overBudgets[0].limit)} over pace.`
      : `Every spending envelope is currently inside its monthly limit.`;

    return `
      <div class="page-header">
        <div>
          <div class="card-eyebrow">Saturday · December 19, 2026</div>
          <h1>Good morning, ${esc(d.user.name.split(' ')[0])}.</h1>
          <p>You have <strong>${m.daysLeft} days</strong> left this month. Spending is calm and predictable—${m.savingsRate >= 0 ? `you're on track to keep ${m.savingsRate}% of your income.` : `let's rebalance two envelopes.`}</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-secondary" data-action="nav" data-route="budgets">${C.icon('wallet', 15)} Rebalance</button>
          <button class="btn btn-primary" data-action="open-add-tx">${C.icon('plus', 15)} Log expense</button>
        </div>
      </div>

      <!-- Hero Grid: Safe-to-Spend + Editorial Brief -->
      <div class="hero-grid">
        <div class="card hero-card">
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <span class="card-eyebrow" style="margin:0;">Safe to spend · after bills</span>
              <span class="badge ${m.dailyPace >= 30 ? 'badge-sage' : 'badge-ochre'}">
                ${C.fmt(m.dailyPace, { decimals: 0 })} / day pace
              </span>
            </div>
            <div class="hero-metric tabular">${C.fmt(m.safeToSpend)}</div>
            <div class="hero-meta-row">
              <span>${C.fmt(m.unpaidBills)} reserved for upcoming bills</span>
              <span aria-hidden="true">·</span>
              <span>Next payday: <strong>${esc(d.user.paydayLabel)}</strong></span>
            </div>
          </div>

          <div class="hero-chart-wrap">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;font-size:12px;">
              <span style="font-weight:600;">Weekly spending velocity</span>
              <span class="subtle" style="font-size:11px;">Dashed line = target pace</span>
            </div>
            ${C.chartVelocity(velocity)}
          </div>
        </div>

        <div class="brief-card">
          <div>
            <div class="card-eyebrow">Weekly Editorial Brief</div>
            <div class="brief-quote">${esc(overNote)}</div>
            <div class="brief-list">
              <div class="brief-row">
                <span style="opacity:0.75;">Net roommate splits owed to you</span>
                <strong class="tabular">${C.fmt(m.netSplits, { plus: true })}</strong>
              </div>
              <div class="brief-row">
                <span style="opacity:0.75;">Active savings & vaults</span>
                <strong class="tabular">${C.fmt(m.totalSaved, { decimals: 0 })}</strong>
              </div>
              <div class="brief-row">
                <span style="opacity:0.75;">Projected Emergency Buffer ETA</span>
                <strong>May 2027</strong>
              </div>
            </div>
          </div>
          <button class="brief-btn" data-action="nav" data-route="splits">
            Settle ${C.fmt(m.netSplits)} in splits ${C.icon('arrowRight', 14)}
          </button>
        </div>
      </div>

      <!-- 4 KPI Strip -->
      <div class="grid-4" style="margin-bottom:16px;">
        <div class="kpi-card">
          <div class="kpi-label"><span>December Income</span> ${C.icon('arrowDown', 14)}</div>
          <div class="kpi-value tabular">${C.fmt(m.income, { decimals: 0 })}</div>
          <div class="kpi-delta up">2 internship deposits</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label"><span>Spent So Far</span> ${C.icon('arrowUp', 14)}</div>
          <div class="kpi-value tabular">${C.fmt(m.spending, { decimals: 0 })}</div>
          <div class="kpi-delta ${m.spending > m.totalBudgeted ? 'down' : 'up'}">
            ${Math.round((m.spending / Math.max(m.totalBudgeted, 1)) * 100)}% of ${C.fmt(m.totalBudgeted, { decimals: 0 })} plan
          </div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label"><span>Net Cash Flow</span> ${C.icon('trending', 14)}</div>
          <div class="kpi-value tabular">${C.fmt(m.netCashFlow, { decimals: 0, plus: true })}</div>
          <div class="kpi-delta ${m.savingsRate >= 20 ? 'up' : 'down'}">${m.savingsRate}% savings rate</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label"><span>Total Saved</span> ${C.icon('target', 14)}</div>
          <div class="kpi-value tabular">${C.fmt(m.totalSaved, { decimals: 0 })}</div>
          <div class="kpi-delta up">${Math.round((m.totalSaved / Math.max(m.totalGoalTarget, 1)) * 100)}% of all goals</div>
        </div>
      </div>

      <!-- Upcoming Bills Strip -->
      <div class="card" style="margin-bottom:16px;">
        <div class="card-header" style="margin-bottom:12px;">
          <div>
            <h2 class="card-title">Upcoming bills & auto-transfers</h2>
            <p class="card-subtitle">Already subtracted from your Safe-to-Spend number above.</p>
          </div>
          <span class="badge">${d.upcomingBills.filter(b => !b.paid).length} pending</span>
        </div>
        <div class="bills-strip">
          ${d.upcomingBills.map(b => `
            <div class="bill-chip" style="${b.paid ? 'opacity:0.55;' : ''}">
              <div>
                <div class="bill-name" style="${b.paid ? 'text-decoration:line-through;' : ''}">${esc(b.name)}</div>
                <div class="bill-due">${b.paid ? 'Marked paid' : `Due ${esc(b.due)}`}</div>
              </div>
              <div style="text-align:right;">
                <div class="tabular" style="font-weight:600;">${C.fmt(b.amount)}</div>
                <button class="btn-ghost btn-sm" style="padding:2px 6px;font-size:10.5px;margin-top:2px;color:var(--accent-sage);" data-action="toggle-bill" data-id="${esc(b.id)}">
                  ${b.paid ? 'Undo' : 'Mark paid'}
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Recent Transactions + Envelope Snapshot -->
      <div class="grid-asym">
        <div class="card" style="padding:0;overflow:hidden;">
          <div class="card-header" style="padding:18px 18px 10px;margin:0;">
            <div>
              <h2 class="card-title">Recent activity</h2>
              <p class="card-subtitle">Click any row to inspect details, split, or edit.</p>
            </div>
            <button class="btn btn-ghost btn-sm" data-action="nav" data-route="transactions">View all ${C.icon('arrowRight', 13)}</button>
          </div>
          <div>${recent.map(txRowHtml).join('')}</div>
        </div>

        <div class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">Envelope health</h2>
              <p class="card-subtitle">Monthly pace by category</p>
            </div>
            <button class="btn btn-ghost btn-sm" data-action="nav" data-route="budgets">Manage</button>
          </div>
          <div class="stack-16" style="gap:14px;">
            ${topBudgets.map(b => {
              const spent = m.spentByCat[b.category] || 0;
              const pct = b.limit > 0 ? (spent / b.limit) * 100 : 0;
              const status = pct > 100 ? 'over' : (pct >= 80 ? 'warn' : '');
              return `
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:5px;">
                    <span style="font-weight:600;">${esc(b.category)}</span>
                    <span class="tabular muted">${C.fmt(spent, { decimals: 0 })} / ${C.fmt(b.limit, { decimals: 0 })}</span>
                  </div>
                  <div class="progress-track">
                    <div class="progress-fill ${status}" style="width:${Math.min(pct, 100).toFixed(1)}%"></div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
          <hr class="hairline"/>
          <div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;">
            <span class="muted">Active goal progress</span>
            <button class="btn-ghost btn-sm" style="color:var(--accent-sage);font-weight:600;" data-action="nav" data-route="goals">
              4 vaults · ${C.fmt(m.totalSaved, { decimals: 0 })}
            </button>
          </div>
        </div>
      </div>
    `;
  };

  /* ------------------------------------------------------------
     2. BUDGETS & ENVELOPES
     ------------------------------------------------------------ */
  C.renderBudgets = function () {
    const d = C.state.data;
    const m = C.getMetrics();
    const unallocated = d.user.monthlyIncome - m.totalBudgeted;

    const donutItems = d.budgets.map(b => ({
      label: b.category,
      value: m.spentByCat[b.category] || 0,
      color: (C.CATEGORIES[b.category] || { hex: '#355070' }).hex
    })).filter(x => x.value > 0);

    return `
      <div class="page-header">
        <div>
          <div class="card-eyebrow">Monthly Plan · Zero-Based Envelopes</div>
          <h1>Budgets & Envelopes</h1>
          <p>Drag any slider to reallocate limits in real time. Cadence keeps your fixed bills and savings protected automatically.</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-secondary" data-action="auto-balance">${C.icon('sparkle', 15)} Auto-balance</button>
          <button class="btn btn-primary" data-action="open-add-tx">${C.icon('plus', 15)} Log expense</button>
        </div>
      </div>

      <div class="grid-asym" style="margin-bottom:20px;">
        <div class="card">
          <div class="card-header">
            <div>
              <h2 class="card-title">Allocation overview</h2>
              <p class="card-subtitle">Monthly income: ${C.fmt(d.user.monthlyIncome, { decimals: 0 })}</p>
            </div>
            <span class="badge ${unallocated >= 0 ? 'badge-sage' : 'badge-terracotta'}">
              ${unallocated >= 0 ? `${C.fmt(unallocated, { decimals: 0 })} for goals` : `${C.fmt(Math.abs(unallocated), { decimals: 0 })} over income`}
            </span>
          </div>
          <div class="grid-3" style="gap:12px;margin-bottom:14px;">
            <div style="padding:12px;background:var(--bg-subtle);border-radius:10px;">
              <div class="card-subtitle">Planned</div>
              <div class="serif tabular" style="font-size:1.55rem;margin-top:2px;">${C.fmt(m.totalBudgeted, { decimals: 0 })}</div>
            </div>
            <div style="padding:12px;background:var(--bg-subtle);border-radius:10px;">
              <div class="card-subtitle">Spent</div>
              <div class="serif tabular" style="font-size:1.55rem;margin-top:2px;">${C.fmt(m.spending, { decimals: 0 })}</div>
            </div>
            <div style="padding:12px;background:var(--bg-subtle);border-radius:10px;">
              <div class="card-subtitle">Left to Spend</div>
              <div class="serif tabular" style="font-size:1.55rem;margin-top:2px;color:var(--accent-sage);">${C.fmt(Math.max(0, m.totalBudgeted - m.spending), { decimals: 0 })}</div>
            </div>
          </div>
          <div class="progress-track" style="height:10px;">
            <div class="progress-fill ${m.spending > m.totalBudgeted ? 'over' : ''}" style="width:${Math.min(100, (m.spending / Math.max(m.totalBudgeted, 1)) * 100).toFixed(1)}%"></div>
          </div>
          <p class="muted" style="font-size:12px;margin:10px 0 0;">
            <strong>UX Rationale:</strong> Sliders let students adjust expectations without penalty—reducing guilt-driven abandonment (reported by 64% of survey participants).
          </p>
        </div>

        <div class="card">
          <div class="card-header" style="margin-bottom:8px;">
            <h2 class="card-title">Where money went</h2>
            <span class="subtle" style="font-size:11.5px;">December</span>
          </div>
          ${C.chartDonut(donutItems, C.fmt(m.spending, { decimals: 0 }), 'total spent')}
          <div style="display:flex;flex-wrap:wrap;gap:8px 12px;justify-content:center;margin-top:10px;font-size:11.5px;">
            ${donutItems.map(i => `
              <span style="display:inline-flex;align-items:center;gap:5px;color:var(--text-secondary);">
                <span style="width:8px;height:8px;border-radius:50%;background:${i.color};"></span>${esc(i.label)}
              </span>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="grid-3">
        ${d.budgets.map(b => {
          const cat = C.CATEGORIES[b.category] || { icon: 'bag', color: 'slate' };
          const spent = m.spentByCat[b.category] || 0;
          const pct = b.limit > 0 ? (spent / b.limit) * 100 : 0;
          const isOver = spent > b.limit;
          const stateCls = isOver ? 'over' : (pct >= 80 ? 'warn' : '');
          const diff = b.limit - spent;
          return `
            <div class="envelope-card ${isOver ? 'is-over' : ''}">
              <div class="envelope-top">
                <div style="display:flex;align-items:center;gap:10px;">
                  <div class="tx-icon badge-${cat.color}">${C.icon(cat.icon, 16)}</div>
                  <div>
                    <div style="font-weight:600;font-size:14.5px;">${esc(b.category)}</div>
                    <div class="subtle" style="font-size:11px;">${esc(cat.group || 'Flexible')}</div>
                  </div>
                </div>
                <span class="badge ${isOver ? 'badge-terracotta' : (pct >= 80 ? 'badge-ochre' : 'badge-sage')}">
                  ${isOver ? `Over ${C.fmt(Math.abs(diff), { decimals: 0 })}` : `${C.fmt(diff, { decimals: 0 })} left`}
                </span>
              </div>

              <div class="envelope-numbers">
                <span class="envelope-spent tabular">${C.fmt(spent, { decimals: 0 })}</span>
                <span class="muted tabular" style="font-size:12.5px;">of <strong data-budget-val="${esc(b.id)}">${C.fmt(b.limit, { decimals: 0 })}</strong></span>
              </div>

              <div class="progress-track">
                <div class="progress-fill ${stateCls}" style="width:${Math.min(100, pct).toFixed(1)}%"></div>
              </div>

              <div>
                <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-tertiary);margin-bottom:4px;">
                  <span>Adjust monthly cap</span>
                  <span>${Math.round(pct)}% used</span>
                </div>
                <input class="slider" type="range" min="40" max="1000" step="10" value="${b.limit}" data-budget-slider="${esc(b.id)}" aria-label="${esc(b.category)} monthly limit"/>
              </div>
              <div class="subtle" style="font-size:11.5px;">${esc(b.note)}</div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  };

  /* ------------------------------------------------------------
     3. TRANSACTIONS LEDGER
     ------------------------------------------------------------ */
  C.renderTransactions = function () {
    const d = C.state.data;
    const f = C.state.txFilter;
    const cats = ['All', ...Object.keys(C.CATEGORIES).filter(c => c !== 'Savings')];

    const filtered = [...d.transactions]
      .filter(tx => {
        if (f.category !== 'All' && tx.category !== f.category) return false;
        if (f.type === 'Income' && tx.amount < 0) return false;
        if (f.type === 'Expense' && tx.amount >= 0) return false;
        if (f.query) {
          const q = f.query.toLowerCase();
          return tx.merchant.toLowerCase().includes(q)
            || tx.category.toLowerCase().includes(q)
            || (tx.note || '').toLowerCase().includes(q);
        }
        return true;
      })
      .sort((a, b) => b.date.localeCompare(a.date));

    const totalNet = filtered.reduce((s, t) => s + t.amount, 0);

    return `
      <div class="page-header">
        <div>
          <div class="card-eyebrow">Searchable Activity Ledger</div>
          <h1>Transactions</h1>
          <p>Showing <strong>${filtered.length}</strong> entries · Net filtered total: <strong class="tabular">${C.fmt(totalNet, { plus: true })}</strong>.</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-secondary" data-action="export-csv">${C.icon('download', 15)} Export CSV</button>
          <button class="btn btn-primary" data-action="open-add-tx">${C.icon('plus', 15)} Log transaction</button>
        </div>
      </div>

      <div class="filter-bar">
        <div class="search-box">
          ${C.icon('search', 15)}
          <input class="input" id="tx-search" type="search" placeholder="Search merchant, category, or note..." value="${esc(f.query)}"/>
        </div>
        <select class="select" id="tx-cat-filter" style="width:auto;min-width:148px;">
          ${cats.map(c => `<option value="${esc(c)}" ${f.category === c ? 'selected' : ''}>${esc(c === 'All' ? 'All categories' : c)}</option>`).join('')}
        </select>
        <div class="tabs" role="tablist">
          ${['All', 'Expense', 'Income'].map(t => `
            <button class="tab-btn ${f.type === t ? 'active' : ''}" data-action="set-tx-type" data-type="${t}">${t}</button>
          `).join('')}
        </div>
      </div>

      <div class="card" style="padding:0;overflow:hidden;">
        <div class="tx-row tx-head">
          <span></span>
          <span>Merchant & Account</span>
          <span class="tx-col-hide">Category</span>
          <span class="tx-col-hide">Date</span>
          <span style="text-align:right;">Amount</span>
        </div>
        ${filtered.length > 0
          ? filtered.map(txRowHtml).join('')
          : `<div class="empty-state">${C.icon('search', 28)}<p>No transactions match your filters.</p><button class="btn btn-secondary btn-sm" data-action="clear-tx-filter">Clear filters</button></div>`}
      </div>
    `;
  };

  /* ------------------------------------------------------------
     4. GOALS & VAULTS
     ------------------------------------------------------------ */
  C.renderGoals = function () {
    const d = C.state.data;
    const m = C.getMetrics();
    const overallPct = Math.round((m.totalSaved / Math.max(m.totalGoalTarget, 1)) * 100);

    return `
      <div class="page-header">
        <div>
          <div class="card-eyebrow">Savings Automation & Milestones</div>
          <h1>Goals & Vaults</h1>
          <p>Separate short-term calm from long-term dreams. Round-ups quietly sweep spare card change into active vaults.</p>
        </div>
        <div class="page-actions">
          <button class="btn btn-primary" data-action="open-add-goal">${C.icon('plus', 15)} New vault</button>
        </div>
      </div>

      <div class="card" style="margin-bottom:20px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:18px;">
        <div>
          <div class="card-eyebrow">Combined Savings Progress</div>
          <div style="display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;">
            <span class="serif tabular" style="font-size:2.3rem;line-height:1;">${C.fmt(m.totalSaved, { decimals: 0 })}</span>
            <span class="muted">of ${C.fmt(m.totalGoalTarget, { decimals: 0 })} across ${d.goals.length} vaults</span>
          </div>
          <div class="progress-track" style="width:min(420px, 75vw);margin-top:12px;height:9px;">
            <div class="progress-fill" style="width:${Math.min(100, overallPct)}%;"></div>
          </div>
        </div>
        <div style="display:flex;gap:18px;flex-wrap:wrap;">
          <div>
            <div class="card-subtitle">Monthly auto-save</div>
            <div class="serif tabular" style="font-size:1.5rem;">${C.fmt(d.goals.reduce((s, g) => s + g.monthlyAuto, 0), { decimals: 0 })}</div>
          </div>
          <div>
            <div class="card-subtitle">Active round-ups</div>
            <div class="serif tabular" style="font-size:1.5rem;color:var(--accent-sage);">${d.goals.filter(g => g.roundUp).length} vaults</div>
          </div>
        </div>
      </div>

      <div class="grid-2">
        ${d.goals.map(g => {
          const pct = Math.min(100, (g.current / Math.max(g.target, 1)) * 100);
          const rem = Math.max(0, g.target - g.current);
          const monthsLeft = g.monthlyAuto > 0 ? Math.ceil(rem / g.monthlyAuto) : '—';
          return `
            <div class="card goal-card">
              <div class="goal-header">
                ${C.chartRing(pct, g.color, 64)}
                <div style="flex:1;min-width:0;">
                  <h3 class="goal-title">${esc(g.name)}</h3>
                  <p class="card-subtitle" style="margin-top:3px;">${esc(g.desc)}</p>
                </div>
              </div>

              <div class="goal-stats">
                <div>
                  <span class="subtle">Saved</span>
                  <strong class="tabular">${C.fmt(g.current, { decimals: 0 })}</strong>
                </div>
                <div>
                  <span class="subtle">Remaining</span>
                  <strong class="tabular">${C.fmt(rem, { decimals: 0 })}</strong>
                </div>
                <div>
                  <span class="subtle">Est. ETA</span>
                  <strong>${rem === 0 ? 'Reached!' : esc(g.targetDate)}</strong>
                </div>
              </div>

              <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:4px;">
                <label style="display:flex;align-items:center;gap:9px;font-size:12.5px;color:var(--text-secondary);cursor:pointer;">
                  <span class="toggle">
                    <input type="checkbox" ${g.roundUp ? 'checked' : ''} data-action="toggle-roundup" data-id="${esc(g.id)}"/>
                    <span class="toggle-track"></span>
                  </span>
                  Spare-change round-ups
                </label>
                <div style="display:flex;gap:8px;">
                  <button class="btn btn-secondary btn-sm" data-action="open-contribute" data-id="${esc(g.id)}">${C.icon('plus', 13)} Contribute</button>
                </div>
              </div>
              <div class="subtle" style="font-size:11.5px;border-top:1px solid var(--border-hairline);padding-top:10px;display:flex;justify-content:space-between;">
                <span>Auto-transfer: ${C.fmt(g.monthlyAuto, { decimals: 0 })}/mo</span>
                <span>${rem === 0 ? 'Goal complete' : `~${monthsLeft} mo at current pace`}</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  };
})(window.Cadence);
