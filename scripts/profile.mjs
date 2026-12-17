// Atualize os dados aqui e execute node scripts/profile.mjs para recriar o README e as ilustrações.
import { mkdirSync, writeFileSync } from 'node:fs';

const owner = 'https://github.com/dirrini';
const site = 'https://dirrini.tech/pt';
const linkedIn = 'https://linkedin.com/in/diego-smarrini';
const root = new URL('../', import.meta.url);
mkdirSync(new URL('profile/', root), {recursive: true});
const save = (path, data) => writeFileSync(new URL(path, root), data.trim() + '\n');
const escape = str => String(str).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const white = '#f1f3fc', gray = '#bfc4d8', muted = '#989fb8', panel = '#11131b', edge = '#2a2e42';
const violet = '#b297ff', blue = '#43dff1', green = '#61e6a7', pink = '#ff8fc8', amber = '#ffb16a';
function text(x,y,value,size=16,fill=white,weight=400,style='') {
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="${weight}" ${style}>${escape(value)}</text>`;
}
const mono = (x,y,value,size=15,fill=white,weight=500,style='') =>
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
text{font-family:"Segoe UI",Arial,sans-serif}
.mono{font-family:"Cascadia Mono",Consolas,"Liberation Mono",monospace}
@media(prefers-reduced-motion:no-preference){
 @keyframes blink{50%{opacity:.18}}
 @keyframes appear{from{opacity:.25;transform:translateY(5px)}to{opacity:1;transform:none}}
 .cursor{animation:blink 1.45s ease-in-out infinite}
 .reveal{animation:appear .55s ease-out both}
}
</style>
${content}
</svg>`);
}
const frame = (w,h,r=14) => box(.5,.5,w-1,h-1,r,panel,edge);
const gradient = `<linearGradient id="accent"><stop stop-color="#f9f7ff"/><stop offset=".44" stop-color="${violet}"/><stop offset="1" stop-color="${blue}"/></linearGradient>`;
const heroAlt = 'Diego Smarrini · Engenharia de software · Desenvolvimento full stack, APIs e bancos de dados';
function hero(small) {
  const [w,h] = small ? [460,465] : [920,310];
  const lines = [
    [['const ',violet],['diego',blue],[' = {',white]],
    [['  perfil',gray],[': ',muted],['"Full Stack"',green],[',',muted]],
    [['  backend',gray],[': ',muted],['"Lucee e PHP"',green],[',',muted]],
    [['  web',gray],[': ',muted],['"React e Vue"',green],[',',muted]],
    [['  dados',gray],[': ',muted],['"SQL"',green],[',',muted]],
    [['  portfolio',gray],[': ',muted],['"dirrini.tech"',green]],
    [['}',white]]
  ];
  const code = frame(382,224,12)
    + '<path d="M1 34H381" stroke="#313449"/>'
    + ['#ff7b88','#ffca72','#5ee9a4'].map((c,i)=>dot(19+16*i,17,4.5,c)).join('')
    + mono(191,22,'perfil.ts',13,gray,500,middle)
    + lines.map((line,i)=>`<g class="reveal" style="animation-delay:${.12*i}s">`+
        mono(25,61+i*24,i+1,13,'#757e9d',400,end)
        + `<text class="mono" x="44" y="${61+i*24}" font-size="15" xml:space="preserve">`
        + line.map(([s,c])=>`<tspan fill="${c}">${escape(s)}</tspan>`).join('') + '</text></g>').join('')
    + box(58,192,8,16,1,violet,'none','class="cursor"');
  const caption = ['sistemas web para equipes','APIs para integrar serviços','bancos de dados relacionais'];
  const typing = caption.map((s,i)=>`<g class="type t${i}">${mono(23,0,s,18,white)}</g>`).join('');
  const left = dot(6,0,4,green,'class="cursor"') + mono(21,5,'~/dirrini',15,gray,500,'letter-spacing=".9"')
    + text(-3,small?70:86,'Diego Smarrini',small?54:59,'url(#accent)',800,'letter-spacing="-1.9"')
    + box(1,small?88:107,85,4,2,violet) + box(92,small?88:107,24,4,2,blue)
    + mono(0,small?121:146,'ENGENHARIA DE SOFTWARE',small?15:16,violet,700,'letter-spacing="2.2"')
    + group(1,small?162:192,mono(0,0,'›',25,green,750)+typing);
  svg(small?'cover-small':'cover',w,h,heroAlt,`<defs>
${gradient}
<pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">${dot(2,2,1,'#beb7ff','opacity=".13"')}</pattern>
<radialGradient id="purple" cx=".15" cy=".22" r=".62"><stop stop-color="#823ef8" stop-opacity=".29"/><stop offset="1" stop-color="#6835d4" stop-opacity="0"/></radialGradient>
<radialGradient id="aqua" cx=".93" cy=".82" r=".56"><stop stop-color="#1fcee7" stop-opacity=".22"/><stop offset="1" stop-color="#1ccdd9" stop-opacity="0"/></radialGradient>
</defs>
<style>
.t1,.t2{opacity:0}
@media(prefers-reduced-motion:no-preference){
  @keyframes type{0%,33.33%,100%{opacity:0;clip-path:inset(0 100% 0 0)}1%{opacity:1}12%,29%{opacity:1;clip-path:inset(0 0 0 0)}}
  .type{animation:type 15s steps(27,end) infinite;transform-box:fill-box;opacity:0}
  .t1{animation-delay:5s}.t2{animation-delay:10s}
}
</style>
${['#0b0c14','url(#purple)','url(#aqua)','url(#grid)'].map(c=>box(0,0,w,h,16,c)).join('\n')}
${box(.5,.5,w-1,h-1,16,'none',edge)}
${group(small?30:40,small?32:55,left)}
${group(small?39:504,small?218:43,code)}`);
}

