/* ============================================================
   Cadence — Seed Data, Categories, Research & Design Tokens
   ============================================================ */
window.Cadence = window.Cadence || {};

(function (C) {
  C.CATEGORIES = {
    Housing:       { icon: 'home',      color: 'slate',      hex: '#355070', group: 'Needs' },
    Groceries:     { icon: 'bag',       color: 'sage',       hex: '#1F5E4B', group: 'Needs' },
    Dining:        { icon: 'coffee',    color: 'terracotta', hex: '#B64B38', group: 'Wants' },
    Transit:       { icon: 'car',       color: 'ochre',      hex: '#9A6B1E', group: 'Needs' },
    Subscriptions: { icon: 'music',     color: 'plum',       hex: '#6C4D6E', group: 'Wants' },
    Campus:        { icon: 'book',      color: 'slate',      hex: '#4A6FA5', group: 'Needs' },
    Lifestyle:     { icon: 'sparkle',   color: 'terracotta', hex: '#C26D5A', group: 'Wants' },
    Income:        { icon: 'briefcase', color: 'sage',       hex: '#1F5E4B', group: 'Income' },
    Savings:       { icon: 'target',    color: 'sage',       hex: '#2F7D63', group: 'Future' }
  };

  C.INITIAL_DATA = {
    user: {
      name: 'Maya Lin',
      initials: 'ML',
      role: 'Senior UX Student · Part-time Intern',
      monthlyIncome: 2450,
      paydayLabel: 'Dec 28',
      focusGoal: 'Build a calm 3-month emergency buffer'
    },
    budgets: [
      { id: 'b-housing',  category: 'Housing',       limit: 780, note: 'Shared 2BR rent + utilities split' },
      { id: 'b-grocery',  category: 'Groceries',     limit: 320, note: 'Weekly meal prep & market runs' },
      { id: 'b-dining',   category: 'Dining',        limit: 190, note: 'Coffee shops, takeout & Friday dinners' },
      { id: 'b-transit',  category: 'Transit',       limit: 110, note: 'Metro pass & occasional rideshare' },
      { id: 'b-subs',     category: 'Subscriptions', limit: 65,  note: 'Cloud, music, Figma & streaming' },
      { id: 'b-campus',   category: 'Campus',        limit: 120, note: 'Studio prints, books & lab supplies' },
      { id: 'b-life',     category: 'Lifestyle',     limit: 150, note: 'Clothing, gifts & weekend outings' }
    ],
    transactions: [
      { id: 'tx-1',  merchant: 'Oakridge Apartments',     category: 'Housing',       amount: -740.00, date: '2026-12-01', account: 'Checking',    recurring: true,  note: 'Half of $1,480 rent (split with Priya)' },
      { id: 'tx-2',  merchant: 'Northstar Design Lab',    category: 'Income',        amount: 1225.00, date: '2026-12-01', account: 'Checking',    recurring: true,  note: 'Bi-weekly UX internship stipend' },
      { id: 'tx-3',  merchant: 'Trader Joe’s Market',     category: 'Groceries',     amount: -68.40,  date: '2026-12-03', account: 'Debit Card',  recurring: false, note: 'Weekly groceries + oat milk' },
      { id: 'tx-4',  merchant: 'Verve Coffee Roasters',   category: 'Dining',        amount: -14.80,  date: '2026-12-04', account: 'Credit Card', recurring: false, note: 'Latte + cardamom bun before crit' },
      { id: 'tx-5',  merchant: 'Metro Transit Pass',      category: 'Transit',       amount: -58.00,  date: '2026-12-04', account: 'Debit Card',  recurring: true,  note: 'Monthly student fare reload' },
      { id: 'tx-6',  merchant: 'Spotify Student Bundle',  category: 'Subscriptions', amount: -5.99,   date: '2026-12-05', account: 'Credit Card', recurring: true,  note: 'Music + Hulu student tier' },
      { id: 'tx-7',  merchant: 'University Print Studio', category: 'Campus',        amount: -34.20,  date: '2026-12-06', account: 'Debit Card',  recurring: false, note: 'Capstone poster proof sheets' },
      { id: 'tx-8',  merchant: 'Fresh Co-op Grocers',     category: 'Groceries',     amount: -74.90,  date: '2026-12-07', account: 'Debit Card',  recurring: false, note: 'Produce, tofu, pasta & pantry items' },
      { id: 'tx-9',  merchant: 'Koya Ramen House',        category: 'Dining',        amount: -42.50,  date: '2026-12-08', account: 'Credit Card', recurring: false, note: 'Dinner after studio review' },
      { id: 'tx-10', merchant: 'ConEd Electric Split',    category: 'Housing',       amount: -40.00,  date: '2026-12-09', account: 'Checking',    recurring: true,  note: 'Monthly electric share' },
      { id: 'tx-11', merchant: 'iCloud+ & Adobe CC',      category: 'Subscriptions', amount: -22.98,  date: '2026-12-10', account: 'Credit Card', recurring: true,  note: 'Student Creative Cloud + 200GB' },
      { id: 'tx-12', merchant: 'Kyoto Books & Paper',     category: 'Lifestyle',     amount: -46.00,  date: '2026-12-11', account: 'Credit Card', recurring: false, note: 'Grid notebook & drafting pens' },
      { id: 'tx-13', merchant: 'Whole Harvest Market',    category: 'Groceries',     amount: -82.15,  date: '2026-12-12', account: 'Debit Card',  recurring: false, note: 'Meal prep ingredients for finals week' },
      { id: 'tx-14', merchant: 'Blue Bottle Cafe',        category: 'Dining',        amount: -19.25,  date: '2026-12-13', account: 'Credit Card', recurring: false, note: 'Study session with Jonah' },
      { id: 'tx-15', merchant: 'Lyft Late-Night Ride',    category: 'Transit',       amount: -24.60,  date: '2026-12-14', account: 'Credit Card', recurring: false, note: 'Ride back from library at 11pm' },
      { id: 'tx-16', merchant: 'Northstar Design Lab',    category: 'Income',        amount: 1225.00, date: '2026-12-15', account: 'Checking',    recurring: true,  note: 'Bi-weekly UX internship stipend' },
      { id: 'tx-17', merchant: 'Sora Bistro',             category: 'Dining',        amount: -64.00,  date: '2026-12-15', account: 'Credit Card', recurring: false, note: 'End-of-semester dinner celebration' },
      { id: 'tx-18', merchant: 'Uniqlo Essentials',       category: 'Lifestyle',     amount: -69.50,  date: '2026-12-16', account: 'Credit Card', recurring: false, note: 'Winter knit sweater for interviews' },
      { id: 'tx-19', merchant: 'Notion Plus & Domain',    category: 'Subscriptions', amount: -14.00,  date: '2026-12-16', account: 'Credit Card', recurring: true,  note: 'Portfolio domain renewal prorated' },
      { id: 'tx-20', merchant: 'Art Supply Commons',      category: 'Campus',        amount: -58.80,  date: '2026-12-17', account: 'Debit Card',  recurring: false, note: 'Foam board & binding materials' },
      { id: 'tx-21', merchant: 'Matcha & Toast Bar',      category: 'Dining',        amount: -62.40,  date: '2026-12-18', account: 'Credit Card', recurring: false, note: 'Group brunch — waiting on splits' }
    ],
    goals: [
      { id: 'g-1', name: 'Emergency Buffer',      current: 2840, target: 4500, targetDate: 'May 2027', monthlyAuto: 220, roundUp: true,  color: '#1F5E4B', desc: '3 months of essential rent, food & transit.' },
      { id: 'g-2', name: 'Kyoto Grad Trip',       current: 1120, target: 2200, targetDate: 'Jul 2027', monthlyAuto: 150, roundUp: true,  color: '#355070', desc: 'Flights, rail pass & ryokan stay after graduation.' },
      { id: 'g-3', name: 'Post-Grad Apartment',   current: 680,  target: 2600, targetDate: 'Sep 2027', monthlyAuto: 180, roundUp: false, color: '#6C4D6E', desc: 'Security deposit, movers & basic furniture.' },
      { id: 'g-4', name: 'Monitor & Desk Setup',  current: 410,  target: 550,  targetDate: 'Feb 2027', monthlyAuto: 70,  roundUp: false, color: '#9A6B1E', desc: '27" color-accurate display for portfolio work.' }
    ],
    upcomingBills: [
      { id: 'ub-1', name: 'Fiber Wi-Fi (Split)', amount: 28.00, due: 'Dec 21', category: 'Housing',       paid: false },
      { id: 'ub-2', name: 'Phone Plan',          amount: 35.00, due: 'Dec 23', category: 'Subscriptions', paid: false },
      { id: 'ub-3', name: 'Renter’s Insurance',  amount: 14.50, due: 'Dec 27', category: 'Housing',       paid: false },
      { id: 'ub-4', name: 'Auto-Invest Transfer',amount: 125.00,due: 'Dec 28', category: 'Savings',       paid: false }
    ],
    splits: [
      { id: 'sp-1', title: 'Group Brunch — Matcha & Toast', total: 62.40, yourShare: 20.80, balance: 41.60, person: 'Priya & Jonah', status: 'owed',  date: 'Dec 18' },
      { id: 'sp-2', title: 'December Fiber Wi-Fi',          total: 56.00, yourShare: 28.00, balance: 28.00, person: 'Priya K.',      status: 'owed',  date: 'Dec 15' },
      { id: 'sp-3', title: 'Household Supplies (Paper)',    total: 29.80, yourShare: 14.90, balance: 14.90, person: 'Priya K.',      status: 'owed',  date: 'Dec 11' },
      { id: 'sp-4', title: 'Friday Pizza Night',            total: 38.00, yourShare: 19.00, balance: -19.00, person: 'Devon M.',     status: 'owe',   date: 'Dec 09' }
    ],
    notifications: [
      { id: 'n-1', type: 'alert',   title: 'Dining hit 107% of budget', body: 'You are $12.95 over your $190 Dining envelope. $41.60 in brunch splits will bring you back under.', time: '2h ago', read: false },
      { id: 'n-2', type: 'sage',    title: 'Round-ups saved $12.40',    body: 'Spare change from 9 card purchases moved into Emergency Buffer.', time: 'Yesterday', read: false },
      { id: 'n-3', type: 'ochre',   title: 'Upcoming: Phone Plan',      body: '$35.00 auto-draft scheduled for Dec 23 from Checking.', time: 'Dec 16', read: true }
    ],
    invest: {
      monthly: 150,
      years: 10,
      rate: 7,
      profile: 'balanced'
    },
    weeklyVelocity: [
      { label: 'W1', spent: 390, pace: 420 },
      { label: 'W2', spent: 445, pace: 420 },
      { label: 'W3', spent: 368, pace: 420 },
      { label: 'W4', spent: 339, pace: 380 }
    ]
  };

  C.RISK_PROFILES = {
    conservative: {
      label: 'Conservative',
      expectedRate: 5.0,
      desc: 'Prioritizes stability for short-term horizons (2–4 years).',
      alloc: [
        { name: 'High-Yield Cash & T-Bills', pct: 45, color: '#1F5E4B' },
        { name: 'Investment-Grade Bonds',    pct: 35, color: '#355070' },
        { name: 'Broad Stock Index ETF',     pct: 20, color: '#9A6B1E' }
      ]
    },
    balanced: {
      label: 'Balanced',
      expectedRate: 7.0,
      desc: 'Classic starter blend balancing steady growth with modest swings.',
      alloc: [
        { name: 'Broad Stock Index ETF',     pct: 60, color: '#1F5E4B' },
        { name: 'International Index ETF',   pct: 15, color: '#355070' },
        { name: 'Short-Term Bonds',          pct: 20, color: '#6C4D6E' },
        { name: 'High-Yield Cash Buffer',    pct: 5,  color: '#9A6B1E' }
      ]
    },
    growth: {
      label: 'Growth',
      expectedRate: 8.5,
      desc: 'Built for 7+ year timelines where compounding dominates risk.',
      alloc: [
        { name: 'US Total Market Index',     pct: 65, color: '#1F5E4B' },
        { name: 'International Equity ETF',  pct: 25, color: '#355070' },
        { name: 'Small-Cap / Thematic',      pct: 10, color: '#B64B38' }
      ]
    }
  };

  C.MONEY_GUIDES = [
    {
      id: 'mg-1',
      tag: 'Foundations',
      readTime: '3 min read',
      title: 'Why “Safe-to-Spend” beats staring at your bank balance',
      summary: 'A checking balance mixes rent money, subscriptions, and free cash. Separating committed bills lowers money anxiety immediately.',
      body: [
        'In our student survey (n=48), 79% admitted opening their banking app, seeing a seemingly healthy number, and accidentally spending rent or textbook money later that week.',
        'Safe-to-Spend uses one quiet equation: Monthly Income − Fixed Bills − Savings Transfers − Spending So Far, divided by remaining days until payday.',
        'Instead of tracking 24 micro-categories obsessively, checking a single daily pace number helps you make calm decisions in line at a coffee shop.'
      ]
    },
    {
      id: 'mg-2',
      tag: 'Investing 101',
      readTime: '4 min read',
      title: 'Index funds explained without the Wall Street jargon',
      summary: 'Buying one low-fee index fund gives you tiny slices of hundreds of companies—turning consistency into your biggest edge.',
      body: [
        'Picking single stocks feels exciting, but even professional fund managers struggle to beat the broad market over a 10-year span.',
        'A broad index fund acts like a sampler platter of the entire economy. When one company stumbles, hundreds of others absorb the bump.',
        'For students, time in the market matters far more than timing the market. Starting with $75/month at age 22 beats starting with $250/month at age 32.'
      ]
    },
    {
      id: 'mg-3',
      tag: 'Habits',
      readTime: '2 min read',
      title: 'The frictionless roommate split playbook',
      summary: 'Stop being the group accountant. Log shared bills the moment they happen and settle net balances once a month.',
      body: [
        'Financial friction with roommates rarely comes from big expenses—it comes from forgotten $14 paper towel runs and awkward Venmo reminders.',
        'Batch-settling turns six tiny transactions into a single calm monthly transfer, preserving friendships and keeping your true spending data accurate.'
      ]
    }
  ];

  C.DESIGN_TOKENS_META = [
    { name: 'Canvas (Alabaster)', token: '--bg-canvas',         hex: '#F8F7F4', contrast: '17.1:1 vs Ink', usage: 'Global reading background' },
    { name: 'Surface (White)',    token: '--bg-surface',        hex: '#FFFFFF', contrast: '18.2:1 vs Ink', usage: 'Cards, sheets & modals' },
    { name: 'Subtle Stone',       token: '--bg-subtle',         hex: '#F1EFEA', contrast: '15.9:1 vs Ink', usage: 'Muted containers & tabs' },
    { name: 'Ink Primary',        token: '--text-primary',      hex: '#141413', contrast: '18.2:1 on White', usage: 'Headings & key figures' },
    { name: 'Secondary Slate',    token: '--text-secondary',    hex: '#52514C', contrast: '7.8:1 (AAA)',   usage: 'Body copy & descriptions' },
    { name: 'Forest Sage',        token: '--accent-sage',       hex: '#1F5E4B', contrast: '7.5:1 (AAA)',   usage: 'Savings, growth & income' },
    { name: 'Terracotta',         token: '--accent-terracotta', hex: '#B64B38', contrast: '4.9:1 (AA)',    usage: 'Overspend alerts & caution' },
    { name: 'Warm Ochre',         token: '--accent-ochre',      hex: '#9A6B1E', contrast: '4.7:1 (AA)',    usage: 'Pending items & warnings' },
    { name: 'Editorial Slate',    token: '--accent-slate',      hex: '#355070', contrast: '8.3:1 (AAA)',   usage: 'Investing & secondary data' }
  ];

  C.CASE_STUDY = {
    researchStats: [
      { label: 'Feel anxious checking their bank balance', pct: 73, note: 'n = 35 / 48 students' },
      { label: 'Accidentally overspent bill money in last 60d', pct: 79, note: 'n = 38 / 48 students' },
      { label: 'Want investing explained visually & plainly', pct: 85, note: 'n = 41 / 48 students' },
      { label: 'Abandoned a budgeting app within 3 weeks', pct: 64, note: 'n = 31 / 48 students' }
    ],
    usabilityResults: [
      { task: 'Find Safe-to-Spend & daily pace', v1: 63, v2: 100, time: '4.2s' },
      { task: 'Log an expense & assign category', v1: 75, v2: 100, time: '9.8s' },
      { task: 'Adjust Dining budget envelope', v1: 50, v2: 94,  time: '11.4s' },
      { task: 'Simulate 10-yr compound growth', v1: 63, v2: 96,  time: '7.1s' },
      { task: 'Split a bill & view net balance', v1: 75, v2: 100, time: '8.6s' }
    ]
  };
})(window.Cadence);
