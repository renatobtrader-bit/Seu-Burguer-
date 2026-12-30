// Seu Burguer — MVP de gestão (demonstração, dados locais no navegador)
// Integrações reais (iFood/99Food/Keeta/WhatsApp/pagamento) exigem backend e
// credenciais oficiais — ver PLANO-INTEGRACOES.md. Aqui os canais são simulados.

const CARDAPIO = [
 // id, nome, preco, categoria, descricao, ficha {insumo: qtd}
 {id:'pesadelo',nome:'Seu Pesadelo',preco:15,cat:'Hambúrgueres',desc:'Pão brioche, ovo, mussarela, maionese da casa (sem carne)',ficha:{pao:1,ovo:1,mussarela:1,maionese:20}},
 {id:'classico',nome:'Seu Clássico',preco:20,cat:'Hambúrgueres',desc:'Smash 100g, mussarela, maionese da casa',ficha:{pao:1,carne:100,mussarela:1,maionese:20}},
 {id:'leve',nome:'Seu Leve',preco:25,cat:'Hambúrgueres',desc:'150g, maionese verde, mussarela, cebola roxa, alface, tomate',ficha:{pao:1,carne:150,mussarela:1,maioneseVerde:20,alface:30,tomate:30,cebolaRoxa:15}},
 {id:'queridinho',nome:'Seu Queridinho',preco:30,cat:'Hambúrgueres',desc:'150g, bacon, cheddar, cebola caramelizada, maionese verde',ficha:{pao:1,carne:150,bacon:2,cheddar:1,cebolaCaramelizada:20,maioneseVerde:20}},
 {id:'veg',nome:'Seu Veg Vegetariano',preco:30,cat:'Hambúrgueres',desc:'Hambúrguer de lentilha 130g, mussarela, alface, tomate',ficha:{pao:1,lentilha:130,mussarela:1,maionese:20,alface:30,tomate:30}},
 {id:'crocante',nome:'Seu Crocante',preco:35,cat:'Hambúrgueres',desc:'150g, cheddar, bacon, onion ring, barbecue',ficha:{pao:1,carne:150,cheddar:1,bacon:2,onionRing:3,maioneseVerde:20}},
 {id:'brabo',nome:'Seu Brabo',preco:36,cat:'Hambúrgueres',desc:'Duplo smash 100g, bacon, cheddar, cebola caramelizada',ficha:{pao:1,carne:200,bacon:2,cheddar:1,cebolaCaramelizada:20,alface:30,tomate:30}},
 {id:'vegano',nome:'Seu Vegano',preco:38,cat:'Hambúrgueres',desc:'Carne de soja 130g, tofu, bacon vegano, barbecue',ficha:{pao:1,soja:130,tofu:1}},
 {id:'apimentado',nome:'Seu Apimentado',preco:40,cat:'Hambúrgueres',desc:'150g, geleia de pimenta, cheddar, pepperoni, pimenta biquinho',ficha:{pao:1,carne:150,cheddar:1,pepperoni:4,cebolaRoxa:15,maioneseVerde:20}},
 {id:'gourmet',nome:'Seu Gourmet',preco:45,cat:'Hambúrgueres',desc:'150g, cheddar, rúcula, tomate seco, pepperoni, Doritos',ficha:{pao:1,carne:150,cheddar:1,pepperoni:4,doritos:20,rucula:20}},
 {id:'monstro',nome:'Seu Monstro',preco:45,cat:'Hambúrgueres',desc:'Dois hambúrgueres 150g, muito cheddar e bacon',ficha:{pao:1,carne:300,cheddar:4,bacon:3,maioneseVerde:20,alface:30,tomate:30}},
 {id:'sonho',nome:'Seu Sonho',preco:55,cat:'Hambúrgueres',desc:'Carne de panela desfiada 100g, queijo prato, mostarda e mel, cebola crisps',ficha:{pao:1,carnePanela:100,queijoPrato:1,rucula:20,cebolaCrisps:15}},
 {id:'combo-barato',nome:'Combo Baratíssimo',preco:30,cat:'Combos',desc:'Seu Clássico + batata 150g + refri 200ml',ficha:{pao:1,carne:100,mussarela:1,batata:150,refri200:1}},
 {id:'combo-casal',nome:'Combo Seu Casal',preco:50,cat:'Combos',desc:'2 Seu Clássico + batata 300g + 2 refri 200ml',ficha:{pao:2,carne:200,mussarela:2,batata:300,refri200:2}},
 {id:'balde',nome:'Seu Balde',preco:60,cat:'Combos',desc:'Batata 300g, 6 mini-hambúrgueres, 2 mini refri',ficha:{batata:300,pao:6,carne:300,refri200:2}},
 {id:'tort-trad',nome:'Tortilha Tradicional',preco:10,cat:'Tortilhas',desc:'Pão folha, carne moída 100g, repolho, tomate, cenoura',ficha:{paoFolha:1,carne:100,repolho:25,tomate:25,cenoura:25}},
 {id:'tort-mex',nome:'Tortilha Mexicana',preco:15,cat:'Tortilhas',desc:'Carne 100g, mussarela, bacon, geleia de pimenta',ficha:{paoFolha:1,carne:100,mussarela:1,bacon:2,alface:25,tomate:25}},
 {id:'tort-veg',nome:'Tortilha Vegetariana',preco:18,cat:'Tortilhas',desc:'Ovo, mussarela, repolho, tomate, cenoura',ficha:{paoFolha:1,ovo:1,mussarela:1,repolho:25,tomate:25,cenoura:25}},
 {id:'batata150',nome:'Batata Frita 150g',preco:15,cat:'Porções',desc:'Porção de batata frita',ficha:{batata:150}},
 {id:'batata300',nome:'Batata Frita 300g',preco:25,cat:'Porções',desc:'Porção de batata frita',ficha:{batata:300}},
 {id:'onion150',nome:'Onion Ring 150g',preco:15,cat:'Porções',desc:'Cebola empanada frita',ficha:{onionRing:8}},
 {id:'onion300',nome:'Onion Ring 300g',preco:25,cat:'Porções',desc:'Cebola empanada frita',ficha:{onionRing:16}},
 {id:'refri-lata',nome:'Refri lata 350ml',preco:7,cat:'Bebidas',desc:'Refrigerante lata',ficha:{refriLata:1}},
 {id:'refri200',nome:'Refri 200ml',preco:5,cat:'Bebidas',desc:'Refrigerante 200ml',ficha:{refri200:1}},
 {id:'agua',nome:'Água mineral',preco:5,cat:'Bebidas',desc:'Água mineral',ficha:{agua:1}},
 {id:'coca1l',nome:'Coca-Cola 1L',preco:10,cat:'Bebidas',desc:'Garrafa 1 litro',ficha:{coca1l:1}},
 {id:'monster',nome:'Energético Monster',preco:14,cat:'Bebidas',desc:'Lata energético',ficha:{monster:1}},
 {id:'chopp300',nome:'Chopp da casa 300ml',preco:10,cat:'Bebidas',desc:'Chopp artesanal da casa',ficha:{chopp:300}},
];

