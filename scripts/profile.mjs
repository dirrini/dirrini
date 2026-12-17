// Atualize os dados aqui e execute node scripts/profile.mjs para recriar o README e as ilustrações.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const owner = 'https://github.com/dirrini';
const site = 'https://dirrini.tech/pt';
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
  save(`profile/${name}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" role="img" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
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
const heroAlt = 'Diego Smarrini · Engenharia de software · Desenvolvimento full stack, APIs e games';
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
  const captions = ['Desenvolvimento full stack','APIs e bancos de dados','Games e código aberto'];
  const typing = captions.map((s,i)=>`<g class="type t${i}">${text(22,0,s,small?16:19,gray,500)}</g>`).join('');
  const header = `<text x="${x}" y="${small?42:58}" font-size="${small?19:23}" font-weight="750" letter-spacing="-.9"><tspan fill="${navy}">dirrini</tspan><tspan fill="${blue}">.tech</tspan></text>`
    + text(x-2,small?166:154,'Diego Smarrini',small?52:68,navy,750,'letter-spacing="-2.2"')
    + text(x-1,small?206:207,'Engenharia de Software',small?29:40,blue,700,'letter-spacing="-1.25"')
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
     +text(h+4,small?36:42,title,small?23:27,navy,700,'letter-spacing="-.65"')
     +mono(w-25,small?33:39,'$ '+command,small?13:16,gray,500,end));
  }
  return '## '+picture(file,`${index} / ${title}`);
}
const picture = (name,alt) => `<picture><source media="(max-width: 700px)" srcset="profile/${name}-small.svg"><img src="profile/${name}.svg" width="100%" alt="${escape(alt)}"></picture>`;
const interest = 'Sou entusiasta de games e contribuo em repositórios públicos voltados ao PS5.';
const aboutAlt = 'Desenvolvo sistemas para empresas há mais de 20 anos. Na série Tabor, crio ferramentas para planejar entregas, acompanhar campanhas e analisar avaliações de clientes. ' + interest;
function about(small) {
  const w=small?460:880, h=small?414:308, x=small?24:35;
  const description = small ? [
    'Desenvolvo sistemas para empresas há mais',
    'de 20 anos. Na série Tabor, crio ferramentas',
    'para planejar entregas, acompanhar campanhas',
    'e analisar avaliações de clientes.',
    'Sou entusiasta de games e contribuo em',
    'repositórios públicos voltados ao PS5.'
  ] : [
    'Desenvolvo sistemas para empresas há mais de 20 anos. Na série Tabor, crio',
    'ferramentas para planejar entregas, acompanhar campanhas e analisar avaliações.',
    interest
  ];
  const rows = [
    ['WEB','React, Vue e Next.js'],
    ['BACKEND','ColdFusion, Lucee, PHP e Node.js'],
    ['DADOS','Oracle, SQL Server e PostgreSQL'],
    ['PROJETOS','TaborFlow, Tabor Ads e Arteira']
  ];
  const rule=small?224:143;
  svg('about'+(small?'-small':''),w,h,aboutAlt,frame(w,h,24,'#f7faff')
    + description.map((s,i)=>{
      const games = i >= (small ? 4 : 2);
      return text(x,(small?38:43)+i*29+(games?10:0),s,small?17:20,games?blue:navy,500);
    }).join('\n')
    +box(x,rule,w-x*2,1,0,edge)+box(x,rule-1,62,3,1.5,blue)
    +rows.map(([a,b],i)=>{
      const y=rule+(small?40:37)+i*(small?39:33);
      return dot(x+5,y-5,4,sky)
        + text(x+21,y,a,small?13.5:14,blue,700,'letter-spacing="1.1"')+text(small?143:210,y,b,small?16:18,navy,450);
    }).join('\n'));
}

const areas = [
  ['Aplicações web','01','Sistemas corporativos',['Crio interfaces para gerenciar','tarefas, prazos e equipes.'],'M2 5h26v21H2zM2 11h26M7 8h.2M11 8h.2M7 16h6m-6 5h12'],
  ['Integrações','02','APIs e mensageria',['Integro sistemas com REST,','SOAP, GraphQL e filas.'],'M11 8l-8 7 8 7m8-14 8 7-8 7M17 4l-4 22'],
  ['Banco de dados','03','Modelagem e SQL',['Modelo bancos de dados e','otimizo consultas SQL.'],'M3 7a12 4 0 1 0 24 0a12 4 0 1 0-24 0v16a12 4 0 0 0 24 0V7M3 15a12 4 0 0 0 24 0']
];
function experience(small) {
  const w=small?460:880;
  const cards = areas.map(([label,n,topic,detail,path],i)=>{
    const W=small?460:284, H=small?129:202, X=small?89:22;
    return group(small?0:i*298, small?i*140:0,frame(W,H,22,i===0?ice:panel)
      +dot(small?45:44,small?61:46,23,blue,'opacity=".10"')
      +group(small?30:29,small?46:31,`<path d="${path}" fill="none" stroke="${blue}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`)
      +text(small?X:80,small?29:51,label.toUpperCase(),13,blue,700,'letter-spacing=".8"')
      +text(X,small?57:106,topic,small?21:20,navy,700)
      +detail.map((line,j)=>text(X,(small?84:142)+j*23,line,small?17:16,gray)).join(''));
  }).join('\n');
  svg(small?'experience-small':'experience',w,small?409:202,'Sistemas corporativos, APIs, mensageria e SQL',cards);
}

