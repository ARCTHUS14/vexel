// PREENCHER: WhatsApp da Vexel com DDI e DDD, só números. Ex.: '5551999999999'. Vazio = o WhatsApp abre com a mensagem pronta, mas pede para escolher o contato.
const WHATSAPP='';
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
let quer=false;try{quer=localStorage.vexelAnima==='1'}catch(e){}
const mqc=matchMedia('(prefers-reduced-motion:reduce)'),calmo={get matches(){return mqc.matches&&!quer}},cel=matchMedia('(max-width:820px)');
const lim=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),faixa=(v,a,b)=>lim((v-a)/(b-a)),suave=t=>t*t*(3-2*t);

/* ---------- fogos: sobem, abrem e caem ---------- */
function ceu(cv,area){
  const cx=cv.getContext('2d'),P=[];let W=0,H=0,d=1,vivo=false,rodando=false,ant=0;
  const CORES=[[18,216,255],[150,238,255],[255,255,255],[255,214,150]];
  const medir=()=>{const r=cv.getBoundingClientRect();d=Math.min(devicePixelRatio||1,1.5);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;cx.lineCap='round'};
  const acorda=()=>{if(!rodando&&vivo){rodando=true;ant=performance.now();requestAnimationFrame(passo)}};
  function abre(x,y,f=1){
    const cor=CORES[Math.random()*4|0],cor2=CORES[Math.random()*4|0],n=(cel.matches?60:96)*f,v=(cel.matches?190:300)*(.7+Math.random()*.5)*f;
    for(let i=0;i<n;i++){const a=Math.random()*6.283,z=Math.random()*2-1,s=Math.sqrt(1-z*z)*v*(.86+Math.random()*.2);P.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,t:0,m:1.1+Math.random()*1.1,c:i%5?cor:cor2,g:70,l:1.7,k:Math.random()<.25})}
    P.push({x,y,vx:0,vy:0,t:0,m:.22,c:[255,255,255],g:0,l:0,luz:v*.42})}
  function lanca(x,y){if(P.length>1400)return;P.push({x:x+(Math.random()-.5)*60,y:H*.98,vx:0,vy:0,t:0,m:.62,sobe:[x,y],c:[255,226,180],l:1.8});acorda()}
  function faisca(x,y){if(P.length>1400)return;for(let i=0;i<3;i++){const a=Math.random()*6.28,s=30+Math.random()*120;P.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-20,t:0,m:.25+Math.random()*.4,c:CORES[i],g:220,l:1.2})}acorda()}
  function passo(agora){
    const dt=Math.min(.04,(agora-ant)/1000);ant=agora;
    cx.setTransform(d,0,0,d,0,0);cx.globalCompositeOperation='destination-out';cx.fillStyle=`rgba(0,0,0,${1-Math.pow(.0009,dt)})`;cx.fillRect(0,0,W,H);cx.globalCompositeOperation='lighter';
    for(let i=P.length-1;i>=0;i--){const p=P[i],px=p.x,py=p.y;p.t+=dt;const q=p.t/p.m;
      if(p.sobe){const e=1-Math.pow(1-lim(q),2.2);p.ox??=px;p.x=p.ox+(p.sobe[0]-p.ox)*e;p.y=H*.98+(p.sobe[1]-H*.98)*e}
      else{const at=Math.pow(.2,dt);p.vx*=at;p.vy=p.vy*at+(p.g||0)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}
      if(q>=1){P.splice(i,1);if(p.sobe)abre(p.x,p.y);continue}
      if(p.luz){const g=cx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.luz);g.addColorStop(0,`rgba(200,245,255,${.3*(1-q)*(1-q)})`);g.addColorStop(1,'rgba(18,216,255,0)');cx.fillStyle=g;cx.fillRect(p.x-p.luz,p.y-p.luz,p.luz*2,p.luz*2);continue}
      let a=p.sobe?.8:1-q*q;if(p.k&&q>.55)a*=Math.random();
      cx.strokeStyle=`rgba(${p.c},${a})`;cx.lineWidth=p.l;cx.beginPath();cx.moveTo(px,py);cx.lineTo(p.x,p.y+.1);cx.stroke()}
    if(vivo&&(P.length||(agora-fim<1500)))requestAnimationFrame(passo);else{rodando=false;cx.clearRect(0,0,W,H)}
    if(P.length)fim=agora}
  let fim=0;
  addEventListener('resize',medir);medir();
  new IntersectionObserver(e=>{vivo=e[0].isIntersecting;if(vivo){medir();acorda()}}).observe(area);
  return{lanca,faisca,vivo:()=>vivo,get W(){return W},get H(){return H}}}