function section(index,title,command){
  const file = `section-${index}`;
  for (const small of [true,false]) {
    const w = small ? 500 : 880, h = small ? 46 : 56, y = small ? 28 : 34;
    const prompt = small ? '~' : 'dirrini@github:~';
    const commandText = `<text class="mono" x="${small?53:65}" y="${y}" font-size="${small?16:18}" font-weight="600"><tspan fill="${green}">${prompt}</tspan><tspan fill="${blue}">$ </tspan><tspan fill="${white}">${escape(command)}</tspan><tspan class="cursor" fill="${violet}"> ▌</tspan></text>`;
    svg(file+(small?'-small':''),w,h,`${index} / ${title}`,frame(w,h,10)
     +box(0,12,4,h-24,2,violet)+mono(small?17:22,y,index,small?15:16,violet,700)
     +commandText+mono(w-19,y-1,title.toUpperCase(),small?13:15,gray,600,end+' letter-spacing="1.2"'));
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
    ['WEB','React, Vue e Next.js',blue],
    ['BACKEND','ColdFusion, Lucee, PHP e Node.js',violet],
    ['DADOS','Oracle, SQL Server e PostgreSQL',green],
    ['PROJETOS','TaborFlow, Tabor Ads e Arteira',pink]
  ];
  const rule=small?224:143;
  svg('about'+(small?'-small':''),w,h,aboutAlt,frame(w,h)
    + description.map((s,i)=>{
      const games = i >= (small ? 4 : 2);
      return text(x,(small?38:43)+i*29+(games?10:0),s,small?17:20,games?'#ccbdff':white,500);
    }).join('\n')
    +box(x,rule,w-x*2,1,0,edge)+box(x,rule-1,62,3,1.5,violet)
    +rows.map(([a,b,c],i)=>{
      const y=rule+(small?40:37)+i*(small?39:33);
      return box(x+1,y-9,8,8,1,c,'none',`transform="rotate(45 ${x+5} ${y-5})"`)
        + mono(x+21,y,a,small?13.5:14,c,700,'letter-spacing="1.1"')+text(small?143:210,y,b,small?16:18,white,450);
    }).join('\n'));
}

const areas = [
  ['Aplicações web','01','Sistemas corporativos',['Crio interfaces para gerenciar','tarefas, prazos e equipes.'],violet,'M2 5h26v21H2zM2 11h26M7 8h.2M11 8h.2M7 16h6m-6 5h12'],
  ['Integrações','02','APIs e mensageria',['Integro sistemas com REST,','SOAP, GraphQL e filas.'],blue,'M11 8l-8 7 8 7m8-14 8 7-8 7M17 4l-4 22'],
  ['Banco de dados','03','Modelagem e SQL',['Modelo bancos de dados e','otimizo consultas SQL.'],green,'M3 7a12 4 0 1 0 24 0a12 4 0 1 0-24 0v16a12 4 0 0 0 24 0V7M3 15a12 4 0 0 0 24 0']
];
function experience(small) {
  const w=small?460:880;
  const cards = areas.map(([label,n,topic,detail,color,path],i)=>{
    const W=small?460:284, H=small?129:202, X=small?89:22;
    return group(small?0:i*298, small?i*140:0,frame(W,H)
      +box(12,0,W-24,3,1.5,color)
      +dot(small?45:44,small?61:46,23,color,'opacity=".10"')
      +group(small?30:29,small?46:31,`<path d="${path}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`)
      +mono(small?X:80,small?29:51,label.toUpperCase(),13,color,700,'letter-spacing=".8"')
      +text(X,small?57:106,topic,small?21:20,white,700)
      +detail.map((line,j)=>text(X,(small?84:142)+j*23,line,small?17:16,gray)).join(''));
  }).join('\n');
  svg(small?'experience-small':'experience',w,small?409:202,'Sistemas corporativos, APIs, mensageria e SQL',cards);
}

