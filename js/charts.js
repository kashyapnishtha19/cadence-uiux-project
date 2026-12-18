/* ============================================================
   Cadence — Zero-Dependency Crisp SVG Chart Generators
   ============================================================ */
window.Cadence = window.Cadence || {};

(function (C) {
  /* 1. Weekly Spending Velocity Bar + Pace Line Chart */
  C.chartVelocity = function (series) {
    const w = 520, h = 152, padL = 36, padR = 12, padT = 16, padB = 26;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const maxVal = Math.max(...series.map(d => Math.max(d.spent, d.pace)), 100) * 1.15;

    const barGap = plotW / series.length;
    const barW = Math.min(48, barGap * 0.44);

    let gridLines = '';
    for (let i = 0; i <= 3; i++) {
      const val = Math.round((maxVal / 3) * i);
      const y = padT + plotH - (val / maxVal) * plotH;
      gridLines += `
        <line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - padR}" y2="${y.toFixed(1)}" stroke="var(--border-hairline)" stroke-dasharray="3 3" stroke-width="1"/>
        <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="10.5" fill="var(--text-tertiary)">$${val}</text>
      `;
    }

    let bars = '';
    const linePts = [];

    series.forEach((d, idx) => {
      const cx = padL + barGap * idx + barGap / 2;
      const barH = (d.spent / maxVal) * plotH;
      const y = padT + plotH - barH;
      const isOver = d.spent > d.pace;
      const fill = isOver ? 'var(--accent-terracotta)' : 'var(--accent-sage)';
      const paceY = padT + plotH - (d.pace / maxVal) * plotH;
      linePts.push(`${cx.toFixed(1)},${paceY.toFixed(1)}`);

      bars += `
        <g>
          <rect x="${(cx - barW / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${barH.toFixed(1)}" rx="5" fill="${fill}" opacity="0.88">
            <title>${d.label}: $${d.spent} spent vs $${d.pace} pace</title>
          </rect>
          <text x="${cx.toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--text-secondary)">$${d.spent}</text>
          <text x="${cx.toFixed(1)}" y="${h - 6}" text-anchor="middle" font-size="11" fill="var(--text-tertiary)">${d.label}</text>
        </g>
      `;
    });

    const paceLine = `<polyline points="${linePts.join(' ')}" fill="none" stroke="var(--accent-ink)" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.55"/>`;

    return `
      <svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" role="img" aria-label="Weekly spending velocity versus budget pace">
        ${gridLines}
        ${bars}
        ${paceLine}
      </svg>
    `;
  };

  /* 2. Category Breakdown Donut Chart */
  C.chartDonut = function (items, centerLabel, centerSub) {
    const size = 200, cx = 100, cy = 100, r = 74, stroke = 20;
    const total = items.reduce((s, x) => s + x.value, 0) || 1;
    const circ = 2 * Math.PI * r;
    let offset = 0;

    const segs = items.map(item => {
      const len = (item.value / total) * circ;
      const seg = `
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none"
          stroke="${item.color}" stroke-width="${stroke}"
          stroke-dasharray="${Math.max(len - 2.5, 1).toFixed(2)} ${circ.toFixed(2)}"
          stroke-dashoffset="${(-offset).toFixed(2)}"
          transform="rotate(-90 ${cx} ${cy})">
          <title>${item.label}: ${C.fmt(item.value)} (${Math.round((item.value / total) * 100)}%)</title>
        </circle>
      `;
      offset += len;
      return seg;
    }).join('');

    return `
      <svg viewBox="0 0 ${size} ${size}" width="190" height="190" style="display:block;margin:0 auto;" role="img" aria-label="Spending distribution donut chart">
        <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--bg-subtle)" stroke-width="${stroke}"/>
        ${segs}
        <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-family="var(--font-serif)" font-size="23" font-weight="500" fill="var(--text-primary)">${centerLabel}</text>
        <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="var(--text-tertiary)">${centerSub}</text>
      </svg>
    `;
  };

  /* 3. Circular Progress Ring for Goals */
  C.chartRing = function (pct, color, size) {
    const s = size || 58;
    const r = (s - 8) / 2;
    const circ = 2 * Math.PI * r;
    const clamped = Math.max(0, Math.min(100, pct));
    const dash = (clamped / 100) * circ;

    return `
      <svg width="${s}" height="${s}" viewBox="0 0 ${s} ${s}" style="flex-shrink:0;" aria-label="${Math.round(clamped)}% complete">
        <circle cx="${s/2}" cy="${s/2}" r="${r}" fill="none" stroke="var(--bg-subtle)" stroke-width="5"/>
        <circle cx="${s/2}" cy="${s/2}" r="${r}" fill="none" stroke="${color}" stroke-width="5"
          stroke-linecap="round"
          stroke-dasharray="${dash.toFixed(2)} ${circ.toFixed(2)}"
          transform="rotate(-90 ${s/2} ${s/2})"/>
        <text x="${s/2}" y="${s/2 + 4}" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--text-primary)">${Math.round(clamped)}%</text>
      </svg>
    `;
  };

  /* 4. Compound Growth Dual-Curve Area Chart */
  C.chartCompound = function (points) {
    const w = 620, h = 235, padL = 54, padR = 18, padT = 18, padB = 30;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const maxY = Math.max(...points.map(p => p.balance), 1000) * 1.1;
    const maxX = Math.max(points.length - 1, 1);

    const xOf = i => padL + (i / maxX) * plotW;
    const yOf = v => padT + plotH - (v / maxY) * plotH;

    let grid = '';
    for (let i = 0; i <= 4; i++) {
      const val = (maxY / 4) * i;
      const y = yOf(val);
      const label = val >= 1000 ? `$${Math.round(val / 1000)}k` : `$${Math.round(val)}`;
      grid += `
        <line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - padR}" y2="${y.toFixed(1)}" stroke="var(--border-hairline)" stroke-dasharray="3 3"/>
        <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="10.5" fill="var(--text-tertiary)">${label}</text>
      `;
    }

    const xStep = Math.max(1, Math.ceil(maxX / 6));
    let xLabels = '';
    points.forEach((p, i) => {
      if (i % xStep === 0 || i === maxX) {
        xLabels += `<text x="${xOf(i).toFixed(1)}" y="${h - 8}" text-anchor="middle" font-size="10.5" fill="var(--text-tertiary)">Yr ${p.year}</text>`;
      }
    });

    const balPts = points.map((p, i) => `${xOf(i).toFixed(1)},${yOf(p.balance).toFixed(1)}`).join(' ');
    const conPts = points.map((p, i) => `${xOf(i).toFixed(1)},${yOf(p.contributed).toFixed(1)}`).join(' ');

    const balArea = `${padL},${padT + plotH} ${balPts} ${xOf(maxX).toFixed(1)},${padT + plotH}`;
    const conArea = `${padL},${padT + plotH} ${conPts} ${xOf(maxX).toFixed(1)},${padT + plotH}`;

    const last = points[points.length - 1];
    const lx = xOf(maxX), ly = yOf(last.balance);

    return `
      <svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" role="img" aria-label="Compound investment growth projection">
        <defs>
          <linearGradient id="sageGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="var(--accent-sage)" stop-opacity="0.26"/>
            <stop offset="100%" stop-color="var(--accent-sage)" stop-opacity="0.02"/>
          </linearGradient>
        </defs>
        ${grid}
        <polygon points="${balArea}" fill="url(#sageGrad)"/>
        <polygon points="${conArea}" fill="var(--accent-slate)" opacity="0.14"/>
        <polyline points="${balPts}" fill="none" stroke="var(--accent-sage)" stroke-width="2.4" stroke-linejoin="round"/>
        <polyline points="${conPts}" fill="none" stroke="var(--accent-slate)" stroke-width="1.8" stroke-dasharray="5 3" stroke-linejoin="round"/>
        <circle cx="${lx.toFixed(1)}" cy="${ly.toFixed(1)}" r="4.5" fill="var(--accent-sage)" stroke="var(--bg-surface)" stroke-width="2"/>
        ${xLabels}
      </svg>
    `;
  };
})(window.Cadence);
