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

const CANAIS = ['Balcão','Cardápio Digital','WhatsApp','Totem','Mesa QR','iFood','99Food','Keeta'];
const CANAIS_BASE = ['Balcão','Cardápio Digital','WhatsApp','Totem','Mesa QR']; // preço próprio, sem taxa de app
// Preço por canal (decisão do Renato, 29/12/2026): devido à porcentagem dos
// apps de delivery, o preço no balcão é diferente do preço nos apps.
// acrescimo = % sobre o preço base; comissao = % do app sobre a venda.
// Renato (29/12/2026): considerar 25% nos apps de delivery — acréscimo e
// comissão padrão de 25% em iFood, 99Food e Keeta, editáveis por canal em
// Preços por canal (ajustar se o contrato de cada app tiver taxa diferente).
function canaisCfgPadrao(){return {
  'Balcão':{acrescimo:0,comissao:0},'Cardápio Digital':{acrescimo:0,comissao:0},
  'WhatsApp':{acrescimo:0,comissao:0},'Totem':{acrescimo:0,comissao:0},'Mesa QR':{acrescimo:0,comissao:0},'iFood':{acrescimo:25,comissao:25},
  '99Food':{acrescimo:25,comissao:25},'Keeta':{acrescimo:25,comissao:25}};}
function monitorTVPadrao(){return {canais:{'Balcão':true,'Cardápio Digital':true,'WhatsApp':true,'Totem':true,'Mesa QR':true,'iFood':true,'99Food':true,'Keeta':true},
  mostrarNome:true,som:true,pin:'1234',minutosEntregue:10,alertaMin:15};}
function precosCanalPadrao(){
  const pc={};
  Object.entries(IFOOD_IMPORT.precos).forEach(([id,preco])=>pc[id]={iFood:preco});
  IFOOD_IMPORT.novos.forEach(i=>pc[i.id]={iFood:i.preco});
  return pc;}
const STATUS = ['novo','preparando','pronto','saiu','entregue','cancelado'];
// Formas de pagamento aceitas no caixa e no fechamento (pagamento dividido)
const FORMAS_PAGAMENTO=['Dinheiro','Pix','Cartão crédito','Cartão débito','Cheque','Crédito loja','Vale alimentação','Vale refeição','Vale presente','Vale combustível','Fiado / a receber','Outro'];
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
// === lógica pura: controle de caixa (testada em Node) ===
// caixa: {id,nome,responsavel,abertaEm,fechadaEm,status,fundo,movimentos:[]}
// movimento: {id,tipo:'fundo'|'venda'|'suprimento'|'sangria'|'estorno',
//             forma,valor,motivo,data,origem,pedidoId,comandaId}
const caixaAbertoDe=caixas=>(caixas||[]).find(c=>c.status==='aberto')||null;
const sinalMovimento=m=>['sangria','estorno'].includes(m.tipo)?-1:1;
function saldoCaixa(caixa){
  const porForma={};let fundo=0,vendas=0,suprimentos=0,sangrias=0,estornos=0;
  (caixa?.movimentos||[]).forEach(m=>{
    const v=arred((m.valor||0)*sinalMovimento(m));
    porForma[m.forma]=arred((porForma[m.forma]||0)+v);
    if(m.tipo==='fundo')fundo=arred(fundo+m.valor);
    else if(m.tipo==='venda')vendas=arred(vendas+m.valor);
    else if(m.tipo==='suprimento')suprimentos=arred(suprimentos+m.valor);
    else if(m.tipo==='sangria')sangrias=arred(sangrias+m.valor);
    else if(m.tipo==='estorno')estornos=arred(estornos+m.valor);});
  const total=arred(Object.values(porForma).reduce((a,b)=>a+b,0));
  return {porForma,total,fundo,vendas,suprimentos,sangrias,estornos,
    dinheiroEsperado:arred(porForma['Dinheiro']||0)};}
// conferência de fechamento: contado por forma x esperado (saldo)
function conferenciaCaixa(caixa,contado){
  const saldo=saldoCaixa(caixa);
  const formas=[...new Set([...Object.keys(saldo.porForma),...Object.keys(contado||{})])];
  const linhas=formas.map(forma=>{
    const esperado=arred(saldo.porForma[forma]||0);
    const cont=arred(parseFloat(String((contado||{})[forma]??'').replace(',','.'))||0);
    return {forma,esperado,contado:cont,diferenca:arred(cont-esperado)};})
    .sort((a,b)=>FORMAS_PAGAMENTO.indexOf(a.forma)-FORMAS_PAGAMENTO.indexOf(b.forma));
  return {linhas,saldo,
    totalEsperado:saldo.total,
    totalContado:arred(linhas.reduce((a,l)=>a+l.contado,0)),
    diferencaTotal:arred(linhas.reduce((a,l)=>a+l.diferenca,0))};}
function novoCaixaObj({id,nome,responsavel,fundo,formaFundo,data}){
  const cx={id,nome:nome||'CAIXA 01',responsavel:responsavel||'',abertaEm:data,
    fechadaEm:null,status:'aberto',fundo:arred(fundo||0),movimentos:[]};
  if(cx.fundo>0)cx.movimentos.push({id:id+'-fundo',tipo:'fundo',forma:formaFundo||'Dinheiro',
    valor:cx.fundo,motivo:'Fundo de caixa (abertura)',data,origem:'Abertura'});
  return cx;}
// === fim lógica pura caixa ===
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
    mk('Cardápio Digital','Juliana T. (demo)',[['queridinho',1],['batata150',1]],'Pix','pronto','delivery',22),
    mk('WhatsApp','Maria S. (demo)',[['combo-barato',1]],'Dinheiro na entrega','pronto','delivery',16),
    mk('99Food','Rafael D. (demo)',[['crocante',1],['refri-lata',1]],'Pago online (99Food)','pronto','delivery',11),
    mk('iFood','Maria S. (demo)',[['leve',1],['refri-lata',1]],'Pago online (iFood)','entregue','delivery',1500),
  ];
  const config={lojaAberta:true,delivery:true,retirada:true,balcao:true,taxaEntrega:0,tempoPreparo:25,
    canais:{'Balcão':true,'Cardápio Digital':true,'WhatsApp':true,'Totem':true,'Mesa QR':true,'iFood':true,'99Food':true,'Keeta':true},taxaServicoPadrao:10};
  const movimentacoes=Object.values(insumos).map(i=>({id:'m'+(++seq),data:agora(),insumoId:i.id,tipo:'estoque inicial',qtd:i.qtd,saldo:i.qtd,motivo:'Saldo inicial da demonstração'}));
  const vinculoSeed={'Maria S. (demo)':'cli-1','João P. (demo)':'cli-3','Ana L. (demo)':'cli-4',
    'Carlos M. (demo)':'cli-2','Fernanda R. (demo)':'cli-5','Pedro H. (demo)':'cli-6',
    'Juliana T. (demo)':'cli-7','Rafael D. (demo)':'cli-8'};
  pedidos.forEach(p=>{p.subtotal=p.total;p.desconto=null;p.descontoValor=0;
    p.pagamentos=[{forma:p.pagamento,valor:p.total}];p.motoboyId=null;p.taxaEntrega=0;
    p.clienteId=vinculoSeed[p.cliente]||null;p.pontosGanhos=0;p.pontosUsados=0;
    p.numeroCanal=['iFood','99Food','Keeta'].includes(p.canal)?p.id+4000:null;
    p.endereco={'Maria S. (demo)':'Rua Exemplo, 100 — Centro (demo)','Carlos M. (demo)':'Av. Exemplo, 250 — Centro (demo)',
      'Juliana T. (demo)':'Rua Exemplo, 77 — Centro (demo)','João P. (demo)':'Rua das Flores, 480 — Camobi (demo)',
      'Ana L. (demo)':'Av. Presidente Vargas, 1200 — Centro (demo)','Pedro H. (demo)':'Rua do Acampamento, 900 — Centro (demo)',
      'Rafael D. (demo)':'Rua Serafim Valandro, 300 — Centro (demo)'}[p.cliente]||'';
    p.telefone={'Maria S. (demo)':'55999990003','Carlos M. (demo)':'55999990004',
      'Juliana T. (demo)':'55999990006','Fernanda R. (demo)':'55999990005'}[p.cliente]||'';
    // pagamento na entrega ainda não foi recebido: a cobrar na porta
    if(/na entrega/i.test(p.pagamento))p.pagamentos=[];
    p.aceitoEm=['preparando','pronto','saiu','entregue'].includes(p.status)
      ?new Date(new Date(p.criado).getTime()+3*60000).toISOString():null;
    p.prontoEm=['pronto','saiu','entregue'].includes(p.status)
      ?new Date(new Date(p.criado).getTime()+18*60000).toISOString():null;
    if(p.status==='pronto')p.prontoEm=new Date(Date.now()-5*60000).toISOString();
    p.saiuEm=p.status==='saiu'?new Date(Date.now()-15*60000).toISOString():null;
    p.entregueEm=p.status==='entregue'?new Date(new Date(p.criado).getTime()+40*60000).toISOString():null;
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
  const garcons=[
    {id:'gar-1',nome:'Rafael (demo)',codigo:'G1',pin:'1111',ativo:true,comissaoPct:10},
    {id:'gar-2',nome:'Camila (demo)',codigo:'G2',pin:'2222',ativo:true,comissaoPct:10},
    {id:'gar-3',nome:'Diego (demo)',codigo:'G3',pin:'3333',ativo:false,comissaoPct:8}];
  const caixas=[novoCaixaObj({id:'caixa-'+(++seq),nome:'CAIXA 01',responsavel:'Renato (demo)',
    fundo:100,formaFundo:'Dinheiro',data:new Date(Date.now()-5*3600000).toISOString()})];
  return {insumos,produtosEstoque:{},importacoes:[],pedidos,seq,config,mesas:{total:12},garcons,comandas:[],mesasReservas:{},caixas,rotas:[],monitorTV:monitorTVPadrao(),atrasosCfg:atrasosCfgPadrao(),totem:{ativo:true,nome:'Totem 1',inatividadeSeg:60,pinAdmin:'1234'},mesaQR:{ativo:true,desativadas:{},codigos:{}},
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
  DB.garcons=DB.garcons||null;DB.comandas=DB.comandas||[];DB.mesasReservas=DB.mesasReservas||{};DB.caixas=DB.caixas||[];
  if(DB.config.taxaServicoPadrao==null)DB.config.taxaServicoPadrao=10;
  DB.totem=DB.totem||{ativo:true,nome:'Totem 1',inatividadeSeg:60,pinAdmin:'1234'};
  DB.mesaQR=DB.mesaQR||{ativo:true,desativadas:{},codigos:{}};
  DB.rotas=DB.rotas||[];DB.monitorTV=DB.monitorTV||monitorTVPadrao();
  DB.atrasosCfg={...atrasosCfgPadrao(),...(DB.atrasosCfg||{})};
  DB.monitorTV.canais=DB.monitorTV.canais||monitorTVPadrao().canais;
  DB.pedidos.forEach(p=>{if(p.endereco===undefined)p.endereco='';
    if(p.telefone===undefined)p.telefone='';
    if(p.aceitoEm===undefined)p.aceitoEm=['preparando','pronto','saiu','entregue'].includes(p.status)?p.criado:null;
    if(p.prontoEm===undefined)p.prontoEm=p.status==='pronto'?p.criado:null;
    if(p.saiuEm===undefined)p.saiuEm=p.status==='saiu'?p.criado:null;
    if(p.entregueEm===undefined)p.entregueEm=p.status==='entregue'?p.criado:null;});
  DB.mesaQR.desativadas=DB.mesaQR.desativadas||{};DB.mesaQR.codigos=DB.mesaQR.codigos||{};
  ['Totem','Mesa QR'].forEach(c=>{if(DB.config.canais[c]==null)DB.config.canais[c]=true;});
  DB.pedidos.forEach(p=>{if(p.numeroCanal===undefined)p.numeroCanal=['iFood','99Food','Keeta'].includes(p.canal)?p.id+4000:null;
    if(p.entregaParceira===undefined)p.entregaParceira=['iFood','99Food','Keeta'].includes(p.canal)&&p.tipo==='delivery';});
  {const novo=seed(); // completa módulos novos em demos antigas sem apagar dados
   DB.motoboys=DB.motoboys||novo.motoboys;DB.contas=DB.contas||novo.contas;
   DB.cupons=DB.cupons||novo.cupons;DB.clientes=DB.clientes||novo.clientes;
   DB.fidelidade=DB.fidelidade||novo.fidelidade;DB.garcons=DB.garcons||novo.garcons;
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
// ---------- controle de caixa (runtime) ----------
const caixaAberto=()=>caixaAbertoDe(DB.caixas);
// Lança pagamentos no caixa aberto (uma vez por pagamento: marca caixaLancado).
// Origens que entram: PDV/balcão, mesas/comanda, totem e QR na mesa.
function lancarPagamentosNoCaixa(pagamentos,origem,refs={}){
  const cx=caixaAberto();if(!cx)return 0;let n=0;
  (pagamentos||[]).forEach(pg=>{
    if(!pg||!(pg.valor>0)||pg.caixaLancado)return;
    cx.movimentos.push({id:'cxmov-'+(++seq),tipo:'venda',forma:pg.forma,valor:arred(pg.valor),
      motivo:refs.motivo||('Venda · '+origem),data:agora(),origem,
      pedidoId:refs.pedidoId||null,comandaId:refs.comandaId||null});
    pg.caixaLancado=true;n++;});
  if(n)salvar();return n;}
function estornarPagamentosNoCaixa(pagamentos,origem,refs={}){
  const cx=caixaAberto();if(!cx)return 0;let n=0;
  (pagamentos||[]).forEach(pg=>{
    if(!pg||!(pg.valor>0)||!pg.caixaLancado||pg.caixaEstornado)return;
    cx.movimentos.push({id:'cxmov-'+(++seq),tipo:'estorno',forma:pg.forma,valor:arred(pg.valor),
      motivo:refs.motivo||('Estorno · '+origem),data:agora(),origem,
      pedidoId:refs.pedidoId||null,comandaId:refs.comandaId||null});
    pg.caixaEstornado=true;n++;});
  if(n)salvar();return n;}
const avisoSemCaixa=origem=>{if(!caixaAberto())
  toast('Atenção: nenhum caixa aberto — a venda ('+origem+') não entrou no controle de caixa. Abra o caixa no PDV · Caixa.');};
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
    custo:itens.reduce((s,i)=>s+custoPrato(prod(i.pid))*i.q,0),
    endereco:opts.endereco||'',telefone:opts.telefone||'',
    aceitoEm:null,prontoEm:null,saiuEm:null,entregueEm:null,atrasos:[]};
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
  salao:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  garcom:'<circle cx="12" cy="8" r="3.5"/><path d="M5 21c.8-3.8 3.6-5.5 7-5.5s6.2 1.7 7 5.5"/>',
  garcons:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.4 3.4-5 6.5-5s5.7 1.6 6.5 5"/><circle cx="17.5" cy="9" r="2.5"/><path d="M16 15.2c2.6.2 4.7 1.7 5.5 4.8"/>',
  rotas:'<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M6 16.5v-4a3 3 0 0 1 3-3h6a3 3 0 0 0 3-3"/>',
  monitor:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  entregas:'<circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M5.5 17.5 9 9h4l2.5 8.5M9 9H6.5M13 9l3-4h3"/>',
  promocoes:'<path d="M3 9V4a1 1 0 0 1 1-1h5l11 11-6 6L3 9Z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  fidelidade:'<path d="M12 21s-7-4.6-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6C19 16.4 12 21 12 21Z"/>',
  clientes:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.4 3.4-5 6.5-5s5.7 1.6 6.5 5"/><circle cx="17.5" cy="9" r="2.5"/><path d="M16 15.2c2.6.2 4.7 1.7 5.5 4.8"/>',
  contas:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M7 14h4M7 17h7"/>',
  config:'<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2Z"/>',
};
const ico=(n,s=18)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]||''}</svg>`;
const NAV=[
  ['Operação',[['dashboard','Dashboard'],['pedidos','Pedidos'],['kds','Cozinha · KDS'],['salao','Salão · Mesas'],['garcom','Garçom'],['garcons','Garçons'],['pdv','Caixa / PDV'],['entregas','Entregas · Motoboys'],['rotas','Rotas de entrega'],['monitor','Monitor TV']]],
  ['Vendas',[['cardapio','Cardápio Digital'],['clientes','Clientes'],['promocoes','Promoções e cupons'],['fidelidade','Fidelidade'],['bot','Bot WhatsApp']]],
  ['Gestão',[['estoque','Estoque'],['insumos','Insumos'],['importacao','Importação em massa'],['precos','Preços por canal'],['custos','Custos & CMV'],['contas','Contas a pagar/receber'],['financeiro','Financeiro'],['config','Configurações']]],
];
const canalClass=c=>({'iFood':'ch-ifood','99Food':'ch-99food','Keeta':'ch-keeta','WhatsApp':'ch-whatsapp','Balcão':'ch-balcao','Cardápio Digital':'ch-cardapio','Totem':'ch-totem','Mesa QR':'ch-mesaqr'}[c]||'ch-balcao');
const canalBadge=c=>`<span class="ch ${canalClass(c)}">${c}</span>`;
const statusBadge=s=>`<span class="badge st-${s}">${s}</span>`;
let toastTimer;
function toast(msg,tipo){const t=document.getElementById('toast');
  t.textContent=(tipo==='sucesso'?'✓ ':'')+msg;
  t.classList.toggle('toast-sucesso',tipo==='sucesso');t.classList.add('show');
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),3400);}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const hora=iso=>new Date(iso).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
const minutosDesde=iso=>Math.max(0,Math.floor((Date.now()-new Date(iso))/60000));
function head(titulo,sub,acoes=''){return `<div class="page-head"><div><h1>${titulo}</h1><p class="sub">${sub}</p></div><div style="display:flex;gap:10px;flex-wrap:wrap">${acoes}</div></div>`;}

// ---------- navegação / login ----------
let tela='dashboard',telaAnterior=null,pedidoDestaqueId=null,pedidoDestaqueAte=0,filtroCanal='Todos',filtroStatus='Todos',pedidoAberto=null,buscaGlobal='';
let periodoPedidos='hoje',buscaPedidos='',colunaMobile='aguardando',painelPedidos=null,mesaSelecionada=null;
let carrinhoPDV={},carrinhoDigital={},chat=[],charts=[];
function usuarioAtual(){try{return JSON.parse(sessionStorage.getItem('sb-user'))||{};}catch(e){return {};}}
function montarMenu(){
  const perfil=usuarioAtual().perfil;
  const nav=perfil==='Garçom'?[['Salão',[['garcom','Minhas mesas'],['salao','Mapa de mesas'],['pedidos','Pedidos']]]]:NAV;
  document.getElementById('menu').innerHTML=nav.map(([sec,itens])=>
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
  ({dashboard:telaDashboard,pedidos:telaPedidos,kds:telaKDS,pdv:telaPDV,entregas:telaEntregas,rotas:telaRotas,monitor:telaMonitor,cardapio:telaCardapio,
    salao:telaSalao,garcom:telaGarcom,garcons:telaGarcons,clientes:telaClientes,promocoes:telaPromocoes,fidelidade:telaFidelidade,estoque:telaEstoque,insumos:telaInsumos,importacao:telaImportacao,precos:telaPrecos,
    custos:telaCustos,contas:telaContas,financeiro:telaFinanceiro,bot:telaBot,config:telaConfig}[tela])();
  // transição só ao trocar de tela (re-render na mesma tela não pisca)
  if(tela!==telaAnterior){telaAnterior=tela;const el=app();
    el.classList.remove('tela-entrando');void el.offsetWidth;el.classList.add('tela-entrando');
    setTimeout(()=>el.classList.remove('tela-entrando'),650);}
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
  return `<article class="ped-card${p.id===pedidoDestaqueId&&Date.now()<pedidoDestaqueAte?' ped-destaque':''}" ${arrastavel?'draggable="true"':''}
    ondragstart="arrastarPedido(event,${p.id})" ondragend="this.classList.remove('arrastando')" onclick="abrirPedido(${p.id})" tabindex="0"
    onkeydown="if(event.key==='Enter')abrirPedido(${p.id})" aria-label="Pedido ${p.id}, ${esc(p.cliente)}">
    ${p.entregaParceira&&!['entregue','cancelado'].includes(p.status)?'<div class="ped-parceira">ENTREGA PARCEIRA</div>':''}
    <div class="ped-topo">${canalBadge(p.canal)}<span class="ped-data">${dataHoraCurta(p.criado)}</span></div>
    <div class="ped-num">${p.numeroCanal?'#'+p.numeroCanal+' <span class="muted">Interno #'+p.id+'</span>':'#'+p.id}</div>
    <div class="ped-cliente">${esc(p.cliente)} ${tipoSelo(p)} ${seloAtraso(p)}</div>
    <div class="ped-itens">${p.itens.map(i=>i.q+'x '+esc(prod(i.pid).nome)).join(' · ')}</div>
    ${cli&&cli.telefone?'<div class="small muted">'+esc(cli.telefone)+'</div>':''}
    ${p.garcomNome?'<div class="small muted">Garçom: '+esc(p.garcomNome)+(p.mesa?' · Mesa '+p.mesa:'')+'</div>':''}
    <div class="ped-rodape">
      <span class="ped-status stc-${colunaDoPedido(p)}">${ROTULO_STATUS[p.status]||p.status}</span>
      <button class="icon-btn ped-print" title="Imprimir comanda" aria-label="Imprimir comanda do pedido ${p.id}"
        onclick="event.stopPropagation();imprimirComanda(${p.id})">🖨</button>
      <strong class="ped-total">${fmt(p.total)}</strong>
    </div>
    ${prox?`<button class="btn btn-sm btn-gold ped-avancar" onclick="event.stopPropagation();mudarStatus(${p.id},'${prox}')">${rotulo} →</button>`:''}
  </article>`;}
function arrastarPedido(ev,id){ev.dataTransfer.setData('text/plain',String(id));ev.dataTransfer.effectAllowed='move';ev.currentTarget.classList.add('arrastando');}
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
      <p class="small muted">Mapa rápido — o controle completo (comanda digital, garçom, divisão de conta) fica em <strong>Salão · Mesas</strong>.</p>
      <div class="mesas-grid">${Array.from({length:total},(_,i)=>i+1).map(n=>{const p=ocupada(n);
        return `<button class="mesa ${p?'mesa-ocupada':''}" onclick="${p?'abrirPedido('+p.id+')':'abrirMesa('+n+')'}">
          <strong>Mesa ${n}</strong><small>${p?'Pedido #'+p.id+' · '+fmt(p.total):'Livre'}</small></button>`;}).join('')}</div>
      <p style="margin-top:12px"><button class="btn btn-sm" onclick="painelPedidos=null;render()">Fechar</button></p></div>`;}
  return '';}
