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
 {id:'crocante',nome:'Seu Crocante',preco:35,cat:'Hambúrgueres',desc:'150g, cheddar, bacon, onion ring, barbecue',ficha:{pao:1,carne:150,cheddar:1,bacon:2,onionRing:3,maioneseVerde:20,barbecue:15}},
 {id:'brabo',nome:'Seu Brabo',preco:36,cat:'Hambúrgueres',desc:'Duplo smash 100g, bacon, cheddar, cebola caramelizada',ficha:{pao:1,carne:200,bacon:2,cheddar:1,cebolaCaramelizada:20,alface:30,tomate:30,maioneseAlho:20}},
 {id:'vegano',nome:'Seu Vegano',preco:38,cat:'Hambúrgueres',desc:'Carne de soja 130g, tofu, bacon vegano, barbecue',ficha:{pao:1,soja:130,tofu:1,baconVegano:2,maioneseSoja:20,barbecue:15,alface:30,tomate:30}},
 {id:'apimentado',nome:'Seu Apimentado',preco:40,cat:'Hambúrgueres',desc:'150g, geleia de pimenta, cheddar, pepperoni, pimenta biquinho',ficha:{pao:1,carne:150,cheddar:1,pepperoni:4,cebolaRoxa:15,maioneseVerde:20,geleiaPimenta:15,pimentaBiquinho:10,barbecue:10}},
 {id:'gourmet',nome:'Seu Gourmet',preco:45,cat:'Hambúrgueres',desc:'150g, cheddar, rúcula, tomate seco, pepperoni, Doritos',ficha:{pao:1,carne:150,cheddar:1,pepperoni:4,doritos:20,rucula:20,tomateSeco:15,maioneseAlho:20}},
 {id:'monstro',nome:'Seu Monstro',preco:45,cat:'Hambúrgueres',desc:'Dois hambúrgueres 150g, muito cheddar e bacon',ficha:{pao:1,carne:300,cheddar:4,bacon:3,maioneseVerde:20,alface:30,tomate:30}},
 {id:'sonho',nome:'Seu Sonho',preco:55,cat:'Hambúrgueres',desc:'Carne de panela desfiada 100g, queijo prato, mostarda e mel, cebola crisps',ficha:{pao:1,carnePanela:100,queijoPrato:1,rucula:20,cebolaCrisps:15,maioneseAlho:20,mostardaMel:15}},
 {id:'combo-barato',nome:'Combo Baratíssimo',preco:30,cat:'Combos',desc:'Seu Clássico + batata 150g + refri 200ml',ficha:{pao:1,carne:100,mussarela:1,maionese:20,batata:150,refri200:1}},
 {id:'combo-casal',nome:'Combo Seu Casal',preco:50,cat:'Combos',desc:'2 Seu Clássico + batata 300g + 2 refri 200ml',ficha:{pao:2,carne:200,mussarela:2,maionese:40,batata:300,refri200:2}},
 {id:'balde',nome:'Seu Balde',preco:60,cat:'Combos',desc:'Batata 300g, 6 mini-hambúrgueres, 2 mini refri',ficha:{batata:300,pao:6,carne:300,cheddar:6,bacon:6,maioneseVerde:60,refri200:2}},
 {id:'tort-trad',nome:'Tortilha Tradicional',preco:10,cat:'Tortilhas',desc:'Pão folha, carne moída 100g, repolho, tomate, cenoura',ficha:{paoFolha:1,carne:100,repolho:25,tomate:25,cenoura:25}},
 {id:'tort-mex',nome:'Tortilha Mexicana',preco:15,cat:'Tortilhas',desc:'Carne 100g, mussarela, bacon, geleia de pimenta',ficha:{paoFolha:1,carne:100,mussarela:1,bacon:2,alface:25,tomate:25,geleiaPimenta:10}},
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

// Cardápio importado da página pública do iFood em 29/12/2026 (loja fechada,
// endereço antigo, pedido mínimo R$ 20). Ver cardapio-ifood-2026-12-29.md.
// Fotos ficam no iFood (static.ifood-static.com.br) — não incorporadas aqui.
const IFOOD_IMPORT = {
  fonte:'iFood', data:'29/12/2026', pedidoMinimo:20,
  // id local -> preço no iFood (itens que já existem no cardápio)
  precos:{brabo:36,classico:25,crocante:36,gourmet:49,leve:30,monstro:47,pesadelo:15,
    queridinho:32,sonho:65,veg:30,'tort-mex':20,'tort-trad':15},
  // itens novos que só existem no iFood (adicionais e bebidas)
  novos:[
    {id:'add-bacon-cubos',nome:'Adicional: Bacon em cubos',preco:8,cat:'Adicionais',desc:'Adicional importado do iFood',ficha:{bacon:2},origem:'iFood'},
    {id:'add-cebola-caramelizada',nome:'Adicional: Cebola caramelizada',preco:5,cat:'Adicionais',desc:'Adicional importado do iFood',ficha:{cebolaCaramelizada:20},origem:'iFood'},
    {id:'add-cebola-roxa',nome:'Adicional: Cebola roxa',preco:3,cat:'Adicionais',desc:'Adicional importado do iFood',ficha:{cebolaRoxa:15},origem:'iFood'},
    {id:'add-cenoura',nome:'Adicional: Cenoura ralada',preco:4,cat:'Adicionais',desc:'Adicional importado do iFood',ficha:{cenoura:25},origem:'iFood'},
    {id:'add-chedar',nome:'Adicional: Chedar',preco:8,cat:'Adicionais',desc:'Adicional importado do iFood (grafia original)',ficha:{cheddar:1},origem:'iFood'},
    {id:'add-geleia-pimenta',nome:'Adicional: Geleia de pimenta',preco:5,cat:'Adicionais',desc:'Adicional importado do iFood',ficha:{geleiaPimenta:15},origem:'iFood'},
    {id:'add-hamburguer-carne',nome:'Adicional: Hambúrguer de carne',preco:12,cat:'Adicionais',desc:'Adicional importado do iFood',ficha:{carne:150},origem:'iFood'},
    {id:'add-hamburguer-smash',nome:'Adicional: Hambúrguer Smash',preco:8,cat:'Adicionais',desc:'Adicional importado do iFood',ficha:{carne:100},origem:'iFood'},
    {id:'add-maionese-alho',nome:'Adicional: Maionese alho confitado e bacon',preco:4,cat:'Adicionais',desc:'Adicional importado do iFood',ficha:{maioneseAlho:20},origem:'iFood'},
    {id:'add-maionese-casa',nome:'Adicional: Maionese da casa',preco:3,cat:'Adicionais',desc:'Adicional importado do iFood',ficha:{maionese:20},origem:'iFood'},
    {id:'add-maionese-verde',nome:'Adicional: Maionese verde',preco:3,cat:'Adicionais',desc:'Adicional importado do iFood',ficha:{maioneseVerde:20},origem:'iFood'},
    {id:'add-barbecue',nome:'Adicional: Molho barbecue',preco:3,cat:'Adicionais',desc:'Adicional importado do iFood',ficha:{barbecue:15},origem:'iFood'},
    {id:'add-mussarela',nome:'Adicional: Mussarela',preco:5,cat:'Adicionais',desc:'Adicional importado do iFood',ficha:{mussarela:1},origem:'iFood'},
    {id:'add-onion-ring',nome:'Adicional: Onion ring',preco:4,cat:'Adicionais',desc:'Adicional importado do iFood',ficha:{onionRing:1},origem:'iFood'},
    {id:'add-peperone',nome:'Adicional: Peperone',preco:8,cat:'Adicionais',desc:'Adicional importado do iFood (pepperoni)',ficha:{pepperoni:4},origem:'iFood'},
    {id:'add-queijo-cheddar',nome:'Adicional: Queijo cheddar',preco:5,cat:'Adicionais',desc:'Adicional importado do iFood',ficha:{cheddar:1},origem:'iFood'},
    {id:'add-repolho',nome:'Adicional: Repolho',preco:4,cat:'Adicionais',desc:'Adicional importado do iFood',ficha:{repolho:25},origem:'iFood'},
    {id:'add-rucula',nome:'Adicional: Rúcula',preco:6,cat:'Adicionais',desc:'Adicional importado do iFood',ficha:{rucula:20},origem:'iFood'},
    {id:'add-tomate',nome:'Adicional: Tomate fatiado',preco:4,cat:'Adicionais',desc:'Adicional importado do iFood',ficha:{tomate:30},origem:'iFood'},
    {id:'add-tomate-seco',nome:'Adicional: Tomate seco',preco:8,cat:'Adicionais',desc:'Adicional importado do iFood',ficha:{tomateSeco:15},origem:'iFood'},
    {id:'agua-sem-gas',nome:'Água sem gás 500ml',preco:5,cat:'Bebidas',desc:'Importado do iFood',ficha:{agua:1},origem:'iFood'},
    {id:'agua-com-gas',nome:'Água com gás 500ml',preco:7,cat:'Bebidas',desc:'Importado do iFood',ficha:{},origem:'iFood'},
    {id:'tonica350',nome:'Tônica 350ml',preco:8,cat:'Bebidas',desc:'Importado do iFood',ficha:{},origem:'iFood'},
    {id:'fanta-laranja200',nome:'Fanta Laranja 200ml',preco:5,cat:'Bebidas',desc:'Importado do iFood',ficha:{refri200:1},origem:'iFood'},
    {id:'fanta-laranja350',nome:'Fanta Laranja 350ml',preco:8,cat:'Bebidas',desc:'Importado do iFood',ficha:{refriLata:1},origem:'iFood'},
    {id:'fanta-uva350',nome:'Fanta Uva 350ml',preco:8,cat:'Bebidas',desc:'Importado do iFood',ficha:{refriLata:1},origem:'iFood'},
    {id:'coca350',nome:'Coca-Cola 350ml',preco:8,cat:'Bebidas',desc:'Importado do iFood',ficha:{refriLata:1},origem:'iFood'},
    {id:'coca-zero350',nome:'Coca Zero 350ml',preco:8,cat:'Bebidas',desc:'Importado do iFood',ficha:{refriLata:1},origem:'iFood'},
    {id:'sprite350',nome:'Sprite 350ml',preco:7,cat:'Bebidas',desc:'Importado do iFood',ficha:{refriLata:1},origem:'iFood'},
  ],
};
function aplicarItensIfood(){IFOOD_IMPORT.novos.forEach(p=>{if(!CARDAPIO.find(x=>x.id===p.id))CARDAPIO.push(p);});}
function origemDe(p){return p.origem||(DB.origens&&DB.origens[p.id])||null;}
function importarIfood(){
  if(!confirm('Importar os preços do iFood (captura de 29/12/2026) para a coluna de preço iFood? O preço do balcão/cardápio próprio NÃO é alterado. Itens locais sem correspondente e fichas técnicas/CMV são mantidos.'))return;
  aplicarItensIfood();
  DB.origens=DB.origens||{};DB.precosCanal=DB.precosCanal||{};
  Object.entries(IFOOD_IMPORT.precos).forEach(([id,preco])=>{
    DB.precosCanal[id]={...(DB.precosCanal[id]||{}),iFood:preco};DB.origens[id]='iFood';});
  IFOOD_IMPORT.novos.forEach(item=>{
    DB.precosCanal[item.id]={...(DB.precosCanal[item.id]||{}),iFood:item.preco};});
  DB.ifood={aplicado:true,data:IFOOD_IMPORT.data,pedidoMinimo:IFOOD_IMPORT.pedidoMinimo};
  salvar();toast('iFood importado para a coluna iFood (balcão intacto): '+IFOOD_IMPORT.novos.length+' itens novos');render();
}
function desfazerImportacaoIfood(){
  if(!confirm('Limpar os preços manuais da coluna iFood? O canal volta a usar o acréscimo % configurado sobre o preço base.'))return;
  [...Object.keys(IFOOD_IMPORT.precos),...IFOOD_IMPORT.novos.map(i=>i.id)].forEach(id=>{
    if(DB.precosCanal&&DB.precosCanal[id])delete DB.precosCanal[id].iFood;
    if(DB.origens)delete DB.origens[id];});
  DB.ifood={aplicado:false,data:IFOOD_IMPORT.data,pedidoMinimo:IFOOD_IMPORT.pedidoMinimo};
  salvar();toast('Coluna iFood limpa — vale o acréscimo % configurado');render();
}

const INSUMOS_SEED = [
 // id, nome, unidade, qtd, minimo, custo unitário (estimativa p/ demo — editar com custos reais), fornecedor
 ['pao','Pão de hambúrguer','un',120,40,1.50,'Padaria parceira (demo)'],['paoFolha','Pão folha (tortilha)','un',60,20,1.00,'Distribuidora (demo)'],
 ['carne','Carne moída / blend','g',18000,6000,0.038,'Frigorífico (demo)'],['carnePanela','Carne de panela desfiada','g',3000,1000,0.05,'Frigorífico (demo)'],
 ['lentilha','Hambúrguer de lentilha','g',2600,800,0.025,'Produção própria'],['soja','Carne de soja','g',1800,600,0.03,'Distribuidora (demo)'],
 ['bacon','Bacon (fatia)','un',220,80,0.90,'Frigorífico (demo)'],['baconVegano','Bacon vegano de arroz (fatia)','un',40,16,0.80,'Distribuidora (demo)'],
 ['cheddar','Queijo cheddar (fatia)','un',260,90,1.00,'Laticínios (demo)'],
 ['mussarela','Queijo mussarela (fatia)','un',240,90,0.85,'Laticínios (demo)'],['queijoPrato','Queijo prato (fatia)','un',60,20,0.90,'Laticínios (demo)'],
 ['tofu','Queijo tofu (fatia)','un',30,10,1.20,'Distribuidora (demo)'],['ovo','Ovo','un',90,36,0.60,'Granja (demo)'],
 ['maionese','Maionese da casa','g',4000,1500,0.018,'Produção própria'],['maioneseVerde','Maionese verde','g',4500,1500,0.02,'Produção própria'],
 ['maioneseAlho','Maionese de alho confitado e bacon','g',2500,800,0.025,'Produção própria'],['maioneseSoja','Maionese de soja','g',800,300,0.02,'Produção própria'],
 ['barbecue','Molho barbecue','g',2000,700,0.02,'Distribuidora (demo)'],['geleiaPimenta','Geleia de pimenta','g',900,300,0.035,'Produção própria'],
 ['mostardaMel','Molho mostarda e mel','g',700,250,0.03,'Produção própria'],['pimentaBiquinho','Pimenta biquinho','g',500,200,0.04,'Hortifruti (demo)'],
 ['alface','Alface','g',2500,800,0.012,'Hortifruti (demo)'],['tomate','Tomate','g',3000,1000,0.01,'Hortifruti (demo)'],
 ['tomateSeco','Tomate seco','g',600,200,0.05,'Distribuidora (demo)'],
 ['cebolaRoxa','Cebola roxa','g',1500,500,0.008,'Hortifruti (demo)'],['cebolaCaramelizada','Cebola caramelizada','g',2000,700,0.02,'Produção própria'],
 ['cebolaCrisps','Cebola crisps','g',600,200,0.035,'Produção própria'],['pepperoni','Pepperoni (fatia)','un',160,60,0.75,'Frigorífico (demo)'],
 ['doritos','Doritos','g',900,300,0.045,'Distribuidora (demo)'],['rucula','Rúcula','g',800,300,0.025,'Hortifruti (demo)'],
 ['onionRing','Onion ring (anel)','un',180,60,0.45,'Distribuidora (demo)'],['batata','Batata frita (congelada)','g',20000,7000,0.015,'Distribuidora (demo)'],
 ['repolho','Repolho','g',1500,500,0.006,'Hortifruti (demo)'],['cenoura','Cenoura','g',1200,400,0.007,'Hortifruti (demo)'],
 ['refriLata','Refri lata 350ml','un',96,36,2.80,'Bebidas (demo)'],['refri200','Refri 200ml','un',80,30,1.50,'Bebidas (demo)'],
 ['agua','Água mineral','un',48,24,1.20,'Bebidas (demo)'],['coca1l','Coca-Cola 1L','un',24,12,4.80,'Bebidas (demo)'],
 ['monster','Energético Monster','un',18,12,7.00,'Bebidas (demo)'],['chopp','Chopp da casa','ml',20000,8000,0.01,'Cervejaria parceira (demo)'],
 ['embalagem','Embalagem (caixa/saco delivery)','un',300,100,0.60,'Distribuidora (demo)'],
];

const CANAIS = ['Balcão','Cardápio Digital','WhatsApp','iFood','99Food','Keeta'];
const CANAIS_BASE = ['Balcão','Cardápio Digital','WhatsApp']; // preço próprio, sem taxa de app
// Preço por canal (decisão do Renato, 29/12/2026): devido à porcentagem dos
// apps de delivery, o preço no balcão é diferente do preço nos apps.
// acrescimo = % sobre o preço base; comissao = % do app sobre a venda.
// Renato (29/12/2026): considerar 25% nos apps de delivery — acréscimo e
// comissão padrão de 25% em iFood, 99Food e Keeta, editáveis por canal em
// Preços por canal (ajustar se o contrato de cada app tiver taxa diferente).
function canaisCfgPadrao(){return {
  'Balcão':{acrescimo:0,comissao:0},'Cardápio Digital':{acrescimo:0,comissao:0},
  'WhatsApp':{acrescimo:0,comissao:0},'iFood':{acrescimo:25,comissao:25},
  '99Food':{acrescimo:25,comissao:25},'Keeta':{acrescimo:25,comissao:25}};}
function precosCanalPadrao(){
  const pc={};
  Object.entries(IFOOD_IMPORT.precos).forEach(([id,preco])=>pc[id]={iFood:preco});
  IFOOD_IMPORT.novos.forEach(i=>pc[i.id]={iFood:i.preco});
  return pc;}
const STATUS = ['novo','preparando','pronto','saiu','entregue','cancelado'];
// Formas de pagamento aceitas no caixa e no fechamento (pagamento dividido)
const FORMAS_PAGAMENTO=['Dinheiro','Pix','Cartão crédito','Cartão débito','Vale-refeição/alimentação','Fiado / a receber'];
// === lógica pura: desconto e pagamento dividido (testada em Node) ===
const arred=v=>Math.round(v*100)/100;
// desconto: {tipo:'%'|'R$',valor,motivo,cupom} sobre o subtotal
function calcularDesconto(subtotal,desconto){
  if(!desconto||!(desconto.valor>0))return 0;
  const bruto=desconto.tipo==='%'?subtotal*desconto.valor/100:desconto.valor;
  return arred(Math.min(Math.max(bruto,0),subtotal));}
// pagamentos: [{forma,valor,recebido?}] — dinheiro pode passar do total (troco);
// as demais formas não podem passar do que falta.
function validarPagamentos(total,pagamentos){
  const lista=(pagamentos||[]).filter(x=>x&&x.valor>0);
  const pago=arred(lista.reduce((s,x)=>s+x.valor,0));
  const semDinheiro=arred(lista.filter(x=>x.forma!=='Dinheiro').reduce((s,x)=>s+x.valor,0));
  const recebido=arred(lista.reduce((s,x)=>s+(x.forma==='Dinheiro'?(x.recebido??x.valor):x.valor),0));
  const restante=arred(Math.max(total-pago,0));
  const troco=arred(Math.max(recebido-total,0));
  let erro='';
  if(semDinheiro>total+0.001)erro='Pagamentos sem dinheiro passaram do total da venda.';
  else if(pago>total+0.001&&lista.some(x=>x.forma!=='Dinheiro')&&semDinheiro+lista.filter(x=>x.forma==='Dinheiro').reduce((s,x)=>s+x.valor,0)>total+0.001&&troco===0)erro='Soma dos pagamentos passou do total.';
  else if(restante>0.001)erro='Falta '+restante.toFixed(2).replace('.',',')+' para fechar o pagamento.';
  return {ok:!erro,pago,restante,troco,recebido,erro};}
function resumoPagamentos(pagamentos){
  const lista=(pagamentos||[]).filter(x=>x&&x.valor>0);
  if(!lista.length)return 'A receber';
  return lista.map(x=>x.forma).filter((v,i,a)=>a.indexOf(v)===i).join(' + ');}
// === fim da lógica pura ===
// === lógica pura: kanban de pedidos (testada em Node) ===
const COLUNAS_KANBAN=[
 {id:'aguardando',titulo:'AGUARDANDO',cor:'#c0392b',status:['novo']},
 {id:'producao',titulo:'EM PRODUÇÃO',cor:'#e67e22',status:['preparando']},
 {id:'saiu-pronto',titulo:'SAIU / PRONTO',cor:'#7d3c98',status:['pronto','saiu']},
 {id:'entregue',titulo:'ENTREGUE',cor:'#1e8449',status:['entregue']},
 {id:'cancelado',titulo:'CANCELADO',cor:'#616a6b',status:['cancelado']}];
function colunaDoPedido(p){const c=COLUNAS_KANBAN.find(c=>c.status.includes(p.status));return c?c.id:'aguardando';}
function noPeriodo(criado,periodo,agoraMs){
  const t=new Date(criado).getTime();if(isNaN(t))return false;
  const d=new Date(agoraMs);const inicioDia=new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime();
  if(periodo==='hoje')return t>=inicioDia;
  if(periodo==='ontem')return t>=inicioDia-86400000&&t<inicioDia;
  if(periodo==='7dias')return t>=inicioDia-6*86400000;
  if(periodo==='30dias')return t>=inicioDia-29*86400000;
  return true;}
function filtrarPedidosKanban(pedidos,op,agoraMs){
  op=op||{};const q=String(op.busca||'').trim().toLowerCase();const qd=q.replace(/\D/g,'');
  return (pedidos||[]).filter(p=>{
    if(op.canal&&op.canal!=='Todos'&&p.canal!==op.canal)return false;
    if(!noPeriodo(p.criado,op.periodo||'hoje',agoraMs))return false;
    if(!q)return true;
    const tel=String(p.telefone||'').replace(/\D/g,'');
    return String(p.id).includes(q)||String(p.numeroCanal||'').includes(q)
      ||String(p.cliente||'').toLowerCase().includes(q)
      ||String(p.canal||'').toLowerCase().includes(q)
      ||(qd.length>=3&&tel.includes(qd));});}
function agruparKanban(pedidos){
  const g={};COLUNAS_KANBAN.forEach(c=>g[c.id]={coluna:c,pedidos:[],qtd:0,total:0});
  (pedidos||[]).forEach(p=>{const k=colunaDoPedido(p);g[k].pedidos.push(p);g[k].qtd++;g[k].total=arred(g[k].total+(p.total||0));});
  Object.values(g).forEach(x=>x.pedidos.sort((a,b)=>new Date(b.criado)-new Date(a.criado)));
  return g;}
// status ao soltar um card numa coluna (null = não mover)
function statusAoSoltar(p,colunaId){
  if(!p||['entregue','cancelado'].includes(p.status))return null;
  if(colunaDoPedido(p)===colunaId)return null;
  return {aguardando:'novo',producao:'preparando','saiu-pronto':'pronto',
    entregue:'entregue',cancelado:'cancelado'}[colunaId]||null;}
function proximoStatus(p){
  return {novo:'preparando',preparando:'pronto',
    pronto:p.tipo==='delivery'?'saiu':'entregue',saiu:'entregue'}[p.status]||null;}
// === fim kanban ===

const pagamentosDe=p=>(p.pagamentos&&p.pagamentos.length)?p.pagamentos
  :(p.pagamento?[{forma:p.pagamento,valor:p.total}]:[]);
const descontoDe=p=>p.descontoValor||0;
const subtotalDe=p=>p.subtotal??arred(p.total+descontoDe(p));
const fmt = v => v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const agora = () => new Date().toISOString();
let seq = 1000;