const INSUMOS_SEED = [
 // id, nome, unidade, qtd, minimo, custo unitário (estimativa p/ demo)
 ['pao','Pão de hambúrguer','un',120,40,1.80],['paoFolha','Pão folha (tortilha)','un',60,20,1.20],
 ['carne','Carne moída / blend','g',18000,6000,0.045],['carnePanela','Carne de panela desfiada','g',3000,1000,0.06],
 ['lentilha','Hambúrguer de lentilha','g',2600,800,0.03],['soja','Carne de soja','g',1800,600,0.035],
 ['bacon','Bacon (fatia)','un',220,80,1.10],['cheddar','Queijo cheddar (fatia)','un',260,90,1.30],
 ['mussarela','Queijo mussarela (fatia)','un',240,90,1.00],['queijoPrato','Queijo prato (fatia)','un',60,20,1.10],
 ['tofu','Queijo tofu (fatia)','un',30,10,1.50],['ovo','Ovo','un',90,36,0.70],
 ['maionese','Maionese da casa','g',4000,1500,0.02],['maioneseVerde','Maionese verde','g',4500,1500,0.022],
 ['alface','Alface','g',2500,800,0.015],['tomate','Tomate','g',3000,1000,0.012],
 ['cebolaRoxa','Cebola roxa','g',1500,500,0.01],['cebolaCaramelizada','Cebola caramelizada','g',2000,700,0.025],
 ['cebolaCrisps','Cebola crisps','g',600,200,0.04],['pepperoni','Pepperoni (fatia)','un',160,60,0.90],
 ['doritos','Doritos','g',900,300,0.05],['rucula','Rúcula','g',800,300,0.03],
 ['onionRing','Onion ring (anel)','un',180,60,0.55],['batata','Batata frita (congelada)','g',20000,7000,0.018],
 ['repolho','Repolho','g',1500,500,0.008],['cenoura','Cenoura','g',1200,400,0.009],
 ['refriLata','Refri lata 350ml','un',96,36,3.20],['refri200','Refri 200ml','un',80,30,1.80],
 ['agua','Água mineral','un',48,24,1.50],['coca1l','Coca-Cola 1L','un',24,12,5.50],
 ['monster','Energético Monster','un',18,12,8.00],['chopp','Chopp da casa','ml',20000,8000,0.012],
];

const CANAIS = ['Balcão','Cardápio Digital','WhatsApp','iFood','99Food','Keeta'];
const STATUS = ['novo','preparando','pronto','saiu','entregue','cancelado'];
const fmt = v => v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const agora = () => new Date().toISOString();
let seq = 1000;

// ---------- estado / persistência ----------
function seed(){
  const insumos={};INSUMOS_SEED.forEach(([id,nome,un,qtd,min,custo])=>insumos[id]={id,nome,un,qtd,min,custo});
  const mk=(canal,cliente,itens,pagamento,status,tipo='delivery',minAtras=0,obs='')=>({
    id:++seq,canal,cliente,itens:itens.map(([pid,q])=>({pid,q})),pagamento,status,tipo,obs,
    criado:new Date(Date.now()-minAtras*60000).toISOString(),
    total:itens.reduce((s,[pid,q])=>s+CARDAPIO.find(p=>p.id===pid).preco*q,0)});
  const pedidos=[
    mk('iFood','Maria S. (demo)',[['queridinho',1],['batata150',1],['refri-lata',1]],'Pago online (iFood)','novo','delivery',4,'Sem cebola'),
    mk('99Food','João P. (demo)',[['brabo',2]],'Pago online (99Food)','preparando','delivery',12),
    mk('Keeta','Ana L. (demo)',[['leve',1],['agua',1]],'Pago online (Keeta)','novo','delivery',2),
    mk('WhatsApp','Carlos M. (demo)',[['monstro',1],['coca1l',1]],'Pix','preparando','delivery',18,'Ponto da carne: ao ponto'),
    mk('Cardápio Digital','Fernanda R. (demo)',[['combo-casal',1]],'Pix','pronto','retirada',25),
    mk('Balcão','Mesa 3 (demo)',[['classico',2],['chopp300',2]],'Cartão','entregue','balcao',70),
    mk('iFood','Pedro H. (demo)',[['gourmet',1],['onion150',1]],'Pago online (iFood)','saiu','delivery',35),
    mk('Balcão','Balcão (demo)',[['tort-mex',1],['refri200',1]],'Dinheiro','entregue','balcao',95),
    mk('WhatsApp','Juliana T. (demo)',[['veg',1],['batata300',1]],'Cartão na entrega','entregue','delivery',140),
    mk('99Food','Rafael D. (demo)',[['crocante',1],['monster',1]],'Pago online (99Food)','entregue','delivery',180),
  ];
  const config={lojaAberta:true,delivery:true,retirada:true,balcao:true,taxaEntrega:0,tempoPreparo:25,
    canais:{'Balcão':true,'Cardápio Digital':true,'WhatsApp':true,'iFood':true,'99Food':true,'Keeta':true}};
  return {insumos,pedidos,seq,config};
}
let DB;
try{DB=JSON.parse(localStorage.getItem('seuburguer-mvp'))||null;}catch(e){DB=null;}
if(!DB||!DB.config){DB=seed();salvar();}else{seq=DB.seq||1000;}
function salvar(){DB.seq=seq;localStorage.setItem('seuburguer-mvp',JSON.stringify(DB));}
function resetDemo(){if(confirm('Apagar os dados desta demonstração e voltar aos exemplos?')){localStorage.removeItem('seuburguer-mvp');DB=seed();salvar();pedidoAberto=null;toast('Demonstração resetada');render();}}
const prod=id=>CARDAPIO.find(p=>p.id===id);
function baixarInsumos(itens){const faltas=[];
  itens.forEach(({pid,q})=>{Object.entries(prod(pid).ficha||{}).forEach(([ins,qtd])=>{
    if(DB.insumos[ins]){DB.insumos[ins].qtd-=qtd*q;if(DB.insumos[ins].qtd<DB.insumos[ins].min)faltas.push(DB.insumos[ins].nome);}});});
  return [...new Set(faltas)];}
