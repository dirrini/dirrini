// node scripts/activity.mjs      — uses GitHub CLI authentication
// node scripts/activity.mjs --stdin < response.json
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const query = `query($cursor: String) {
  user(login: "dirrini") {
    contributionsCollection {
      contributionCalendar { weeks { contributionDays { date weekday contributionCount } } }
    }
    repositories(first: 100, after: $cursor, ownerAffiliations: [OWNER], privacy: PUBLIC, isFork: false) {
      pageInfo { hasNextPage endCursor }
      nodes {
        name isPrivate isFork owner { login }
        languages(first: 25, orderBy: { field: SIZE, direction: DESC }) {
          totalSize
          edges { size node { name color } }
        }
      }
    }
  }
}`;

function readUser(response) {
  if (response.errors?.length || !response.data?.user) throw Error('GitHub returned an incomplete response.');
  return response.data.user;
}

function collect() {
  if (process.argv.includes('--stdin')) return readUser(JSON.parse(readFileSync(0, 'utf8').replace(/^\uFEFF/, '')));
  const nodes = [];
  let cursor, user;
  do {
    const args = ['api', 'graphql', '-f', 'query=' + query];
    if (cursor) args.push('-f', 'cursor=' + cursor);
    user = readUser(JSON.parse(execFileSync('gh', args, { encoding: 'utf8', timeout: 60000, maxBuffer: 8e6 })));
    const { pageInfo, nodes: page } = user.repositories;
    nodes.push(...page);
    cursor = pageInfo.hasNextPage && pageInfo.endCursor;
  } while (cursor);
  user.repositories.nodes = nodes;
  return user;
}

const bg = '#ffffff', frost = '#f7faff', ice = '#eaf2ff', line = '#cbdaf4';
const ink = '#071a3a', dim = '#51627c', blue = '#0a58ff';
const levels = [ice, '#adcfff', '#6ea6ff', '#357aff', blue];
const months = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
const number = n => n.toLocaleString('en-US');
const round = n => +n.toFixed(2);
const escape = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
function formatDate(date) {
  const [year, month, day] = date.split('-');
  return `${months[+month - 1]} ${+day}, ${year}`;
}

const text = (x, y, value, size = 14, color = ink, weight = 500, anchor = 'start', display = false) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="${weight}" text-anchor="${anchor}"${display ? ' class="display"' : ''}>${escape(value)}</text>`;
const box = (x, y, w, h, r, color, stroke = 'none') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}" stroke="${stroke}"/>`;
function svg(height, title, body, width = 880) {
  return `<svg xmlns="http://www.w3.org/2000/svg" lang="en-US" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img">
<title>${escape(title)}</title>
<style>
text{font-family:Manrope,'Segoe UI',Arial,sans-serif;font-variant-numeric:tabular-nums}
.display{font-family:'Space Grotesk',Manrope,'Segoe UI',Arial,sans-serif;letter-spacing:-.025em}
@media (prefers-reduced-motion:no-preference) {
  @keyframes enter {from{opacity:.4;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}
  .week{animation:enter .55s ease-out both}
}
</style>
${body}
</svg>\n`;
}
function panel(height, title, note, body, width = 880, largeText = false) {
  return svg(height, `${title} · ${note}`, box(.5, .5, width - 1, height - 1, 18, bg, line)
    + text(25, largeText ? 44 : 35, title, largeText ? 30 : 19, ink, 700, 'start', true)
    + text(width - 25, largeText ? 44 : 35, note, largeText ? 24 : 14, dim, 500, 'end') + body, width);
}

function stats(days, projects, count, active, small = false) {
  const best = days.reduce((a, b) => a.contributionCount > b.contributionCount ? a : b);
  const metrics = [
    ['Contributions', count, 'Past 12 months', 'M2 12h5m10 0h5M17 12a5 5 0 1 1-10 0a5 5 0 1 1 10 0'],
    ['Active days', active, 'At least one contribution', 'M4 5h16v16H4zM4 10h16M8 3v4m8-4v4M9 15l2 2 4-4'],
    ['Daily high', best.contributionCount, active ? formatDate(best.date) : 'Past 12 months', 'M2 18l7-7 4 4 9-10m-7 0h7v7'],
    ['Public projects', projects.length, 'Excludes forks & profile', 'M5 18V4q0-2 2-2h12v19H7a2.5 2.5 0 1 1 0-5h12M9 6h6m-6 4h4'],
  ];
  const cols = small ? 2 : 4;
  return svg(small ? 300 : 144, metrics.map(([name, value]) => name + ' · ' + number(value)).join(', '),
    metrics.map(([label, value, info, path], i) =>
      `<g transform="translate(${(i % cols) * 223} ${Math.floor(i / cols) * 156})">` + box(.5, .5, 210, 143, 18, i === 0 ? frost : bg, line)
      + text(19, 35, label, 16, ink, 700, 'start', true)
      + box(164, 13, 34, 34, 11, ice)
      + `<path d="${path}" transform="translate(170 19) scale(.91)" fill="none" stroke="${blue}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`
      + text(18, 89, number(value), value >= 100000 ? 36 : 43, i === 0 ? blue : ink, 700, 'start', true)
      + text(19, 120, info, 14, dim) + '</g>').join(''), small ? 434 : 880);
}