// ---------- estado / persistência ----------
function seed(){
  const insumos={};INSUMOS_SEED.forEach(([id,nome,un,qtd,min,custo,fornecedor])=>insumos[id]={id,nome,un,qtd,min,custo,fornecedor:fornecedor||''});
  const canaisCfg=canaisCfgPadrao(),precosCanal=precosCanalPadrao();
  const precoSeed=(pid,canal)=>{const p=CARDAPIO.find(x=>x.id===pid);
    return precosCanal[pid]?.[canal]??Math.round(p.preco*(1+(canaisCfg[canal]?.acrescimo||0)/100)*100)/100;};
  const mk=(canal,cliente,itens,pagamento,status,tipo='delivery',minAtras=0,obs='')=>({
    id:++seq,canal,cliente,itens:itens.map(([pid,q])=>({pid,q,precoUnit:precoSeed(pid,canal)})),
    pagamento,status,tipo,obs,
    criado:new Date(Date.now()-minAtras*60000).toISOString(),
    total:itens.reduce((s,[pid,q])=>s+precoSeed(pid,canal)*q,0)});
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
    mk('Balcão','Balcão (demo)',[['classico',1]],'Dinheiro','cancelado','retirada',55),
    mk('iFood','Maria S. (demo)',[['leve',1],['refri-lata',1]],'Pago online (iFood)','entregue','delivery',1500),
  ];
  const config={lojaAberta:true,delivery:true,retirada:true,balcao:true,taxaEntrega:0,tempoPreparo:25,
    canais:{'Balcão':true,'Cardápio Digital':true,'WhatsApp':true,'iFood':true,'99Food':true,'Keeta':true}};
  const movimentacoes=Object.values(insumos).map(i=>({id:'m'+(++seq),data:agora(),insumoId:i.id,tipo:'estoque inicial',qtd:i.qtd,saldo:i.qtd,motivo:'Saldo inicial da demonstração'}));
  const vinculoSeed={'Maria S. (demo)':'cli-1','João P. (demo)':'cli-3','Ana L. (demo)':'cli-4',
    'Carlos M. (demo)':'cli-2','Fernanda R. (demo)':'cli-5','Pedro H. (demo)':'cli-6',
    'Juliana T. (demo)':'cli-7','Rafael D. (demo)':'cli-8'};
  pedidos.forEach(p=>{p.subtotal=p.total;p.desconto=null;p.descontoValor=0;
    p.pagamentos=[{forma:p.pagamento,valor:p.total}];p.motoboyId=null;p.taxaEntrega=0;
    p.clienteId=vinculoSeed[p.cliente]||null;p.pontosGanhos=0;p.pontosUsados=0;
    p.numeroCanal=['iFood','99Food','Keeta'].includes(p.canal)?p.id+4000:null;
    p.entregaParceira=['iFood','99Food','Keeta'].includes(p.canal)&&p.tipo==='delivery';});
  const emDias=d=>new Date(Date.now()+d*86400000).toISOString().slice(0,10);
  const motoboys=[
    {id:'moto-1',nome:'Lucas (demo)',telefone:'(55) 99999-0001',veiculo:'Moto própria',taxaPadrao:7,ativo:true},
    {id:'moto-2',nome:'Diego (demo)',telefone:'(55) 99999-0002',veiculo:'Moto da loja',taxaPadrao:7,ativo:true}];
  const contas=[
    {id:'conta-'+(++seq),tipo:'pagar',descricao:'Fornecedor de bebidas (demo)',categoria:'Insumos',valor:486.50,vencimento:emDias(2),status:'aberta',baixaEm:null},
    {id:'conta-'+(++seq),tipo:'pagar',descricao:'Aluguel do ponto (demo)',categoria:'Estrutura',valor:2200,vencimento:emDias(6),status:'aberta',baixaEm:null},
    {id:'conta-'+(++seq),tipo:'pagar',descricao:'Energia elétrica (demo)',categoria:'Estrutura',valor:612.30,vencimento:emDias(-1),status:'aberta',baixaEm:null},
    {id:'conta-'+(++seq),tipo:'receber',descricao:'Fiado — cliente do balcão (demo)',categoria:'Vendas',valor:85,vencimento:emDias(4),status:'aberta',baixaEm:null},
    {id:'conta-'+(++seq),tipo:'pagar',descricao:'Embalagens (demo)',categoria:'Insumos',valor:310,vencimento:emDias(-5),status:'paga',baixaEm:emDias(-5)}];
  const cupons=[
    {id:'cupom-voltei10',codigo:'VOLTEI10',tipo:'%',valor:10,ativo:true,validade:'2027-01-11',descricao:'10% no 1º pedido delivery de seguidor (05/01 a 11/01/2027)'},
    {id:'cupom-bemvindo',codigo:'BEMVINDO5',tipo:'R$',valor:5,ativo:true,validade:'',descricao:'R$ 5 off (demonstração)'}];
  const diasAtras=d=>new Date(Date.now()-d*86400000).toISOString();
  // comprasAnteriores/gastoAnterior = histórico anterior ao sistema (demo);
  // na operação real, o contador nasce na integração e cresce a cada pedido.
  const clientes=[
    {id:'cli-1',nome:'Maria S. (demo)',telefone:'55999990003',endereco:'Rua Exemplo, 100 — Centro (demo)',pontos:132,
     canalIds:{iFood:'ifood-demo-maria'},comprasAnteriores:2,gastoAnterior:118.00,primeiraCompraEm:diasAtras(21)},
    {id:'cli-2',nome:'Carlos M. (demo)',telefone:'55999990004',endereco:'Av. Exemplo, 250 — Centro (demo)',pontos:48,
     canalIds:{},comprasAnteriores:6,gastoAnterior:342.00,primeiraCompraEm:diasAtras(64)},
    {id:'cli-3',nome:'João P. (demo)',telefone:'',endereco:'',pontos:0,
     canalIds:{'99Food':'99food-demo-joao'},comprasAnteriores:0,gastoAnterior:0,primeiraCompraEm:null},
    {id:'cli-4',nome:'Ana L. (demo)',telefone:'',endereco:'',pontos:0,
     canalIds:{Keeta:'keeta-demo-ana'},comprasAnteriores:1,gastoAnterior:35.00,primeiraCompraEm:diasAtras(9)},
    {id:'cli-5',nome:'Fernanda R. (demo)',telefone:'55999990005',endereco:'',pontos:25,
     canalIds:{},comprasAnteriores:0,gastoAnterior:0,primeiraCompraEm:null},
    {id:'cli-6',nome:'Pedro H. (demo)',telefone:'',endereco:'',pontos:0,
     canalIds:{iFood:'ifood-demo-pedro'},comprasAnteriores:4,gastoAnterior:210.00,primeiraCompraEm:diasAtras(40)},
    {id:'cli-7',nome:'Juliana T. (demo)',telefone:'55999990006',endereco:'Rua Exemplo, 77 — Centro (demo)',pontos:60,
     canalIds:{},comprasAnteriores:1,gastoAnterior:48.00,primeiraCompraEm:diasAtras(14)},
    {id:'cli-8',nome:'Rafael D. (demo)',telefone:'',endereco:'',pontos:0,
     canalIds:{'99Food':'99food-demo-rafael'},comprasAnteriores:0,gastoAnterior:0,primeiraCompraEm:null}];
  const fidelidade={pontosPorReal:1,pontosResgate:100,valorResgate:10,historico:[
    {data:agora(),cliente:'Maria S. (demo)',pontos:132,motivo:'Saldo inicial da demonstração'},
    {data:agora(),cliente:'Carlos M. (demo)',pontos:48,motivo:'Saldo inicial da demonstração'}]};
  return {insumos,produtosEstoque:{},importacoes:[],pedidos,seq,config,mesas:{total:12},
    automacao:{aceitarAutomatico:false,imprimirAoAceitar:true,avisarAtraso:true},
    notasLote:{emitirAoEntregar:false,serie:'1'},movimentacoes,precos:{},fichas:{},origens:{},canaisCfg,precosCanal,motoboys,contas,cupons,clientes,fidelidade,ifood:{aplicado:true,data:IFOOD_IMPORT.data,pedidoMinimo:IFOOD_IMPORT.pedidoMinimo}};
}
let DB;
try{DB=JSON.parse(localStorage.getItem('seuburguer-mvp'))||null;}catch(e){DB=null;}
if(!DB||!DB.config){DB=seed();aplicarItensIfood();salvar();}else{seq=DB.seq||1000;
  // migração de versões anteriores da demo
  DB.movimentacoes=DB.movimentacoes||[];DB.precos=DB.precos||{};DB.fichas=DB.fichas||{};DB.origens=DB.origens||{};
  DB.produtosEstoque=DB.produtosEstoque||{};DB.importacoes=DB.importacoes||[];
  DB.mesas=DB.mesas||{total:12};DB.automacao=DB.automacao||{aceitarAutomatico:false,imprimirAoAceitar:true,avisarAtraso:true};
  DB.notasLote=DB.notasLote||{emitirAoEntregar:false,serie:'1'};
  DB.pedidos.forEach(p=>{if(p.numeroCanal===undefined)p.numeroCanal=['iFood','99Food','Keeta'].includes(p.canal)?p.id+4000:null;
    if(p.entregaParceira===undefined)p.entregaParceira=['iFood','99Food','Keeta'].includes(p.canal)&&p.tipo==='delivery';});
  {const novo=seed(); // completa módulos novos em demos antigas sem apagar dados
   DB.motoboys=DB.motoboys||novo.motoboys;DB.contas=DB.contas||novo.contas;
   DB.cupons=DB.cupons||novo.cupons;DB.clientes=DB.clientes||novo.clientes;
   DB.fidelidade=DB.fidelidade||novo.fidelidade;
   DB.pedidos.forEach(p=>{if(p.subtotal==null){p.subtotal=p.total;p.desconto=p.desconto||null;p.descontoValor=p.descontoValor||0;}
     if(!p.pagamentos)p.pagamentos=p.pagamento?[{forma:p.pagamento,valor:p.total}]:[];
     if(p.motoboyId===undefined)p.motoboyId=null;if(p.taxaEntrega==null)p.taxaEntrega=0;});
   // clientes v7: endereço, ids por canal e histórico anterior ao sistema
   DB.clientes.forEach(c=>{c.endereco=c.endereco||'';c.canalIds=c.canalIds||{};
     c.comprasAnteriores=c.comprasAnteriores||0;c.gastoAnterior=c.gastoAnterior||0;
     if(c.primeiraCompraEm===undefined)c.primeiraCompraEm=null;});
   // vincula pedidos antigos ao cliente pelo nome (quando não é mesa/balcão genérico)
   DB.pedidos.forEach(p=>{if(p.clienteId)return;
     const nome=(p.cliente||'').replace(/ \(demo\)$/,'').trim().toLowerCase();
     if(!nome||/^(mesa|balcão|balcao|cliente)/.test(nome))return;
     const cli=DB.clientes.find(c=>c.nome.replace(/ \(demo\)$/,'').trim().toLowerCase()===nome);
     if(cli)p.clienteId=cli.id;});}
  DB.canaisCfg=DB.canaisCfg||canaisCfgPadrao();
  CANAIS.forEach(c=>{DB.canaisCfg[c]={acrescimo:0,comissao:0,...(DB.canaisCfg[c]||{})};});
  ['iFood','99Food','Keeta'].forEach(c=>{
    if(!DB.canaisCfg[c].comissao)DB.canaisCfg[c].comissao=25;
    if(DB.canaisCfg[c].acrescimo===20)DB.canaisCfg[c].acrescimo=25;});
  DB.precosCanal=DB.precosCanal||precosCanalPadrao();
  // migração v4->v5: preço do iFood que sobrescrevia o base volta para a coluna iFood
  if(DB.ifood&&DB.ifood.aplicado){aplicarItensIfood();
    Object.entries(IFOOD_IMPORT.precos).forEach(([id,preco])=>{
      if(DB.precos[id]===preco)delete DB.precos[id];
      DB.precosCanal[id]={...(DB.precosCanal[id]||{}),iFood:preco};});}
  INSUMOS_SEED.forEach(([id,nome,un,qtd,min,custo,fornecedor])=>{
    if(!DB.insumos[id])DB.insumos[id]={id,nome,un,qtd,min,custo,fornecedor:fornecedor||''};
    else if(DB.insumos[id].fornecedor===undefined)DB.insumos[id].fornecedor=fornecedor||'';});
  salvar();}
function salvar(){DB.seq=seq;localStorage.setItem('seuburguer-mvp',JSON.stringify(DB));}
function resetDemo(){if(confirm('Apagar os dados desta demonstração e voltar aos exemplos?')){localStorage.removeItem('seuburguer-mvp');DB=seed();salvar();pedidoAberto=null;toast('Demonstração resetada');render();}}
const prod=id=>CARDAPIO.find(p=>p.id===id);
const precoDe=p=>DB.precos[p.id]??p.preco; // preço base: balcão / cardápio próprio
const cfgCanal=c=>DB.canaisCfg?.[c]||{acrescimo:0,comissao:0};
// Preço do item num canal: preço manual/importado do canal, senão base + acréscimo %
function precoCanal(p,canal){
  const manual=DB.precosCanal?.[p.id]?.[canal];
  if(manual!=null)return manual;
  return Math.round(precoDe(p)*(1+(cfgCanal(canal).acrescimo||0)/100)*100)/100;}
const precoManualCanal=(p,canal)=>DB.precosCanal?.[p.id]?.[canal]!=null;
const comissaoCanal=c=>cfgCanal(c).comissao||0;
// receita líquida de um pedido após a comissão do app (padrão 25%, editável)
const comissaoPedido=p=>Math.round(p.total*comissaoCanal(p.canal))/100;
const liquidoPedido=p=>p.total-comissaoPedido(p);
const precoItemPedido=(p,i)=>i.precoUnit??precoCanal(prod(i.pid),p.canal);
const fichaDe=p=>DB.fichas[p.id]||p.ficha||{};
function custoPrato(p){return Object.entries(fichaDe(p)).reduce((s,[ins,qt])=>s+(DB.insumos[ins]?.custo||0)*qt,0)
  +(p.cat==='Bebidas'?0:(DB.insumos.embalagem?.custo||0));}
const cmvPrato=(p,canal)=>{const pr=canal?precoCanal(p,canal):precoDe(p);return pr?custoPrato(p)/pr*100:0;};
// CMV líquido do canal: custo ÷ (preço do canal − comissão do app)
const cmvLiquidoPrato=(p,canal)=>{const liq=precoCanal(p,canal)*(1-comissaoCanal(canal)/100);
  return liq>0?custoPrato(p)/liq*100:0;};
const margemPrato=p=>precoDe(p)-custoPrato(p);
function semaforo(cmv){return cmv<=40?['saudável','ok']:cmv<=50?['atenção','warn']:['crítico','alerta'];}
const pct=v=>v.toFixed(1).replace('.',',')+'%';
function registrarMov(insumoId,tipo,qtd,motivo){
  DB.movimentacoes.unshift({id:'m'+(++seq),data:agora(),insumoId,tipo,qtd,saldo:(DB.insumos[insumoId]||DB.produtosEstoque?.[insumoId])?.qtd,motivo});
  DB.movimentacoes=DB.movimentacoes.slice(0,400);}
function baixarInsumos(itens,pedidoId){const faltas=[];
  itens.forEach(({pid,q})=>{Object.entries(fichaDe(prod(pid))).forEach(([ins,qtd])=>{
    if(DB.insumos[ins]){DB.insumos[ins].qtd=Math.round((DB.insumos[ins].qtd-qtd*q)*100)/100;
      registrarMov(ins,'saída (venda)',-qtd*q,`Pedido #${pedidoId||'—'} · ${q}x ${prod(pid).nome}`);
      if(DB.insumos[ins].qtd<DB.insumos[ins].min)faltas.push(DB.insumos[ins].nome);}});
    if(prod(pid).cat!=='Bebidas'&&DB.insumos.embalagem){DB.insumos.embalagem.qtd-=q;
      registrarMov('embalagem','saída (venda)',-q,`Pedido #${pedidoId||'—'} · ${q}x ${prod(pid).nome}`);}});
  return [...new Set(faltas)];}
function estornarInsumos(p){
  p.itens.forEach(({pid,q})=>{Object.entries(fichaDe(prod(pid))).forEach(([ins,qtd])=>{
    if(DB.insumos[ins]){DB.insumos[ins].qtd=Math.round((DB.insumos[ins].qtd+qtd*q)*100)/100;
      registrarMov(ins,'estorno (cancelamento)',qtd*q,`Pedido #${p.id} cancelado`);}});
    if(prod(pid).cat!=='Bebidas'&&DB.insumos.embalagem){DB.insumos.embalagem.qtd+=q;
      registrarMov('embalagem','estorno (cancelamento)',q,`Pedido #${p.id} cancelado`);}});}

// ---------- clientes: identificação e contador de compras ----------
const soDigitos=v=>String(v||'').replace(/\D/g,'');
const clientePorId=id=>DB.clientes.find(c=>c.id===id)||null;
// Identifica (ou cadastra) o cliente de um pedido de qualquer canal:
// 1) clienteId já escolhido · 2) telefone · 3) identificador do cliente no
// app de delivery (canalIds). Pedido de balcão/mesa sem identificação não
// cria cliente. Retorna o cliente ou null.
function identificarCliente({clienteId=null,telefone='',nome='',canal='',canalClienteId='',endereco=''}={}){
  const tel=soDigitos(telefone);
  let cli=clienteId?clientePorId(clienteId):null;
  if(!cli&&tel)cli=DB.clientes.find(c=>soDigitos(c.telefone)===tel)||null;
  if(!cli&&canalClienteId)cli=DB.clientes.find(c=>c.canalIds&&c.canalIds[canal]===canalClienteId)||null;
  const nomeLimpo=(nome||'').trim();
  const generico=!nomeLimpo||/^(mesa|balcão|balcao|cliente)/i.test(nomeLimpo);
  if(!cli&&(tel||canalClienteId||(nomeLimpo&&!generico&&canal!=='Balcão'))){
    cli={id:'cli-'+(++seq),nome:nomeLimpo||'Cliente sem nome',telefone:tel,endereco:endereco||'',
      pontos:0,canalIds:canalClienteId?{[canal]:canalClienteId}:{},
      comprasAnteriores:0,gastoAnterior:0,primeiraCompraEm:null};
    DB.clientes.push(cli);}
  if(cli){
    if(tel&&!cli.telefone)cli.telefone=tel;
    if(endereco&&!cli.endereco)cli.endereco=endereco;
    if(canalClienteId){cli.canalIds=cli.canalIds||{};if(!cli.canalIds[canal])cli.canalIds[canal]=canalClienteId;}
    if(nomeLimpo&&!generico&&(cli.nome==='Cliente sem nome'))cli.nome=nomeLimpo;}
  return cli;}
// Pedidos válidos (não cancelados) do cliente, do mais antigo ao mais novo
const pedidosDoCliente=cliId=>DB.pedidos
  .filter(p=>p.clienteId===cliId&&p.status!=='cancelado')
  .sort((a,b)=>new Date(a.criado)-new Date(b.criado));
function statsCliente(cli){
  const ps=pedidosDoCliente(cli.id);
  const compras=(cli.comprasAnteriores||0)+ps.length;
  const gasto=(cli.gastoAnterior||0)+ps.reduce((s,p)=>s+p.total,0);
  const primeira=cli.primeiraCompraEm||(ps[0]?.criado||null);
  const ultima=ps.length?ps[ps.length-1].criado:(cli.comprasAnteriores?cli.primeiraCompraEm:null);
  return {compras,gasto,ticket:compras?gasto/compras:0,primeira,ultima,pedidos:ps};}
// Qual compra é esta para o cliente (1ª, 2ª, 3ª...), contando o histórico
// anterior ao sistema. Pedido cancelado não conta como compra.
function numeroDaCompra(p){
  if(!p.clienteId)return null;
  const cli=clientePorId(p.clienteId);if(!cli)return null;
  if(p.status==='cancelado')return p.numeroCompra||null;
  const idx=pedidosDoCliente(cli.id).findIndex(x=>x.id===p.id);
  return idx<0?(p.numeroCompra||null):(cli.comprasAnteriores||0)+idx+1;}
const rotuloCompra=n=>n===1?'1ª compra · cliente novo':n===2?'2ª compra':n===3?'3ª compra'
  :n===4?'4ª compra':`Cliente fiel · ${n} compras`;
function seloCompra(p,grande=false){
  const n=numeroDaCompra(p);if(!n)return '';
  const cls=n===1?'compra-1':n===2?'compra-2':n===3?'compra-3':n>=5?'compra-fiel':'compra-4';
  const titulo=n===1?'Primeira compra: capriche no atendimento e ofereça cupom para a 2ª compra'
    :`Este é o pedido nº ${n} deste cliente`;
  return `<span class="selo-compra ${cls}${grande?' selo-grande':''}" title="${titulo}">${rotuloCompra(n)}</span>`;}
// Próxima compra de um cliente (para PDV/cardápio digital antes de fechar)
const proximaCompra=cli=>statsCliente(cli).compras+1;

function novoPedido(canal,cliente,itens,pagamento,tipo,obs='',opts={}){
  itens=itens.map(i=>({...i,precoUnit:precoCanal(prod(i.pid),canal)}));
  const subtotal=arred(itens.reduce((s,i)=>s+i.precoUnit*i.q,0));
  const desconto=opts.desconto&&opts.desconto.valor>0?opts.desconto:null;
  const descontoValor=calcularDesconto(subtotal,desconto);
  const total=arred(subtotal-descontoValor);
  const pagamentos=(opts.pagamentos&&opts.pagamentos.length)?opts.pagamentos
    :(pagamento?[{forma:pagamento,valor:total}]:[]);
  const cliPedido=identificarCliente({clienteId:opts.clienteId,telefone:opts.telefone,
    nome:cliente,canal,canalClienteId:opts.canalClienteId,endereco:opts.endereco});
  const p={id:++seq,canal,cliente:cliPedido?cliPedido.nome:cliente,itens,pagamento:resumoPagamentos(pagamentos),pagamentos,
    subtotal,desconto,descontoValor,status:'novo',tipo,obs,criado:agora(),total,
    motoboyId:opts.motoboyId||null,taxaEntrega:opts.taxaEntrega||0,
    clienteId:cliPedido?cliPedido.id:null,numeroCompra:cliPedido?proximaCompra(cliPedido):null,
    canalClienteId:opts.canalClienteId||null,
    pontosGanhos:0,pontosUsados:opts.pontosUsados||0,
    custo:itens.reduce((s,i)=>s+custoPrato(prod(i.pid))*i.q,0)};
  DB.pedidos.unshift(p);const faltas=baixarInsumos(itens,p.id);
  // fiado vira conta a receber
  pagamentos.filter(x=>x.forma==='Fiado / a receber').forEach(x=>{
    DB.contas.unshift({id:'conta-'+(++seq),tipo:'receber',descricao:`Fiado — pedido #${p.id} (${cliente})`,
      categoria:'Vendas',valor:x.valor,vencimento:new Date(Date.now()+7*86400000).toISOString().slice(0,10),
      status:'aberta',baixaEm:null,pedidoId:p.id});});
  // fidelidade: ganha pontos sobre o total pago
  if(cliPedido&&(opts.clienteId||opts.telefone)){const cli=cliPedido;
    {const ganhos=Math.floor(total*(DB.fidelidade.pontosPorReal||1));
      p.pontosGanhos=ganhos;cli.pontos+=ganhos-(opts.pontosUsados||0);
      DB.fidelidade.historico.unshift({data:agora(),cliente:cli.nome,pontos:ganhos-(opts.pontosUsados||0),
        motivo:`Pedido #${p.id}${opts.pontosUsados?` (resgate de ${opts.pontosUsados} pontos)`:''}`});}}
  salvar();return {pedido:p,faltas};}
const custoPedido=p=>p.custo??p.itens.reduce((s,i)=>s+custoPrato(prod(i.pid))*i.q,0);

// ---------- UI helpers ----------
const ICONS={
  dashboard:'<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
  pedidos:'<path d="M6 2h12v20l-3-2-3 2-3-2-3 2Z"/><path d="M9 7h6M9 11h6M9 15h4"/>',
  kds:'<path d="M4 11a8 8 0 0 1 16 0Z"/><path d="M2 15h20M5 19h14"/>',
  pdv:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>',
  cardapio:'<path d="M4 10a8 8 0 0 1 16 0Z"/><path d="M3 14h18M4 18a8 4 0 0 0 16 0"/>',
  estoque:'<path d="M21 8 12 3 3 8v8l9 5 9-5Z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  insumos:'<path d="M12 2v4M12 6c-4 0-7 3-7 7a7 7 0 0 0 14 0c0-4-3-7-7-7Z"/>',
  importacao:'<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
  custos:'<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  financeiro:'<path d="M3 3v18h18"/><path d="M7 15l4-5 3 3 5-7"/>',
  bot:'<path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5Z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/>',
  entregas:'<circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M5.5 17.5 9 9h4l2.5 8.5M9 9H6.5M13 9l3-4h3"/>',
  promocoes:'<path d="M3 9V4a1 1 0 0 1 1-1h5l11 11-6 6L3 9Z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  fidelidade:'<path d="M12 21s-7-4.6-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6C19 16.4 12 21 12 21Z"/>',
  clientes:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.4 3.4-5 6.5-5s5.7 1.6 6.5 5"/><circle cx="17.5" cy="9" r="2.5"/><path d="M16 15.2c2.6.2 4.7 1.7 5.5 4.8"/>',
  contas:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M7 14h4M7 17h7"/>',
  config:'<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2Z"/>',
};
const ico=(n,s=18)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]||''}</svg>`;
const NAV=[
  ['Operação',[['dashboard','Dashboard'],['pedidos','Pedidos'],['kds','Cozinha · KDS'],['pdv','Caixa / PDV'],['entregas','Entregas · Motoboys']]],
  ['Vendas',[['cardapio','Cardápio Digital'],['clientes','Clientes'],['promocoes','Promoções e cupons'],['fidelidade','Fidelidade'],['bot','Bot WhatsApp']]],
  ['Gestão',[['estoque','Estoque'],['insumos','Insumos'],['importacao','Importação em massa'],['precos','Preços por canal'],['custos','Custos & CMV'],['contas','Contas a pagar/receber'],['financeiro','Financeiro'],['config','Configurações']]],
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
let periodoPedidos='hoje',buscaPedidos='',colunaMobile='aguardando',painelPedidos=null,mesaSelecionada=null;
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
  ({dashboard:telaDashboard,pedidos:telaPedidos,kds:telaKDS,pdv:telaPDV,entregas:telaEntregas,cardapio:telaCardapio,
    clientes:telaClientes,promocoes:telaPromocoes,fidelidade:telaFidelidade,estoque:telaEstoque,insumos:telaInsumos,importacao:telaImportacao,precos:telaPrecos,
    custos:telaCustos,contas:telaContas,financeiro:telaFinanceiro,bot:telaBot,config:telaConfig}[tela])();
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
    ${kpiCard(fat?pct(hj.reduce((s,p)=>s+custoPedido(p),0)/fat*100):'—','CMV de hoje (custo ÷ vendas)')}
    ${kpiCard(fmt(Object.values(DB.insumos).reduce((s,i)=>s+i.qtd*i.custo,0)),'Valor em estoque de insumos')}
    ${kpiCard(DB.contas.filter(c=>c.status==='aberta'&&c.vencimento<=new Date(Date.now()+3*86400000).toISOString().slice(0,10)).length,'Contas vencendo em até 3 dias')}
    ${kpiCard(DB.pedidos.filter(p=>p.tipo==='delivery'&&['pronto','saiu'].includes(p.status)).length,'Entregas em andamento')}
    ${kpiCard(hj.filter(p=>numeroDaCompra(p)===1).length,'Primeiras compras hoje')}
  </div>
  <div class="two-col" style="margin-top:16px">
    <div class="card"><h3>Vendas por canal (hoje)</h3><div class="chart-box"><canvas id="ch-canais"></canvas></div></div>
    <div class="card"><h3>Pedidos por status</h3><div class="chart-box"><canvas id="ch-status"></canvas></div></div>
  </div>
  <h2>Pedidos recentes</h2>${tabelaPedidos(filtraBusca(DB.pedidos).slice(0,6))}
  ${alertas.length?`<h2>Alertas de estoque</h2><div class="card">${alertas.map(i=>`<div class="linha"><span>${esc(i.nome)}</span><span class="alerta">${i.qtd} ${esc(i.un)} · mínimo ${i.min}</span></div>`).join('')}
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
    <td>${esc(p.cliente)} ${seloCompra(p)}</td><td class="small">${p.itens.map(i=>`${i.q}x ${prod(i.pid).nome}`).join(', ')}</td>
    <td><strong>${fmt(p.total)}</strong></td><td>${statusBadge(p.status)}</td>
    <td><button class="btn btn-sm" onclick="abrirPedido(${p.id})">Abrir</button></td></tr>`).join('')}</tbody></table></div>`;
}