function novoPedido(canal,cliente,itens,pagamento,tipo,obs=''){
  const p={id:++seq,canal,cliente,itens,pagamento,status:'novo',tipo,obs,criado:agora(),
    total:itens.reduce((s,i)=>s+prod(i.pid).preco*i.q,0)};
  DB.pedidos.unshift(p);const faltas=baixarInsumos(itens);salvar();return {pedido:p,faltas};}

// ---------- UI helpers ----------
const ICONS={
  dashboard:'<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
  pedidos:'<path d="M6 2h12v20l-3-2-3 2-3-2-3 2Z"/><path d="M9 7h6M9 11h6M9 15h4"/>',
  kds:'<path d="M4 11a8 8 0 0 1 16 0Z"/><path d="M2 15h20M5 19h14"/>',
  pdv:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
  cardapio:'<path d="M4 10a8 8 0 0 1 16 0Z"/><path d="M3 14h18M4 18a8 4 0 0 0 16 0"/>',
  estoque:'<path d="M21 8 12 3 3 8v8l9 5 9-5Z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  insumos:'<path d="M12 2v4M12 6c-4 0-7 3-7 7a7 7 0 0 0 14 0c0-4-3-7-7-7Z"/>',
  financeiro:'<path d="M3 3v18h18"/><path d="M7 15l4-5 3 3 5-7"/>',
  bot:'<path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5Z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/>',
  config:'<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2Z"/>',
};
const ico=(n,s=18)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]||''}</svg>`;
const NAV=[
  ['Operação',[['dashboard','Dashboard'],['pedidos','Pedidos'],['kds','Cozinha · KDS'],['pdv','Caixa / PDV']]],
  ['Vendas',[['cardapio','Cardápio Digital'],['bot','Bot WhatsApp']]],
  ['Gestão',[['estoque','Estoque'],['insumos','Insumos'],['financeiro','Financeiro'],['config','Configurações']]],
];
const canalClass=c=>({'iFood':'ch-ifood','99Food':'ch-99food','Keeta':'ch-keeta','WhatsApp':'ch-whatsapp','Balcão':'ch-balcao','Cardápio Digital':'ch-cardapio'}[c]||'ch-balcao');
const canalBadge=c=>`<span class="ch ${canalClass(c)}">${c}</span>`;
const statusBadge=s=>`<span class="badge st-${s}">${s}</span>`;
let toastTimer;
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),3400);}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hora=iso=>new Date(iso).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
const minutosDesde=iso=>Math.max(0,Math.floor((Date.now()-new Date(iso))/60000));
function head(titulo,sub,acoes=''){return `<div class="page-head"><div><h1>${titulo}</h1><p class="sub">${sub}</p></div><div style="display:flex;gap:10px;flex-wrap:wrap">${acoes}</div></div>`;}

// ---------- navegação / login ----------
let tela='dashboard',filtroCanal='Todos',filtroStatus='Todos',pedidoAberto=null,buscaGlobal='';
let carrinhoPDV={},carrinhoDigital={},chat=[],charts=[];
function montarMenu(){
  document.getElementById('menu').innerHTML=NAV.map(([sec,itens])=>
    `<div class="nav-section">${sec}</div>`+itens.map(([id,label])=>
      `<button data-tela="${id}" class="${tela===id?'ativo':''}" onclick="ir('${id}')">${ico(id)}<span>${label}</span>${id==='pedidos'?'<span class="count" id="badge-novos"></span>':''}</button>`).join('')
  ).join('');
}
function ir(t){tela=t;document.getElementById('sidebar').classList.remove('open');montarMenu();render();window.scrollTo(0,0);}
function sair(){sessionStorage.removeItem('sb-user');location.reload();}
document.getElementById('login-form').addEventListener('submit',e=>{
  e.preventDefault();
  const nome=document.getElementById('login-user').value.trim()||'Renato';
  const perfil=document.getElementById('login-perfil').value;
  sessionStorage.setItem('sb-user',JSON.stringify({nome,perfil}));
  entrar(nome,perfil);
});
function entrar(nome,perfil){
  document.getElementById('login').hidden=true;
  document.getElementById('shell').hidden=false;
  document.getElementById('user-nome').textContent=nome.charAt(0).toUpperCase()+nome.slice(1);
  document.getElementById('user-perfil').textContent=perfil;
  document.getElementById('user-avatar').textContent=nome.charAt(0).toUpperCase();
  montarMenu();render();
}
const app=()=>document.getElementById('app');
const hoje=p=>new Date(p.criado).toDateString()===new Date().toDateString();
const validos=()=>DB.pedidos.filter(p=>p.status!=='cancelado');
function render(){
  charts.forEach(c=>{try{c.destroy()}catch(e){}});charts=[];
  const novos=DB.pedidos.filter(p=>p.status==='novo').length;
  const b=document.getElementById('badge-novos');if(b){b.textContent=novos;b.style.display=novos?'grid':'none';}
  document.getElementById('store-status-text').textContent=DB.config.lojaAberta?'Loja aberta · delivery':'Loja fechada';
  ({dashboard:telaDashboard,pedidos:telaPedidos,kds:telaKDS,pdv:telaPDV,cardapio:telaCardapio,
    estoque:telaEstoque,insumos:telaInsumos,financeiro:telaFinanceiro,bot:telaBot,config:telaConfig}[tela])();
}
function filtraBusca(lista){
  const q=buscaGlobal.trim().toLowerCase();if(!q)return lista;
  return lista.filter(p=>String(p.id).includes(q)||p.cliente.toLowerCase().includes(q)||p.canal.toLowerCase().includes(q)
    ||p.itens.some(i=>prod(i.pid).nome.toLowerCase().includes(q)));
}

// ---------- dashboard ----------
function kpiCard(valor,label,delta=''){return `<div class="card kpi-card"><div class="kpi">${valor}</div><div class="kpi-label">${label}</div>${delta}</div>`;}
function telaDashboard(){
  const hj=validos().filter(hoje),fat=hj.reduce((s,p)=>s+p.total,0);
  const alertas=Object.values(DB.insumos).filter(i=>i.qtd<i.min);
  const abertos=DB.pedidos.filter(p=>['novo','preparando'].includes(p.status)).length;
  app().innerHTML=head('Dashboard','Visão do dia em todos os canais · dados de demonstração',
    `<button class="btn" onclick="simularPedido()">Simular pedido chegando</button><button class="btn btn-gold" onclick="ir('pedidos')">Ver pedidos</button>`)
  +`<div class="grid">
    ${kpiCard(fmt(fat),'Faturamento de hoje')}
    ${kpiCard(hj.length,'Pedidos hoje')}
    ${kpiCard(hj.length?fmt(fat/hj.length):'R$ 0','Ticket médio')}
    ${kpiCard(abertos,'Pedidos em aberto')}
    ${kpiCard(`<span style="color:${alertas.length?'var(--danger)':'var(--ok)'}">${alertas.length}</span>`,'Insumos abaixo do mínimo')}
  </div>
  <div class="two-col" style="margin-top:16px">
    <div class="card"><h3>Vendas por canal (hoje)</h3><div class="chart-box"><canvas id="ch-canais"></canvas></div></div>
    <div class="card"><h3>Pedidos por status</h3><div class="chart-box"><canvas id="ch-status"></canvas></div></div>
  </div>
  <h2>Pedidos recentes</h2>${tabelaPedidos(filtraBusca(DB.pedidos).slice(0,6))}
  ${alertas.length?`<h2>Alertas de estoque</h2><div class="card">${alertas.map(i=>`<div class="linha"><span>${i.nome}</span><span class="alerta">${i.qtd} ${i.un} · mínimo ${i.min}</span></div>`).join('')}
    <p style="margin-top:12px"><button class="btn btn-sm" onclick="ir('insumos')">Gerenciar insumos</button></p></div>`:''}`;
  desenharGraficosDashboard(hj);
}
function desenharGraficosDashboard(hj){
  if(typeof Chart==='undefined')return;
  const cores={'Balcão':'#68736c','Cardápio Digital':'#c9a227','WhatsApp':'#128c4a','iFood':'#c81e1e','99Food':'#e0a800','Keeta':'#0d7a43'};
  const porCanal=CANAIS.map(c=>hj.filter(p=>p.canal===c).reduce((s,p)=>s+p.total,0));
  charts.push(new Chart(document.getElementById('ch-canais'),{type:'bar',
    data:{labels:CANAIS,datasets:[{data:porCanal,backgroundColor:CANAIS.map(c=>cores[c]),borderRadius:8}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},
      tooltip:{callbacks:{label:x=>fmt(x.parsed.y)}}},
      scales:{y:{ticks:{callback:v=>'R$ '+v},grid:{color:'#eef0ea'}},x:{grid:{display:false}}}}}));
  const sts=STATUS.filter(s=>s!=='cancelado');
  charts.push(new Chart(document.getElementById('ch-status'),{type:'doughnut',
    data:{labels:sts,datasets:[{data:sts.map(s=>DB.pedidos.filter(p=>p.status===s).length),
      backgroundColor:['#e0a800','#1d5fa8','#177245','#5b3ea8','#9aa79e'],borderWidth:2,borderColor:'#fff'}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom'}}}}));
}
function tabelaPedidos(lista){
  if(!lista.length)return '<div class="card empty">Nenhum pedido encontrado.</div>';
  return `<div class="table-wrap"><table><thead><tr><th>Pedido</th><th>Hora</th><th>Origem</th><th>Cliente</th><th>Itens</th><th>Total</th><th>Status</th><th></th></tr></thead><tbody>
  ${lista.map(p=>`<tr><td><strong>#${p.id}</strong></td><td>${hora(p.criado)}</td><td>${canalBadge(p.canal)}</td>
    <td>${esc(p.cliente)}</td><td class="small">${p.itens.map(i=>`${i.q}x ${prod(i.pid).nome}`).join(', ')}</td>
    <td><strong>${fmt(p.total)}</strong></td><td>${statusBadge(p.status)}</td>
    <td><button class="btn btn-sm" onclick="abrirPedido(${p.id})">Abrir</button></td></tr>`).join('')}</tbody></table></div>`;
}

// ---------- pedidos ----------
function telaPedidos(){
  const lista=filtraBusca(DB.pedidos.filter(p=>(filtroCanal==='Todos'||p.canal===filtroCanal)&&(filtroStatus==='Todos'||p.status===filtroStatus)));
  app().innerHTML=head('Pedidos','Fila unificada: balcão, cardápio digital, WhatsApp, iFood, 99Food e Keeta',
    `<button class="btn btn-gold" onclick="simularPedido()">Simular pedido chegando</button>`)
  +`<div class="chips" style="margin-bottom:12px">${['Todos',...CANAIS].map(c=>
      `<button class="chip ${c===filtroCanal?'ativo':''}" onclick="filtroCanal='${c}';render()">${c}</button>`).join('')}</div>
  <div class="toolbar">
    <select onchange="filtroStatus=this.value;render()" aria-label="Filtrar por status">
      ${['Todos',...STATUS].map(s=>`<option ${s===filtroStatus?'selected':''}>${s}</option>`).join('')}</select>
    <span class="muted small">${lista.length} pedido(s) · pedidos dos apps são simulados nesta demo</span>
  </div>
  ${tabelaPedidos(lista)}
  <div id="detalhe">${pedidoAberto?detalhePedido(pedidoAberto):''}</div>`;
}
function abrirPedido(id){pedidoAberto=id;if(tela!=='pedidos'){tela='pedidos';montarMenu();}render();
  document.getElementById('detalhe')?.scrollIntoView({behavior:'smooth'});}
function detalhePedido(id){
  const p=DB.pedidos.find(x=>x.id===id);if(!p)return '';
  const prox={novo:'preparando',preparando:'pronto',pronto:p.tipo==='delivery'?'saiu':'entregue',saiu:'entregue'}[p.status];
  return `<div class="card" style="margin-top:16px">
  <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;align-items:center">
    <h2 style="margin:0">Pedido #${p.id}</h2><span>${canalBadge(p.canal)} ${statusBadge(p.status)}</span></div>
  <p class="muted" style="margin-top:10px"><strong>Cliente:</strong> ${esc(p.cliente)} · <strong>Tipo:</strong> ${p.tipo}
    · <strong>Pagamento:</strong> ${esc(p.pagamento)} · <strong>Recebido:</strong> ${hora(p.criado)} (há ${minutosDesde(p.criado)} min)</p>
  ${p.obs?`<p><strong>Observações:</strong> ${esc(p.obs)}</p>`:''}
  ${p.itens.map(i=>`<div class="linha"><span>${i.q}x ${prod(i.pid).nome}</span><span>${fmt(prod(i.pid).preco*i.q)}</span></div>`).join('')}
  <div class="linha"><strong>Total</strong><strong>${fmt(p.total)}</strong></div>
  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">
    ${prox?`<button class="btn btn-gold" onclick="mudarStatus(${p.id},'${prox}')">Avançar para ${prox}</button>`:''}
    <button class="btn" onclick="imprimirComanda(${p.id})">Imprimir comanda</button>
    ${!['cancelado','entregue'].includes(p.status)?`<button class="btn btn-danger" onclick="mudarStatus(${p.id},'cancelado')">Cancelar pedido</button>`:''}
  </div></div>`;
}
function mudarStatus(id,st){const p=DB.pedidos.find(x=>x.id===id);p.status=st;salvar();toast(`Pedido #${id} agora está: ${st}`);render();}
function simularPedido(){
  const canais=['iFood','99Food','Keeta','WhatsApp'].filter(c=>DB.config.canais[c]);
  const canal=canais[Math.floor(Math.random()*canais.length)]||'iFood';
  const itens=[{pid:CARDAPIO[Math.floor(Math.random()*12)].id,q:1},{pid:'refri-lata',q:1}];
  const {pedido}=novoPedido(canal,'Cliente simulado',itens,'Pago online ('+canal+')','delivery');
  pedidoAberto=pedido.id;if(tela!=='pedidos')tela='pedidos';montarMenu();render();
  toast(`Novo pedido #${pedido.id} pelo ${canal} (simulação)`);
}
function imprimirComanda(id){
  const p=DB.pedidos.find(x=>x.id===id);
  document.getElementById('comanda-print').innerHTML=`
   <h2>SEU BURGUER</h2><div style="text-align:center">Você merece o extraordinário<br>Rua Tuiuti, 2083 — Santa Maria/RS<br>(55) 99170-1028</div><hr>
   <div><strong>PEDIDO #${p.id}</strong> — ${p.canal}<br>${new Date(p.criado).toLocaleString('pt-BR')}<br>
   Cliente: ${esc(p.cliente)}<br>Tipo: ${p.tipo}</div><hr>
   ${p.itens.map(i=>`<div>${i.q}x ${prod(i.pid).nome} .... ${fmt(prod(i.pid).preco*i.q)}</div>`).join('')}
   ${p.obs?`<hr><div>OBS: ${esc(p.obs)}</div>`:''}<hr>
   <div><strong>TOTAL: ${fmt(p.total)}</strong><br>Pagamento: ${esc(p.pagamento)}</div><hr>
   <div style="text-align:center">Obrigado pela preferência!</div>`;
  window.print();
}

