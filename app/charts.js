// NusaStat — chart builders. Every chart is plain inline SVG drawn from the
// site's own data: no library, no network, no canvas. Each function takes a
// series and returns an SVG string with gridlines, value labels and <title>
// tooltips, so the figure is readable even without hovering.

const INK = '#17322e';
const MUTED = '#5d6f6a';
const GRID = '#dfe7e2';
const TEAL = '#0e6b5c';
const TEAL_SOFT = '#7fbfae';
const AMBER = '#d97706';
const RED = '#b3402e';
const BLUE = '#2563eb';

export function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function niceTicks(min, max, count = 4) {
  if (min === max) { min -= 1; max += 1; }
  const span = max - min;
  const stepRaw = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(stepRaw)));
  const norm = stepRaw / mag;
  const step = (norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10) * mag;
  const start = Math.floor(min / step) * step;
  const ticks = [];
  for (let t = start; t <= max + step * 0.001; t += step) ticks.push(Math.round(t * 1000) / 1000);
  return ticks;
}

function frame({ w, h, padL, padR, padT, padB }) {
  return { w, h, plotW: w - padL - padR, plotH: h - padT - padB, padL, padR, padT, padB };
}

// Line chart. points: [{x: label, y: number}]. opts: {unit, decimals, color,
// zeroLine, ymin, ymax, highlightLast}.
export function lineChart(points, opts = {}) {
  const { unit = '', decimals = 2, color = TEAL, ymin, ymax, highlightLast = true } = opts;
  const f = frame({ w: 720, h: 300, padL: 56, padR: 16, padT: 18, padB: 30 });
  const ys = points.map((p) => p.y);
  let lo = ymin ?? Math.min(...ys);
  let hi = ymax ?? Math.max(...ys);
  if (lo > 0 && (hi - lo) / hi < 0.35) lo = Math.max(0, lo - (hi - lo) * 0.4);
  const ticks = niceTicks(lo, hi, 4);
  lo = Math.min(lo, ticks[0]);
  hi = Math.max(hi, ticks[ticks.length - 1]);
  const X = (i) => f.padL + (i / Math.max(1, points.length - 1)) * f.plotW;
  const Y = (v) => f.padT + (1 - (v - lo) / (hi - lo)) * f.plotH;
  const fmt = (v) => v.toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  let s = `<svg viewBox="0 0 ${f.w} ${f.h}" role="img" aria-label="Grafik garis" class="chart">`;
  for (const t of ticks) {
    s += `<line x1="${f.padL}" y1="${Y(t)}" x2="${f.w - f.padR}" y2="${Y(t)}" stroke="${GRID}" stroke-width="1"/>`;
    s += `<text x="${f.padL - 8}" y="${Y(t) + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(t)}${unit}</text>`;
  }
  if (lo < 0 && hi > 0) s += `<line x1="${f.padL}" y1="${Y(0)}" x2="${f.w - f.padR}" y2="${Y(0)}" stroke="${INK}" stroke-width="1" opacity="0.35"/>`;
  const d = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${X(i).toFixed(1)},${Y(p.y).toFixed(1)}`).join(' ');
  s += `<path d="${d}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`;
  points.forEach((p, i) => {
    const last = i === points.length - 1;
    const r = last && highlightLast ? 5 : 3.5;
    s += `<circle cx="${X(i).toFixed(1)}" cy="${Y(p.y).toFixed(1)}" r="${r}" fill="${last && highlightLast ? AMBER : color}" stroke="#fff" stroke-width="1.5"><title>${esc(p.x)}: ${fmt(p.y)}${unit}</title></circle>`;
    if (last && highlightLast) {
      s += `<text x="${X(i)}" y="${Y(p.y) - 12}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${fmt(p.y)}${unit}</text>`;
    }
  });
  points.forEach((p, i) => {
    if (i % Math.ceil(points.length / 8) === 0 || i === points.length - 1) {
      s += `<text x="${X(i)}" y="${f.h - 8}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(p.x)}</text>`;
    }
  });
  return s + '</svg>';
}