function abrirMesa(n){mesaSelecionada=n;pdvAba='venda';pdvClienteTexto='Mesa '+n;ir('pdv');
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
  <p style="margin-top:10px">${seloAtraso(p,true)}</p>
  <p class="muted" style="margin-top:10px"><strong>Cliente:</strong> ${esc(p.cliente)} ${seloCompra(p,true)} · <strong>Tipo:</strong> ${p.tipo}
    · <strong>Pagamento:</strong> ${esc(p.pagamento)}${p.garcomNome?' · <strong>Garçom:</strong> '+esc(p.garcomNome)+(p.mesa?' · <strong>Mesa:</strong> '+p.mesa:''):''} · <strong>Recebido:</strong> ${hora(p.criado)} (há ${minutosDesde(p.criado)} min)</p>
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
function mudarStatus(id,st){const p=DB.pedidos.find(x=>x.id===id);
  if(st==='cancelado'&&p.status!=='cancelado'){estornarInsumos(p);
    estornarPagamentosNoCaixa(p.pagamentos,'Cancelamento',{pedidoId:p.id,motivo:'Estorno cancelamento pedido #'+p.id});}
  p.status=st;
  if(st==='preparando'&&!p.aceitoEm)p.aceitoEm=agora();
  if(st==='pronto')p.prontoEm=agora();
  registrarAtrasosPedido(p);
  if(st==='saiu')p.saiuEm=agora();
  if(st==='entregue'){p.entregueEm=agora();
    (DB.rotas||[]).forEach(r=>r.paradas.forEach(par=>{
      if(par.pedidoId===id&&par.status==='pendente'){par.status='entregue';par.entregueEm=agora();}
      finalizarRotaSeCompleta(r);}));}
  salvar();pedidoDestaqueId=id;pedidoDestaqueAte=Date.now()+1600;
  toast(`Pedido #${id} agora está: ${st}`,st==='entregue'?'sucesso':undefined);render();}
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
    const ends=['Rua Exemplo, 100 — Centro (demo)','Rua das Flores, 480 — Camobi (demo)',
      'Av. Presidente Vargas, 1200 — Centro (demo)','Rua Serafim Valandro, 300 — Centro (demo)'];
    pedido=novoPedido(canal,nome,itens,'Pago online ('+canal+')','delivery','',
      {canalClienteId:canal.toLowerCase()+'-demo-'+(++seq),
       endereco:ends[Math.floor(Math.random()*ends.length)]}).pedido;
  }
  pedidoAberto=pedido.id;pedidoDestaqueId=pedido.id;pedidoDestaqueAte=Date.now()+2000;
  if(tela!=='pedidos')tela='pedidos';montarMenu();render();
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
      const min=minutosDesde(p.criado),atrasado=!!avaliarAtraso(p,DB.atrasosCfg,Date.now());
      const prox=p.status==='novo'?'preparando':'pronto';
      return `<article class="kds-card ${atrasado?'atrasado':''}">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <h3>#${p.id}</h3><span class="timer">${min} min</span></div>
        <p style="margin:2px 0 10px">${canalBadge(p.canal)} ${statusBadge(p.status)} <span class="small">${esc(p.cliente)} · ${p.tipo}</span> ${seloCompra(p)} ${seloAtraso(p)}</p>
        ${p.itens.map(i=>`<div class="kds-item">${i.q}x ${prod(i.pid).nome}${i.obs?' <span class="kds-obs">'+esc(i.obs)+'</span>':''}</div>`).join('')}
        ${p.garcomNome?'<div class="small muted">Garçom: '+esc(p.garcomNome)+(p.mesa?' · Mesa '+p.mesa:'')+'</div>':''}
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
// ---------- PDV / Caixa / Mesas estilo touch (v13) ----------
// Padrão de UX das referências do Renato (30/12/2026): abas grandes,
// categorias em botões grandes, grade de produtos, cupom lateral com
// total bem visível, formas de pagamento em grade e teclado numérico.
// O mesmo modelo vale p/ operador (PDV), totem e QR na mesa — mudam
// só as abas e a linguagem (interna x cliente).
let pdvAba='venda',pdvCat='Todos',pdvCodigo='',pdvQtde=1,pdvFormaSel='Dinheiro';
let pdvValorTexto='',pdvRecebidoTexto='',pdvClienteTexto='',pdvTeclado=false;
let caixaPainel=null,caixaValorTexto='',caixaFormaSel='Dinheiro',caixaMotivo='';
let caixaNome='CAIXA 01',caixaResponsavel='',caixaContado={};
const ICONE_CAT={'Todos':'🎩','Hambúrgueres':'🍔','Combos':'🎁','Tortilhas':'🌯',
  'Porções':'🍟','Bebidas':'🥤','Adicionais':'➕','Promoções':'🏷️'};
const ICONE_FORMA={'Dinheiro':'💵','Pix':'📱','Cartão crédito':'💳','Cartão débito':'💳',
  'Cheque':'🧾','Crédito loja':'🏪','Vale alimentação':'🛒','Vale refeição':'🍽️',
  'Vale presente':'🎁','Vale combustível':'⛽','Fiado / a receber':'📒','Outro':'•',
  'Pagar no caixa':'🧾'};
const FORMAS_CLIENTE=['Pix','Cartão crédito','Cartão débito','Vale alimentação','Vale refeição'];
function categoriasTouch(incluirAdicionais=true){
  const cats=[...new Set(CARDAPIO.map(x=>x.cat))]
    .filter(c=>incluirAdicionais||c!=='Adicionais');
  return ['Todos',...cats,'Promoções'];}
function produtosTouch(cat,incluirAdicionais=true){
  let lista=CARDAPIO.filter(x=>incluirAdicionais||x.cat!=='Adicionais');
  if(cat==='Promoções')lista=lista.filter(x=>x.cat==='Combos');
  else if(cat&&cat!=='Todos')lista=lista.filter(x=>x.cat===cat);
  return lista;}
// grade categorias + produtos (compartilhada PDV / totem / QR)
// qtdDe(pid) -> qtd no carrinho; aoTocar/fnCat: nomes de funções globais
function gradeTouchHTML(o){
  const cats=categoriasTouch(o.incluirAdicionais!==false);
  const itens=produtosTouch(o.cat,o.incluirAdicionais!==false);
  return `<div class="touch-cats" role="tablist" aria-label="Categorias">
    ${cats.map(c=>`<button class="touch-cat ${o.cat===c?'ativo':''}" onclick="${o.fnCat}('${c}')">
      <span>${ICONE_CAT[c]||'🍔'}</span>${c.toUpperCase()}</button>`).join('')}</div>
  <div class="touch-grade ${o.compacto?'touch-grade-compacta':''}">
    ${itens.map(x=>{const q=o.qtdDe?o.qtdDe(x.id):0;return `
      <button class="touch-produto" onclick="${o.aoTocar}('${x.id}')" aria-label="Adicionar ${esc(x.nome)}">
        ${q?`<span class="touch-qtd-badge">${q}</span>`:''}
        <span class="touch-prod-icone">${ICONE_CAT[x.cat]||'🍔'}</span>
        <strong>${esc(x.nome)}</strong>
        ${o.compacto?'':`<small>${esc(x.desc)}</small>`}
        <span class="touch-prod-preco">${fmt(precoCanal(x,o.canal||'Balcão'))}</span>
      </button>`;}).join('')||'<p class="muted">Nenhum produto nesta categoria.</p>'}
  </div>`;}
// tabela do cupom: linhas {nome,q,unit,extra,remover(onclick),menos,mais}
function cupomTabelaHTML(linhas,vazio='Nenhum item ainda. Toque num produto para adicionar.'){
  if(!linhas.length)return `<p class="muted cupom-vazio">${vazio}</p>`;
  return `<div class="cupom-tabela-wrap"><table class="cupom-tabela">
    <thead><tr><th>Produto</th><th>Qtde</th><th>Unitário</th><th>Total</th><th></th></tr></thead>
    <tbody>${linhas.map(l=>`<tr>
      <td><strong>${esc(l.nome)}</strong>${l.extra?`<div class="small muted">${l.extra}</div>`:''}</td>
      <td class="cupom-qtde">${l.menos?`<button class="qtde-btn" onclick="${l.menos}" aria-label="Diminuir">−</button>`:''}
        <strong>${l.q}</strong>${l.mais?`<button class="qtde-btn" onclick="${l.mais}" aria-label="Aumentar">+</button>`:''}</td>
      <td>${fmt(l.unit)}</td><td><strong>${fmt(arred(l.unit*l.q))}</strong></td>
      <td>${l.remover?`<button class="qtde-btn qtde-remover" onclick="${l.remover}" aria-label="Remover item">×</button>`:''}</td>
    </tr>`).join('')}</tbody></table></div>`;}
function formasGradeHTML(sel,fn,formas=FORMAS_PAGAMENTO){
  return `<div class="formas-grade">${formas.map(f=>`
    <button class="forma-btn ${sel===f?'ativo':''}" onclick="${fn}('${f}')">
      <span>${ICONE_FORMA[f]||'•'}</span>${f}</button>`).join('')}</div>`;}
const parseValor=txt=>{const v=parseFloat(String(txt||'').replace(/\./g,'').replace(',','.'));
  return isNaN(v)?0:arred(v);};
const valorTextoDe=v=>v?String(v).replace('.',','):'';
function tecladoHTML(alvo){
  return `<div class="teclado" aria-label="Teclado numérico">
    ${['1','2','3','4','5','6','7','8','9','C','0',',','⌫'].map(k=>
      `<button class="tecla ${k==='C'||k==='⌫'?'tecla-acao':''}" onclick="teclaNumerica('${alvo}','${k}')">${k}</button>`).join('')}
  </div>`;}
function teclaNumerica(alvo,tecla){
  const aplicar=(atual,soDigitos=false)=>{
    if(tecla==='C')return '';
    if(tecla==='⌫')return String(atual||'').slice(0,-1);
    if(soDigitos){if(!/\d/.test(tecla))return atual;
      return (String(atual||'')+tecla).replace(/\D/g,'').slice(0,11);}
    let t=String(atual||'');
    if(tecla===','){if(t.includes(','))return t;return (t||'0')+',';}
    if(t.includes(',')&&t.split(',')[1].length>=2)return t;
    return (t==='0'?'':t)+tecla;};
  if(alvo==='pdvValor'){pdvValorTexto=aplicar(pdvValorTexto);render();}
  else if(alvo==='pdvRecebido'){pdvRecebidoTexto=aplicar(pdvRecebidoTexto);render();}
  else if(alvo==='caixa'){caixaValorTexto=aplicar(caixaValorTexto);render();}
  else if(alvo==='mesaValor'&&modoMesa){modoMesa.valorTexto=aplicar(modoMesa.valorTexto);renderModoMesa();}
  else if(alvo==='totemTel'&&totem){totem.telefone=aplicar(totem.telefone,true);renderTotem();}}
function addPDV(id,d){carrinhoPDV[id]=Math.max(0,(carrinhoPDV[id]||0)+d);render();}
let pdvDesconto={tipo:'%',valor:0,motivo:''},pdvPagamentos=[],pdvClienteId='';
function pdvTotais(){
  const r=resumoCarrinho(carrinhoPDV);
  const descontoValor=calcularDesconto(r.total,pdvDesconto);
  const total=arred(r.total-descontoValor);
  return {r,subtotal:r.total,descontoValor,total,val:validarPagamentos(total,pdvPagamentos)};}
function pdvSetDesconto(campo,valor){
  pdvDesconto[campo]=campo==='valor'?Math.max(0,parseFloat(String(valor).replace(',','.'))||0):valor;render();}
function pdvSetCat(cat){pdvCat=cat;render();}
function pdvTocarProduto(pid){
  carrinhoPDV[pid]=(carrinhoPDV[pid]||0)+pdvQtde;
  toast(pdvQtde+'x '+prod(pid).nome+' no cupom');pdvQtde=1;render();}
function pdvMudarQtde(d){pdvQtde=Math.max(1,Math.min(99,pdvQtde+d));render();}
function pdvBuscarCodigo(){
  const q=(document.getElementById('pdv-codigo')?.value||pdvCodigo).trim().toLowerCase();
  pdvCodigo=q;if(!q)return;
  const achado=CARDAPIO.find(x=>x.id===q)
    ||CARDAPIO.find(x=>x.nome.toLowerCase().includes(q));
  if(achado){pdvCodigo='';pdvTocarProduto(achado.id);return;}
  const estoque=Object.values(DB.produtosEstoque||{})
    .find(x=>x.codigoBarras&&String(x.codigoBarras)===q);
  if(estoque){toast('Código de barras de "'+estoque.nome+'" (estoque/revenda). '
    +'Venda de produto de estoque pelo PDV entra na versão com backend — por ora, venda pelo cardápio.');return;}
  toast('Código "'+q+'" não encontrado no cardápio');render();}
function pdvCancelarVenda(){
  if(!Object.keys(carrinhoPDV).length&&!pdvPagamentos.length)return;
  if(!confirm('Cancelar a venda atual e limpar o cupom?'))return;
  carrinhoPDV={};pdvPagamentos=[];pdvDesconto={tipo:'%',valor:0,motivo:''};
  pdvValorTexto='';pdvRecebidoTexto='';pdvClienteTexto='';pdvClienteId='';render();
  toast('Venda cancelada');}
function pdvSetForma(forma){pdvFormaSel=forma;render();}
function pdvAddPagamento(){
  const {val}=pdvTotais();
  let valor=parseValor(pdvValorTexto)||val.restante;
  if(valor<=0){toast('Informe o valor do pagamento');return;}
  const recebido=parseValor(pdvRecebidoTexto);
  const pag={forma:pdvFormaSel,valor:arred(Math.min(valor,Math.max(val.restante,0)||valor))};
  if(pdvFormaSel==='Dinheiro')pag.recebido=arred(Math.max(recebido||valor,pag.valor));
  pdvPagamentos.push(pag);pdvValorTexto='';pdvRecebidoTexto='';render();}
function pdvRemoverPagamento(i){pdvPagamentos.splice(i,1);render();}
function pdvPagarTotal(forma){
  const {total}=pdvTotais();pdvFormaSel=forma;
  pdvPagamentos=total>0?[{forma,valor:total}]:[];render();}
function pdvAbrirMesa(n){tela='salao';montarMenu();tocarMesa(n);}
function pdvAbrirComanda(id){tela='salao';comandaAberta=id;abrirMesaForm=null;montarMenu();render();
  document.getElementById('comanda-area')?.scrollIntoView({behavior:'smooth'});}
function bannerSemCaixaHTML(){
  if(caixaAberto())return '';
  return `<div class="card banner-sem-caixa"><strong>⚠️ Nenhum caixa aberto.</strong>
    <span class="small">As vendas continuam, mas não entram no controle de caixa até abrir.</span>
    <button class="btn btn-gold btn-sm" onclick="pdvAba='caixa';caixaSetPainel('abrir')">Abrir caixa agora</button></div>`;}
function telaPDV(){
  const cx=caixaAberto();
  const abas=[['venda','🛒 Venda'],['mesa','🪑 Mesa'],['comanda','🧾 Comanda'],['caixa','💰 Caixa']];
  let corpo='';
  if(pdvAba==='venda')corpo=pdvAbaVendaHTML();
  else if(pdvAba==='mesa')corpo=`<div class="card"><h3>Mesas do salão</h3>
    <p class="small muted">Toque numa mesa para abrir a comanda no mapa do salão.</p>
    ${mapaMesasHTML()}<p style="margin-top:12px"><button class="btn" onclick="ir('salao')">Abrir Salão · Mesas</button></p></div>`;
  else if(pdvAba==='comanda'){
    const abertas=comandasAbertas();
    corpo=`<div class="card"><h3>Comandas abertas (${abertas.length})</h3>
    ${abertas.length?abertas.map(c=>{const t=totaisComanda(c);
      const val=validarPagamentos(t.total,c.pagamentos||[]);
      return `<div class="linha"><span><strong>Mesa ${(c.mesas||[c.mesa]).join(' + ')}</strong>
        <span class="muted small">${esc(garcomPorId(c.garcomId)?.nome||'sem garçom')} · ${c.pessoas} pessoa(s) · há ${tempoOcupacao(c)}
        ${c.status==='aguardando-conta'?' · aguardando conta':''}</span></span>
        <span style="white-space:nowrap"><strong>${fmt(t.total)}</strong>
        ${val.pago>0?`<span class="small ${val.restante>0?'':'ok'}"> · pago ${fmt(val.pago)}${val.restante>0?' · falta '+fmt(val.restante):''}</span>`:''}
        <button class="btn btn-sm btn-gold" onclick="pdvAbrirComanda('${c.id}')">Abrir</button></span></div>`;}).join('')
      :'<p class="muted">Nenhuma comanda aberta. Abra uma mesa na aba Mesa.</p>'}</div>`;}
  else corpo=painelCaixaHTML();
  app().innerHTML=head('Caixa / PDV',
    'Venda no balcão, mesas, comandas e controle de caixa — fechar gera pedido, comanda e baixa de insumos',
    cx?`<span class="chip">💰 ${esc(cx.nome)} aberto · ${esc(cx.responsavel)} · saldo ${fmt(saldoCaixa(cx).total)}</span>`
      :'<span class="chip chip-alerta">💰 Caixa fechado</span>')
  +`<div class="pdv-abas" role="tablist" aria-label="PDV">
      ${abas.map(([id,label])=>`<button class="pdv-aba ${pdvAba===id?'ativo':''}"
        onclick="pdvAba='${id}';render()">${label}</button>`).join('')}
      <button class="pdv-aba pdv-aba-config" onclick="ir('config')" aria-label="Configurações" title="Configurações">⚙️</button>
    </div>${bannerSemCaixaHTML()}${corpo}`;}
function pdvAbaVendaHTML(){
  const {r,subtotal,descontoValor,total,val}=pdvTotais();
  const cli=DB.clientes.find(c=>c.id===pdvClienteId);
  const linhas=r.itens.map(({pid,q})=>({nome:prod(pid).nome,q,
    unit:precoCanal(prod(pid),'Balcão'),
    menos:`addPDV('${pid}',-1)`,mais:`addPDV('${pid}',1)`,
    remover:`carrinhoPDV['${pid}']=0;render()`}));
  return `<div class="pdv-layout">
  <section class="pdv-produtos card">
    ${gradeTouchHTML({cat:pdvCat,canal:'Balcão',fnCat:'pdvSetCat',aoTocar:'pdvTocarProduto',
      qtdDe:pid=>carrinhoPDV[pid]||0})}
  </section>
  <aside class="card cupom">
    <div class="cupom-codigo">
      <label style="margin:0;flex:1">Código
        <input id="pdv-codigo" value="${esc(pdvCodigo)}" placeholder="Leitor de código de barras ou nome do item"
          onchange="pdvCodigo=this.value"
          onkeydown="if(event.key==='Enter'){event.preventDefault();pdvBuscarCodigo();}"></label>
      <button class="btn" onclick="pdvBuscarCodigo()">Buscar</button>
      <div class="cupom-qtde-campo"><span>Qtde</span>
        <span class="qty qty-lg"><button onclick="pdvMudarQtde(-1)" aria-label="Diminuir quantidade">−</button>
        <strong>${pdvQtde}</strong><button onclick="pdvMudarQtde(1)" aria-label="Aumentar quantidade">+</button></span></div>
    </div>
    <h3 style="margin-top:14px">Cupom</h3>
    ${cupomTabelaHTML(linhas)}
    <label>Cliente / mesa<input id="pdv-cliente" value="${esc(pdvClienteTexto)}" placeholder="Ex.: Mesa 3"
      onchange="pdvClienteTexto=this.value"></label>
    <label>Fidelidade (opcional)<select onchange="pdvClienteId=this.value;render()" aria-label="Cliente fidelidade">
      <option value="">— sem cliente —</option>
      ${DB.clientes.map(c=>`<option value="${c.id}" ${pdvClienteId===c.id?'selected':''}>${esc(c.nome)} · ${c.pontos} pontos</option>`).join('')}</select></label>
    ${cli?`<p class="small muted">${rotuloCompra(proximaCompra(cli))} deste cliente · ${statsCliente(cli).compras} compra(s) anteriores · ticket médio ${fmt(statsCliente(cli).ticket)}<br>
      Saldo: <strong>${cli.pontos} pontos</strong> · resgate de ${DB.fidelidade.pontosResgate} pontos = ${fmt(DB.fidelidade.valorResgate)} · esta venda gera ${Math.floor(total*DB.fidelidade.pontosPorReal)} pontos</p>
      ${cli.pontos>=DB.fidelidade.pontosResgate?`<button class="btn btn-sm" onclick="pdvDesconto={tipo:'R$',valor:${DB.fidelidade.valorResgate},motivo:'Resgate fidelidade (${DB.fidelidade.pontosResgate} pontos)'};render()">Usar ${DB.fidelidade.pontosResgate} pontos (−${fmt(DB.fidelidade.valorResgate)})</button>`:''}`:''}
    <details class="cupom-desconto" ${descontoValor?'open':''}>
      <summary>Desconto${descontoValor?' · −'+fmt(descontoValor):''}</summary>
      <div class="form-grid">
        <label>Tipo<select onchange="pdvSetDesconto('tipo',this.value)" aria-label="Tipo de desconto">
          <option value="%" ${pdvDesconto.tipo==='%'?'selected':''}>% (porcentagem)</option>
          <option value="R$" ${pdvDesconto.tipo==='R$'?'selected':''}>R$ (valor fixo)</option></select></label>
        <label>Valor<input type="number" step="0.01" min="0" value="${pdvDesconto.valor||''}" placeholder="0"
          onchange="pdvSetDesconto('valor',this.value)" aria-label="Valor do desconto"></label>
      </div>
      <label>Motivo do desconto (opcional)<input value="${esc(pdvDesconto.motivo||'')}"
        placeholder="Ex.: cliente fiel, cortesia, resgate de pontos"
        onchange="pdvSetDesconto('motivo',this.value)"></label>
    </details>
    <div class="linha"><span>Subtotal</span><span>${fmt(subtotal)}</span></div>
    ${descontoValor?`<div class="linha"><span>Desconto</span><span class="ok">− ${fmt(descontoValor)}</span></div>`:''}
    <div class="cupom-total"><span>Valor Total</span><strong>${fmt(total)}</strong></div>
    <h3 style="margin-top:16px">Receber</h3>
    ${formasGradeHTML(pdvFormaSel,'pdvSetForma')}
    <div class="form-grid" style="margin-top:10px">
      <label>Valor (R$)<input id="pdv-valor" inputmode="decimal" value="${esc(pdvValorTexto)}"
        placeholder="${val.restante>0?valorTextoDe(val.restante):'0,00'}"
        onchange="pdvValorTexto=this.value" aria-label="Valor do pagamento"></label>
      <label>Recebido em dinheiro (troco)<input id="pdv-recebido" inputmode="decimal" value="${esc(pdvRecebidoTexto)}"
        placeholder="Ex.: 100" onchange="pdvRecebidoTexto=this.value" aria-label="Valor recebido em dinheiro"></label>
    </div>
    <p style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
      <button class="btn btn-sm" onclick="pdvTeclado=!pdvTeclado;render()">${pdvTeclado?'Ocultar':'⌨️ Teclado numérico'}</button>
      <button class="btn btn-sm" onclick="pdvAddPagamento()">+ Adicionar pagamento</button>
      ${['Dinheiro','Pix','Cartão crédito'].map(f=>`<button class="btn btn-sm" onclick="pdvPagarTotal('${f}')">Tudo no ${f==='Dinheiro'?'dinheiro':f}</button>`).join('')}
    </p>
    ${pdvTeclado?`<div class="pdv-teclados"><div><p class="small muted">Valor</p>${tecladoHTML('pdvValor')}</div>
      <div><p class="small muted">Recebido (troco)</p>${tecladoHTML('pdvRecebido')}</div></div>`:''}
    ${pdvPagamentos.map((x,i)=>`<div class="linha"><span>${esc(x.forma)}${x.forma==='Dinheiro'&&x.recebido>x.valor?` <span class="muted small">(recebido ${fmt(x.recebido)} · troco ${fmt(x.recebido-x.valor)})</span>`:''}</span>
      <span>${fmt(x.valor)} <button class="btn btn-sm" onclick="pdvRemoverPagamento(${i})" aria-label="Remover pagamento">×</button></span></div>`).join('')}
    <div class="linha"><span>Pago</span><span>${fmt(val.pago)}</span></div>
    <div class="linha"><span>${val.restante>0?'Falta receber':'Troco'}</span>
      <strong class="${val.restante>0?'alerta':'ok'}">${fmt(val.restante>0?val.restante:val.troco)}</strong></div>
    ${val.erro&&pdvPagamentos.length?`<p class="small alerta">${val.erro}</p>`:''}
    <div class="cupom-acoes">
      <button class="btn btn-cancelar" onclick="pdvCancelarVenda()">Cancelar</button>
      <button class="btn btn-gold btn-receber" ${r.itens.length&&val.ok?'':'disabled'}
        onclick="fecharPDV()">Receber e Finalizar</button>
    </div>
    ${r.itens.length&&!val.ok?'<p class="small muted">Complete o pagamento (pode dividir em várias formas) para finalizar.</p>':''}
  </aside></div>`;}
function fecharPDV(){
  const {r,total,val}=pdvTotais();
  if(!val.ok){toast(val.erro||'Pagamento incompleto');return;}
  const cliente=(document.getElementById('pdv-cliente')?.value||pdvClienteTexto||'').trim()||'Balcão';
  const usaPontos=pdvDesconto.motivo&&pdvDesconto.motivo.includes('Resgate fidelidade')?DB.fidelidade.pontosResgate:0;
  const {pedido,faltas}=novoPedido('Balcão',cliente,r.itens,'','balcao','',
    {desconto:pdvDesconto.valor>0?{...pdvDesconto}:null,pagamentos:pdvPagamentos,
     clienteId:pdvClienteId||null,pontosUsados:usaPontos});
  pedido.status='preparando';
  lancarPagamentosNoCaixa(pedido.pagamentos,'PDV / Balcão',{pedidoId:pedido.id,motivo:'Venda PDV · pedido #'+pedido.id+' · '+cliente});
  salvar();
  carrinhoPDV={};pdvPagamentos=[];pdvDesconto={tipo:'%',valor:0,motivo:''};
  pdvValorTexto='';pdvRecebidoTexto='';pdvClienteTexto='';pedidoAberto=pedido.id;
  avisoSemCaixa('PDV');
  imprimirComanda(pedido.id);ir('pedidos');
  toast(faltas.length?'Venda fechada. Insumos abaixo do mínimo: '+faltas.join(', '):'Venda fechada e enviada para a cozinha');
}

// ---------- controle de caixa (abrir / suprimento / sangria / fechar) ----------
function caixaSetPainel(painel){
  caixaPainel=caixaPainel===painel?null:painel;
  caixaValorTexto='';caixaMotivo='';
  if(painel==='abrir'&&!caixaResponsavel)
    caixaResponsavel=usuarioAtual().nome||'Renato';
  if(painel==='fechar')caixaContado={};
  render();}
function caixaSetForma(forma){caixaFormaSel=forma;render();}
const ROTULO_MOV={fundo:'Fundo de caixa',venda:'Venda',suprimento:'Suprimento',
  sangria:'Sangria',estorno:'Estorno'};
function painelCaixaHTML(){
  const cx=caixaAberto();
  const saldo=cx?saldoCaixa(cx):null;
  let painel='';
  if(!cx&&(caixaPainel==='abrir'||!caixaPainel)){
    painel=`<div class="card caixa-form"><h3>Abrir Caixa</h3>
      <div class="form-grid">
        <label>Caixa<input value="${esc(caixaNome)}" onchange="caixaNome=this.value"></label>
        <label>Responsável<input value="${esc(caixaResponsavel||usuarioAtual().nome||'')}"
          onchange="caixaResponsavel=this.value"></label>
      </div>
      <p class="small muted">Data/hora da abertura: ${new Date().toLocaleString('pt-BR')}</p>
      <p class="small muted" style="margin-top:10px"><strong>Fundo de caixa</strong> (valor inicial) — forma:</p>
      ${formasGradeHTML(caixaFormaSel,'caixaSetForma')}
      <div class="caixa-valor-linha">
        <label style="flex:1;margin:0">Valor do fundo (R$)
          <input inputmode="decimal" value="${esc(caixaValorTexto)}" placeholder="Ex.: 100,00"
            onchange="caixaValorTexto=this.value"></label>
        <div class="cupom-total caixa-total"><span>Fundo</span><strong>${fmt(parseValor(caixaValorTexto))}</strong></div>
      </div>
      ${tecladoHTML('caixa')}
      <button class="btn btn-gold btn-block btn-lg" style="margin-top:14px"
        onclick="abrirCaixaConfirmar()">Abrir Caixa</button>
      <p class="small muted">Vendas do PDV, mesas, totem e QR na mesa entram neste caixa, por forma de pagamento.</p>
    </div>`;
  }else if(cx&&(caixaPainel==='suprimento'||caixaPainel==='sangria')){
    const tipo=caixaPainel;
    painel=`<div class="card caixa-form"><h3>${tipo==='suprimento'?'Suprimento (entrada de dinheiro)':'Sangria (retirada de dinheiro)'}</h3>
      ${formasGradeHTML(caixaFormaSel,'caixaSetForma')}
      <div class="caixa-valor-linha">
        <label style="flex:1;margin:0">Valor (R$)
          <input inputmode="decimal" value="${esc(caixaValorTexto)}" placeholder="0,00"
            onchange="caixaValorTexto=this.value"></label>
        <div class="cupom-total caixa-total"><span>Valor</span><strong>${fmt(parseValor(caixaValorTexto))}</strong></div>
      </div>
      <p class="small muted">Saldo atual em ${esc(caixaFormaSel)}: <strong>${fmt(saldo.porForma[caixaFormaSel]||0)}</strong></p>
      ${tecladoHTML('caixa')}
      <label>Motivo${tipo==='sangria'?' (obrigatório)':''}
        <input value="${esc(caixaMotivo)}" placeholder="${tipo==='sangria'?'Ex.: depósito no banco, pagamento de fornecedor':'Ex.: reforço de troco'}"
          onchange="caixaMotivo=this.value"></label>
      <p style="display:flex;gap:10px;margin-top:14px">
        <button class="btn" style="flex:1" onclick="caixaSetPainel(null)">Voltar</button>
        <button class="btn ${tipo==='sangria'?'btn-danger':'btn-gold'}" style="flex:2"
          onclick="movimentoCaixaConfirmar('${tipo}')">Confirmar ${tipo}</button></p>
    </div>`;
  }else if(cx&&caixaPainel==='fechar'){
    const conf=conferenciaCaixa(cx,caixaContado);
    painel=`<div class="card caixa-form"><h3>Fechar Caixa — conferência</h3>
      <p class="small muted">Conte o dinheiro e confira cada forma: esperado (sistema) x contado (você).</p>
      <div class="cupom-tabela-wrap"><table class="cupom-tabela">
        <thead><tr><th>Forma</th><th>Esperado</th><th>Contado (R$)</th><th>Diferença</th></tr></thead>
        <tbody>${conf.linhas.map(l=>`<tr><td>${ICONE_FORMA[l.forma]||'•'} ${esc(l.forma)}</td>
          <td>${fmt(l.esperado)}</td>
          <td><input class="input-mini" inputmode="decimal" style="width:110px"
            value="${esc(caixaContado[l.forma]??'')}" placeholder="0,00"
            onchange="caixaContado['${l.forma}']=this.value;render()" aria-label="Contado em ${esc(l.forma)}"></td>
          <td class="${l.diferenca===0?'ok':l.diferenca>0?'':'alerta'}"><strong>${l.diferenca>0?'+':''}${fmt(l.diferenca)}</strong></td></tr>`).join('')}
        </tbody></table></div>
      <div class="linha"><span>Total esperado</span><strong>${fmt(conf.totalEsperado)}</strong></div>
      <div class="linha"><span>Total contado</span><strong>${fmt(conf.totalContado)}</strong></div>
      <div class="cupom-total"><span>Diferença</span>
        <strong class="${conf.diferencaTotal===0?'ok':'alerta'}">${conf.diferencaTotal>0?'+':''}${fmt(conf.diferencaTotal)}</strong></div>
      <p style="display:flex;gap:10px;margin-top:14px">
        <button class="btn" style="flex:1" onclick="caixaSetPainel(null)">Voltar</button>
        <button class="btn btn-gold" style="flex:2" onclick="fecharCaixaConfirmar()">Fechar Caixa</button></p>
    </div>`;
  }else if(cx){
    painel=`<div class="card"><h3>Saldo do caixa por forma de pagamento</h3>
      ${Object.keys(saldo.porForma).length?`<div class="cupom-tabela-wrap"><table class="cupom-tabela">
        <thead><tr><th>Forma</th><th>Saldo</th></tr></thead><tbody>
        ${Object.entries(saldo.porForma)
          .sort((a,b)=>FORMAS_PAGAMENTO.indexOf(a[0])-FORMAS_PAGAMENTO.indexOf(b[0]))
          .map(([f,v])=>`<tr><td>${ICONE_FORMA[f]||'•'} ${esc(f)}</td><td><strong>${fmt(v)}</strong></td></tr>`).join('')}
        </tbody></table></div>`:'<p class="muted">Nenhum movimento ainda.</p>'}
      <h3 style="margin-top:16px">Movimentos recentes</h3>
      ${cx.movimentos.length?[...cx.movimentos].reverse().slice(0,30).map(m=>`
        <div class="linha"><span>${hora(m.data)} · <strong>${ROTULO_MOV[m.tipo]||m.tipo}</strong>
          <span class="muted small">${esc(m.forma)} · ${esc(m.motivo||'')}${m.origem?' · '+esc(m.origem):''}</span></span>
          <strong class="${sinalMovimento(m)<0?'alerta':'ok'}">${sinalMovimento(m)<0?'−':'+'} ${fmt(m.valor)}</strong></div>`).join('')
        :'<p class="muted">Nenhum movimento ainda.</p>'}
    </div>`;
  }
  const fechados=(DB.caixas||[]).filter(c=>c.status==='fechado');
  return `
  ${cx?`<div class="grid caixa-kpis">
      ${kpiCard(esc(cx.nome),'Caixa aberto · '+esc(cx.responsavel))}
      ${kpiCard(fmt(saldo.total),'Saldo total do caixa')}
      ${kpiCard(fmt(saldo.dinheiroEsperado),'Dinheiro esperado na gaveta')}
      ${kpiCard(fmt(saldo.vendas),'Vendas no caixa')}
      ${kpiCard(fmt(saldo.fundo),'Fundo de abertura')}
      ${kpiCard(fmt(saldo.suprimentos),'Suprimentos')}
      ${kpiCard(fmt(saldo.sangrias),'Sangrias')}
      ${kpiCard(fmt(saldo.estornos),'Estornos')}
    </div>
    <p class="small muted">Aberto em ${new Date(cx.abertaEm).toLocaleString('pt-BR')} por ${esc(cx.responsavel)}.
    Entram aqui: PDV/balcão, mesas/comanda, totem e QR na mesa.</p>`
    :'<div class="card"><strong>Nenhum caixa aberto.</strong> <span class="muted">Abra o caixa para as vendas entrarem no controle.</span></div>'}
  ${painel}
  <div class="caixa-rodape" role="toolbar" aria-label="Controle de caixa">
    <button class="btn" ${cx?'disabled':''} onclick="caixaSetPainel('abrir')">Abrir Caixa</button>
    <button class="btn" ${cx?'':'disabled'} onclick="caixaSetPainel('suprimento')">Suprimento</button>
    <button class="btn" ${cx?'':'disabled'} onclick="caixaSetPainel('sangria')">Sangria</button>
    <button class="btn" ${cx?'':'disabled'} onclick="caixaSetPainel('saldo')">Saldo Caixa</button>
    <button class="btn btn-gold" ${cx?'':'disabled'} onclick="caixaSetPainel('fechar')">Fechar Caixa</button>
    <button class="btn" ${(DB.caixas||[]).length?'':'disabled'} onclick="imprimirCaixa()">Imprimir</button>
  </div>
  ${fechados.length?`<div class="card" style="margin-top:16px"><h3>Histórico de caixas fechados</h3>
    ${fechados.map(c=>{const s=saldoCaixa(c);const conf=c.conferencia;return `
      <div class="linha"><span><strong>${esc(c.nome)}</strong> · ${esc(c.responsavel)}
        <span class="muted small">${new Date(c.abertaEm).toLocaleString('pt-BR')} → ${c.fechadaEm?new Date(c.fechadaEm).toLocaleString('pt-BR'):''}</span></span>
        <span style="white-space:nowrap">Vendas <strong>${fmt(s.vendas)}</strong> · esperado ${fmt(s.total)}
        ${conf?` · contado ${fmt(conf.totalContado)} · <span class="${conf.diferencaTotal===0?'ok':'alerta'}">dif. ${conf.diferencaTotal>0?'+':''}${fmt(conf.diferencaTotal)}</span>`:''}
        <button class="btn btn-sm" onclick="imprimirCaixa('${c.id}')">Imprimir</button>
        <button class="btn btn-sm" onclick="exportarCaixaCSV('${c.id}')">CSV</button></span></div>`;}).join('')}
  </div>`:''}`;}
function abrirCaixaConfirmar(){
  if(caixaAberto()){toast('Já existe um caixa aberto');return;}
  const fundo=parseValor(caixaValorTexto);
  const cx=novoCaixaObj({id:'caixa-'+(++seq),nome:(caixaNome||'CAIXA 01').trim()||'CAIXA 01',
    responsavel:(caixaResponsavel||usuarioAtual().nome||'').trim(),
    fundo,formaFundo:caixaFormaSel,data:agora()});
  DB.caixas.unshift(cx);caixaPainel='saldo';caixaValorTexto='';salvar();render();
  toast(cx.nome+' aberto com fundo de '+fmt(fundo)+' ('+caixaFormaSel+')');}
function movimentoCaixaConfirmar(tipo){
  const cx=caixaAberto();if(!cx){toast('Abra o caixa primeiro');return;}
  const valor=parseValor(caixaValorTexto);
  if(valor<=0){toast('Informe o valor');return;}
  const motivo=(caixaMotivo||'').trim();
  if(tipo==='sangria'&&!motivo){toast('Informe o motivo da sangria');return;}
  if(tipo==='sangria'){
    const disponivel=saldoCaixa(cx).porForma[caixaFormaSel]||0;
    if(valor>disponivel+0.001){
      toast('Sangria maior que o saldo em '+caixaFormaSel+' ('+fmt(disponivel)+')');return;}}
  cx.movimentos.push({id:'cxmov-'+(++seq),tipo,forma:caixaFormaSel,valor,
    motivo:motivo||(tipo==='suprimento'?'Suprimento':'Sangria'),
    data:agora(),origem:'Controle de caixa'});
  caixaPainel='saldo';caixaValorTexto='';caixaMotivo='';salvar();render();
  toast((tipo==='suprimento'?'Suprimento':'Sangria')+' de '+fmt(valor)+' em '+caixaFormaSel+' registrado(a)');}
function fecharCaixaConfirmar(){
  const cx=caixaAberto();if(!cx)return;
  const conf=conferenciaCaixa(cx,caixaContado);
  if(conf.diferencaTotal!==0&&!confirm('Diferença de '+(conf.diferencaTotal>0?'+':'')
    +fmt(conf.diferencaTotal)+' na conferência. Fechar o caixa mesmo assim?'))return;
  cx.status='fechado';cx.fechadaEm=agora();
  cx.conferencia={linhas:conf.linhas,totalEsperado:conf.totalEsperado,
    totalContado:conf.totalContado,diferencaTotal:conf.diferencaTotal};
  caixaPainel=null;caixaContado={};salvar();render();
  toast(cx.nome+' fechado · esperado '+fmt(conf.totalEsperado)
    +' · contado '+fmt(conf.totalContado)
    +(conf.diferencaTotal?' · diferença '+fmt(conf.diferencaTotal):' · conferência bateu ✓'));}
function imprimirCaixa(id){
  const cx=id?(DB.caixas||[]).find(c=>c.id===id):(caixaAberto()||(DB.caixas||[])[0]);
  if(!cx){toast('Nenhum caixa para imprimir');return;}
  const s=saldoCaixa(cx);const conf=cx.conferencia;
  document.getElementById('comanda-print').innerHTML=`
   <h2>SEU BURGUER</h2><div style="text-align:center">Você merece o extraordinário<br>
   Rua Tuiuti, 2083 — Santa Maria/RS<br>(55) 99170-1028</div><hr>
   <div><strong>RELATÓRIO DE CAIXA — ${esc(cx.nome)}</strong><br>
   Responsável: ${esc(cx.responsavel)}<br>
   Abertura: ${new Date(cx.abertaEm).toLocaleString('pt-BR')}
   ${cx.fechadaEm?'<br>Fechamento: '+new Date(cx.fechadaEm).toLocaleString('pt-BR'):'<br>(caixa ainda aberto)'}</div><hr>
   <div>Fundo: ${fmt(s.fundo)}<br>Vendas: ${fmt(s.vendas)}<br>
   Suprimentos: ${fmt(s.suprimentos)}<br>Sangrias: -${fmt(s.sangrias)}<br>
   Estornos: -${fmt(s.estornos)}</div><hr>
   <div><strong>Saldo por forma</strong>
   ${Object.entries(s.porForma).map(([f,v])=>'<br>'+esc(f)+': '+fmt(v)).join('')}
   <br><strong>TOTAL ESPERADO: ${fmt(s.total)}</strong>
   <br>Dinheiro esperado: ${fmt(s.dinheiroEsperado)}
   ${conf?'<br>Total contado: '+fmt(conf.totalContado)
     +'<br><strong>DIFERENÇA: '+(conf.diferencaTotal>0?'+':'')+fmt(conf.diferencaTotal)+'</strong>':''}</div><hr>
   <div>${cx.movimentos.map(m=>hora(m.data)+' '+(ROTULO_MOV[m.tipo]||m.tipo)+' · '+esc(m.forma)
     +' · '+(sinalMovimento(m)<0?'-':'+')+fmt(m.valor)
     +(m.motivo?'<br>&nbsp;&nbsp;'+esc(m.motivo):'')).join('<br>')}</div><hr>
   <div style="text-align:center">Obrigado!</div>`;
  document.body.className='print-comanda';window.print();document.body.className='';}
function exportarCaixaCSV(id){
  const cx=(DB.caixas||[]).find(c=>c.id===id)||caixaAberto();
  if(!cx){toast('Nenhum caixa para exportar');return;}
  const n=v=>v.toFixed(2).replace('.',',');
  baixarCSV('caixa-'+cx.nome.replace(/\s+/g,'-').toLowerCase()+'.csv',
    [['Caixa',cx.nome,'Responsável',cx.responsavel,'Abertura',cx.abertaEm,'Fechamento',cx.fechadaEm||''],
     ['Data','Tipo','Forma','Valor','Motivo','Origem'],
     ...cx.movimentos.map(m=>[new Date(m.data).toLocaleString('pt-BR'),
       ROTULO_MOV[m.tipo]||m.tipo,m.forma,n(m.valor*sinalMovimento(m)),m.motivo||'',m.origem||''])]);}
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
  <div class="card" style="margin-top:16px"><h3>Totem de autoatendimento</h3>
    <p class="small muted">Tela cheia para tablet: cliente pede sozinho, paga simulado (Pix/cartão/caixa) e recebe senha de chamada. Pagamento real exige gateway/maquininha integrada.</p>
    <div class="switch-row"><div><strong>Totem ativo</strong><div class="small muted">Permite entrar no modo totem</div></div>
      <label class="switch"><input type="checkbox" ${DB.totem.ativo?'checked':''} onchange="DB.totem.ativo=this.checked;salvar();toast('Totem '+(this.checked?'ativado':'desativado'))"><span></span></label></div>
    <div class="form-grid">
      <label>Nome do totem<input value="${esc(DB.totem.nome)}" onchange="DB.totem.nome=this.value;salvar();toast('Nome do totem salvo')"></label>
      <label>Voltar à tela inicial após (segundos)<input type="number" min="15" max="600" value="${DB.totem.inatividadeSeg}" onchange="DB.totem.inatividadeSeg=Math.max(15,+this.value||60);salvar();toast('Inatividade salva')"></label>
      <label>PIN do admin p/ sair do totem (demo)<input value="${esc(DB.totem.pinAdmin)}" onchange="DB.totem.pinAdmin=this.value;salvar();toast('PIN do totem salvo')"></label>
    </div>
    <p style="margin-top:12px"><button class="btn btn-gold" onclick="entrarTotem()">Entrar no modo totem</button></p>
  </div>
  <div class="card" style="margin-top:16px"><h3>Rotas e monitor TV</h3>
    <p class="small muted">Rotas de entrega por motoboy (paradas, acerto, Google Maps) e tela de
    monitor para a sala de espera dos motoboys, com os pedidos saindo em ordem.</p>
    <p style="display:flex;gap:10px;flex-wrap:wrap">
      <button class="btn" onclick="ir('rotas')">Rotas de entrega</button>
      <button class="btn btn-gold" onclick="entrarMonitorTV()">Abrir monitor TV</button></p>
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
  if(['Balcão','Totem','Mesa QR'].includes(p.canal))
    lancarPagamentosNoCaixa([pag],p.canal==='Balcão'?'PDV / Balcão':p.canal,{pedidoId:p.id,motivo:'Pagamento pedido #'+p.id+' · '+p.cliente});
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


// ---------- salão: garçons, mesas e comanda digital ----------
// === lógica pura: comanda/mesas/garçons (testada em Node) ===
function totaisComanda(c){
  const itens=(c.itens||[]).filter(i=>!i.cancelado);
  const subtotal=arred(itens.reduce((s,i)=>s+(i.precoUnit||0)*i.q,0));
  const descontoValor=calcularDesconto(subtotal,c.desconto&&c.desconto.valor>0?c.desconto:null);
  const base=arred(subtotal-descontoValor);
  const servicoValor=c.cobrarServico?arred(base*(c.servicoPct||0)/100):0;
  return {subtotal,descontoValor,base,servicoValor,total:arred(base+servicoValor)};}
function dividirPorPessoa(total,pessoas){
  const n=Math.max(1,parseInt(pessoas)||1);
  const parte=arred(total/n);
  return {pessoas:n,parte,ultima:arred(total-parte*(n-1))};}
// itens selecionados (uids) + taxa de serviço proporcional sobre eles
function dividirPorItens(c,uids){
  const sel=(c.itens||[]).filter(i=>!i.cancelado&&uids.includes(i.uid));
  const subtotal=arred(sel.reduce((s,i)=>s+(i.precoUnit||0)*i.q,0));
  const servico=c.cobrarServico?arred(subtotal*(c.servicoPct||0)/100):0;
  return {itens:sel.length,subtotal,servico,total:arred(subtotal+servico)};}
function comandaDaMesa(comandas,n){
  return (comandas||[]).find(c=>['aberta','aguardando-conta'].includes(c.status)
    &&(c.mesas||[c.mesa]).includes(n))||null;}
function statusDaMesa(n,comandas,reservas){
  const c=comandaDaMesa(comandas,n);
  if(c)return c.status==='aguardando-conta'?'aguardando-conta':'ocupada';
  if(reservas&&reservas[n])return 'reservada';
  return 'livre';}
function relatorioGarcons(comandas,garcons,periodo,agoraMs){
  return (garcons||[]).map(g=>{
    const fechadas=(comandas||[]).filter(c=>c.garcomId===g.id&&c.status==='fechada'
      &&noPeriodo(c.fechadaEm||c.abertaEm,periodo||'hoje',agoraMs));
    const vendas=arred(fechadas.reduce((s,c)=>s+(c.totalFinal??totaisComanda(c).total),0));
    const servico=arred(fechadas.reduce((s,c)=>s+(c.servicoValorFinal??totaisComanda(c).servicoValor),0));
    const pessoas=fechadas.reduce((s,c)=>s+(c.pessoas||0),0);
    return {garcom:g,mesas:fechadas.length,vendas,servico,comissao:servico,pessoas,
      ticket:fechadas.length?arred(vendas/fechadas.length):0,
      abertas:(comandas||[]).filter(c=>c.garcomId===g.id&&['aberta','aguardando-conta'].includes(c.status)).length};
  }).sort((a,b)=>b.vendas-a.vendas);}
// === fim lógica pura salão ===
const garcomPorId=id=>(DB.garcons||[]).find(g=>g.id===id)||null;
const iniciaisGarcom=nome=>String(nome||'?').replace(/ \(demo\)$/,'').trim().split(/\s+/)
  .slice(0,2).map(p=>p[0]).join('').toUpperCase();
function garcomLogado(){
  const u=usuarioAtual();
  if(u.perfil!=='Garçom')return null;
  if(u.garcomId&&garcomPorId(u.garcomId))return garcomPorId(u.garcomId);
  const nome=String(u.nome||'').trim().toLowerCase();
  return (DB.garcons||[]).find(g=>g.codigo.toLowerCase()===nome
    ||g.nome.replace(/ \(demo\)$/,'').toLowerCase()===nome
    ||g.nome.toLowerCase().startsWith(nome))||null;}
const ehGarcom=()=>usuarioAtual().perfil==='Garçom';
let comandaAberta=null,abaSalao='mapa',periodoGarcons='hoje',mostrarFormGarcom=false;
let abrirMesaForm=null; // {mesa}
let divisaoSel={}; // uid -> true (dividir por itens)
const comandasAbertas=()=>DB.comandas.filter(c=>['aberta','aguardando-conta'].includes(c.status));
const comandaPorId=id=>DB.comandas.find(c=>c.id===id)||null;
function podeVerComanda(c){if(!ehGarcom())return true;const g=garcomLogado();return !!g&&c.garcomId===g.id;}
function tempoOcupacao(c){const m=minutosDesde(c.abertaEm);
  return m<60?m+' min':Math.floor(m/60)+'h'+String(m%60).padStart(2,'0');}
const ROTULO_MESA={livre:'Livre',ocupada:'Ocupada','aguardando-conta':'Aguardando conta',reservada:'Reservada'};

// mapa de mesas estilo touch (v13): grade grande colorida + filtros
let mesaBusca='',mesaFiltro='todos',mostrarQRMesas=false,mostrarConfigMesas=false;
// estado visual: livre (cinza) · ocupada (vermelha) · reservada (amarela)
// · paga parcial (azul) · aguardando conta (vermelha c/ selo)
function estadoMesaVisual(n){
  const c=comandaDaMesa(DB.comandas,n);
  if(c){
    const t=totaisComanda(c);
    const val=validarPagamentos(t.total,c.pagamentos||[]);
    if(val.pago>0&&val.restante>0)return{estado:'paga-parcial',comanda:c,total:t.total,pago:val.pago,falta:val.restante};
    return{estado:c.status==='aguardando-conta'?'aguardando-conta':'ocupada',
      comanda:c,total:t.total,pago:val.pago,falta:val.restante};}
  if(DB.mesasReservas[n])return{estado:'reservada',reserva:DB.mesasReservas[n]};
  return{estado:'livre'};}
function selosMesaHTML(c){
  if(!c)return '';
  const pedidos=DB.pedidos.filter(x=>x.comandaId===c.id);
  const qtd=sts=>pedidos.filter(x=>sts.includes(x.status))
    .reduce((s,x)=>s+x.itens.reduce((a,i)=>a+i.q,0),0);
  const prep=qtd(['novo','preparando']),pronto=qtd(['pronto']);
  return `${prep?`<span class="mesa-selo selo-preparando">${prep} preparando</span>`:''}
    ${pronto?`<span class="mesa-selo selo-pronto">${pronto} pronto p/ servir</span>`:''}
    ${c.status==='aguardando-conta'?'<span class="mesa-selo selo-conta">aguardando conta</span>':''}
    ${c.chamadoEm?'<span class="mesa-selo selo-conta">🔔 chamando</span>':''}`;}
const ROTULO_MESA_VISUAL={livre:'Livre',ocupada:'Ocupada','aguardando-conta':'Aguardando conta',
  reservada:'Reservada','paga-parcial':'Paga parcial'};
function mapaMesasHTML(){
  const total=DB.mesas.total||12;
  const mesas=Array.from({length:total},(_,i)=>i+1)
    .map(n=>({n,...estadoMesaVisual(n)}));
  const cont={todos:total,
    livres:mesas.filter(m=>m.estado==='livre').length,
    ocupadas:mesas.filter(m=>['ocupada','aguardando-conta'].includes(m.estado)).length,
    'paga-parcial':mesas.filter(m=>m.estado==='paga-parcial').length,
    reservadas:mesas.filter(m=>m.estado==='reservada').length};
  const visiveis=mesas.filter(m=>{
    if(mesaBusca&&!String(m.n).includes(mesaBusca.trim()))return false;
    if(mesaFiltro==='livres')return m.estado==='livre';
    if(mesaFiltro==='ocupadas')return ['ocupada','aguardando-conta'].includes(m.estado);
    if(mesaFiltro==='paga-parcial')return m.estado==='paga-parcial';
    if(mesaFiltro==='reservadas')return m.estado==='reservada';
    return true;});
  const filtros=[['todos','Todos'],['livres','Livres'],['ocupadas','Ocupadas'],
    ['paga-parcial','Paga parcial'],['reservadas','Reservadas']];
  return `<div class="mesas-topo">
      <label class="mesas-busca">🔎<input id="mesa-busca" inputmode="numeric" value="${esc(mesaBusca)}"
        placeholder="Buscar mesa pelo número" oninput="mesaBuscar(this.value)"></label>
      <div class="mesas-filtros">${filtros.map(([id,label])=>`
        <button class="chip ${mesaFiltro===id?'ativo':''}" onclick="mesaFiltro='${id}';render()">
          ${label} <strong>${cont[id]}</strong></button>`).join('')}</div>
    </div>
  <div class="mesas-grade2">
    ${visiveis.map(m=>{const c=m.comanda;
      const minha=!c||podeVerComanda(c);
      const faixa=m.estado==='livre'?'LIVRE':m.estado==='reservada'?'RESERVADA'
        :m.estado==='paga-parcial'?fmt(m.total)+' · pago '+fmt(m.pago):fmt(m.total);
      return `<button class="mesa2 mesa2-${m.estado}" ${minha?'':'disabled title="Mesa de outro garçom"'}
        onclick="tocarMesa(${m.n})" aria-label="Mesa ${m.n}, ${ROTULO_MESA_VISUAL[m.estado]}">
        <span class="mesa2-topo"><span>MESA</span>
          <span class="mesa2-info" title="${ROTULO_MESA_VISUAL[m.estado]}${c?' · garçom '+(garcomPorId(c.garcomId)?.nome||'—'):''}">ⓘ</span></span>
        <span class="mesa2-numero">${m.n}</span>
        ${c?`<span class="mesa2-tempo">${hora(c.abertaEm)} · há ${tempoOcupacao(c)}</span>
             <span class="mesa2-detalhe">${esc(garcomPorId(c.garcomId)?.nome||'sem garçom')} · ${c.pessoas||1} pessoa(s)${(c.mesas||[]).length>1?' · juntada c/ '+c.mesas.filter(x=>x!==m.n).join(', '):''}</span>
             <span class="mesa2-selos">${selosMesaHTML(c)}</span>`
          :m.reserva?`<span class="mesa2-tempo">${esc(m.reserva.nome||'Reserva')}${m.reserva.hora?' · '+esc(m.reserva.hora):''}</span>
             <span class="mesa2-detalhe">Toque para abrir a comanda</span>`
          :'<span class="mesa2-detalhe">Toque para abrir comanda</span>'}
        <span class="mesa2-faixa">${faixa}</span>
      </button>`;}).join('')||'<p class="muted">Nenhuma mesa neste filtro.</p>'}
  </div>`;}
function mesaBuscar(v){mesaBusca=v;render();
  const el=document.getElementById('mesa-busca');
  if(el){el.focus();try{el.setSelectionRange(v.length,v.length);}catch(e){}}}
function criarMesa(){
  const total=DB.mesas.total||12;
  if(total>=60){toast('Limite de 60 mesas na demonstração');return;}
  DB.mesas.total=total+1;salvar();render();toast('Mesa '+(total+1)+' criada');}
function aplicarQtdMesas(){
  const nova=Math.max(1,Math.min(60,+document.getElementById('config-qtd-mesas').value||12));
  const emUso=Array.from({length:DB.mesas.total||12},(_,i)=>i+1)
    .filter(n=>n>nova&&estadoMesaVisual(n).estado!=='livre');
  if(emUso.length){toast('Não dá para reduzir: mesa(s) '+emUso.join(', ')
    +' ocupada(s)/reservada(s). Feche ou libere antes.');render();return;}
  DB.mesas.total=nova;salvar();render();toast('Salão agora tem '+nova+' mesa(s)');}
function telaSalao(){
  const gLog=garcomLogado();
  const abertas=comandasAbertas().filter(podeVerComanda);
  const prontos=DB.pedidos.filter(p=>p.comandaId&&p.status==='pronto'&&(!ehGarcom()||(gLog&&p.garcomId===gLog.id)));
  app().innerHTML=head('Salão · Mesas e comandas',
    ehGarcom()?(gLog?'Você está vendo só as suas mesas ('+esc(gLog.nome)+') e as mesas livres'
      :'Perfil Garçom sem cadastro vinculado — escolha quem você é na tela Garçom')
      :'Mapa do salão, comanda digital por mesa e garçom responsável',
    `<button class="btn" onclick="criarMesa()">＋ Criar mesa</button>
     <button class="btn" onclick="pdvAba='venda';ir('pdv')">🛒 Balcão (POS)</button>
     <button class="btn" onclick="mostrarQRMesas=!mostrarQRMesas;render()">▦ QR Code das mesas</button>
     <button class="btn" onclick="mostrarConfigMesas=!mostrarConfigMesas;render()">⚙️ Configurar mesas</button>
     <button class="btn" onclick="ir('garcom')">Tela do garçom</button>`)
  +`${abertas.filter(c=>c.chamadoEm).length?`<div class="card aviso-pronto"><strong>🔔 Mesa chamando o garçom:</strong>
    ${abertas.filter(c=>c.chamadoEm).map(c=>`<span class="chip">Mesa ${(c.mesas||[c.mesa]).join('+')} · ${esc(garcomPorId(c.garcomId)?.nome||'sem garçom')}
      <button class="btn btn-sm btn-gold" onclick="atenderChamado('${c.id}')">Atender</button></span>`).join(' ')}</div>`:''}
  ${prontos.length?`<div class="card aviso-pronto" style="margin-top:12px"><strong>Pronto para entregar:</strong>
    ${prontos.map(p=>`<span class="chip">Mesa ${p.mesa} · pedido #${p.id} · ${esc(p.garcomNome||'')}
      <button class="btn btn-sm btn-gold" onclick="entregarNaMesa(${p.id})">Entregar</button></span>`).join(' ')}</div>`:''}
  <div class="card" style="margin-top:14px">
    <div class="mesas-resumo">
      <span><strong>${abertas.length}</strong> mesa(s) ocupada(s)</span>
      <span>Parcial nas mesas <strong>${fmt(abertas.reduce((s,c)=>s+totaisComanda(c).total,0))}</strong></span>
      <span><strong>${prontos.length}</strong> pronto(s) p/ entregar</span>
      <span><strong>${(DB.garcons||[]).filter(g=>g.ativo).length}</strong> garçom(ns) ativo(s)</span>
    </div>
    ${mapaMesasHTML()}
    <p class="small muted" style="margin-top:12px">Legenda:
      <span class="leg2 leg2-livre"></span> livre
      <span class="leg2 leg2-ocupada"></span> ocupada
      <span class="leg2 leg2-paga-parcial"></span> paga parcial
      <span class="leg2 leg2-reservada"></span> reservada</p>
  </div>
  ${mostrarConfigMesas?`<div class="card" style="margin-top:14px"><h3>Configurar mesas</h3>
    <div class="form-grid">
      <label>Quantidade de mesas<input id="config-qtd-mesas" type="number" min="1" max="60"
        value="${DB.mesas.total||12}"></label>
    </div>
    <p style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
      <button class="btn btn-gold" onclick="aplicarQtdMesas()">Aplicar quantidade</button>
      <button class="btn" onclick="criarMesa()">＋ Criar mesa</button>
      <button class="btn" onclick="ir('garcons')">Garçons e relatório</button>
    </p>
    <p class="small muted">Reduzir não apaga mesa ocupada ou reservada — o sistema avisa antes.</p>
  </div>`:''}
  ${mostrarQRMesas?painelQRMesasHTML():''}
  <div id="comanda-area">${abrirMesaForm?formAbrirMesa(abrirMesaForm.mesa):''}
  ${comandaAberta&&comandaPorId(comandaAberta)?detalheComanda(comandaPorId(comandaAberta)):''}</div>`;
}
function tocarMesa(n){
  const c=comandaDaMesa(DB.comandas,n);
  if(c){if(!podeVerComanda(c)){toast('Mesa de outro garçom');return;}
    comandaAberta=c.id;abrirMesaForm=null;divisaoSel={};render();
    document.getElementById('comanda-area')?.scrollIntoView({behavior:'smooth'});return;}
  abrirMesaForm={mesa:n};comandaAberta=null;render();
  document.getElementById('comanda-area')?.scrollIntoView({behavior:'smooth'});}
function formAbrirMesa(n){
  const reserva=DB.mesasReservas[n];
  const gLog=garcomLogado();
  const ativos=(DB.garcons||[]).filter(g=>g.ativo);
  return `<div class="card" style="margin-top:16px"><h3>Abrir comanda — Mesa ${n}${reserva?' (reservada p/ '+esc(reserva.nome||'')+')':''}</h3>
    <div class="form-grid">
      <label>Garçom responsável<select id="abrir-garcom" ${ehGarcom()&&gLog?'disabled':''}>
        ${ativos.map(g=>`<option value="${g.id}" ${gLog&&gLog.id===g.id?'selected':''}>${esc(g.nome)} · ${esc(g.codigo)}</option>`).join('')}
      </select></label>
      <label>Nº de pessoas<input id="abrir-pessoas" type="number" min="1" max="30" value="2"></label>
      <label>Cliente (opcional)<input id="abrir-cliente" placeholder="Nome do cliente" value="${esc(reserva?.nome||'')}"></label>
      <label>Taxa de serviço<select id="abrir-servico">
        <option value="1">Cobrar taxa de serviço (comissão do garçom)</option>
        <option value="0">Não cobrar</option></select></label>
    </div>
    <p style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
      <button class="btn btn-gold" onclick="abrirComanda(${n})">Abrir comanda</button>
      ${reserva?`<button class="btn" onclick="cancelarReserva(${n})">Cancelar reserva</button>`
        :`<button class="btn" onclick="reservarMesa(${n})">Reservar mesa</button>`}
      <button class="btn" onclick="abrirMesaForm=null;render()">Voltar</button></p>
    ${!ativos.length?'<p class="small alerta">Nenhum garçom ativo — cadastre em Garçons.</p>':''}
  </div>`;}
function abrirComanda(n){
  const gLog=garcomLogado();
  const garcomId=ehGarcom()&&gLog?gLog.id:document.getElementById('abrir-garcom')?.value;
  const g=garcomPorId(garcomId);
  if(!g){toast('Escolha um garçom ativo');return;}
  if(comandaDaMesa(DB.comandas,n)){toast('Mesa '+n+' já tem comanda aberta');return;}
  const c={id:'comanda-'+(++seq),mesa:n,mesas:[n],garcomId:g.id,
    pessoas:Math.max(1,+document.getElementById('abrir-pessoas').value||1),
    cliente:document.getElementById('abrir-cliente').value.trim(),
    abertaEm:agora(),fechadaEm:null,status:'aberta',itens:[],rodadaAtual:1,
    cobrarServico:document.getElementById('abrir-servico').value==='1',
    servicoPct:g.comissaoPct??DB.config.taxaServicoPadrao??10,
    desconto:null,pagamentos:[]};
  DB.comandas.unshift(c);delete DB.mesasReservas[n];
  abrirMesaForm=null;comandaAberta=c.id;divisaoSel={};salvar();render();
  toast('Comanda aberta na Mesa '+n+' com '+g.nome);}
function reservarMesa(n){
  const nome=prompt('Reserva da Mesa '+n+' — nome de quem?');if(nome===null)return;
  const horaR=prompt('Horário da reserva (ex.: 20:00)','')||'';
  DB.mesasReservas[n]={nome:nome.trim(),hora:horaR.trim(),criadaEm:agora()};
  abrirMesaForm=null;salvar();toast('Mesa '+n+' reservada');render();}
function cancelarReserva(n){delete DB.mesasReservas[n];abrirMesaForm=null;salvar();toast('Reserva da Mesa '+n+' cancelada');render();}
function statusItemComanda(i){
  if(i.cancelado)return 'cancelado';
  if(!i.pedidoId)return 'pendente';
  const p=DB.pedidos.find(x=>x.id===i.pedidoId);
  if(!p)return 'enviado';
  if(p.status==='pronto')return 'pronto';
  if(p.status==='entregue')return 'entregue';
  if(p.status==='cancelado')return 'cancelado';
  return p.status==='preparando'?'em produção':'aguardando';}
function detalheComanda(c){
  const g=garcomPorId(c.garcomId),t=totaisComanda(c);
  const pendentes=c.itens.filter(i=>!i.cancelado&&!i.pedidoId);
  const val=validarPagamentos(t.total,c.pagamentos||[]);
  const outras=comandasAbertas().filter(x=>x.id!==c.id&&podeVerComanda(x));
  const livres=Array.from({length:DB.mesas.total||12},(_,i)=>i+1)
    .filter(n=>statusDaMesa(n,DB.comandas,DB.mesasReservas)==='livre');
  const divP=dividirPorPessoa(t.total,c.pessoas);
  const divI=dividirPorItens(c,Object.keys(divisaoSel).filter(k=>divisaoSel[k]));
  return `<div class="card" style="margin-top:16px">
  <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;align-items:center">
    <h2 style="margin:0">Comanda · Mesa ${(c.mesas||[c.mesa]).join(' + ')}</h2>
    <span class="badge ${c.status==='aguardando-conta'?'st-pronto':'st-preparando'}">${ROTULO_MESA[c.status==='aguardando-conta'?'aguardando-conta':'ocupada']}</span></div>
  <p class="muted" style="margin-top:8px"><span class="avatar avatar-sm">${iniciaisGarcom(g?.nome)}</span>
    <strong>${esc(g?.nome||'—')}</strong> · ${c.pessoas} pessoa(s) · aberta há ${tempoOcupacao(c)} (${hora(c.abertaEm)})
    ${c.cliente?' · Cliente: '+esc(c.cliente):''} · rodada ${c.rodadaAtual}</p>
  <div class="toolbar">
    <label style="margin:0">Pessoas <input type="number" min="1" max="30" value="${c.pessoas}" style="width:70px"
      onchange="comandaPorId('${c.id}').pessoas=Math.max(1,+this.value||1);salvar();render()"></label>
    <label style="margin:0">Garçom <select onchange="trocarGarcomComanda('${c.id}',this.value)" ${ehGarcom()?'disabled':''}>
      ${(DB.garcons||[]).filter(x=>x.ativo||x.id===c.garcomId).map(x=>
        `<option value="${x.id}" ${x.id===c.garcomId?'selected':''}>${esc(x.nome)}</option>`).join('')}</select></label>
    <button class="btn btn-sm" onclick="pedirConta('${c.id}')">${c.status==='aguardando-conta'?'Voltar p/ ocupada':'Pedir a conta'}</button>
    <button class="btn btn-sm" onclick="imprimirContaMesa('${c.id}')">Imprimir conta 80mm</button>
    <button class="btn btn-sm" onclick="comandaAberta=null;render()">Fechar painel</button>
  </div>
  <h3 style="margin-top:14px">Itens da comanda</h3>
  ${c.itens.length?c.itens.map(i=>{const st=statusItemComanda(i);return `<div class="linha comanda-item ${i.cancelado?'item-cancelado':''}">
    <span><label class="check-inline"><input type="checkbox" ${divisaoSel[i.uid]?'checked':''} ${i.cancelado?'disabled':''}
      onchange="divisaoSel['${i.uid}']=this.checked;render()"> ${i.q}x ${esc(prod(i.pid)?.nome||i.pid)}</label>
      <span class="muted small">rodada ${i.rodada} · ${st}${i.pedidoId?' · pedido #'+i.pedidoId:''}${i.pago?' · pago':''}</span>
      ${i.obs?'<div class="small muted">Obs.: '+esc(i.obs)+'</div>':''}</span>
    <span style="white-space:nowrap">${fmt(i.precoUnit*i.q)}
      ${!i.pedidoId&&!i.cancelado?`<button class="btn btn-sm" onclick="removerItemComanda('${c.id}','${i.uid}')" aria-label="Remover item">×</button>`:''}
    </span></div>`;}).join(''):'<p class="muted">Nenhum item ainda — adicione abaixo.</p>'}
  <div class="linha"><span>Subtotal</span><span>${fmt(t.subtotal)}</span></div>
  ${t.descontoValor?`<div class="linha"><span>Desconto</span><span class="ok">− ${fmt(t.descontoValor)}</span></div>`:''}
  <div class="linha"><span>Taxa de serviço (${c.servicoPct}%${c.cobrarServico?'':' — não cobrada'})</span><span>${fmt(t.servicoValor)}</span></div>
  <div class="linha"><strong>Total parcial</strong><strong>${fmt(t.total)}</strong></div>
  <div class="toolbar">
    <label class="check-inline"><input type="checkbox" ${c.cobrarServico?'checked':''}
      onchange="comandaPorId('${c.id}').cobrarServico=this.checked;salvar();render()"> Cobrar taxa de serviço</label>
    <label style="margin:0">% <input type="number" min="0" max="30" step="0.5" value="${c.servicoPct}" style="width:70px"
      onchange="comandaPorId('${c.id}').servicoPct=Math.max(0,+this.value||0);salvar();render()"></label>
    <label style="margin:0">Desconto % <input type="number" min="0" max="100" step="0.5" value="${c.desconto?.valor||''}" style="width:70px"
      onchange="descontoComanda('${c.id}',this.value)"></label>
  </div>
  <h3 style="margin-top:16px">Adicionar itens (rodada ${c.rodadaAtual})</h3>
  <div class="form-grid">
    <label>Item<select id="comanda-item">${CARDAPIO.map(p=>
      `<option value="${p.id}">${esc(p.nome)} — ${fmt(precoCanal(p,'Balcão'))}</option>`).join('')}</select></label>
    <label>Qtd<input id="comanda-qtd" type="number" min="1" max="50" value="1"></label>
    <label>Observação do item<input id="comanda-obs" placeholder="Ex.: sem cebola, ponto mal passado"></label>
  </div>
  <p style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
    <button class="btn" onclick="adicionarItemComanda('${c.id}')">+ Adicionar à comanda</button>
    <button class="btn btn-gold" ${pendentes.length?'':'disabled'} onclick="enviarRodada('${c.id}')">
      Enviar ${pendentes.length} item(ns) p/ cozinha</button>
  </p>
  <h3 style="margin-top:16px">Transferir / juntar</h3>
  <div class="form-grid">
    <label>Transferir itens marcados acima para<select id="transf-destino">
      <option value="">— escolha —</option>
      ${outras.map(x=>`<option value="${x.id}">Mesa ${(x.mesas||[x.mesa]).join('+')} (${esc(garcomPorId(x.garcomId)?.nome||'')})</option>`).join('')}
      ${livres.map(n=>`<option value="nova:${n}">Nova comanda na Mesa ${n} (livre)</option>`).join('')}
    </select></label>
    <label>Juntar com outra mesa/comanda<select id="juntar-destino">
      <option value="">— escolha —</option>
      ${outras.map(x=>`<option value="${x.id}">Mesa ${(x.mesas||[x.mesa]).join('+')} (${esc(garcomPorId(x.garcomId)?.nome||'')})</option>`).join('')}
      ${livres.map(n=>`<option value="livre:${n}">Mesa ${n} (livre)</option>`).join('')}
    </select></label>
    <label>Transferir esta comanda para a mesa<select id="transf-mesa">
      <option value="">— escolha mesa livre —</option>
      ${livres.map(n=>`<option value="${n}">Mesa ${n}</option>`).join('')}
    </select></label>
  </div>
  <p style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
    <button class="btn btn-sm" onclick="transferirItensComanda('${c.id}')">Transferir itens marcados</button>
    <button class="btn btn-sm" onclick="juntarComanda('${c.id}')">Juntar mesas</button>
    <button class="btn btn-sm" onclick="transferirMesaComanda('${c.id}')">Transferir de mesa</button>
  </p>
  <h3 style="margin-top:16px">Dividir a conta</h3>
  <div class="linha"><span>Por pessoa (${divP.pessoas} pessoas)</span>
    <strong>${fmt(divP.parte)}${divP.ultima!==divP.parte?' · última '+fmt(divP.ultima):''}</strong></div>
  <div class="linha"><span>Por itens marcados (${divI.itens} item(ns)${c.cobrarServico?' + serviço':''})</span>
    <strong>${fmt(divI.total)}</strong></div>
  <p class="small muted">Marque os itens na lista acima para somar a parte de alguém. Registrar pagamento da parte entra no fechamento abaixo.</p>
  <h3 style="margin-top:16px">Fechamento (pagamento dividido igual ao caixa)</h3>
  ${(c.pagamentos||[]).map((x,i)=>`<div class="linha"><span>${esc(x.forma)}${x.obs?' · '+esc(x.obs):''}${x.forma==='Dinheiro'&&x.recebido>x.valor?' (recebido '+fmt(x.recebido)+' · troco '+fmt(x.recebido-x.valor)+')':''}</span>
    <span>${fmt(x.valor)} <button class="btn btn-sm" onclick="removerPagamentoComanda('${c.id}',${i})">×</button></span></div>`).join('')
    ||'<p class="muted small">Nenhum pagamento registrado.</p>'}
  <div class="linha"><span>Pago</span><span>${fmt(val.pago)}</span></div>
  <div class="linha"><span>${val.restante>0?'Falta receber':'Troco'}</span>
    <strong class="${val.restante>0?'alerta':'ok'}">${fmt(val.restante>0?val.restante:val.troco)}</strong></div>
  <div class="form-grid">
    <label>Forma<select id="comanda-forma">${FORMAS_PAGAMENTO.map(f=>`<option>${f}</option>`).join('')}</select></label>
    <label>Valor (R$)<input id="comanda-valor" type="number" step="0.01" min="0" value="${val.restante>0?val.restante.toFixed(2):''}"></label>
    <label>Recebido em dinheiro (troco)<input id="comanda-recebido" type="number" step="0.01" min="0" placeholder="Ex.: 100"></label>
  </div>
  <p style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
    <button class="btn btn-sm" onclick="pagarComanda('${c.id}')">+ Registrar pagamento</button>
    <button class="btn btn-sm" onclick="pagarParteComanda('${c.id}','pessoa')">Pagar 1 parte (por pessoa)</button>
    <button class="btn btn-sm" ${divI.total>0?'':'disabled'} onclick="pagarParteComanda('${c.id}','itens')">Pagar itens marcados</button>
    ${['Dinheiro','Pix','Cartão crédito'].map(f=>`<button class="btn btn-sm" onclick="pagarTudoComanda('${c.id}','${f}')">Tudo no ${f==='Dinheiro'?'dinheiro':f}</button>`).join('')}
  </p>
  ${val.erro&&(c.pagamentos||[]).length?`<p class="small alerta">${val.erro}</p>`:''}
  ${pendentes.length?'<p class="small alerta">Há itens não enviados para a cozinha — envie a rodada ou remova antes de fechar.</p>':''}
  <button class="btn btn-gold btn-block" ${val.ok&&!pendentes.length&&t.total>0?'':'disabled'}
    onclick="fecharComanda('${c.id}')">Fechar mesa e liberar</button>
  <p style="margin-top:10px"><button class="btn btn-sm btn-danger" onclick="cancelarComanda('${c.id}')">Cancelar comanda</button></p>
  </div>`;}
function descontoComanda(id,valor){const c=comandaPorId(id);const v=Math.max(0,+valor||0);
  c.desconto=v>0?{tipo:'%',valor:v,motivo:'Desconto na mesa'}:null;salvar();render();}
function trocarGarcomComanda(id,garcomId){const c=comandaPorId(id);c.garcomId=garcomId;
  const g=garcomPorId(garcomId);if(g)c.servicoPct=g.comissaoPct??c.servicoPct;salvar();render();
  toast('Mesa '+(c.mesas||[c.mesa]).join('+')+' agora é do garçom '+(g?.nome||''));}
function pedirConta(id){const c=comandaPorId(id);
  c.status=c.status==='aguardando-conta'?'aberta':'aguardando-conta';salvar();render();
  toast(c.status==='aguardando-conta'?'Mesa '+(c.mesas||[c.mesa]).join('+')+' aguardando a conta':'Mesa voltou para ocupada');}
function adicionarItemComanda(id){
  const c=comandaPorId(id);const pid=document.getElementById('comanda-item').value;
  const q=Math.max(1,Math.min(50,+document.getElementById('comanda-qtd').value||1));
  const obs=document.getElementById('comanda-obs').value.trim();
  c.itens.push({uid:'item-'+(++seq),pid,q,precoUnit:precoCanal(prod(pid),'Balcão'),obs,
    rodada:c.rodadaAtual,pedidoId:null,criadoEm:agora()});
  salvar();render();toast(q+'x '+prod(pid).nome+' na comanda da Mesa '+(c.mesas||[c.mesa]).join('+'));}
function removerItemComanda(id,uid){const c=comandaPorId(id);
  c.itens=c.itens.filter(i=>i.uid!==uid);delete divisaoSel[uid];salvar();render();}
function enviarRodada(id){
  const c=comandaPorId(id);const pendentes=c.itens.filter(i=>!i.cancelado&&!i.pedidoId);
  if(!pendentes.length){toast('Nenhum item pendente para enviar');return;}
  const g=garcomPorId(c.garcomId);
  const obsItens=pendentes.filter(i=>i.obs).map(i=>i.q+'x '+prod(i.pid).nome+': '+i.obs).join(' · ');
  const {pedido,faltas}=novoPedido('Balcão','Mesa '+(c.mesas||[c.mesa]).join('+')+(c.cliente?' · '+c.cliente:''),
    pendentes.map(i=>({pid:i.pid,q:i.q,obs:i.obs||''})),'','balcao',
    ['Comanda digital · rodada '+c.rodadaAtual,g?'Garçom: '+g.nome:'',obsItens].filter(Boolean).join(' · '),{});
  pedido.comandaId=c.id;pedido.mesa=(c.mesas||[c.mesa])[0];pedido.mesas=c.mesas;
  pedido.garcomId=c.garcomId;pedido.garcomNome=g?g.nome:'';
  // preço da comanda manda (pode ter sido transferido de outra mesa)
  pedido.itens.forEach((pi,idx)=>{pi.precoUnit=pendentes[idx].precoUnit;pi.obs=pendentes[idx].obs||'';});
  pedido.subtotal=arred(pedido.itens.reduce((s,i)=>s+i.precoUnit*i.q,0));
  pedido.total=pedido.subtotal;pedido.pagamentos=[];pedido.pagamento='A receber (mesa)';
  pendentes.forEach(i=>{i.pedidoId=pedido.id;i.enviadoEm=agora();});
  c.rodadaAtual=(c.rodadaAtual||1)+1;salvar();render();
  toast('Rodada enviada p/ cozinha — pedido #'+pedido.id+' no Gestor e no KDS'
    +(faltas.length?' · insumos abaixo do mínimo: '+faltas.join(', '):''));}
function entregarNaMesa(pedidoId){const p=DB.pedidos.find(x=>x.id===pedidoId);
  if(p){p.status='entregue';salvar();render();toast('Pedido #'+pedidoId+' entregue na Mesa '+(p.mesa||''));}}
function transferirItensComanda(id){
  const c=comandaPorId(id);const destino=document.getElementById('transf-destino').value;
  const uids=Object.keys(divisaoSel).filter(k=>divisaoSel[k]);
  if(!destino){toast('Escolha o destino da transferência');return;}
  if(!uids.length){toast('Marque os itens que quer transferir');return;}
  let alvo;
  if(destino.startsWith('nova:')){
    const n=+destino.slice(5);
    alvo={id:'comanda-'+(++seq),mesa:n,mesas:[n],garcomId:c.garcomId,pessoas:1,cliente:'',
      abertaEm:agora(),fechadaEm:null,status:'aberta',itens:[],rodadaAtual:1,
      cobrarServico:c.cobrarServico,servicoPct:c.servicoPct,desconto:null,pagamentos:[]};
    DB.comandas.unshift(alvo);delete DB.mesasReservas[n];
  }else alvo=comandaPorId(destino);
  if(!alvo){toast('Destino não encontrado');return;}
  const movidos=c.itens.filter(i=>uids.includes(i.uid));
  c.itens=c.itens.filter(i=>!uids.includes(i.uid));
  movidos.forEach(i=>{i.transferidoDe=(c.mesas||[c.mesa]).join('+');alvo.itens.push(i);
    if(i.pedidoId){const p=DB.pedidos.find(x=>x.id===i.pedidoId);
      if(p){p.mesa=(alvo.mesas||[alvo.mesa])[0];p.mesas=alvo.mesas;p.comandaId=alvo.id;
        p.cliente='Mesa '+(alvo.mesas||[alvo.mesa]).join('+');}}});
  divisaoSel={};salvar();render();
  toast(movidos.length+' item(ns) transferido(s) para a Mesa '+(alvo.mesas||[alvo.mesa]).join('+'));}
function juntarComanda(id){
  const c=comandaPorId(id);const destino=document.getElementById('juntar-destino').value;
  if(!destino){toast('Escolha a mesa para juntar');return;}
  if(destino.startsWith('livre:')){
    const n=+destino.slice(6);
    if(!(c.mesas||[]).includes(n))c.mesas=[...(c.mesas||[c.mesa]),n].sort((a,b)=>a-b);
    delete DB.mesasReservas[n];salvar();render();
    toast('Mesas '+(c.mesas).join(' + ')+' juntadas na mesma comanda');return;}
  const outra=comandaPorId(destino);if(!outra){toast('Comanda não encontrada');return;}
  c.itens.push(...outra.itens);
  c.mesas=[...new Set([...(c.mesas||[c.mesa]),...(outra.mesas||[outra.mesa])])].sort((a,b)=>a-b);
  c.pessoas=(c.pessoas||1)+(outra.pessoas||1);
  c.pagamentos=[...(c.pagamentos||[]),...(outra.pagamentos||[])];
  outra.itens.forEach(i=>{if(i.pedidoId){const p=DB.pedidos.find(x=>x.id===i.pedidoId);
    if(p){p.comandaId=c.id;p.mesa=c.mesas[0];p.mesas=c.mesas;p.cliente='Mesa '+c.mesas.join('+');}}});
  outra.status='juntada';outra.fechadaEm=agora();outra.juntadaEm=c.id;
  salvar();render();toast('Comandas juntadas — Mesa '+c.mesas.join(' + '));}
function transferirMesaComanda(id){
  const c=comandaPorId(id);const n=+document.getElementById('transf-mesa').value;
  if(!n){toast('Escolha uma mesa livre');return;}
  const antes=(c.mesas||[c.mesa]).join('+');
  c.mesa=n;c.mesas=[n];delete DB.mesasReservas[n];
  c.itens.forEach(i=>{if(i.pedidoId){const p=DB.pedidos.find(x=>x.id===i.pedidoId);
    if(p&&!['entregue','cancelado'].includes(p.status)){p.mesa=n;p.mesas=[n];p.cliente='Mesa '+n;}}});
  salvar();render();toast('Comanda transferida da Mesa '+antes+' para a Mesa '+n);}
function registrarPagamentoComanda(c,pag){
  const t=totaisComanda(c);const val=validarPagamentos(t.total,c.pagamentos||[]);
  const p={forma:pag.forma,valor:arred(Math.min(pag.valor,Math.max(val.restante,0)||pag.valor))};
  if(pag.obs)p.obs=pag.obs;
  if(pag.forma==='Dinheiro')p.recebido=arred(Math.max(pag.recebido||pag.valor,p.valor));
  c.pagamentos=[...(c.pagamentos||[]),p];
  lancarPagamentosNoCaixa([p],'Mesa / Comanda',{comandaId:c.id,
    motivo:'Mesa '+(c.mesas||[c.mesa]).join('+')+(p.obs?' · '+p.obs:'')});
  if(p.forma==='Fiado / a receber')DB.contas.unshift({id:'conta-'+(++seq),tipo:'receber',
    descricao:'Fiado — Mesa '+(c.mesas||[c.mesa]).join('+')+' (comanda)',categoria:'Vendas',valor:p.valor,
    vencimento:new Date(Date.now()+7*86400000).toISOString().slice(0,10),status:'aberta',baixaEm:null});
  return p;}
function pagarComanda(id){
  const c=comandaPorId(id);
  const forma=document.getElementById('comanda-forma').value;
  const valor=parseFloat(document.getElementById('comanda-valor').value.replace(',','.'))||0;
  const recebido=parseFloat((document.getElementById('comanda-recebido').value||'').replace(',','.'))||0;
  if(valor<=0){toast('Informe o valor do pagamento');return;}
  const p=registrarPagamentoComanda(c,{forma,valor,recebido});
  salvar();render();toast('Pagamento registrado: '+forma+' '+fmt(p.valor));}
function pagarParteComanda(id,modo){
  const c=comandaPorId(id);const t=totaisComanda(c);
  const forma=document.getElementById('comanda-forma').value;
  let valor,obs;
  if(modo==='pessoa'){valor=dividirPorPessoa(t.total,c.pessoas).parte;obs='Parte por pessoa';}
  else{const uids=Object.keys(divisaoSel).filter(k=>divisaoSel[k]);
    valor=dividirPorItens(c,uids).total;obs='Parte por itens';
    c.itens.forEach(i=>{if(uids.includes(i.uid))i.pago=true;});divisaoSel={};}
  if(valor<=0){toast('Nada para pagar nessa parte');return;}
  const p=registrarPagamentoComanda(c,{forma,valor,obs});
  salvar();render();toast(obs+' paga: '+forma+' '+fmt(p.valor));}
function pagarTudoComanda(id,forma){
  const c=comandaPorId(id);const t=totaisComanda(c);
  c.pagamentos=[{forma,valor:t.total}];salvar();render();
  toast('Total da mesa no '+forma+': '+fmt(t.total));}
function removerPagamentoComanda(id,i){const c=comandaPorId(id);
  c.pagamentos.splice(i,1);salvar();render();}
function fecharComanda(id){
  const c=comandaPorId(id);const t=totaisComanda(c);
  const val=validarPagamentos(t.total,c.pagamentos||[]);
  if(c.itens.some(i=>!i.cancelado&&!i.pedidoId)){toast('Envie ou remova os itens pendentes antes de fechar');return;}
  if(!val.ok){toast(val.erro||'Pagamento incompleto');return;}
  c.status='fechada';c.fechadaEm=agora();
  c.subtotalFinal=t.subtotal;c.descontoValorFinal=t.descontoValor;
  c.servicoValorFinal=t.servicoValor;c.totalFinal=t.total;
  // pedidos da cozinha desta comanda ficam pagos (financeiro sem duplicar)
  const pedidosComanda=DB.pedidos.filter(p=>p.comandaId===c.id&&p.status!=='cancelado');
  pedidosComanda.forEach(p=>{if(!['entregue'].includes(p.status))p.status='entregue';
    p.pagamento=resumoPagamentos(c.pagamentos);});
  if(pedidosComanda.length){
    const somaPedidos=arred(pedidosComanda.reduce((s,p)=>s+p.total,0));
    const ajuste=arred(t.total-somaPedidos); // serviço − desconto
    const ultimo=pedidosComanda[0];
    ultimo.total=arred(ultimo.total+ajuste);
    ultimo.subtotal=arred((ultimo.subtotal??ultimo.total));
    ultimo.desconto=c.desconto;ultimo.descontoValor=t.descontoValor;
    ultimo.taxaServico=t.servicoValor;ultimo.pagamentos=c.pagamentos;
  }
  lancarPagamentosNoCaixa(c.pagamentos,'Mesa / Comanda',{comandaId:c.id,
    motivo:'Fechamento Mesa '+(c.mesas||[c.mesa]).join('+')});
  const g=garcomPorId(c.garcomId);
  comandaAberta=null;divisaoSel={};salvar();render();avisoSemCaixa('mesa');
  toast('Mesa '+(c.mesas||[c.mesa]).join('+')+' fechada: '+fmt(t.total)
    +(t.servicoValor?' (serviço/comissão de '+(g?.nome||'garçom')+': '+fmt(t.servicoValor)+')':''));}
function cancelarComanda(id){
  const c=comandaPorId(id);
  if(!confirm('Cancelar a comanda da Mesa '+(c.mesas||[c.mesa]).join('+')+'? Pedidos já enviados à cozinha serão cancelados e os insumos estornados.'))return;
  DB.pedidos.filter(p=>p.comandaId===c.id&&!['entregue','cancelado'].includes(p.status))
    .forEach(p=>{estornarInsumos(p);p.status='cancelado';});
  estornarPagamentosNoCaixa(c.pagamentos,'Cancelamento mesa',{comandaId:c.id,
    motivo:'Estorno cancelamento Mesa '+(c.mesas||[c.mesa]).join('+')});
  c.status='cancelada';c.fechadaEm=agora();comandaAberta=null;divisaoSel={};
  salvar();render();toast('Comanda cancelada e mesa liberada');}
function imprimirContaMesa(id){
  const c=comandaPorId(id);const t=totaisComanda(c);const g=garcomPorId(c.garcomId);
  const divP=dividirPorPessoa(t.total,c.pessoas);
  document.getElementById('comanda-print').innerHTML=`
   <h2>SEU BURGUER</h2><div style="text-align:center">Você merece o extraordinário<br>Rua Tuiuti, 2083 — Santa Maria/RS<br>(55) 99170-1028</div><hr>
   <div><strong>CONTA — MESA ${(c.mesas||[c.mesa]).join(' + ')}</strong><br>${new Date().toLocaleString('pt-BR')}
   <br>Garçom: ${esc(g?.nome||'—')} · ${c.pessoas} pessoa(s)${c.cliente?'<br>Cliente: '+esc(c.cliente):''}</div><hr>
   ${c.itens.filter(i=>!i.cancelado).map(i=>`<div>${i.q}x ${esc(prod(i.pid)?.nome||i.pid)} .... ${fmt(i.precoUnit*i.q)}${i.obs?'<br>&nbsp;&nbsp;Obs.: '+esc(i.obs):''}</div>`).join('')}<hr>
   <div>Subtotal: ${fmt(t.subtotal)}${t.descontoValor?'<br>Desconto: -'+fmt(t.descontoValor):''}
   ${c.cobrarServico?'<br>Taxa de serviço ('+c.servicoPct+'%): '+fmt(t.servicoValor):''}
   <br><strong>TOTAL: ${fmt(t.total)}</strong>
   <br>Por pessoa (${divP.pessoas}): ${fmt(divP.parte)}
   ${(c.pagamentos||[]).map(x=>'<br>'+esc(x.forma)+': '+fmt(x.valor)).join('')}
   ${validarPagamentos(t.total,c.pagamentos||[]).restante>0?'<br><strong>FALTA: '+fmt(validarPagamentos(t.total,c.pagamentos||[]).restante)+'</strong>':''}</div><hr>
   <div style="text-align:center">Obrigado pela preferência!</div>`;
  document.body.className='print-comanda';window.print();document.body.className='';}

// ---------- tela do garçom (mobile-first) ----------
function telaGarcom(){
  const gLog=garcomLogado();
  const ativos=(DB.garcons||[]).filter(g=>g.ativo);
  const meuId=gLog?gLog.id:(ehGarcom()?'':(window._garcomSel||ativos[0]?.id||''));
  const g=garcomPorId(meuId);
  const minhas=g?comandasAbertas().filter(c=>c.garcomId===g.id):[];
  const prontos=g?DB.pedidos.filter(p=>p.garcomId===g.id&&p.status==='pronto'):[];
  const livres=Array.from({length:DB.mesas.total||12},(_,i)=>i+1)
    .filter(n=>statusDaMesa(n,DB.comandas,DB.mesasReservas)==='livre');
  app().innerHTML=head('Garçom','Suas mesas, itens prontos para entregar e abertura rápida de comanda')
  +(!g?`<div class="card"><h3>Quem é você?</h3>
      <p class="small muted">Perfil Garçom: escolha seu cadastro para ver só as suas mesas. (Demo — PIN real entra com login no backend.)</p>
      <div class="form-grid"><label>Garçom<select id="garcom-quem">${ativos.map(x=>
        `<option value="${x.id}">${esc(x.nome)} · ${esc(x.codigo)}</option>`).join('')}</select></label>
      <label>PIN (demo)<input id="garcom-pin" type="password" inputmode="numeric" placeholder="Ex.: 1111"></label></div>
      <button class="btn btn-gold" style="margin-top:12px" onclick="vincularGarcom()">Entrar como garçom</button></div>`
    :`<div class="card garcom-head"><span class="avatar avatar-lg">${iniciaisGarcom(g.nome)}</span>
        <div><strong>${esc(g.nome)}</strong><div class="small muted">Código ${esc(g.codigo)} · comissão/taxa ${g.comissaoPct}% · ${minhas.length} mesa(s) aberta(s)</div></div>
        ${!ehGarcom()?`<label style="margin:0 0 0 auto">Ver como<select onchange="window._garcomSel=this.value;render()">
          ${ativos.map(x=>`<option value="${x.id}" ${x.id===g.id?'selected':''}>${esc(x.nome)}</option>`).join('')}</select></label>`:''}
      </div>
      ${prontos.length?`<div class="card aviso-pronto" style="margin-top:14px"><h3>🔔 Pronto para entregar</h3>
        ${prontos.map(p=>`<div class="linha"><span><strong>Mesa ${p.mesa}</strong> · pedido #${p.id} — ${p.itens.map(i=>i.q+'x '+esc(prod(i.pid).nome)).join(', ')}</span>
          <button class="btn btn-gold" onclick="entregarNaMesa(${p.id})">Entregar</button></div>`).join('')}</div>`
        :'<div class="card" style="margin-top:14px"><p class="muted" style="margin:0">Nenhum item pronto aguardando entrega.</p></div>'}
      <h2>Minhas mesas</h2>
      ${minhas.length?`<div class="garcom-mesas">${minhas.map(c=>{const t=totaisComanda(c);
        const pend=c.itens.filter(i=>!i.cancelado&&!i.pedidoId).length;
        return `<div class="card garcom-mesa">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <strong style="font-size:18px">Mesa ${(c.mesas||[c.mesa]).join(' + ')}</strong>
            <span class="badge ${c.status==='aguardando-conta'?'st-pronto':'st-preparando'}">${ROTULO_MESA[c.status==='aguardando-conta'?'aguardando-conta':'ocupada']}</span></div>
          <p class="small muted">${c.pessoas} pessoa(s) · ${tempoOcupacao(c)} · parcial <strong>${fmt(t.total)}</strong>
            ${pend?' · '+pend+' item(ns) p/ enviar':''}</p>
          <p style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-gold" style="flex:1" onclick="comandaAberta='${c.id}';ir('salao')">Abrir comanda</button>
            <button class="btn" onclick="pedirConta('${c.id}')">${c.status==='aguardando-conta'?'Desfazer conta':'Pedir conta'}</button>
            <button class="btn" onclick="imprimirContaMesa('${c.id}')">Conta 80mm</button></p>
        </div>`;}).join('')}</div>`
        :'<div class="card empty">Nenhuma mesa sua aberta. Abra uma mesa livre abaixo.</div>'}
      <h2>Mesas livres</h2>
      <div class="mesas-grid">${livres.length?livres.map(n=>
        `<button class="mesa mesa-livre" onclick="abrirMesaForm={mesa:${n}};ir('salao')"><strong>Mesa ${n}</strong><small>Livre · abrir comanda</small></button>`).join('')
        :'<p class="muted">Nenhuma mesa livre agora.</p>'}</div>
      <div id="comanda-area">${comandaAberta&&comandaPorId(comandaAberta)&&podeVerComanda(comandaPorId(comandaAberta))
        ?detalheComanda(comandaPorId(comandaAberta)):''}</div>`);
}
function vincularGarcom(){
  const id=document.getElementById('garcom-quem').value;
  const pin=document.getElementById('garcom-pin').value.trim();
  const g=garcomPorId(id);
  if(g&&g.pin&&pin&&pin!==g.pin){toast('PIN incorreto (demo: confira o cadastro do garçom)');return;}
  const u=usuarioAtual();u.garcomId=id;u.nome=g?g.nome:u.nome;
  sessionStorage.setItem('sb-user',JSON.stringify(u));
  document.getElementById('user-nome').textContent=u.nome;
  render();toast('Olá, '+(g?g.nome:'garçom')+'! Suas mesas estão aqui.');}

// ---------- cadastro e relatório de garçons ----------
function telaGarcons(){
  const rel=relatorioGarcons(DB.comandas,DB.garcons,periodoGarcons,Date.now());
  const periodos=[['hoje','Hoje'],['ontem','Ontem'],['7dias','7 dias'],['30dias','30 dias'],['todos','Todos']];
  app().innerHTML=head('Garçons','Cadastro, comissão (taxa de serviço) e desempenho por garçom',
    `<button class="btn btn-gold" onclick="mostrarFormGarcom=!mostrarFormGarcom;render()">${mostrarFormGarcom?'Fechar cadastro':'+ Novo garçom'}</button>
     <button class="btn" onclick="exportarGarconsCSV()">Exportar relatório CSV</button>`)
  +(mostrarFormGarcom?`<div class="card" style="margin-bottom:14px"><h3>Novo garçom</h3>
    <div class="form-grid">
      <label>Nome<input id="gar-nome" placeholder="Nome do garçom"></label>
      <label>Código<input id="gar-codigo" placeholder="Ex.: G4"></label>
      <label>PIN (demo)<input id="gar-pin" inputmode="numeric" placeholder="Ex.: 4444"></label>
      <label>Comissão / taxa de serviço (%)<input id="gar-comissao" type="number" min="0" max="30" step="0.5" value="${DB.config.taxaServicoPadrao??10}"></label>
    </div>
    <button class="btn btn-gold" style="margin-top:12px" onclick="cadastrarGarcom()">Salvar garçom</button></div>`:'')
  +`<div class="toolbar"><div class="segmentos">${periodos.map(([id,label])=>
      `<button class="${periodoGarcons===id?'ativo':''}" onclick="periodoGarcons='${id}';render()">${label}</button>`).join('')}</div>
    <span class="small muted">Relatório das comandas fechadas no período · comissão = taxa de serviço arrecadada nas mesas do garçom</span></div>
  <div class="table-wrap"><table><thead><tr><th>Garçom</th><th>Código</th><th>Comissão %</th><th>Mesas atendidas</th>
    <th>Vendas</th><th>Ticket médio</th><th>Taxa/comissão</th><th>Abertas agora</th><th>Status</th><th></th></tr></thead><tbody>
  ${rel.map(r=>`<tr>
    <td><span class="avatar avatar-sm">${iniciaisGarcom(r.garcom.nome)}</span> <strong>${esc(r.garcom.nome)}</strong></td>
    <td>${esc(r.garcom.codigo)}</td>
    <td><input type="number" min="0" max="30" step="0.5" value="${r.garcom.comissaoPct}" style="width:72px;padding:6px"
      onchange="editarGarcom('${r.garcom.id}','comissaoPct',this.value)" aria-label="Comissão de ${esc(r.garcom.nome)}"></td>
    <td>${r.mesas}</td><td>${fmt(r.vendas)}</td><td>${fmt(r.ticket)}</td>
    <td><strong>${fmt(r.comissao)}</strong></td><td>${r.abertas}</td>
    <td>${r.garcom.ativo?'<span class="ok">ativo</span>':'<span class="muted">inativo</span>'}</td>
    <td style="white-space:nowrap"><button class="btn btn-sm" onclick="editarGarcom('${r.garcom.id}','ativo',${!r.garcom.ativo})">${r.garcom.ativo?'Desativar':'Ativar'}</button>
    <button class="btn btn-sm" onclick="excluirGarcom('${r.garcom.id}')">Excluir</button></td></tr>`).join('')}
  </tbody></table></div>
  <div class="card" style="margin-top:16px"><h3>Como funciona</h3>
    <p class="small muted" style="margin:0">Ao abrir a mesa, o garçom responsável é escolhido e a taxa de serviço (padrão ${DB.config.taxaServicoPadrao??10}%, editável por garçom e por mesa) pode ser cobrada ou não.
    No fechamento, a taxa vira a comissão do garçom no relatório. Perfil <strong>Garçom</strong> no login vê só as próprias mesas; Caixa e Administrador veem tudo.
    PIN aqui é só demonstração — login real com senha entra com o backend.</p></div>`;
}
function cadastrarGarcom(){
  const nome=document.getElementById('gar-nome').value.trim();
  if(!nome){toast('Informe o nome do garçom');return;}
  const codigo=document.getElementById('gar-codigo').value.trim().toUpperCase()
    ||('G'+((DB.garcons||[]).length+1));
  if((DB.garcons||[]).some(g=>g.codigo.toLowerCase()===codigo.toLowerCase())){
    toast('Já existe garçom com o código '+codigo);return;}
  DB.garcons.unshift({id:'gar-'+(++seq),nome,codigo,
    pin:document.getElementById('gar-pin').value.trim(),ativo:true,
    comissaoPct:Math.max(0,+document.getElementById('gar-comissao').value||0)});
  mostrarFormGarcom=false;salvar();toast('Garçom cadastrado: '+nome+' ('+codigo+')');render();}
function editarGarcom(id,campo,valor){const g=garcomPorId(id);if(!g)return;
  g[campo]=campo==='comissaoPct'?Math.max(0,+valor||0):valor;salvar();render();}
function excluirGarcom(id){const g=garcomPorId(id);
  if(comandasAbertas().some(c=>c.garcomId===id)){toast('Garçom tem mesa aberta — feche ou transfira antes de excluir');return;}
  if(!confirm('Excluir o garçom '+(g?.nome||'')+'? O histórico de comandas fechadas é mantido.'))return;
  DB.garcons=DB.garcons.filter(x=>x.id!==id);salvar();render();}
function exportarGarconsCSV(){
  const n=v=>v.toFixed(2).replace('.',',');
  const rel=relatorioGarcons(DB.comandas,DB.garcons,periodoGarcons,Date.now());
  baixarCSV('garcons-seu-burguer.csv',[['Garçom','Código','Comissão %','Período','Mesas atendidas','Pessoas','Vendas','Ticket médio','Taxa de serviço/comissão','Mesas abertas agora'],
    ...rel.map(r=>[r.garcom.nome,r.garcom.codigo,n(r.garcom.comissaoPct||0),periodoGarcons,r.mesas,r.pessoas,
      n(r.vendas),n(r.ticket),n(r.comissao),r.abertas])]);}


// ---------- QR Code (qrcode-generator 1.4.4, MIT, Kazuhiko Arase) ----------
// Biblioteca embutida logo abaixo deste comentário no arquivo final.
/**
 * Minified by jsDelivr using Terser v5.37.0.
 * Original file: /npm/qrcode-generator@1.4.4/qrcode.js
 *
 * Do NOT use SRI with dynamically generated files! More information: https://www.jsdelivr.com/using-sri-with-dynamic-files
 */
var qrcode=function(){var t=function(t,r){var e=t,n=g[r],o=null,i=0,a=null,u=[],f={},c=function(t,r){o=function(t){for(var r=new Array(t),e=0;e<t;e+=1){r[e]=new Array(t);for(var n=0;n<t;n+=1)r[e][n]=null}return r}(i=4*e+17),l(0,0),l(i-7,0),l(0,i-7),s(),h(),d(t,r),e>=7&&v(t),null==a&&(a=p(e,n,u)),w(a,r)},l=function(t,r){for(var e=-1;e<=7;e+=1)if(!(t+e<=-1||i<=t+e))for(var n=-1;n<=7;n+=1)r+n<=-1||i<=r+n||(o[t+e][r+n]=0<=e&&e<=6&&(0==n||6==n)||0<=n&&n<=6&&(0==e||6==e)||2<=e&&e<=4&&2<=n&&n<=4)},h=function(){for(var t=8;t<i-8;t+=1)null==o[t][6]&&(o[t][6]=t%2==0);for(var r=8;r<i-8;r+=1)null==o[6][r]&&(o[6][r]=r%2==0)},s=function(){for(var t=B.getPatternPosition(e),r=0;r<t.length;r+=1)for(var n=0;n<t.length;n+=1){var i=t[r],a=t[n];if(null==o[i][a])for(var u=-2;u<=2;u+=1)for(var f=-2;f<=2;f+=1)o[i+u][a+f]=-2==u||2==u||-2==f||2==f||0==u&&0==f}},v=function(t){for(var r=B.getBCHTypeNumber(e),n=0;n<18;n+=1){var a=!t&&1==(r>>n&1);o[Math.floor(n/3)][n%3+i-8-3]=a}for(n=0;n<18;n+=1){a=!t&&1==(r>>n&1);o[n%3+i-8-3][Math.floor(n/3)]=a}},d=function(t,r){for(var e=n<<3|r,a=B.getBCHTypeInfo(e),u=0;u<15;u+=1){var f=!t&&1==(a>>u&1);u<6?o[u][8]=f:u<8?o[u+1][8]=f:o[i-15+u][8]=f}for(u=0;u<15;u+=1){f=!t&&1==(a>>u&1);u<8?o[8][i-u-1]=f:u<9?o[8][15-u-1+1]=f:o[8][15-u-1]=f}o[i-8][8]=!t},w=function(t,r){for(var e=-1,n=i-1,a=7,u=0,f=B.getMaskFunction(r),c=i-1;c>0;c-=2)for(6==c&&(c-=1);;){for(var g=0;g<2;g+=1)if(null==o[n][c-g]){var l=!1;u<t.length&&(l=1==(t[u]>>>a&1)),f(n,c-g)&&(l=!l),o[n][c-g]=l,-1==(a-=1)&&(u+=1,a=7)}if((n+=e)<0||i<=n){n-=e,e=-e;break}}},p=function(t,r,e){for(var n=A.getRSBlocks(t,r),o=b(),i=0;i<e.length;i+=1){var a=e[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var u=0;for(i=0;i<n.length;i+=1)u+=n[i].dataCount;if(o.getLengthInBits()>8*u)throw"code length overflow. ("+o.getLengthInBits()+">"+8*u+")";for(o.getLengthInBits()+4<=8*u&&o.put(0,4);o.getLengthInBits()%8!=0;)o.putBit(!1);for(;!(o.getLengthInBits()>=8*u||(o.put(236,8),o.getLengthInBits()>=8*u));)o.put(17,8);return function(t,r){for(var e=0,n=0,o=0,i=new Array(r.length),a=new Array(r.length),u=0;u<r.length;u+=1){var f=r[u].dataCount,c=r[u].totalCount-f;n=Math.max(n,f),o=Math.max(o,c),i[u]=new Array(f);for(var g=0;g<i[u].length;g+=1)i[u][g]=255&t.getBuffer()[g+e];e+=f;var l=B.getErrorCorrectPolynomial(c),h=k(i[u],l.getLength()-1).mod(l);for(a[u]=new Array(l.getLength()-1),g=0;g<a[u].length;g+=1){var s=g+h.getLength()-a[u].length;a[u][g]=s>=0?h.getAt(s):0}}var v=0;for(g=0;g<r.length;g+=1)v+=r[g].totalCount;var d=new Array(v),w=0;for(g=0;g<n;g+=1)for(u=0;u<r.length;u+=1)g<i[u].length&&(d[w]=i[u][g],w+=1);for(g=0;g<o;g+=1)for(u=0;u<r.length;u+=1)g<a[u].length&&(d[w]=a[u][g],w+=1);return d}(o,n)};f.addData=function(t,r){var e=null;switch(r=r||"Byte"){case"Numeric":e=M(t);break;case"Alphanumeric":e=x(t);break;case"Byte":e=m(t);break;case"Kanji":e=L(t);break;default:throw"mode:"+r}u.push(e),a=null},f.isDark=function(t,r){if(t<0||i<=t||r<0||i<=r)throw t+","+r;return o[t][r]},f.getModuleCount=function(){return i},f.make=function(){if(e<1){for(var t=1;t<40;t++){for(var r=A.getRSBlocks(t,n),o=b(),i=0;i<u.length;i++){var a=u[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var g=0;for(i=0;i<r.length;i++)g+=r[i].dataCount;if(o.getLengthInBits()<=8*g)break}e=t}c(!1,function(){for(var t=0,r=0,e=0;e<8;e+=1){c(!0,e);var n=B.getLostPoint(f);(0==e||t>n)&&(t=n,r=e)}return r}())},f.createTableTag=function(t,r){t=t||2;var e="";e+='<table style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: "+(r=void 0===r?4*t:r)+"px;",e+='">',e+="<tbody>";for(var n=0;n<f.getModuleCount();n+=1){e+="<tr>";for(var o=0;o<f.getModuleCount();o+=1)e+='<td style="',e+=" border-width: 0px; border-style: none;",e+=" border-collapse: collapse;",e+=" padding: 0px; margin: 0px;",e+=" width: "+t+"px;",e+=" height: "+t+"px;",e+=" background-color: ",e+=f.isDark(n,o)?"#000000":"#ffffff",e+=";",e+='"/>';e+="</tr>"}return e+="</tbody>",e+="</table>"},f.createSvgTag=function(t,r,e,n){var o={};"object"==typeof arguments[0]&&(t=(o=arguments[0]).cellSize,r=o.margin,e=o.alt,n=o.title),t=t||2,r=void 0===r?4*t:r,(e="string"==typeof e?{text:e}:e||{}).text=e.text||null,e.id=e.text?e.id||"qrcode-description":null,(n="string"==typeof n?{text:n}:n||{}).text=n.text||null,n.id=n.text?n.id||"qrcode-title":null;var i,a,u,c,g=f.getModuleCount()*t+2*r,l="";for(c="l"+t+",0 0,"+t+" -"+t+",0 0,-"+t+"z ",l+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',l+=o.scalable?"":' width="'+g+'px" height="'+g+'px"',l+=' viewBox="0 0 '+g+" "+g+'" ',l+=' preserveAspectRatio="xMinYMin meet"',l+=n.text||e.text?' role="img" aria-labelledby="'+y([n.id,e.id].join(" ").trim())+'"':"",l+=">",l+=n.text?'<title id="'+y(n.id)+'">'+y(n.text)+"</title>":"",l+=e.text?'<description id="'+y(e.id)+'">'+y(e.text)+"</description>":"",l+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',l+='<path d="',a=0;a<f.getModuleCount();a+=1)for(u=a*t+r,i=0;i<f.getModuleCount();i+=1)f.isDark(a,i)&&(l+="M"+(i*t+r)+","+u+c);return l+='" stroke="transparent" fill="black"/>',l+="</svg>"},f.createDataURL=function(t,r){t=t||2,r=void 0===r?4*t:r;var e=f.getModuleCount()*t+2*r,n=r,o=e-r;return I(e,e,(function(r,e){if(n<=r&&r<o&&n<=e&&e<o){var i=Math.floor((r-n)/t),a=Math.floor((e-n)/t);return f.isDark(a,i)?0:1}return 1}))},f.createImgTag=function(t,r,e){t=t||2,r=void 0===r?4*t:r;var n=f.getModuleCount()*t+2*r,o="";return o+="<img",o+=' src="',o+=f.createDataURL(t,r),o+='"',o+=' width="',o+=n,o+='"',o+=' height="',o+=n,o+='"',e&&(o+=' alt="',o+=y(e),o+='"'),o+="/>"};var y=function(t){for(var r="",e=0;e<t.length;e+=1){var n=t.charAt(e);switch(n){case"<":r+="&lt;";break;case">":r+="&gt;";break;case"&":r+="&amp;";break;case'"':r+="&quot;";break;default:r+=n}}return r};return f.createASCII=function(t,r){if((t=t||1)<2)return function(t){t=void 0===t?2:t;var r,e,n,o,i,a=1*f.getModuleCount()+2*t,u=t,c=a-t,g={"██":"█","█ ":"▀"," █":"▄","  ":" "},l={"██":"▀","█ ":"▀"," █":" ","  ":" "},h="";for(r=0;r<a;r+=2){for(n=Math.floor((r-u)/1),o=Math.floor((r+1-u)/1),e=0;e<a;e+=1)i="█",u<=e&&e<c&&u<=r&&r<c&&f.isDark(n,Math.floor((e-u)/1))&&(i=" "),u<=e&&e<c&&u<=r+1&&r+1<c&&f.isDark(o,Math.floor((e-u)/1))?i+=" ":i+="█",h+=t<1&&r+1>=c?l[i]:g[i];h+="\n"}return a%2&&t>0?h.substring(0,h.length-a-1)+Array(a+1).join("▀"):h.substring(0,h.length-1)}(r);t-=1,r=void 0===r?2*t:r;var e,n,o,i,a=f.getModuleCount()*t+2*r,u=r,c=a-r,g=Array(t+1).join("██"),l=Array(t+1).join("  "),h="",s="";for(e=0;e<a;e+=1){for(o=Math.floor((e-u)/t),s="",n=0;n<a;n+=1)i=1,u<=n&&n<c&&u<=e&&e<c&&f.isDark(o,Math.floor((n-u)/t))&&(i=0),s+=i?g:l;for(o=0;o<t;o+=1)h+=s+"\n"}return h.substring(0,h.length-1)},f.renderTo2dContext=function(t,r){r=r||2;for(var e=f.getModuleCount(),n=0;n<e;n++)for(var o=0;o<e;o++)t.fillStyle=f.isDark(n,o)?"black":"white",t.fillRect(n*r,o*r,r,r)},f};t.stringToBytes=(t.stringToBytesFuncs={default:function(t){for(var r=[],e=0;e<t.length;e+=1){var n=t.charCodeAt(e);r.push(255&n)}return r}}).default,t.createStringToBytes=function(t,r){var e=function(){for(var e=S(t),n=function(){var t=e.read();if(-1==t)throw"eof";return t},o=0,i={};;){var a=e.read();if(-1==a)break;var u=n(),f=n()<<8|n();i[String.fromCharCode(a<<8|u)]=f,o+=1}if(o!=r)throw o+" != "+r;return i}(),n="?".charCodeAt(0);return function(t){for(var r=[],o=0;o<t.length;o+=1){var i=t.charCodeAt(o);if(i<128)r.push(i);else{var a=e[t.charAt(o)];"number"==typeof a?(255&a)==a?r.push(a):(r.push(a>>>8),r.push(255&a)):r.push(n)}}return r}};var r,e,n,o,i,a=1,u=2,f=4,c=8,g={L:1,M:0,Q:3,H:2},l=0,h=1,s=2,v=3,d=4,w=5,p=6,y=7,B=(r=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,n=7973,i=function(t){for(var r=0;0!=t;)r+=1,t>>>=1;return r},(o={}).getBCHTypeInfo=function(t){for(var r=t<<10;i(r)-i(e)>=0;)r^=e<<i(r)-i(e);return 21522^(t<<10|r)},o.getBCHTypeNumber=function(t){for(var r=t<<12;i(r)-i(n)>=0;)r^=n<<i(r)-i(n);return t<<12|r},o.getPatternPosition=function(t){return r[t-1]},o.getMaskFunction=function(t){switch(t){case l:return function(t,r){return(t+r)%2==0};case h:return function(t,r){return t%2==0};case s:return function(t,r){return r%3==0};case v:return function(t,r){return(t+r)%3==0};case d:return function(t,r){return(Math.floor(t/2)+Math.floor(r/3))%2==0};case w:return function(t,r){return t*r%2+t*r%3==0};case p:return function(t,r){return(t*r%2+t*r%3)%2==0};case y:return function(t,r){return(t*r%3+(t+r)%2)%2==0};default:throw"bad maskPattern:"+t}},o.getErrorCorrectPolynomial=function(t){for(var r=k([1],0),e=0;e<t;e+=1)r=r.multiply(k([1,C.gexp(e)],0));return r},o.getLengthInBits=function(t,r){if(1<=r&&r<10)switch(t){case a:return 10;case u:return 9;case f:case c:return 8;default:throw"mode:"+t}else if(r<27)switch(t){case a:return 12;case u:return 11;case f:return 16;case c:return 10;default:throw"mode:"+t}else{if(!(r<41))throw"type:"+r;switch(t){case a:return 14;case u:return 13;case f:return 16;case c:return 12;default:throw"mode:"+t}}},o.getLostPoint=function(t){for(var r=t.getModuleCount(),e=0,n=0;n<r;n+=1)for(var o=0;o<r;o+=1){for(var i=0,a=t.isDark(n,o),u=-1;u<=1;u+=1)if(!(n+u<0||r<=n+u))for(var f=-1;f<=1;f+=1)o+f<0||r<=o+f||0==u&&0==f||a==t.isDark(n+u,o+f)&&(i+=1);i>5&&(e+=3+i-5)}for(n=0;n<r-1;n+=1)for(o=0;o<r-1;o+=1){var c=0;t.isDark(n,o)&&(c+=1),t.isDark(n+1,o)&&(c+=1),t.isDark(n,o+1)&&(c+=1),t.isDark(n+1,o+1)&&(c+=1),0!=c&&4!=c||(e+=3)}for(n=0;n<r;n+=1)for(o=0;o<r-6;o+=1)t.isDark(n,o)&&!t.isDark(n,o+1)&&t.isDark(n,o+2)&&t.isDark(n,o+3)&&t.isDark(n,o+4)&&!t.isDark(n,o+5)&&t.isDark(n,o+6)&&(e+=40);for(o=0;o<r;o+=1)for(n=0;n<r-6;n+=1)t.isDark(n,o)&&!t.isDark(n+1,o)&&t.isDark(n+2,o)&&t.isDark(n+3,o)&&t.isDark(n+4,o)&&!t.isDark(n+5,o)&&t.isDark(n+6,o)&&(e+=40);var g=0;for(o=0;o<r;o+=1)for(n=0;n<r;n+=1)t.isDark(n,o)&&(g+=1);return e+=Math.abs(100*g/r/r-50)/5*10},o),C=function(){for(var t=new Array(256),r=new Array(256),e=0;e<8;e+=1)t[e]=1<<e;for(e=8;e<256;e+=1)t[e]=t[e-4]^t[e-5]^t[e-6]^t[e-8];for(e=0;e<255;e+=1)r[t[e]]=e;var n={glog:function(t){if(t<1)throw"glog("+t+")";return r[t]},gexp:function(r){for(;r<0;)r+=255;for(;r>=256;)r-=255;return t[r]}};return n}();function k(t,r){if(void 0===t.length)throw t.length+"/"+r;var e=function(){for(var e=0;e<t.length&&0==t[e];)e+=1;for(var n=new Array(t.length-e+r),o=0;o<t.length-e;o+=1)n[o]=t[o+e];return n}(),n={getAt:function(t){return e[t]},getLength:function(){return e.length},multiply:function(t){for(var r=new Array(n.getLength()+t.getLength()-1),e=0;e<n.getLength();e+=1)for(var o=0;o<t.getLength();o+=1)r[e+o]^=C.gexp(C.glog(n.getAt(e))+C.glog(t.getAt(o)));return k(r,0)},mod:function(t){if(n.getLength()-t.getLength()<0)return n;for(var r=C.glog(n.getAt(0))-C.glog(t.getAt(0)),e=new Array(n.getLength()),o=0;o<n.getLength();o+=1)e[o]=n.getAt(o);for(o=0;o<t.getLength();o+=1)e[o]^=C.gexp(C.glog(t.getAt(o))+r);return k(e,0).mod(t)}};return n}var A=function(){var t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],r=function(t,r){var e={};return e.totalCount=t,e.dataCount=r,e},e={};return e.getRSBlocks=function(e,n){var o=function(r,e){switch(e){case g.L:return t[4*(r-1)+0];case g.M:return t[4*(r-1)+1];case g.Q:return t[4*(r-1)+2];case g.H:return t[4*(r-1)+3];default:return}}(e,n);if(void 0===o)throw"bad rs block @ typeNumber:"+e+"/errorCorrectionLevel:"+n;for(var i=o.length/3,a=[],u=0;u<i;u+=1)for(var f=o[3*u+0],c=o[3*u+1],l=o[3*u+2],h=0;h<f;h+=1)a.push(r(c,l));return a},e}(),b=function(){var t=[],r=0,e={getBuffer:function(){return t},getAt:function(r){var e=Math.floor(r/8);return 1==(t[e]>>>7-r%8&1)},put:function(t,r){for(var n=0;n<r;n+=1)e.putBit(1==(t>>>r-n-1&1))},getLengthInBits:function(){return r},putBit:function(e){var n=Math.floor(r/8);t.length<=n&&t.push(0),e&&(t[n]|=128>>>r%8),r+=1}};return e},M=function(t){var r=a,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+2<r.length;)t.put(o(r.substring(n,n+3)),10),n+=3;n<r.length&&(r.length-n==1?t.put(o(r.substring(n,n+1)),4):r.length-n==2&&t.put(o(r.substring(n,n+2)),7))}},o=function(t){for(var r=0,e=0;e<t.length;e+=1)r=10*r+i(t.charAt(e));return r},i=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);throw"illegal char :"+t};return n},x=function(t){var r=u,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+1<r.length;)t.put(45*o(r.charAt(n))+o(r.charAt(n+1)),11),n+=2;n<r.length&&t.put(o(r.charAt(n)),6)}},o=function(t){if("0"<=t&&t<="9")return t.charCodeAt(0)-"0".charCodeAt(0);if("A"<=t&&t<="Z")return t.charCodeAt(0)-"A".charCodeAt(0)+10;switch(t){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+t}};return n},m=function(r){var e=f,n=t.stringToBytes(r),o={getMode:function(){return e},getLength:function(t){return n.length},write:function(t){for(var r=0;r<n.length;r+=1)t.put(n[r],8)}};return o},L=function(r){var e=c,n=t.stringToBytesFuncs.SJIS;if(!n)throw"sjis not supported.";!function(){var t=n("友");if(2!=t.length||38726!=(t[0]<<8|t[1]))throw"sjis not supported."}();var o=n(r),i={getMode:function(){return e},getLength:function(t){return~~(o.length/2)},write:function(t){for(var r=o,e=0;e+1<r.length;){var n=(255&r[e])<<8|255&r[e+1];if(33088<=n&&n<=40956)n-=33088;else{if(!(57408<=n&&n<=60351))throw"illegal char at "+(e+1)+"/"+n;n-=49472}n=192*(n>>>8&255)+(255&n),t.put(n,13),e+=2}if(e<r.length)throw"illegal char at "+(e+1)}};return i},D=function(){var t=[],r={writeByte:function(r){t.push(255&r)},writeShort:function(t){r.writeByte(t),r.writeByte(t>>>8)},writeBytes:function(t,e,n){e=e||0,n=n||t.length;for(var o=0;o<n;o+=1)r.writeByte(t[o+e])},writeString:function(t){for(var e=0;e<t.length;e+=1)r.writeByte(t.charCodeAt(e))},toByteArray:function(){return t},toString:function(){var r="";r+="[";for(var e=0;e<t.length;e+=1)e>0&&(r+=","),r+=t[e];return r+="]"}};return r},S=function(t){var r=t,e=0,n=0,o=0,i={read:function(){for(;o<8;){if(e>=r.length){if(0==o)return-1;throw"unexpected end of file./"+o}var t=r.charAt(e);if(e+=1,"="==t)return o=0,-1;t.match(/^\s$/)||(n=n<<6|a(t.charCodeAt(0)),o+=6)}var i=n>>>o-8&255;return o-=8,i}},a=function(t){if(65<=t&&t<=90)return t-65;if(97<=t&&t<=122)return t-97+26;if(48<=t&&t<=57)return t-48+52;if(43==t)return 62;if(47==t)return 63;throw"c:"+t};return i},I=function(t,r,e){for(var n=function(t,r){var e=t,n=r,o=new Array(t*r),i={setPixel:function(t,r,n){o[r*e+t]=n},write:function(t){t.writeString("GIF87a"),t.writeShort(e),t.writeShort(n),t.writeByte(128),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(255),t.writeByte(255),t.writeByte(255),t.writeString(","),t.writeShort(0),t.writeShort(0),t.writeShort(e),t.writeShort(n),t.writeByte(0);var r=a(2);t.writeByte(2);for(var o=0;r.length-o>255;)t.writeByte(255),t.writeBytes(r,o,255),o+=255;t.writeByte(r.length-o),t.writeBytes(r,o,r.length-o),t.writeByte(0),t.writeString(";")}},a=function(t){for(var r=1<<t,e=1+(1<<t),n=t+1,i=u(),a=0;a<r;a+=1)i.add(String.fromCharCode(a));i.add(String.fromCharCode(r)),i.add(String.fromCharCode(e));var f,c,g,l=D(),h=(f=l,c=0,g=0,{write:function(t,r){if(t>>>r!=0)throw"length over";for(;c+r>=8;)f.writeByte(255&(t<<c|g)),r-=8-c,t>>>=8-c,g=0,c=0;g|=t<<c,c+=r},flush:function(){c>0&&f.writeByte(g)}});h.write(r,n);var s=0,v=String.fromCharCode(o[s]);for(s+=1;s<o.length;){var d=String.fromCharCode(o[s]);s+=1,i.contains(v+d)?v+=d:(h.write(i.indexOf(v),n),i.size()<4095&&(i.size()==1<<n&&(n+=1),i.add(v+d)),v=d)}return h.write(i.indexOf(v),n),h.write(e,n),h.flush(),l.toByteArray()},u=function(){var t={},r=0,e={add:function(n){if(e.contains(n))throw"dup key:"+n;t[n]=r,r+=1},size:function(){return r},indexOf:function(r){return t[r]},contains:function(r){return void 0!==t[r]}};return e};return i}(t,r),o=0;o<r;o+=1)for(var i=0;i<t;i+=1)n.setPixel(i,o,e(i,o));var a=D();n.write(a);for(var u=function(){var t=0,r=0,e=0,n="",o={},i=function(t){n+=String.fromCharCode(a(63&t))},a=function(t){if(t<0);else{if(t<26)return 65+t;if(t<52)return t-26+97;if(t<62)return t-52+48;if(62==t)return 43;if(63==t)return 47}throw"n:"+t};return o.writeByte=function(n){for(t=t<<8|255&n,r+=8,e+=1;r>=6;)i(t>>>r-6),r-=6},o.flush=function(){if(r>0&&(i(t<<6-r),t=0,r=0),e%3!=0)for(var o=3-e%3,a=0;a<o;a+=1)n+="="},o.toString=function(){return n},o}(),f=a.toByteArray(),c=0;c<f.length;c+=1)u.writeByte(f[c]);return u.flush(),"data:image/gif;base64,"+u};return t}();qrcode.stringToBytesFuncs["UTF-8"]=function(t){return function(t){for(var r=[],e=0;e<t.length;e++){var n=t.charCodeAt(e);n<128?r.push(n):n<2048?r.push(192|n>>6,128|63&n):n<55296||n>=57344?r.push(224|n>>12,128|n>>6&63,128|63&n):(e++,n=65536+((1023&n)<<10|1023&t.charCodeAt(e)),r.push(240|n>>18,128|n>>12&63,128|n>>6&63,128|63&n))}return r}(t)},function(t){"function"==typeof define&&define.amd?define([],t):"object"==typeof exports&&(module.exports=t())}((function(){return qrcode}));
//# sourceMappingURL=/sm/26b4b0d0b1e283d6b3ec9857ac597d7a60c76ac17be1ef4c965f03086de426bb.map
// qrSVG(texto): devolve SVG escaneável do texto/link.
function qrSVG(texto,cell=4){
  try{const qr=qrcode(0,'M');qr.addData(String(texto));qr.make();
    const n=qr.getModuleCount(),m=2,size=(n+m*2)*cell;let d='';
    for(let r=0;r<n;r++){let c=0;while(c<n){if(!qr.isDark(r,c)){c++;continue;}
      let len=1;while(c+len<n&&qr.isDark(r,c+len))len++;
      d+='M'+((c+m)*cell)+' '+((r+m)*cell)+'h'+(len*cell)+'v'+cell+'h-'+(len*cell)+'z';c+=len;}}
    return '<svg viewBox="0 0 '+size+' '+size+'" width="100%" height="100%" role="img" aria-label="QR Code"><rect width="'+size+'" height="'+size+'" fill="#fff"/><path fill="#06231a" d="'+d+'"/></svg>';
  }catch(e){return '<div class="qr-fallback">'+esc(texto)+'</div>';}}

// ---------- cardápio digital na mesa (QR) ----------
// === lógica pura: código da mesa (testada em Node) ===
function gerarCodigoMesa(n,semente){
  const base='SB'+n+'-'+String(semente);
  let h=0;for(let i=0;i<base.length;i++)h=((h<<5)-h+base.charCodeAt(i))|0;
  return Math.abs(h).toString(36).toUpperCase().padStart(4,'0').slice(-4);}
function codigoMesaValido(n,codigo,codigos){
  const atual=codigos&&codigos[n]&&codigos[n].codigo;
  return !!atual&&String(codigo||'').toUpperCase()===atual;}
// === fim lógica pura QR mesa ===
function codigoDaMesa(n){
  DB.mesaQR.codigos=DB.mesaQR.codigos||{};
  if(!DB.mesaQR.codigos[n]){DB.mesaQR.codigos[n]={codigo:gerarCodigoMesa(n,Date.now()+'-'+(++seq)),geradoEm:agora()};salvar();}
  return DB.mesaQR.codigos[n].codigo;}
function rotacionarCodigoMesa(n){
  DB.mesaQR.codigos[n]={codigo:gerarCodigoMesa(n,Date.now()+'-'+(++seq)+'-r'),geradoEm:agora()};
  salvar();render();toast('Código da Mesa '+n+' trocado — reimprima o QR dela (o antigo não vale mais)');}
function linkMesaQR(n){
  return location.href.split('#')[0]+'#mesa='+n+'&cod='+codigoDaMesa(n);}
function painelQRMesasHTML(){
  const total=DB.mesas.total||12;
  return `<div class="card" style="margin-top:16px"><h3>Cardápio digital na mesa (QR Code)</h3>
    <p class="small muted">Cliente escaneia o QR da mesa, pede pelo celular e o item cai na comanda da mesa,
    indo para a cozinha/KDS e para o Gestor como <strong>Mesa N · QR</strong>. O código de cada mesa é rotativo:
    ao trocar, o QR antigo para de funcionar (reimprima). Na demonstração o link abre este próprio app em modo mesa.</p>
    <div class="switch-row"><div><strong>QR nas mesas ativo</strong><div class="small muted">Desliga o pedido por QR em todas as mesas</div></div>
      <label class="switch"><input type="checkbox" ${DB.mesaQR.ativo?'checked':''}
        onchange="DB.mesaQR.ativo=this.checked;salvar();toast('QR nas mesas '+(this.checked?'ativado':'desativado'));render()"><span></span></label></div>
    <p style="display:flex;gap:8px;flex-wrap:wrap;margin:10px 0">
      <button class="btn btn-gold" onclick="imprimirQRMesas()">Imprimir QR de todas as mesas</button>
      <button class="btn" onclick="rotacionarTodosCodigos()">Trocar códigos de todas</button></p>
    <div class="qr-mesas-grid">${Array.from({length:total},(_,i)=>i+1).map(n=>{
      const off=!!DB.mesaQR.desativadas[n];
      return `<div class="qr-mesa-card ${off?'qr-off':''}">
        <strong>Mesa ${n}</strong>
        <div class="qr-box">${qrSVG(linkMesaQR(n),3)}</div>
        <small class="muted">código ${codigoDaMesa(n)}${off?' · desativada':''}</small>
        <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;margin-top:6px">
          <button class="btn btn-sm" onclick="abrirModoMesa(${n},'${codigoDaMesa(n)}')">Abrir como cliente</button>
          <button class="btn btn-sm" onclick="rotacionarCodigoMesa(${n})">Trocar código</button>
          <button class="btn btn-sm" onclick="alternarQRMesa(${n})">${off?'Ativar':'Desativar'}</button>
        </div></div>`;}).join('')}</div></div>`;}
function alternarQRMesa(n){DB.mesaQR.desativadas[n]=!DB.mesaQR.desativadas[n];
  if(!DB.mesaQR.desativadas[n])delete DB.mesaQR.desativadas[n];
  salvar();render();toast('QR da Mesa '+n+(DB.mesaQR.desativadas[n]?' desativado':' ativado'));}
function rotacionarTodosCodigos(){
  if(!confirm('Trocar o código de TODAS as mesas? Os QR já impressos param de funcionar e precisam ser reimpressos.'))return;
  const total=DB.mesas.total||12;
  for(let n=1;n<=total;n++)DB.mesaQR.codigos[n]={codigo:gerarCodigoMesa(n,Date.now()+'-'+(++seq)+'-'+n),geradoEm:agora()};
  salvar();render();toast('Códigos trocados — imprima a folha nova de QR');}
function imprimirQRMesas(){
  const total=DB.mesas.total||12;
  document.getElementById('comanda-print').innerHTML=
    '<h2>SEU BURGUER</h2><div style="text-align:center">Você merece o extraordinário<br>Escaneie o QR da sua mesa e peça pelo celular</div>'
    +Array.from({length:total},(_,i)=>i+1).filter(n=>!DB.mesaQR.desativadas[n]).map(n=>
      `<div style="text-align:center;page-break-inside:avoid;margin:18px 0"><strong style="font-size:20px">MESA ${n}</strong>
       <div style="width:180px;height:180px;margin:8px auto">${qrSVG(linkMesaQR(n),5)}</div>
       <div>Cardápio digital da mesa · código ${codigoDaMesa(n)}</div></div>`).join('');
  document.body.className='print-comanda';window.print();document.body.className='';}
function atenderChamado(comandaId){const c=comandaPorId(comandaId);
  if(c){c.chamadoEm=null;salvar();render();toast('Chamado da Mesa '+(c.mesas||[c.mesa]).join('+')+' atendido');}}

// modo cliente da mesa (overlay mobile)
let modoMesa=null; // {mesa,etapa:'cardapio'|'acompanhar',carrinho:{},cat,itemSel}
function abrirMesaPorHash(){
  const m=location.hash.match(/mesa=(\d+).*cod=([A-Za-z0-9]+)/);
  if(!m)return false;
  abrirModoMesa(+m[1],m[2]);return true;}
function abrirModoMesa(n,codigo){
  if(!DB.mesaQR.ativo){alert('O cardápio por QR está desativado no momento. Chame um garçom, por favor.');return;}
  if(DB.mesaQR.desativadas[n]){alert('O QR da Mesa '+n+' está desativado. Chame um garçom, por favor.');return;}
  if(!codigoMesaValido(n,codigo,DB.mesaQR.codigos)){
    alert('Este QR não é mais válido (código trocado). Escaneie o QR atual da mesa ou chame um garçom.');return;}
  modoMesa={mesa:n,etapa:'cardapio',carrinho:{},cat:'Todos',itemSel:null,obs:'',formaSel:'Pix',valorTexto:''};
  garantirComandaMesaQR(n);renderModoMesa();}
function garantirComandaMesaQR(n){
  let c=comandaDaMesa(DB.comandas,n);
  if(c)return c;
  const ativos=(DB.garcons||[]).filter(g=>g.ativo);
  const garcom=ativos.sort((a,b)=>comandasAbertas().filter(x=>x.garcomId===a.id).length
    -comandasAbertas().filter(x=>x.garcomId===b.id).length)[0]||null;
  c={id:'comanda-'+(++seq),mesa:n,mesas:[n],garcomId:garcom?garcom.id:null,pessoas:2,cliente:'',
    abertaEm:agora(),fechadaEm:null,status:'aberta',itens:[],rodadaAtual:1,origem:'QR',
    cobrarServico:true,servicoPct:garcom?garcom.comissaoPct:(DB.config.taxaServicoPadrao??10),
    desconto:null,pagamentos:[]};
  DB.comandas.unshift(c);delete DB.mesasReservas[n];salvar();return c;}
function fecharModoMesa(){modoMesa=null;document.getElementById('overlay-cliente')?.remove();overlayEtapa=null;
  if(location.hash.includes('mesa='))history.replaceState(null,'',location.href.split('#')[0]);render();}
let overlayEtapa=null;
function overlayCliente(html,chaveEtapa){
  let el=document.getElementById('overlay-cliente');
  if(!el){el=document.createElement('div');el.id='overlay-cliente';document.body.appendChild(el);
    el.classList.add('overlay-entrando');overlayEtapa=null;}
  el.innerHTML=html;el.scrollTop=0;
  if(chaveEtapa&&chaveEtapa!==overlayEtapa){overlayEtapa=chaveEtapa;
    el.firstElementChild?.classList.add('etapa-entrando');}}
// QR na mesa (v13): mesmo modelo touch do PDV, abas do cliente —
// Cardápio / Minha comanda / Chamar garçom / Pagar. Sem função interna.
function mesaSetCat(cat){modoMesa.cat=cat;renderModoMesa();}
function mesaTocarProduto(pid){mesaAdd(pid,1);}
function mesaSetForma(forma){modoMesa.formaSel=forma;renderModoMesa();}
function mesaIrAba(aba){modoMesa.etapa=aba;renderModoMesa();}
function renderModoMesa(){
  if(!modoMesa)return;
  const n=modoMesa.mesa,c=garantirComandaMesaQR(n),t=totaisComanda(c);
  const g=garcomPorId(c.garcomId);
  const val=validarPagamentos(t.total,c.pagamentos||[]);
  const cartItens=Object.entries(modoMesa.carrinho).filter(([,v])=>v.q>0);
  const cartQtd=cartItens.reduce((s2,[,v])=>s2+v.q,0);
  const cartTotal=arred(cartItens.reduce((s2,[pid,v])=>s2+precoCanal(prod(pid),'Balcão')*v.q,0));
  const linhasCart=cartItens.map(([pid,v])=>({nome:prod(pid).nome,q:v.q,
    unit:precoCanal(prod(pid),'Balcão'),
    menos:`mesaAdd('${pid}',-1)`,mais:`mesaAdd('${pid}',1)`,
    remover:`modoMesa.carrinho['${pid}']={q:0};renderModoMesa()`}));
  const linhasComanda=c.itens.filter(i=>!i.cancelado).map(i=>({
    nome:prod(i.pid)?.nome||i.pid,q:i.q,unit:i.precoUnit,
    extra:esc(statusItemComanda(i))+(i.pago?' · pago':'')+(i.obs?' · '+esc(i.obs):'')}));
  let corpo='';
  if(modoMesa.etapa==='cardapio'){
    corpo=`<section class="card cliente-cardapio">
        ${gradeTouchHTML({cat:modoMesa.cat,canal:'Balcão',fnCat:'mesaSetCat',
          aoTocar:'mesaTocarProduto',compacto:true,incluirAdicionais:false,
          qtdDe:pid=>modoMesa.carrinho[pid]?.q||0})}
      </section>
      <details class="card cupom-mesa" ${cartQtd?'open':''}>
        <summary>🧾 Meu pedido · ${cartQtd} item(ns) · <strong>${fmt(cartTotal)}</strong></summary>
        ${cupomTabelaHTML(linhasCart,'Toque num item do cardápio para adicionar.')}
        <label>Observação do pedido<input id="mesa-obs" placeholder="Ex.: sem cebola, ponto da carne…"
          value="${esc(modoMesa.obs||'')}" onchange="modoMesa.obs=this.value"></label>
        <div class="cupom-total"><span>Total deste pedido</span><strong>${fmt(cartTotal)}</strong></div>
        <div class="cupom-acoes">
          <button class="btn btn-cancelar" ${cartQtd?'':'disabled'}
            onclick="modoMesa.carrinho={};renderModoMesa()">Cancelar</button>
          <button class="btn btn-gold btn-receber" ${cartQtd?'':'disabled'}
            onclick="mesaEnviarPedido()">Enviar p/ cozinha</button>
        </div>
      </details>
      <div class="cliente-barra-fixa">
        <span><strong>${cartQtd} item(ns)</strong><br>${fmt(cartTotal)}</span>
        <button class="btn" onclick="mesaIrAba('comanda')">Minha comanda · ${fmt(t.total)}</button>
        <button class="btn btn-gold" ${cartQtd?'':'disabled'} onclick="mesaEnviarPedido()">Enviar pedido</button>
      </div>`;
  }else if(modoMesa.etapa==='pagar'){
    const valorDigitado=parseValor(modoMesa.valorTexto);
    const valorPagar=arred(Math.min(valorDigitado||val.restante,val.restante));
    corpo=`<div class="card cupom">
      <h3>Pagar a comanda da Mesa ${n}</h3>
      ${cupomTabelaHTML(linhasComanda,'Nenhum item na comanda ainda.')}
      <div class="linha"><span>Subtotal</span><span>${fmt(t.subtotal)}</span></div>
      ${c.cobrarServico?`<div class="linha"><span>Taxa de serviço (${c.servicoPct}%)</span><span>${fmt(t.servicoValor)}</span></div>`:''}
      ${(c.pagamentos||[]).map(x=>`<div class="linha"><span class="ok">Pago · ${esc(x.forma)}</span><span class="ok">${fmt(x.valor)}</span></div>`).join('')}
      <div class="cupom-total"><span>${val.restante>0?'Falta pagar':'Total pago ✓'}</span>
        <strong>${fmt(val.restante>0?val.restante:t.total)}</strong></div>
      ${val.restante>0?`
      <h3 style="margin-top:16px">Como você quer pagar?</h3>
      ${formasGradeHTML(modoMesa.formaSel,'mesaSetForma',[...FORMAS_CLIENTE,'Dinheiro'])}
      <p class="small muted">Dinheiro: a gente traz a conta e você paga no caixa, na saída.</p>
      <label>Valor (deixe vazio p/ pagar tudo) — dá p/ pagar só a sua parte
        <input inputmode="decimal" value="${esc(modoMesa.valorTexto)}"
          placeholder="${valorTextoDe(val.restante)}" onchange="modoMesa.valorTexto=this.value;renderModoMesa()"></label>
      ${tecladoHTML('mesaValor')}
      <div class="cupom-acoes">
        <button class="btn btn-cancelar" onclick="mesaIrAba('comanda')">Voltar</button>
        <button class="btn btn-gold btn-receber" onclick="mesaReceberFinalizar()">
          Receber e Finalizar · ${fmt(valorPagar)}</button>
      </div>
      <div id="mesa-pix"></div>
      <p class="small muted">Demonstração: Pix e cartão aqui são simulados — pagamento real exige gateway integrado.</p>`
      :'<p class="ok"><strong>Comanda paga. Obrigado! 🎩</strong></p>'}
    </div>`;
  }else{
    corpo=`<div class="card cupom"><h3>Minha comanda · Mesa ${n}</h3>
        <p class="small muted">Garçom: ${esc(g?.nome||'equipe do salão')} · aberta há ${tempoOcupacao(c)}</p>
        ${cupomTabelaHTML(linhasComanda,'Nenhum item ainda — peça no Cardápio.')}
        <div class="linha"><span>Subtotal</span><span>${fmt(t.subtotal)}</span></div>
        ${t.descontoValor?`<div class="linha"><span>Desconto</span><span class="ok">− ${fmt(t.descontoValor)}</span></div>`:''}
        ${c.cobrarServico?`<div class="linha"><span>Taxa de serviço (${c.servicoPct}%)</span><span>${fmt(t.servicoValor)}</span></div>`:''}
        ${(c.pagamentos||[]).map(x=>`<div class="linha"><span class="ok">Pago · ${esc(x.forma)}</span><span class="ok">${fmt(x.valor)}</span></div>`).join('')}
        <div class="cupom-total"><span>Total</span><strong>${fmt(t.total)}</strong></div>
        ${val.restante>0&&val.pago>0?`<div class="linha"><span>Falta</span><strong>${fmt(val.restante)}</strong></div>`:''}
      </div>
      <div class="cliente-acoes">
        <button class="btn btn-lg" onclick="mesaChamarGarcom()">🔔 Chamar garçom</button>
        <button class="btn btn-lg" onclick="mesaPedirConta()">Pedir a conta</button>
        <button class="btn btn-gold btn-lg" ${val.restante>0?'':'disabled'} onclick="mesaIrAba('pagar')">Pagar agora</button>
      </div>`;
  }
  overlayCliente(`<div class="cliente-wrap">
    <header class="cliente-head"><div><strong>Seu Burguer</strong><small>Você merece o extraordinário</small></div>
      <span class="cliente-mesa">Mesa ${n}</span>
      <button class="icon-btn" onclick="fecharModoMesa()" aria-label="Sair">×</button></header>
    <nav class="cliente-abas" aria-label="Mesa ${n}">
      <button class="${modoMesa.etapa==='cardapio'?'ativo':''}" onclick="mesaIrAba('cardapio')">🍔 Cardápio</button>
      <button class="${modoMesa.etapa==='comanda'?'ativo':''}" onclick="mesaIrAba('comanda')">🧾 Minha comanda</button>
      <button onclick="mesaChamarGarcom()">🔔 Chamar garçom</button>
      <button class="${modoMesa.etapa==='pagar'?'ativo':''}" onclick="mesaIrAba('pagar')">💳 Pagar</button>
    </nav>
    ${corpo}
    <p class="small muted" style="text-align:center">Rua Tuiuti, 2083 · 11h às 23h · (55) 99170-1028</p>
  </div>`,'mesa-'+modoMesa.etapa);}
function mesaAdd(pid,d){const atual=modoMesa.carrinho[pid]?.q||0;
  modoMesa.carrinho[pid]={q:Math.max(0,atual+d)};renderModoMesa();}
function mesaEnviarPedido(){
  const n=modoMesa.mesa,c=garantirComandaMesaQR(n);
  const obs=(document.getElementById('mesa-obs')?.value||modoMesa.obs||'').trim();
  Object.entries(modoMesa.carrinho).filter(([,v])=>v.q>0).forEach(([pid,v])=>{
    c.itens.push({uid:'item-'+(++seq),pid,q:v.q,precoUnit:precoCanal(prod(pid),'Balcão'),
      obs,rodada:c.rodadaAtual,pedidoId:null,criadoEm:agora(),origem:'QR'});});
  modoMesa.carrinho={};modoMesa.obs='';
  salvar();
  enviarRodada(c.id);
  const pedido=DB.pedidos.find(p=>p.comandaId===c.id);
  if(pedido){pedido.canal='Mesa QR';pedido.cliente='Mesa '+n+' · QR';salvar();}
  modoMesa.etapa='comanda';renderModoMesa();
  alert('Pedido enviado para a cozinha! Acompanhe aqui na sua comanda.');}
function mesaChamarGarcom(){const c=garantirComandaMesaQR(modoMesa.mesa);
  c.chamadoEm=agora();salvar();alert('Garçom chamado! Já vem alguém na Mesa '+modoMesa.mesa+'.');}
function mesaPedirConta(){const c=garantirComandaMesaQR(modoMesa.mesa);
  c.status='aguardando-conta';c.chamadoEm=agora();salvar();renderModoMesa();
  alert('Conta pedida! O garçom já traz a conta da Mesa '+modoMesa.mesa+'.');}
function mesaReceberFinalizar(){
  const c=garantirComandaMesaQR(modoMesa.mesa);const t=totaisComanda(c);
  const restante=validarPagamentos(t.total,c.pagamentos||[]).restante;
  const valor=arred(Math.min(parseValor(modoMesa.valorTexto)||restante,restante));
  mesaPagarAgora(modoMesa.formaSel,valor);}
function mesaPagarAgora(forma,valor){
  const c=garantirComandaMesaQR(modoMesa.mesa);const t=totaisComanda(c);
  const restante=validarPagamentos(t.total,c.pagamentos||[]).restante;
  if(restante<=0){alert('Sua comanda já está paga. Obrigado!');return;}
  const v=arred(Math.min(valor||restante,restante));
  if(forma==='Dinheiro'){
    c.status='aguardando-conta';c.chamadoEm=agora();salvar();
    modoMesa.etapa='comanda';renderModoMesa();
    alert('Conta pedida! Você paga em dinheiro no caixa, na saída. Obrigado!');return;}
  if(forma==='Pix'){
    document.getElementById('mesa-pix').innerHTML=
      `<div style="text-align:center;margin-top:12px"><div class="qr-box qr-grande">${qrSVG('PIX DEMO Seu Burguer Mesa '+modoMesa.mesa+' '+fmt(v),5)}</div>
       <p class="small muted">QR ilustrativo da demonstração — ${fmt(v)}</p>
       <button class="btn btn-gold btn-lg" onclick="mesaConfirmarPagamento('Pix',${v})">Já paguei (simular)</button></div>`;
    return;}
  mesaConfirmarPagamento(forma,v);}
function mesaConfirmarPagamento(forma,valor){
  const c=garantirComandaMesaQR(modoMesa.mesa);const t=totaisComanda(c);
  const restante=validarPagamentos(t.total,c.pagamentos||[]).restante;
  const v=arred(Math.min(valor||restante,restante));
  if(v<=0)return;
  registrarPagamentoComanda(c,{forma,valor:v,obs:'Pago pelo celular (QR)'});
  modoMesa.valorTexto='';
  const completo=validarPagamentos(t.total,c.pagamentos).ok;
  if(completo)c.itens.forEach(i=>{if(!i.cancelado)i.pago=true;});
  salvar();
  const pendentes=c.itens.some(i=>!i.cancelado&&!i.pedidoId);
  if(completo&&!pendentes){
    fecharComanda(c.id);
    overlayCliente(`<div class="cliente-wrap" style="text-align:center;padding-top:60px">
      ${sucessoCheckHTML()}<h1>Obrigado! 🎩</h1><p>Conta da Mesa ${modoMesa.mesa} paga (${fmt(t.total)}).</p>
      <p class="muted">Você merece o extraordinário.</p>
      <button class="btn btn-gold btn-lg" onclick="fecharModoMesa()">Fechar</button></div>`,'mesa-sucesso');
    return;}
  modoMesa.etapa='comanda';renderModoMesa();
  alert('Pagamento registrado: '+fmt(v)+' no '+forma+'. Obrigado!');}

function sucessoCheckHTML(){return `<div class="sucesso-check" aria-hidden="true">
  <svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-15"/></svg></div>`;}