function languages(projects, small = false) {
  const shares = new Map();
  let total = 0;
  for (const { languages } of projects) {
    const bytes = languages.totalSize ?? languages.edges.reduce((sum, edge) => sum + edge.size, 0);
    if (!bytes) continue;
    total++;
    for (const { size, node } of languages.edges) {
      const color = /^#[a-f\d]{6}$/i.test(node.color) ? node.color : dim;
      const item = shares.get(node.name) ?? { name: node.name, color, weight: 0 };
      item.weight += size / bytes;
      shares.set(node.name, item);
    }
  }
  const items = [...shares.values()].sort((a, b) => b.weight - a.weight).slice(0, 7);
  const rest = total - items.reduce((sum, item) => sum + item.weight, 0);
  if (rest > 1e-8) items.push({ name: 'Other', color: '#8490aa', weight: rest });
  const cols = small ? 2 : 4, panelWidth = small ? 460 : 880;
  let x = 25;
  let bar = '', legend = '';
  items.forEach(({ name, color, weight }, i) => {
    const pct = weight * 100 / total;
    const width = (panelWidth - 50) * weight / total;
    bar += box(round(x), 55, round(width), 15, 0, color);
    x += width;
    const col = 25 + 211 * (i % cols), row = 104 + 30 * Math.floor(i / cols);
    const label = pct < .05 ? '<0.1%' : pct.toFixed(1) + '%';
    legend += box(col, row - 10, 10, 10, 5, color, 'rgba(7,26,58,.16)')
      + text(col + 17, row, name, name.length > 14 ? 12 : 14, ink, 600)
      + text(col + 193, row, label, 14, dim, 600, 'end');
  });
  return panel(98 + 30 * Math.max(1, Math.ceil(items.length / cols)), 'Languages', 'Average per public repo · no forks',
    '<clipPath id="bar">' + box(25, 55, panelWidth - 50, 15, 7, ink) + '</clipPath>'
    + '<g clip-path="url(#bar)">' + bar + '</g>' + box(25, 55, panelWidth - 50, 15, 7, 'none', 'rgba(7,26,58,.12)')
    + (legend || text(25, 104, 'No languages detected.')), panelWidth);
}

function monthLabel(weeks, i, small) {
  const monthAt = index => weeks[index]?.contributionDays[0].date.slice(5, 7);
  const month = monthAt(i);
  if (month === monthAt(i - 1) || i >= weeks.length - 1) return '';
  // Leave enough room between the first two labels when the range starts mid-month.
  if (i === 0 && month !== monthAt(small ? 3 : 1)) return '';
  return months[+month - 1];
}

function calendar(weeks, period, level, small = false) {
  const step = Math.min(17, (small ? 772 : 797) / weeks.length);
  const left = (small ? 465 : 452) - weeks.length * step / 2;
  const legend = small ? 23 : 12;
  const offset = small ? 30 : 0;
  let body = '';
  weeks.forEach(({ contributionDays }, i) => {
    const x = round(left + step * i);
    const month = monthLabel(weeks, i, small);
    if (month) body += text(x, 64 + offset, month, legend, dim);
    body += `<g class="week" style="animation-delay:${i * 13}ms">`;
    for (const { weekday, contributionCount } of contributionDays) {
      body += box(x, round(75 + offset + step * weekday), round(step - 3), round(step - 3), 3, levels[level(contributionCount)]);
    }
    body += '</g>\n';
  });
  for (const [j, day] of [[1,'Mon'], [3,'Wed'], [5,'Fri']]) body += text(round(left - 9), round((small ? 119 : 85) + j * step), day, legend, dim, 500, 'end');
  const legendY = small ? 248 : 205;
  body += text(small ? 667 : 714, legendY, 'Less', legend, dim, 500, 'end') + text(small ? 805 : 825, legendY, 'More', legend, dim);
  const side = small ? 19 : 13;
  levels.forEach((color, i) => { body += box((small ? 678 : 725) + i * (side + 6), legendY + 2 - side, side, side, 3, color); });
  return panel(small ? 270 : 224, 'Daily contributions', period, body, 880, small);
}