// ---------- KDS ----------
function telaKDS(){
  const fila=DB.pedidos.filter(p=>['novo','preparando'].includes(p.status))
    .sort((a,b)=>new Date(a.criado)-new Date(b.criado));
  app().innerHTML=head('Cozinha · KDS','Tela de produção — pedidos novos e em preparo, do mais antigo ao mais novo',
    `<button class="btn" onclick="render()">Atualizar</button>`)
  +(fila.length?`<div class="kds">${fila.map(p=>{
      const min=minutosDesde(p.criado),atrasado=min>DB.config.tempoPreparo;
      const prox=p.status==='novo'?'preparando':'pronto';
      return `<article class="kds-card ${atrasado?'atrasado':''}">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <h3>#${p.id}</h3><span class="timer">${min} min</span></div>
        <p style="margin:2px 0 10px">${canalBadge(p.canal)} ${statusBadge(p.status)} <span class="small">${esc(p.cliente)} · ${p.tipo}</span></p>
        ${p.itens.map(i=>`<div class="kds-item">${i.q}x ${prod(i.pid).nome}</div>`).join('')}
        ${p.obs?`<div class="kds-obs">OBS: ${esc(p.obs)}</div>`:''}
        <div style="display:flex;gap:8px;margin-top:14px">
          <button class="btn btn-gold" style="flex:1" onclick="mudarStatus(${p.id},'${prox}')">${p.status==='novo'?'Começar preparo':'Marcar pronto'}</button>
          <button class="btn" onclick="imprimirComanda(${p.id})">Comanda</button>
        </div></article>`;}).join('')}</div>`
    :'<div class="card empty">Nenhum pedido na cozinha agora. Bom trabalho, equipe!</div>');
}

