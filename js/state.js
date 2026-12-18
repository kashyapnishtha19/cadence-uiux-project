/* ============================================================
   Cadence — State Management & Financial Calculations
   Persists locally via localStorage (with clean reset)
   ============================================================ */
window.Cadence = window.Cadence || {};

(function (C) {
  const STORAGE_KEY = 'cadence_uiux_state_v1';

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadInitial() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.transactions && parsed.budgets && parsed.goals) {
          return parsed;
        }
      }
    } catch (_) {}
    return clone(C.INITIAL_DATA);
  }

  C.state = {
    data: loadInitial(),
    route: 'overview',
    theme: 'light',
    wireframe: false,
    device: 'desktop', // desktop | tablet | mobile
    txFilter: { query: '', category: 'All', type: 'All' },
    splitFilter: 'All'
  };

  C.saveState = function () {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(C.state.data));
    } catch (_) {}
  };

  C.resetDemoData = function () {
    C.state.data = clone(C.INITIAL_DATA);
    C.state.txFilter = { query: '', category: 'All', type: 'All' };
    C.saveState();
  };

  /* Formatting helpers */
  C.fmt = function (n, opts) {
    const abs = Math.abs(n);
    const showDecimals = opts && opts.decimals !== undefined ? opts.decimals : true;
    const str = abs.toLocaleString('en-US', {
      minimumFractionDigits: showDecimals ? 2 : 0,
      maximumFractionDigits: showDecimals ? 2 : 0
    });
    const sign = n < 0 ? '−' : (opts && opts.plus && n > 0 ? '+' : '');
    return `${sign}$${str}`;
  };

  C.fmtDate = function (iso) {
    if (!iso) return '';
    const d = new Date(iso + 'T12:00:00');
    if (isNaN(d)) return iso;
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  /* Derived Financial Metrics */
  C.getMetrics = function () {
    const { transactions, budgets, goals, upcomingBills, splits } = C.state.data;

    let income = 0;
    let spending = 0;
    const spentByCat = {};

    transactions.forEach(tx => {
      if (tx.amount >= 0) {
        income += tx.amount;
      } else {
        const amt = Math.abs(tx.amount);
        spending += amt;
        spentByCat[tx.category] = (spentByCat[tx.category] || 0) + amt;
      }
    });

    const totalBudgeted = budgets.reduce((sum, b) => sum + b.limit, 0);
    const totalSaved = goals.reduce((sum, g) => sum + g.current, 0);
    const totalGoalTarget = goals.reduce((sum, g) => sum + g.target, 0);
    const unpaidBills = upcomingBills.filter(b => !b.paid).reduce((sum, b) => sum + b.amount, 0);
    const netSplits = splits.reduce((sum, s) => sum + s.balance, 0);

    const netCashFlow = income - spending;
    const safeToSpend = Math.max(0, income - spending - unpaidBills);
    const daysLeft = 12; // Dec 19 -> Dec 31
    const dailyPace = safeToSpend / daysLeft;
    const savingsRate = income > 0 ? Math.round((netCashFlow / income) * 100) : 0;

    const overBudgets = budgets.filter(b => (spentByCat[b.category] || 0) > b.limit);

    return {
      income,
      spending,
      spentByCat,
      totalBudgeted,
      totalSaved,
      totalGoalTarget,
      unpaidBills,
      netSplits,
      netCashFlow,
      safeToSpend,
      daysLeft,
      dailyPace,
      savingsRate,
      overBudgets
    };
  };

  C.computeCompoundSeries = function (monthly, years, annualRatePct) {
    const r = annualRatePct / 100 / 12;
    const points = [];
    let balance = 0;
    let contributed = 0;

    for (let y = 0; y <= years; y++) {
      points.push({ year: y, balance, contributed, growth: balance - contributed });
      for (let m = 0; m < 12; m++) {
        balance = (balance + monthly) * (1 + r);
        contributed += monthly;
      }
    }
    return points;
  };
})(window.Cadence);