// ---------- modo totem de autoatendimento ----------
let totem=null,totemTimer=null;
function entrarTotem(){
  if(DB.totem&&!DB.totem.ativo){alert('O totem está desativado nas Configurações.');return;}
  totem={etapa:'inicio',tipo:null,carrinho:{},cat:'Todos',itemSel:null,formaSel:'Pix',
    adicionais:{},obsItem:'',nome:'',telefone:'',pagamento:null,senha:null,pedidoId:null};
  renderTotem();reiniciarInatividadeTotem();}
function sairTotem(){
  const pin=prompt('PIN do admin para sair do modo totem:');
  if(pin===null)return;
  if(pin!==String(DB.totem.pinAdmin||'1234')){alert('PIN incorreto.');return;}
  totem=null;clearTimeout(totemTimer);
  document.getElementById('overlay-cliente')?.remove();overlayEtapa=null;render();}
function reiniciarInatividadeTotem(){
  clearTimeout(totemTimer);
  if(!totem||totem.etapa==='inicio')return;
  totemTimer=setTimeout(()=>{if(totem){entrarTotem();}},
    Math.max(15,DB.totem.inatividadeSeg||60)*1000);}
function totemItens(){
  const itens=[];
  Object.entries(totem.carrinho).forEach(([pidLinha,linha])=>{linha={pid:pidLinha,...linha};
    itens.push({pid:linha.pid,q:linha.q,obs:linha.obs||''});
    (linha.adicionais||[]).forEach(pid=>itens.push({pid,q:linha.q,obs:'Adicional de '+prod(linha.pid).nome}));});
  return itens;}