const noite=$('.noite .palco'),c1=ceu($('.noite .ceu'),noite),c2=ceu($('.virada .ceu'),$('.conta'));
let meianoite=false;
document.documentElement.classList.toggle('calmo',calmo.matches);
$('#liga').onclick=e=>{e.stopPropagation();quer=true;try{localStorage.vexelAnima='1'}catch(x){}document.documentElement.classList.remove('calmo');pinta()};
{
  const auto=()=>{if(!document.hidden&&!calmo.matches){
    if(c1.vivo()&&scrollY<innerHeight*.5)c1.lanca(c1.W*(cel.matches?.15+Math.random()*.7:.42+Math.random()*.52),c1.H*(.1+Math.random()*.26));
    if(meianoite&&c2.vivo())c2.lanca(c2.W*(.08+Math.random()*.84),c2.H*(.08+Math.random()*.34))}
    setTimeout(auto,meianoite?420+Math.random()*600:1700+Math.random()*1900)};setTimeout(auto,900);
  noite.addEventListener('click',e=>{if(e.target.closest('a,button'))return;const r=noite.getBoundingClientRect();c1.lanca(e.clientX-r.left,e.clientY-r.top)});
  noite.addEventListener('pointermove',e=>{if(!calmo.matches&&e.pointerType==='mouse'&&Math.random()<.5){const r=noite.getBoundingClientRect();c1.faisca(e.clientX-r.left,e.clientY-r.top)}});
  $('.conta .palco').addEventListener('click',e=>{if(meianoite)c2.lanca(e.clientX,e.clientY)})}

/* ---------- quanto falta de verdade ---------- */
(()=>{const b=$('.falta b'),s=$('.falta span'),alvo=new Date(2027,0,1),d2=n=>String(n).padStart(2,'0');
  const bate=()=>{let t=Math.floor((alvo-Date.now())/1000);if(t<=0){b.textContent='2027';s.textContent='já começou';return}
    const d=Math.floor(t/86400);t%=86400;b.textContent=(d?d+(d>1?' dias ':' dia '):'')+d2(t/3600|0)+':'+d2(t%3600/60|0)+':'+d2(t%60);setTimeout(bate,1000)};bate()})();

/* ---------- placa ---------- */
const placa=(()=>{const sec=$('.rua'),cx=$('.nome'),t=$('.nome span'),i=$('#nome'),b=$('#luz');let na=0,mao=false,ac;
  const caber=()=>{const W=cx.clientWidth,H=cx.clientHeight;if(!W)return;t.style.fontSize='100px';t.style.fontSize=Math.min(H*.66,100*W*.92/t.offsetWidth)+'px'};
  const som=()=>{try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime;o.type='square';o.frequency.setValueAtTime(1900,n);o.frequency.exponentialRampToValueAtTime(140,n+.03);g.gain.setValueAtTime(.06,n);g.gain.exponentialRampToValueAtTime(.0001,n+.05);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+.06)}catch(e){}};
  const liga=v=>{sec.classList.toggle('acesa',v);b.textContent=v?'Apagar':'Acender';b.setAttribute('aria-pressed',v)};
  b.onclick=()=>{mao=true;som();liga(!sec.classList.contains('acesa'))};
  $('#letra').onclick=()=>{sec.classList.remove('l'+na);na=(na+1)%3;sec.classList.add('l'+na);caber()};
  i.addEventListener('input',()=>{t.textContent=i.value.trim()||'Seu negócio';const g=$('#g');if(g){g.value=i.value;g.dispatchEvent(new Event('input'))}caber();if(!sec.classList.contains('acesa')){mao=true;liga(true)}});
  $('#placa').addEventListener('submit',e=>{e.preventDefault();i.blur();mao=true;liga(true)});
  addEventListener('resize',caber);document.fonts&&document.fonts.ready.then(caber);caber();
  return p=>{if(!mao&&(p>.34)!==sec.classList.contains('acesa'))liga(p>.34)}})();