// ---------- pedidos (Gestor de Pedidos · kanban) ----------
const ROTULO_STATUS={novo:'AGUARDANDO',preparando:'EM PRODUÇÃO',pronto:'PRONTO',saiu:'SAIU PARA ENTREGA',entregue:'ENTREGUE',cancelado:'CANCELADO'};
const ROTULO_AVANCAR={novo:'Aceitar · produzir',preparando:'Marcar pronto',pronto:'Avançar',saiu:'Confirmar entrega'};
function tipoSelo(p){return p.tipo==='delivery'?'<span class="tipo-selo tipo-delivery">DELIVERY</span>'
  :p.tipo==='retirada'?'<span class="tipo-selo tipo-retirada">RETIRADA</span>'
  :'<span class="tipo-selo tipo-balcao">BALCÃO / MESA</span>';}
function dataHoraCurta(iso){const d=new Date(iso);
  return d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'})+', '+hora(iso);}
function cardPedido(p){
  const prox=proximoStatus(p);
  const rotulo=p.status==='pronto'?(p.tipo==='delivery'?'Saiu p/ entrega':'Entregar / retirar'):ROTULO_AVANCAR[p.status];
  const arrastavel=!['entregue','cancelado'].includes(p.status);
  const cli=p.clienteId?clientePorId(p.clienteId):null;
  return `<article class="ped-card" ${arrastavel?'draggable="true"':''}
    ondragstart="arrastarPedido(event,${p.id})" onclick="abrirPedido(${p.id})" tabindex="0"
    onkeydown="if(event.key==='Enter')abrirPedido(${p.id})" aria-label="Pedido ${p.id}, ${esc(p.cliente)}">
    ${p.entregaParceira&&!['entregue','cancelado'].includes(p.status)?'<div class="ped-parceira">ENTREGA PARCEIRA</div>':''}
    <div class="ped-topo">${canalBadge(p.canal)}<span class="ped-data">${dataHoraCurta(p.criado)}</span></div>
    <div class="ped-num">${p.numeroCanal?'#'+p.numeroCanal+' <span class="muted">Interno #'+p.id+'</span>':'#'+p.id}</div>
    <div class="ped-cliente">${esc(p.cliente)} ${tipoSelo(p)}</div>
    <div class="ped-itens">${p.itens.map(i=>i.q+'x '+esc(prod(i.pid).nome)).join(' · ')}</div>
    ${cli&&cli.telefone?'<div class="small muted">'+esc(cli.telefone)+'</div>':''}
    <div class="ped-rodape">
      <span class="ped-status stc-${colunaDoPedido(p)}">${ROTULO_STATUS[p.status]||p.status}</span>
      <button class="icon-btn ped-print" title="Imprimir comanda" aria-label="Imprimir comanda do pedido ${p.id}"
        onclick="event.stopPropagation();imprimirComanda(${p.id})">🖨</button>
      <strong class="ped-total">${fmt(p.total)}</strong>
    </div>
    ${prox?`<button class="btn btn-sm btn-gold ped-avancar" onclick="event.stopPropagation();mudarStatus(${p.id},'${prox}')">${rotulo} →</button>`:''}
  </article>`;}
function arrastarPedido(ev,id){ev.dataTransfer.setData('text/plain',String(id));ev.dataTransfer.effectAllowed='move';}
function soltarPedido(ev,colunaId){
  ev.preventDefault();ev.currentTarget.classList.remove('drop-ativo');
  const id=+ev.dataTransfer.getData('text/plain');
  const p=DB.pedidos.find(x=>x.id===id);const st=statusAoSoltar(p,colunaId);
  if(!st){if(p)toast('Pedido #'+id+' não pode ir para essa coluna');return;}
  mudarStatus(id,st);}
function painelPedidosHTML(grupos){
  if(painelPedidos==='automatizar'){
    const a=DB.automacao;const sw=(key,label,desc)=>`<div class="switch-row"><div><strong>${label}</strong><div class="small muted">${desc}</div></div>
      <label class="switch"><input type="checkbox" ${a[key]?'checked':''} onchange="DB.automacao.${key}=this.checked;salvar();toast('Automação salva (demonstração)')"><span></span></label></div>`;
    return `<div class="card" style="margin-bottom:14px"><h3>Automatizar Pedidos</h3>
      <p class="small muted">Configuração de demonstração: vale para o fluxo simulado. Aceite automático e impressão de verdade exigem as integrações oficiais dos apps (ver plano de integrações).</p>
      ${sw('aceitarAutomatico','Aceitar pedidos dos apps automaticamente','Novo pedido de iFood/99Food/Keeta já entra em produção')}
      ${sw('imprimirAoAceitar','Imprimir comanda ao aceitar','Comanda 80mm sai assim que o pedido é aceito')}
      ${sw('avisarAtraso','Avisar pedidos atrasados','Destaca no quadro quem passou do tempo de preparo ('+DB.config.tempoPreparo+' min)')}
      <p style="margin-top:10px"><button class="btn btn-sm" onclick="painelPedidos=null;render()">Fechar</button></p></div>`;}
  if(painelPedidos==='notas'){
    const entregues=grupos.entregue.pedidos;
    return `<div class="card" style="margin-bottom:14px"><h3>Gerar Notas em Lote</h3>
      <p class="small muted">Demonstração: aqui você seleciona os pedidos entregues do período para emitir a NFC-e em lote. A emissão fiscal real exige certificado digital, credenciamento na SEFAZ-RS e o emissor integrado ao backend.</p>
      ${entregues.length?entregues.map(p=>`<label class="linha" style="cursor:pointer"><span><input type="checkbox" checked style="width:auto"> Pedido #${p.id} · ${esc(p.cliente)} · ${p.canal}</span><strong>${fmt(p.total)}</strong></label>`).join('')
        :'<p class="muted">Nenhum pedido entregue no período selecionado.</p>'}
      <p style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
        <button class="btn btn-gold btn-sm" onclick="toast('Demonstração: emissão de NFC-e em lote entra na versão com backend e certificado')">Emitir notas selecionadas</button>
        <button class="btn btn-sm" onclick="painelPedidos=null;render()">Fechar</button></p></div>`;}
  if(painelPedidos==='mesas'){
    const total=DB.mesas.total||12;
    const ocupada=n=>DB.pedidos.find(p=>p.tipo==='balcao'&&!['entregue','cancelado'].includes(p.status)
      &&new RegExp('^mesa\\s*'+n+'\\b','i').test(p.cliente||''));
    return `<div class="card" style="margin-bottom:14px"><h3>Mesas</h3>
      <p class="small muted">Toque numa mesa livre para abrir a venda no caixa já identificada; mesa ocupada abre o pedido. (Salão em breve — hoje a operação é delivery.)</p>
      <div class="mesas-grid">${Array.from({length:total},(_,i)=>i+1).map(n=>{const p=ocupada(n);
        return `<button class="mesa ${p?'mesa-ocupada':''}" onclick="${p?'abrirPedido('+p.id+')':'abrirMesa('+n+')'}">
          <strong>Mesa ${n}</strong><small>${p?'Pedido #'+p.id+' · '+fmt(p.total):'Livre'}</small></button>`;}).join('')}</div>
      <p style="margin-top:12px"><button class="btn btn-sm" onclick="painelPedidos=null;render()">Fechar</button></p></div>`;}
  return '';}
function abrirMesa(n){mesaSelecionada=n;ir('pdv');
  const el=document.getElementById('pdv-cliente');if(el)el.value='Mesa '+n;
  toast('Mesa '+n+' selecionada no caixa');}
function buscaPedidosInput(el){
  buscaPedidos=el.value;const pos=el.selectionStart;render();
  const novo=document.getElementById('busca-pedidos');
  if(novo){novo.focus();try{novo.setSelectionRange(pos,pos);}catch(e){}}}
function telaPedidos(){
  const lista=filtrarPedidosKanban(DB.pedidos,
    {periodo:periodoPedidos,busca:buscaPedidos,canal:filtroCanal},Date.now());
  const grupos=agruparKanban(lista);
  const periodos=[['hoje','Hoje'],['ontem','Ontem'],['7dias','7 dias']];
  app().innerHTML=head('Gestor de Pedidos','Quadro de pedidos de todos os canais · arraste os cards entre as colunas (desktop) ou use o botão de avançar',
    `<button class="btn" onclick="painelPedidos=painelPedidos==='automatizar'?null:'automatizar';render()">⚡ Automatizar Pedidos</button>
     <button class="btn" onclick="painelPedidos=painelPedidos==='notas'?null:'notas';render()">Gerar Notas em Lote</button>
     <button class="btn" onclick="painelPedidos=painelPedidos==='mesas'?null:'mesas';render()">Mesas</button>
     <button class="btn" onclick="ir('config')">${canalBadge('iFood')}</button>
     <button class="btn btn-gold" onclick="ir('pdv')">+ NOVO PEDIDO</button>`)
  +`<div class="ped-toolbar">
      <div class="segmentos" role="tablist" aria-label="Período">
        ${periodos.map(([id,label])=>`<button class="${periodoPedidos===id?'ativo':''}" onclick="periodoPedidos='${id}';render()">${label}</button>`).join('')}
        <select aria-label="Mais períodos" onchange="if(this.value){periodoPedidos=this.value;render()}">
          <option value="" ${['hoje','ontem','7dias'].includes(periodoPedidos)?'selected':''}>Mais ▾</option>
          <option value="30dias" ${periodoPedidos==='30dias'?'selected':''}>30 dias</option>
          <option value="todos" ${periodoPedidos==='todos'?'selected':''}>Todos</option>
        </select>
      </div>
      <div class="search ped-busca"><input id="busca-pedidos" placeholder="Número, nome ou telefone"
        value="${esc(buscaPedidos)}" oninput="buscaPedidosInput(this)"></div>
      <button class="btn btn-sm" onclick="simularPedido()">Simular pedido chegando</button>
      <span class="muted small">${lista.length} pedido(s) no período · apps simulados nesta demo</span>
    </div>
    <div class="chips" style="margin-bottom:12px">${['Todos',...CANAIS].map(c=>
      `<button class="chip ${c===filtroCanal?'ativo':''}" onclick="filtroCanal='${c}';render()">${c}</button>`).join('')}</div>
    ${painelPedidosHTML(grupos)}
    <div class="kanban" aria-label="Quadro de pedidos">
      ${COLUNAS_KANBAN.map(c=>{const g=grupos[c.id];return `<section class="kan-col"
        ondragover="event.preventDefault();this.classList.add('drop-ativo')"
        ondragleave="this.classList.remove('drop-ativo')" ondrop="soltarPedido(event,'${c.id}')">
        <header class="kan-head" style="background:${c.cor}"><strong>${c.titulo}</strong>
          <small>Qtd: ${g.qtd} · Total: ${fmt(g.total)}</small></header>
        <div class="kan-cards">${g.pedidos.length?g.pedidos.map(cardPedido).join('')
          :'<div class="kan-vazio">▢<br>NENHUM PEDIDO</div>'}</div>
      </section>`;}).join('')}
    </div>
    <div class="ped-mobile">
      <div class="ped-abas" role="tablist" aria-label="Colunas de pedidos">
        ${COLUNAS_KANBAN.map(c=>`<button role="tab" class="${colunaMobile===c.id?'ativo':''}"
          style="--cor:${c.cor}" onclick="colunaMobile='${c.id}';render()">
          ${c.titulo}<span class="ped-aba-qtd">${grupos[c.id].qtd}</span></button>`).join('')}
      </div>
      <p class="small muted" style="margin:10px 2px">${grupos[colunaMobile].qtd} pedido(s) · Total ${fmt(grupos[colunaMobile].total)}</p>
      <div class="ped-lista">${grupos[colunaMobile].pedidos.length
        ?grupos[colunaMobile].pedidos.map(cardPedido).join('')
        :'<div class="card empty">NENHUM PEDIDO nesta coluna.</div>'}</div>
    </div>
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
  <p class="muted" style="margin-top:10px"><strong>Cliente:</strong> ${esc(p.cliente)} ${seloCompra(p,true)} · <strong>Tipo:</strong> ${p.tipo}
    · <strong>Pagamento:</strong> ${esc(p.pagamento)} · <strong>Recebido:</strong> ${hora(p.criado)} (há ${minutosDesde(p.criado)} min)</p>
  ${(()=>{const cli=p.clienteId?clientePorId(p.clienteId):null;if(!cli)return '';
    const st=statsCliente(cli),n=numeroDaCompra(p);
    return `<div class="aviso-cliente ${n===1?'aviso-novo':''}">
      ${n===1?'<strong>Primeira compra deste cliente!</strong> Capriche no atendimento e ofereça um cupom para a 2ª compra (fidelizar).'
        :`<strong>${rotuloCompra(n||st.compras)}.</strong> Histórico: ${st.compras} compra(s) · total gasto ${fmt(st.gasto)} · ticket médio ${fmt(st.ticket)}${st.primeira?' · cliente desde '+new Date(st.primeira).toLocaleDateString('pt-BR'):''}.`}
      ${cli.telefone?' · Tel. '+esc(cli.telefone):''}${cli.endereco?' · '+esc(cli.endereco):''}
      <button class="btn btn-sm" style="margin-left:8px" onclick="abrirCliente('${cli.id}')">Ver cliente</button></div>`;})()}
  ${p.obs?`<p><strong>Observações:</strong> ${esc(p.obs)}</p>`:''}
  ${p.itens.map(i=>`<div class="linha"><span>${i.q}x ${prod(i.pid).nome} <span class="muted small">(${fmt(precoItemPedido(p,i))} no ${p.canal})</span></span><span>${fmt(precoItemPedido(p,i)*i.q)}</span></div>`).join('')}
  <div class="linha"><span>Subtotal</span><span>${fmt(subtotalDe(p))}</span></div>
  ${descontoDe(p)?`<div class="linha"><span>Desconto${p.desconto?.cupom?' · cupom '+esc(p.desconto.cupom):''}${p.desconto?.motivo?' · '+esc(p.desconto.motivo):''} (${p.desconto?.tipo==='%'?p.desconto.valor+'%':fmt(p.desconto?.valor||0)})</span><span class="ok">− ${fmt(descontoDe(p))}</span></div>`:''}
  <div class="linha"><strong>Total (preço ${p.canal})</strong><strong>${fmt(p.total)}</strong></div>
  <h3 style="margin-top:14px">Pagamentos</h3>
  ${pagamentosDe(p).map(x=>`<div class="linha"><span>${esc(x.forma)}${x.forma==='Dinheiro'&&x.recebido&&x.recebido>x.valor?` <span class="muted small">(recebido ${fmt(x.recebido)} · troco ${fmt(x.recebido-x.valor)})</span>`:''}</span><span>${fmt(x.valor)}</span></div>`).join('')||'<p class="muted">Sem pagamento registrado.</p>'}
  ${(()=>{const v=validarPagamentos(p.total,pagamentosDe(p));return v.restante>0
    ?`<div class="linha"><span class="alerta">Falta receber</span><strong class="alerta">${fmt(v.restante)}</strong></div>
      <div class="toolbar"><select id="fecha-forma" aria-label="Forma de pagamento">${FORMAS_PAGAMENTO.map(f=>`<option>${f}</option>`).join('')}</select>
      <input id="fecha-valor" type="number" step="0.01" min="0" value="${v.restante.toFixed(2)}" style="width:120px" aria-label="Valor">
      <button class="btn btn-sm btn-gold" onclick="adicionarPagamentoPedido(${p.id})">Registrar pagamento</button></div>`
    :`<div class="linha"><span class="ok">Pagamento fechado</span><span class="ok">${fmt(v.pago)}${v.troco?' · troco '+fmt(v.troco):''}</span></div>`;})()}
  ${p.tipo==='delivery'?`<div class="toolbar"><label style="margin:0">Motoboy
    <select onchange="atribuirMotoboy(${p.id},this.value)" aria-label="Motoboy do pedido">
      <option value="">— sem motoboy —</option>
      ${DB.motoboys.filter(m=>m.ativo).map(m=>`<option value="${m.id}" ${p.motoboyId===m.id?'selected':''}>${esc(m.nome)}</option>`).join('')}</select></label>
    <span class="small muted">Taxa de entrega do pedido: ${fmt(p.taxaEntrega||0)}</span></div>`:''}
  ${comissaoCanal(p.canal)?`<div class="linha"><span>Comissão ${p.canal} (${pct(comissaoCanal(p.canal))})</span><span>− ${fmt(comissaoPedido(p))}</span></div><div class="linha"><span>Receita líquida</span><strong>${fmt(liquidoPedido(p))}</strong></div>`:''}
  <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">
    ${prox?`<button class="btn btn-gold" onclick="mudarStatus(${p.id},'${prox}')">Avançar para ${prox}</button>`:''}
    <button class="btn" onclick="imprimirComanda(${p.id})">Imprimir comanda</button>
    ${!['cancelado','entregue'].includes(p.status)?`<button class="btn btn-danger" onclick="mudarStatus(${p.id},'cancelado')">Cancelar pedido</button>`:''}
  </div></div>`;
}
function mudarStatus(id,st){const p=DB.pedidos.find(x=>x.id===id);if(st==='cancelado'&&p.status!=='cancelado')estornarInsumos(p);p.status=st;salvar();toast(`Pedido #${id} agora está: ${st}`);render();}
function simularPedido(){
  const canais=['iFood','99Food','Keeta','WhatsApp'].filter(c=>DB.config.canais[c]);
  const canal=canais[Math.floor(Math.random()*canais.length)]||'iFood';
  const itens=[{pid:CARDAPIO[Math.floor(Math.random()*12)].id,q:1},{pid:'refri-lata',q:1}];
  // alterna: cliente novo do app (identificador do canal) e cliente já conhecido
  const conhecidos=DB.clientes.filter(c=>c.canalIds&&c.canalIds[canal]);
  let pedido;
  if(conhecidos.length&&Math.random()<0.5){
    const cli=conhecidos[Math.floor(Math.random()*conhecidos.length)];
    pedido=novoPedido(canal,cli.nome,itens,'Pago online ('+canal+')','delivery','',
      {canalClienteId:cli.canalIds[canal]}).pedido;
  }else{
    const nomes=['Beatriz','Thiago','Camila','Rodrigo','Larissa','Felipe'];
    const nome=nomes[Math.floor(Math.random()*nomes.length)]+' (demo)';
    pedido=novoPedido(canal,nome,itens,'Pago online ('+canal+')','delivery','',
      {canalClienteId:canal.toLowerCase()+'-demo-'+(++seq)}).pedido;
  }
  pedidoAberto=pedido.id;if(tela!=='pedidos')tela='pedidos';montarMenu();render();
  toast(`Novo pedido #${pedido.id} pelo ${canal} — ${rotuloCompra(pedido.numeroCompra||1)} (simulação)`);
}
function imprimirComanda(id){
  const p=DB.pedidos.find(x=>x.id===id);
  document.getElementById('comanda-print').innerHTML=`
   <h2>SEU BURGUER</h2><div style="text-align:center">Você merece o extraordinário<br>Rua Tuiuti, 2083 — Santa Maria/RS<br>(55) 99170-1028</div><hr>
   <div><strong>PEDIDO #${p.id}</strong> — ${p.canal}<br>${new Date(p.criado).toLocaleString('pt-BR')}<br>
   Cliente: ${esc(p.cliente)}${numeroDaCompra(p)?' — '+rotuloCompra(numeroDaCompra(p)).toUpperCase():''}<br>Tipo: ${p.tipo}</div><hr>
   ${p.itens.map(i=>`<div>${i.q}x ${prod(i.pid).nome} (${fmt(precoItemPedido(p,i))}) .... ${fmt(precoItemPedido(p,i)*i.q)}</div>`).join('')}
   ${p.obs?`<hr><div>OBS: ${esc(p.obs)}</div>`:''}<hr>
   <div>Subtotal: ${fmt(subtotalDe(p))}${descontoDe(p)?`<br>Desconto${p.desconto?.cupom?' ('+esc(p.desconto.cupom)+')':''}${p.desconto?.motivo?' — '+esc(p.desconto.motivo):''}: -${fmt(descontoDe(p))}`:''}
   <br><strong>TOTAL (${p.canal}): ${fmt(p.total)}</strong>
   ${pagamentosDe(p).map(x=>`<br>${esc(x.forma)}: ${fmt(x.valor)}${x.forma==='Dinheiro'&&x.recebido&&x.recebido>x.valor?` (recebido ${fmt(x.recebido)} · troco ${fmt(x.recebido-x.valor)})`:''}`).join('')}
   ${validarPagamentos(p.total,pagamentosDe(p)).restante>0?`<br><strong>FALTA RECEBER: ${fmt(validarPagamentos(p.total,pagamentosDe(p)).restante)}</strong>`:''}
   ${p.motoboyId?`<br>Motoboy: ${esc(DB.motoboys.find(m=>m.id===p.motoboyId)?.nome||'')}`:''}</div><hr>
   <div style="text-align:center">Obrigado pela preferência!</div>`;
  document.body.className='print-comanda';window.print();document.body.className='';
}
function imprimirRelatorio(){document.body.className='print-relatorio';window.print();document.body.className='';}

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
        <p style="margin:2px 0 10px">${canalBadge(p.canal)} ${statusBadge(p.status)} <span class="small">${esc(p.cliente)} · ${p.tipo}</span> ${seloCompra(p)}</p>
        ${p.itens.map(i=>`<div class="kds-item">${i.q}x ${prod(i.pid).nome}</div>`).join('')}
        ${p.obs?`<div class="kds-obs">OBS: ${esc(p.obs)}</div>`:''}
        <div style="display:flex;gap:8px;margin-top:14px">
          <button class="btn btn-gold" style="flex:1" onclick="mudarStatus(${p.id},'${prox}')">${p.status==='novo'?'Começar preparo':'Marcar pronto'}</button>
          <button class="btn" onclick="imprimirComanda(${p.id})">Comanda</button>
        </div></article>`;}).join('')}</div>`
    :'<div class="card empty">Nenhum pedido na cozinha agora. Bom trabalho, equipe!</div>');
}

// ---------- PDV / cardápio digital ----------
function gradeProdutos(carrinho,fn,canal='Balcão'){
  const q=buscaGlobal.trim().toLowerCase();
  const cats=[...new Set(CARDAPIO.map(p=>p.cat))];
  return cats.map(cat=>{
    const itens=CARDAPIO.filter(p=>p.cat===cat&&(!q||p.nome.toLowerCase().includes(q)));
    if(!itens.length)return '';
    return `<h2 class="cat-title">${cat}</h2><div class="produtos">
    ${itens.map(p=>`<div class="produto"><h4>${esc(p.nome)}${origemDe(p)?` <span class="badge ch-ifood" title="Preço/item importado do iFood em ${IFOOD_IMPORT.data}">iFood</span>`:''}</h4><p>${esc(p.desc)}</p>
      <div class="row"><span class="preco">${fmt(precoCanal(p,canal))}</span>
      ${carrinho[p.id]?`<span class="qty"><button onclick="${fn}('${p.id}',-1)" aria-label="Diminuir">−</button>${carrinho[p.id]}<button onclick="${fn}('${p.id}',1)" aria-label="Aumentar">+</button></span>`
        :`<button class="btn btn-sm btn-gold" onclick="${fn}('${p.id}',1)">Adicionar</button>`}
      </div></div>`).join('')}</div>`;}).join('')||'<div class="card empty">Nenhum produto encontrado na busca.</div>';
}
function resumoCarrinho(carrinho,canal='Balcão'){
  const itens=Object.entries(carrinho).filter(([,q])=>q>0);
  const total=itens.reduce((s,[id,q])=>s+precoCanal(prod(id),canal)*q,0);
  return {itens:itens.map(([pid,q])=>({pid,q})),total,
    html:itens.length?itens.map(([id,q])=>`<div class="linha"><span>${q}x ${prod(id).nome}</span><span>${fmt(precoCanal(prod(id),canal)*q)}</span></div>`).join('')
      +`<div class="linha"><strong>Total (${canal})</strong><strong>${fmt(total)}</strong></div>`:'<p class="muted">Carrinho vazio. Adicione itens ao lado.</p>'};
}
function addPDV(id,d){carrinhoPDV[id]=Math.max(0,(carrinhoPDV[id]||0)+d);render();}
// estado do caixa: desconto + pagamentos parciais
let pdvDesconto={tipo:'%',valor:0,motivo:''},pdvPagamentos=[],pdvClienteId='';
function pdvTotais(){
  const r=resumoCarrinho(carrinhoPDV);
  const descontoValor=calcularDesconto(r.total,pdvDesconto);
  const total=arred(r.total-descontoValor);
  return {r,subtotal:r.total,descontoValor,total,val:validarPagamentos(total,pdvPagamentos)};}