function totemTotal(){return arred(totemItens().reduce((s,i)=>s+precoCanal(prod(i.pid),'Balcão')*i.q,0));}
// Totem (v13): mesmo modelo touch do PDV, abas do cliente —
// Início / Cardápio / Meu pedido / Pagamento. Sem função interna.
function totemSetCat(cat){totem.cat=cat;renderTotem();}
function totemSetForma(forma){totem.formaSel=forma;renderTotem();}
function totemIrAba(aba){
  const qtd=Object.values(totem.carrinho).reduce((s2,l)=>s2+l.q,0);
  if(aba==='inicio')totem.etapa=totem.tipo?'local':'inicio';
  else if(aba==='cardapio'){if(!totem.tipo){totem.etapa='local';}else totem.etapa='cardapio';}
  else if(aba==='pedido'){if(!qtd){alert('Escolha um item no cardápio primeiro 🙂');return;}
    totem.etapa='carrinho';}
  else if(aba==='pagamento'){if(!qtd){alert('Escolha um item no cardápio primeiro 🙂');return;}
    totem.etapa='ident';}
  renderTotem();}
function totemAbasHTML(){
  const ativa={inicio:'inicio',local:'inicio',cardapio:'cardapio',
    carrinho:'pedido',ident:'pagamento',pagamento:'pagamento'}[totem.etapa];
  if(!ativa)return '';
  const abas=[['inicio','🏠 Início'],['cardapio','🍔 Cardápio'],
    ['pedido','🧾 Meu pedido'],['pagamento','💳 Pagamento']];
  return `<nav class="cliente-abas totem-abas" aria-label="Autoatendimento">
    ${abas.map(([id,label])=>`<button class="${ativa===id?'ativo':''}"
      onclick="totemIrAba('${id}')">${label}</button>`).join('')}</nav>`;}