/* ---------- notebook: a rolagem abre a tampa e depois passeia pela loja ---------- */
const CANTOS={"d": {"n": [[0.25005, 0.25794], [0.64337, 0.25794], [0.64946, 0.69292], [0.23943, 0.69292]], "f": [[0.76032, 0.37431], [0.88616, 0.37673], [0.88125, 0.86796], [0.75184, 0.85398]]}, "m": {"n": [[0.16927, 0.3251], [0.80113, 0.32504], [0.81024, 0.54613], [0.16111, 0.5467]], "f": [[0.68395, 0.40392], [0.89746, 0.40561], [0.88612, 0.67272], [0.66964, 0.66683]]}};
const note=(()=>{const sec=$('.nota'),mesa=$('.mesa'),cv=$('canvas',mesa),cx=cv.getContext('2d'),fim=$('.mesa>img'),telas={n:$('.t-n'),f:$('.t-f')},diz=$('.diz',sec);
  let modo='',N=0,Q=[],ult=-9,W=0;
  const carrega=m=>{modo=m;N=m==='d'?30:20;Q=[];ult=-9;fim.loading='eager';fim.src=`assets/nb_${m}_fim.webp`;const ordem=[];for(const s of[8,4,2,1])for(let i=0;i<N;i+=s)if(!ordem.includes(i))ordem.push(i);
    let j=0;const mais=()=>{if(j>=ordem.length||modo!==m)return;const i=ordem[j++],im=new Image();im.onload=()=>{Q[i]=im;ult=-9;pinta();mais()};im.onerror=mais;im.src=`assets/nb/${m}${String(i).padStart(2,'0')}.webp`};for(let k=0;k<4;k++)mais()};
  // encaixa um retangulo nos quatro cantos da tela fotografada
  const encaixa=(el,c)=>{const w=el.offsetWidth,h=el.offsetHeight;if(!w)return;const H=mesa.clientHeight,[a,b,d,e]=c.map(([x,y])=>[x*W,y*H]);
    const dx1=b[0]-d[0],dx2=e[0]-d[0],dx3=a[0]-b[0]+d[0]-e[0],dy1=b[1]-d[1],dy2=e[1]-d[1],dy3=a[1]-b[1]+d[1]-e[1],k=dx1*dy2-dx2*dy1,g=(dx3*dy2-dx2*dy3)/k,q=(dx1*dy3-dx3*dy1)/k;
    el.style.transform=`matrix3d(${[(b[0]-a[0]+g*b[0])/w,(b[1]-a[1]+g*b[1])/w,0,g/w,(e[0]-a[0]+q*e[0])/h,(e[1]-a[1]+q*e[1])/h,0,q/h,0,0,1,0,a[0],a[1],0,1].map(v=>+v.toFixed(9))})`};
  const perto=i=>{for(let d=0;d<N;d++){if(Q[i-d])return Q[i-d];if(Q[i+d])return Q[i+d]}};
  return p=>{const m=cel.matches?'m':'d';if(m!==modo)carrega(m);
    if(mesa.clientWidth!==W){W=mesa.clientWidth;const d=Math.min(devicePixelRatio||1,1.5);cv.width=Math.min(1920,W*d);cv.height=cv.width*mesa.clientHeight/W;ult=-9;encaixa(telas.n,CANTOS[m].n);encaixa(telas.f,CANTOS[m].f)}
    const t=faixa(p,.04,.56)*(N-1),i=Math.floor(t),f=t-i;
    if(Math.abs(t-ult)>.01){const a=perto(i);if(a){ult=t;cx.globalAlpha=1;cx.drawImage(a,0,0,cv.width,cv.height);const b=Q[i+1];if(b&&f>.02){cx.globalAlpha=f;cx.drawImage(b,0,0,cv.width,cv.height)}}}
    const pr=p>.575;mesa.classList.toggle('fim',pr&&fim.complete);sec.classList.toggle('pronta',pr);diz.style.opacity=1-faixa(p,.16,.3);
    if(pr){const r=suave(faixa(p,.62,.97));for(const k in telas){const im=telas[k].firstElementChild,s=im.offsetHeight-telas[k].offsetHeight;if(s>0)im.style.transform=`translate3d(0,${-r*s*(k==='f'?.62:1)}px,0)`}}}})();