function pdvSetDesconto(campo,valor){
  pdvDesconto[campo]=campo==='valor'?Math.max(0,parseFloat(String(valor).replace(',','.'))||0):valor;render();}
function pdvAddPagamento(){
  const forma=document.getElementById('pdv-forma').value;
  const {total,val}=pdvTotais();
  let valor=parseFloat(document.getElementById('pdv-valor').value.replace(',','.'))||0;
  const recebidoEl=document.getElementById('pdv-recebido');
  const recebido=recebidoEl?parseFloat(recebidoEl.value.replace(',','.'))||0:0;
  if(valor<=0){toast('Informe o valor do pagamento');return;}
  // dinheiro acima do restante vira troco: registra só o que falta como valor
  const pag={forma,valor:arred(Math.min(valor,Math.max(val.restante,0)||valor))};
  if(forma==='Dinheiro')pag.recebido=arred(Math.max(recebido||valor,pag.valor));
  pdvPagamentos.push(pag);render();}
function pdvRemoverPagamento(i){pdvPagamentos.splice(i,1);render();}
function pdvPagarTotal(forma){
  const {total}=pdvTotais();pdvPagamentos=[{forma,valor:total}];render();}
function telaPDV(){
  const {r,subtotal,descontoValor,total,val}=pdvTotais();
  const cli=DB.clientes.find(c=>c.id===pdvClienteId);
  app().innerHTML=head('Caixa / PDV','Venda no balcão com desconto e pagamento dividido — fechar gera pedido, comanda e baixa de insumos')
  +`<div class="layout2"><div>${gradeProdutos(carrinhoPDV,'addPDV')}</div>
  <div class="card carrinho"><h3>Venda atual</h3>${r.html}
    <label>Cliente / mesa<input id="pdv-cliente" placeholder="Ex.: Mesa 3"></label>
    <label>Fidelidade (opcional)<select onchange="pdvClienteId=this.value;render()" aria-label="Cliente fidelidade">
      <option value="">— sem cliente —</option>
      ${DB.clientes.map(c=>`<option value="${c.id}" ${pdvClienteId===c.id?'selected':''}>${esc(c.nome)} · ${c.pontos} pontos</option>`).join('')}</select></label>
    ${cli?`<p class="small muted">${rotuloCompra(proximaCompra(cli))} deste cliente · ${statsCliente(cli).compras} compra(s) anteriores · ticket médio ${fmt(statsCliente(cli).ticket)}</p><p class="small muted">Saldo: <strong>${cli.pontos} pontos</strong> · resgate de ${DB.fidelidade.pontosResgate} pontos = ${fmt(DB.fidelidade.valorResgate)} de desconto · esta venda gera ${Math.floor(total*DB.fidelidade.pontosPorReal)} pontos</p>
    ${cli.pontos>=DB.fidelidade.pontosResgate?`<button class="btn btn-sm" onclick="pdvDesconto={tipo:'R$',valor:${DB.fidelidade.valorResgate},motivo:'Resgate fidelidade (${DB.fidelidade.pontosResgate} pontos)'};render()">Usar ${DB.fidelidade.pontosResgate} pontos (−${fmt(DB.fidelidade.valorResgate)})</button>`:''}`:''}
    <h3 style="margin-top:16px">Desconto</h3>
    <div class="form-grid">
      <label>Tipo<select onchange="pdvSetDesconto('tipo',this.value)" aria-label="Tipo de desconto">
        <option value="%" ${pdvDesconto.tipo==='%'?'selected':''}>% (porcentagem)</option>
        <option value="R$" ${pdvDesconto.tipo==='R$'?'selected':''}>R$ (valor fixo)</option></select></label>
      <label>Valor<input type="number" step="0.01" min="0" value="${pdvDesconto.valor||''}" placeholder="0"
        onchange="pdvSetDesconto('valor',this.value)" aria-label="Valor do desconto"></label>
    </div>
    <label>Motivo do desconto (opcional)<input value="${esc(pdvDesconto.motivo||'')}" placeholder="Ex.: cliente fiel, cortesia, resgate de pontos"
      onchange="pdvSetDesconto('motivo',this.value)"></label>
    <div class="linha"><span>Subtotal</span><span>${fmt(subtotal)}</span></div>
    ${descontoValor?`<div class="linha"><span>Desconto (${pdvDesconto.tipo==='%'?pdvDesconto.valor+'%':fmt(pdvDesconto.valor)})</span><span class="ok">− ${fmt(descontoValor)}</span></div>`:''}
    <div class="linha"><strong>Total a receber</strong><strong>${fmt(total)}</strong></div>
    <h3 style="margin-top:16px">Pagamento (pode dividir em várias formas)</h3>
    ${pdvPagamentos.map((x,i)=>`<div class="linha"><span>${esc(x.forma)}${x.forma==='Dinheiro'&&x.recebido>x.valor?` <span class="muted small">(recebido ${fmt(x.recebido)} · troco ${fmt(x.recebido-x.valor)})</span>`:''}</span>
      <span>${fmt(x.valor)} <button class="btn btn-sm" onclick="pdvRemoverPagamento(${i})" aria-label="Remover pagamento">×</button></span></div>`).join('')||'<p class="muted small">Nenhum pagamento adicionado. Adicione um ou mais até fechar o total — ou use um atalho abaixo.</p>'}
    <div class="linha"><span>Pago</span><span>${fmt(val.pago)}</span></div>
    <div class="linha"><span>${val.restante>0?'Falta receber':'Troco'}</span>
      <strong class="${val.restante>0?'alerta':'ok'}">${fmt(val.restante>0?val.restante:val.troco)}</strong></div>
    <div class="form-grid">
      <label>Forma<select id="pdv-forma" onchange="render()" aria-label="Forma de pagamento">
        ${FORMAS_PAGAMENTO.map(f=>`<option ${f===(window._pdvForma||'Dinheiro')?'selected':''}>${f}</option>`).join('')}</select></label>
      <label>Valor (R$)<input id="pdv-valor" type="number" step="0.01" min="0" value="${val.restante>0?val.restante.toFixed(2):''}" aria-label="Valor do pagamento"></label>
    </div>
    <label>Recebido em dinheiro (para troco)<input id="pdv-recebido" type="number" step="0.01" min="0" placeholder="Ex.: 100" aria-label="Valor recebido em dinheiro"></label>
    <p style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
      <button class="btn btn-sm" onclick="window._pdvForma=document.getElementById('pdv-forma').value;pdvAddPagamento()">+ Adicionar pagamento</button>
      ${['Dinheiro','Pix','Cartão crédito'].map(f=>`<button class="btn btn-sm" onclick="pdvPagarTotal('${f}')">Tudo no ${f==='Dinheiro'?'dinheiro':f}</button>`).join('')}
    </p>
    ${val.erro&&pdvPagamentos.length?`<p class="small alerta">${val.erro}</p>`:''}
    <button class="btn btn-gold btn-block" ${r.itens.length&&val.ok?'':'disabled'} onclick="fecharPDV()">Fechar venda e imprimir comanda</button>
    ${r.itens.length&&!val.ok?'<p class="small muted">Complete o pagamento (pode ser dividido em várias formas) para fechar a venda.</p>':''}
  </div></div>`;
  const sel=document.getElementById('pdv-forma');
  if(sel)sel.addEventListener('change',()=>{window._pdvForma=sel.value;});
}
function fecharPDV(){
  const {r,total,val}=pdvTotais();
  if(!val.ok){toast(val.erro||'Pagamento incompleto');return;}
  const cliente=document.getElementById('pdv-cliente').value||'Balcão';
  const usaPontos=pdvDesconto.motivo&&pdvDesconto.motivo.includes('Resgate fidelidade')?DB.fidelidade.pontosResgate:0;
  const {pedido,faltas}=novoPedido('Balcão',cliente,r.itens,'','balcao','',
    {desconto:pdvDesconto.valor>0?{...pdvDesconto}:null,pagamentos:pdvPagamentos,
     clienteId:pdvClienteId||null,pontosUsados:usaPontos});
  pedido.status='preparando';salvar();
  carrinhoPDV={};pdvPagamentos=[];pdvDesconto={tipo:'%',valor:0,motivo:''};pedidoAberto=pedido.id;
  imprimirComanda(pedido.id);ir('pedidos');
  toast(faltas.length?'Venda fechada. Insumos abaixo do mínimo: '+faltas.join(', '):'Venda fechada e enviada para a cozinha');
}
function addDigital(id,d){carrinhoDigital[id]=Math.max(0,(carrinhoDigital[id]||0)+d);render();}
function telaCardapio(){
  const r=resumoCarrinho(carrinhoDigital,'Cardápio Digital');
  app().innerHTML=head('Cardápio Digital','Reabertura 05/01/2027 · delivery e retirada · 11h às 23h · Rua Tuiuti, 2083',
    `<button class="btn" onclick="importarIfood()">Importar do iFood</button>`)
  +(DB.ifood&&DB.ifood.aplicado?`<div class="card" style="margin-bottom:14px"><strong>Preço por canal ativo:</strong> <span class="small muted">aqui valem os preços próprios (balcão/cardápio digital). Os preços do iFood (captura de ${IFOOD_IMPORT.data}) ficam na coluna iFood em Preços por canal, sem sobrescrever o balcão.</span></div>`:'')
  +(!DB.config.lojaAberta?'<div class="card" style="border-color:#ead9a0;background:var(--gold-soft);margin-bottom:14px"><strong>Loja fechada no momento.</strong> Você pode ver o cardápio e voltar no horário de funcionamento.</div>':'')
  +`<div class="layout2"><div>${gradeProdutos(carrinhoDigital,'addDigital','Cardápio Digital')}</div>
  <div class="card carrinho"><h3>Seu pedido</h3>${r.html}
    <label>Seu nome<input id="dig-nome" placeholder="Nome"></label>
    <label>Como quer receber?<select id="dig-tipo">
      ${DB.config.delivery?'<option value="delivery">Delivery</option>':''}
      ${DB.config.retirada?'<option value="retirada">Retirada no local</option>':''}</select></label>
    <label>Endereço (se delivery)<input id="dig-end" placeholder="Rua, número, bairro"></label>
    <label>Pagamento<select id="dig-pag"><option>Pix</option><option>Cartão crédito</option><option>Cartão débito</option><option>Vale-refeição/alimentação</option><option>Dinheiro</option></select></label>
    <label>Cupom de desconto<input id="dig-cupom" placeholder="Ex.: VOLTEI10"></label>
    <p class="small muted">Cupons ativos: ${DB.cupons.filter(c=>c.ativo).map(c=>'<strong>'+esc(c.codigo)+'</strong> ('+(c.tipo==='%'?c.valor+'%':fmt(c.valor))+' off)').join(' · ')||'nenhum'}</p>
    <label>Telefone (identifica você e acumula pontos)<input id="dig-tel" placeholder="Ex.: 55999990003"></label>
    <button class="btn btn-gold btn-block" ${r.itens.length?'':'disabled'} onclick="finalizarDigital()">Finalizar pedido</button>
    <p class="small muted">Demo: pagamento online real exige gateway (ver plano). O pedido cai na fila e gera confirmação no WhatsApp.</p>
  </div></div>`;
}
function finalizarDigital(){
  const r=resumoCarrinho(carrinhoDigital,'Cardápio Digital');
  const nome=document.getElementById('dig-nome').value||'Cliente (cardápio digital)';
  const tipo=document.getElementById('dig-tipo').value;
  const end=document.getElementById('dig-end').value;
  const pag=document.getElementById('dig-pag').value;
  const codigo=document.getElementById('dig-cupom').value.trim().toUpperCase();
  const tel=(document.getElementById('dig-tel')?.value||'').replace(/\D/g,'');
  const cupom=codigo?DB.cupons.find(c=>c.codigo===codigo&&c.ativo
    &&(!c.validade||c.validade>=new Date().toISOString().slice(0,10))):null;
  if(codigo&&!cupom){toast('Cupom inválido ou vencido: '+codigo);return;}
  let cli=tel?DB.clientes.find(c=>c.telefone.replace(/\D/g,'')===tel):null;
  if(tel&&!cli){cli={id:'cli-'+(++seq),nome,telefone:tel,pontos:0};DB.clientes.push(cli);}
  const desconto=cupom?{tipo:cupom.tipo,valor:cupom.valor,cupom:cupom.codigo,motivo:cupom.descricao||'Cupom '+cupom.codigo}:null;
  const obs=[end&&tipo==='delivery'?'Endereço: '+end:'',cupom?`Cupom ${cupom.codigo}`:''].filter(Boolean).join(' · ');
  const {pedido}=novoPedido('Cardápio Digital',nome,r.itens,pag,tipo,obs,
    {desconto,clienteId:cli?cli.id:null,telefone:tel,endereco:end});
  carrinhoDigital={};pedidoAberto=pedido.id;
  const texto=encodeURIComponent(`Olá, Seu Burguer! Fiz o pedido #${pedido.id} pelo cardápio digital (${fmt(pedido.total)}). Pode confirmar?`);
  app().innerHTML=`<div class="card empty" style="padding:48px">
    <h1>Pedido #${pedido.id} recebido</h1>
    ${pedido.descontoValor?`<p>Subtotal ${fmt(pedido.subtotal)} · desconto do cupom ${esc(codigo)}: <span class="ok">− ${fmt(pedido.descontoValor)}</span></p>`:''}
    <p>Total: <strong>${fmt(pedido.total)}</strong> · Pagamento: ${esc(pag)} · ${tipo}</p>
    ${pedido.numeroCompra?`<p>${pedido.numeroCompra===1?'Seja bem-vindo(a) ao Seu Burguer — é a sua <strong>1ª compra</strong> com a gente!':`É a sua <strong>${pedido.numeroCompra}ª compra</strong> com a gente. Obrigado pela preferência!`}</p>`:''}
    ${cli?`<p class="small muted">Fidelidade: +${pedido.pontosGanhos} pontos · saldo ${cli.pontos} pontos</p>`:''}
    <p style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px">
      <a class="btn btn-gold" target="_blank" rel="noopener" href="https://wa.me/5555991701028?text=${texto}">Confirmar no WhatsApp</a>
      <button class="btn" onclick="ir('pedidos')">Ver na fila de pedidos</button></p></div>`;
}

// ---------- estoque / insumos ----------
function telaEstoque(){
  const q=buscaGlobal.trim().toLowerCase();
  const produtos=CARDAPIO.filter(p=>!q||p.nome.toLowerCase().includes(q)).map(p=>{
    let pode=Infinity;
    Object.entries(fichaDe(p)).forEach(([ins,qt])=>{if(DB.insumos[ins])pode=Math.min(pode,Math.floor(DB.insumos[ins].qtd/qt));});
    return {...p,pode:pode===Infinity?0:pode};});
  const produtosEstoque=Object.values(DB.produtosEstoque||{}).filter(p=>!q||p.nome.toLowerCase().includes(q));
  app().innerHTML=head('Estoque de produtos','Quantas unidades de cada item dá para produzir com os insumos atuais (ficha técnica) e produtos de revenda em estoque',
    `<button class="btn btn-gold" onclick="ir('importacao')">Importar em massa (XML/planilha)</button>`)
  +`<div class="table-wrap"><table><thead><tr><th>Produto</th><th>Categoria</th><th>Preço</th><th>Dá para fazer</th><th>Status</th></tr></thead><tbody>
  ${produtos.map(p=>`<tr><td><strong>${esc(p.nome)}</strong></td><td>${esc(p.cat)}</td><td>${fmt(precoDe(p))}</td><td><strong>${p.pode}</strong></td>
    <td>${p.pode===0?'<span class="alerta">Esgotado</span>':p.pode<10?'<span class="warn">Acabando</span>':'<span class="ok">OK</span>'}</td></tr>`).join('')}
  </tbody></table></div>
  <h2>Produtos de estoque (revenda)</h2>
  ${produtosEstoque.length?`<div class="table-wrap"><table><thead><tr><th>Produto</th><th>Estoque</th><th>Mínimo</th><th>Custo compra</th><th>Preço venda</th><th>Margem</th><th>Valor em estoque</th><th>Fornecedor</th><th>Status</th></tr></thead><tbody>
  ${produtosEstoque.map(p=>{const m=margemVenda(p.custo,p.precoVenda);return `<tr><td><strong>${esc(p.nome)}</strong>${p.codigoBarras?'<div class="small muted">EAN '+esc(p.codigoBarras)+'</div>':''}</td>
    <td><strong>${p.qtd}</strong> ${esc(p.un)}</td><td>${p.min||0} ${esc(p.un)}</td><td>${fmt(p.custo)}</td>
    <td>${p.precoVenda?fmt(p.precoVenda):'—'}</td><td>${m==null?'—':'<strong class="'+(m<0?'alerta':m<30?'warn':'ok')+'">'+pct(m)+'</strong>'}</td>
    <td>${fmt(p.qtd*p.custo)}</td><td>${esc(p.fornecedor||'—')}</td>
    <td>${p.qtd<(p.min||0)?'<span class="alerta">Repor</span>':'<span class="ok">OK</span>'}</td></tr>`;}).join('')}
  </tbody></table></div>`:'<div class="card empty">Nenhum produto de revenda ainda. Importe pela tela Importação em massa (XML da NF-e ou planilha) marcando o destino "Produto de estoque".</div>'}`;
}
let mostrarFormInsumo=false;
function telaInsumos(){
  const q=buscaGlobal.trim().toLowerCase();
  const lista=Object.values(DB.insumos).filter(i=>!q||i.nome.toLowerCase().includes(q)||(i.fornecedor||'').toLowerCase().includes(q));
  const valor=Object.values(DB.insumos).reduce((s,i)=>s+i.qtd*i.custo,0);
  const alertas=Object.values(DB.insumos).filter(i=>i.qtd<i.min);
  const movs=DB.movimentacoes.slice(0,30);
  app().innerHTML=head('Insumos e estoque','Cadastro completo, movimentações e baixa automática a cada venda (ficha técnica)',
    `<button class="btn btn-gold" onclick="mostrarFormInsumo=!mostrarFormInsumo;render()">${mostrarFormInsumo?'Fechar cadastro':'+ Novo insumo'}</button>
     <button class="btn btn-green" onclick="ir('importacao')">Importar em massa</button>
     <button class="btn" onclick="exportarInsumosCSV()">Exportar CSV</button>
     <button class="btn" onclick="imprimirRelatorio()">Imprimir</button>`)
  +`<div class="grid">
    ${kpiCard(fmt(valor),'Valor total em estoque')}
    ${kpiCard(Object.keys(DB.insumos).length,'Insumos cadastrados')}
    ${kpiCard(`<span style="color:${alertas.length?'var(--danger)':'var(--ok)'}">${alertas.length}</span>`,'Abaixo do estoque mínimo')}
    ${kpiCard(DB.movimentacoes.length,'Movimentações registradas')}
  </div>
  ${alertas.length?`<div class="card" style="margin-top:14px;border-color:#f0c9c6"><strong class="alerta">Repor:</strong> ${alertas.map(i=>`${esc(i.nome)} (${i.qtd} ${esc(i.un)} · mín. ${i.min})`).join(' · ')}</div>`:''}
  ${mostrarFormInsumo?`<div class="card" style="margin-top:14px"><h3>Cadastrar insumo</h3>
    <div class="form-grid">
      <label>Nome<input id="ins-nome" placeholder="Ex.: Queijo coalho"></label>
      <label>Unidade<select id="ins-un"><option>un</option><option>g</option><option>kg</option><option>ml</option><option>L</option></select></label>
      <label>Custo unitário (R$)<input id="ins-custo" type="number" step="0.001" min="0" placeholder="0,00"></label>
      <label>Estoque inicial<input id="ins-qtd" type="number" step="any" min="0" value="0"></label>
      <label>Estoque mínimo<input id="ins-min" type="number" step="any" min="0" value="0"></label>
      <label>Fornecedor (opcional)<input id="ins-forn" placeholder="Ex.: Distribuidora X"></label>
    </div>
    <button class="btn btn-gold" style="margin-top:12px" onclick="cadastrarInsumo()">Salvar insumo</button></div>`:''}
  <div class="table-wrap" style="margin-top:16px"><table><thead><tr>
    <th>Insumo</th><th>Nível</th><th>Estoque</th><th>Mínimo</th><th>Custo unit. (editável)</th><th>Valor em estoque</th><th>Fornecedor</th><th>Status</th><th>Movimentar</th></tr></thead><tbody>
  ${lista.map(i=>{const pctN=Math.max(0,Math.min(100,i.min?i.qtd/(i.min*3)*100:100));return `<tr>
    <td><strong>${esc(i.nome)}</strong></td>
    <td><div class="progress"><div class="${i.qtd<i.min?'low':''}" style="width:${pctN}%"></div></div></td>
    <td><strong>${i.qtd}</strong> ${esc(i.un)}</td>
    <td><input class="input-mini" type="number" step="any" min="0" value="${i.min}" onchange="editarInsumo('${i.id}','min',this.value)" aria-label="Estoque mínimo de ${esc(i.nome)}"> ${esc(i.un)}</td>
    <td>R$ <input class="input-mini" type="number" step="0.001" min="0" value="${i.custo}" onchange="editarInsumo('${i.id}','custo',this.value)" aria-label="Custo unitário de ${esc(i.nome)}">/${esc(i.un)}</td>
    <td>${fmt(i.qtd*i.custo)}</td>
    <td><input class="input-forn" value="${esc(i.fornecedor||'')}" placeholder="—" onchange="editarInsumo('${i.id}','fornecedor',this.value)" aria-label="Fornecedor de ${esc(i.nome)}"></td>
    <td>${i.qtd<i.min?'<span class="alerta">Repor</span>':'<span class="ok">OK</span>'}</td>
    <td style="white-space:nowrap">
      <button class="btn btn-sm" onclick="movimentarInsumo('${i.id}','entrada')">+ Entrada</button>
      <button class="btn btn-sm" onclick="movimentarInsumo('${i.id}','saida')">− Saída</button>
      <button class="btn btn-sm" onclick="movimentarInsumo('${i.id}','ajuste')">Ajuste</button></td></tr>`;}).join('')}
  </tbody></table></div>
  <p class="small muted" style="margin-top:10px">Editar o <strong>custo unitário</strong> recalcula na hora o custo e o CMV de todos os pratos em <a href="#" onclick="ir('custos');return false">Custos &amp; CMV</a>. Custos atuais são estimativas da demonstração — troque pelos valores reais das notas de compra.</p>
  <h2>Histórico de movimentações</h2>
  <div class="table-wrap"><table><thead><tr><th>Data/hora</th><th>Insumo</th><th>Tipo</th><th>Quantidade</th><th>Saldo após</th><th>Motivo</th></tr></thead><tbody>
  ${movs.map(m=>`<tr><td>${new Date(m.data).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}</td>
    <td>${esc((DB.insumos[m.insumoId]||DB.produtosEstoque?.[m.insumoId])?.nome||m.insumoId)}</td><td>${esc(m.tipo)}</td>
    <td class="${m.qtd<0?'alerta':'ok'}">${m.qtd>0?'+':''}${m.qtd} ${(DB.insumos[m.insumoId]||DB.produtosEstoque?.[m.insumoId])?.un||''}</td>
    <td>${m.saldo??'—'}</td><td class="small">${esc(m.motivo||'')}</td></tr>`).join('')||'<tr><td colspan="6">Sem movimentações ainda.</td></tr>'}
  </tbody></table></div>`;
}
function cadastrarInsumo(){
  const nome=document.getElementById('ins-nome').value.trim();
  if(!nome){toast('Informe o nome do insumo');return;}
  const id='ins-'+nome.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-')+'-'+(++seq);
  DB.insumos[id]={id,nome,un:document.getElementById('ins-un').value,
    custo:parseFloat(document.getElementById('ins-custo').value)||0,
    qtd:parseFloat(document.getElementById('ins-qtd').value)||0,
    min:parseFloat(document.getElementById('ins-min').value)||0,
    fornecedor:document.getElementById('ins-forn').value.trim()};
  registrarMov(id,'cadastro',DB.insumos[id].qtd,'Cadastro de insumo');
  mostrarFormInsumo=false;salvar();toast('Insumo cadastrado: '+nome);render();
}
function editarInsumo(id,campo,valor){
  const i=DB.insumos[id];
  if(campo==='fornecedor')i.fornecedor=valor.trim();
  else i[campo]=Math.max(0,parseFloat(String(valor).replace(',','.'))||0);
  salvar();toast(campo==='custo'?`Custo de ${esc(i.nome)} atualizado — CMV recalculado`:'Insumo atualizado');render();
}
function movimentarInsumo(id,tipo){
  const i=DB.insumos[id];
  const rotulo={entrada:'Entrada (compra/reposição)',saida:'Saída (perda/uso manual)',ajuste:'Ajuste de inventário (novo saldo)'}[tipo];
  const v=prompt(`${rotulo} — ${esc(i.nome)} (saldo atual: ${i.qtd} ${esc(i.un)}). Quantidade:`);
  const n=parseFloat((v||'').replace(',','.'));
  if(isNaN(n)||n<0)return;
  const motivo=prompt('Motivo (opcional):')||rotulo;
  let delta;
  if(tipo==='entrada'){delta=n;i.qtd+=n;}
  else if(tipo==='saida'){delta=-n;i.qtd-=n;}
  else{delta=n-i.qtd;i.qtd=n;}
  i.qtd=Math.round(i.qtd*100)/100;
  registrarMov(id,tipo==='ajuste'?'ajuste de inventário':tipo==='entrada'?'entrada manual':'saída manual',Math.round(delta*100)/100,motivo);
  salvar();toast(`Movimentação registrada: ${esc(i.nome)} agora tem ${i.qtd} ${esc(i.un)}`);render();
}
function baixarCSV(nome,linhas){
  const csv=linhas.map(l=>l.map(c=>`"${String(c).replace(/"/g,'""')}"`).join(';')).join('\n');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'}));
  a.download=nome;a.click();URL.revokeObjectURL(a.href);toast('CSV exportado: '+nome);
}
function exportarInsumosCSV(){
  baixarCSV('insumos-seu-burguer.csv',[['Insumo','Quantidade','Unidade','Mínimo','Custo unitário','Valor em estoque','Fornecedor'],
    ...Object.values(DB.insumos).map(i=>[i.nome,i.qtd,i.un,i.min,i.custo.toFixed(3).replace('.',','),(i.qtd*i.custo).toFixed(2).replace('.',','),i.fornecedor||''])]);
}