// ---------- PDV / cardápio digital ----------
function gradeProdutos(carrinho,fn){
  const q=buscaGlobal.trim().toLowerCase();
  const cats=[...new Set(CARDAPIO.map(p=>p.cat))];
  return cats.map(cat=>{
    const itens=CARDAPIO.filter(p=>p.cat===cat&&(!q||p.nome.toLowerCase().includes(q)));
    if(!itens.length)return '';
    return `<h2 class="cat-title">${cat}</h2><div class="produtos">
    ${itens.map(p=>`<div class="produto"><h4>${p.nome}</h4><p>${p.desc}</p>
      <div class="row"><span class="preco">${fmt(p.preco)}</span>
      ${carrinho[p.id]?`<span class="qty"><button onclick="${fn}('${p.id}',-1)" aria-label="Diminuir">−</button>${carrinho[p.id]}<button onclick="${fn}('${p.id}',1)" aria-label="Aumentar">+</button></span>`
        :`<button class="btn btn-sm btn-gold" onclick="${fn}('${p.id}',1)">Adicionar</button>`}
      </div></div>`).join('')}</div>`;}).join('')||'<div class="card empty">Nenhum produto encontrado na busca.</div>';
}
function resumoCarrinho(carrinho){
  const itens=Object.entries(carrinho).filter(([,q])=>q>0);
  const total=itens.reduce((s,[id,q])=>s+prod(id).preco*q,0);
  return {itens:itens.map(([pid,q])=>({pid,q})),total,
    html:itens.length?itens.map(([id,q])=>`<div class="linha"><span>${q}x ${prod(id).nome}</span><span>${fmt(prod(id).preco*q)}</span></div>`).join('')
      +`<div class="linha"><strong>Total</strong><strong>${fmt(total)}</strong></div>`:'<p class="muted">Carrinho vazio. Adicione itens ao lado.</p>'};
}
function addPDV(id,d){carrinhoPDV[id]=Math.max(0,(carrinhoPDV[id]||0)+d);render();}
function telaPDV(){
  const r=resumoCarrinho(carrinhoPDV);
  app().innerHTML=head('Caixa / PDV','Venda no balcão — fechar gera pedido, comanda e baixa de insumos')
  +`<div class="layout2"><div>${gradeProdutos(carrinhoPDV,'addPDV')}</div>
  <div class="card carrinho"><h3>Venda atual</h3>${r.html}
    <label>Cliente / mesa<input id="pdv-cliente" placeholder="Ex.: Mesa 3"></label>
    <label>Pagamento<select id="pdv-pag"><option>Dinheiro</option><option>Pix</option><option>Cartão</option></select></label>
    <button class="btn btn-gold btn-block" ${r.itens.length?'':'disabled'} onclick="fecharPDV()">Fechar venda e imprimir comanda</button>
  </div></div>`;
}
function fecharPDV(){
  const r=resumoCarrinho(carrinhoPDV);
  const cliente=document.getElementById('pdv-cliente').value||'Balcão';
  const pag=document.getElementById('pdv-pag').value;
  const {pedido,faltas}=novoPedido('Balcão',cliente,r.itens,pag,'balcao');
  pedido.status='preparando';salvar();carrinhoPDV={};pedidoAberto=pedido.id;
  imprimirComanda(pedido.id);ir('pedidos');
  toast(faltas.length?'Venda fechada. Insumos abaixo do mínimo: '+faltas.join(', '):'Venda fechada e enviada para a cozinha');
}
function addDigital(id,d){carrinhoDigital[id]=Math.max(0,(carrinhoDigital[id]||0)+d);render();}
function telaCardapio(){
  const r=resumoCarrinho(carrinhoDigital);
  app().innerHTML=head('Cardápio Digital','Reabertura 05/01/2027 · delivery e retirada · 11h às 23h · Rua Tuiuti, 2083')
  +(!DB.config.lojaAberta?'<div class="card" style="border-color:#ead9a0;background:var(--gold-soft);margin-bottom:14px"><strong>Loja fechada no momento.</strong> Você pode ver o cardápio e voltar no horário de funcionamento.</div>':'')
  +`<div class="layout2"><div>${gradeProdutos(carrinhoDigital,'addDigital')}</div>
  <div class="card carrinho"><h3>Seu pedido</h3>${r.html}
    <label>Seu nome<input id="dig-nome" placeholder="Nome"></label>
    <label>Como quer receber?<select id="dig-tipo">
      ${DB.config.delivery?'<option value="delivery">Delivery</option>':''}
      ${DB.config.retirada?'<option value="retirada">Retirada no local</option>':''}</select></label>
    <label>Endereço (se delivery)<input id="dig-end" placeholder="Rua, número, bairro"></label>
    <label>Pagamento<select id="dig-pag"><option>Pix</option><option>Cartão online</option><option>Cartão na entrega</option><option>Dinheiro</option></select></label>
    <label>Cupom<input id="dig-cupom" placeholder="Ex.: VOLTEI10"></label>
    <button class="btn btn-gold btn-block" ${r.itens.length?'':'disabled'} onclick="finalizarDigital()">Finalizar pedido</button>
    <p class="small muted">Demo: pagamento online real exige gateway (ver plano). O pedido cai na fila e gera confirmação no WhatsApp.</p>
  </div></div>`;
}
function finalizarDigital(){
  const r=resumoCarrinho(carrinhoDigital);
  const nome=document.getElementById('dig-nome').value||'Cliente (cardápio digital)';
  const tipo=document.getElementById('dig-tipo').value;
  const end=document.getElementById('dig-end').value;
  const pag=document.getElementById('dig-pag').value;
  const cupom=document.getElementById('dig-cupom').value.trim().toUpperCase();
  const obs=[end&&tipo==='delivery'?'Endereço: '+end:'',cupom==='VOLTEI10'?'Cupom VOLTEI10 (-10% no 1º pedido)':''].filter(Boolean).join(' · ');
  const {pedido}=novoPedido('Cardápio Digital',nome,r.itens,pag,tipo,obs);
  if(cupom==='VOLTEI10'){pedido.total=Math.round(pedido.total*0.9*100)/100;salvar();}
  carrinhoDigital={};pedidoAberto=pedido.id;
  const texto=encodeURIComponent(`Olá, Seu Burguer! Fiz o pedido #${pedido.id} pelo cardápio digital (${fmt(pedido.total)}). Pode confirmar?`);
  app().innerHTML=`<div class="card empty" style="padding:48px">
    <h1>Pedido #${pedido.id} recebido</h1>
    <p>Total: <strong>${fmt(pedido.total)}</strong> · Pagamento: ${esc(pag)} · ${tipo}</p>
    <p style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px">
      <a class="btn btn-gold" target="_blank" rel="noopener" href="https://wa.me/5555991701028?text=${texto}">Confirmar no WhatsApp</a>
      <button class="btn" onclick="ir('pedidos')">Ver na fila de pedidos</button></p></div>`;
}