const contributions = [
  {
    file: 'retroarch', title: 'RetroArch para PS5', category: 'Emulação',
    pr: 122, repo:'mihawk-99/PS5_RetroArch', state: 'Incorporado',
    lines: ['Ativei as notificações gráficas de','conquistas e incluí as fontes e os ícones','que aparecem durante o jogo.']
  },
  {
    file: 'padrino', title: 'Padrino Store', category: 'Loja para PS5 com jailbreak',
    pr: 5, repo:'B4ckd0orl/Padrino-Store', state:'Proposta enviada',
    lines: ['Propus recuperar o progresso de','downloads interrompidos ao reiniciar','o console, mesmo sem a fila original.']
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

const projects = [
  ['tabor-flow','TaborFlow','Gestão de projetos',
    ['Distribui tarefas entre equipes e mostra','os prazos de cada projeto em uma','linha do tempo.'],['React','GraphQL','PostgreSQL']],
  ['tabor-ads','Tabor Ads','Análise de anúncios',
    ['Acompanha cliques e conversões por','campanha em tempo real e simula','o tráfego de anúncios.'],['Laravel','Vue 3','MySQL']],
  ['tabor-voice','TaborVoice','Avaliações de clientes',
    ['Reúne avaliações de clientes e usa IA','para identificar temas recorrentes e','sugerir respostas.'],['Node.js','Express','Supabase']],
  ['tabor-lane','Tabor Lane','Kanban',
    ['Organiza o trabalho em quadros Kanban','e envia alertas quando um cartão muda','de coluna.'],['Lucee','ColdBox','PostgreSQL']],
  ['book-tracker','Book Tracker','Leitura',
    ['Organiza listas de leitura e registra o','progresso, as notas e os comentários','de cada livro.'],['Next.js','Node.js','PostgreSQL']],
  ['arteira-shop','Arteira','Comércio eletrônico',
    ['Loja de artesanato com catálogo,','controle de estoque e pagamentos','pelo Mercado Pago.'],['React','Flask','MongoDB']],
  ['po-integration-example','Nexus Orders','Integração de sistemas',
    ['Simula pedidos de compra e usa filas','para enviá-los a uma API GraphQL.'],['Angular','ASP.NET Core','RabbitMQ']],
  ['php-oauth','PHP OAuth','Autenticação',
    ['Demonstra como integrar provedores','de login em uma aplicação PHP com','Hybridauth.'],['PHP','Hybridauth','Docker']]
];
function repoCard([slug,title,category,copy,technologies],index) {
  const w=420,h=232;
  let x=23;
  const tags = technologies.map(s=>{
    const width = Math.ceil(s.length*8.25+24);
    const shape = box(x,184,width,27,13.5,ice)
      +text(x+width/2,202.5,s,13.5,blue,600,middle);
    x += width+8;
    return shape;
  }).join('');
  const alt = `${title} — ${copy.join(' ')} ${technologies.join(', ')}.`;
  svg(slug,w,h,alt,`${frame(w,h,22,index%3===0?'#f7faff':panel)}
${text(23,34,category.toUpperCase(),13,blue,700,'letter-spacing="1.05"')}
${text(394,34,String(index+1).padStart(2,'0'),15,blue,700,end)}
<path d="M377 75l13-13m-12 0h12v12" fill="none" stroke="${blue}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
${text(22,76,title,30,navy,750,'letter-spacing="-.8"')}
${copy.map((line,i)=>text(23,107+i*23,line,17,gray)).join('\n')}
${tags}`);
  return `<a href="${owner}/${slug}"><img src="profile/${slug}.svg" alt="${escape(alt)}" width="400"></a>`;
}
const buttons=[
  ['linkedin',linkedIn,'LinkedIn',111,'<path d="M4 8v10M4 4h.01M9 18V8m0 4c0-5 8-6 8 0v6" stroke-width="3"/>'],
  ['site',site,'Portfólio',130,'<circle cx="11" cy="11" r="9"/><ellipse cx="11" cy="11" rx="4" ry="9"/><path d="M2 11h18"/>'],
  ['projects',`${owner}?tab=repositories`,'Projetos',113,'<path d="M2 5h6l2 3h10v10H2z"/>']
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
  svg('footer',880,116,'Obrigado pela visita',`<defs><linearGradient id="accent"><stop stop-color="#a2deff"/><stop offset="1" stop-color="#398afa"/></linearGradient></defs>
${frame(880,116,22,ice)}
<clipPath id="clip">${box(1,1,878,114,22,navy)}</clipPath>
<g clip-path="url(#clip)">${wave(78,37,'#89c1ff',13)}${wave(89,-31,'url(#accent)',8)}${wave(101,22,blue,11)}</g>
${text(440,49,'Obrigado pela visita!',28,navy,700,middle)}`);
}
const stack = [
  ['Front-end','TypeScript','JavaScript','React','Next.js','Vue 3','Angular','Tailwind CSS'],
  ['Back-end','ColdFusion','Lucee','ColdBox','PHP','Laravel','Node.js','Python','Flask'],
  ['APIs e integrações','REST','SOAP','GraphQL','RabbitMQ','OAuth'],
  ['Bancos de dados','Oracle','SQL Server','PostgreSQL','MySQL','MongoDB'],
  ['Infraestrutura','Docker','Kubernetes','Nginx','AWS','Azure','GCP','GitHub Actions']
];
const center = (...lines) => `<p align="center">\n  ${lines.join('\n  ')}\n</p>`;
const activity = [
  ['stats','Contribuições, dias ativos, recorde diário e projetos públicos'],
  ['languages','Participação média das linguagens nos projetos públicos, sem forks'],
  ['calendar','Calendário de contribuições dos últimos 12 meses'],
  ['city','Contribuições em 3D. A altura de cada coluna representa a atividade daquele dia.']
];

for (const small of [true,false]) {hero(small);about(small);experience(small);}
footer();
save('README.md',[
  picture('cover',heroAlt),
  center(...buttons.map(button)),
  section('01','Sobre mim','whoami'),
  picture('about',aboutAlt),
  section('02','Experiência','cat experiencia.md'),
  picture('experience','Aplicações corporativas, APIs e mensageria, modelagem de dados e otimização de consultas SQL.'),
  section('03','Contribuições em games','ls games/'),
  center(...contributions.map(contributionCard)),
  section('04','Projetos em destaque','ls projetos/'),
  center(...projects.slice(0,6).map(repoCard)),
  section('05','Laboratório','ls laboratorio/'),
  center(...projects.slice(6).map(repoCard)),
  section('06','Tecnologias','cat stack.yml'),
  center('<img src="https://skillicons.dev/icons?i=ts,js,react,nextjs,vue,angular,tailwind,nodejs,php,laravel,py,flask,graphql,rabbitmq,postgres,mysql,mongodb,docker,kubernetes,nginx,aws,azure,gcp,githubactions&amp;theme=light&amp;perline=12" alt="Tecnologias usadas nos projetos, listadas a seguir">'),
  ...stack.map(([label,...items])=>`◆ **${label.toUpperCase()}**<br>\n${items.map(t=>`<kbd>${t}</kbd>`).join(' ')}`),
  section('07','Atividade','git log --stat'),
  ...activity.map(([file,alt])=>picture(file,alt)),
  section('08','Contato','./contato'),
  center('Quer conversar sobre um projeto ou uma integração?<br>',`<a href="${linkedIn}">LinkedIn</a> · <a href="${site}#contato">Contato pelo site</a> · <a href="${site}#projetos">Demonstrações</a>`),
  '<img src="profile/footer.svg" width="100%" alt="Obrigado pela visita!">'
].join('\n\n'));