// ---------- importação em massa: NF-e (XML), planilha (CSV/XLSX), manual ----------
// Pedido do Renato (30/12/2026): cadastro em massa de estoque e insumos a
// partir do XML da nota fiscal ou de planilha, já com custo de compra e
// preço de venda. Tudo é lido no navegador; nada sai do aparelho (demo).

// === lógica pura: importação em massa (testada em Node) ===
const IMP_LIMITE_ARQUIVO=5*1024*1024; // 5 MB
const IMP_LIMITE_LINHAS=2000;
function parseNumeroBR(v){
  if(typeof v==='number')return isFinite(v)?v:NaN;
  let s=String(v??'').trim().replace(/R\$\s*/i,'').replace(/\s/g,'');
  if(!s)return NaN;
  if(s.includes(',')&&s.includes('.'))s=s.replace(/\./g,'').replace(',','.');
  else if(s.includes(','))s=s.replace(',','.');
  const n=Number(s);return isFinite(n)?n:NaN;}
const normalizarTexto=s=>String(s??'').toLowerCase().normalize('NFD')
  .replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
function normalizarUnidade(u){
  const s=String(u??'').trim().toLowerCase().replace(/\.$/,'');
  const mapa={un:'un',und:'un',unid:'un',unidade:'un',pc:'un',pç:'un',peca:'un','peça':'un',
    kg:'kg',kilo:'kg',quilo:'kg',g:'g',gr:'g',grama:'g',gramas:'g',mg:'mg',
    l:'L',lt:'L',litro:'L',litros:'L',ml:'ml',cx:'cx',caixa:'cx',pct:'pct',pacote:'pct',
    dz:'dz',duzia:'dz','dúzia':'dz',fd:'fd',fardo:'fd',sc:'sc',saco:'sc'};
  return mapa[s]||s||'un';}
// Converte quantidade/custo entre unidades compatíveis (kg<->g, L<->ml).
// Retorna null se não souber converter.
function converterUnidade(qtd,custo,de,para){
  const a=normalizarUnidade(de),b=normalizarUnidade(para);
  if(a===b)return{qtd,custo};
  const fatores={'kg>g':1000,'g>kg':0.001,'kg>mg':1e6,'mg>kg':1e-6,'g>mg':1000,'mg>g':0.001,
    'L>ml':1000,'ml>L':0.001,'dz>un':12,'un>dz':1/12};
  const f=fatores[a+'>'+b];if(!f)return null;
  return{qtd:Math.round(qtd*f*10000)/10000,custo:f?custo/f:custo};}
const margemVenda=(custo,venda)=>venda>0?Math.round((venda-custo)/venda*1000)/10:null;
function custoMedioPonderado(qtdAtual,custoAtual,qtdNova,custoNovo){
  const total=qtdAtual+qtdNova;
  if(!(total>0))return custoNovo;
  return Math.round(((qtdAtual*custoAtual+qtdNova*custoNovo)/total)*1e6)/1e6;}
// --- CSV: separador ; , ou tab, aspas, decimal com vírgula ---
function detectarSeparadorCSV(linha){
  const conta=c=>(linha.match(new RegExp(c==='\t'?'\\t':'\\'+c,'g'))||[]).length;
  const candidatos=[[';',conta(';')],[',',conta(',')],['\t',conta('\t')]];
  candidatos.sort((a,b)=>b[1]-a[1]);
  return candidatos[0][1]>0?candidatos[0][0]:';';}
function parseCSVTexto(texto){
  const t=String(texto??'').replace(/^\ufeff/,'');
  const primeira=t.split(/\r\n|\r|\n/).find(l=>l.trim())||'';
  const sep=detectarSeparadorCSV(primeira);
  const linhas=[];let campo='',linha=[],emAspas=false;
  const fimCampo=()=>{linha.push(campo);campo='';};
  const fimLinha=()=>{fimCampo();if(linha.some(c=>String(c).trim()!==''))linhas.push(linha);linha=[];};
  for(let i=0;i<t.length;i++){
    const c=t[i];
    if(emAspas){
      if(c==='"'){if(t[i+1]==='"'){campo+='"';i++;}else emAspas=false;}
      else campo+=c;
    }else if(c==='"'&&campo==='')emAspas=true;
    else if(c===sep)fimCampo();
    else if(c==='\n')fimLinha();
    else if(c==='\r'){if(t[i+1]==='\n')i++;fimLinha();}
    else campo+=c;
    if(linhas.length>IMP_LIMITE_LINHAS)throw new Error('Planilha com mais de '+IMP_LIMITE_LINHAS+' linhas. Divida o arquivo e importe em partes.');
  }
  if(campo!==''||linha.length)fimLinha();
  return linhas.map(l=>l.slice(0,30));}
const IMP_COLUNAS={
  nome:['nome','produto','insumo','item','descricao','descrição','mercadoria'],
  tipo:['tipo','categoria','destino'],
  unidade:['unidade','un','und','medida'],
  quantidade:['quantidade','qtd','qtde','estoque','saldo'],
  custo:['custo_compra','custo compra','custo','preco_compra','preço_compra','preco compra','valor_compra','custo_unitario','custo unitário'],
  venda:['preco_venda','preço_venda','preco venda','venda','preco','preço'],
  minimo:['estoque_minimo','estoque mínimo','minimo','mínimo','estoque_min'],
  fornecedor:['fornecedor','emitente'],
  codigoBarras:['codigo_barras','código_barras','codigo de barras','ean','gtin','cod_barras'],
  codigo:['codigo','código','cod','referencia','referência','sku']};
function linhasParaItensImportacao(linhas,fonte){
  if(!linhas||!linhas.length)throw new Error('Arquivo vazio: nenhuma linha encontrada.');
  const cab=linhas[0].map(c=>normalizarTexto(c).replace(/ /g,'_'));
  const idx={};
  Object.entries(IMP_COLUNAS).forEach(([campo,aliases])=>{
    idx[campo]=cab.findIndex(c=>aliases.some(a=>normalizarTexto(a).replace(/ /g,'_')===c));});
  if(idx.nome<0)throw new Error('Não achei a coluna "nome" no cabeçalho. Baixe o modelo e use as mesmas colunas.');
  const itens=[],erros=[];
  linhas.slice(1).forEach((l,i)=>{
    const nLinha=i+2,pegar=campo=>idx[campo]>=0?String(l[idx[campo]]??'').trim():'';
    const nome=pegar('nome');
    if(!nome){erros.push({linha:nLinha,msg:'nome vazio'});return;}
    const qtd=parseNumeroBR(pegar('quantidade'));
    const custo=parseNumeroBR(pegar('custo'));
    const venda=pegar('venda')?parseNumeroBR(pegar('venda')):0;
    const minimo=pegar('minimo')?parseNumeroBR(pegar('minimo')):0;
    if(!(qtd>0)){erros.push({linha:nLinha,msg:'quantidade inválida ("'+pegar('quantidade')+'")'});return;}
    if(!(custo>=0)||isNaN(custo)){erros.push({linha:nLinha,msg:'custo de compra inválido ("'+pegar('custo')+'")'});return;}
    if(isNaN(venda)||venda<0){erros.push({linha:nLinha,msg:'preço de venda inválido ("'+pegar('venda')+'")'});return;}
    const tipoBruto=normalizarTexto(pegar('tipo'));
    const tipo=/produto|revenda|estoque/.test(tipoBruto)?'produto':'insumo';
    itens.push({incluir:true,nome,tipo,un:normalizarUnidade(pegar('unidade')||'un'),
      qtd,custo,precoVenda:venda||0,min:isNaN(minimo)?0:minimo,
      fornecedor:pegar('fornecedor'),codigoBarras:pegar('codigoBarras').replace(/\D/g,''),
      codigo:pegar('codigo'),ncm:'',cfop:'',destino:'',origem:fonte||'planilha'});});
  return{itens,erros};}
// --- XML de NF-e: leitura por nome local da tag (aceita namespace) ---
function decodificarEntidadesXML(s){
  return String(s??'').replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g,'$1')
    .replace(/&#x([0-9a-fA-F]+);/g,(_,h)=>String.fromCodePoint(parseInt(h,16)))
    .replace(/&#(\d+);/g,(_,d)=>String.fromCodePoint(parseInt(d,10)))
    .replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"')
    .replace(/&apos;/g,"'").replace(/&amp;/g,'&').trim();}
function blocosTagXML(texto,tag){
  const re=new RegExp('<(?:[A-Za-z0-9_.-]+:)?'+tag+'(?:\\s[^>]*)?>([\\s\\S]*?)</(?:[A-Za-z0-9_.-]+:)?'+tag+'>','g');
  const out=[];let m;while((m=re.exec(texto))!==null){out.push(m[1]);if(out.length>IMP_LIMITE_LINHAS)break;}
  return out;}
function textoTagXML(bloco,tag){
  const m=new RegExp('<(?:[A-Za-z0-9_.-]+:)?'+tag+'(?:\\s[^>]*)?>([\\s\\S]*?)</(?:[A-Za-z0-9_.-]+:)?'+tag+'>').exec(bloco||'');
  return m?decodificarEntidadesXML(m[1].replace(/<[^>]+>/g,'')):'';}
function parseNFeTexto(texto){
  const t=String(texto??'');
  if(/<!DOCTYPE|<!ENTITY/i.test(t))throw new Error('XML com DOCTYPE/ENTITY não é aceito por segurança. Use o XML original da NF-e.');
  if(/<(?:[A-Za-z0-9_.-]+:)?resNFe[\s>]/.test(t)&&!/<(?:[A-Za-z0-9_.-]+:)?infNFe[\s>]/.test(t))
    throw new Error('Este é o XML resumido da NF-e (resNFe), que não traz os itens. Peça/baixe o XML completo da nota (nfeProc ou NFe) e tente de novo.');
  if(!/<(?:[A-Za-z0-9_.-]+:)?infNFe[\s>]/.test(t))
    throw new Error('Este arquivo não parece ser o XML de uma NF-e (não achei a tag infNFe). Confira se selecionou o XML da nota fiscal eletrônica.');
  const ide=blocosTagXML(t,'ide')[0]||'';
  const emit=blocosTagXML(t,'emit')[0]||'';
  const totalBloco=blocosTagXML(t,'ICMSTot')[0]||'';
  const idMatch=/<(?:[A-Za-z0-9_.-]+:)?infNFe[^>]*\sId="NFe(\d{44})"/.exec(t);
  const chave=textoTagXML(t,'chNFe').replace(/\D/g,'')||(idMatch?idMatch[1]:'');
  const meta={numero:textoTagXML(ide,'nNF'),serie:textoTagXML(ide,'serie'),
    data:(textoTagXML(ide,'dhEmi')||textoTagXML(ide,'dEmi')||'').slice(0,10),
    emitente:textoTagXML(emit,'xNome'),cnpjEmitente:textoTagXML(emit,'CNPJ'),
    chave,valorTotal:parseNumeroBR(textoTagXML(totalBloco,'vNF'))||0};
  const dets=blocosTagXML(t,'det');
  if(!dets.length)throw new Error('NF-e sem itens (tag det). Se for nota resumida, baixe o XML completo.');
  const itens=[],erros=[];
  dets.forEach((det,i)=>{
    const prod=blocosTagXML(det,'prod')[0]||det;
    const nome=textoTagXML(prod,'xProd');
    const qtd=parseNumeroBR(textoTagXML(prod,'qCom'))||parseNumeroBR(textoTagXML(prod,'qTrib'));
    const custo=parseNumeroBR(textoTagXML(prod,'vUnCom'));
    const vProd=parseNumeroBR(textoTagXML(prod,'vProd'));
    if(!nome){erros.push({linha:i+1,msg:'item sem descrição (xProd)'});return;}
    if(!(qtd>0)){erros.push({linha:i+1,msg:'quantidade inválida em "'+nome+'"'});return;}
    itens.push({incluir:true,nome,tipo:'insumo',
      un:normalizarUnidade(textoTagXML(prod,'uCom')||textoTagXML(prod,'uTrib')||'un'),
      qtd,custo:isNaN(custo)?(vProd>0?vProd/qtd:0):custo,precoVenda:0,min:0,
      fornecedor:meta.emitente,
      codigoBarras:textoTagXML(prod,'cEAN').replace(/\D/g,''),
      codigo:textoTagXML(prod,'cProd'),ncm:textoTagXML(prod,'NCM'),
      cfop:textoTagXML(prod,'CFOP'),destino:'',origem:'NF-e'});});
  if(!itens.length)throw new Error('Não consegui ler nenhum item válido desta NF-e.');
  return{meta,itens,erros};}
// --- destino sugerido: casa por código de barras, código do fornecedor ou nome ---
function sugerirDestinoImportacao(item,insumos,produtos){
  const listaInsumos=Object.values(insumos||{}),listaProdutos=Object.values(produtos||{});
  const porCodigo=lista=>lista.find(x=>
    (item.codigoBarras&&x.codigoBarras&&x.codigoBarras===item.codigoBarras)||
    (item.codigo&&x.codigoFornecedor&&String(x.codigoFornecedor)===String(item.codigo)));
  const nomeNorm=normalizarTexto(item.nome);
  const porNome=lista=>lista.find(x=>normalizarTexto(x.nome)===nomeNorm)||
    lista.find(x=>{const n=normalizarTexto(x.nome);return n.length>=4&&(nomeNorm.includes(n)||n.includes(nomeNorm));});
  if(item.tipo==='produto'){
    const p=porCodigo(listaProdutos)||porNome(listaProdutos);
    if(p)return'produto-existente:'+p.id;
    const ins=porCodigo(listaInsumos)||porNome(listaInsumos);
    return ins?'insumo:'+ins.id:'produto';}
  const ins=porCodigo(listaInsumos)||porNome(listaInsumos);
  if(ins)return'insumo:'+ins.id;
  const p=porCodigo(listaProdutos)||porNome(listaProdutos);
  return p?'produto-existente:'+p.id:'novo-insumo';}
// Aplica os itens confirmados no banco (db). registrarMov e novoId são
// injetados para a lógica ser testável fora do navegador.
function aplicarItensImportacao(itens,db,modoCusto,referencia,registrarMov,novoId){
  db.insumos=db.insumos||{};db.produtosEstoque=db.produtosEstoque||{};
  const resumo={criados:0,atualizados:0,ignorados:0,valorCompra:0,detalhes:[]};
  (itens||[]).forEach(item=>{
    if(!item.incluir||!String(item.nome||'').trim()||!(item.qtd>0)||!(item.custo>=0)){resumo.ignorados++;return;}
    const destino=item.destino||'novo-insumo';
    let alvo=null,colecao=null,criado=false;
    if(destino.startsWith('insumo:')){colecao=db.insumos;alvo=db.insumos[destino.slice(7)];}
    else if(destino.startsWith('produto-existente:')){colecao=db.produtosEstoque;alvo=db.produtosEstoque[destino.slice(18)];}
    else if(destino==='produto'){colecao=db.produtosEstoque;}
    else{colecao=db.insumos;}
    if(!alvo){
      const id=novoId(destino==='produto'?'prod':'ins',item.nome);
      alvo={id,nome:item.nome.trim(),un:normalizarUnidade(item.un),qtd:0,min:item.min||0,
        custo:0,precoVenda:item.precoVenda||0,fornecedor:item.fornecedor||'',
        codigoBarras:item.codigoBarras||'',codigoFornecedor:item.codigo||'',
        ncm:item.ncm||'',cfop:item.cfop||''};
      colecao[id]=alvo;criado=true;}
    let qtd=item.qtd,custo=item.custo;
    const conv=converterUnidade(qtd,custo,item.un,alvo.un);
    if(conv){qtd=conv.qtd;custo=conv.custo;}
    const custoAntes=alvo.custo||0,qtdAntes=alvo.qtd||0;
    alvo.custo=(!criado&&modoCusto==='medio'&&qtdAntes>0)
      ?custoMedioPonderado(qtdAntes,custoAntes,qtd,custo)
      :Math.round(custo*1e6)/1e6;
    alvo.qtd=Math.round((qtdAntes+qtd)*10000)/10000;
    if(item.precoVenda>0)alvo.precoVenda=item.precoVenda;
    if(item.min>0)alvo.min=item.min;
    if(item.fornecedor)alvo.fornecedor=item.fornecedor;
    if(item.codigoBarras)alvo.codigoBarras=item.codigoBarras;
    if(item.codigo)alvo.codigoFornecedor=item.codigo;
    if(item.ncm)alvo.ncm=item.ncm;
    if(item.cfop)alvo.cfop=item.cfop;
    resumo.valorCompra+=item.qtd*item.custo;
    if(criado)resumo.criados++;else resumo.atualizados++;
    resumo.detalhes.push({nome:alvo.nome,criado,qtd,saldo:alvo.qtd,un:alvo.un,
      custoAntes,custoDepois:alvo.custo});
    if(registrarMov)registrarMov(alvo.id,'entrada (importação)',qtd,
      (referencia||'Importação em massa')+' · custo '+custo.toFixed(4).replace('.',',')+
      (modoCusto==='medio'&&!criado?' · custo médio ponderado':' · último custo'));});
  resumo.valorCompra=Math.round(resumo.valorCompra*100)/100;
  return resumo;}
// --- XLSX sem biblioteca: lê o zip (métodos 0 e 8) e a 1ª planilha ---
function entradasZipXLSX(buffer){
  const view=new DataView(buffer),bytes=new Uint8Array(buffer);
  let eocd=-1;
  for(let i=bytes.length-22;i>=Math.max(0,bytes.length-66000);i--){
    if(view.getUint32(i,true)===0x06054b50){eocd=i;break;}}
  if(eocd<0)throw new Error('Arquivo .xlsx inválido (não é um zip/Excel).');
  const total=view.getUint16(eocd+10,true);
  if(total>200)throw new Error('Planilha com arquivos internos demais.');
  let off=view.getUint32(eocd+16,true);const entradas={};
  for(let n=0;n<total;n++){
    if(view.getUint32(off,true)!==0x02014b50)break;
    const metodo=view.getUint16(off+10,true);
    const comp=view.getUint32(off+20,true),tam=view.getUint32(off+24,true);
    const nomeLen=view.getUint16(off+28,true),extraLen=view.getUint16(off+30,true),
      comentLen=view.getUint16(off+32,true),localOff=view.getUint32(off+42,true);
    const nome=new TextDecoder().decode(bytes.subarray(off+46,off+46+nomeLen));
    if(tam>10*1024*1024)throw new Error('Planilha grande demais por dentro.');
    entradas[nome]={metodo,comp,tam,localOff};
    off+=46+nomeLen+extraLen+comentLen;}
  return entradas;}
async function extrairEntradaZip(buffer,entrada){
  const view=new DataView(buffer),bytes=new Uint8Array(buffer);
  const nomeLen=view.getUint16(entrada.localOff+26,true),
    extraLen=view.getUint16(entrada.localOff+28,true);
  const inicio=entrada.localOff+30+nomeLen+extraLen;
  const dados=bytes.subarray(inicio,inicio+entrada.comp);
  if(entrada.metodo===0)return new TextDecoder().decode(dados);
  if(entrada.metodo!==8||typeof DecompressionStream==='undefined')
    throw new Error('Este navegador não conseguiu descompactar o .xlsx. Salve como CSV e importe.');
  const stream=new Blob([dados]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
  return await new Response(stream).text();}
function colunaPlanilha(ref){
  const letras=/^([A-Z]+)/.exec(ref||'');if(!letras)return 0;
  let n=0;for(const c of letras[1])n=n*26+(c.charCodeAt(0)-64);return n-1;}
function xmlPlanilhaParaLinhas(sheetXml,sharedXml){
  const compartilhadas=sharedXml?blocosTagXML(sharedXml,'si').map(si=>
    blocosTagXML(si,'t').map(t=>decodificarEntidadesXML(t.replace(/<[^>]+>/g,''))).join('')):[];
  const linhas=[];
  blocosTagXML(sheetXml,'row').forEach(rowXml=>{
    const linha=[];
    const re=/<(?:[A-Za-z0-9_.-]+:)?c\s([^>]*)>([\s\S]*?)<\/(?:[A-Za-z0-9_.-]+:)?c>|<(?:[A-Za-z0-9_.-]+:)?c\s([^>]*)\/>/g;
    let m;while((m=re.exec(rowXml))!==null){
      const attrs=m[1]||m[3]||'',conteudo=m[2]||'';
      const ref=(/\br="([A-Z]+\d+)"/.exec(attrs)||[])[1]||'';
      const tipo=(/\bt="([^"]+)"/.exec(attrs)||[])[1]||'n';
      let valor='';
      if(tipo==='s')valor=compartilhadas[parseInt(textoTagXML(conteudo,'v'),10)]||'';
      else if(tipo==='inlineStr')valor=blocosTagXML(conteudo,'t')
        .map(t=>decodificarEntidadesXML(t.replace(/<[^>]+>/g,''))).join('');
      else valor=textoTagXML(conteudo,'v');
      linha[colunaPlanilha(ref)]=valor;}
    if(linha.some(c=>String(c??'').trim()!==''))linhas.push(linha.map(c=>c??''));});
  return linhas;}
async function lerXLSXParaLinhas(buffer){
  const entradas=entradasZipXLSX(buffer);
  const nomeSheet=Object.keys(entradas).find(n=>/^xl\/worksheets\/sheet1\.xml$/.test(n))||
    Object.keys(entradas).find(n=>/^xl\/worksheets\/.+\.xml$/.test(n));
  if(!nomeSheet)throw new Error('Não achei a planilha dentro do .xlsx.');
  const sheetXml=await extrairEntradaZip(buffer,entradas[nomeSheet]);
  const sharedXml=entradas['xl/sharedStrings.xml']
    ?await extrairEntradaZip(buffer,entradas['xl/sharedStrings.xml']):'';
  return xmlPlanilhaParaLinhas(sheetXml,sharedXml);}
// === fim da lógica pura de importação ===

let imp=null; // {fonte,referencia,meta,itens,erros,modoCusto}
let impErro='';
function impNovoId(prefixo,nome){
  return prefixo+'-'+normalizarTexto(nome).replace(/ /g,'-').slice(0,40)+'-'+(++seq);}
function impPreparar(fonte,referencia,meta,itens,erros){
  itens.forEach(item=>{
    item.destino=sugerirDestinoImportacao(item,DB.insumos,DB.produtosEstoque);
    const alvo=item.destino.startsWith('insumo:')?DB.insumos[item.destino.slice(7)]
      :item.destino.startsWith('produto-existente:')?DB.produtosEstoque[item.destino.slice(18)]:null;
    if(alvo&&!(item.precoVenda>0)&&alvo.precoVenda>0)item.precoVenda=alvo.precoVenda;});
  imp={fonte,referencia,meta:meta||null,itens,erros:erros||[],modoCusto:'medio'};
  impErro='';tela='importacao';montarMenu();render();}
async function lerArquivoImportacao(input,tipo){
  const arquivo=input.files&&input.files[0];input.value='';
  if(!arquivo)return;
  try{
    if(arquivo.size>IMP_LIMITE_ARQUIVO)
      throw new Error('Arquivo maior que 5 MB. Divida ou salve uma versão menor.');
    const nome=arquivo.name||'arquivo';
    if(tipo==='xml'){
      if(!/\.xml$/i.test(nome))throw new Error('Selecione o arquivo .xml da NF-e.');
      const texto=await arquivo.text();
      const{meta,itens,erros}=parseNFeTexto(texto);
      const ref='NF-e '+(meta.numero||'?')+(meta.emitente?' · '+meta.emitente:'');
      impPreparar('xml',ref,meta,itens,erros);
      toast('NF-e lida: '+itens.length+' itens para conferir');
    }else{
      let linhas;
      if(/\.xlsx$/i.test(nome)){
        linhas=await lerXLSXParaLinhas(await arquivo.arrayBuffer());
      }else if(/\.csv$/i.test(nome)||/\.txt$/i.test(nome)){
        const buf=await arquivo.arrayBuffer();
        let texto=new TextDecoder('utf-8').decode(buf);
        if((texto.match(/\ufffd/g)||[]).length>5)
          texto=new TextDecoder('windows-1252').decode(buf);
        linhas=parseCSVTexto(texto);
      }else throw new Error('Formato não aceito. Use .csv ou .xlsx (Excel).');
      const{itens,erros}=linhasParaItensImportacao(linhas,'planilha');
      if(!itens.length)throw new Error('Nenhuma linha válida na planilha. Veja os erros e o modelo.');
      impPreparar('planilha','Planilha '+nome,null,itens,erros);
      toast('Planilha lida: '+itens.length+' itens para conferir');
    }
  }catch(e){impErro=e.message||String(e);imp=null;render();}
}
function baixarModeloImportacao(){
  const modelo='nome;tipo;unidade;quantidade;custo_compra;preco_venda;estoque_minimo;fornecedor;codigo_barras\n'+
    'Queijo cheddar fatiado;insumo;un;100;0,95;0;30;Distribuidora exemplo;\n'+
    'Coca-Cola lata 350ml;produto;un;48;2,80;7,00;24;Bebidas exemplo;7894900011517\n'+
    'Carne moída blend;insumo;kg;20;38,50;0;6;Frigorífico exemplo;\n';
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob(['\ufeff'+modelo],{type:'text/csv;charset=utf-8'}));
  a.download='modelo-importacao-seu-burguer.csv';a.click();URL.revokeObjectURL(a.href);
  toast('Modelo baixado: preencha no Excel e importe de volta');}