function city(weeks, period, level, max, streak, average, small = false) {
  const step = 713 / weeks.length;
  const value = small ? 30 : 19, label = small ? 23 : 13, xAvg = small ? 573 : 650;
  let body = text(850, small ? 96 : 75, `${streak} ${streak === 1 ? 'day' : 'days'}`, value, blue, 700, 'end', true)
    + text(850, small ? 128 : 95, 'Longest streak', label, dim, 500, 'end')
    + text(xAvg, small ? 96 : 75, average, value, blue, 700, 'end', true)
    + text(xAvg, small ? 128 : 95, 'Average per active day', label, dim, 500, 'end');
  // Project the grid onto the image plane. Height represents daily contributions.
  const a = round(step * .84), b = 1.8, c = -8.4, d = 5.2;
  const top = `l${a} ${b} ${c} ${d} -${a} -${b}z`;
  weeks.forEach(({ contributionDays }, i) => {
    const x = 120 + i * step, y = (small ? 214 : 158) + i * 2.15;
    const month = monthLabel(weeks, i, small);
    if (month) body += text(round(x - 83), round(y + (small ? 68 : 60)), month, small ? 22 : 12, dim);
    body += `<g class="week" style="animation-delay:${i * 13}ms">`;
    for (const { weekday, contributionCount: n } of contributionDays) {
      const h = n ? round(5 + 79 * Math.sqrt(n / max)) : 2;
      const px = round(x - 10 * weekday), py = round(y + 6.2 * weekday);
      const color = levels[level(n)];
      body += `<g transform="translate(${px} ${py})" fill="${color}">`
        + `<path d="M0 -${h}${top}M${c} ${d}v-${h}l${a} ${b} 8.4 -${d}v${h}l-8.4 ${d}z"/>`
        + `<path fill="#153f8b" opacity=".16" d="M${c} ${d}v-${h}l${a} ${b}v${h}z"/>`
        + `<path fill="#0a347f" opacity=".32" d="M${a} ${b}v-${h}l${c} ${d}v${h}z"/></g>`;
    }
    body += '</g>\n';
  });
  body += text(25, small ? 406 : 333, 'Each column represents one day.', small ? 24 : 14, ink, 600)
    + text(25, small ? 438 : 353, 'Taller columns mean more contributions.', label, dim);
  return panel(small ? 462 : 375, 'Contributions in 3D', period, body, 880, small);
}

export function renderActivity(user) {
  const projects = user.repositories.nodes.filter(r => !r.isPrivate && !r.isFork
    && r.owner.login.toLowerCase() === 'dirrini' && r.name.toLowerCase() !== 'dirrini');
  const weeks = user.contributionsCollection.contributionCalendar.weeks;
  const days = weeks.flatMap(w => w.contributionDays);
  if (!days.length) throw Error('The contribution calendar is empty.');
  const count = days.reduce((sum, day) => sum + day.contributionCount, 0);
  const active = days.filter(day => day.contributionCount).length;
  const average = (count / (active || 1)).toFixed(1);
  const period = formatDate(days[0].date) + ' – ' + formatDate(days.at(-1).date);
  const max = Math.max(1, ...days.map(d => d.contributionCount));
  const level = n => Math.ceil(4 * Math.sqrt(n / max));
  let streak = 0, current = 0;
  for (const day of days) {
    current = day.contributionCount ? current + 1 : 0;
    streak = Math.max(streak, current);
  }
  const images = {};
  for (const small of [false, true]) {
    const suffix = small ? '-small' : '';
    images['stats' + suffix] = stats(days, projects, count, active, small);
    images['languages' + suffix] = languages(projects, small);
    images['calendar' + suffix] = calendar(weeks, period, level, small);
    images['city' + suffix] = city(weeks, period, level, max, streak, average, small);
  }
  return images;
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const images = renderActivity(collect());
  const output = new URL('../profile/', import.meta.url);
  mkdirSync(output, { recursive: true });
  for (const [name, image] of Object.entries(images)) writeFileSync(new URL(name + '.svg', output), image);
}