const contributions = [
  {
    file: 'retroarch', title: 'RetroArch para PS5', category: 'Emulação', color: violet,
    pr: 122, repo:'mihawk-99/PS5_RetroArch', state: 'Incorporado',
    lines: ['Ativei as notificações gráficas de','conquistas e incluí as fontes e os ícones','que aparecem durante o jogo.']
  },
  {
    file: 'padrino', title: 'Padrino Store', category: 'Loja para PS5 com jailbreak', color: blue,
    pr: 5, repo:'B4ckd0orl/Padrino-Store', state:'Proposta enviada',
    lines: ['Propus recuperar o progresso de','downloads interrompidos ao reiniciar','o console, mesmo sem a fila original.']
  }
];
function contributionCard({file,title,category,color,pr,repo,state,lines}) {
  const url = `https://github.com/${repo}/pull/${pr}`;
  const alt = `${title} · ${category}. ${lines.join(' ')} PR #${pr} · ${state}.`;
  const pad = `<path d="M10 7h27c5 0 7 4 8 8l4 16c1 6-4 9-9 5l-8-8H17l-8 8c-5 4-10 1-9-5l4-16c1-4 2-8 6-8Z" fill="${color}" fill-opacity=".12" stroke="${color}" stroke-width="2.5"/>
    <path d="M9 18h10m-5-5v10" stroke="${color}" stroke-width="3" stroke-linecap="round"/>
    ${dot(33,20.5,2.5,pink)}${dot(39,15,2.5,green)}`;
  svg(file,420,232,alt,`<defs><linearGradient id="ink" x2="1" y2="1"><stop stop-color="${color}" stop-opacity=".12"/><stop offset=".8" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
${frame(420,232)}${box(1,1,418,230,14,'url(#ink)')}
${group(342,20,pad)}
${mono(23,34,category.toUpperCase(),13,color,700,'letter-spacing="1.05"')}
${text(22,76,title,29,white,750,'letter-spacing="-.8"')}
${lines.map((line,i)=>text(23,107+i*23,line,17,gray)).join('\n')}
${box(23,172,374,1,0,edge)}
${group(24,187,`<path d="M3 5v10m13 0V8c0-5-4-5-8-5m3-3-3 3 3 3" stroke="${color}" fill="none" stroke-width="2"/>`+
  [[3,3],[3,17],[16,17]].map(([x,y])=>dot(x,y,2.4,panel,`stroke="${color}" stroke-width="2"`)).join(''))}
${mono(54,203,`PR #${pr}`,16,color,700)}
${text(147,203,state,16,white,600)}
<path d="M377 205l13-13m-12 0h12v12" fill="none" stroke="${color}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>`);
  return `<a href="${url}"><img src="profile/${file}.svg" alt="${escape(alt)}" width="400"></a>`;
}

const projects = [
  ['tabor-flow','TaborFlow','Gestão de projetos',violet,
    ['Distribui tarefas entre equipes e mostra','os prazos de cada projeto em uma','linha do tempo.'],['React','GraphQL','PostgreSQL']],
  ['tabor-ads','Tabor Ads','Análise de anúncios',blue,
    ['Acompanha cliques e conversões por','campanha em tempo real e simula','o tráfego de anúncios.'],['Laravel','Vue 3','MySQL']],
  ['tabor-voice','TaborVoice','Avaliações de clientes',green,
    ['Reúne avaliações de clientes e usa IA','para identificar temas recorrentes e','sugerir respostas.'],['Node.js','Express','Supabase']],
  ['tabor-lane','Tabor Lane','Kanban',amber,
    ['Organiza o trabalho em quadros Kanban','e envia alertas quando um cartão muda','de coluna.'],['Lucee','ColdBox','PostgreSQL']],
  ['book-tracker','Book Tracker','Leitura',pink,
    ['Organiza listas de leitura e registra o','progresso, as notas e os comentários','de cada livro.'],['Next.js','Node.js','PostgreSQL']],
  ['arteira-shop','Arteira','Comércio eletrônico',blue,
    ['Loja de artesanato com catálogo,','controle de estoque e pagamentos','pelo Mercado Pago.'],['React','Flask','MongoDB']],
  ['po-integration-example','Nexus Orders','Integração de sistemas',violet,
    ['Simula pedidos de compra e usa filas','para enviá-los a uma API GraphQL.'],['Angular','ASP.NET Core','RabbitMQ']],
  ['php-oauth','PHP OAuth','Autenticação',green,
    ['Demonstra como integrar provedores','de login em uma aplicação PHP com','Hybridauth.'],['PHP','Hybridauth','Docker']]
];
function repoCard([slug,title,category,color,copy,technologies]) {
  const w=420,h=232;
  let x=23;
  const tags = technologies.map(s=>{
    const width = Math.ceil(s.length*8.25+24);
    const shape = box(x,184,width,27,13.5,color,color,'fill-opacity=".09" stroke-opacity=".42"')
      +mono(x+width/2,202.5,s,13,color,600,middle);
    x += width+8;
    return shape;
  }).join('');
  const alt = `${title} — ${copy.join(' ')} ${technologies.join(', ')}.`;
  svg(slug,w,h,alt,`<defs><radialGradient id="tint" cx=".03" cy=".01" r=".87"><stop stop-color="${color}" stop-opacity=".13"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient></defs>
${frame(w,h)}${box(1,1,w-2,h-2,14,'url(#tint)')}
${mono(23,34,category.toUpperCase(),13,color,700,'letter-spacing="1.1"')}
${box(305,15,94,24,12,'#153027','#204939')}${dot(318,27,3,green)}${mono(327,31,'PÚBLICO',11.5,green,700,'letter-spacing=".8"')}
<path d="M377 75l13-13m-12 0h12v12" fill="none" stroke="${color}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
${text(22,76,title,30,white,750,'letter-spacing="-.8"')}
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
  const color = [violet,'#100e1c',blue][i];
  svg(`link-${slug}`,w,34,label,box(.5,.5,w-1,33,5,i===1?violet:panel,i===1?violet:edge)
    +group(10,6,icon,`stroke="${color}" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"`)
    +mono((w+25)/2,22,label.toUpperCase(),13,i===1?panel:white,700,middle+' letter-spacing=".65"'));
  return `<a href="${url}"><img src="profile/link-${slug}.svg" width="${w}" alt="${label}"></a>`;
}
function footer() {
  const wave = (base,amplitude,color,period) => {
    const path = offset=>`M0 ${base} Q110 ${base-offset} 220 ${base} T440 ${base} 660 ${base} 880 ${base} V117 H0Z`;
    return `<path fill="${color}" d="${path(amplitude)}" opacity=".34"><animate attributeName="d" dur="${period}s" values="${path(amplitude)};${path(-amplitude)};${path(amplitude)}" repeatCount="indefinite"/></path>`;
  };
  svg('footer',880,116,'Obrigado pela visita',`<defs>${gradient}</defs>
${frame(880,116)}
<clipPath id="clip">${box(1,1,878,114,14,white)}</clipPath>
<g clip-path="url(#clip)">${wave(78,37,'#8350dc',13)}${wave(89,-31,'url(#accent)',8)}${wave(101,22,blue,11)}</g>
${mono(440,45,'Obrigado pela visita!',21,white,600,middle)}
${mono(286,45,'✓',22,green,700)}${box(590,28,10,20,1,violet,'none','class="cursor"')}`);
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
  center('<img src="https://skillicons.dev/icons?i=ts,js,react,nextjs,vue,angular,tailwind,nodejs,php,laravel,py,flask,graphql,rabbitmq,postgres,mysql,mongodb,docker,kubernetes,nginx,aws,azure,gcp,githubactions&amp;theme=dark&amp;perline=12" alt="Tecnologias usadas nos projetos, listadas a seguir">'),
  ...stack.map(([label,...items])=>`◆ **${label.toUpperCase()}**<br>\n${items.map(t=>`<kbd>${t}</kbd>`).join(' ')}`),
  section('07','Atividade','git log --stat'),
  ...activity.map(([file,alt])=>picture(file,alt)),
  section('08','Contato','./contato'),
  center('Quer conversar sobre um projeto ou uma integração?<br>',`<a href="${linkedIn}">LinkedIn</a> · <a href="${site}#contato">Contato pelo site</a> · <a href="${site}#projetos">Demonstrações</a>`),
  '<img src="profile/footer.svg" width="100%" alt="Obrigado pela visita!">'
].join('\n\n'));