function iniciarCadastroManual(){
  const itens=Array.from({length:6},()=>({incluir:true,nome:'',tipo:'insumo',un:'un',
    qtd:0,custo:0,precoVenda:0,min:0,fornecedor:'',codigoBarras:'',codigo:'',
    ncm:'',cfop:'',destino:'novo-insumo',origem:'manual'}));
  imp={fonte:'manual',referencia:'Cadastro manual em massa',meta:null,itens,erros:[],modoCusto:'medio'};
  impErro='';tela='importacao';montarMenu();render();}
function impEditar(i,campo,valor){
  const item=imp.itens[i];if(!item)return;
  if(campo==='incluir')item.incluir=!!valor;
  else if(['qtd','custo','precoVenda','min'].includes(campo))
    item[campo]=Math.max(0,parseNumeroBR(valor)||0);
  else if(campo==='un')item.un=normalizarUnidade(valor);
  else item[campo]=String(valor);
  render();}
function impAdicionarLinha(){
  imp.itens.push({incluir:true,nome:'',tipo:'insumo',un:'un',qtd:0,custo:0,precoVenda:0,
    min:0,fornecedor:'',codigoBarras:'',codigo:'',ncm:'',cfop:'',destino:'novo-insumo',origem:imp.fonte});
  render();}
function impRemoverLinha(i){imp.itens.splice(i,1);render();}
function impCancelar(){imp=null;impErro='';render();}
function impDestinoOptions(item){
  const opt=(v,rotulo)=>`<option value="${esc(v)}" ${item.destino===v?'selected':''}>${esc(rotulo)}</option>`;
  return opt('novo-insumo','Novo insumo')+opt('produto','Produto de estoque (novo)')+
    `<optgroup label="Insumo existente (somar ao estoque)">${
      Object.values(DB.insumos).map(i=>opt('insumo:'+i.id,i.nome+' ('+i.qtd+' '+i.un+')')).join('')}</optgroup>`+
    (Object.keys(DB.produtosEstoque||{}).length
      ?`<optgroup label="Produto de estoque existente">${
        Object.values(DB.produtosEstoque).map(p=>opt('produto-existente:'+p.id,p.nome+' ('+p.qtd+' '+p.un+')')).join('')}</optgroup>`:'');}
function impAvisoUnidade(item){
  const alvo=item.destino.startsWith('insumo:')?DB.insumos[item.destino.slice(7)]
    :item.destino.startsWith('produto-existente:')?DB.produtosEstoque[item.destino.slice(18)]:null;
  if(!alvo||normalizarUnidade(item.un)===normalizarUnidade(alvo.un))return'';
  const conv=converterUnidade(item.qtd,item.custo,item.un,alvo.un);
  return conv?`converte p/ ${conv.qtd} ${esc(alvo.un)}`
    :`unidade difere do cadastro (${esc(alvo.un)}) — confira a quantidade`;}
function telaImportacao(){
  const historico=(DB.importacoes||[]).slice(0,8);
  const jaImportada=imp&&imp.meta&&imp.meta.chave&&
    (DB.importacoes||[]).some(x=>x.chave&&x.chave===imp.meta.chave);
  const incluidos=imp?imp.itens.filter(i=>i.incluir&&i.nome.trim()&&i.qtd>0):[];
  const valorCompra=incluidos.reduce((s,i)=>s+i.qtd*i.custo,0);
  const valorVenda=incluidos.reduce((s,i)=>s+i.qtd*(i.precoVenda||0),0);
  app().innerHTML=head('Importação em massa','Estoque e insumos a partir do XML da NF-e, de planilha ou cadastro rápido — com custo de compra, preço de venda e margem',
    `<button class="btn" onclick="baixarModeloImportacao()">Baixar modelo de planilha</button>
     <button class="btn" onclick="ir('insumos')">Ver insumos</button>`)
  +`<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">
    <div class="card"><h3>1 · XML da nota fiscal (NF-e)</h3>
      <p class="small muted">Selecione o .xml completo da nota de compra. Leio itens, quantidades, custos, fornecedor, número e chave — você confere antes de gravar.</p>
      <label class="btn btn-gold" style="cursor:pointer">Selecionar XML da NF-e
        <input type="file" accept=".xml,text/xml,application/xml" hidden onchange="lerArquivoImportacao(this,'xml')"></label></div>
    <div class="card"><h3>2 · Planilha CSV ou Excel (.xlsx)</h3>
      <p class="small muted">Colunas do modelo: nome, tipo, unidade, quantidade, custo_compra, preco_venda, estoque_minimo, fornecedor, codigo_barras. Aceita separador ; ou , e decimal com vírgula.</p>
      <label class="btn btn-gold" style="cursor:pointer">Selecionar planilha
        <input type="file" accept=".csv,.xlsx,.txt" hidden onchange="lerArquivoImportacao(this,'planilha')"></label>
      <button class="btn" style="margin-left:8px" onclick="baixarModeloImportacao()">Modelo</button></div>
    <div class="card"><h3>3 · Cadastro rápido em massa</h3>
      <p class="small muted">Linhas editáveis para lançar vários itens de uma vez, sem arquivo.</p>
      <button class="btn btn-green" onclick="iniciarCadastroManual()">Abrir linhas editáveis</button></div>
  </div>
  ${impErro?`<div class="card" style="margin-top:14px;border-color:#f0c9c6"><strong class="alerta">Não consegui importar:</strong> ${esc(impErro)}</div>`:''}
  ${imp?`<h2>Prévia — confira e ajuste antes de gravar</h2>
  <div class="card imp-meta">
    <p style="margin:0"><strong>${esc(imp.referencia)}</strong>
    ${imp.meta?` · emitente ${esc(imp.meta.emitente||'—')}${imp.meta.cnpjEmitente?' ('+esc(imp.meta.cnpjEmitente)+')':''}
      · nota ${esc(imp.meta.numero||'—')}${imp.meta.serie?'/'+esc(imp.meta.serie):''}
      ${imp.meta.data?' · '+esc(imp.meta.data.split('-').reverse().join('/')):''}
      ${imp.meta.valorTotal?' · total da nota '+fmt(imp.meta.valorTotal):''}
      ${imp.meta.chave?`<br><span class="small muted">Chave: ${esc(imp.meta.chave)}</span>`:''}`:''}</p>
    ${jaImportada?'<p class="warn" style="margin:8px 0 0">Atenção: esta chave de NF-e já foi importada antes. Importar de novo soma o estoque outra vez.</p>':''}
    <div class="toolbar" style="margin-bottom:0">
      <span class="small"><strong>Custo dos insumos que já existem:</strong></span>
      <label style="margin:0;font-weight:500"><input type="radio" name="imp-custo" style="width:auto" ${imp.modoCusto==='medio'?'checked':''} onchange="imp.modoCusto='medio';render()"> custo médio ponderado (recomendado)</label>
      <label style="margin:0;font-weight:500"><input type="radio" name="imp-custo" style="width:auto" ${imp.modoCusto==='ultimo'?'checked':''} onchange="imp.modoCusto='ultimo';render()"> último custo da nota</label>
    </div>
    <p class="small muted" style="margin:8px 0 0">Destino sugerido automaticamente por código de barras, código do fornecedor ou nome parecido — troque se estiver errado. Preço de venda é o valor de revenda/referência do item; a margem é (venda − custo) ÷ venda. Atualizar o custo recalcula o CMV dos pratos na hora.</p>
  </div>
  ${imp.erros.length?`<div class="card" style="margin-top:12px;border-color:#f0d9a0"><strong class="warn">${imp.erros.length} linha(s) com erro (ficaram de fora):</strong>
    <ul class="small" style="margin:6px 0 0;padding-left:18px">${imp.erros.slice(0,20).map(e=>`<li>Linha ${e.linha}: ${esc(e.msg)}</li>`).join('')}</ul></div>`:''}
  <div class="table-wrap" style="margin-top:14px"><table class="imp-table"><thead><tr>
    <th>Usar</th><th>Nome</th><th>Qtd</th><th>Un</th><th>Custo compra (R$)</th><th>Preço venda (R$)</th>
    <th>Margem</th><th>Destino</th><th>Mín.</th><th>Fornecedor</th><th></th></tr></thead><tbody>
  ${imp.itens.map((item,i)=>{const margem=margemVenda(item.custo,item.precoVenda);
    const aviso=impAvisoUnidade(item);
    return `<tr class="${item.incluir?'':'imp-fora'}">
    <td><input type="checkbox" style="width:auto" ${item.incluir?'checked':''} onchange="impEditar(${i},'incluir',this.checked)" aria-label="Incluir item ${i+1}"></td>
    <td><input value="${esc(item.nome)}" onchange="impEditar(${i},'nome',this.value)" aria-label="Nome do item ${i+1}" placeholder="Nome do item">
      ${(item.codigo||item.ncm||item.cfop||item.codigoBarras)?`<div class="small muted">${item.codigo?'cód. '+esc(item.codigo)+' ':''}${item.codigoBarras?'EAN '+esc(item.codigoBarras)+' ':''}${item.ncm?'NCM '+esc(item.ncm)+' ':''}${item.cfop?'CFOP '+esc(item.cfop):''}</div>`:''}
      ${aviso?`<div class="small warn">${esc(aviso)}</div>`:''}</td>
    <td><input class="input-mini" type="number" step="any" min="0" value="${item.qtd||''}" onchange="impEditar(${i},'qtd',this.value)" aria-label="Quantidade"></td>
    <td><input class="input-mini" style="width:56px" value="${esc(item.un)}" onchange="impEditar(${i},'un',this.value)" aria-label="Unidade"></td>
    <td><input class="input-mini" type="number" step="any" min="0" value="${item.custo||''}" onchange="impEditar(${i},'custo',this.value)" aria-label="Custo de compra"></td>
    <td><input class="input-mini" type="number" step="any" min="0" value="${item.precoVenda||''}" onchange="impEditar(${i},'precoVenda',this.value)" aria-label="Preço de venda" placeholder="0,00"></td>
    <td>${margem==null?'<span class="muted">—</span>':`<strong class="${margem<0?'alerta':margem<30?'warn':'ok'}">${pct(margem)}</strong>`}</td>
    <td><select onchange="impEditar(${i},'destino',this.value)" aria-label="Destino do item">${impDestinoOptions(item)}</select></td>
    <td><input class="input-mini" style="width:60px" type="number" step="any" min="0" value="${item.min||''}" onchange="impEditar(${i},'min',this.value)" aria-label="Estoque mínimo"></td>
    <td><input value="${esc(item.fornecedor||'')}" onchange="impEditar(${i},'fornecedor',this.value)" aria-label="Fornecedor"></td>
    <td><button class="btn btn-sm" onclick="impRemoverLinha(${i})" title="Remover linha">×</button></td></tr>`;}).join('')}
  </tbody></table></div>
  <div class="toolbar">
    <button class="btn" onclick="impAdicionarLinha()">+ Linha</button>
    <span class="small"><strong>${incluidos.length}</strong> item(ns) · compra <strong>${fmt(valorCompra)}</strong>${valorVenda?' · venda potencial <strong>'+fmt(valorVenda)+'</strong>':''}</span>
    <span style="flex:1"></span>
    <button class="btn" onclick="impCancelar()">Cancelar</button>
    <button class="btn btn-gold" ${incluidos.length?'':'disabled'} onclick="confirmarImportacao()">Confirmar importação</button>
  </div>`:''}
  ${historico.length?`<h2>Importações recentes</h2>
  <div class="table-wrap"><table><thead><tr><th>Data/hora</th><th>Fonte</th><th>Referência</th><th>Itens</th><th>Valor de compra</th></tr></thead><tbody>
  ${historico.map(h=>`<tr><td>${new Date(h.data).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}</td>
    <td>${esc(h.fonte)}</td><td class="small">${esc(h.referencia)}${h.chave?'<br><span class="muted">'+esc(h.chave)+'</span>':''}</td>
    <td>${h.itens} (${h.criados} novos, ${h.atualizados} atualizados)</td><td>${fmt(h.valorCompra)}</td></tr>`).join('')}
  </tbody></table></div>`:''}`;}
function confirmarImportacao(){
  if(!imp)return;
  const validos=imp.itens.filter(i=>i.incluir&&i.nome.trim()&&i.qtd>0);
  if(!validos.length){toast('Nenhum item válido para importar');return;}
  const jaImportada=imp.meta&&imp.meta.chave&&(DB.importacoes||[]).some(x=>x.chave===imp.meta.chave);
  if(jaImportada&&!confirm('Esta NF-e já foi importada antes. Importar de novo vai somar o estoque outra vez. Continuar?'))return;
  if(!confirm('Gravar '+validos.length+' item(ns)? O estoque soma as quantidades e o custo dos itens existentes vira '+
    (imp.modoCusto==='medio'?'custo médio ponderado':'o último custo')+'.'))return;
  const resumo=aplicarItensImportacao(imp.itens,DB,imp.modoCusto,imp.referencia,
    registrarMov,impNovoId);
  DB.importacoes=DB.importacoes||[];
  DB.importacoes.unshift({data:agora(),fonte:imp.fonte,referencia:imp.referencia,
    chave:imp.meta?imp.meta.chave:'',itens:resumo.criados+resumo.atualizados,
    criados:resumo.criados,atualizados:resumo.atualizados,valorCompra:resumo.valorCompra});
  DB.importacoes=DB.importacoes.slice(0,50);
  const ref=imp.referencia;imp=null;salvar();
  toast('Importação gravada ('+ref+'): '+resumo.criados+' novos, '+resumo.atualizados+' atualizados · '+fmt(resumo.valorCompra));
  tela='insumos';montarMenu();render();window.scrollTo(0,0);}

// ---------- preços por canal ----------
function telaPrecos(){
  const q=buscaGlobal.trim().toLowerCase();
  const itens=CARDAPIO.filter(p=>!q||p.nome.toLowerCase().includes(q)||p.cat.toLowerCase().includes(q));
  const cfgCard=canal=>{const c=cfgCanal(canal);const app=CANAIS_BASE.includes(canal);
    return `<div class="card"><h3>${canalBadge(canal)}</h3>
    <label>Acréscimo sobre o preço base (%)<input type="number" step="1" min="0" value="${c.acrescimo}"
      onchange="editarCanalCfg('${canal}','acrescimo',this.value)" aria-label="Acréscimo ${canal}"></label>
    <label>Comissão do app sobre a venda (%)<input type="number" step="0.5" min="0" max="90" value="${c.comissao}"
      onchange="editarCanalCfg('${canal}','comissao',this.value)" aria-label="Comissão ${canal}"></label>
    <p class="small muted">${app?'Canal próprio: sem taxa de app.':'Padrão de 25% informado pelo Renato — edite se o contrato deste app tiver taxa diferente.'}</p>
    <p style="display:flex;gap:8px;flex-wrap:wrap">
      <button class="btn btn-sm" onclick="aplicarAcrescimoCanal('${canal}')">Aplicar acréscimo a todos os itens</button>
      <button class="btn btn-sm" onclick="limparPrecosCanal('${canal}')">Limpar preços manuais</button></p></div>`;};
  app().innerHTML=head('Preços por canal','Devido à porcentagem dos apps de delivery, o preço no balcão é diferente do preço nos apps',
    `<button class="btn" onclick="importarIfood()">Importar do iFood</button>
     <button class="btn" onclick="exportarPrecosCSV()">Exportar CSV</button>`)
  +`<div class="card" style="margin-bottom:14px"><p class="small" style="margin:0">
    <strong>Preço base</strong> = balcão / cardápio digital próprio / WhatsApp.
    Cada app tem sua coluna: preço manual ou importado (ex.: iFood) vale sobre a fórmula
    <strong>base + acréscimo %</strong>. Exemplo: <strong>Seu Clássico R$ 20,00 no balcão · R$ 25,00 no iFood</strong>.
    Editar qualquer célula recalcula CMV por canal na hora.</p></div>
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr))">${CANAIS.map(cfgCard).join('')}</div>
  <h2>Preço de cada item por canal</h2>
  <div class="table-wrap"><table><thead><tr><th>Item</th><th>Categoria</th><th>Base (balcão)</th>
    ${CANAIS.slice(1).map(c=>`<th>${c}</th>`).join('')}<th>Custo</th></tr></thead><tbody>
  ${itens.map(p=>`<tr><td><strong>${esc(p.nome)}</strong>${origemDe(p)?' <span class="badge ch-ifood">iFood</span>':''}</td><td>${esc(p.cat)}</td>
    <td>R$ <input class="input-mini" type="number" step="0.5" min="0" value="${precoDe(p)}"
      onchange="editarPreco('${p.id}',this.value)" aria-label="Preço base de ${esc(p.nome)}"></td>
    ${CANAIS.slice(1).map(c=>`<td>R$ <input class="input-mini" type="number" step="0.5" min="0" value="${precoCanal(p,c)}"
      title="${precoManualCanal(p,c)?'Preço manual/importado deste canal':'Base + '+cfgCanal(c).acrescimo+'% (fórmula)'}"
      onchange="editarPrecoCanal('${p.id}','${c}',this.value)" aria-label="Preço ${c} de ${esc(p.nome)}">${precoManualCanal(p,c)?' <span class="muted small" title="manual/importado">●</span>':''}</td>`).join('')}
    <td>${fmt(custoPrato(p))}</td></tr>`).join('')}
  </tbody></table></div>
  <p class="small muted" style="margin-top:10px">● = preço manual ou importado do canal (vale sobre a fórmula). Sem ●, o preço é base + acréscimo % do canal e acompanha mudanças no preço base. "Aplicar acréscimo a todos os itens" grava o valor calculado item a item; "Limpar preços manuais" volta para a fórmula.</p>`;
}
function editarCanalCfg(canal,campo,valor){
  DB.canaisCfg[canal][campo]=Math.max(0,parseFloat(String(valor).replace(',','.'))||0);
  salvar();toast(`${canal}: ${campo==='acrescimo'?'acréscimo':'comissão'} atualizado — preços e CMV recalculados`);render();}
function editarPrecoCanal(id,canal,valor){
  const v=Math.max(0,parseFloat(String(valor).replace(',','.'))||0);
  DB.precosCanal[id]={...(DB.precosCanal[id]||{}),[canal]:v};
  salvar();toast(`${prod(id).nome} no ${canal}: ${fmt(v)} (balcão segue ${fmt(precoDe(prod(id)))})`);render();}
function aplicarAcrescimoCanal(canal){
  const pctA=cfgCanal(canal).acrescimo;
  if(!confirm(`Aplicar +${pctA}% sobre o preço base em todos os ${CARDAPIO.length} itens do canal ${canal}? Isso grava o preço item a item (preços manuais atuais do canal são substituídos).`))return;
  CARDAPIO.forEach(p=>{DB.precosCanal[p.id]={...(DB.precosCanal[p.id]||{}),
    [canal]:Math.round(precoDe(p)*(1+pctA/100)*100)/100};});
  salvar();toast(`Acréscimo de ${pctA}% aplicado a todos os itens no ${canal}`);render();}
function limparPrecosCanal(canal){
  if(!confirm(`Limpar os preços manuais do ${canal}? O canal volta à fórmula base + ${cfgCanal(canal).acrescimo}%.`))return;
  Object.values(DB.precosCanal).forEach(pc=>delete pc[canal]);
  if(canal==='iFood')DB.origens={};
  salvar();toast(`Preços manuais do ${canal} limpos`);render();}
function exportarPrecosCSV(){
  baixarCSV('precos-por-canal-seu-burguer.csv',
    [['Item','Categoria','Base (balcão)',...CANAIS.slice(1),'Custo'],
     ...CARDAPIO.map(p=>[p.nome,p.cat,precoDe(p).toFixed(2).replace('.',','),
       ...CANAIS.slice(1).map(c=>precoCanal(p,c).toFixed(2).replace('.',',')),
       custoPrato(p).toFixed(2).replace('.',',')])]);}

// ---------- custos & CMV ----------
let custoOrdem={campo:'cmv',dir:-1},custoCat='Todas',pratoAberto=null;
function ordenarCustos(campo){
  if(custoOrdem.campo===campo)custoOrdem.dir*=-1;else custoOrdem={campo,dir:1};
  render();}