function totemCupomHTML(comAcoes=true){
  const total=totemTotal();
  const linhas=Object.values(totem.carrinho).map(l=>{
    const unit=arred(precoCanal(prod(l.pid),'Balcão')
      +(l.adicionais||[]).reduce((s2,a)=>s2+precoCanal(prod(a),'Balcão'),0));
    return {nome:prod(l.pid).nome,q:l.q,unit,
      extra:[...(l.adicionais||[]).map(a=>'+ '+esc(prod(a).nome)),
        l.obs?'Obs.: '+esc(l.obs):''].filter(Boolean).join('<br>'),
      menos:`totemMudarQtd('${l.pid}',-1)`,mais:`totemMudarQtd('${l.pid}',1)`,
      remover:`delete totem.carrinho['${l.pid}'];renderTotem()`};});
  return `<aside class="card cupom totem-cupom"><h3>🧾 Meu pedido</h3>
    ${cupomTabelaHTML(linhas,'Toque num item do cardápio para adicionar.')}
    <div class="cupom-total"><span>Valor Total</span><strong>${fmt(total)}</strong></div>
    ${comAcoes?`<div class="cupom-acoes">
      <button class="btn btn-cancelar" ${linhas.length?'':'disabled'} onclick="totemCancelarPedido()">Cancelar</button>
      <button class="btn btn-gold btn-receber" ${linhas.length?'':'disabled'}
        onclick="totem.etapa='ident';renderTotem()">Receber e Finalizar</button>
    </div>`:''}</aside>`;}
