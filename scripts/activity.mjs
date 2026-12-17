// node scripts/activity.mjs      — usa a autenticação do GitHub CLI
// node scripts/activity.mjs --stdin < resposta.json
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
  if (response.errors?.length || !response.data?.user) throw Error('Resposta incompleta do GitHub.');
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

const bg = '#11131b', line = '#292e42', ink = '#f0f2fa', dim = '#abb1ca';
const lilac = '#b499ff', cyan = '#41d9ef', mint = '#5ee6aa', pink = '#fa8bc4';
const levels = ['#262b40', '#493582', '#7650d1', '#a583ff', '#d6c6ff'];
const months = 'jan fev mar abr mai jun jul ago set out nov dez'.split(' ');
const number = n => n.toLocaleString('pt-BR');
const round = n => +n.toFixed(2);
const escape = s => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
function dateBR(date) {
  const [year, month, day] = date.split('-');
  return `${day} ${months[+month - 1]} ${year}`;
}

const text = (x, y, value, size = 14, color = ink, weight = 500, anchor = 'start', mono = false) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" font-weight="${weight}" text-anchor="${anchor}"${mono ? ' class="mono"' : ''}>${escape(value)}</text>`;
const box = (x, y, w, h, r, color, stroke = 'none') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}" stroke="${stroke}"/>`;
function svg(height, title, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="880" height="${height}" viewBox="0 0 880 ${height}" role="img">
<title>${escape(title)}</title>
<style>
text{font-family:'Segoe UI',Arial,sans-serif}
.mono{font-family:'Cascadia Code',Consolas,monospace;letter-spacing:.45px}
@media (prefers-reduced-motion:no-preference) {
  @keyframes enter {from{opacity:.4;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}
  .week{animation:enter .55s ease-out both}
}
</style>
${body}
</svg>\n`;
}
function panel(height, title, note, body) {
  return svg(height, `${title} · ${note}`, box(.5, .5, 879, height - 1, 14, bg, line)
    + text(25, 35, title, 15, lilac, 700, 'start', true)
    + text(855, 35, note, 14, dim, 500, 'end') + body);
}

function stats(days, projects, count, active) {
  const best = days.reduce((a, b) => a.contributionCount > b.contributionCount ? a : b);
  const metrics = [
    ['Contribuições', count, 'Últimos 12 meses', lilac, 'M2 12h5m10 0h5M17 12a5 5 0 1 1-10 0a5 5 0 1 1 10 0'],
    ['Dias ativos', active, `De ${days.length} dias`, cyan, 'M4 5h16v16H4zM4 10h16M8 3v4m8-4v4M9 15l2 2 4-4'],
    ['Recorde diário', best.contributionCount, active ? dateBR(best.date) : 'Últimos 12 meses', mint, 'M2 18l7-7 4 4 9-10m-7 0h7v7'],
    ['Projetos públicos', projects.length, 'Sem forks ou perfil', pink, 'M5 18V4q0-2 2-2h12v19H7a2.5 2.5 0 1 1 0-5h12M9 6h6m-6 4h4'],
  ];
  return svg(144, metrics.map(([name, value]) => name + ' · ' + number(value)).join(', '),
    metrics.map(([label, value, info, color, path], i) =>
      `<g transform="translate(${i * 223} 0)">` + box(.5, .5, 210, 143, 14, bg, line)
      + text(19, 34, label, 16, color, 650)
      + `<path d="${path}" transform="translate(169 16)" fill="none" stroke="${color}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>`
      + text(18, 89, number(value), value >= 100000 ? 36 : 43, ink, 750)
      + text(19, 120, info, 14, dim) + '</g>').join(''));
}

function languages(projects) {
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
  if (rest > 1e-8) items.push({ name: 'Outras', color: '#8490aa', weight: rest });
  let x = 25;
  let bar = '', legend = '';
  items.forEach(({ name, color, weight }, i) => {
    const pct = weight * 100 / total;
    const width = 830 * weight / total;
    bar += box(round(x), 55, round(width), 15, 0, color);
    x += width;
    const col = 25 + 211 * (i % 4), row = 104 + 30 * Math.floor(i / 4);
    const label = pct < .05 ? '<0,1%' : pct.toFixed(1).replace('.', ',') + '%';
    legend += box(col, row - 10, 10, 10, 5, color)
      + text(col + 17, row, name, name.length > 14 ? 12 : 14, ink, 600)
      + text(col + 193, row, label, 13, dim, 500, 'end', true);
  });
  return panel(items.length > 4 ? 158 : 128, 'LINGUAGENS', 'Média por projeto público · sem forks',
    '<clipPath id="bar">' + box(25, 55, 830, 15, 7, ink) + '</clipPath>'
    + '<g clip-path="url(#bar)">' + bar + '</g>' + (legend || text(25, 104, 'Sem linguagens identificadas.')));
}