// Vertical bar chart. bars: [{x, y}]. opts: {unit, decimals, color, highlightLast}.
export function barChart(bars, opts = {}) {
  const { unit = '', decimals = 1, color = TEAL, highlightLast = true } = opts;
  const f = frame({ w: 720, h: 300, padL: 56, padR: 16, padT: 24, padB: 30 });
  const ys = bars.map((b) => b.y);
  const lo = Math.min(0, ...ys);
  const hi = Math.max(...ys);
  const ticks = niceTicks(lo, hi, 4);
  const top = Math.max(hi, ticks[ticks.length - 1]);
  const bot = Math.min(lo, ticks[0]);
  const slot = f.plotW / bars.length;
  const bw = Math.min(46, slot * 0.62);
  const X = (i) => f.padL + i * slot + slot / 2;
  const Y = (v) => f.padT + (1 - (v - bot) / (top - bot)) * f.plotH;
  const fmt = (v) => v.toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  let s = `<svg viewBox="0 0 ${f.w} ${f.h}" role="img" aria-label="Grafik batang" class="chart">`;
  for (const t of ticks) {
    s += `<line x1="${f.padL}" y1="${Y(t)}" x2="${f.w - f.padR}" y2="${Y(t)}" stroke="${GRID}" stroke-width="1"/>`;
    s += `<text x="${f.padL - 8}" y="${Y(t) + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(t)}${unit}</text>`;
  }
  if (bot < 0) s += `<line x1="${f.padL}" y1="${Y(0)}" x2="${f.w - f.padR}" y2="${Y(0)}" stroke="${INK}" stroke-width="1" opacity="0.35"/>`;
  bars.forEach((b, i) => {
    const last = i === bars.length - 1;
    const y0 = Y(Math.max(0, b.y));
    const y1 = Y(Math.min(0, b.y));
    const hgt = Math.max(1, Math.abs(y1 - y0));
    const fill = last && highlightLast ? AMBER : color;
    s += `<rect x="${(X(i) - bw / 2).toFixed(1)}" y="${Math.min(y0, y1).toFixed(1)}" width="${bw.toFixed(1)}" height="${hgt.toFixed(1)}" rx="3" fill="${fill}"><title>${esc(b.x)}: ${fmt(b.y)}${unit}</title></rect>`;
    if (i % Math.ceil(bars.length / 8) === 0 || last) {
      s += `<text x="${X(i)}" y="${f.h - 8}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(b.x)}</text>`;
    }
  });
  const lastB = bars[bars.length - 1];
  s += `<text x="${X(bars.length - 1)}" y="${Y(lastB.y) - 8}" text-anchor="middle" font-size="12" font-weight="700" fill="${INK}">${fmt(lastB.y)}${unit}</text>`;
  return s + '</svg>';
}

// Horizontal bar chart. rows: [{label, value}]. opts: {unit, decimals, max,
// color, barH}.
export function hbarChart(rows, opts = {}) {
  const { unit = '', decimals = 1, max, color = TEAL, barH = 26, gap = 10, labelW = 190 } = opts;
  const top = max ?? Math.max(...rows.map((r) => r.value)) * 1.08;
  const w = 720;
  const h = rows.length * (barH + gap) + 14;
  const plotX = labelW + 8;
  const plotW = w - plotX - 64;
  const fmt = (v) => v.toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Grafik batang horizontal" class="chart">`;
  rows.forEach((r, i) => {
    const y = 8 + i * (barH + gap);
    const bw = Math.max(2, (r.value / top) * plotW);
    const fill = r.value < 0 ? RED : color;
    s += `<text x="${labelW}" y="${y + barH / 2 + 4}" text-anchor="end" font-size="12" fill="${INK}">${esc(r.label)}</text>`;
    s += `<rect x="${plotX}" y="${y}" width="${bw.toFixed(1)}" height="${barH}" rx="4" fill="${fill}"><title>${esc(r.label)}: ${fmt(r.value)}${unit}</title></rect>`;
    s += `<text x="${plotX + bw + 8}" y="${y + barH / 2 + 4}" font-size="12" font-weight="700" fill="${INK}">${fmt(r.value)}${unit}</text>`;
  });
  return s + '</svg>';
}