// ---------- estoque / insumos ----------
function telaEstoque(){
  const q=buscaGlobal.trim().toLowerCase();
  const produtos=CARDAPIO.filter(p=>!q||p.nome.toLowerCase().includes(q)).map(p=>{
    let pode=Infinity;
    Object.entries(p.ficha||{}).forEach(([ins,qt])=>{if(DB.insumos[ins])pode=Math.min(pode,Math.floor(DB.insumos[ins].qtd/qt));});
    return {...p,pode:pode===Infinity?0:pode};});
  app().innerHTML=head('Estoque de produtos','Quantas unidades de cada item dá para produzir com os insumos atuais (ficha técnica)')
  +`<div class="table-wrap"><table><thead><tr><th>Produto</th><th>Categoria</th><th>Preço</th><th>Dá para fazer</th><th>Status</th></tr></thead><tbody>
  ${produtos.map(p=>`<tr><td><strong>${p.nome}</strong></td><td>${p.cat}</td><td>${fmt(p.preco)}</td><td><strong>${p.pode}</strong></td>
    <td>${p.pode===0?'<span class="alerta">Esgotado</span>':p.pode<10?'<span class="warn">Acabando</span>':'<span class="ok">OK</span>'}</td></tr>`).join('')}
  </tbody></table></div>`;
}
function telaInsumos(){
  const q=buscaGlobal.trim().toLowerCase();
  const lista=Object.values(DB.insumos).filter(i=>!q||i.nome.toLowerCase().includes(q));
  app().innerHTML=head('Insumos e ficha técnica','Baixa automática a cada venda, conforme o receituário do Seu Burguer',
    `<button class="btn" onclick="exportarInsumosCSV()">Exportar CSV</button>`)
  +`<div class="table-wrap"><table><thead><tr><th>Insumo</th><th>Nível</th><th>Quantidade</th><th>Mínimo</th><th>Custo est.</th><th>Status</th><th></th></tr></thead><tbody>
  ${lista.map(i=>{const pct=Math.max(0,Math.min(100,i.qtd/(i.min*3)*100));return `<tr>
    <td><strong>${i.nome}</strong></td>
    <td><div class="progress"><div class="${i.qtd<i.min?'low':''}" style="width:${pct}%"></div></div></td>
    <td><strong>${i.qtd}</strong> ${i.un}</td><td>${i.min} ${i.un}</td><td>${fmt(i.custo)}/${i.un}</td>
    <td>${i.qtd<i.min?'<span class="alerta">Repor</span>':'<span class="ok">OK</span>'}</td>
    <td><button class="btn btn-sm" onclick="entradaInsumo('${i.id}')">+ Entrada</button></td></tr>`;}).join('')}
  </tbody></table></div>
  <h2>Ficha técnica (hambúrgueres)</h2><div class="card">
  ${CARDAPIO.slice(0,12).map(p=>`<div class="linha"><span><strong>${p.nome}</strong></span>
    <span class="small muted" style="text-align:right">${Object.entries(p.ficha).map(([ins,qt])=>`${DB.insumos[ins]?.nome||ins}: ${qt}${DB.insumos[ins]?.un||''}`).join(' · ')}</span></div>`).join('')}
  </div>`;
}
function entradaInsumo(id){
  const i=DB.insumos[id];const v=prompt(`Entrada de ${i.nome} (${i.un}). Quantidade:`);
  const n=parseFloat((v||'').replace(',','.'));
  if(!isNaN(n)&&n>0){i.qtd+=n;salvar();toast(`Entrada registrada: +${n} ${i.un} de ${i.nome}`);render();}
}
function baixarCSV(nome,linhas){
  const csv=linhas.map(l=>l.map(c=>`"${String(c).replace(/"/g,'""')}"`).join(';')).join('\n');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));
  a.download=nome;a.click();URL.revokeObjectURL(a.href);toast('CSV exportado: '+nome);
}
function exportarInsumosCSV(){
  baixarCSV('insumos-seu-burguer.csv',[['Insumo','Quantidade','Unidade','Mínimo','Custo unitário estimado'],
    ...Object.values(DB.insumos).map(i=>[i.nome,i.qtd,i.un,i.min,i.custo.toFixed(2).replace('.',',')])]);
}

