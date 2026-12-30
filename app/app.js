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

function seed(){
  const insumos = {}; INSUMOS_SEED.forEach(([id,nome,un,qtd,min,custo])=>insumos[id]={id,nome,un,qtd,min,custo});
  const mk=(canal,cliente,itens,pagamento,status,tipo='delivery',minAtras=0,obs='')=>({
    id:++seq, canal, cliente, itens:itens.map(([pid,q])=>({pid,q})), pagamento, status, tipo, obs,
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
  return {insumos, pedidos, seq};
}
let DB;
try{ DB = JSON.parse(localStorage.getItem('seuburguer-mvp')) || null; }catch(e){ DB=null; }
if(!DB){ DB = seed(); salvar(); } else { seq = DB.seq||1000; }
function salvar(){ DB.seq=seq; localStorage.setItem('seuburguer-mvp', JSON.stringify(DB)); }
function resetDemo(){ if(confirm('Apagar os dados desta demonstração e voltar aos exemplos?')){ localStorage.removeItem('seuburguer-mvp'); DB=seed(); salvar(); render(); } }

const prod = id => CARDAPIO.find(p=>p.id===id);
function baixarInsumos(itens){
  const faltas=[];
  itens.forEach(({pid,q})=>{ const f=prod(pid).ficha||{};
    Object.entries(f).forEach(([ins,qtd])=>{ if(DB.insumos[ins]){ DB.insumos[ins].qtd-=qtd*q;
      if(DB.insumos[ins].qtd<DB.insumos[ins].min) faltas.push(DB.insumos[ins].nome); }});
  });
  return [...new Set(faltas)];
}
function novoPedido(canal,cliente,itens,pagamento,tipo,obs=''){
  const p={id:++seq,canal,cliente,itens,pagamento,status:'novo',tipo,obs,criado:agora(),
    total:itens.reduce((s,i)=>s+prod(i.pid).preco*i.q,0)};
  DB.pedidos.unshift(p);
  const faltas=baixarInsumos(itens); salvar();
  return {pedido:p,faltas};
}

// ---------- navegação ----------
let tela='dashboard', filtroCanal='Todos', filtroStatus='Todos', pedidoAberto=null;
let carrinhoPDV={}, carrinhoDigital={}, chat=[];
document.querySelectorAll('#menu button').forEach(b=>b.onclick=()=>{tela=b.dataset.tela;
  document.querySelectorAll('#menu button').forEach(x=>x.classList.toggle('ativo',x===b)); render();});
function ir(t){ document.querySelector(`#menu button[data-tela="${t}"]`).click(); }

function render(){
  const novos=DB.pedidos.filter(p=>p.status==='novo').length;
  document.getElementById('badge-novos').textContent=novos||'';
  ({dashboard:telaDashboard,pedidos:telaPedidos,pdv:telaPDV,cardapio:telaCardapio,
    estoque:telaEstoque,insumos:telaInsumos,financeiro:telaFinanceiro,bot:telaBot}[tela])();
}
const app=()=>document.getElementById('app');
const hoje=p=>new Date(p.criado).toDateString()===new Date().toDateString();
const validos=()=>DB.pedidos.filter(p=>p.status!=='cancelado');

// ---------- dashboard ----------
function telaDashboard(){
  const hj=validos().filter(hoje), fat=hj.reduce((s,p)=>s+p.total,0);
  const alertas=Object.values(DB.insumos).filter(i=>i.qtd<i.min);
  app().innerHTML=`<h1>Dashboard — hoje</h1>
  <div class="grid">
    <div class="card"><div class="kpi">${fmt(fat)}</div><div class="kpi-label">Faturamento de hoje (demo)</div></div>
    <div class="card"><div class="kpi">${hj.length}</div><div class="kpi-label">Pedidos hoje</div></div>
    <div class="card"><div class="kpi">${hj.length?fmt(fat/hj.length):'R$ 0'}</div><div class="kpi-label">Ticket médio</div></div>
    <div class="card"><div class="kpi">${DB.pedidos.filter(p=>['novo','preparando'].includes(p.status)).length}</div><div class="kpi-label">Pedidos em aberto</div></div>
    <div class="card"><div class="kpi" style="color:${alertas.length?'var(--vermelho)':'var(--ok)'}">${alertas.length}</div><div class="kpi-label">Insumos abaixo do mínimo</div></div>
  </div>
  <h2>Pedidos recentes (todos os canais)</h2>${tabelaPedidos(DB.pedidos.slice(0,6))}
  ${alertas.length?`<h2>⚠️ Alertas de estoque</h2><div class="card">${alertas.map(i=>`<div class="linha"><span>${i.nome}</span><span class="alerta">${i.qtd} ${i.un} (mín. ${i.min})</span></div>`).join('')}</div>`:''}`;
}
function tabelaPedidos(lista){
  if(!lista.length) return '<div class="card">Nenhum pedido aqui ainda.</div>';
  return `<table><tr><th>#</th><th>Hora</th><th>Origem</th><th>Cliente</th><th>Itens</th><th>Total</th><th>Status</th><th></th></tr>
  ${lista.map(p=>`<tr><td>${p.id}</td><td>${new Date(p.criado).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}</td>
    <td class="origem">${p.canal}</td><td>${p.cliente}</td>
    <td>${p.itens.map(i=>`${i.q}x ${prod(i.pid).nome}`).join(', ')}</td><td>${fmt(p.total)}</td>
    <td><span class="tag ${p.status}">${p.status}</span></td>
    <td><button class="btn pequeno" onclick="abrirPedido(${p.id})">Abrir</button></td></tr>`).join('')}</table>`;
}

// ---------- pedidos ----------
function telaPedidos(){
  let lista=DB.pedidos.filter(p=>(filtroCanal==='Todos'||p.canal===filtroCanal)&&(filtroStatus==='Todos'||p.status===filtroStatus));
  app().innerHTML=`<h1>Pedidos — fila unificada</h1>
  <p>Balcao, Cardápio Digital, WhatsApp, iFood, 99Food e Keeta na mesma tela.
  <em>Nesta demo os pedidos dos apps são simulados; a integração real depende das APIs oficiais (ver plano).</em></p>
  <div class="filtros">
    <select onchange="filtroCanal=this.value;render()">${['Todos',...CANAIS].map(c=>`<option ${c===filtroCanal?'selected':''}>${c}</option>`).join('')}</select>
    <select onchange="filtroStatus=this.value;render()">${['Todos',...STATUS].map(s=>`<option ${s===filtroStatus?'selected':''}>${s}</option>`).join('')}</select>
    <button class="btn dourado" onclick="simularPedido()">▶ Simular pedido chegando (app)</button>
  </div>
  ${tabelaPedidos(lista)}
  <div id="detalhe">${pedidoAberto?detalhePedido(pedidoAberto):''}</div>`;
}
function abrirPedido(id){ pedidoAberto=id; if(tela!=='pedidos'){tela='pedidos';
  document.querySelectorAll('#menu button').forEach(x=>x.classList.toggle('ativo',x.dataset.tela==='pedidos'));} render();
  document.getElementById('detalhe')?.scrollIntoView({behavior:'smooth'}); }
function detalhePedido(id){
  const p=DB.pedidos.find(x=>x.id===id); if(!p) return '';
  const prox={novo:'preparando',preparando:'pronto',pronto:p.tipo==='delivery'?'saiu':'entregue',saiu:'entregue'}[p.status];
  return `<div class="card" style="margin-top:16px"><h2>Pedido #${p.id} — ${p.canal}</h2>
  <p><strong>Cliente:</strong> ${p.cliente} · <strong>Tipo:</strong> ${p.tipo} · <strong>Pagamento:</strong> ${p.pagamento}
  · <strong>Status:</strong> <span class="tag ${p.status}">${p.status}</span></p>
  ${p.obs?`<p><strong>Obs:</strong> ${p.obs}</p>`:''}
  ${p.itens.map(i=>`<div class="linha"><span>${i.q}x ${prod(i.pid).nome}</span><span>${fmt(prod(i.pid).preco*i.q)}</span></div>`).join('')}
  <div class="linha"><strong>Total</strong><strong>${fmt(p.total)}</strong></div>
  <p>
    ${prox?`<button class="btn dourado" onclick="mudarStatus(${p.id},'${prox}')">Avançar para: ${prox}</button>`:''}
    <button class="btn" onclick="imprimirComanda(${p.id})">🖨️ Imprimir comanda</button>
    ${p.status!=='cancelado'&&p.status!=='entregue'?`<button class="btn" style="background:var(--vermelho)" onclick="mudarStatus(${p.id},'cancelado')">Cancelar</button>`:''}
  </p></div>`;
}
function mudarStatus(id,st){ const p=DB.pedidos.find(x=>x.id===id); p.status=st; salvar(); render(); }
function simularPedido(){
  const canais=['iFood','99Food','Keeta','WhatsApp'];
  const canal=canais[Math.floor(Math.random()*canais.length)];
  const itens=[{pid:CARDAPIO[Math.floor(Math.random()*12)].id,q:1},{pid:'refri-lata',q:1}];
  const {pedido}=novoPedido(canal,'Cliente simulado',itens,'Pago online ('+canal+')','delivery');
  pedidoAberto=pedido.id; render();
  alert(`Novo pedido #${pedido.id} chegou pelo ${canal}! (simulação)`);
}
function imprimirComanda(id){
  const p=DB.pedidos.find(x=>x.id===id);
  document.getElementById('comanda-print').innerHTML=`
   <h2>🎩 SEU BURGUER</h2><div style="text-align:center">Você merece o extraordinário<br>Rua Tuiuti, 2083 — Santa Maria/RS<br>(55) 99170-1028</div><hr>
   <div><strong>PEDIDO #${p.id}</strong> — ${p.canal}<br>${new Date(p.criado).toLocaleString('pt-BR')}<br>
   Cliente: ${p.cliente}<br>Tipo: ${p.tipo}</div><hr>
   ${p.itens.map(i=>`<div>${i.q}x ${prod(i.pid).nome} .... ${fmt(prod(i.pid).preco*i.q)}</div>`).join('')}
   ${p.obs?`<hr><div>OBS: ${p.obs}</div>`:''}<hr>
   <div><strong>TOTAL: ${fmt(p.total)}</strong><br>Pagamento: ${p.pagamento}</div><hr>
   <div style="text-align:center">Obrigado pela preferência!</div>`;
  window.print();
}

// ---------- PDV / cardápio digital (compartilham grade) ----------
function gradeProdutos(carrinho,fn){
  const cats=[...new Set(CARDAPIO.map(p=>p.cat))];
  return cats.map(cat=>`<h2>${cat}</h2><div class="produtos">
    ${CARDAPIO.filter(p=>p.cat===cat).map(p=>`<div class="produto"><h4>${p.nome}</h4><p>${p.desc}</p>
      <span class="preco">${fmt(p.preco)}</span>
      <button class="btn pequeno dourado" style="float:right" onclick="${fn}('${p.id}',1)">+ Add</button>
      ${carrinho[p.id]?`<div style="clear:both;padding-top:8px">No carrinho: <strong>${carrinho[p.id]}</strong>
        <button class="btn pequeno" onclick="${fn}('${p.id}',-1)">−</button></div>`:''}
    </div>`).join('')}</div>`).join('');
}
function resumoCarrinho(carrinho){
  const itens=Object.entries(carrinho).filter(([,q])=>q>0);
  const total=itens.reduce((s,[id,q])=>s+prod(id).preco*q,0);
  return {itens:itens.map(([pid,q])=>({pid,q})), total,
    html: itens.length? itens.map(([id,q])=>`<div class="linha"><span>${q}x ${prod(id).nome}</span><span>${fmt(prod(id).preco*q)}</span></div>`).join('')
      +`<div class="linha"><strong>Total</strong><strong>${fmt(total)}</strong></div>` : '<p>Carrinho vazio.</p>'};
}
function addPDV(id,d){ carrinhoPDV[id]=Math.max(0,(carrinhoPDV[id]||0)+d); render(); }
function telaPDV(){
  const r=resumoCarrinho(carrinhoPDV);
  app().innerHTML=`<h1>Caixa / PDV — venda no balcão</h1><div class="layout2"><div>${gradeProdutos(carrinhoPDV,'addPDV')}</div>
  <div class="card carrinho"><h2>Venda atual</h2>${r.html}
    <label>Cliente/mesa<input id="pdv-cliente" placeholder="Ex.: Mesa 3"></label>
    <label>Pagamento<select id="pdv-pag"><option>Dinheiro</option><option>Pix</option><option>Cartão</option></select></label>
    <button class="btn dourado" style="width:100%" ${r.itens.length?'':'disabled'} onclick="fecharPDV()">Fechar venda + imprimir comanda</button>
  </div></div>`;
}
function fecharPDV(){
  const r=resumoCarrinho(carrinhoPDV);
  const cliente=document.getElementById('pdv-cliente').value||'Balcão';
  const pag=document.getElementById('pdv-pag').value;
  const {pedido,faltas}=novoPedido('Balcão',cliente,r.itens,pag,'balcao');
  pedido.status='preparando'; salvar(); carrinhoPDV={}; pedidoAberto=pedido.id;
  imprimirComanda(pedido.id); ir('pedidos');
  if(faltas.length) alert('⚠️ Insumos abaixo do mínimo: '+faltas.join(', '));
}
function addDigital(id,d){ carrinhoDigital[id]=Math.max(0,(carrinhoDigital[id]||0)+d); render(); }
function telaCardapio(){
  const r=resumoCarrinho(carrinhoDigital);
  app().innerHTML=`<h1>🍔 Cardápio Digital — Seu Burguer</h1>
  <p>Reabertura 05/01/2027 · delivery e retirada · 11h às 23h · Rua Tuiuti, 2083</p>
  <div class="layout2"><div>${gradeProdutos(carrinhoDigital,'addDigital')}</div>
  <div class="card carrinho"><h2>Seu pedido</h2>${r.html}
    <label>Seu nome<input id="dig-nome" placeholder="Nome"></label>
    <label>Como quer receber?<select id="dig-tipo"><option value="delivery">Delivery</option><option value="retirada">Retirada no local</option></select></label>
    <label>Endereço (se delivery)<input id="dig-end" placeholder="Rua, número, bairro"></label>
    <label>Pagamento<select id="dig-pag"><option>Pix</option><option>Cartão online</option><option>Cartão na entrega</option><option>Dinheiro</option></select></label>
    <label>Cupom<input id="dig-cupom" placeholder="Ex.: VOLTEI10"></label>
    <button class="btn dourado" style="width:100%" ${r.itens.length?'':'disabled'} onclick="finalizarDigital()">Finalizar pedido</button>
    <p style="font-size:12px;color:var(--muted)">Demo: pagamento online real exige gateway (ver plano). O pedido cai na fila de Pedidos e gera confirmação no WhatsApp.</p>
  </div></div>`;
}
function finalizarDigital(){
  const r=resumoCarrinho(carrinhoDigital);
  const nome=document.getElementById('dig-nome').value||'Cliente (cardápio digital)';
  const tipo=document.getElementById('dig-tipo').value;
  const end=document.getElementById('dig-end').value;
  const pag=document.getElementById('dig-pag').value;
  const cupom=document.getElementById('dig-cupom').value.trim().toUpperCase();
  const obs=[end&&tipo==='delivery'?'Endereço: '+end:'', cupom==='VOLTEI10'?'Cupom VOLTEI10 (-10% no 1º pedido)':''].filter(Boolean).join(' · ');
  const {pedido}=novoPedido('Cardápio Digital',nome,r.itens,pag,tipo,obs);
  if(cupom==='VOLTEI10'){ pedido.total=Math.round(pedido.total*0.9*100)/100; salvar(); }
  carrinhoDigital={}; pedidoAberto=pedido.id;
  const texto=encodeURIComponent(`Olá, Seu Burguer! Fiz o pedido #${pedido.id} pelo cardápio digital (${fmt(pedido.total)}). Pode confirmar?`);
  app().innerHTML=`<div class="card" style="text-align:center;padding:36px"><h1>✅ Pedido #${pedido.id} recebido!</h1>
    <p>Total: <strong>${fmt(pedido.total)}</strong> · Pagamento: ${pag} · ${tipo}</p>
    <p><a class="btn dourado" style="text-decoration:none" target="_blank" href="https://wa.me/5555991701028?text=${texto}">Confirmar no WhatsApp</a></p>
    <p><button class="btn" onclick="ir('pedidos')">Ver na fila de pedidos (gestão)</button></p></div>`;
}

// ---------- estoque / insumos ----------
function telaEstoque(){
  const produtos=CARDAPIO.map(p=>{
    let pode=Infinity;
    Object.entries(p.ficha||{}).forEach(([ins,q])=>{ if(DB.insumos[ins]) pode=Math.min(pode,Math.floor(DB.insumos[ins].qtd/q)); });
    return {...p,pode:pode===Infinity?0:pode};
  });
  app().innerHTML=`<h1>Estoque de produtos</h1><p>Quantas unidades de cada item dá pra produzir com os insumos atuais (ficha técnica).</p>
  <table><tr><th>Produto</th><th>Categoria</th><th>Preço</th><th>Dá pra fazer</th><th>Status</th></tr>
  ${produtos.map(p=>`<tr><td>${p.nome}</td><td>${p.cat}</td><td>${fmt(p.preco)}</td><td><strong>${p.pode}</strong></td>
    <td>${p.pode===0?'<span class="alerta">Esgotado</span>':p.pode<10?'<span class="alerta">Acabando</span>':'<span class="ok">OK</span>'}</td></tr>`).join('')}</table>`;
}
function telaInsumos(){
  const lista=Object.values(DB.insumos);
  app().innerHTML=`<h1>Insumos e ficha técnica</h1>
  <p>Baixa automática a cada venda, conforme o receituário (ex.: Monstro = 300g carne, 4 fatias cheddar, 3 bacon; padrão 1 fatia de queijo e 2 de bacon).</p>
  <table><tr><th>Insumo</th><th>Quantidade</th><th>Mínimo</th><th>Custo est.</th><th>Status</th><th>Entrada</th></tr>
  ${lista.map(i=>`<tr><td>${i.nome}</td><td><strong>${i.qtd}</strong> ${i.un}</td><td>${i.min} ${i.un}</td>
    <td>${fmt(i.custo)}/${i.un}</td><td>${i.qtd<i.min?'<span class="alerta">⚠️ Repor</span>':'<span class="ok">OK</span>'}</td>
    <td><button class="btn pequeno" onclick="entradaInsumo('${i.id}')">+ Entrada</button></td></tr>`).join('')}</table>
  <h2>Ficha técnica (resumo)</h2><div class="card">
  ${CARDAPIO.slice(0,12).map(p=>`<div class="linha"><span><strong>${p.nome}</strong></span>
    <span>${Object.entries(p.ficha).map(([ins,q])=>`${DB.insumos[ins]?.nome||ins}: ${q}${DB.insumos[ins]?.un||''}`).join(' · ')}</span></div>`).join('')}
  </div>`;
}
function entradaInsumo(id){
  const i=DB.insumos[id]; const v=prompt(`Entrada de ${i.nome} (${i.un}). Quantidade:`);
  const n=parseFloat((v||'').replace(',','.')); if(!isNaN(n)&&n>0){ i.qtd+=n; salvar(); render(); }
}

// ---------- financeiro ----------
function telaFinanceiro(){
  const vs=validos();
  const total=vs.reduce((s,p)=>s+p.total,0);
  const porCanal=CANAIS.map(c=>[c,vs.filter(p=>p.canal===c).reduce((s,p)=>s+p.total,0)]);
  const pags={}; vs.forEach(p=>pags[p.pagamento]=(pags[p.pagamento]||0)+p.total);
  const max=Math.max(...porCanal.map(([,v])=>v),1);
  const maisVendidos={}; vs.forEach(p=>p.itens.forEach(i=>maisVendidos[i.pid]=(maisVendidos[i.pid]||0)+i.q));
  const top=Object.entries(maisVendidos).sort((a,b)=>b[1]-a[1]).slice(0,6);
  const custoInsumos=vs.reduce((s,p)=>s+p.itens.reduce((s2,i)=>s2+Object.entries(prod(i.pid).ficha||{})
    .reduce((s3,[ins,q])=>s3+(DB.insumos[ins]?.custo||0)*q*i.q,0),0),0);
  app().innerHTML=`<h1>Financeiro e relatórios</h1>
  <div class="grid">
    <div class="card"><div class="kpi">${fmt(total)}</div><div class="kpi-label">Vendas no período (demo)</div></div>
    <div class="card"><div class="kpi">${vs.length}</div><div class="kpi-label">Pedidos</div></div>
    <div class="card"><div class="kpi">${vs.length?fmt(total/vs.length):'R$ 0'}</div><div class="kpi-label">Ticket médio</div></div>
    <div class="card"><div class="kpi">${fmt(custoInsumos)}</div><div class="kpi-label">Custo estimado de insumos (CMV ${total?Math.round(custoInsumos/total*100):0}%)</div></div>
  </div>
  <h2>Vendas por canal</h2><div class="card">
    ${porCanal.map(([c,v])=>`<div class="barra-row"><span>${c}</span><div class="barra" style="width:${v/max*100}%"></div><span>${fmt(v)}</span></div>`).join('')}
  </div>
  <h2>Formas de pagamento</h2><div class="card">
    ${Object.entries(pags).map(([k,v])=>`<div class="linha"><span>${k}</span><span>${fmt(v)}</span></div>`).join('')||'Sem vendas.'}
  </div>
  <h2>Mais vendidos</h2><div class="card">
    ${top.map(([id,q])=>`<div class="linha"><span>${prod(id).nome}</span><span>${q} un</span></div>`).join('')||'Sem vendas.'}
  </div>
  <p style="color:var(--muted);font-size:13px">Relatórios reais por período, taxas dos apps (iFood/99Food/Keeta), fluxo de caixa e exportação entram com o backend (ver plano).</p>`;
}

// ---------- bot WhatsApp (simulador) ----------
function telaBot(){
  if(!chat.length) chat=[{de:'bot',texto:'Olá! 🎩 Aqui é o Seu Burguer. Você merece o extraordinário!\n\nDigite uma opção:\n1️⃣ Ver cardápio e pedir\n2️⃣ Horário e endereço\n3️⃣ Promoções da reabertura\n4️⃣ Status do meu pedido'}];
  app().innerHTML=`<h1>Bot de atendimento WhatsApp (simulador)</h1>
  <p>Assim o cliente conversa: o bot responde e manda pro cardápio digital pra comprar e pagar.
  <em>Demo local — o bot real usa a WhatsApp Business API oficial (ver plano).</em></p>
  <div class="chat"><div id="msgs" style="flex:1;overflow:auto;display:flex;flex-direction:column">
    ${chat.map(m=>`<div class="msg ${m.de}">${m.texto}</div>`).join('')}</div>
    <div class="quick">
      <button onclick="enviarChat('1')">1 Cardápio</button><button onclick="enviarChat('2')">2 Horário/endereço</button>
      <button onclick="enviarChat('3')">3 Promoções</button><button onclick="enviarChat('4')">4 Status</button>
      <button onclick="enviarChat('quero um Seu Monstro')">Quero um Monstro</button>
    </div>
    <div class="chat-input"><input id="chat-in" placeholder="Digite como cliente..." onkeydown="if(event.key==='Enter')enviarChat()">
    <button class="btn dourado" onclick="enviarChat()">Enviar</button></div>
  </div>`;
  const msgs=document.getElementById('msgs'); msgs.scrollTop=msgs.scrollHeight;
}
function enviarChat(texto){
  const inp=document.getElementById('chat-in');
  const t=(texto||inp.value||'').trim(); if(!t) return;
  chat.push({de:'cliente',texto:t});
  const low=t.toLowerCase(); let r;
  const ultimo=DB.pedidos[0];
  if(t==='1'||low.includes('cardápio')||low.includes('cardapio')||low.includes('pedir')||low.includes('monstro'))
    r='🍔 Nosso cardápio digital tá aqui — monte seu pedido, pague online e a gente já recebe a comanda na cozinha:\n👉 (link do cardápio digital)\n\nDestaques: Seu Monstro R$ 45 · Seu Brabo R$ 36 · Seu Queridinho R$ 30.\nQuer que eu abra o cardápio pra ti aqui na demo? Toque na aba "Cardápio Digital" acima. 😉';
  else if(t==='2'||low.includes('horário')||low.includes('horario')||low.includes('endereço')||low.includes('endereco'))
    r='📍 Rua Tuiuti, 2083 - Centro, Santa Maria/RS\n🕚 Todos os dias, das 11h às 23h\n🛵 Reabertura 05/01/2027, nas primeiras semanas somente delivery (salão em breve).';
  else if(t==='3'||low.includes('promo')||low.includes('cupom'))
    r='🎁 Promoções da reabertura:\n• Cupom VOLTEI10: 10% off no 1º pedido delivery de quem segue o @seu.burguer.sb (05/01 a 11/01/2027, app e WhatsApp)\n• Os 30 primeiros pedidos de 05/01 ganham batata frita 150g\nÉ só pedir pelo cardápio digital e aplicar o cupom. 🍟';
  else if(t==='4'||low.includes('status'))
    r=ultimo?`🧾 Seu pedido mais recente é o #${ultimo.id} (${ultimo.canal}) e está: *${ultimo.status}*.\nTotal ${fmt(ultimo.total)}. Qualquer dúvida, chama aqui!`:'Ainda não encontrei pedido seu. Quer ver o cardápio? Digite 1.';
  else if(low.includes('oi')||low.includes('olá')||low.includes('ola'))
    r='Olá! 🎩 Bem-vindo ao Seu Burguer!\n1️⃣ Cardápio e pedir\n2️⃣ Horário e endereço\n3️⃣ Promoções\n4️⃣ Status do pedido';
  else r='Entendi! Posso te ajudar com:\n1️⃣ Cardápio e pedir\n2️⃣ Horário e endereço\n3️⃣ Promoções da reabertura\n4️⃣ Status do meu pedido\n\nSe preferir falar com uma pessoa, é só dizer "atendente".';
  chat.push({de:'bot',texto:r}); render();
}

render();