function calendar(weeks, period, level) {
  const step = Math.min(17, 797 / weeks.length);
  const left = 452 - weeks.length * step / 2;
  let body = '', last = '';
  weeks.forEach(({ contributionDays }, i) => {
    const x = round(left + step * i);
    const month = months[+contributionDays[0].date.slice(5, 7) - 1];
    if (month !== last && i < weeks.length - 1 && (i || contributionDays[0].date.slice(8) < '23')) {
      body += text(x, 64, month, 12, dim);
    }
    last = month;
    body += `<g class="week" style="animation-delay:${i * 13}ms">`;
    for (const { weekday, contributionCount } of contributionDays) {
      body += box(x, round(75 + step * weekday), round(step - 3), round(step - 3), 3, levels[level(contributionCount)]);
    }
    body += '</g>\n';
  });
  for (const [j, day] of [[1,'seg'], [3,'qua'], [5,'sex']]) body += text(round(left - 9), round(85 + j * step), day, 12, dim, 500, 'end');
  body += text(714, 205, 'menos', 12, dim, 500, 'end') + text(825, 205, 'mais', 12, dim);
  levels.forEach((color, i) => { body += box(725 + i * 19, 194, 13, 13, 3, color); });
  return panel(224, 'CONTRIBUIÇÕES POR DIA', period, body);
}

function city(weeks, period, level, max, streak, average) {
  const step = 713 / weeks.length;
  let body = text(850, 75, `${streak} ${streak === 1 ? 'dia seguido' : 'dias seguidos'}`, 19, cyan, 700, 'end')
    + text(850, 95, 'Maior sequência', 13, dim, 500, 'end')
    + text(650, 75, average, 19, mint, 700, 'end')
    + text(650, 95, 'Média por dia ativo', 13, dim, 500, 'end');
  // Dois vetores da grade projetados no plano da imagem. O eixo vertical representa o volume diário.
  const a = round(step * .84), b = 1.8, c = -8.4, d = 5.2;
  const top = `l${a} ${b} ${c} ${d} -${a} -${b}z`;
  let last = '';
  weeks.forEach(({ contributionDays }, i) => {
    const x = 120 + i * step, y = 158 + i * 2.15;
    const month = months[+contributionDays[0].date.slice(5, 7) - 1];
    if (month !== last && i < weeks.length - 1 && (i || contributionDays[0].date.slice(8) < '23')) {
      body += text(round(x - 83), round(y + 60), month, 12, dim);
    }
    last = month;
    body += `<g class="week" style="animation-delay:${i * 13}ms">`;
    for (const { weekday, contributionCount: n } of contributionDays) {
      const h = n ? round(5 + 79 * Math.sqrt(n / max)) : 2;
      const px = round(x - 10 * weekday), py = round(y + 6.2 * weekday);
      const color = levels[level(n)];
      body += `<g transform="translate(${px} ${py})" fill="${color}">`
        + `<path d="M0 -${h}${top}M${c} ${d}v-${h}l${a} ${b} 8.4 -${d}v${h}l-8.4 ${d}z"/>`
        + `<path fill="#080a17" opacity=".32" d="M${c} ${d}v-${h}l${a} ${b}v${h}z"/>`
        + `<path fill="#080a17" opacity=".55" d="M${a} ${b}v-${h}l${c} ${d}v${h}z"/></g>`;
    }
    body += '</g>\n';
  });
  body += text(25, 333, 'Cada coluna representa um dia.', 14, ink, 600)
    + text(25, 353, 'Quanto mais alta, mais contribuições.', 13, dim);
  return panel(375, 'ATIVIDADE EM 3D', period, body);
}

export function renderActivity(user) {
  const projects = user.repositories.nodes.filter(r => !r.isPrivate && !r.isFork
    && r.owner.login.toLowerCase() === 'dirrini' && r.name.toLowerCase() !== 'dirrini');
  const weeks = user.contributionsCollection.contributionCalendar.weeks;
  const days = weeks.flatMap(w => w.contributionDays);
  if (!days.length) throw Error('O calendário não retornou dias.');
  const count = days.reduce((sum, day) => sum + day.contributionCount, 0);
  const active = days.filter(day => day.contributionCount).length;
  const average = (count / (active || 1)).toFixed(1).replace('.', ',');
  const period = dateBR(days[0].date) + ' – ' + dateBR(days.at(-1).date);
  const max = Math.max(1, ...days.map(d => d.contributionCount));
  const level = n => Math.ceil(4 * Math.sqrt(n / max));
  let streak = 0, current = 0;
  for (const day of days) {
    current = day.contributionCount ? current + 1 : 0;
    streak = Math.max(streak, current);
  }
  return {
    stats: stats(days, projects, count, active),
    languages: languages(projects),
    calendar: calendar(weeks, period, level),
    city: city(weeks, period, level, max, streak, average),
  };
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const images = renderActivity(collect());
  const output = new URL('../profile/', import.meta.url);
  mkdirSync(output, { recursive: true });
  for (const [name, image] of Object.entries(images)) writeFileSync(new URL(name + '.svg', output), image);
}