// ---------- financeiro ----------
function telaFinanceiro(){
  const vs=validos();
  const total=vs.reduce((s,p)=>s+p.total,0);
  const porCanal=CANAIS.map(c=>[c,vs.filter(p=>p.canal===c).reduce((s,p)=>s+p.total,0)]);
  const pags={};vs.forEach(p=>pags[p.pagamento]=(pags[p.pagamento]||0)+p.total);
  const mais={};vs.forEach(p=>p.itens.forEach(i=>mais[i.pid]=(mais[i.pid]||0)+i.q));
  const top=Object.entries(mais).sort((a,b)=>b[1]-a[1]).slice(0,6);
  const custo=vs.reduce((s,p)=>s+p.itens.reduce((s2,i)=>s2+Object.entries(prod(i.pid).ficha||{})
    .reduce((s3,[ins,qt])=>s3+(DB.insumos[ins]?.custo||0)*qt*i.q,0),0),0);
  app().innerHTML=head('Financeiro e relatórios','Vendas, canais, pagamentos e custo estimado de insumos (demonstração)',
    `<button class="btn" onclick="exportarVendasCSV()">Exportar vendas CSV</button>
     <button class="btn" onclick="window.print()">Imprimir relatório</button>`)
  +`<div class="grid">
    ${kpiCard(fmt(total),'Vendas no período')}
    ${kpiCard(vs.length,'Pedidos')}
    ${kpiCard(vs.length?fmt(total/vs.length):'R$ 0','Ticket médio')}
    ${kpiCard(fmt(custo),`Custo est. de insumos · CMV ${total?Math.round(custo/total*100):0}%`)}
  </div>
  <div class="two-col" style="margin-top:16px">
    <div class="card"><h3>Vendas por canal</h3><div class="chart-box"><canvas id="fin-canais"></canvas></div></div>
    <div class="card"><h3>Formas de pagamento</h3><div class="chart-box"><canvas id="fin-pags"></canvas></div></div>
  </div>
  <div class="two-col" style="margin-top:16px">
    <div class="card"><h3>Detalhe por canal</h3>
      ${porCanal.map(([c,v])=>`<div class="linha"><span>${canalBadge(c)}</span><strong>${fmt(v)}</strong></div>`).join('')}</div>
    <div class="card"><h3>Mais vendidos</h3>
      ${top.map(([id,qt])=>`<div class="linha"><span>${prod(id).nome}</span><strong>${qt} un</strong></div>`).join('')||'<p class="muted">Sem vendas.</p>'}</div>
  </div>
  <p class="small muted" style="margin-top:14px">Relatórios reais por período, taxas dos apps (iFood/99Food/Keeta), fluxo de caixa e conciliação entram com o backend (ver plano de integrações).</p>`;
  if(typeof Chart!=='undefined'){
    const cores={'Balcão':'#68736c','Cardápio Digital':'#c9a227','WhatsApp':'#128c4a','iFood':'#c81e1e','99Food':'#e0a800','Keeta':'#0d7a43'};
    charts.push(new Chart(document.getElementById('fin-canais'),{type:'bar',
      data:{labels:porCanal.map(([c])=>c),datasets:[{data:porCanal.map(([,v])=>v),
        backgroundColor:porCanal.map(([c])=>cores[c]),borderRadius:8}]},
      options:{indexAxis:'y',responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},
        tooltip:{callbacks:{label:x=>fmt(x.parsed.x)}}},
        scales:{x:{ticks:{callback:v=>'R$ '+v},grid:{color:'#eef0ea'}},y:{grid:{display:false}}}}}));
    charts.push(new Chart(document.getElementById('fin-pags'),{type:'doughnut',
      data:{labels:Object.keys(pags),datasets:[{data:Object.values(pags),
        backgroundColor:['#0b3d2e','#c9a227','#1d5fa8','#128c4a','#b3261e','#5b3ea8','#68736c'],borderWidth:2,borderColor:'#fff'}]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom'},
        tooltip:{callbacks:{label:x=>x.label+': '+fmt(x.parsed)}}}}}));
  }
}
function exportarVendasCSV(){
  baixarCSV('vendas-seu-burguer.csv',[['Pedido','Data','Canal','Cliente','Tipo','Pagamento','Status','Total'],
    ...DB.pedidos.map(p=>[p.id,new Date(p.criado).toLocaleString('pt-BR'),p.canal,p.cliente,p.tipo,p.pagamento,p.status,p.total.toFixed(2).replace('.',',')])]);
}

