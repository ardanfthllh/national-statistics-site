// Small SVG charts, drawn by hand: no library, no network, tiny first load.
// barChart(series, opts) draws vertical bars; lineChart(series, opts) draws a
// line with points. Both return an SVG string with labelled axes.

const NS = 'http://www.w3.org/2000/svg';

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
}

function niceMax(max) {
  const pow = Math.pow(10, Math.floor(Math.log10(max)));
  const n = max / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return step * pow;
}

function axisLabels(max, ticks) {
  const out = [];
  for (let i = 0; i <= ticks; i += 1) out.push((max * i) / ticks);
  return out;
}

export function barChart(series, opts) {
  const width = opts.width || 640;
  const height = opts.height || 260;
  const padL = 52;
  const padR = 12;
  const padT = 14;
  const padB = 30;
  const max = niceMax(Math.max(...series.map((d) => d.value)) * 1.05);
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const slot = innerW / series.length;
  const barW = Math.min(44, slot * 0.62);
  let bars = '';
  let labels = '';
  series.forEach((d, i) => {
    const x = padL + i * slot + (slot - barW) / 2;
    const h = (d.value / max) * innerH;
    const y = padT + innerH - h;
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${opts.color || '#0e7a6b'}"><title>${esc(d.year)}: ${esc(d.value)}</title></rect>`;
    labels += `<text x="${(padL + i * slot + slot / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#5a6b7a">${esc(d.year)}</text>`;
  });
  let grid = '';
  axisLabels(max, 4).forEach((v) => {
    const y = padT + innerH - (v / max) * innerH;
    grid += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="#e3e8ec" stroke-width="1"/><text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#5a6b7a">${opts.format ? opts.format(v) : v}</text>`;
  });
  const last = series[series.length - 1];
  const note = `<text x="${width - padR}" y="${padT + 2}" text-anchor="end" font-size="12" font-weight="600" fill="#12324f">${esc(last.year)}: ${esc(last.value)}${opts.unit ? ` ${esc(opts.unit)}` : ''}</text>`;
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(opts.label || 'Bar chart')}" xmlns="${NS}">${grid}${bars}${labels}${note}</svg>`;
}

export function lineChart(series, opts) {
  const width = opts.width || 640;
  const height = opts.height || 260;
  const padL = 52;
  const padR = 12;
  const padT = 14;
  const padB = 30;
  const values = series.map((d) => d.value);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const lo = min > 0 ? Math.max(0, min - (max - min) * 0.25) : min;
  const hi = niceMax(max * 1.02);
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const xAt = (i) => padL + (i / (series.length - 1)) * innerW;
  const yAt = (v) => padT + innerH - ((v - lo) / (hi - lo)) * innerH;
  let grid = '';
  axisLabels(hi - lo, 4).forEach((v, i) => {
    const val = lo + v;
    const y = yAt(val);
    grid += `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - padR}" y2="${y.toFixed(1)}" stroke="#e3e8ec" stroke-width="1"/><text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#5a6b7a">${opts.format ? opts.format(val) : val.toFixed(1)}</text>`;
  });
  const points = series.map((d, i) => `${xAt(i).toFixed(1)},${yAt(d.value).toFixed(1)}`).join(' ');
  let dots = '';
  let yearLabels = '';
  series.forEach((d, i) => {
    dots += `<circle cx="${xAt(i).toFixed(1)}" cy="${yAt(d.value).toFixed(1)}" r="3.5" fill="${opts.color || '#0e7a6b'}"><title>${esc(d.year)}: ${esc(d.value)}</title></circle>`;
    yearLabels += `<text x="${xAt(i).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="#5a6b7a">${esc(d.year)}</text>`;
  });
  const last = series[series.length - 1];
  const note = `<text x="${width - padR}" y="${padT + 2}" text-anchor="end" font-size="12" font-weight="600" fill="#12324f">${esc(last.year)}: ${esc(last.value)}${opts.unit ? ` ${esc(opts.unit)}` : ''}</text>`;
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(opts.label || 'Line chart')}" xmlns="${NS}">${grid}<polyline points="${points}" fill="none" stroke="${opts.color || '#0e7a6b'}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}${yearLabels}${note}</svg>`;
}

export function shareBars(groups, opts) {
  const width = opts.width || 640;
  const rowH = 34;
  const height = groups.length * rowH + 30;
  const padL = 110;
  const padR = 56;
  let rows = '';
  groups.forEach((g, i) => {
    const y = 14 + i * rowH;
    const w = ((width - padL - padR) * g.share) / 100;
    rows += `<text x="${padL - 10}" y="${y + 15}" text-anchor="end" font-size="12" fill="#12324f">${esc(g.group)}</text><rect x="${padL}" y="${y}" width="${w.toFixed(1)}" height="20" rx="3" fill="${opts.color || '#0e7a6b'}"/><text x="${padL + w + 8}" y="${y + 15}" font-size="12" font-weight="600" fill="#12324f">${g.share.toFixed(1)}%</text>`;
  });
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(opts.label || 'Share chart')}" xmlns="${NS}">${rows}</svg>`;
}