function totemCancelarPedido(){
  if(!confirm('Cancelar o pedido e começar de novo?'))return;
  totem.carrinho={};totem.etapa='cardapio';renderTotem();}
function renderTotem(){
  if(!totem)return;
  reiniciarInatividadeTotem();
  const total=totemTotal();
  const qtd=Object.values(totem.carrinho).reduce((s2,l)=>s2+l.q,0);
  let corpo='';
  if(totem.etapa==='inicio'){
    corpo=`<div class="totem-inicio" onclick="totem.etapa='local';renderTotem()">
      <div class="totem-logo">🎩🍔</div><h1>Seu Burguer</h1>
      <p class="totem-slogan">Você merece o extraordinário</p>
      <div class="totem-toque">👆 Toque para pedir</div>
      <p class="small" style="opacity:.8">${esc(DB.totem.nome||'Totem')} · Rua Tuiuti, 2083 · 11h às 23h</p></div>`;
  }else if(totem.etapa==='local'){
    corpo=`${totemAbasHTML()}<h1 class="totem-titulo">Como você quer?</h1>
      <div class="totem-opcoes">
        <button class="totem-opcao" onclick="totem.tipo='local';totem.etapa='cardapio';renderTotem()">🍽️<strong>Comer no local</strong><small>Retire no balcão quando chamarmos sua senha</small></button>
        <button class="totem-opcao" onclick="totem.tipo='levar';totem.etapa='cardapio';renderTotem()">🛍️<strong>Para levar</strong><small>Embala pra viagem</small></button>
      </div>`;
  }else if(totem.etapa==='cardapio'){
    corpo=`${totemAbasHTML()}
      <h1 class="totem-titulo">Cardápio <small>${totem.tipo==='local'?'· comer no local':'· para levar'}</small></h1>
      <div class="totem-pdv">
        <section class="card totem-cardapio">
          ${gradeTouchHTML({cat:totem.cat,canal:'Balcão',fnCat:'totemSetCat',
            aoTocar:'totemAbrirItem',incluirAdicionais:false,
            qtdDe:pid=>totem.carrinho[pid]?.q||0})}
        </section>
        ${totemCupomHTML()}
      </div>
      ${totem.itemSel?totemItemHTML():''}
      <div class="totem-barra">
        <button class="btn btn-lg" onclick="totem.etapa='local';renderTotem()">Voltar</button>
        <strong>${qtd} item(ns) · ${fmt(total)}</strong>
        <button class="btn btn-gold btn-lg" ${qtd?'':'disabled'} onclick="totem.etapa='carrinho';renderTotem()">Meu pedido →</button>
      </div>`;
  }else if(totem.etapa==='carrinho'){
    corpo=`${totemAbasHTML()}<h1 class="totem-titulo">Meu pedido</h1>
      <div class="totem-pdv totem-pdv-centro">${totemCupomHTML()}</div>
      <div class="totem-barra">
        <button class="btn btn-lg" onclick="totem.etapa='cardapio';renderTotem()">Continuar pedindo</button>
        <strong>${fmt(total)}</strong>
        <button class="btn btn-gold btn-lg" ${qtd?'':'disabled'} onclick="totem.etapa='ident';renderTotem()">Receber e Finalizar →</button>
      </div>`;
  }else if(totem.etapa==='ident'){
    corpo=`${totemAbasHTML()}<h1 class="totem-titulo">Como te chamamos?</h1>
      <div class="totem-pdv">
        <div class="card totem-form">
          <label>Seu nome<input id="totem-nome" placeholder="Nome" value="${esc(totem.nome)}"
            onchange="totem.nome=this.value"></label>
          <label>Telefone (opcional — acumula pontos e conta suas compras)
            <input id="totem-tel" inputmode="tel" placeholder="(55) 99999-0000"
              value="${esc(totem.telefone)}" onchange="totem.telefone=this.value.replace(/\\D/g,'')"></label>
          ${tecladoHTML('totemTel')}
          <p class="small muted">Pode pular: a gente te chama pela senha.</p>
        </div>
        ${totemCupomHTML(false)}
      </div>
      <div class="totem-barra">
        <button class="btn btn-lg" onclick="totem.etapa='carrinho';renderTotem()">Voltar</button>
        <button class="btn btn-gold btn-lg" onclick="totemIdentificar()">Ir para o pagamento · ${fmt(total)}</button>
      </div>`;
  }else if(totem.etapa==='pagamento'){
    corpo=`${totemAbasHTML()}<h1 class="totem-titulo">Pagamento</h1>
      <div class="totem-pdv">
        <div class="card cupom">
          <h3>Como você quer pagar?</h3>
          ${formasGradeHTML(totem.formaSel||'Pix','totemSetForma',[...FORMAS_CLIENTE,'Pagar no caixa'])}
          <div class="cupom-total"><span>Valor Total</span><strong>${fmt(total)}</strong></div>
          <div class="cupom-acoes">
            <button class="btn btn-cancelar" onclick="totem.etapa='ident';renderTotem()">Voltar</button>
            <button class="btn btn-gold btn-receber" onclick="totemPagar(totem.formaSel||'Pix')">
              Receber e Finalizar · ${fmt(total)}</button>
          </div>
          <div id="totem-pix"></div>
          <p class="small muted">Demonstração: pagamento real exige gateway/maquininha integrada ao totem.
          Pagando aqui, a venda entra no caixa aberto, na forma escolhida.</p>
        </div>
        ${totemCupomHTML(false)}
      </div>`;
  }else if(totem.etapa==='sucesso'){
    corpo=`<div class="totem-sucesso">${sucessoCheckHTML()}<div class="totem-logo">🎩</div>
      <h1>Pedido recebido${totem.nome?', '+esc(totem.nome.split(' ')[0]):''}!</h1>
      <p>Sua senha de chamada é</p><div class="totem-senha">${esc(totem.senha)}</div>
      <p class="muted">Pedido #${totem.pedidoId} · ${totem.tipo==='local'?'comer no local':'para levar'} ·
        ${totem.pagamento==='Pagar no caixa'?'pague no caixa, por favor':'pagamento confirmado (demo)'}</p>
      ${totem.recadoCliente?'<p>'+esc(totem.recadoCliente)+'</p>':''}
      <button class="btn btn-gold btn-lg" onclick="entrarTotem()">Novo pedido</button></div>`;
  }
  overlayCliente(`<div class="totem-wrap">
    <button class="totem-sair" onclick="sairTotem()" aria-label="Sair do modo totem (admin)">⚙</button>
    ${corpo}</div>`,'totem-'+totem.etapa+(totem.itemSel?'-item':''));
  const ov=document.getElementById('overlay-cliente');
  if(ov)ov.onclick=()=>reiniciarInatividadeTotem();}