// ---------- configurações ----------
function telaConfig(){
  const c=DB.config;
  const sw=(key,label,desc)=>`<div class="switch-row"><div><strong>${label}</strong><div class="small muted">${desc}</div></div>
    <label class="switch"><input type="checkbox" ${c[key]?'checked':''} onchange="DB.config.${key}=this.checked;salvar();toast('Configuração salva');render()"><span></span></label></div>`;
  app().innerHTML=head('Configurações da loja','Horários, canais e operação — alterações valem na hora nesta demonstração')
  +`<div class="two-col">
    <div class="card"><h3>Operação</h3>
      ${sw('lojaAberta','Loja aberta','Aceitando pedidos no cardápio digital')}
      ${sw('delivery','Delivery','Entrega no endereço do cliente')}
      ${sw('retirada','Retirada no local','Cliente busca na Rua Tuiuti, 2083')}
      ${sw('balcao','Venda no balcão','Caixa/PDV ativo')}
      <label>Tempo médio de preparo (min)<input type="number" min="5" max="90" value="${c.tempoPreparo}"
        onchange="DB.config.tempoPreparo=+this.value||25;salvar();toast('Tempo de preparo atualizado')"></label>
      <label>Taxa de entrega (R$)<input type="number" min="0" step="0.5" value="${c.taxaEntrega}"
        onchange="DB.config.taxaEntrega=+this.value||0;salvar();toast('Taxa de entrega atualizada')"></label>
    </div>
    <div class="card"><h3>Canais de venda</h3>
      ${CANAIS.map(canal=>`<div class="switch-row"><div>${canalBadge(canal)}
        <div class="small muted">${['iFood','99Food','Keeta'].includes(canal)?'Integração real pendente — simulado na demo':canal==='WhatsApp'?'Bot oficial exige WhatsApp Business API':'Canal próprio'}</div></div>
        <label class="switch"><input type="checkbox" ${c.canais[canal]?'checked':''}
          onchange="DB.config.canais['${canal}']=this.checked;salvar();toast('Canal ${canal} '+(this.checked?'ativado':'desativado'))"><span></span></label></div>`).join('')}
    </div>
  </div>
  <div class="card" style="margin-top:16px"><h3>Dados da loja</h3>
    <div class="linha"><span>Nome</span><strong>Seu Burguer</strong></div>
    <div class="linha"><span>Endereço</span><strong>Rua Tuiuti, 2083 — Centro, Santa Maria/RS · 97050-421</strong></div>
    <div class="linha"><span>Horário</span><strong>Todos os dias, das 11h às 23h</strong></div>
    <div class="linha"><span>WhatsApp</span><strong>(55) 99170-1028</strong></div>
    <div class="linha"><span>Instagram / TikTok</span><strong>@seu.burguer.sb</strong></div>
  </div>`;
}

// ---------- bot WhatsApp (simulador) ----------
function telaBot(){
  if(!chat.length)chat=[{de:'bot',texto:'Olá! Aqui é o Seu Burguer. Você merece o extraordinário!\n\nDigite uma opção:\n1 · Ver cardápio e pedir\n2 · Horário e endereço\n3 · Promoções da reabertura\n4 · Status do meu pedido'}];
  app().innerHTML=head('Bot de atendimento WhatsApp','Simulador — o bot real usa a WhatsApp Business API oficial (ver plano)')
  +`<div class="chat">
    <div class="chat-head"><span class="avatar">S</span><div><strong>Seu Burguer</strong><div class="small" style="opacity:.85">online · responde na hora</div></div></div>
    <div class="msgs" id="msgs">${chat.map(m=>`<div class="msg ${m.de}">${esc(m.texto)}</div>`).join('')}</div>
    <div class="quick">
      <button onclick="enviarChat('1')">1 · Cardápio</button><button onclick="enviarChat('2')">2 · Horário/endereço</button>
      <button onclick="enviarChat('3')">3 · Promoções</button><button onclick="enviarChat('4')">4 · Status</button>
      <button onclick="enviarChat('quero um Seu Monstro')">Quero um Monstro</button>
    </div>
    <div class="chat-input"><input id="chat-in" placeholder="Digite como cliente…" onkeydown="if(event.key==='Enter')enviarChat()">
    <button class="btn btn-gold" onclick="enviarChat()">Enviar</button></div>
  </div>`;
  const msgs=document.getElementById('msgs');msgs.scrollTop=msgs.scrollHeight;
}
function enviarChat(texto){
  const inp=document.getElementById('chat-in');
  const t=(texto||inp.value||'').trim();if(!t)return;
  chat.push({de:'cliente',texto:t});
  const low=t.toLowerCase();let r;const ultimo=DB.pedidos[0];
  if(t==='1'||low.includes('cardápio')||low.includes('cardapio')||low.includes('pedir')||low.includes('monstro'))
    r='Nosso cardápio digital está aqui — monte seu pedido, pague online e a gente já recebe a comanda na cozinha:\n(link do cardápio digital)\n\nDestaques: Seu Monstro R$ 45 · Seu Brabo R$ 36 · Seu Queridinho R$ 30.\nNesta demonstração, toque em "Cardápio Digital" no menu ao lado.';
  else if(t==='2'||low.includes('horário')||low.includes('horario')||low.includes('endereço')||low.includes('endereco'))
    r='Rua Tuiuti, 2083 - Centro, Santa Maria/RS\nTodos os dias, das 11h às 23h\nReabertura 05/01/2027, nas primeiras semanas somente delivery (salão em breve).';
  else if(t==='3'||low.includes('promo')||low.includes('cupom'))
    r='Promoções da reabertura:\n• Cupom VOLTEI10: 10% off no 1º pedido delivery de quem segue o @seu.burguer.sb (05/01 a 11/01/2027, app e WhatsApp)\n• Os 30 primeiros pedidos de 05/01 ganham batata frita 150g\nÉ só pedir pelo cardápio digital e aplicar o cupom.';
  else if(t==='4'||low.includes('status'))
    r=ultimo?`Seu pedido mais recente é o #${ultimo.id} (${ultimo.canal}) e está: ${ultimo.status}.\nTotal ${fmt(ultimo.total)}. Qualquer dúvida, chama aqui!`:'Ainda não encontrei pedido seu. Quer ver o cardápio? Digite 1.';
  else if(low.includes('oi')||low.includes('olá')||low.includes('ola'))
    r='Olá! Bem-vindo ao Seu Burguer!\n1 · Cardápio e pedir\n2 · Horário e endereço\n3 · Promoções\n4 · Status do pedido';
  else r='Entendi! Posso ajudar com:\n1 · Cardápio e pedir\n2 · Horário e endereço\n3 · Promoções da reabertura\n4 · Status do meu pedido\n\nSe preferir falar com uma pessoa, diga "atendente".';
  chat.push({de:'bot',texto:r});render();
}

// ---------- início ----------
(function(){
  try{const u=JSON.parse(sessionStorage.getItem('sb-user'));
    if(u){entrar(u.nome,u.perfil);return;}}catch(e){}
  document.getElementById('login').hidden=false;
})();
