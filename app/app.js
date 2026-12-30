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
  ];
  const config={lojaAberta:true,delivery:true,retirada:true,balcao:true,taxaEntrega:0,tempoPreparo:25,
    canais:{'Balcão':true,'Cardápio Digital':true,'WhatsApp':true,'iFood':true,'99Food':true,'Keeta':true}};
  const movimentacoes=Object.values(insumos).map(i=>({id:'m'+(++seq),data:agora(),insumoId:i.id,tipo:'estoque inicial',qtd:i.qtd,saldo:i.qtd,motivo:'Saldo inicial da demonstração'}));
  return {insumos,pedidos,seq,config,movimentacoes,precos:{},fichas:{},origens:{},canaisCfg,precosCanal,ifood:{aplicado:true,data:IFOOD_IMPORT.data,pedidoMinimo:IFOOD_IMPORT.pedidoMinimo}};
}
let DB;
try{DB=JSON.parse(localStorage.getItem('seuburguer-mvp'))||null;}catch(e){DB=null;}
if(!DB||!DB.config){DB=seed();aplicarItensIfood();salvar();}else{seq=DB.seq||1000;
  // migração de versões anteriores da demo
  DB.movimentacoes=DB.movimentacoes||[];DB.precos=DB.precos||{};DB.fichas=DB.fichas||{};DB.origens=DB.origens||{};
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
  DB.movimentacoes.unshift({id:'m'+(++seq),data:agora(),insumoId,tipo,qtd,saldo:DB.insumos[insumoId]?.qtd,motivo});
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
function novoPedido(canal,cliente,itens,pagamento,tipo,obs=''){
  itens=itens.map(i=>({...i,precoUnit:precoCanal(prod(i.pid),canal)}));
  const p={id:++seq,canal,cliente,itens,pagamento,status:'novo',tipo,obs,criado:agora(),
    total:itens.reduce((s,i)=>s+i.precoUnit*i.q,0),
    custo:itens.reduce((s,i)=>s+custoPrato(prod(i.pid))*i.q,0)};
  DB.pedidos.unshift(p);const faltas=baixarInsumos(itens,p.id);salvar();return {pedido:p,faltas};}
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
  custos:'<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  financeiro:'<path d="M3 3v18h18"/><path d="M7 15l4-5 3 3 5-7"/>',
  bot:'<path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5Z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/>',
  config:'<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2Z"/>',
};
const ico=(n,s=18)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]||''}</svg>`;
const NAV=[
  ['Operação',[['dashboard','Dashboard'],['pedidos','Pedidos'],['kds','Cozinha · KDS'],['pdv','Caixa / PDV']]],
  ['Vendas',[['cardapio','Cardápio Digital'],['bot','Bot WhatsApp']]],
  ['Gestão',[['estoque','Estoque'],['insumos','Insumos'],['precos','Preços por canal'],['custos','Custos & CMV'],['financeiro','Financeiro'],['config','Configurações']]],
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
    estoque:telaEstoque,insumos:telaInsumos,precos:telaPrecos,custos:telaCustos,financeiro:telaFinanceiro,bot:telaBot,config:telaConfig}[tela])();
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
  ${p.itens.map(i=>`<div class="linha"><span>${i.q}x ${prod(i.pid).nome} <span class="muted small">(${fmt(precoItemPedido(p,i))} no ${p.canal})</span></span><span>${fmt(precoItemPedido(p,i)*i.q)}</span></div>`).join('')}
  <div class="linha"><strong>Total (preço ${p.canal})</strong><strong>${fmt(p.total)}</strong></div>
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
   ${p.itens.map(i=>`<div>${i.q}x ${prod(i.pid).nome} (${fmt(precoItemPedido(p,i))}) .... ${fmt(precoItemPedido(p,i)*i.q)}</div>`).join('')}
   ${p.obs?`<hr><div>OBS: ${esc(p.obs)}</div>`:''}<hr>
   <div><strong>TOTAL (${p.canal}): ${fmt(p.total)}</strong><br>Pagamento: ${esc(p.pagamento)}</div><hr>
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
function gradeProdutos(carrinho,fn,canal='Balcão'){
  const q=buscaGlobal.trim().toLowerCase();
  const cats=[...new Set(CARDAPIO.map(p=>p.cat))];
  return cats.map(cat=>{
    const itens=CARDAPIO.filter(p=>p.cat===cat&&(!q||p.nome.toLowerCase().includes(q)));
    if(!itens.length)return '';
    return `<h2 class="cat-title">${cat}</h2><div class="produtos">
    ${itens.map(p=>`<div class="produto"><h4>${p.nome}${origemDe(p)?` <span class="badge ch-ifood" title="Preço/item importado do iFood em ${IFOOD_IMPORT.data}">iFood</span>`:''}</h4><p>${p.desc}</p>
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
    <label>Pagamento<select id="dig-pag"><option>Pix</option><option>Cartão online</option><option>Cartão na entrega</option><option>Dinheiro</option></select></label>
    <label>Cupom<input id="dig-cupom" placeholder="Ex.: VOLTEI10"></label>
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
    Object.entries(fichaDe(p)).forEach(([ins,qt])=>{if(DB.insumos[ins])pode=Math.min(pode,Math.floor(DB.insumos[ins].qtd/qt));});
    return {...p,pode:pode===Infinity?0:pode};});
  app().innerHTML=head('Estoque de produtos','Quantas unidades de cada item dá para produzir com os insumos atuais (ficha técnica)')
  +`<div class="table-wrap"><table><thead><tr><th>Produto</th><th>Categoria</th><th>Preço</th><th>Dá para fazer</th><th>Status</th></tr></thead><tbody>
  ${produtos.map(p=>`<tr><td><strong>${p.nome}</strong></td><td>${p.cat}</td><td>${fmt(precoDe(p))}</td><td><strong>${p.pode}</strong></td>
    <td>${p.pode===0?'<span class="alerta">Esgotado</span>':p.pode<10?'<span class="warn">Acabando</span>':'<span class="ok">OK</span>'}</td></tr>`).join('')}
  </tbody></table></div>`;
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
     <button class="btn" onclick="exportarInsumosCSV()">Exportar CSV</button>
     <button class="btn" onclick="imprimirRelatorio()">Imprimir</button>`)
  +`<div class="grid">
    ${kpiCard(fmt(valor),'Valor total em estoque')}
    ${kpiCard(Object.keys(DB.insumos).length,'Insumos cadastrados')}
    ${kpiCard(`<span style="color:${alertas.length?'var(--danger)':'var(--ok)'}">${alertas.length}</span>`,'Abaixo do estoque mínimo')}
    ${kpiCard(DB.movimentacoes.length,'Movimentações registradas')}
  </div>
  ${alertas.length?`<div class="card" style="margin-top:14px;border-color:#f0c9c6"><strong class="alerta">Repor:</strong> ${alertas.map(i=>`${i.nome} (${i.qtd} ${i.un} · mín. ${i.min})`).join(' · ')}</div>`:''}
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
    <td><strong>${i.qtd}</strong> ${i.un}</td>
    <td><input class="input-mini" type="number" step="any" min="0" value="${i.min}" onchange="editarInsumo('${i.id}','min',this.value)" aria-label="Estoque mínimo de ${esc(i.nome)}"> ${i.un}</td>
    <td>R$ <input class="input-mini" type="number" step="0.001" min="0" value="${i.custo}" onchange="editarInsumo('${i.id}','custo',this.value)" aria-label="Custo unitário de ${esc(i.nome)}">/${i.un}</td>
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
    <td>${esc(DB.insumos[m.insumoId]?.nome||m.insumoId)}</td><td>${esc(m.tipo)}</td>
    <td class="${m.qtd<0?'alerta':'ok'}">${m.qtd>0?'+':''}${m.qtd} ${DB.insumos[m.insumoId]?.un||''}</td>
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
  salvar();toast(campo==='custo'?`Custo de ${i.nome} atualizado — CMV recalculado`:'Insumo atualizado');render();
}
function movimentarInsumo(id,tipo){
  const i=DB.insumos[id];
  const rotulo={entrada:'Entrada (compra/reposição)',saida:'Saída (perda/uso manual)',ajuste:'Ajuste de inventário (novo saldo)'}[tipo];
  const v=prompt(`${rotulo} — ${i.nome} (saldo atual: ${i.qtd} ${i.un}). Quantidade:`);
  const n=parseFloat((v||'').replace(',','.'));
  if(isNaN(n)||n<0)return;
  const motivo=prompt('Motivo (opcional):')||rotulo;
  let delta;
  if(tipo==='entrada'){delta=n;i.qtd+=n;}
  else if(tipo==='saida'){delta=-n;i.qtd-=n;}
  else{delta=n-i.qtd;i.qtd=n;}
  i.qtd=Math.round(i.qtd*100)/100;
  registrarMov(id,tipo==='ajuste'?'ajuste de inventário':tipo==='entrada'?'entrada manual':'saída manual',Math.round(delta*100)/100,motivo);
  salvar();toast(`Movimentação registrada: ${i.nome} agora tem ${i.qtd} ${i.un}`);render();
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
  ${itens.map(p=>`<tr><td><strong>${p.nome}</strong>${origemDe(p)?' <span class="badge ch-ifood">iFood</span>':''}</td><td>${p.cat}</td>
    <td>R$ <input class="input-mini" type="number" step="0.5" min="0" value="${precoDe(p)}"
      onchange="editarPreco('${p.id}',this.value)" aria-label="Preço base de ${p.nome}"></td>
    ${CANAIS.slice(1).map(c=>`<td>R$ <input class="input-mini" type="number" step="0.5" min="0" value="${precoCanal(p,c)}"
      title="${precoManualCanal(p,c)?'Preço manual/importado deste canal':'Base + '+cfgCanal(c).acrescimo+'% (fórmula)'}"
      onchange="editarPrecoCanal('${p.id}','${c}',this.value)" aria-label="Preço ${c} de ${p.nome}">${precoManualCanal(p,c)?' <span class="muted small" title="manual/importado">●</span>':''}</td>`).join('')}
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
    <td><strong>${p.nome}</strong></td><td>${p.cat}</td>
    <td>R$ <input class="input-mini" type="number" step="0.5" min="0" value="${preco}" onchange="editarPreco('${p.id}',this.value)" aria-label="Preço de ${p.nome}"></td>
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
  return `<h3 style="margin-top:4px">Cálculo aberto — ${p.nome}</h3>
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
  const pags={};vs.forEach(p=>pags[p.pagamento]=(pags[p.pagamento]||0)+p.total);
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
  baixarCSV('vendas-seu-burguer.csv',[['Pedido','Data','Canal','Cliente','Tipo','Pagamento','Status','Total (preço do canal)','Comissão app','Receita líquida'],
    ...DB.pedidos.map(p=>[p.id,new Date(p.criado).toLocaleString('pt-BR'),p.canal,p.cliente,p.tipo,p.pagamento,p.status,
      p.total.toFixed(2).replace('.',','),comissaoPedido(p).toFixed(2).replace('.',','),
      liquidoPedido(p).toFixed(2).replace('.',',')])]);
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