function totemAbrirItem(pid){totem.itemSel=pid;totem.adicionais={};totem.obsItem='';renderTotem();}
function totemItemHTML(){
  const p=prod(totem.itemSel);if(!p)return '';
  const adds=CARDAPIO.filter(x=>x.cat==='Adicionais');
  return `<div class="totem-modal"><div class="totem-modal-card">
    <h2>${esc(p.nome)}</h2><p class="muted">${esc(p.desc)}</p>
    <p class="preco" style="font-size:22px">${fmt(precoCanal(p,'Balcão'))}</p>
    ${adds.length?`<h3>Adicionais</h3><div class="totem-adds">${adds.map(a=>`
      <label class="check-inline"><input type="checkbox" ${totem.adicionais[a.id]?'checked':''}
        onchange="totem.adicionais['${a.id}']=this.checked"> ${esc(a.nome.replace('Adicional: ',''))} · ${fmt(precoCanal(a,'Balcão'))}</label>`).join('')}</div>`:''}
    <label>Observação<input id="totem-obs" placeholder="Ex.: sem cebola, ponto mal passado" value="${esc(totem.obsItem)}"></label>
    <p style="display:flex;gap:10px;margin-top:14px">
      <button class="btn btn-lg" style="flex:1" onclick="totem.itemSel=null;renderTotem()">Cancelar</button>
      <button class="btn btn-gold btn-lg" style="flex:1" onclick="totemAdicionar()">Adicionar</button></p>
  </div></div>`;}
function totemAdicionar(){
  const pid=totem.itemSel;
  const obs=(document.getElementById('totem-obs')?.value||'').trim();
  const adicionais=Object.keys(totem.adicionais).filter(k=>totem.adicionais[k]);
  const atual=totem.carrinho[pid];
  totem.carrinho[pid]={pid,q:(atual?.q||0)+1,
    adicionais:[...new Set([...(atual?.adicionais||[]),...adicionais])],
    obs:obs||atual?.obs||''};
  totem.itemSel=null;renderTotem();}
function totemMudarQtd(pid,d){const l=totem.carrinho[pid];if(!l)return;
  l.q+=d;if(l.q<=0)delete totem.carrinho[pid];renderTotem();}
function totemIdentificar(){
  totem.nome=(document.getElementById('totem-nome')?.value||totem.nome||'').trim();
  totem.telefone=(document.getElementById('totem-tel')?.value||totem.telefone||'').replace(/\D/g,'');
  totem.etapa='pagamento';renderTotem();}
function totemPagar(forma){
  if(forma==='Pix'){
    document.getElementById('totem-pix').innerHTML=
      `<div style="text-align:center;margin-top:16px"><div class="qr-box qr-grande">${qrSVG('PIX DEMO Seu Burguer Totem '+fmt(totemTotal()),5)}</div>
       <p class="small muted">Aponte a câmera do celular — QR ilustrativo da demonstração</p>
       <button class="btn btn-gold btn-lg" onclick="totemFinalizar('Pix')">Já paguei (simular)</button></div>`;
    reiniciarInatividadeTotem();return;}
  totemFinalizar(forma);}
function totemFinalizar(forma){
  const itens=totemItens();if(!itens.length)return;
  const nome=totem.nome||'Cliente totem';
  const pagamentos=forma==='Pagar no caixa'?[]:[{forma,valor:totemTotal()}];
  const {pedido}=novoPedido('Totem',nome,itens,forma==='Pagar no caixa'?'':forma,
    totem.tipo==='local'?'balcao':'retirada',
    'Totem de autoatendimento · '+(totem.tipo==='local'?'comer no local':'para levar'),
    {pagamentos,telefone:totem.telefone||''});
  lancarPagamentosNoCaixa(pedido.pagamentos,'Totem',{pedidoId:pedido.id,motivo:'Venda totem · pedido #'+pedido.id});
  pedido.senha='T'+String(pedido.id).slice(-3);
  pedido.totemNome=DB.totem.nome||'Totem';
  salvar();
  totem.senha=pedido.senha;totem.pedidoId=pedido.id;totem.pagamento=forma;
  totem.recadoCliente=pedido.numeroCompra===1?'É sua 1ª compra com a gente — seja bem-vindo(a)!'
    :pedido.numeroCompra?'É sua '+pedido.numeroCompra+'ª compra. Obrigado pela preferência!':'';
  totem.etapa='sucesso';renderTotem();
  imprimirComanda(pedido.id);
  clearTimeout(totemTimer);
  totemTimer=setTimeout(()=>{if(totem&&totem.etapa==='sucesso')entrarTotem();},30000);}



// ---------- atrasos: da casa x do tele (v14) ----------
// Complemento do Renato (30/12/2026): diferenciar se o atraso é DA CASA
// (aceite/produção além do tempo prometido) ou DO TELE (pedido pronto
// esperando motoboy ou motoboy demorando na rota), com tempos-alvo por
// etapa, selos distintos e relatório por responsável.
// === lógica pura: atrasos casa x tele (testada em Node) ===
function atrasosCfgPadrao(){return {aceiteMin:5,producaoMin:25,esperaTeleMin:10,entregaMin:35};}
const _minEntre=(a,b)=>Math.max(0,Math.round(((typeof b==='number'?b:new Date(b).getTime())-new Date(a).getTime())/60000));
// atraso atual do pedido (etapa em andamento), ou null se dentro do alvo
function avaliarAtraso(p,cfg,agoraMs){
  cfg={...atrasosCfgPadrao(),...(cfg||{})};
  if(!p||['entregue','cancelado'].includes(p.status))return null;
  let etapa,responsavel,desde,alvo;
  if(p.status==='novo'){etapa='aceite';responsavel='casa';desde=p.criado;alvo=cfg.aceiteMin;}
  else if(p.status==='preparando'){etapa='produção';responsavel='casa';
    desde=p.aceitoEm||p.criado;alvo=cfg.producaoMin;}
  else if(p.status==='pronto'&&p.tipo==='delivery'){etapa='espera do tele';
    responsavel='tele';desde=p.prontoEm||p.criado;alvo=cfg.esperaTeleMin;}
  else if(p.status==='saiu'){etapa='entrega';responsavel='tele';
    desde=p.saiuEm||p.criado;alvo=cfg.entregaMin;}
  else return null; // pronto p/ retirada/balcão: espera do cliente, sem culpado
  const decorrido=_minEntre(desde,agoraMs);
  const atraso=decorrido-alvo;
  if(atraso<=0)return null;
  return {responsavel,etapa,minutosAtraso:atraso,decorrido,alvo,
    rotulo:(responsavel==='casa'?'ATRASO DA CASA':'ATRASO DO TELE')+' +'+atraso+' min'};}
// atrasos já consumados nas etapas concluídas (para registro/relatório)
function atrasosConsumados(p,cfg){
  cfg={...atrasosCfgPadrao(),...(cfg||{})};
  const out=[];const t=iso=>iso?new Date(iso).getTime():null;
  const checa=(etapa,responsavel,de,ate,alvo)=>{
    if(!de||!ate)return;const d=_minEntre(de,ate);
    if(d>alvo)out.push({etapa,responsavel,minutos:d-alvo,decorrido:d,alvo});};
  checa('aceite','casa',p.criado,p.aceitoEm,cfg.aceiteMin);
  checa('produção','casa',p.aceitoEm||p.criado,p.prontoEm,cfg.producaoMin);
  if(p.tipo==='delivery')checa('espera do tele','tele',p.prontoEm,p.saiuEm,cfg.esperaTeleMin);
  checa('entrega','tele',p.saiuEm,p.entregueEm,cfg.entregaMin);
  return out;}
// relatório: casa x tele (consumados + em andamento), por motoboy
function relatorioAtrasos(pedidos,cfg,agoraMs,motoboysPorId){
  const rel={casa:{pedidos:0,ocorrencias:0,minutos:0},
    tele:{pedidos:0,ocorrencias:0,minutos:0},porMotoboy:{},lista:[]};
  (pedidos||[]).filter(p=>p.status!=='cancelado').forEach(p=>{
    const itens=[...atrasosConsumados(p,cfg)];
    const atual=avaliarAtraso(p,cfg,agoraMs);
    if(atual)itens.push({etapa:atual.etapa,responsavel:atual.responsavel,
      minutos:atual.minutosAtraso,emAndamento:true});
    if(!itens.length)return;
    const resp=new Set(itens.map(i=>i.responsavel));
    resp.forEach(r=>rel[r].pedidos++);
    itens.forEach(i=>{rel[i.responsavel].ocorrencias++;
      rel[i.responsavel].minutos+=i.minutos;
      rel.lista.push({pedidoId:p.id,cliente:p.cliente,canal:p.canal,
        motoboyId:p.motoboyId||null,...i});});
    if(resp.has('tele')){
      const nome=(motoboysPorId&&p.motoboyId&&motoboysPorId[p.motoboyId])
        ?motoboysPorId[p.motoboyId].nome:'Sem motoboy / entrega parceira';
      const m=rel.porMotoboy[nome]=rel.porMotoboy[nome]||{pedidos:0,minutos:0};
      m.pedidos++;m.minutos+=itens.filter(i=>i.responsavel==='tele')
        .reduce((s,i)=>s+i.minutos,0);}});
  rel.lista.sort((a,b)=>b.minutos-a.minutos);
  return rel;}
// === fim lógica pura atrasos ===
function seloAtraso(p,grande=false){
  const a=avaliarAtraso(p,DB.atrasosCfg,Date.now());
  if(!a)return '';
  return `<span class="selo-atraso atraso-${a.responsavel}${grande?' selo-atraso-grande':''}"
    title="${a.etapa}: ${a.decorrido} min (alvo ${a.alvo} min)">⏰ ${a.rotulo}</span>`;}
function registrarAtrasosPedido(p){
  p.atrasos=atrasosConsumados(p,DB.atrasosCfg);}
function atrasosConfigHTML(){
  const c=DB.atrasosCfg;
  const campo=(key,label)=>`<label>${label} (min)
    <input type="number" min="1" max="240" value="${c[key]}"
      onchange="DB.atrasosCfg.${key}=Math.max(1,+this.value||${c[key]});salvar();render()"></label>`;
  return `<div class="form-grid">
    ${campo('aceiteMin','Alvo de aceite (casa)')}
    ${campo('producaoMin','Alvo de produção (casa)')}
    ${campo('esperaTeleMin','Alvo de espera do tele (pronto → saiu)')}
    ${campo('entregaMin','Alvo de entrega na rota (tele)')}
  </div>
  <p class="small muted">Passou do alvo no aceite/produção = <strong style="color:#b3261e">ATRASO DA CASA</strong> (vermelho).
  Pronto esperando motoboy ou demorando na rota = <strong style="color:#d35400">ATRASO DO TELE</strong> (laranja).</p>`;}
function relatorioAtrasosHTML(){
  const hojePedidos=DB.pedidos.filter(p=>noPeriodo(p.criado,'hoje',Date.now()));
  const rel=relatorioAtrasos(hojePedidos,DB.atrasosCfg,Date.now(),
    Object.fromEntries(DB.motoboys.map(m=>[m.id,m])));
  return `<div class="grid">
    ${kpiCard('<span style="color:#b3261e">'+rel.casa.pedidos+'</span>',
      'Pedidos com atraso DA CASA hoje · '+rel.casa.minutos+' min no total')}
    ${kpiCard('<span style="color:#d35400">'+rel.tele.pedidos+'</span>',
      'Pedidos com atraso DO TELE hoje · '+rel.tele.minutos+' min no total')}
  </div>
  ${Object.keys(rel.porMotoboy).length?`<div class="table-wrap" style="margin-top:12px"><table>
    <thead><tr><th>Responsável (tele)</th><th>Pedidos atrasados</th><th>Minutos de atraso</th></tr></thead>
    <tbody>${Object.entries(rel.porMotoboy).sort((a,b)=>b[1].minutos-a[1].minutos)
      .map(([nome,m])=>`<tr><td><strong>${esc(nome)}</strong></td><td>${m.pedidos}</td><td>${m.minutos} min</td></tr>`).join('')}
    </tbody></table></div>`:''}
  ${rel.lista.length?`<div class="table-wrap" style="margin-top:12px"><table>
    <thead><tr><th>Pedido</th><th>Cliente</th><th>Etapa</th><th>Responsável</th><th>Atraso</th></tr></thead>
    <tbody>${rel.lista.slice(0,15).map(i=>`<tr>
      <td><strong>#${i.pedidoId}</strong></td><td>${esc(i.cliente)} ${canalBadge(i.canal)}</td>
      <td>${esc(i.etapa)}${i.emAndamento?' (agora)':''}</td>
      <td><span class="selo-atraso atraso-${i.responsavel}">${i.responsavel==='casa'?'CASA':'TELE'}</span></td>
      <td><strong>+${i.minutos} min</strong></td></tr>`).join('')}
    </tbody></table></div>`
    :'<p class="muted" style="margin-top:10px">Nenhum atraso hoje dentro dos tempos-alvo. 🎉</p>'}`;}


// ---------- rotas de entrega + monitor TV (v14) ----------
// Pedidos do Renato (30/12/2026): gestão de rotas por motoboy e tela de
// monitor para a sala de espera dos motoboys/teles, mostrando em ordem os
// pedidos saindo, com número e canal bem definidos (iFood/99Food/Keeta ou
// pedido próprio). Sem API externa paga: rota abre no Google Maps por link.
// === lógica pura: rotas e monitor TV (testada em Node) ===
function bairroDe(endereco){
  const e=String(endereco||'').trim();if(!e)return 'Sem bairro';
  const partes=e.split(/[—,-]/).map(x=>x.trim()).filter(Boolean);
  let b=partes.length>1?partes[partes.length-1]:'';
  b=b.replace(/\(demo\)/i,'').replace(/\b\d{5}-?\d{3}\b/g,'').trim();
  if(!b||/^\d+$/.test(b)||/santa maria/i.test(b))b=partes.length>2?partes[partes.length-2]:'Centro';
  return b||'Centro';}
function ordenarParadasSugerido(pedidos){
  return [...(pedidos||[])].sort((a,b)=>{
    const ba=bairroDe(a.endereco),bb=bairroDe(b.endereco);
    if(ba!==bb)return ba.localeCompare(bb,'pt-BR');
    return new Date(a.criado)-new Date(b.criado);});}
// valor que o motoboy precisa cobrar na porta (o que ainda não foi pago)
function valorCobrarPedido(p){
  const pago=(p.pagamentos||[]).reduce((s,x)=>s+(x.valor||0),0);
  return arred(Math.max((p.total||0)-pago,0));}
function estimativaRota(paradas,pedidosPorId){
  const n=(paradas||[]).length;
  const bairros=new Set((paradas||[]).map(par=>{
    const p=pedidosPorId[par.pedidoId];return bairroDe(p?p.endereco:'');})).size;
  if(!n)return {km:0,min:0,bairros:0};
  return {km:arred(2+n*1.8+Math.max(bairros-1,0)*0.9),
    min:Math.round(8+n*9+Math.max(bairros-1,0)*3),bairros};}
function resumoRota(rota,pedidosPorId,motoboy){
  const paradas=rota.paradas||[];
  let entregues=0,ocorrencias=0,retornos=0,taxas=0,cobrarTotal=0,cobrarEntregues=0;
  paradas.forEach(par=>{
    const p=pedidosPorId[par.pedidoId];if(!p)return;
    if(par.status==='entregue'){entregues++;cobrarEntregues=arred(cobrarEntregues+valorCobrarPedido(p));}
    if(par.status==='ocorrencia')ocorrencias++;
    if(par.status==='retorno')retornos++;
    if(par.status!=='retorno')taxas=arred(taxas+(p.taxaEntrega||(motoboy?motoboy.taxaPadrao:0)||0));
    cobrarTotal=arred(cobrarTotal+valorCobrarPedido(p));});
  const pendentes=paradas.filter(x=>x.status==='pendente').length;
  const est=estimativaRota(paradas,pedidosPorId);
  return {entregas:paradas.length,entregues,pendentes,ocorrencias,retornos,taxas,
    cobrarTotal,cobrarEntregues,
    // acerto: dinheiro/valores que o motoboy traz de volta das entregas feitas;
    // líquido desconta as taxas devidas a ele
    acerto:cobrarEntregues,liquido:arred(cobrarEntregues-taxas),
    km:est.km,min:est.min,bairros:est.bairros};}
function linkRotaMaps(enderecos,origem){
  const dest=(enderecos||[]).map(e=>String(e||'').trim()).filter(Boolean);
  if(!dest.length)return '';
  const o=encodeURIComponent(origem||'Rua Tuiuti, 2083 - Centro, Santa Maria - RS');
  const ultimo=encodeURIComponent(dest[dest.length-1]+', Santa Maria - RS');
  const meio=dest.slice(0,-1).map(e=>encodeURIComponent(e+', Santa Maria - RS')).join('|');
  return 'https://www.google.com/maps/dir/?api=1&origin='+o+'&destination='+ultimo
    +(meio?'&waypoints='+meio:'')+'&travelmode=driving';}
function canalMonitor(canal){
  if(canal==='iFood')return {rotulo:'iFood',sub:'entrega parceira',cor:'#ea1d2c',texto:'#fff'};
  if(canal==='99Food')return {rotulo:'99Food',sub:'entrega parceira',cor:'#ffcc00',texto:'#1c2420'};
  if(canal==='Keeta')return {rotulo:'Keeta',sub:'entrega parceira',cor:'#00b14f',texto:'#fff'};
  return {rotulo:'PEDIDO PRÓPRIO',sub:canal,cor:'#c9a227',texto:'#06231a'};}
function primeiroNome(nome){return String(nome||'').replace(/\(demo\)/i,'').trim().split(/\s+/)[0]||'Cliente';}
function nivelEspera(min,alertaMin){
  const a=alertaMin||15;
  return min>=a*1.6?'critico':min>=a?'atencao':'ok';}
// fila da TV: FIFO por criação (prontos por hora em que ficaram prontos)
function filaMonitorTV(pedidos,cfg,agoraMs){
  cfg=cfg||{};const canais=cfg.canais||{};
  const visivel=p=>canais[p.canal]!==false;
  const fifo=(a,b)=>new Date(a.criado)-new Date(b.criado);
  const lista=(pedidos||[]).filter(visivel);
  const preparando=lista.filter(p=>['novo','preparando'].includes(p.status)).sort(fifo);
  const pronto=lista.filter(p=>p.status==='pronto')
    .sort((a,b)=>new Date(a.prontoEm||a.criado)-new Date(b.prontoEm||b.criado));
  const saiu=lista.filter(p=>p.status==='saiu')
    .sort((a,b)=>new Date(a.saiuEm||a.criado)-new Date(b.saiuEm||b.criado));
  const limite=(cfg.minutosEntregue??10)*60000;
  const entregues=lista.filter(p=>p.status==='entregue'&&p.entregueEm
    &&agoraMs-new Date(p.entregueEm).getTime()<=limite)
    .sort((a,b)=>new Date(b.entregueEm)-new Date(a.entregueEm));
  return {preparando,pronto,saiu,entregues};}