// Grouped bars (two series per year). pairs: [{x, a, b}], labels a/b.
export function groupedBarChart(pairs, labelA, labelB, opts = {}) {
  const { unit = '', decimals = 0 } = opts;
  const f = frame({ w: 720, h: 300, padL: 56, padR: 16, padT: 24, padB: 30 });
  const hi = Math.max(...pairs.flatMap((p) => [p.a, p.b]));
  const ticks = niceTicks(0, hi, 4);
  const top = Math.max(hi, ticks[ticks.length - 1]);
  const slot = f.plotW / pairs.length;
  const bw = Math.min(34, slot * 0.28);
  const X = (i) => f.padL + i * slot + slot / 2;
  const Y = (v) => f.padT + (1 - v / top) * f.plotH;
  const fmt = (v) => v.toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  let s = `<svg viewBox="0 0 ${f.w} ${f.h}" role="img" aria-label="Grafik batang berkelompok" class="chart">`;
  for (const t of ticks) {
    s += `<line x1="${f.padL}" y1="${Y(t)}" x2="${f.w - f.padR}" y2="${Y(t)}" stroke="${GRID}" stroke-width="1"/>`;
    s += `<text x="${f.padL - 8}" y="${Y(t) + 4}" text-anchor="end" font-size="11" fill="${MUTED}">${fmt(t)}${unit}</text>`;
  }
  pairs.forEach((p, i) => {
    s += `<rect x="${(X(i) - bw - 3).toFixed(1)}" y="${Y(p.a).toFixed(1)}" width="${bw}" height="${(f.padT + f.plotH - Y(p.a)).toFixed(1)}" rx="3" fill="${TEAL}"><title>${esc(p.x)} — ${esc(labelA)}: ${fmt(p.a)}${unit}</title></rect>`;
    s += `<rect x="${(X(i) + 3).toFixed(1)}" y="${Y(p.b).toFixed(1)}" width="${bw}" height="${(f.padT + f.plotH - Y(p.b)).toFixed(1)}" rx="3" fill="${AMBER}"><title>${esc(p.x)} — ${esc(labelB)}: ${fmt(p.b)}${unit}</title></rect>`;
    s += `<text x="${X(i)}" y="${f.h - 8}" text-anchor="middle" font-size="11" fill="${MUTED}">${esc(p.x)}</text>`;
  });
  s += `<g font-size="12" fill="${INK}"><rect x="${f.padL}" y="2" width="12" height="12" rx="2" fill="${TEAL}"/><text x="${f.padL + 18}" y="12">${esc(labelA)}</text><rect x="${f.padL + 130}" y="2" width="12" height="12" rx="2" fill="${AMBER}"/><text x="${f.padL + 148}" y="12">${esc(labelB)}</text></g>`;
  return s + '</svg>';
}

// Donut chart. slices: [{label, value, color}].
export function donutChart(slices, opts = {}) {
  const { decimals = 1, unit = '%' } = opts;
  const cx = 130, cy = 130, r = 100, ir = 62;
  const total = slices.reduce((a, s) => a + s.value, 0);
  let s = `<svg viewBox="0 0 560 260" role="img" aria-label="Grafik donat" class="chart donut">`;
  let angle = -Math.PI / 2;
  const palette = [TEAL, '#2a9d8f', AMBER, '#e9c46a', BLUE, '#8ab17d'];
  slices.forEach((sl, i) => {
    const frac = sl.value / total;
    const a2 = angle + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x1 = cx + r * Math.cos(angle), y1 = cy + r * Math.sin(angle);
    const x2 = cx + r * Math.cos(a2), y2 = cy + r * Math.sin(a2);
    const x3 = cx + ir * Math.cos(a2), y3 = cy + ir * Math.sin(a2);
    const x4 = cx + ir * Math.cos(angle), y4 = cy + ir * Math.sin(angle);
    const color = sl.color ?? palette[i % palette.length];
    s += `<path d="M${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 ${large} 1 ${x2.toFixed(1)},${y2.toFixed(1)} L${x3.toFixed(1)},${y3.toFixed(1)} A${ir},${ir} 0 ${large} 0 ${x4.toFixed(1)},${y4.toFixed(1)} Z" fill="${color}" stroke="#fff" stroke-width="2"><title>${esc(sl.label)}: ${sl.value.toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${unit}</title></path>`;
    angle = a2;
  });
  s += `<text x="${cx}" y="${cy - 6}" text-anchor="middle" font-size="26" font-weight="800" fill="${INK}">${slices[0].value.toLocaleString('id-ID', { maximumFractionDigits: decimals })}${unit}</text>`;
  s += `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="12" fill="${MUTED}">${esc(slices[0].label)}</text>`;
  slices.forEach((sl, i) => {
    const y = 34 + i * 36;
    const color = sl.color ?? palette[i % palette.length];
    s += `<rect x="280" y="${y - 12}" width="14" height="14" rx="3" fill="${color}"/><text x="302" y="${y}" font-size="13" fill="${INK}">${esc(sl.label)}</text><text x="548" y="${y}" text-anchor="end" font-size="13" font-weight="700" fill="${INK}">${sl.value.toLocaleString('id-ID', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${unit}</text>`;
  });
  return s + '</svg>';
}

export { TEAL, AMBER, RED, BLUE, TEAL_SOFT };