/* ---------- rolagem ---------- */
const VICIOS=['Foto escura no perfil','“Me chama que eu passo o preço”','Cardápio em PDF torto','Link que não abre','Logo esticada','Endereço errado no mapa','Site que não cabe no celular','Agenda no papel de pão','Viver só de indicação','Deixar para o mês que vem'];
const PASSOS=[["Conversa", "Você conta do negócio. A gente pergunta bastante."], ["Prévia", "Você vê como fica antes de fechar."], ["Combinado", "Valor e prazo por escrito, sem letra miúda."], ["Material", "A gente junta fotos, textos e tudo o que você já tem."], ["Ajuste", "Texto, foto e cor até ficar com a sua cara."], ["No ar", "Publicado, testado no celular e com o WhatsApp funcionando."], ["Ano inteiro", "Mudou o preço ou o horário? É só chamar."]];
const secs=$$('[data-h]').map(el=>({el,h:el.dataset.h.split(',').map(Number),claro:'claro' in el.dataset}));
const topo=$('header'),hora=$('.hora'),fio=$('.fio'),abre=$('.abre'),falta=$('.falta'),fog=$('.noite .fundo'),quadro=$('.quadro'),trilho=$('.trilho'),servs=$$('.serv'),imgs=$$('.foto img'),abas=$$('.lista button'),
  num=$('.num'),dez=$('.dez'),vicio=$('.vicio'),taca=$('.taca'),virada=$('.virada'),masc=$('.mascara'),feliz=$('.feliz'),praia=$('.virada .fundo'),clarao=$('.clarao'),
  onda=$('.ondas .fundo'),pn=$('.passo .n'),ph=$('.passo h3'),pp=$('.q-passo'),conchas=$$('.conchas i'),barra=$('.barra');