// === fim lógica pura rotas e TV ===

const ROTULO_ROTA={montando:'MONTANDO',saiu:'SAIU',entregando:'ENTREGANDO',
  concluida:'CONCLUÍDA',cancelada:'CANCELADA'};
const pedidoPorId=id=>DB.pedidos.find(p=>p.id===id);
const motoboyPorId=id=>DB.motoboys.find(m=>m.id===id);
const pedidosMapa=()=>Object.fromEntries(DB.pedidos.map(p=>[p.id,p]));
const rotaAtivaDoPedido=pedidoId=>(DB.rotas||[]).find(r=>
  ['montando','saiu','entregando'].includes(r.status)
  &&r.paradas.some(par=>par.pedidoId===pedidoId&&par.status==='pendente'));
const enderecoPedido=p=>p.endereco||(p.clienteId?clientePorId(p.clienteId)?.endereco:'')||'';
const telefonePedido=p=>p.telefone||(p.clienteId?clientePorId(p.clienteId)?.telefone:'')||'';

let rotaSelMotoboy='',rotaSelPedidos={},rotaVisaoMoto='',rotaArrastando=null;
function pedidosParaRota(){
  return DB.pedidos.filter(p=>p.tipo==='delivery'
    &&['pronto','preparando'].includes(p.status)&&!rotaAtivaDoPedido(p.id))
    .sort((a,b)=>new Date(a.criado)-new Date(b.criado));}
function criarRota(){
  const motoboy=motoboyPorId(rotaSelMotoboy)
    ||DB.motoboys.find(m=>m.ativo);
  if(!motoboy){toast('Cadastre/ative um motoboy em Entregas primeiro');return;}
  const escolhidos=pedidosParaRota().filter(p=>rotaSelPedidos[p.id]);
  if(!escolhidos.length){toast('Selecione ao menos um pedido para a rota');return;}
  const ordenados=ordenarParadasSugerido(escolhidos.map(p=>
    ({...p,endereco:enderecoPedido(p)})));
  const rota={id:'rota-'+(++seq),numero:(DB.rotas||[]).length+1,motoboyId:motoboy.id,
    status:'montando',criadaEm:agora(),saiuEm:null,concluidaEm:null,acertoRecebido:false,
    paradas:ordenados.map(p=>({pedidoId:p.id,status:'pendente',ocorrencia:'',entregueEm:null}))};
  ordenados.forEach(p=>{const real=pedidoPorId(p.id);
    real.motoboyId=motoboy.id;if(!real.taxaEntrega)real.taxaEntrega=motoboy.taxaPadrao;});
  DB.rotas.unshift(rota);rotaSelPedidos={};salvar();
  toast('Rota #'+rota.numero+' montada para '+motoboy.nome+' com '+rota.paradas.length
    +' parada(s), ordenada por bairro');render();}
function moverParada(rotaId,idx,dir){
  const r=DB.rotas.find(x=>x.id===rotaId);if(!r)return;
  const j=idx+dir;if(j<0||j>=r.paradas.length)return;
  [r.paradas[idx],r.paradas[j]]=[r.paradas[j],r.paradas[idx]];
  salvar();render();}
function soltarParada(ev,rotaId,idx){
  ev.preventDefault();ev.currentTarget.classList.remove('drop-ativo');
  const r=DB.rotas.find(x=>x.id===rotaId);
  if(!r||!rotaArrastando||rotaArrastando.rotaId!==rotaId)return;
  const de=rotaArrastando.idx;rotaArrastando=null;
  if(de===idx)return;
  const [par]=r.paradas.splice(de,1);r.paradas.splice(idx,0,par);
  salvar();render();}
function iniciarRota(rotaId){
  const r=DB.rotas.find(x=>x.id===rotaId);if(!r)return;
  r.status='entregando';r.saiuEm=agora();
  r.paradas.forEach(par=>{const p=pedidoPorId(par.pedidoId);
    if(p&&par.status==='pendente'&&p.status!=='entregue'){
      p.status='saiu';p.saiuEm=p.saiuEm||agora();registrarAtrasosPedido(p);}});
  salvar();toast('Rota #'+r.numero+' saiu para entrega');render();}
function paradaEntregue(rotaId,pedidoId){
  const r=DB.rotas.find(x=>x.id===rotaId);if(!r)return;
  const par=r.paradas.find(x=>x.pedidoId===pedidoId);const p=pedidoPorId(pedidoId);
  if(par){par.status='entregue';par.entregueEm=agora();}
  if(p){p.status='entregue';p.entregueEm=agora();registrarAtrasosPedido(p);}
  finalizarRotaSeCompleta(r);salvar();
  toast('Pedido #'+pedidoId+' entregue');render();}
function paradaOcorrencia(rotaId,pedidoId,tipo){
  const r=DB.rotas.find(x=>x.id===rotaId);if(!r)return;
  const par=r.paradas.find(x=>x.pedidoId===pedidoId);const p=pedidoPorId(pedidoId);
  const motivo=prompt(tipo==='retorno'
    ?'Motivo do retorno (cliente ausente, endereço errado…):'
    :'Descreva a ocorrência:');
  if(motivo===null)return;
  if(par){par.status=tipo;par.ocorrencia=motivo.trim();}
  if(p&&tipo==='retorno'){p.status='pronto';p.saiuEm=null;
    p.obs=((p.obs?p.obs+' · ':'')+'Retornou da rota: '+(motivo.trim()||'sem motivo'));}
  finalizarRotaSeCompleta(r);salvar();
  toast(tipo==='retorno'?'Pedido #'+pedidoId+' retornou para a loja'
    :'Ocorrência registrada no pedido #'+pedidoId);render();}
function finalizarRotaSeCompleta(r){
  if(['saiu','entregando'].includes(r.status)
    &&r.paradas.every(par=>par.status!=='pendente')){
    r.status='concluida';r.concluidaEm=agora();}}
function cancelarRota(rotaId){
  const r=DB.rotas.find(x=>x.id===rotaId);if(!r)return;
  if(!confirm('Cancelar a rota #'+r.numero+'? Os pedidos voltam para a fila.'))return;
  r.status='cancelada';r.concluidaEm=agora();salvar();render();}
function registrarAcerto(rotaId){
  const r=DB.rotas.find(x=>x.id===rotaId);if(!r)return;
  r.acertoRecebido=!r.acertoRecebido;salvar();
  toast(r.acertoRecebido?'Acerto da rota #'+r.numero+' recebido':'Acerto reaberto');render();}
function exportarRotasCSV(){
  const mapa=pedidosMapa();
  baixarCSV('rotas-seu-burguer.csv',
    [['Rota','Motoboy','Status','Criada em','Entregas','Entregues','Ocorrências','Retornos',
      'Km estimado','Taxas (R$)','A cobrar total (R$)','Acerto a receber (R$)','Líquido (R$)','Acerto recebido'],
    ...(DB.rotas||[]).map(r=>{const res=resumoRota(r,mapa,motoboyPorId(r.motoboyId));
      const num=v=>v.toFixed(2).replace('.',',');
      return [r.numero,motoboyPorId(r.motoboyId)?.nome||'',ROTULO_ROTA[r.status]||r.status,
        new Date(r.criadaEm).toLocaleString('pt-BR'),res.entregas,res.entregues,
        res.ocorrencias,res.retornos,String(res.km).replace('.',','),num(res.taxas),
        num(res.cobrarTotal),num(res.acerto),num(res.liquido),r.acertoRecebido?'sim':'não'];})]);}

function paradaHTML(r,par,idx,atual){
  const p=pedidoPorId(par.pedidoId);if(!p)return '';
  const cobrar=valorCobrarPedido(p);
  const tel=soDigitos(telefonePedido(p));
  const end=enderecoPedido(p);
  const resolvida=par.status!=='pendente';
  return `<div class="parada ${resolvida?'parada-ok':''} ${atual?'parada-atual':''}"
    draggable="${!resolvida}" ondragstart="rotaArrastando={rotaId:'${r.id}',idx:${idx}}"
    ondragover="event.preventDefault();this.classList.add('drop-ativo')"
    ondragleave="this.classList.remove('drop-ativo')"
    ondrop="soltarParada(event,'${r.id}',${idx})">
    <div class="parada-num">${resolvida?(par.status==='entregue'?'✓':par.status==='retorno'?'↩':'!'):idx+1}</div>
    <div class="parada-info">
      <strong>#${p.numeroCanal||p.id} · ${esc(p.cliente)}</strong> ${canalBadge(p.canal)} ${seloAtraso(p)}
      ${atual?'<span class="badge st-saiu">PARADA ATUAL</span>':''}
      <div class="small">${esc(end||'Endereço não informado')} · <strong>${esc(bairroDe(end))}</strong></div>
      <div class="small muted">${tel?esc(telefonePedido(p))+' · ':''}há ${minutosDesde(p.criado)} min
        · ${p.itens.map(i=>i.q+'x '+esc(prod(i.pid).nome)).join(', ')}</div>
      <div class="small">${cobrar>0
        ?'<strong class="alerta">Cobrar '+fmt(cobrar)+'</strong> ('+esc(p.pagamento||'na entrega')+')'
        :'<span class="ok">Já pago</span> ('+esc(p.pagamento||'')+')'}
        · taxa ${fmt(p.taxaEntrega||0)}</div>
      ${par.ocorrencia?'<div class="small alerta">'+esc(par.ocorrencia)+'</div>':''}
    </div>
    <div class="parada-acoes">
      ${!resolvida?`<button class="btn btn-sm" onclick="moverParada('${r.id}',${idx},-1)" aria-label="Subir parada">↑</button>
      <button class="btn btn-sm" onclick="moverParada('${r.id}',${idx},1)" aria-label="Descer parada">↓</button>`:''}
      ${tel?`<a class="btn btn-sm" href="tel:+55${tel}">Ligar</a>
      <a class="btn btn-sm" target="_blank" rel="noopener" href="https://wa.me/55${tel}">WhatsApp</a>`:''}
      ${end?`<a class="btn btn-sm" target="_blank" rel="noopener"
        href="${linkRotaMaps([end])}">Navegar</a>`:''}
      ${!resolvida&&r.status!=='montando'?`
      <button class="btn btn-sm btn-gold" onclick="paradaEntregue('${r.id}',${p.id})">Entregue ✓</button>
      <button class="btn btn-sm" onclick="paradaOcorrencia('${r.id}',${p.id},'ocorrencia')">Ocorrência</button>
      <button class="btn btn-sm" onclick="paradaOcorrencia('${r.id}',${p.id},'retorno')">Retorno</button>`:''}
    </div></div>`;}
function rotaCardHTML(r){
  const moto=motoboyPorId(r.motoboyId);
  const res=resumoRota(r,pedidosMapa(),moto);
  const idxAtual=r.paradas.findIndex(par=>par.status==='pendente');
  const enderecos=r.paradas.filter(par=>par.status==='pendente')
    .map(par=>enderecoPedido(pedidoPorId(par.pedidoId)||{}));
  return `<div class="card rota-card">
    <div class="rota-topo">
      <h3 style="margin:0">Rota #${r.numero} · ${esc(moto?moto.nome:'sem motoboy')}</h3>
      <span class="badge rota-st-${r.status}">${ROTULO_ROTA[r.status]||r.status}</span>
    </div>
    <p class="small muted">${res.entregas} entrega(s) · ${res.entregues} entregue(s)
      · ${res.pendentes} pendente(s) · ~${String(res.km).replace('.',',')} km · ~${res.min} min
      · ${res.bairros} bairro(s) · taxas ${fmt(res.taxas)}</p>
    <div class="rota-mapa" aria-label="Ordem das paradas">
      <span class="rota-ponto rota-loja">🏠 Loja</span>
      ${r.paradas.map((par,i)=>{const p=pedidoPorId(par.pedidoId);
        return '<span class="rota-seta">→</span><span class="rota-ponto '+(par.status==='entregue'?'rota-ponto-ok':'')+'">'
          +(i+1)+'. '+esc(bairroDe(p?enderecoPedido(p):''))+'</span>';}).join('')}
    </div>
    ${r.paradas.map((par,i)=>paradaHTML(r,par,i,
      ['saiu','entregando'].includes(r.status)&&i===idxAtual)).join('')}
    <div class="rota-resumo">
      <span>A cobrar na rota: <strong>${fmt(res.cobrarTotal)}</strong></span>
      <span>Acerto do motoboy (entregues): <strong>${fmt(res.acerto)}</strong></span>
      <span>Taxas devidas: <strong>${fmt(res.taxas)}</strong></span>
      <span>Líquido: <strong>${fmt(res.liquido)}</strong></span>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
      ${r.status==='montando'?`<button class="btn btn-gold" onclick="iniciarRota('${r.id}')">Saiu para entrega →</button>
        <button class="btn btn-danger" onclick="cancelarRota('${r.id}')">Cancelar rota</button>`:''}
      ${enderecos.length?`<a class="btn" target="_blank" rel="noopener"
        href="${linkRotaMaps(enderecos)}">Abrir rota no Google Maps</a>`:''}
      ${r.status==='concluida'?`<button class="btn ${r.acertoRecebido?'':'btn-gold'}"
        onclick="registrarAcerto('${r.id}')">${r.acertoRecebido?'✓ Acerto recebido (desfazer)':'Registrar acerto recebido'}</button>`:''}
    </div></div>`;}
function telaRotas(){
  const disponiveis=pedidosParaRota();
  const ativas=(DB.rotas||[]).filter(r=>['montando','saiu','entregando'].includes(r.status));
  const historico=(DB.rotas||[]).filter(r=>['concluida','cancelada'].includes(r.status));
  const porBairro={};
  disponiveis.forEach(p=>{const b=bairroDe(enderecoPedido(p));
    (porBairro[b]=porBairro[b]||[]).push(p);});
  if(!rotaSelMotoboy)rotaSelMotoboy=DB.motoboys.find(m=>m.ativo)?.id||'';
  if(!rotaVisaoMoto)rotaVisaoMoto=rotaSelMotoboy;
  const rotasDoMoto=ativas.filter(r=>r.motoboyId===rotaVisaoMoto);
  app().innerHTML=head('Rotas de entrega',
    'Monte a rota por motoboy, ordene as paradas e acompanhe o acerto (demonstração)',
    `<button class="btn" onclick="exportarRotasCSV()">Exportar relatório CSV</button>
     <button class="btn" onclick="ir('monitor')">Monitor TV</button>`)
  +`<div class="grid">
    ${kpiCard(disponiveis.length,'Pedidos prontos p/ rota')}
    ${kpiCard(ativas.length,'Rotas em andamento')}
    ${kpiCard((DB.rotas||[]).filter(r=>r.status==='concluida').length,'Rotas concluídas')}
    ${kpiCard(fmt((DB.rotas||[]).filter(r=>r.status==='concluida'&&!r.acertoRecebido)
      .reduce((s,r)=>s+resumoRota(r,pedidosMapa(),motoboyPorId(r.motoboyId)).acerto,0)),
      'Acerto a receber dos motoboys')}
  </div>
  <h2>Montar nova rota</h2>
  <div class="card">
    <div class="toolbar" style="margin:0 0 10px">
      <label style="margin:0">Motoboy
        <select onchange="rotaSelMotoboy=this.value;render()" aria-label="Motoboy da rota">
        ${DB.motoboys.filter(m=>m.ativo).map(m=>`<option value="${m.id}"
          ${rotaSelMotoboy===m.id?'selected':''}>${esc(m.nome)} · taxa ${fmt(m.taxaPadrao)}</option>`).join('')}
        </select></label>
      <button class="btn btn-sm" onclick="disponiveisSelecionarTodos()">Selecionar todos</button>
      <button class="btn btn-gold" onclick="criarRota()">Criar rota com selecionados</button>
    </div>
    ${disponiveis.length?Object.entries(porBairro).map(([bairro,ps])=>`
      <h3 style="margin:14px 0 6px">📍 ${esc(bairro)} <span class="muted small">(${ps.length})</span></h3>
      ${ps.map(p=>{const cobrar=valorCobrarPedido(p);return `
      <label class="linha" style="cursor:pointer;align-items:flex-start">
        <span><input type="checkbox" style="width:auto" ${rotaSelPedidos[p.id]?'checked':''}
          onchange="rotaSelPedidos[${p.id}]=this.checked">
          <strong>#${p.numeroCanal||p.id} · ${esc(p.cliente)}</strong> ${canalBadge(p.canal)}
          ${statusBadge(p.status)}<br>
          <span class="small muted">${esc(enderecoPedido(p)||'Endereço não informado')}
          · há ${minutosDesde(p.criado)} min</span></span>
        <span style="text-align:right"><strong>${fmt(p.total)}</strong><br>
          <span class="small ${cobrar>0?'alerta':'ok'}">${cobrar>0?'cobrar '+fmt(cobrar):'já pago'}</span></span>
      </label>`;}).join('')}`).join('')
      :'<p class="muted">Nenhum pedido delivery pronto aguardando rota. Pedidos prontos aparecem aqui automaticamente.</p>'}
    <p class="small muted">A ordem sugerida agrupa por bairro; depois dá pra arrastar as paradas ou usar ↑ ↓.
    Distância/tempo são estimativas simples — a navegação real abre no Google Maps.</p>
  </div>
  <h2>Rotas em andamento</h2>
  ${ativas.length?ativas.map(rotaCardHTML).join('')
    :'<div class="card empty">Nenhuma rota em andamento.</div>'}
  <h2>Visão do motoboy (celular)</h2>
  <div class="card">
    <div class="toolbar" style="margin:0 0 10px"><label style="margin:0">Motoboy
      <select onchange="rotaVisaoMoto=this.value;render()" aria-label="Motoboy da visão mobile">
      ${DB.motoboys.filter(m=>m.ativo).map(m=>`<option value="${m.id}"
        ${rotaVisaoMoto===m.id?'selected':''}>${esc(m.nome)}</option>`).join('')}
      </select></label></div>
    ${rotasDoMoto.length?rotasDoMoto.map(r=>{
      const idxAtual=r.paradas.findIndex(par=>par.status==='pendente');
      return `<h3>Rota #${r.numero} · ${ROTULO_ROTA[r.status]}</h3>`
        +r.paradas.map((par,i)=>paradaHTML(r,par,i,i===idxAtual)).join('');}).join('')
      :'<p class="muted">Este motoboy não tem rota ativa agora.</p>'}
  </div>
  <h2>Atrasos de hoje: casa x tele</h2>
  <div class="card">${relatorioAtrasosHTML()}
    <h3 style="margin-top:16px">Tempos-alvo por etapa</h3>${atrasosConfigHTML()}</div>
  <h2>Histórico e acertos</h2>
  ${historico.length?historico.map(rotaCardHTML).join('')
    :'<div class="card empty">Nenhuma rota concluída ainda.</div>'}`;}
function disponiveisSelecionarTodos(){
  pedidosParaRota().forEach(p=>rotaSelPedidos[p.id]=true);render();}

// ---------- monitor TV (sala de espera dos motoboys) ----------
let tvAberto=false,tvTimer=null,tvProntosConhecidos=null,tvConhecidos=null;
function cfgTV(){return DB.monitorTV;}
function entrarMonitorTV(){
  tvAberto=true;tvProntosConhecidos=null;tvConhecidos=null;
  renderMonitorTV();
  clearInterval(tvTimer);
  tvTimer=setInterval(()=>{if(tvAberto)renderMonitorTV();},5000);
  document.addEventListener('keydown',tvTecla);
  const el=document.getElementById('overlay-tv');
  if(el&&el.requestFullscreen)el.requestFullscreen().catch(()=>{});}
function sairMonitorTV(){
  const pin=prompt('PIN para sair do monitor TV:');
  if(pin===null)return;
  if(pin!==String(cfgTV().pin||'1234')){alert('PIN incorreto.');return;}
  fecharMonitorTV();}
function fecharMonitorTV(){
  tvAberto=false;clearInterval(tvTimer);
  document.removeEventListener('keydown',tvTecla);
  if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
  document.getElementById('overlay-tv')?.remove();render();}
function tvTecla(e){if(e.key==='Escape'&&tvAberto)sairMonitorTV();}
function bipTV(){
  try{const ctx=new (window.AudioContext||window.webkitAudioContext)();
    const o=ctx.createOscillator(),g=ctx.createGain();
    o.connect(g);g.connect(ctx.destination);
    o.frequency.value=880;g.gain.value=0.12;
    o.start();g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+0.6);
    o.stop(ctx.currentTime+0.65);}catch(e){}}
function tvCardHTML(p,coluna,anim){
  const cfg=cfgTV(),cm=canalMonitor(p.canal);
  const min=minutosDesde(p.criado);
  const nivel=nivelEspera(min,cfg.alertaMin);
  const numero=p.numeroCanal||p.id;
  const statusTxt={novo:'AGUARDANDO',preparando:'PREPARANDO',pronto:'PRONTO',
    saiu:'SAIU',entregue:'ENTREGUE'}[p.status]||p.status;
  const atraso=avaliarAtraso(p,DB.atrasosCfg,Date.now());
  return `<article class="tv-card tv-${coluna}${anim?' '+anim:''} ${atraso?'tv-atraso-'+atraso.responsavel:nivel==='critico'?'tv-critico':nivel==='atencao'?'tv-atencao':''}">
    <div class="tv-numero">#${numero}</div>
    <div class="tv-canal" style="background:${cm.cor};color:${cm.texto}">${cm.rotulo}
      ${cm.sub&&cm.rotulo==='PEDIDO PRÓPRIO'?'<small>'+esc(cm.sub)+'</small>':''}</div>
    ${cfg.mostrarNome?'<div class="tv-cliente">'+esc(primeiroNome(p.cliente))+'</div>':''}
    ${atraso?'<div class="tv-atraso-selo tv-atraso-selo-'+atraso.responsavel+'">⏰ '+atraso.rotulo+' · '+esc(atraso.etapa)+'</div>':''}
    <div class="tv-meta"><span class="tv-status">${statusTxt}</span>
      <span class="tv-espera">⏱ ${min} min</span>
      ${p.senha?'<span class="tv-senha">Senha '+esc(p.senha)+'</span>':''}
      ${p.tipo==='delivery'?'<span>🛵 delivery</span>':p.tipo==='retirada'?'<span>🛍️ retirada</span>':'<span>🍽️ balcão/mesa</span>'}
    </div></article>`;}
function renderMonitorTV(){
  if(!tvAberto)return;
  let el=document.getElementById('overlay-tv');
  if(!el){el=document.createElement('div');el.id='overlay-tv';document.body.appendChild(el);}
  const cfg=cfgTV();
  const fila=filaMonitorTV(DB.pedidos,cfg,Date.now());
  const prontosAgora=new Set(fila.pronto.map(p=>p.id));
  if(tvProntosConhecidos&&cfg.som
    &&[...prontosAgora].some(id=>!tvProntosConhecidos.has(id)))bipTV();
  const primeiraVez=!tvConhecidos;
  const animDe=(p,classe)=>{
    if(primeiraVez)return '';
    if(classe==='pronto'&&!tvConhecidos.pronto.has(p.id))return 'tv-ficou-pronto';
    if(!tvConhecidos.todos.has(p.id))return 'tv-novo';
    return '';};
  tvConhecidos={pronto:prontosAgora,
    todos:new Set([...fila.preparando,...fila.pronto,...fila.saiu].map(p=>p.id))};
  tvProntosConhecidos=prontosAgora;
  const col=(titulo,lista,classe)=>`<section class="tv-col ${classe}">
    <header>${titulo}<span>${lista.length}</span></header>
    <div class="tv-lista">${lista.length?lista.map(p=>tvCardHTML(p,classe,animDe(p,classe))).join('')
      :'<div class="tv-vazio">—</div>'}</div></section>`;
  el.innerHTML=`<div class="tv-wrap">
    <header class="tv-topo">
      <div class="tv-marca">🎩🍔 <strong>Seu Burguer</strong>
        <small>Você merece o extraordinário</small></div>
      <div class="tv-relogio">${new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}
        <small>${new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'2-digit'})}</small></div>
      <button class="tv-sair" onclick="sairMonitorTV()" aria-label="Sair do monitor (PIN)">⚙</button>
    </header>
    <div class="tv-colunas">
      ${col('🍳 PREPARANDO',fila.preparando,'preparando')}
      ${col('✅ PRONTO PARA RETIRADA',fila.pronto,'pronto')}
      ${col('🛵 SAIU PARA ENTREGA',fila.saiu,'saiu')}
    </div>
    ${fila.entregues.length?`<footer class="tv-entregues">
      <strong>Entregues agora:</strong>
      ${fila.entregues.map(p=>'<span class="tv-entregue-item">#'+(p.numeroCanal||p.id)
        +' · '+canalMonitor(p.canal).rotulo
        +(cfg.mostrarNome?' · '+esc(primeiroNome(p.cliente)):'')+'</span>').join('')}
    </footer>`:''}
  </div>`;}
function telaMonitor(){
  const cfg=cfgTV();
  const fila=filaMonitorTV(DB.pedidos,cfg,Date.now());
  app().innerHTML=head('Monitor TV · sala de espera',
    'Tela para TV/monitor dos motoboys: pedidos em ordem de saída, número e canal bem grandes',
    `<button class="btn btn-gold btn-lg" onclick="entrarMonitorTV()">▶ Abrir monitor em tela cheia</button>`)
  +`<div class="grid">
    ${kpiCard(fila.preparando.length,'Preparando')}
    ${kpiCard(fila.pronto.length,'Prontos p/ retirada')}
    ${kpiCard(fila.saiu.length,'Saíram p/ entrega')}
    ${kpiCard(fila.entregues.length,'Entregues (janela atual)')}
  </div>
  <div class="card" style="margin-top:16px"><h3>Configurações do monitor</h3>
    <p class="small muted">Canais exibidos na TV:</p>
    <div class="chips">${CANAIS.map(c=>`<button class="chip ${cfg.canais[c]!==false?'ativo':''}"
      onclick="cfgTV().canais['${c}']=cfgTV().canais['${c}']===false;salvar();render()">${c}</button>`).join('')}</div>
    <div class="switch-row"><div><strong>Mostrar primeiro nome do cliente</strong>
      <div class="small muted">Desligado mostra só número e canal</div></div>
      <label class="switch"><input type="checkbox" ${cfg.mostrarNome?'checked':''}
        onchange="cfgTV().mostrarNome=this.checked;salvar();render()"><span></span></label></div>
    <div class="switch-row"><div><strong>Aviso sonoro ao ficar pronto</strong>
      <div class="small muted">Bip quando um pedido entra em PRONTO PARA RETIRADA</div></div>
      <label class="switch"><input type="checkbox" ${cfg.som?'checked':''}
        onchange="cfgTV().som=this.checked;salvar();render()"><span></span></label></div>
    <div class="form-grid">
      <label>Alerta de espera a partir de (min)
        <input type="number" min="1" max="120" value="${cfg.alertaMin}"
          onchange="cfgTV().alertaMin=Math.max(1,+this.value||15);salvar();render()"></label>
      <label>Manter entregues na faixa inferior por (min)
        <input type="number" min="0" max="120" value="${cfg.minutosEntregue}"
          onchange="cfgTV().minutosEntregue=Math.max(0,+this.value||0);salvar();render()"></label>
      <label>PIN para sair do monitor (demo)
        <input value="${esc(cfg.pin)}" onchange="cfgTV().pin=this.value;salvar();toast('PIN do monitor salvo')"></label>
    </div>
    <h3 style="margin-top:16px">Tempos-alvo de atraso (casa x tele)</h3>${atrasosConfigHTML()}
    <p class="small muted">A tela atualiza sozinha a cada 5 segundos e segue a ordem de saída (FIFO):
    quem pediu primeiro aparece primeiro. Apps aparecem como iFood, 99Food ou Keeta;
    cardápio digital, WhatsApp, balcão e totem aparecem como <strong>PEDIDO PRÓPRIO</strong>.
    Para sair do monitor, tecla Esc ou botão ⚙ + PIN.</p>
  </div>
  <h2>Prévia da fila (ordem de saída)</h2>
  <div class="card">
    ${[['Preparando',fila.preparando],['Pronto para retirada',fila.pronto],['Saiu para entrega',fila.saiu]]
      .map(([t,lista])=>`<h3 style="margin-top:12px">${t} (${lista.length})</h3>`
        +(lista.length?lista.map(p=>`<div class="linha">
          <span><strong>#${p.numeroCanal||p.id}</strong> ${canalBadge(p.canal)}
          ${esc(p.cliente)}${p.senha?' · senha '+esc(p.senha):''}</span>
          <span class="small muted">há ${minutosDesde(p.criado)} min · ${p.tipo}</span></div>`).join('')
          :'<p class="muted small">Nenhum pedido.</p>')).join('')}
  </div>`;}


// ---------- início ----------
(function(){
  if(abrirMesaPorHash())return;
  try{const u=JSON.parse(sessionStorage.getItem('sb-user'));
    if(u){entrar(u.nome,u.perfil);return;}}catch(e){}
  document.getElementById('login').hidden=false;
})();