function linhasCusto(){
  const q=buscaGlobal.trim().toLowerCase();
  let lista=CARDAPIO.filter(p=>(custoCat==='Todas'||p.cat===custoCat)&&(!q||p.nome.toLowerCase().includes(q)))
    .map(p=>({p,preco:precoDe(p),custo:custoPrato(p),cmv:cmvPrato(p),margem:margemPrato(p)}));
  const k=custoOrdem.campo,d=custoOrdem.dir;
  lista.sort((a,b)=>k==='nome'?a.p.nome.localeCompare(b.p.nome)*d:(a[k]-b[k])*d);
  return lista;
}
function telaCustos(){
  const lista=linhasCusto();
  const vs=validos(),fat=vs.reduce((s,p)=>s+p.total,0),custo=vs.reduce((s,p)=>s+custoPedido(p),0);
  const cmvGeral=fat?custo/fat*100:0;
  const seta=c=>custoOrdem.campo===c?(custoOrdem.dir>0?' ↑':' ↓'):'';
  const th=(campo,label)=>`<th class="ordenavel" onclick="ordenarCustos('${campo}')" title="Ordenar">${label}${seta(campo)}</th>`;
  app().innerHTML=head('Custos & CMV','Ficha técnica, custo de cada prato e CMV — edite custo de insumo ou preço e tudo recalcula',
    `<button class="btn" onclick="exportarCustosCSV()">Exportar CSV</button>
     <button class="btn" onclick="imprimirRelatorio()">Imprimir relatório</button>`)
  +`<div class="grid">
    ${kpiCard(pct(cmvGeral),'CMV do período (todos os canais)')}
    ${kpiCard(fmt(fat),'Faturamento do período')}
    ${kpiCard(fmt(custo),'Custo dos itens vendidos')}
    ${kpiCard(fmt(fat-custo),'Margem bruta do período')}
  </div>
  <div class="card" style="margin-top:14px"><h3>Como o CMV é calculado</h3>
    <p class="small" style="margin:0"><strong>CMV % = custo dos ingredientes dos itens vendidos ÷ faturamento × 100.</strong>
    O custo de cada prato vem da ficha técnica (ingrediente × quantidade × custo unitário do insumo, + embalagem).
    Cada venda baixa os insumos do estoque e registra o custo daquele pedido, então o CMV do período reflete o que foi realmente vendido.
    Semáforo: <span class="ok">● saudável até 40%</span> · <span class="warn">● atenção 40–50%</span> · <span class="alerta">● crítico acima de 50%</span>.
    Custos de insumo atuais são estimativas da demonstração — ajuste em Insumos com os valores reais.</p></div>
  <div class="chips" style="margin:16px 0 12px">${['Todas',...new Set(CARDAPIO.map(p=>p.cat))].map(c=>
    `<button class="chip ${c===custoCat?'ativo':''}" onclick="custoCat='${c}';render()">${c}</button>`).join('')}</div>
  <div class="table-wrap"><table><thead><tr>
    ${th('nome','Prato')}<th>Categoria</th>${th('preco','Preço de venda')}${th('custo','Custo (ficha técnica)')}
    ${th('margem','Margem bruta')}${th('cmv','CMV do prato')}<th>Semáforo</th><th></th></tr></thead><tbody>
  ${lista.map(({p,preco,custo:c,cmv,margem})=>{const [rot,cls]=semaforo(cmv);return `<tr>
    <td><strong>${esc(p.nome)}</strong></td><td>${esc(p.cat)}</td>
    <td>R$ <input class="input-mini" type="number" step="0.5" min="0" value="${preco}" onchange="editarPreco('${p.id}',this.value)" aria-label="Preço de ${esc(p.nome)}"></td>
    <td><strong>${fmt(c)}</strong></td>
    <td>${fmt(margem)} <span class="muted small">(${pct(preco?margem/preco*100:0)})</span></td>
    <td><strong>${pct(cmv)}</strong></td>
    <td><span class="${cls}">● ${rot}</span></td>
    <td><button class="btn btn-sm" onclick="pratoAberto=pratoAberto==='${p.id}'?null:'${p.id}';render()">${pratoAberto===p.id?'Fechar cálculo':'Ver cálculo'}</button></td></tr>
    ${pratoAberto===p.id?`<tr><td colspan="8" style="background:var(--surface-2)">${detalheCusto(p)}</td></tr>`:''}`;}).join('')}
  </tbody></table></div>
  <h2>CMV por canal</h2>
  <div class="two-col">
    <div class="card"><h3>CMV % por canal</h3><div class="chart-box"><canvas id="cmv-canais"></canvas></div></div>
    <div class="card"><h3>Detalhe por canal (com comissão do app)</h3>
      ${CANAIS.map(c=>{const ps=vs.filter(p=>p.canal===c);const f=ps.reduce((s,p)=>s+p.total,0),
          cu=ps.reduce((s,p)=>s+custoPedido(p),0),com=ps.reduce((s,p)=>s+comissaoPedido(p),0),liq=f-com;
        return `<div class="linha"><span>${canalBadge(c)} <span class="muted small">comissão ${pct(comissaoCanal(c))}</span></span>
          <span class="small">vendas ${fmt(f)} · comissão −${fmt(com)} · líquido ${fmt(liq)} · custo ${fmt(cu)} ·
          <strong>CMV ${f?pct(cu/f*100):'—'}</strong> · <strong>CMV líquido ${liq>0?pct(cu/liq*100):'—'}</strong> ·
          margem ${fmt(liq-cu)}</span></div>`;}).join('')}
      <p class="small muted"><strong>CMV</strong> = custo ÷ vendas do canal. <strong>CMV líquido</strong> = custo ÷ (vendas − comissão do app) — é o que sobra de verdade depois da porcentagem do app. Comissão padrão de 25% nos apps (informada pelo Renato), editável em <a href="#" onclick="ir('precos');return false">Preços por canal</a>.</p>
    </div>
  </div>`;
  if(typeof Chart!=='undefined'){
    const dados=CANAIS.map(c=>{const ps=vs.filter(p=>p.canal===c);const f=ps.reduce((s,p)=>s+p.total,0);
      return f?ps.reduce((s,p)=>s+custoPedido(p),0)/f*100:0;});
    charts.push(new Chart(document.getElementById('cmv-canais'),{type:'bar',
      data:{labels:CANAIS,datasets:[{data:dados,borderRadius:8,
        backgroundColor:dados.map(v=>v<=40?'#177245':v<=50?'#e0a800':'#b3261e')}]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},
        tooltip:{callbacks:{label:x=>'CMV '+pct(x.parsed.y)}}},
        scales:{y:{ticks:{callback:v=>v+'%'},grid:{color:'#eef0ea'}},x:{grid:{display:false}}}}}));
  }
}
function detalheCusto(p){
  const ficha=fichaDe(p);
  const linhas=Object.entries(ficha).map(([ins,qt])=>{const i=DB.insumos[ins];
    return `<tr><td>${esc(i?.nome||ins)}</td>
      <td><input class="input-mini" type="number" step="any" min="0" value="${qt}" onchange="editarFicha('${p.id}','${ins}',this.value)" aria-label="Quantidade de ${esc(i?.nome||ins)}"> ${i?.un||''}</td>
      <td>${fmt(i?.custo||0)}/${i?.un||''}</td><td><strong>${fmt((i?.custo||0)*qt)}</strong></td>
      <td><button class="btn btn-sm" onclick="removerDaFicha('${p.id}','${ins}')">Remover</button></td></tr>`;}).join('');
  const emb=p.cat==='Bebidas'?0:(DB.insumos.embalagem?.custo||0);
  const c=custoPrato(p),preco=precoDe(p),cmv=cmvPrato(p),[rot,cls]=semaforo(cmv);
  const disponiveis=Object.values(DB.insumos).filter(i=>!(i.id in ficha));
  return `<h3 style="margin-top:4px">Cálculo aberto — ${esc(p.nome)}</h3>
  <div class="table-wrap"><table><thead><tr><th>Ingrediente</th><th>Quantidade (editável)</th><th>Custo unitário</th><th>Custo no prato</th><th></th></tr></thead>
  <tbody>${linhas}
  ${emb?`<tr><td>Embalagem</td><td>1 un</td><td>${fmt(emb)}/un</td><td><strong>${fmt(emb)}</strong></td><td></td></tr>`:''}
  </tbody></table></div>
  <div class="linha"><span>Custo total do prato</span><strong>${fmt(c)}</strong></div>
  <div class="linha"><span>Preço de venda</span><strong>${fmt(preco)}</strong></div>
  <div class="linha"><span>Margem bruta</span><strong>${fmt(preco-c)} (${pct(preco?(preco-c)/preco*100:0)})</strong></div>
  <div class="linha"><span>CMV do prato (balcão) = ${fmt(c)} ÷ ${fmt(preco)} × 100</span><strong class="${cls}">${pct(cmv)} · ${rot}</strong></div>
  <h4 style="margin:14px 0 6px">Preço e CMV por canal</h4>
  <div class="table-wrap"><table><thead><tr><th>Canal</th><th>Preço</th><th>Comissão</th><th>Líquido</th><th>Margem</th><th>CMV</th><th>CMV líquido</th></tr></thead><tbody>
  ${CANAIS.map(canal=>{const pr=precoCanal(p,canal),com=pr*comissaoCanal(canal)/100,liq=pr-com;
    return `<tr><td>${canalBadge(canal)}</td><td><strong>${fmt(pr)}</strong></td><td>${pct(comissaoCanal(canal))} (−${fmt(com)})</td>
    <td>${fmt(liq)}</td><td>${fmt(liq-c)}</td><td>${pct(cmvPrato(p,canal))}</td><td><strong>${pct(cmvLiquidoPrato(p,canal))}</strong></td></tr>`;}).join('')}
  </tbody></table></div>
  <div class="toolbar">
    <select id="add-ins-${p.id}" aria-label="Adicionar ingrediente">${disponiveis.map(i=>`<option value="${i.id}">${esc(i.nome)}</option>`).join('')}</select>
    <input id="add-qtd-${p.id}" type="number" step="any" min="0" placeholder="Qtd" style="width:90px" aria-label="Quantidade">
    <button class="btn btn-sm" onclick="adicionarNaFicha('${p.id}')">+ Adicionar ingrediente</button>
    ${DB.fichas[p.id]?`<button class="btn btn-sm" onclick="delete DB.fichas['${p.id}'];salvar();toast('Ficha restaurada ao padrão do receituário');render()">Restaurar ficha padrão</button>`:''}
  </div>
  <p class="small muted">Quantidades seguem o padrão de montagem do receituário (1 fatia de queijo, 2 de bacon; Monstro: 4 cheddar e 3 bacon; pepperoni 4 fatias; Doritos 20g; cebola caramelizada 20g). Alterar quantidade, preço ou custo do insumo recalcula custo, margem e CMV na hora — use para simular reajustes.</p>`;
}
function editarPreco(id,valor){
  const v=Math.max(0,parseFloat(String(valor).replace(',','.'))||0);
  DB.precos[id]=v;salvar();toast(`Preço base (balcão) de ${prod(id).nome}: ${fmt(v)} — canais por fórmula e CMV recalculados`);render();
}
function editarFicha(pid,ins,valor){
  const p=prod(pid);DB.fichas[pid]={...fichaDe(p)};
  DB.fichas[pid][ins]=Math.max(0,parseFloat(String(valor).replace(',','.'))||0);
  salvar();toast('Ficha técnica atualizada — custo recalculado');render();
}
function removerDaFicha(pid,ins){
  const p=prod(pid);DB.fichas[pid]={...fichaDe(p)};delete DB.fichas[pid][ins];
  salvar();toast('Ingrediente removido da ficha');render();
}
function adicionarNaFicha(pid){
  const ins=document.getElementById('add-ins-'+pid).value;
  const qt=parseFloat(document.getElementById('add-qtd-'+pid).value)||0;
  if(!ins||qt<=0){toast('Escolha o ingrediente e a quantidade');return;}
  const p=prod(pid);DB.fichas[pid]={...fichaDe(p),[ins]:qt};
  salvar();toast('Ingrediente adicionado à ficha');render();
}
function exportarCustosCSV(){
  const n=v=>v.toFixed(2).replace('.',',');
  baixarCSV('custos-cmv-seu-burguer.csv',
    [['Prato','Categoria','Preço base (balcão)',...CANAIS.slice(1).map(c=>'Preço '+c),
      'Custo (ficha técnica)','Margem balcão R$','CMV balcão %',
      ...CANAIS.slice(1).map(c=>'CMV líquido '+c+' %'),'Semáforo'],
     ...linhasCusto().map(({p,preco,custo,cmv,margem})=>[p.nome,p.cat,n(preco),
       ...CANAIS.slice(1).map(c=>n(precoCanal(p,c))),n(custo),n(margem),
       cmv.toFixed(1).replace('.',','),
       ...CANAIS.slice(1).map(c=>cmvLiquidoPrato(p,c).toFixed(1).replace('.',',')),
       semaforo(cmv)[0]])]);
}