let G=[],pos=scrollY,alvo=pos,nAtual=-1,oAtual=-1,aba=-1,larg=0,anda=false;
function medir(){G=secs.map(s=>({top:s.el.offsetTop,alt:s.el.offsetHeight}));larg=trilho.scrollWidth;alvo=scrollY;pinta()}
const prog=k=>{const g=G[k];return(pos-g.top)/Math.max(1,g.alt-innerHeight)};
function marca(i){if(i===aba)return;aba=i;abas.forEach((b,k)=>b.setAttribute('aria-current',k===i))}
function pinta(){
  const vh=innerHeight,tot=document.documentElement.scrollHeight-vh;fio.style.transform=`scaleX(${lim(pos/tot)})`;
  // relógio
  let k=0;G.forEach((g,i)=>{if(pos+vh*.5>=g.top)k=i});const s=secs[k],q=lim((pos+vh*.5-G[k].top)/G[k].alt),H=s.h[0]+(s.h[1]-s.h[0])*q;
  let seg=Math.round(H*3600);if(k===3)seg=86400-lim(Math.ceil((1-faixa(prog(3),0,.7))*10),0,10);const hh=Math.floor(seg/3600)%24,mm=Math.floor(seg%3600/60),z=n=>String(n).padStart(2,'0');
  hora.textContent=z(hh)+':'+z(mm)+(k===3?':'+z(seg%60):'');topo.classList.toggle('claro',s.claro&&pos+40>=G[k].top);topo.classList.toggle('sai',pos>G[6].top+(cel.matches?20:50));
  barra.classList.toggle('some',pos<vh*.25||pos>G[6].top-vh*.6);
  const manso=calmo.matches;
  // 21h
  let p=prog(0);if(p<1.6){fog.style.transform=`scale(${1.02+p*(manso?0:.22)})`;abre.style.transform=`translateY(${-p*vh*.55}px)`;abre.style.opacity=1-faixa(p,.35,.95);falta.style.opacity=1-faixa(p,.12,.4)}
  // placa
  p=prog(1);if(p>-.6&&p<1.5){const e=suave(faixa(p,-.12,.62)),z0=manso?1.12:cel.matches?1.55:1.42;quadro.style.transform=`scale(${z0-(z0-1)*e})`;placa(p)}
  // serviços
  if(!cel.matches){p=lim(prog(2));const x=p*(larg-innerWidth);trilho.style.transform=`translate3d(${-x}px,0,0)`;
    let i=0;servs.forEach((el,j)=>{const c=(el.offsetLeft-x)/innerWidth;if(c<.45)i=j;if(c>-1.2&&c<1.2)imgs[j].style.transform=`translate3d(${lim(c,-1,1)*-7}%,0,0)`});marca(i)}
  // contagem
  p=prog(3);if(p>-.6&&p<1.4){
    const c=faixa(p,0,.7)*10,i=Math.min(9,Math.floor(c)),f=c-i;
    if(i!==nAtual){nAtual=i;num.textContent=10-i;const r=document.createElement('s');r.textContent=VICIOS[i];vicio.replaceChildren(VICIOS[i])}
    vicio.style.opacity=lim(f*6);if(f>.55&&!vicio.firstElementChild){const r=document.createElement('s');r.textContent=VICIOS[i];vicio.replaceChildren(r)}else if(f<=.55&&vicio.firstElementChild)vicio.textContent=VICIOS[i];
    num.style.transform=`scale(${1.18-.24*Math.pow(lim(f),.5)})`;taca.style.transform=`scale(${1.25-faixa(p,0,.7)*.22})`;
    const v=p>=.7;virada.style.visibility=v?'visible':'hidden';dez.style.visibility=v?'hidden':'visible';meianoite=p>=.7&&p<1.3;
    if(v){const e=faixa(p,.72,.9);masc.style.transform=`scale(${1+(manso?0:Math.pow(e,2.4)*9)})`;masc.style.opacity=1-faixa(e,.55,1);praia.style.transform=`scale(${1.22-faixa(p,.7,1)*.2})`;feliz.classList.toggle('vai',p>.88)}
    clarao.style.opacity=v&&!manso?.9*(1-faixa(p,.7,.716)):0}else meianoite=false;
  // ondas
  p=prog(4);if(p>-.6&&p<1.4){const c=lim(p)*7,i=Math.min(6,Math.floor(c)),f=c-i;
    if(i!==oAtual){oAtual=i;pn.textContent=i+1;ph.textContent=PASSOS[i][0];pp.textContent=PASSOS[i][1];conchas.forEach((el,j)=>el.classList.toggle('f',j<=i));$('#pula').textContent=i<6?'Pular a onda':'Ver no ar'}
    onda.style.transform=`translate3d(0,${Math.sin((c-.25)*6.283)*(manso?0:-8)+(p<0?p*6:0)}%,0) scale(1.06)`;
    pn.style.transform=`translateY(${-Math.sin(faixa(f,0,.45)*3.1416)*.16}em)`}
  // notebook
  p=prog(5);if(p>-1.2&&p<1.4)note(p)}
function quadroA(){const d=alvo-pos;if(Math.abs(d)<.4){pos=alvo;anda=false;pinta();return}pos+=d*.16;pinta();requestAnimationFrame(quadroA)}
addEventListener('scroll',()=>{alvo=scrollY;if(Math.abs(alvo-pos)>innerHeight*3)pos=alvo;if(!anda){anda=true;requestAnimationFrame(quadroA)}},{passive:true});
addEventListener('resize',medir);addEventListener('load',medir);new ResizeObserver(medir).observe(document.body);medir();

/* ---------- atalhos da rolagem ---------- */
const vai=y=>scrollTo({top:y,behavior:calmo.matches?'auto':'smooth'});
abas.forEach((b,i)=>b.onclick=()=>{if(cel.matches)servs[i].scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});else{const x=Math.min(servs[i].offsetLeft,larg-innerWidth);vai(G[2].top+x/(larg-innerWidth)*(G[2].alt-innerHeight))}});
trilho.addEventListener('scroll',()=>{if(cel.matches){marca(Math.round(trilho.scrollLeft/(servs[1].offsetLeft-servs[0].offsetLeft)))}},{passive:true});marca(0);
$('#pula').onclick=()=>{if(oAtual>=6){vai(G[5].top+(G[5].alt-innerHeight)*.62);return}vai(G[4].top+(oAtual+1.5)/7*(G[4].alt-innerHeight))};
/* pedido montado enquanto navega */
$$('.quero').forEach(b=>b.onclick=()=>pedido.troca(b.dataset.k));
addEventListener('pedido',e=>{const n=e.detail;$$('.ped').forEach(s=>s.textContent=n?`Fazer cotação (${n})`:'Fazer cotação');$$('.quero').forEach(b=>{const t=pedido.tem(b.dataset.k);b.setAttribute('aria-pressed',t);b.textContent=t?'No seu pedido':'Quero este'})});

