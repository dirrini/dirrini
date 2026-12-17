// Edit the content here, then run node scripts/profile.mjs to regenerate the README and artwork.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const owner = 'https://github.com/dirrini';
const site = 'https://dirrini.tech/en';
const linkedIn = 'https://linkedin.com/in/diego-smarrini';
const root = new URL('../', import.meta.url);
mkdirSync(new URL('profile/', root), {recursive: true});
const save = (path, data) => writeFileSync(new URL(path, root), data.trim() + '\n');
const escape = str => String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const navy = '#071a3a', gray = '#51627c', panel = '#ffffff', edge = '#cbdaf4';
const blue = '#0a58ff', ice = '#eaf2ff', sky = '#287ff8';
function text(x,y,value,size=16,fill=navy,weight=400,style='') {
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="${weight}" ${style}>${escape(value)}</text>`;
}
const mono = (x,y,value,size=15,fill=navy,weight=500,style='') =>
  text(x,y,value,size,fill,weight,`class="mono" ${style}`);
const box = (x,y,w,h,r,fill,stroke='none',attrs='') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" ${attrs}/>`;
const dot = (x,y,r,color,attrs='') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" ${attrs}/>`;
const group = (x,y,parts,attrs='') => `<g transform="translate(${x} ${y})" ${attrs}>${parts}</g>`;
const middle = 'text-anchor="middle"', end = 'text-anchor="end"';
function svg(name,w,h,title,content) {
  save(`profile/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" role="img" lang="en-US" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<title>${escape(title)}</title>
<style>
text{font-family:Manrope,"Segoe UI",Arial,sans-serif}
text[font-weight="750"],text[font-weight="700"]{font-family:"Space Grotesk","Segoe UI",Arial,sans-serif}
.mono{font-family:"Cascadia Mono",Consolas,"Liberation Mono",monospace}
@media(prefers-reduced-motion:no-preference){
 @keyframes blink{50%{opacity:.18}}
 .pulse{animation:blink 2s ease-in-out infinite}
}
</style>
${content}
</svg>`);
}
const frame = (w,h,r=22,fill=panel) => box(.75,.75,w-1.5,h-1.5,r,fill,edge,'stroke-width="1.5"');
const brand = readFileSync(new URL('profile/dirrini.png', root)).toString('base64');
const heroAlt = 'Diego Smarrini · Software Engineer · Full-stack web development, APIs, and cloud infrastructure';
function hero(small) {
  const [w,h] = small ? [460,285] : [920,325];
  const x=small?24:48;
  const logoSize=small?56:126;
  const tile=small?87:212;
  const mark=`<image width="${logoSize}" height="${logoSize}" x="${-logoSize/2}" y="${-logoSize/2}" xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="data:image/png;base64,${brand}"/>`;
  const badge=group(small?391:732,small?60:163,
      [1,1.22,1.43].map(s=>dot(0,0,tile*s*.55,'none','stroke="#80baff" stroke-opacity=".44"')).join('')
    + group(0,0,box(-tile/2,-tile/2,tile,tile,tile*.19,'url(#fold)')+
      box(-tile*.44,-tile*.44,tile*.88,tile*.88,tile*.16,'url(#grid)','#ffffff','stroke-opacity=".36"')
      +dot(0,0,tile*.44,'#ffffff','fill-opacity=".19"')+dot(0,0,tile*.38,'#ffffff'),
      'class="tile"')
    + mark
    + `<g class="orbit">${dot(tile*.67,0,small?4:7,'#4796ff')}${dot(-tile*.67,0,small?3:5,blue)}</g>`);
  const captions = ['Full-stack web development','API design and database performance','Cloud infrastructure'];
  const typing = captions.map((s,i)=>`<g class="type t${i}">${text(22,0,s,small?16:19,gray,500)}</g>`).join('');
  const header = `<text x="${x}" y="${small?42:58}" font-size="${small?19:23}" font-weight="750" letter-spacing="-.9"><tspan fill="${navy}">dirrini</tspan><tspan fill="${blue}">.tech</tspan></text>`
    + text(x-2,small?166:154,'Diego Smarrini',small?52:68,navy,750,'letter-spacing="-2.2"')
    + text(x-1,small?206:207,'Software Engineer',small?29:40,blue,700,'letter-spacing="-1.25"')
    + group(x+1,small?251:270,dot(6,-6,9,blue,'opacity=".11"')+dot(6,-6,4,blue,'class="pulse"')+typing);
  svg(small?'cover-small':'cover',w,h,heroAlt,`<defs>
<linearGradient id="wash" x2="1" y2=".45"><stop stop-color="#ffffff"/><stop offset=".64" stop-color="#f1f7ff"/><stop offset="1" stop-color="#ddecff"/></linearGradient>
<linearGradient id="fold" x2=".6" y2="1"><stop stop-color="#86caff"/><stop offset=".56" stop-color="#3385ff"/><stop offset="1" stop-color="${blue}"/></linearGradient>
<pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M0 28V0H28" fill="none" stroke="#fff" stroke-opacity=".4"/></pattern>
<clipPath id="edge">${box(1,1,w-2,h-2,27,panel)}</clipPath>
</defs>
<style>
.tile{transform:rotate(-7deg)}
.t1,.t2{opacity:0}
@media(prefers-reduced-motion:no-preference){
 @keyframes orbit{to{transform:rotate(360deg)}}
 @keyframes type{0%,33.33%,100%{opacity:0;clip-path:inset(0 100% 0 0)}1%{opacity:1}10%,30%{opacity:1;clip-path:inset(0 0 0 0)}}
 .type{animation:type 15s steps(27,end) infinite;transform-box:fill-box;opacity:0}
 .t1{animation-delay:5s}.t2{animation-delay:10s}
 .orbit{animation:orbit 32s linear infinite}
}
</style>
${box(.75,.75,w-1.5,h-1.5,28,'url(#wash)',edge,'stroke-width="1.5"')}
<g clip-path="url(#edge)">${badge}</g>
${header}`);
}

function section(index,title,command){
  const file = `section-${index}`;
  for (const small of [true,false]) {
    const w=small?500:880, h=small?56:66;
    svg(file+(small?'-small':''),w,h,`${index} / ${title}`,frame(w,h,h/2)
     +dot(h/2,h/2,h/2-7,ice)
     +text(h/2,small?34:40,index,small?16:18,blue,700,middle)
     +text(h+4,small?36:42,title.split(' · ')[0],small?23:27,navy,700,'letter-spacing="-.65"')
     +(title.endsWith(' · Ongoing') ? group(small?218:255,small?14:17,
        box(0,0,small?105:118,small?28:32,16,ice)
        +dot(16,small?14:16,4,blue,'class="pulse"')
        +text(28,small?19:22,'Ongoing',small?15:17,blue,700)) : '')
     +mono(w-25,small?33:39,'$ '+command,small?13:16,gray,500,end));
  }
  return '## '+picture(file,`${index} / ${title}`);
}
const picture = (name,alt) => `<picture><source media="(max-width: 700px)" srcset="profile/${name}-small.svg"><img src="profile/${name}.svg" width="100%" alt="${escape(alt)}"></picture>`;
const bio = [
  'For over 20 years, I’ve built enterprise web applications with ColdFusion,',
  'Lucee, PHP, and JavaScript. I design REST APIs, tune SQL queries, and',
  'deploy applications to the cloud.'
];
const faith = ['God comes first in my life.', 'My faith guides how I live and work.'];
const gaming = ['I’m also a gaming enthusiast.', 'I contribute to public PS5 projects.'];
const coffee = 'My fuel? Coffee. It’s a runtime dependency.';
const skills = [
  ['FRONTEND','React, Vue 3, Next.js, Tailwind CSS'],
  ['BACKEND','ColdFusion, Lucee, PHP, Node.js'],
  ['DATABASES','Oracle, SQL Server, PostgreSQL, MySQL'],
  ['CLOUD','AWS, Google Cloud, Azure, OCI']
];
const aboutAlt = [...faith,...bio,...gaming,coffee,...skills.map(([label,items])=>`${label} · ${items}.`)].join(' ');
function about(small) {
  const w=small?460:880, x=small?24:35;
  const work = small ? [
    'For over 20 years, I’ve built enterprise web',
    'applications with ColdFusion, Lucee, PHP,',
    'and JavaScript. I design REST APIs, tune',
    'SQL queries, and deploy applications',
    'to the cloud.'
  ] : bio;
  if (work.join(' ') !== bio.join(' ')) throw Error('About text differs across screen sizes.');
  const size = small ? 17 : 20;
  let y = small ? 38 : 43;
  function paragraph(lines, color, weight = 500) {
    const content = lines.map((s,i)=>text(x,y+29*i,s,size,color,weight)).join('\n');
    y += 29*lines.length + 12;
    return content;
  }
  const intro = paragraph(small ? faith : [faith.join(' ')],blue,700)
    + paragraph(work,navy)
    + paragraph(small ? gaming : [gaming.join(' ')],navy);
  const cup = group(x,y-18,
    '<path d="M2 7h15v6a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6zM17 8h2a3 3 0 0 1 0 6h-2M6 4V1M10 4V1M14 4V1M1 22h18" fill="none" stroke="#0a58ff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>');
  const rule = y + 30;
  const h = rule + (small ? 190 : 165);
  svg('about'+(small?'-small':''),w,h,aboutAlt,frame(w,h,24,'#f7faff')
    + intro + cup + text(x+33,y,coffee,size,blue,500)
    +box(x,rule,w-x*2,1,0,edge)+box(x,rule-1,62,3,1.5,blue)
    +skills.map(([a,b],i)=>{
      const y=rule+(small?40:37)+i*(small?39:33);
      return dot(x+5,y-5,4,sky)
        + text(x+21,y,a,small?13:14,blue,700,'letter-spacing=".8"')+text(small?143:210,y,b,small?16:18,navy,450);
    }).join('\n'));
}

const areas = [
  ['Web applications','Responsive design',['I build accessible interfaces','with React and Next.js.'],'M2 5h26v21H2zM2 11h26M7 8h.2M11 8h.2M7 16h6m-6 5h12'],
  ['Integrations','API design',['I connect internal systems to','third-party services via REST.'],'M11 8l-8 7 8 7m8-14 8 7-8 7M17 4l-4 22'],
  ['Infrastructure','Cloud deployments',['I manage Windows and Linux','servers and CI/CD pipelines.'],'M3 3H27V13H3zM3 17H27V27H3zM8 8h1m-1 14h1M16 8h6m-6 14h6']
];
function experience(small) {
  const w=small?460:880;
  const cards = areas.map(([label,topic,detail,path],i)=>{
    const W=small?460:284, H=small?129:202, X=small?89:22;
    return group(small?0:i*298, small?i*140:0,frame(W,H,22,i===0?ice:panel)
      +dot(small?45:44,small?61:46,23,blue,'opacity=".10"')
      +group(small?30:29,small?46:31,`<path d="${path}" fill="none" stroke="${blue}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`)
      +text(small?X:80,small?29:51,label.toUpperCase(),13,blue,700,'letter-spacing=".8"')
      +text(X,small?57:106,topic,small?21:20,navy,700)
      +detail.map((line,j)=>text(X,(small?84:142)+j*23,line,small?17:16,gray)).join(''));
  }).join('\n');
  svg(small?'experience-small':'experience',w,small?409:202,'Responsive web interfaces, REST API integrations, Windows and Linux server administration, and CI/CD pipelines',cards);
}

const contributions = [
  {
    file: 'retroarch', title: 'RetroArch for PS5', category: 'Emulation',
    pr: 122, repo:'mihawk-99/PS5_RetroArch', state: 'Merged',
    lines: ['I enabled on-screen achievement alerts','and bundled the fonts and icons they','use during gameplay.']
  },
  {
    file: 'padrino', title: 'Padrino Store', category: 'Jailbroken PS5 consoles',
    pr: 5, repo:'B4ckd0orl/Padrino-Store', state:'Submitted',
    lines: ['I proposed restoring download progress','after a restart, even when the original','queue entry is missing.']
  }
];
function contributionCard({file,title,category,pr,repo,state,lines}) {
  const color = blue;
  const url = `https://github.com/${repo}/pull/${pr}`;
  const alt = `${title} · ${category}. ${lines.join(' ')} PR #${pr} · ${state}.`;
  const pad = `<path d="M10 7h27c5 0 7 4 8 8l4 16c1 6-4 9-9 5l-8-8H17l-8 8c-5 4-10 1-9-5l4-16c1-4 2-8 6-8Z" fill="${color}" fill-opacity=".12" stroke="${color}" stroke-width="2.5"/>
    <path d="M9 18h10m-5-5v10" stroke="${color}" stroke-width="3" stroke-linecap="round"/>
    ${dot(33,20.5,2.5,sky)}${dot(39,15,2.5,blue)}`;
  svg(file,420,232,alt,`<defs><linearGradient id="ink" x2="1" y2="1"><stop stop-color="${color}" stop-opacity=".12"/><stop offset=".8" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
${frame(420,232)}${box(1,1,418,230,22,'url(#ink)')}
${group(342,20,pad)}
${text(23,34,category.toUpperCase(),13,color,700,'letter-spacing="1.05"')}
${text(22,76,title,29,navy,750,'letter-spacing="-.8"')}
${lines.map((line,i)=>text(23,107+i*23,line,17,gray)).join('\n')}
${box(23,172,374,1,0,edge)}
${group(24,187,`<path d="M3 5v10m13 0V8c0-5-4-5-8-5m3-3-3 3 3 3" stroke="${color}" fill="none" stroke-width="2"/>`+
  [[3,3],[3,17],[16,17]].map(([x,y])=>dot(x,y,2.4,panel,`stroke="${color}" stroke-width="2"`)).join(''))}
${mono(54,203,`PR #${pr}`,16,color,700)}
${text(147,203,state,16,navy,600)}
<path d="M377 205l13-13m-12 0h12v12" fill="none" stroke="${color}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>`);
  return `<a href="${url}"><img src="profile/${file}.svg" alt="${escape(alt)}" width="400"></a>`;
}

const tabor = [
  ['tabor-flow','TaborFlow','Project management',
    ['Teams assign tasks and track deadlines','on a shared timeline. Each organization','has its own private workspace.'],['React','GraphQL','PostgreSQL'],'https://tabor-flow.dirrini.tech/'],
  ['tabor-ads','TaborAds','Ad analytics',
    ['Tracks clicks and conversions in real time.','Teams can simulate traffic to test how','campaigns appear on the dashboard.'],['Laravel','Vue 3','MySQL'],'https://tabor-ads.dirrini.tech/'],
  ['tabor-voice','TaborVoice','Customer reviews',
    ['Collects customer feedback and uses AI','to identify recurring themes and suggest','replies to reviews.'],['Node.js','Express','Supabase']],
  ['tabor-lane','TaborLane','Kanban boards',
    ['Organizes tasks on Kanban boards and','alerts the team when a card moves to','another column.'],['Lucee','ColdBox','PostgreSQL']]
];
const moreProjects = [
  ['arteira-shop','Arteira','E-commerce',
    ['A storefront for handmade goods with','inventory tracking and checkout through','Mercado Pago.'],['React','Flask','MongoDB']],
  ['book-tracker','Book Tracker','Reading',
    ['Readers can build reading lists, track','their progress, and save ratings and','notes for each book.'],['Next.js','Node.js','PostgreSQL']],
  ['po-integration-example','Nexus Orders','Systems integration',
    ['Simulates purchase orders and queues','them in RabbitMQ for delivery to a','GraphQL API.'],['Angular','ASP.NET Core','RabbitMQ']],
  ['php-oauth','PHP OAuth','Authentication',
    ['Shows how to use Hybridauth to support','multiple sign-in providers in a PHP app.'],['PHP','Hybridauth','Docker']]
];
function liveSite([slug,title,,,,url]) {
  const host = new URL(url).hostname;
  const alt = `Visit ${title} at ${host}`;
  svg(`${slug}-site`,420,74,alt,
    box(0,0,420,74,19,blue)
    + dot(38,37,22,panel,'opacity=".14"')
    + group(38,37,`<circle r="12"/><ellipse rx="5.5" ry="12"/><path d="M-12 0h24"/>`,
      'fill="none" stroke="#fff" stroke-width="1.8"')
    + text(76,33,`Visit ${title}`,20,panel,700)
    + text(76,54,host,15,'#e9f3ff',500)
    + '<path d="M376 45l16-16m-16 0h16v16" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>');
  return `<a href="${url}"><img src="profile/${slug}-site.svg" alt="${alt}" width="400"></a>`;
}
function labBadge() {
  return group(288,13,
    box(0,0,76,28,14,ice,edge)
    + '<path d="M15 6h7m-6 0v6l-5 8q-.6 2 2 2h11q2.6 0 2-2l-5-8V6M14 16h9" fill="none" stroke="#0a58ff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>'
    + text(33,19,'Lab',14,blue,700));
}
function repoCard([slug,title,category,copy,technologies],index) {
  const w=420,h=232;
  const isLab = ['po-integration-example','php-oauth'].includes(slug);
  let x=23;
  const tags = technologies.map(s=>{
    const width = Math.ceil(s.length*8.25+24);
    const shape = box(x,184,width,27,13.5,ice)
      +text(x+width/2,202.5,s,13.5,blue,600,middle);
    x += width+8;
    return shape;
  }).join('');
  const alt = `${title} on GitHub · ${isLab ? 'Lab · ' : ''}${category}. ${copy.join(' ')} ${technologies.join(', ')}.`;
  svg(slug,w,h,alt,`${frame(w,h,22,index%3===0?'#f7faff':panel)}
${text(23,34,category.toUpperCase(),13,blue,700,'letter-spacing="1.05"')}
${isLab ? labBadge() : ''}${text(394,34,String(index+1).padStart(2,'0'),15,blue,700,end)}
<path d="M377 75l13-13m-12 0h12v12" fill="none" stroke="${blue}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
${text(22,76,title,30,navy,750,'letter-spacing="-.8"')}
${copy.map((line,i)=>text(23,107+i*23,line,17,gray)).join('\n')}
${tags}`);
  return `<a href="${owner}/${slug}"><img src="profile/${slug}.svg" alt="${escape(alt)}" width="400"></a>`;
}
const buttons=[
  ['linkedin',linkedIn,'LinkedIn',111,'<path d="M4 8v10M4 4h.01M9 18V8m0 4c0-5 8-6 8 0v6" stroke-width="3"/>'],
  ['site',site,'Portfolio',130,'<circle cx="11" cy="11" r="9"/><ellipse cx="11" cy="11" rx="4" ry="9"/><path d="M2 11h18"/>'],
  ['projects',`${owner}?tab=repositories`,'Projects',113,'<path d="M2 5h6l2 3h10v10H2z"/>']
];
function button([slug,url,label,w,icon],i) {
  const color = i===1?panel:blue;
  svg(`link-${slug}`,w,40,label,frame(w,40,20,i===1?blue:panel)
    +group(12,9,icon,`stroke="${color}" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"`)
    +text((w+25)/2,25,label,15,i===1?panel:navy,700,middle));
  return `<a href="${url}"><img src="profile/link-${slug}.svg" width="${w}" alt="${label}"></a>`;
}
function footer() {
  const wave = (base,amplitude,color,period) => {
    const path = offset=>`M0 ${base} Q110 ${base-offset} 220 ${base} T440 ${base} 660 ${base} 880 ${base} V117 H0Z`;
    return `<path fill="${color}" d="${path(amplitude)}" opacity=".34"><animate attributeName="d" dur="${period}s" values="${path(amplitude)};${path(-amplitude)};${path(amplitude)}" repeatCount="indefinite"/></path>`;
  };
  svg('footer',880,116,'Thanks for visiting',`<defs><linearGradient id="accent"><stop stop-color="#a2deff"/><stop offset="1" stop-color="#398afa"/></linearGradient></defs>
${frame(880,116,22,ice)}
<clipPath id="clip">${box(1,1,878,114,22,navy)}</clipPath>
<g clip-path="url(#clip)">${wave(78,37,'#89c1ff',13)}${wave(89,-31,'url(#accent)',8)}${wave(101,22,blue,11)}</g>
${text(440,49,'Thanks for visiting!',28,navy,700,middle)}`);
}
const stack = [
  ['Frontend','TypeScript','JavaScript','HTML','CSS','React','Next.js','Vue 3','Angular','Tailwind CSS'],
  ['Backend','ColdFusion','Lucee','ColdBox','PHP','Laravel','Node.js','Python','Flask'],
  ['APIs and integrations','REST','SOAP','GraphQL','RabbitMQ','OAuth'],
  ['Databases','Oracle','SQL Server','PostgreSQL','MySQL','MongoDB'],
  ['Infrastructure and cloud','Linux','Windows','IIS','Apache','Nginx','Docker','Kubernetes','AWS','Azure','GCP','OCI'],
  ['Developer tools','Git','GitHub','GitLab','Bitbucket','GitHub Actions']
];
const center = (...lines) => `<p align="center">\n  ${lines.join('\n  ')}\n</p>`;
const activity = [
  ['stats','Contributions, active days, busiest day, and public projects'],
  ['languages','Average language share across public projects, excluding forks'],
  ['calendar','Contribution calendar for the past 12 months'],
  ['city','3D contribution chart. Taller columns represent more contributions on a given day.']
];

for (const small of [true,false]) {hero(small);about(small);experience(small);}
footer();
save('README.md',[
  picture('cover',heroAlt),
  center(...buttons.map(button)),
  section('01','About me','whoami'),
  picture('about',aboutAlt),
  section('02','Experience','cat experience.md'),
  picture('experience','Responsive web design with React and Next.js, REST API integrations, Windows and Linux servers, and CI/CD pipelines.'),
  section('03','Tabor Series · Ongoing','ls tabor/'),
  center(...tabor.filter(project=>project[5]).map(liveSite)),
  center(...tabor.map(repoCard)),
  section('04','Gaming contributions','ls games/'),
  center(...contributions.map(contributionCard)),
  section('05','More projects','ls projects/'),
  center(...moreProjects.map(repoCard)),
  section('06','Technology stack','cat stack.yml'),
  center('<img src="https://skillicons.dev/icons?i=ts,js,react,nextjs,vue,angular,tailwind,nodejs,php,laravel,py,flask,graphql,rabbitmq,postgres,mysql,mongodb,docker,kubernetes,nginx,aws,azure,gcp,githubactions&amp;theme=light&amp;perline=12" alt="Tools and technologies listed below">'),
  ...stack.map(([label,...items])=>`◆ **${label.toUpperCase()}**<br>\n${items.map(t=>`<kbd>${t}</kbd>`).join(' ')}`),
  section('07','GitHub activity','git log --stat'),
  ...activity.map(([file,alt])=>picture(file,alt)),
  section('08','Contact','./contact'),
  center('Have a web application or integration in mind?<br>',`<a href="${linkedIn}">LinkedIn</a> · <a href="${site}#contato">Get in touch</a> · <a href="${site}">Portfolio</a>`),
  '<img src="profile/footer.svg" width="100%" alt="Thanks for visiting!">'
].join('\n\n'));