// ---------- financeiro ----------
function telaFinanceiro(){
  const vs=validos();
  const total=vs.reduce((s,p)=>s+p.total,0);
  const porCanal=CANAIS.map(c=>[c,vs.filter(p=>p.canal===c).reduce((s,p)=>s+p.total,0)]);
  const pags={};vs.forEach(p=>pagamentosDe(p).forEach(x=>pags[x.forma]=(pags[x.forma]||0)+x.valor));
  const descontos=vs.reduce((s2,p)=>s2+descontoDe(p),0);
  const fiado=DB.contas.filter(c=>c.tipo==='receber'&&c.status==='aberta').reduce((s2,c)=>s2+c.valor,0);
  const mais={};vs.forEach(p=>p.itens.forEach(i=>mais[i.pid]=(mais[i.pid]||0)+i.q));
  const top=Object.entries(mais).sort((a,b)=>b[1]-a[1]).slice(0,6);
  const custo=vs.reduce((s,p)=>s+custoPedido(p),0);
  app().innerHTML=head('Financeiro e relatórios','Vendas, canais, pagamentos e custo estimado de insumos (demonstração)',
    `<button class="btn" onclick="exportarVendasCSV()">Exportar vendas CSV</button>
     <button class="btn" onclick="window.print()">Imprimir relatório</button>`)
  +`<div class="grid">
    ${kpiCard(fmt(total),'Vendas no período')}
    ${kpiCard(vs.length,'Pedidos')}
    ${kpiCard(vs.length?fmt(total/vs.length):'R$ 0','Ticket médio')}
    ${kpiCard(fmt(custo),`Custo dos itens vendidos · CMV ${total?pct(custo/total*100):'—'}`)}
    ${kpiCard(fmt(total-custo),'Margem bruta (vendas − custo)')}
    ${kpiCard(fmt(vs.reduce((s,p)=>s+comissaoPedido(p),0)),'Comissões dos apps (taxa configurada)')}
    ${kpiCard(fmt(vs.reduce((s,p)=>s+liquidoPedido(p),0)-custo),'Margem após comissões')}
    ${kpiCard(fmt(descontos),'Descontos concedidos')}
    ${kpiCard(fmt(fiado),'A receber (fiado e contas abertas)')}
  </div>
  <div class="two-col" style="margin-top:16px">
    <div class="card"><h3>Vendas por canal</h3><div class="chart-box"><canvas id="fin-canais"></canvas></div></div>
    <div class="card"><h3>Formas de pagamento</h3><div class="chart-box"><canvas id="fin-pags"></canvas></div></div>
  </div>
  <div class="two-col" style="margin-top:16px">
    <div class="card"><h3>Detalhe por canal</h3>
      ${porCanal.map(([c,v])=>{const com=vs.filter(p=>p.canal===c).reduce((s,p)=>s+comissaoPedido(p),0);
        return `<div class="linha"><span>${canalBadge(c)} <span class="muted small">comissão ${pct(comissaoCanal(c))}</span></span>
        <span class="small">${fmt(v)}${com?` − ${fmt(com)} = <strong>${fmt(v-com)}</strong>`:''}</span></div>`;}).join('')}</div>
    <div class="card"><h3>Mais vendidos</h3>
      ${top.map(([id,qt])=>`<div class="linha"><span>${prod(id).nome}</span><strong>${qt} un</strong></div>`).join('')||'<p class="muted">Sem vendas.</p>'}</div>
  </div>
  <p class="small muted" style="margin-top:14px">CMV = custo dos itens vendidos ÷ faturamento. Detalhe por prato e por canal em Custos & CMV. Comissões usam a taxa configurada em Preços por canal (padrão 25% nos apps, editável por canal). Fluxo de caixa e conciliação entram com o backend (ver plano de integrações).</p>`;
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
  const n=v=>v.toFixed(2).replace('.',',');
  baixarCSV('vendas-seu-burguer.csv',[['Pedido','Data','Canal','Cliente','Tipo','Pagamentos','Status','Subtotal','Desconto','Motivo/cupom desconto','Total (preço do canal)','Comissão app','Receita líquida'],
    ...DB.pedidos.map(p=>[p.id,new Date(p.criado).toLocaleString('pt-BR'),p.canal,p.cliente,p.tipo,
      pagamentosDe(p).map(x=>x.forma+' '+n(x.valor)).join(' + '),p.status,
      n(subtotalDe(p)),n(descontoDe(p)),
      [p.desconto?.cupom,p.desconto?.motivo].filter(Boolean).join(' · '),
      n(p.total),n(comissaoPedido(p)),n(liquidoPedido(p))])]);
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
  <div class="card" style="margin-top:16px"><h3>Importar do iFood</h3>
    <p class="small muted">Cardápio capturado da página pública da loja no iFood em ${IFOOD_IMPORT.data}: 41 itens (10 hambúrgueres, 2 tortilhas, 20 adicionais, 9 bebidas), pedido mínimo ${fmt(IFOOD_IMPORT.pedidoMinimo)}. Importar alimenta <strong>só a coluna de preço iFood</strong> (preço por canal): o preço do balcão/cardápio próprio não muda. Itens novos entram com selo iFood; itens locais sem correspondente (Vegano, Apimentado, combos, porções, chopp) e as fichas técnicas/CMV são mantidos.</p>
    <div class="linha"><span>Status</span><strong>${DB.ifood&&DB.ifood.aplicado?'Coluna iFood importada':'Coluna iFood pela fórmula (base + acréscimo)'}</strong></div>
    <p style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px">
      <button class="btn btn-gold" onclick="importarIfood()">Importar do iFood</button>
      <button class="btn" onclick="ir('precos')">Preços por canal</button>
      ${DB.ifood&&DB.ifood.aplicado?'<button class="btn" onclick="desfazerImportacaoIfood()">Limpar coluna iFood</button>':''}
    </p>
    <p class="small muted">Exemplo: Seu Clássico <strong>R$ 20 no balcão · R$ 25 no iFood</strong> — a diferença cobre a porcentagem do app. Ajuste acréscimo e comissão de cada canal em Preços por canal.</p>
  </div>
  <div class="card" style="margin-top:16px"><h3>Dados da loja</h3>
    <div class="linha"><span>Nome</span><strong>Seu Burguer</strong></div>
    <div class="linha"><span>Endereço</span><strong>Rua Tuiuti, 2083 — Centro, Santa Maria/RS · 97050-421</strong></div>
    <div class="linha"><span>Horário</span><strong>Todos os dias, das 11h às 23h</strong></div>
    <div class="linha"><span>WhatsApp</span><strong>(55) 99170-1028</strong></div>
    <div class="linha"><span>Instagram / TikTok</span><strong>@seu.burguer.sb</strong></div>
  </div>`;
}

// ---------- entregas / motoboys ----------
function atribuirMotoboy(pedidoId,motoboyId){
  const p=DB.pedidos.find(x=>x.id===pedidoId);const m=DB.motoboys.find(x=>x.id===motoboyId);
  p.motoboyId=motoboyId||null;p.taxaEntrega=m?m.taxaPadrao:0;salvar();
  toast(m?`Pedido #${pedidoId} atribuído a ${esc(m.nome)} (taxa ${fmt(m.taxaPadrao)})`:'Motoboy removido do pedido');render();}
function adicionarPagamentoPedido(id){
  const p=DB.pedidos.find(x=>x.id===id);
  const forma=document.getElementById('fecha-forma').value;
  const valor=parseFloat(document.getElementById('fecha-valor').value.replace(',','.'))||0;
  if(valor<=0){toast('Informe o valor');return;}
  const restante=validarPagamentos(p.total,pagamentosDe(p)).restante;
  const pag={forma,valor:arred(Math.min(valor,restante||valor))};
  if(forma==='Dinheiro'&&valor>pag.valor)pag.recebido=arred(valor);
  p.pagamentos=[...pagamentosDe(p),pag];p.pagamento=resumoPagamentos(p.pagamentos);
  if(forma==='Fiado / a receber')DB.contas.unshift({id:'conta-'+(++seq),tipo:'receber',
    descricao:`Fiado — pedido #${p.id} (${p.cliente})`,categoria:'Vendas',valor:pag.valor,
    vencimento:new Date(Date.now()+7*86400000).toISOString().slice(0,10),status:'aberta',baixaEm:null,pedidoId:p.id});
  salvar();toast(`Pagamento registrado no pedido #${id}: ${forma} ${fmt(pag.valor)}`);render();}
let mostrarFormMotoboy=false;
function telaEntregas(){
  const entregas=DB.pedidos.filter(p=>p.tipo==='delivery'&&p.status!=='cancelado');
  const pendentes=entregas.filter(p=>['novo','preparando','pronto','saiu'].includes(p.status));
  app().innerHTML=head('Entregas e motoboys','Cadastro, atribuição de entrega, taxa e acompanhamento (demonstração)',
    `<button class="btn btn-gold" onclick="mostrarFormMotoboy=!mostrarFormMotoboy;render()">${mostrarFormMotoboy?'Fechar cadastro':'+ Novo motoboy'}</button>`)
  +`<div class="grid">
    ${kpiCard(pendentes.length,'Entregas em andamento')}
    ${kpiCard(pendentes.filter(p=>!p.motoboyId).length,'Sem motoboy atribuído')}
    ${kpiCard(fmt(entregas.reduce((s,p)=>s+(p.taxaEntrega||0),0)),'Taxas de entrega no período')}
    ${kpiCard(DB.motoboys.filter(m=>m.ativo).length,'Motoboys ativos')}
  </div>
  ${mostrarFormMotoboy?`<div class="card" style="margin-top:14px"><h3>Cadastrar motoboy</h3>
    <div class="form-grid">
      <label>Nome<input id="moto-nome" placeholder="Nome"></label>
      <label>Telefone<input id="moto-tel" placeholder="(55) 99999-0000"></label>
      <label>Veículo<input id="moto-veiculo" placeholder="Moto própria / da loja"></label>
      <label>Taxa padrão por entrega (R$)<input id="moto-taxa" type="number" step="0.5" min="0" value="7"></label>
    </div>
    <button class="btn btn-gold" style="margin-top:12px" onclick="cadastrarMotoboy()">Salvar motoboy</button></div>`:''}
  <h2>Motoboys</h2>
  <div class="table-wrap"><table><thead><tr><th>Nome</th><th>Telefone</th><th>Veículo</th><th>Taxa/entrega</th><th>Entregas</th><th>Taxas acumuladas</th><th>Status</th><th></th></tr></thead><tbody>
  ${DB.motoboys.map(m=>{const ds=entregas.filter(p=>p.motoboyId===m.id);return `<tr>
    <td><strong>${esc(m.nome)}</strong></td><td>${esc(m.telefone||'—')}</td><td>${esc(m.veiculo||'—')}</td>
    <td>R$ <input class="input-mini" type="number" step="0.5" min="0" value="${m.taxaPadrao}"
      onchange="editarMotoboy('${m.id}','taxaPadrao',this.value)" aria-label="Taxa de ${esc(m.nome)}"></td>
    <td>${ds.length}</td><td>${fmt(ds.reduce((s,p)=>s+(p.taxaEntrega||0),0))}</td>
    <td>${m.ativo?'<span class="ok">Ativo</span>':'<span class="muted">Inativo</span>'}</td>
    <td><button class="btn btn-sm" onclick="editarMotoboy('${m.id}','ativo',${!m.ativo})">${m.ativo?'Desativar':'Ativar'}</button></td></tr>`;}).join('')}
  </tbody></table></div>
  <h2>Entregas</h2>
  <div class="table-wrap"><table><thead><tr><th>Pedido</th><th>Canal</th><th>Cliente</th><th>Status</th><th>Motoboy</th><th>Taxa</th><th>Total</th><th></th></tr></thead><tbody>
  ${entregas.slice(0,20).map(p=>`<tr><td><strong>#${p.id}</strong></td><td>${canalBadge(p.canal)}</td>
    <td>${esc(p.cliente)}</td><td>${statusBadge(p.status)}</td>
    <td><select onchange="atribuirMotoboy(${p.id},this.value)" aria-label="Motoboy do pedido ${p.id}" style="width:auto;padding:6px">
      <option value="">— atribuir —</option>
      ${DB.motoboys.filter(m=>m.ativo).map(m=>`<option value="${m.id}" ${p.motoboyId===m.id?'selected':''}>${esc(m.nome)}</option>`).join('')}</select></td>
    <td>${fmt(p.taxaEntrega||0)}</td><td><strong>${fmt(p.total)}</strong></td>
    <td style="white-space:nowrap">${p.status==='pronto'?`<button class="btn btn-sm btn-gold" onclick="mudarStatus(${p.id},'saiu')">Saiu p/ entrega</button>`:''}
    ${p.status==='saiu'?`<button class="btn btn-sm btn-gold" onclick="mudarStatus(${p.id},'entregue')">Entregue</button>`:''}
    <button class="btn btn-sm" onclick="abrirPedido(${p.id})">Abrir</button></td></tr>`).join('')
    ||'<tr><td colspan="8">Nenhuma entrega ainda.</td></tr>'}
  </tbody></table></div>
  <p class="small muted" style="margin-top:10px">Atribuir um motoboy grava a taxa padrão dele no pedido. Rastreamento em tempo real e repasse automático entram com o backend.</p>`;
}
function cadastrarMotoboy(){
  const nome=document.getElementById('moto-nome').value.trim();
  if(!nome){toast('Informe o nome do motoboy');return;}
  DB.motoboys.push({id:'moto-'+(++seq),nome,telefone:document.getElementById('moto-tel').value.trim(),
    veiculo:document.getElementById('moto-veiculo').value.trim(),
    taxaPadrao:parseFloat(document.getElementById('moto-taxa').value)||0,ativo:true});
  mostrarFormMotoboy=false;salvar();toast('Motoboy cadastrado: '+nome);render();}
function editarMotoboy(id,campo,valor){
  const m=DB.motoboys.find(x=>x.id===id);
  m[campo]=campo==='taxaPadrao'?Math.max(0,parseFloat(String(valor).replace(',','.'))||0):valor;
  salvar();toast('Motoboy atualizado');render();}

// ---------- contas a pagar / receber ----------
let filtroConta='todas',mostrarFormConta=false;
function telaContas(){
  const hojeISO=new Date().toISOString().slice(0,10);
  const em3=new Date(Date.now()+3*86400000).toISOString().slice(0,10);
  const abertas=DB.contas.filter(c=>c.status==='aberta');
  const pagar=abertas.filter(c=>c.tipo==='pagar'),receber=abertas.filter(c=>c.tipo==='receber');
  const vencidas=abertas.filter(c=>c.vencimento<hojeISO);
  const lista=DB.contas.filter(c=>filtroConta==='todas'||c.tipo===filtroConta)
    .sort((a,b)=>(a.status===b.status?a.vencimento.localeCompare(b.vencimento):a.status==='aberta'?-1:1));
  app().innerHTML=head('Contas a pagar e receber','Lançamentos com vencimento, baixa e alerta de vencidas (demonstração)',
    `<button class="btn btn-gold" onclick="mostrarFormConta=!mostrarFormConta;render()">${mostrarFormConta?'Fechar lançamento':'+ Novo lançamento'}</button>
     <button class="btn" onclick="exportarContasCSV()">Exportar CSV</button>`)
  +`<div class="grid">
    ${kpiCard(fmt(pagar.reduce((s,c)=>s+c.valor,0)),'Total a pagar (aberto)')}
    ${kpiCard(fmt(receber.reduce((s,c)=>s+c.valor,0)),'Total a receber (aberto)')}
    ${kpiCard(`<span style="color:${vencidas.length?'var(--danger)':'var(--ok)'}">${vencidas.length}</span>`,'Contas vencidas')}
    ${kpiCard(abertas.filter(c=>c.vencimento>=hojeISO&&c.vencimento<=em3).length,'Vencendo em até 3 dias')}
  </div>
  ${vencidas.length?`<div class="card" style="margin-top:14px;border-color:#f0c9c6"><strong class="alerta">Vencidas:</strong> ${vencidas.map(c=>`${esc(c.descricao)} (${fmt(c.valor)} · ${c.vencimento.split('-').reverse().join('/')})`).join(' · ')}</div>`:''}
  ${mostrarFormConta?`<div class="card" style="margin-top:14px"><h3>Novo lançamento</h3>
    <div class="form-grid">
      <label>Tipo<select id="conta-tipo"><option value="pagar">A pagar</option><option value="receber">A receber</option></select></label>
      <label>Descrição<input id="conta-desc" placeholder="Ex.: Fornecedor de carne"></label>
      <label>Categoria<input id="conta-cat" placeholder="Ex.: Insumos, Estrutura, Vendas"></label>
      <label>Valor (R$)<input id="conta-valor" type="number" step="0.01" min="0"></label>
      <label>Vencimento<input id="conta-venc" type="date" value="${hojeISO}"></label>
    </div>
    <button class="btn btn-gold" style="margin-top:12px" onclick="cadastrarConta()">Salvar lançamento</button></div>`:''}
  <div class="chips" style="margin:16px 0 12px">
    ${[['todas','Todas'],['pagar','A pagar'],['receber','A receber']].map(([v,l])=>
      `<button class="chip ${filtroConta===v?'ativo':''}" onclick="filtroConta='${v}';render()">${l}</button>`).join('')}
  </div>
  <div class="table-wrap"><table><thead><tr><th>Tipo</th><th>Descrição</th><th>Categoria</th><th>Valor</th><th>Vencimento</th><th>Status</th><th></th></tr></thead><tbody>
  ${lista.map(c=>{const vencida=c.status==='aberta'&&c.vencimento<hojeISO;return `<tr>
    <td>${c.tipo==='pagar'?'<span class="badge st-cancelado">a pagar</span>':'<span class="badge st-pronto">a receber</span>'}</td>
    <td><strong>${esc(c.descricao)}</strong></td><td>${esc(c.categoria||'—')}</td>
    <td><strong>${fmt(c.valor)}</strong></td>
    <td class="${vencida?'alerta':''}">${c.vencimento.split('-').reverse().join('/')}${vencida?' · vencida':''}</td>
    <td>${c.status==='aberta'?'<span class="warn">aberta</span>':'<span class="ok">'+(c.tipo==='pagar'?'paga':'recebida')+(c.baixaEm?' em '+c.baixaEm.split('-').reverse().join('/'):'')+'</span>'}</td>
    <td style="white-space:nowrap">${c.status==='aberta'
      ?`<button class="btn btn-sm btn-gold" onclick="baixarConta('${c.id}')">${c.tipo==='pagar'?'Dar baixa (paguei)':'Dar baixa (recebi)'}</button>`
      :`<button class="btn btn-sm" onclick="reabrirConta('${c.id}')">Reabrir</button>`}
      <button class="btn btn-sm" onclick="excluirConta('${c.id}')">Excluir</button></td></tr>`;}).join('')
    ||'<tr><td colspan="7">Nenhum lançamento.</td></tr>'}
  </tbody></table></div>
  <p class="small muted" style="margin-top:10px">Venda no <strong>fiado</strong> pelo caixa ou pelo fechamento do pedido gera automaticamente uma conta a receber com vencimento em 7 dias.</p>`;
}
function cadastrarConta(){
  const desc=document.getElementById('conta-desc').value.trim();
  const valor=parseFloat(document.getElementById('conta-valor').value)||0;
  if(!desc||valor<=0){toast('Informe descrição e valor');return;}
  DB.contas.unshift({id:'conta-'+(++seq),tipo:document.getElementById('conta-tipo').value,
    descricao:desc,categoria:document.getElementById('conta-cat').value.trim(),valor,
    vencimento:document.getElementById('conta-venc').value||new Date().toISOString().slice(0,10),
    status:'aberta',baixaEm:null});
  mostrarFormConta=false;salvar();toast('Lançamento criado');render();}
function baixarConta(id){const c=DB.contas.find(x=>x.id===id);
  c.status=c.tipo==='pagar'?'paga':'recebida';c.baixaEm=new Date().toISOString().slice(0,10);
  salvar();toast('Baixa registrada: '+c.descricao);render();}
function reabrirConta(id){const c=DB.contas.find(x=>x.id===id);c.status='aberta';c.baixaEm=null;salvar();render();}
function excluirConta(id){if(!confirm('Excluir este lançamento?'))return;
  DB.contas=DB.contas.filter(x=>x.id!==id);salvar();toast('Lançamento excluído');render();}
function exportarContasCSV(){
  baixarCSV('contas-seu-burguer.csv',[['Tipo','Descrição','Categoria','Valor','Vencimento','Status','Baixa em'],
    ...DB.contas.map(c=>[c.tipo,c.descricao,c.categoria||'',c.valor.toFixed(2).replace('.',','),
      c.vencimento.split('-').reverse().join('/'),c.status,c.baixaEm?c.baixaEm.split('-').reverse().join('/'):''])]);}

// ---------- promoções / cupons ----------
let mostrarFormCupom=false;
function telaPromocoes(){
  const hojeISO=new Date().toISOString().slice(0,10);
  app().innerHTML=head('Promoções e cupons','Cupons configuráveis valem no cardápio digital (e o desconto do caixa convive com eles)',
    `<button class="btn btn-gold" onclick="mostrarFormCupom=!mostrarFormCupom;render()">${mostrarFormCupom?'Fechar cadastro':'+ Novo cupom'}</button>`)
  +`<div class="grid">
    ${kpiCard(DB.cupons.filter(c=>c.ativo).length,'Cupons ativos')}
    ${kpiCard(DB.pedidos.filter(p=>p.desconto?.cupom).length,'Pedidos com cupom')}
    ${kpiCard(fmt(DB.pedidos.reduce((s,p)=>s+descontoDe(p),0)),'Descontos concedidos no período')}
  </div>
  ${mostrarFormCupom?`<div class="card" style="margin-top:14px"><h3>Novo cupom</h3>
    <div class="form-grid">
      <label>Código<input id="cupom-codigo" placeholder="Ex.: EXTRA15" style="text-transform:uppercase"></label>
      <label>Tipo<select id="cupom-tipo"><option value="%">% de desconto</option><option value="R$">R$ de desconto</option></select></label>
      <label>Valor<input id="cupom-valor" type="number" step="0.01" min="0" placeholder="10"></label>
      <label>Validade (opcional)<input id="cupom-validade" type="date"></label>
      <label>Descrição<input id="cupom-desc" placeholder="Ex.: 15% no fim de semana"></label>
    </div>
    <button class="btn btn-gold" style="margin-top:12px" onclick="cadastrarCupom()">Salvar cupom</button></div>`:''}
  <div class="table-wrap" style="margin-top:16px"><table><thead><tr><th>Código</th><th>Desconto</th><th>Descrição</th><th>Validade</th><th>Usos</th><th>Status</th><th></th></tr></thead><tbody>
  ${DB.cupons.map(c=>{const vencido=c.validade&&c.validade<hojeISO;return `<tr>
    <td><strong>${esc(c.codigo)}</strong></td>
    <td>${c.tipo==='%'?c.valor+'%':fmt(c.valor)}</td><td class="small">${esc(c.descricao||'—')}</td>
    <td>${c.validade?c.validade.split('-').reverse().join('/'):'sem validade'}</td>
    <td>${DB.pedidos.filter(p=>p.desconto?.cupom===c.codigo).length}</td>
    <td>${!c.ativo?'<span class="muted">inativo</span>':vencido?'<span class="alerta">vencido</span>':'<span class="ok">ativo</span>'}</td>
    <td style="white-space:nowrap"><button class="btn btn-sm" onclick="alternarCupom('${c.id}')">${c.ativo?'Desativar':'Ativar'}</button>
    <button class="btn btn-sm" onclick="excluirCupom('${c.id}')">Excluir</button></td></tr>`;}).join('')}
  </tbody></table></div>
  <div class="card" style="margin-top:16px"><h3>Promoções da reabertura (aprovadas)</h3>
    <div class="linha"><span>Cupom VOLTEI10 — 10% no 1º pedido delivery de seguidor, 05/01 a 11/01/2027</span><span class="ok">configurado</span></div>
    <div class="linha"><span>Batata frita 150g para os 30 primeiros pedidos delivery de 05/01/2027</span><span class="muted small">controlar na fila de pedidos do dia</span></div>
  </div>`;
}
function cadastrarCupom(){
  const codigo=document.getElementById('cupom-codigo').value.trim().toUpperCase();
  const valor=parseFloat(document.getElementById('cupom-valor').value)||0;
  if(!codigo||valor<=0){toast('Informe código e valor do cupom');return;}
  if(DB.cupons.some(c=>c.codigo===codigo)){toast('Já existe cupom com esse código');return;}
  DB.cupons.unshift({id:'cupom-'+(++seq),codigo,tipo:document.getElementById('cupom-tipo').value,valor,
    validade:document.getElementById('cupom-validade').value,
    descricao:document.getElementById('cupom-desc').value.trim(),ativo:true});
  mostrarFormCupom=false;salvar();toast('Cupom criado: '+codigo);render();}
function alternarCupom(id){const c=DB.cupons.find(x=>x.id===id);c.ativo=!c.ativo;salvar();render();}
function excluirCupom(id){if(!confirm('Excluir este cupom?'))return;
  DB.cupons=DB.cupons.filter(x=>x.id!==id);salvar();toast('Cupom excluído');render();}


// ---------- clientes ----------
let clienteAberto=null,buscaCliente='',ordemClientes='compras',mostrarFormNovoCliente=false;
function abrirCliente(id){clienteAberto=id;tela='clientes';montarMenu();render();
  document.getElementById('cliente-detalhe')?.scrollIntoView({behavior:'smooth'});}
const dataBR=iso=>iso?new Date(iso).toLocaleDateString('pt-BR'):'—';
function telaClientes(){
  const q=(buscaCliente||buscaGlobal).trim().toLowerCase();
  let lista=DB.clientes.map(c=>({c,st:statsCliente(c)}))
    .filter(({c})=>!q||c.nome.toLowerCase().includes(q)||soDigitos(c.telefone).includes(soDigitos(q))
      ||(c.endereco||'').toLowerCase().includes(q));
  lista.sort((a,b)=>ordemClientes==='gasto'?b.st.gasto-a.st.gasto
    :ordemClientes==='recente'?new Date(b.st.ultima||0)-new Date(a.st.ultima||0)
    :b.st.compras-a.st.compras||b.st.gasto-a.st.gasto);
  const todos=DB.clientes.map(c=>statsCliente(c));
  const novos=validos().filter(p=>numeroDaCompra(p)===1).length;
  app().innerHTML=head('Clientes','Quem compra, quantas vezes já comprou e quanto já gastou — em todos os canais',
    `<button class="btn btn-gold" onclick="mostrarFormNovoCliente=!mostrarFormNovoCliente;render()">${mostrarFormNovoCliente?'Fechar cadastro':'+ Novo cliente'}</button>
     <button class="btn" onclick="exportarClientesCSV()">Exportar CSV</button>`)
  +`<div class="grid">
    ${kpiCard(DB.clientes.length,'Clientes cadastrados')}
    ${kpiCard(todos.filter(st=>st.compras>=5).length,'Clientes fiéis (5+ compras)')}
    ${kpiCard(novos,'Primeiras compras registradas')}
    ${kpiCard(DB.clientes.reduce((s,c)=>s+c.pontos,0),'Pontos de fidelidade em circulação')}
  </div>
  <p class="small muted" style="margin-top:10px">Identificação: pelo <strong>telefone</strong> (balcão, cardápio digital e WhatsApp) ou pelo
  <strong>identificador do cliente no app</strong> (iFood, 99Food, Keeta — quando a API estiver integrada; ver plano de integrações).
  Pedidos cancelados não contam como compra.</p>
  ${mostrarFormNovoCliente?`<div class="card" style="margin-top:14px"><h3>Novo cliente</h3>
    <div class="form-grid">
      <label>Nome<input id="ncli-nome" placeholder="Nome"></label>
      <label>Telefone<input id="ncli-tel" placeholder="55999990000"></label>
      <label>Endereço<input id="ncli-end" placeholder="Rua, número, bairro"></label>
    </div>
    <button class="btn btn-gold" style="margin-top:12px" onclick="cadastrarClienteCompleto()">Salvar cliente</button></div>`:''}
  <div class="toolbar" style="margin-top:14px">
    <input placeholder="Buscar por nome, telefone ou endereço…" value="${esc(buscaCliente)}"
      oninput="buscaCliente=this.value;render();const el=document.querySelector('.toolbar input');el.focus();el.setSelectionRange(el.value.length,el.value.length)" style="min-width:260px">
    <select onchange="ordemClientes=this.value;render()" aria-label="Ordenar clientes">
      <option value="compras" ${ordemClientes==='compras'?'selected':''}>Ranking: mais compras</option>
      <option value="gasto" ${ordemClientes==='gasto'?'selected':''}>Ranking: maior gasto</option>
      <option value="recente" ${ordemClientes==='recente'?'selected':''}>Compra mais recente</option>
    </select>
    <span class="muted small">${lista.length} cliente(s)</span>
  </div>
  <div class="table-wrap"><table><thead><tr><th>#</th><th>Cliente</th><th>Telefone</th><th>Compras</th><th>Total gasto</th><th>Ticket médio</th><th>1ª compra</th><th>Última compra</th><th>Pontos</th><th></th></tr></thead><tbody>
  ${lista.map(({c,st},i)=>`<tr>
    <td>${i+1}</td>
    <td><strong>${esc(c.nome)}</strong>${st.compras>=5?' <span class="selo-compra compra-fiel">Cliente fiel</span>':st.compras===1?' <span class="selo-compra compra-1">Novo</span>':''}
      ${c.endereco?`<div class="small muted">${esc(c.endereco)}</div>`:''}
      ${Object.keys(c.canalIds||{}).length?`<div class="small muted">Apps: ${Object.keys(c.canalIds).join(', ')}</div>`:''}</td>
    <td>${esc(c.telefone||'—')}</td>
    <td><strong>${st.compras}</strong></td><td>${fmt(st.gasto)}</td><td>${st.compras?fmt(st.ticket):'—'}</td>
    <td>${dataBR(st.primeira)}</td><td>${dataBR(st.ultima)}</td><td>${c.pontos}</td>
    <td><button class="btn btn-sm" onclick="abrirCliente('${c.id}')">Histórico</button></td></tr>`).join('')
    ||'<tr><td colspan="10">Nenhum cliente encontrado.</td></tr>'}
  </tbody></table></div>
  <div id="cliente-detalhe">${clienteAberto?detalheCliente(clienteAberto):''}</div>`;
}
function detalheCliente(id){
  const cli=clientePorId(id);if(!cli)return '';
  const st=statsCliente(cli),f=DB.fidelidade;
  const hist=[...st.pedidos].reverse();
  return `<div class="card" style="margin-top:16px">
  <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;align-items:center">
    <h2 style="margin:0">${esc(cli.nome)}</h2>
    <span>${st.compras?`<span class="selo-compra ${st.compras>=5?'compra-fiel':st.compras===1?'compra-1':'compra-4'} selo-grande">${rotuloCompra(st.compras)}</span>`:'<span class="muted small">Ainda sem compras</span>'}</span></div>
  <div class="grid" style="margin-top:14px">
    ${kpiCard(st.compras,'Compras (total)')}
    ${kpiCard(fmt(st.gasto),'Total gasto')}
    ${kpiCard(st.compras?fmt(st.ticket):'—','Ticket médio')}
    ${kpiCard(cli.pontos,'Pontos de fidelidade')}
  </div>
  <p class="small muted" style="margin-top:10px">Cliente desde ${dataBR(st.primeira)} · última compra ${dataBR(st.ultima)}
    ${cli.comprasAnteriores?` · inclui ${cli.comprasAnteriores} compra(s) anteriores ao sistema (${fmt(cli.gastoAnterior||0)})`:''}
    ${Object.keys(cli.canalIds||{}).length?' · identificado nos apps: '+Object.keys(cli.canalIds).join(', '):''}</p>
  <div class="form-grid">
    <label>Telefone<input id="edit-cli-tel" value="${esc(cli.telefone||'')}" placeholder="55999990000"></label>
    <label>Endereço<input id="edit-cli-end" value="${esc(cli.endereco||'')}" placeholder="Rua, número, bairro"></label>
  </div>
  <p style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
    <button class="btn btn-sm btn-gold" onclick="salvarCliente('${cli.id}')">Salvar telefone/endereço</button>
    <button class="btn btn-sm" onclick="ir('fidelidade')">Fidelidade (${cli.pontos} pontos${cli.pontos>=f.pontosResgate?' · resgate de '+fmt(f.valorResgate)+' disponível':''})</button>
    ${cli.telefone?`<a class="btn btn-sm" target="_blank" rel="noopener" href="https://wa.me/${soDigitos(cli.telefone)}">Chamar no WhatsApp</a>`:''}
  </p>
  <h3 style="margin-top:16px">Histórico de pedidos</h3>
  ${hist.length?`<div class="table-wrap"><table><thead><tr><th>Compra</th><th>Pedido</th><th>Data</th><th>Canal</th><th>Itens</th><th>Total</th><th>Status</th><th></th></tr></thead><tbody>
    ${hist.map(p=>`<tr><td>${seloCompra(p)}</td><td><strong>#${p.id}</strong></td>
      <td>${new Date(p.criado).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}</td>
      <td>${canalBadge(p.canal)}</td>
      <td class="small">${p.itens.map(i=>`${i.q}x ${prod(i.pid).nome}`).join(', ')}</td>
      <td><strong>${fmt(p.total)}</strong></td><td>${statusBadge(p.status)}</td>
      <td><button class="btn btn-sm" onclick="abrirPedido(${p.id})">Abrir</button></td></tr>`).join('')}
    </tbody></table></div>`:'<p class="muted">Nenhum pedido registrado no sistema ainda.</p>'}
  </div>`;
}
function cadastrarClienteCompleto(){
  const nome=document.getElementById('ncli-nome').value.trim();
  if(!nome){toast('Informe o nome do cliente');return;}
  const tel=soDigitos(document.getElementById('ncli-tel').value);
  if(tel&&DB.clientes.some(c=>soDigitos(c.telefone)===tel)){toast('Já existe cliente com esse telefone');return;}
  const cli={id:'cli-'+(++seq),nome,telefone:tel,
    endereco:document.getElementById('ncli-end').value.trim(),pontos:0,canalIds:{},
    comprasAnteriores:0,gastoAnterior:0,primeiraCompraEm:null};
  DB.clientes.push(cli);mostrarFormNovoCliente=false;clienteAberto=cli.id;
  salvar();toast('Cliente cadastrado: '+nome);render();}
function salvarCliente(id){
  const cli=clientePorId(id);if(!cli)return;
  cli.telefone=soDigitos(document.getElementById('edit-cli-tel').value);
  cli.endereco=document.getElementById('edit-cli-end').value.trim();
  salvar();toast('Cliente atualizado: '+cli.nome);render();}
function exportarClientesCSV(){
  baixarCSV('clientes-seu-burguer.csv',[['Cliente','Telefone','Endereço','Compras','Total gasto','Ticket médio','Primeira compra','Última compra','Pontos','Apps'],
    ...DB.clientes.map(c=>{const st=statsCliente(c);
      return [c.nome,c.telefone||'',c.endereco||'',st.compras,st.gasto.toFixed(2),st.compras?st.ticket.toFixed(2):'',
        st.primeira?st.primeira.slice(0,10):'',st.ultima?st.ultima.slice(0,10):'',c.pontos,Object.keys(c.canalIds||{}).join(' ')];})]);
  toast('CSV de clientes exportado');}

// ---------- fidelidade ----------
let mostrarFormCliente=false;
function telaFidelidade(){
  const f=DB.fidelidade;
  app().innerHTML=head('Fidelidade','Pontos por cliente: ganha comprando, resgata como desconto no caixa',
    `<button class="btn btn-gold" onclick="mostrarFormCliente=!mostrarFormCliente;render()">${mostrarFormCliente?'Fechar cadastro':'+ Novo cliente'}</button>`)
  +`<div class="grid">
    ${kpiCard(DB.clientes.length,'Clientes cadastrados')}
    ${kpiCard(DB.clientes.reduce((s,c)=>s+c.pontos,0),'Pontos em circulação')}
    ${kpiCard(DB.clientes.filter(c=>c.pontos>=f.pontosResgate).length,'Clientes com resgate disponível')}
  </div>
  <div class="card" style="margin-top:14px"><h3>Regras (editáveis)</h3>
    <div class="form-grid">
      <label>Pontos por R$ 1 gasto<input type="number" step="0.5" min="0" value="${f.pontosPorReal}"
        onchange="DB.fidelidade.pontosPorReal=parseFloat(this.value)||0;salvar();toast('Regra atualizada');render()"></label>
      <label>Pontos para resgatar<input type="number" step="10" min="1" value="${f.pontosResgate}"
        onchange="DB.fidelidade.pontosResgate=parseInt(this.value)||100;salvar();toast('Regra atualizada');render()"></label>
      <label>Valor do resgate (R$)<input type="number" step="1" min="0" value="${f.valorResgate}"
        onchange="DB.fidelidade.valorResgate=parseFloat(this.value)||0;salvar();toast('Regra atualizada');render()"></label>
    </div>
    <p class="small muted">Exemplo atual: cada R$ 1 gasto = ${f.pontosPorReal} ponto(s); ${f.pontosResgate} pontos = ${fmt(f.valorResgate)} de desconto no caixa. No cardápio digital, o cliente informa o telefone e já acumula.</p>
  </div>
  ${mostrarFormCliente?`<div class="card" style="margin-top:14px"><h3>Novo cliente</h3>
    <div class="form-grid">
      <label>Nome<input id="cli-nome" placeholder="Nome"></label>
      <label>Telefone<input id="cli-tel" placeholder="55999990000"></label>
      <label>Endereço<input id="cli-end" placeholder="Rua, número, bairro"></label>
      <label>Pontos iniciais<input id="cli-pontos" type="number" min="0" value="0"></label>
    </div>
    <button class="btn btn-gold" style="margin-top:12px" onclick="cadastrarCliente()">Salvar cliente</button></div>`:''}
  <div class="table-wrap" style="margin-top:16px"><table><thead><tr><th>Cliente</th><th>Telefone</th><th>Compras</th><th>Pontos</th><th>Resgate</th><th>Ajuste manual</th></tr></thead><tbody>
  ${DB.clientes.map(c=>`<tr><td><strong>${esc(c.nome)}</strong></td><td>${esc(c.telefone||'—')}</td>
    <td><strong>${statsCliente(c).compras}</strong></td><td><strong>${c.pontos}</strong></td>
    <td>${c.pontos>=f.pontosResgate?`<span class="ok">${fmt(f.valorResgate)} disponível</span>`:`<span class="muted small">faltam ${f.pontosResgate-c.pontos} pontos</span>`}</td>
    <td style="white-space:nowrap"><button class="btn btn-sm" onclick="ajustarPontos('${c.id}',10)">+10</button>
    <button class="btn btn-sm" onclick="ajustarPontos('${c.id}',-10)">−10</button></td></tr>`).join('')
    ||'<tr><td colspan="6">Nenhum cliente cadastrado.</td></tr>'}
  </tbody></table></div>
  <h2>Histórico de pontos</h2>
  <div class="table-wrap"><table><thead><tr><th>Data</th><th>Cliente</th><th>Pontos</th><th>Motivo</th></tr></thead><tbody>
  ${f.historico.slice(0,20).map(h=>`<tr><td>${new Date(h.data).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}</td>
    <td>${esc(h.cliente)}</td><td class="${h.pontos<0?'alerta':'ok'}">${h.pontos>0?'+':''}${h.pontos}</td>
    <td class="small">${esc(h.motivo)}</td></tr>`).join('')||'<tr><td colspan="4">Sem movimentações.</td></tr>'}
  </tbody></table></div>`;
}
function cadastrarCliente(){
  const nome=document.getElementById('cli-nome').value.trim();
  if(!nome){toast('Informe o nome do cliente');return;}
  const pontos=parseInt(document.getElementById('cli-pontos').value)||0;
  DB.clientes.push({id:'cli-'+(++seq),nome,telefone:document.getElementById('cli-tel').value.replace(/\D/g,''),
    endereco:document.getElementById('cli-end')?.value.trim()||'',pontos,canalIds:{},
    comprasAnteriores:0,gastoAnterior:0,primeiraCompraEm:null});
  if(pontos)DB.fidelidade.historico.unshift({data:agora(),cliente:nome,pontos,motivo:'Saldo inicial (cadastro)'});
  mostrarFormCliente=false;salvar();toast('Cliente cadastrado: '+nome);render();}
function ajustarPontos(id,delta){
  const c=DB.clientes.find(x=>x.id===id);c.pontos=Math.max(0,c.pontos+delta);
  DB.fidelidade.historico.unshift({data:agora(),cliente:c.nome,pontos:delta,motivo:'Ajuste manual'});
  salvar();toast(`${esc(c.nome)}: ${c.pontos} pontos`);render();}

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