/* ---------- cotação ---------- */
(()=>{
  const RAMO={
    saude:['Clínica e saúde',{site:'Tratamentos, equipe e botão para marcar horário',sistema:'Agenda de horários e cadastro de pacientes',loja:'Venda de pacotes, vales e produtos'}],
    loja:['Loja',{site:'Vitrine dos produtos, endereço e horário',loja:'Catálogo, pagamento, entrega e estoque',sistema:'Estoque, vendas e financeiro'}],
    comida:['Comida e bebida',{site:'Cardápio, fotos, endereço e botão de pedido',loja:'Cardápio com pedido e pagamento on-line',sistema:'Pedidos, estoque e caixa'}],
    beleza:['Beleza e bem-estar',{site:'Serviços, fotos do trabalho e agendamento',loja:'Venda de produtos e vales-presente',sistema:'Agenda, comissões e clientes'}],
    oficina:['Oficina e serviços',{site:'Serviços, região atendida e pedido de orçamento',loja:'Venda de peças e acessórios',sistema:'Ordens de serviço e orçamentos'}],
    escritorio:['Escritório',{site:'Áreas de atuação, equipe e contato',loja:'Venda de cursos, consultas ou planos',sistema:'Clientes, prazos e documentos'}],
    festa:['Festas e eventos',{site:'Fotos dos trabalhos e pedido de orçamento por data',loja:'Kits e itens para reservar on-line',sistema:'Datas, contratos e itens reservados'}],
    outro:['Outro ramo',{}]};
  const FAZ={site:['Site','Página rápida no celular, com WhatsApp e Google'],loja:['Loja on-line','Catálogo, pagamento, entrega e estoque'],anuncio:['Tráfego pago','Campanha no Google, no Instagram e no Facebook na região do negócio'],marca:['Marca','Logo, cores, fonte e modelos de post'],video:['Vídeo','Vídeo do espaço, do produto e da equipe'],sistema:['Sistema','Controle feito para a sua rotina']};
  const TEM={insta:'Instagram',logo:'Logo',site:'Site',fotos:'Fotos boas',nada:'Nada ainda'};
  const PRAZO={ja:'O quanto antes',mes:'Neste mês',calma:'Sem pressa'};
  const r={1:'',2:new Set(),3:new Set(),4:''},lista={1:RAMO,2:FAZ,3:TEM,4:PRAZO},nome=(i,k)=>Array.isArray(lista[i][k])?lista[i][k][0]:lista[i][k];
  const tem=i=>typeof r[i]==='string'?!!r[i]:r[i].size>0,txt=i=>typeof r[i]==='string'?nome(i,r[i]):[...r[i]].map(k=>nome(i,k)).join(', ');
  let aberta=1;
  function abrir(i,foco){aberta=i;for(let k=1;k<5;k++){const f=$('#q'+k),ok=tem(k)&&k!==i;f.hidden=!(k===i||tem(k));f.classList.toggle('ok',ok);$('.feito b',f).textContent=ok?txt(k):''}
    const fim=i===5;$('#res').hidden=!fim;if(fim)resumo();
    if(foco){const a=fim?$('#rt'):$('#q'+i+' legend');a.focus({preventScroll:true});const y=a.getBoundingClientRect();if(y.top<90||y.top>innerHeight*.6)scrollTo({top:scrollY+y.top-130,behavior:calmo.matches?'auto':'smooth'})}}
  const proxima=()=>{for(let k=1;k<5;k++)if(!tem(k))return k;return 5};
  const oque=k=>(RAMO[r[1]]&&RAMO[r[1]][1][k])||FAZ[k][1];
  function resumo(){
    $('#lista').replaceChildren(...[...r[2]].map(k=>{const l=document.createElement('li'),b=document.createElement('b');b.textContent=FAZ[k][0];l.append(b,oque(k));return l}));
    let d='',add='';const q=r[2],t=r[3];
    if(q.has('anuncio')&&!q.has('site')&&!q.has('loja')&&!t.has('site')){d='Tráfego pago sem site perde gente: a pessoa clica e não tem onde ver preço, foto e endereço.';add='site'}
    else if((q.has('site')||q.has('loja'))&&!t.has('logo')&&!q.has('marca')){d='Você ainda não tem logo. Fazer a marca junto deixa tudo com a mesma cara.';add='marca'}
    else if((q.has('site')||q.has('loja'))&&!t.has('fotos')&&!q.has('video')){d='Fotos e vídeo de verdade ajudam a vender. Dá para fazer junto.';add='video'}
    const cx=$('#dica');cx.replaceChildren();if(add){cx.append(d);const b=document.createElement('button');b.type='button';b.textContent='Incluir '+FAZ[add][0].toLowerCase()+' no pedido';b.onclick=()=>{r[2].add(add);marcar();abrir(5);$('#rt').focus({preventScroll:true})};cx.append(b)}
    mensagem()}
  const v=id=>$(id).value.trim();
  function mensagem(){const m=`Oi, Vexel! Quero uma cotação para começar 2027.\n\n*Negócio:* ${v('#g')||'...'}\n*Ramo:* ${txt(1)}\n*Cidade:* ${v('#ci')||'...'}\n\n*O que eu preciso:*\n${[...r[2]].map(k=>`• ${FAZ[k][0]}: ${oque(k).charAt(0).toLowerCase()+oque(k).slice(1)}`).join('\n')}\n\n*Já tenho:* ${txt(3)}\n*Prazo:* ${txt(4)}\n\nMeu nome é ${v('#n')||'...'}.`;$('#msg').textContent=m;$('#env').href=`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`}
  const marcar=()=>{for(let i=1;i<5;i++){$$('#o'+i+' button').forEach(b=>b.setAttribute('aria-pressed',typeof r[i]==='string'?r[i]===b.dataset.k:r[i].has(b.dataset.k)));const s=$('#s'+i);if(s)s.disabled=!tem(i)}};
  for(let i=1;i<5;i++){
    for(const k in lista[i]){const b=document.createElement('button');b.type='button';b.dataset.k=k;b.textContent=nome(i,k);
      b.onclick=()=>{if(typeof r[i]==='string'){r[i]=k;marcar();abrir(proxima(),true)}else{const s=r[i];s.has(k)?s.delete(k):s.add(k);if(i===3){if(k==='nada'&&s.has(k)){s.clear();s.add(k)}else if(k!=='nada')s.delete('nada')}marcar();avisa()}};$('#o'+i).append(b)}
    const s=$('#s'+i);if(s)s.onclick=()=>abrir(proxima(),true);
    $('#q'+i+' .feito button').onclick=()=>abrir(i,true)}
  const avisa=()=>dispatchEvent(new CustomEvent('pedido',{detail:r[2].size}));
  marcar();abrir(1);
  window.pedido={tem:k=>r[2].has(k),troca:k=>{r[2].has(k)?r[2].delete(k):r[2].add(k);marcar();avisa();if(aberta===5)r[2].size?resumo():abrir(2)}};

  ['#n','#g','#ci'].forEach(id=>$(id).addEventListener('input',e=>{e.target.removeAttribute('aria-invalid');$('.aviso').textContent='';mensagem()}));
  $('#cota').addEventListener('submit',e=>e.preventDefault());
  $('#env').addEventListener('click',e=>{mensagem();
    const falta=['#n','#g','#ci'].filter(id=>!v(id));['#n','#g','#ci'].forEach(id=>falta.includes(id)?$(id).setAttribute('aria-invalid','true'):$(id).removeAttribute('aria-invalid'));
    $('.aviso').textContent=falta.length?'Falta preencher: '+falta.map(id=>$(`label[for=${id.slice(1)}]`).textContent.toLowerCase()).join(', ')+'.':'';if(falta.length){e.preventDefault();$(falta[0]).focus()}});
})();
