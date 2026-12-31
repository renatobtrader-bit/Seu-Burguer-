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
function painelSenhasPadrao(){return {mostrarNome:true,som:true,pin:'1234',minutosNaTela:15,mostrarMesas:true};}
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
// === lógica pura: usuários, cargos, permissões e hierarquia (testada em Node) ===
// Renato é o Super Admin (nível 100, acessa tudo e não pode ser rebaixado/
// excluído). Os demais cargos têm nível de hierarquia e uma matriz de
// permissões editável. Ninguém cria/edita usuário ou cargo de nível igual ou
// acima do seu — só o Super Admin. Login real (senha com hash, sessão no
// servidor) exige backend; aqui é demonstração com PIN local.
const PERMISSOES=[
 ['Operação',[['ver.dashboard','Ver dashboard'],['ver.pedidos','Ver pedidos (kanban)'],
   ['pedidos.criar','Criar pedidos'],['pedidos.cancelar','Cancelar pedido'],
   ['pedidos.desconto','Aprovar desconto acima do limite'],['ver.kds','Ver cozinha · KDS'],
   ['ver.receituario','Ver receituário'],['receituario.editar','Editar receituário/ficha técnica'],
   ['ver.salao','Ver salão · mesas'],['ver.garcom','Ver tela do garçom (minhas mesas)'],
   ['ver.garcons','Ver garçons'],['garcons.editar','Editar garçons/comissões'],
   ['ver.pdv','Ver caixa / PDV'],['caixa.operar','Operar caixa (abrir/fechar/suprimento)'],
   ['caixa.sangria','Fazer sangria'],['ver.entregas','Ver entregas · motoboys'],
   ['ver.rotas','Ver rotas de entrega'],['rotas.editar','Montar/editar rotas'],
   ['ver.monitor','Ver monitor TV'],['ver.checklists','Ver checklists'],
   ['checklists.executar','Executar checklists'],['checklists.modelos','Criar/editar modelos de checklist'],
   ['checklists.relatorios','Ver relatório de conformidade dos checklists'],
   ['ver.assinatura','Ver assinatura/plano da empresa'],['plataforma.ver','Painel do dono do SaaS (todas as empresas)']]],
 ['Vendas',[['ver.cardapio','Ver cardápio digital'],['ver.clientes','Ver clientes'],
   ['clientes.editar','Editar clientes'],['ver.promocoes','Ver promoções e cupons'],
   ['promocoes.editar','Editar promoções/cupons'],['ver.fidelidade','Ver fidelidade'],
   ['ver.bot','Ver bot WhatsApp']]],
 ['Gestão',[['ver.estoque','Ver estoque'],['estoque.ajustar','Ajustar estoque / inventário'],
   ['ver.insumos','Ver insumos'],['insumos.editar','Editar insumos/custos'],
   ['ver.inventario','Ver inventário'],['ver.baixas','Ver baixas e perdas'],
   ['baixas.lancar','Lançar baixa/perda/brinde'],['ver.dre','Ver DRE (resultado completo)'],
   ['ver.financeiro','Ver financeiro'],['ver.importacao','Ver importação em massa'],
   ['importacao.executar','Importar XML/planilha'],['ver.precos','Ver preços por canal'],
   ['precos.editar','Editar preços'],['ver.custos','Ver custos & CMV'],
   ['ver.contas','Ver contas a pagar/receber'],['contas.editar','Editar contas'],
   ['ver.config','Ver configurações'],['config.editar','Editar configurações da loja']]],
 ['Acessos',[['usuarios.ver','Ver usuários'],['usuarios.editar','Criar/editar usuários'],
   ['cargos.editar','Criar/editar cargos e permissões'],['auditoria.ver','Ver auditoria']]]];
const TODAS_PERMISSOES=PERMISSOES.flatMap(([,itens])=>itens.map(([id])=>id));
// tela -> permissão de visualização (menu e bloqueio de tela)
const PERMISSAO_TELA={dashboard:'ver.dashboard',pedidos:'ver.pedidos',kds:'ver.kds',
  receituario:'ver.receituario',salao:'ver.salao',garcom:'ver.garcom',garcons:'ver.garcons',
  pdv:'ver.pdv',entregas:'ver.entregas',rotas:'ver.rotas',monitor:'ver.monitor',senhas:'ver.monitor',
  cardapio:'ver.cardapio',clientes:'ver.clientes',promocoes:'ver.promocoes',
  fidelidade:'ver.fidelidade',bot:'ver.bot',estoque:'ver.estoque',insumos:'ver.insumos',
  inventario:'ver.inventario',baixas:'ver.baixas',dre:'ver.dre',importacao:'ver.importacao',
  precos:'ver.precos',custos:'ver.custos',contas:'ver.contas',financeiro:'ver.financeiro',
  config:'ver.config',usuarios:'usuarios.ver',checklists:'ver.checklists',assinatura:'ver.assinatura',plataforma:'plataforma.ver'};
const permsDe=lista=>Object.fromEntries(TODAS_PERMISSOES.map(id=>[id,lista.includes(id)]));
function cargosPadrao(){return [
 {id:'super-admin',nome:'Super Admin',nivel:100,sistema:true,limiteDescontoPct:100,
  descricao:'Renato, dono da casa: acessa tudo, sem exceção.',
  perms:permsDe(TODAS_PERMISSOES)},
 {id:'gerente',nome:'Gerente',nivel:80,sistema:true,limiteDescontoPct:20,
  descricao:'Quase tudo: operação, equipe abaixo dele e DRE. Não altera o Super Admin nem cargos acima dele.',
  perms:permsDe(TODAS_PERMISSOES.filter(id=>id!=='config.editar'&&id!=='plataforma.ver'))},
 {id:'caixa',nome:'Caixa',nivel:60,sistema:true,limiteDescontoPct:10,
  descricao:'PDV, caixa, pedidos, clientes e ajuste de estoque. Sem DRE/financeiro completo.',
  perms:permsDe(['ver.dashboard','ver.pedidos','pedidos.criar','ver.salao','ver.garcom',
   'ver.pdv','caixa.operar','ver.entregas','ver.rotas','ver.monitor','ver.cardapio',
   'ver.clientes','clientes.editar','ver.promocoes','ver.fidelidade','ver.estoque',
   'estoque.ajustar','ver.insumos','ver.inventario','ver.baixas','baixas.lancar',
   'ver.contas','ver.receituario','ver.checklists','checklists.executar','ver.assinatura'])},
 {id:'atendimento',nome:'Atendimento',nivel:50,sistema:true,limiteDescontoPct:5,
  descricao:'Pedidos, cardápio digital, clientes, bot e salão.',
  perms:permsDe(['ver.dashboard','ver.pedidos','pedidos.criar','ver.salao','ver.garcom',
   'ver.monitor','ver.cardapio','ver.clientes','clientes.editar','ver.promocoes',
   'ver.fidelidade','ver.bot','ver.receituario','ver.entregas','ver.rotas','ver.checklists','checklists.executar','ver.assinatura'])},
 {id:'montador',nome:'Cozinha / Montador',nivel:40,sistema:true,limiteDescontoPct:0,
  descricao:'KDS, receituário, estoque e baixas da cozinha.',
  perms:permsDe(['ver.kds','ver.receituario','ver.pedidos','ver.monitor','ver.estoque',
   'ver.insumos','ver.baixas','baixas.lancar','ver.checklists','checklists.executar'])},
 {id:'garcom',nome:'Garçom',nivel:40,sistema:true,limiteDescontoPct:0,
  descricao:'Só as próprias mesas, mapa do salão, pedidos e receituário.',
  perms:permsDe(['ver.garcom','ver.salao','ver.pedidos','ver.receituario','ver.checklists','checklists.executar'])},
 {id:'entregador',nome:'Entregador',nivel:40,sistema:true,limiteDescontoPct:0,
  descricao:'Só as próprias rotas, entregas e monitor TV.',
  perms:permsDe(['ver.rotas','ver.entregas','ver.monitor','ver.pedidos','ver.checklists','checklists.executar'])},
 {id:'freelancer',nome:'Freelancer',nivel:20,sistema:true,limiteDescontoPct:0,
  descricao:'Acesso limitado e temporário (com data de expiração no usuário).',
  perms:permsDe(['ver.kds','ver.receituario','ver.salao','ver.garcom','ver.pedidos','ver.monitor','ver.checklists','checklists.executar'])}];}
function usuariosPadrao(hojeISO){
  const emDias=d=>new Date(new Date(hojeISO).getTime()+d*86400000).toISOString().slice(0,10);
  const base={ativo:true,telefone:'',admissao:emDias(-30),expiraEm:'',garcomId:null,motoboyId:null};
  return [
   {...base,id:'user-renato',nome:'Renato',login:'renato',pin:'1234',cargoId:'super-admin',
    telefone:'(55) 99170-1028',admissao:'2026-12-27'},
   {...base,id:'user-gerente',nome:'Maria Gerente (demo)',login:'gerente.maria',pin:'2222',cargoId:'gerente'},
   {...base,id:'user-caixa',nome:'João Caixa (demo)',login:'caixa.joao',pin:'3333',cargoId:'caixa'},
   {...base,id:'user-montador',nome:'Pedro Montador (demo)',login:'montador.pedro',pin:'4444',cargoId:'montador'},
   {...base,id:'user-garcom',nome:'Rafael Garçom (demo)',login:'garcom.rafael',pin:'1111',cargoId:'garcom',garcomId:'gar-1'},
   {...base,id:'user-entregador',nome:'Lucas Entregador (demo)',login:'entregador.lucas',pin:'5555',cargoId:'entregador',motoboyId:'moto-1'},
   {...base,id:'user-atendimento',nome:'Luiza Atendimento (demo)',login:'atendimento.luiza',pin:'7777',cargoId:'atendimento'},
   {...base,id:'user-freelancer',nome:'Ana Freelancer (demo)',login:'freelancer.ana',pin:'6666',cargoId:'freelancer',
    admissao:emDias(-2),expiraEm:emDias(7)},
   {...base,id:'user-inativo',nome:'Ex-funcionário (demo)',login:'ex.funcionario',pin:'8888',cargoId:'montador',ativo:false}];}
const cargoPorIdEm=(cargos,id)=>(cargos||[]).find(c=>c.id===id)||null;
const ehSuperAdmin=cargo=>!!cargo&&(cargo.id==='super-admin'||cargo.nivel>=100);
function podeCom(cargo,perm){if(!cargo)return false;
  if(ehSuperAdmin(cargo))return true;return !!(cargo.perms&&cargo.perms[perm]);}
// hierarquia: só gerencia quem está ESTRITAMENTE abaixo; super admin gerencia todos
function podeGerenciarNivel(atorCargo,nivelAlvo){
  if(!atorCargo)return false;if(ehSuperAdmin(atorCargo))return true;
  return nivelAlvo<atorCargo.nivel;}
function podeGerenciarUsuario(atorCargo,alvoCargo){
  if(!alvoCargo)return false;
  if(ehSuperAdmin(alvoCargo))return ehSuperAdmin(atorCargo);
  return podeGerenciarNivel(atorCargo,alvoCargo.nivel);}
function acessoValido(usuario,hojeISO){
  if(!usuario)return {ok:false,motivo:'Usuário não encontrado'};
  if(!usuario.ativo)return {ok:false,motivo:'Usuário desativado — peça ao gerente ou ao Renato'};
  if(usuario.expiraEm&&usuario.expiraEm<hojeISO)
    return {ok:false,motivo:'Acesso expirado em '+usuario.expiraEm.split('-').reverse().join('/')+' — peça renovação ao gerente ou ao Renato'};
  return {ok:true,motivo:''};}
function validarLoginEm(usuarios,cargos,login,pin,hojeISO){
  const u=(usuarios||[]).find(x=>x.login.toLowerCase()===String(login||'').trim().toLowerCase());
  if(!u||String(u.pin)!==String(pin||''))return {ok:false,motivo:'Login ou PIN incorreto'};
  const acesso=acessoValido(u,hojeISO);if(!acesso.ok)return acesso;
  const cargo=cargoPorIdEm(cargos,u.cargoId);
  if(!cargo)return {ok:false,motivo:'Cargo do usuário não existe mais — peça ao Renato'};
  return {ok:true,usuario:u,cargo};}
// quem pode autorizar ação sensível com PIN: tem a permissão e é gerente+ (ou super)
function autorizadorPorPinEm(usuarios,cargos,pin,perm,hojeISO){
  return (usuarios||[]).find(u=>String(u.pin)===String(pin||'')
    &&acessoValido(u,hojeISO).ok
    &&(()=>{const c=cargoPorIdEm(cargos,u.cargoId);
      return c&&c.nivel>=80&&podeCom(c,perm);})())||null;}
// === fim lógica pura usuários/cargos ===

// === lógica pura: checklists operacionais (testada em Node) ===
const MOMENTOS_CHECKLIST=[['abertura','Abertura'],['fechamento','Fechamento'],
  ['troca-turno','Troca de turno'],['limpeza','Limpeza'],['cozinha','Cozinha'],
  ['salao','Salão'],['delivery','Delivery'],['personalizado','Personalizado']];
const rotuloMomento=m=>(MOMENTOS_CHECKLIST.find(([id])=>id===m)||[])[1]||m;
const TIPOS_RESPOSTA=[['ok','OK / Não OK'],['simnao','Sim / Não'],
  ['numero','Número / quantidade'],['foto','Foto'],['obs','Observação']];
const itemCheck=(id,texto,categoria,extra={})=>({id,texto,categoria,
  obrigatorio:extra.obrigatorio!==false,tipo:extra.tipo||'ok',especial:extra.especial||''});
function checklistModelosPadrao(){return [
 {id:'chk-abertura',nome:'Abertura da loja',momento:'abertura',recorrencia:'diario',
  diaSemana:1,horarioLimite:'10:45',cargoResponsavelId:'gerente',ativo:true,itens:[
  itemCheck('ab-limpeza','Loja limpa: piso, balcão, mesas e fachada','Limpeza'),
  itemCheck('ab-banheiros','Banheiros limpos e com papel/sabonete','Limpeza'),
  itemCheck('ab-equip','Equipamentos ligados e funcionando (geladeiras, freezer)','Equipamentos'),
  itemCheck('ab-chapa','Chapa e fritadeira ligadas e na temperatura','Cozinha'),
  itemCheck('ab-insumos','Insumos conferidos — nada essencial faltando','Estoque',{especial:'insumos-minimo'}),
  itemCheck('ab-praca','Praça de montagem completa: tudo no lugar (mise en place)','Cozinha'),
  itemCheck('ab-caixa','Caixa aberto com fundo conferido','Caixa',{especial:'caixa'}),
  itemCheck('ab-apps','Cardápio digital e apps (iFood/99Food/Keeta) abertos','Delivery'),
  itemCheck('ab-mesas','Mesas arrumadas e QR Codes no lugar','Salão'),
  itemCheck('ab-equipe','Equipe do turno presente e uniformizada','Equipe',{tipo:'simnao'}),
  itemCheck('ab-foto','Foto da loja pronta para abrir (opcional)','Registro',{tipo:'foto',obrigatorio:false})]},
 {id:'chk-fechamento',nome:'Fechamento da loja',momento:'fechamento',recorrencia:'diario',
  diaSemana:1,horarioLimite:'23:30',cargoResponsavelId:'gerente',ativo:true,itens:[
  itemCheck('fe-limpeza','Cozinha e salão limpos','Limpeza'),
  itemCheck('fe-equip','Equipamentos desligados (chapa, fritadeira, forno)','Equipamentos'),
  itemCheck('fe-estoque','Estoque guardado, etiquetado e datado','Estoque'),
  itemCheck('fe-caixa','Caixa fechado e conferido','Caixa',{especial:'caixa-fechamento'}),
  itemCheck('fe-apps','Apps e cardápio digital pausados/fechados','Delivery'),
  itemCheck('fe-lixo','Lixo retirado e lixeiras com saco novo','Limpeza'),
  itemCheck('fe-banheiros','Banheiros limpos','Limpeza'),
  itemCheck('fe-portas','Portas, janelas e gás fechados','Segurança'),
  itemCheck('fe-obs','Ocorrências do dia (opcional)','Registro',{tipo:'obs',obrigatorio:false})]},
 {id:'chk-cozinha',nome:'Cozinha / Montagem',momento:'cozinha',recorrencia:'diario',
  diaSemana:1,horarioLimite:'11:00',cargoResponsavelId:'montador',ativo:true,itens:[
  itemCheck('cz-maos','Equipe de luvas/touca e mãos higienizadas','Higiene'),
  itemCheck('cz-praca','Praça completa conforme receituário','Montagem'),
  itemCheck('cz-blends','Blends porcionados e dentro da validade','Estoque',{tipo:'numero'}),
  itemCheck('cz-validade','Validades conferidas — nada vencido na praça','Estoque'),
  itemCheck('cz-embalagem','Embalagens e comandas abastecidas','Montagem')]},
 {id:'chk-salao',nome:'Salão',momento:'salao',recorrencia:'diario',
  diaSemana:1,horarioLimite:'11:00',cargoResponsavelId:'garcom',ativo:true,itens:[
  itemCheck('sa-mesas','Mesas e cadeiras limpas e alinhadas','Salão'),
  itemCheck('sa-qr','QR Codes das mesas funcionando','Salão'),
  itemCheck('sa-bebidas','Geladeira de bebidas abastecida','Estoque',{tipo:'numero'}),
  itemCheck('sa-banheiros','Banheiros conferidos','Limpeza'),
  itemCheck('sa-musica','Ambiente pronto: luz, som e ar','Salão')]}];}
// devido na data? diário sempre; semanal no dia da semana; manual só quando chamado
function checklistDevidoEm(modelo,dataISO){
  if(!modelo||modelo.ativo===false)return false;
  if(modelo.recorrencia==='diario')return true;
  if(modelo.recorrencia==='semanal')
    return new Date(dataISO+'T12:00:00').getDay()===Number(modelo.diaSemana);
  return false;}
const respostaRespondida=r=>!!r&&r.valor!==undefined&&r.valor!==null&&String(r.valor).trim()!=='';
function respostaConforme(item,r){
  if(!respostaRespondida(r))return null;
  if(item.tipo==='ok')return r.valor==='ok';
  if(item.tipo==='simnao')return r.valor==='sim';
  return true;} // número, foto e observação: respondeu = conforme
function progressoChecklist(modelo,respostas){
  const itens=modelo.itens||[];respostas=respostas||{};
  const respondidos=itens.filter(i=>respostaRespondida(respostas[i.id])).length;
  const obrigatorios=itens.filter(i=>i.obrigatorio);
  const obrigRespondidos=obrigatorios.filter(i=>respostaRespondida(respostas[i.id])).length;
  const naoConformes=itens.filter(i=>respostaConforme(i,respostas[i.id])===false);
  const conformes=itens.filter(i=>respostaConforme(i,respostas[i.id])===true).length;
  return {total:itens.length,respondidos,obrigatorios:obrigatorios.length,obrigRespondidos,
    conformes,naoConformes,pct:itens.length?Math.round(respondidos/itens.length*100):100,
    podeConcluir:obrigRespondidos===obrigatorios.length};}
function statusChecklistDia(modelo,execucao,agoraDate){
  if(execucao&&execucao.status==='concluido')return 'concluido';
  const limite=modelo.horarioLimite||'';
  const hhmm=String(agoraDate.getHours()).padStart(2,'0')+':'
    +String(agoraDate.getMinutes()).padStart(2,'0');
  const atrasado=limite&&hhmm>limite;
  if(execucao)return atrasado?'em-andamento-atrasado':'em-andamento';
  return atrasado?'atrasado':'pendente';}
function conformidadeExecucoes(execucoes){
  const concluidas=(execucoes||[]).filter(e=>e.status==='concluido');
  const porChave=chave=>{const mapa={};
    concluidas.forEach(e=>{const k=chave(e);mapa[k]=mapa[k]||{nome:k,execucoes:0,conformes:0,respondidos:0,naoConformes:0};
      mapa[k].execucoes++;mapa[k].conformes+=e.conformes||0;
      mapa[k].respondidos+=e.respondidos||0;mapa[k].naoConformes+=(e.naoConformes||[]).length;});
    return Object.values(mapa).map(x=>({...x,
      pct:x.respondidos?Math.round(x.conformes/x.respondidos*100):100}))
      .sort((a,b)=>a.pct-b.pct);};
  const totResp=concluidas.reduce((s,e)=>s+(e.respondidos||0),0);
  const totConf=concluidas.reduce((s,e)=>s+(e.conformes||0),0);
  return {execucoes:concluidas.length,respondidos:totResp,conformes:totConf,
    pct:totResp?Math.round(totConf/totResp*100):100,
    porChecklist:porChave(e=>e.nome),porEquipe:porChave(e=>e.executor||'—')};}
// === fim lógica pura checklists ===

// === lógica pura: SaaS multi-empresas (testada em Node) ===
// DEMONSTRAÇÃO: isolamento aqui é por chave separada no navegador.
// Vender de verdade exige backend com empresa_id em todas as tabelas,
// autenticação real e cobrança recorrente — ver PLANO-SAAS.md.
const PLANOS_SAAS=[
 {id:'essencial',nome:'Essencial',preco:79.90,limiteUsuarios:3,limiteMesas:10,
  canais:['Balcão','Cardápio Digital','WhatsApp'],
  telasBloqueadas:['dre','rotas','monitor','importacao','fidelidade','bot'],
  descricao:'Para começar: pedidos, PDV, mesas, estoque, checklists e cardápio digital.'},
 {id:'profissional',nome:'Profissional',preco:149.90,limiteUsuarios:10,limiteMesas:30,
  canais:['Balcão','Cardápio Digital','WhatsApp','iFood','99Food','Keeta','Totem','Mesa QR'],
  telasBloqueadas:['dre'],
  descricao:'Operação completa: apps, totem, QR na mesa, rotas, monitor TV e equipe.'},
 {id:'premium',nome:'Premium',preco:249.90,limiteUsuarios:0,limiteMesas:0,
  canais:['Todos os canais'],telasBloqueadas:[],
  descricao:'Tudo liberado, usuários e mesas ilimitados, DRE e suporte prioritário.'}];
const planoPorId=id=>PLANOS_SAAS.find(p=>p.id===id)||PLANOS_SAAS[0];
// status: ativa | teste | inadimplente (vencida) | bloqueada (manual)
function statusAssinatura(empresa,hoje){
  if(!empresa)return 'bloqueada';
  if(empresa.bloqueada)return 'bloqueada';
  if(empresa.testeAte&&empresa.testeAte>=hoje)return 'teste';
  if(empresa.vencimento&&empresa.vencimento<hoje)return 'inadimplente';
  return 'ativa';}
const assinaturaBloqueia=(empresa,hoje)=>
  ['bloqueada','inadimplente'].includes(statusAssinatura(empresa,hoje));
function planoBloqueiaTela(empresa,tela){
  if(!empresa||['dashboard','assinatura','plataforma','config'].includes(tela))return false;
  return planoPorId(empresa.plano).telasBloqueadas.includes(tela);}
function dentroDoLimite(plano,uso,limite){ // limite 0 = ilimitado
  return !limite||uso<limite;}
function mrrPlataforma(empresas,hoje){
  return (empresas||[]).filter(e=>statusAssinatura(e,hoje)==='ativa')
    .reduce((s,e)=>s+planoPorId(e.plano).preco,0);}
const chaveDadosEmpresa=id=>id==='seu-burguer'?'seuburguer-mvp':'seuburguer-mvp-'+id;
function empresasPadrao(hoje){
  const emDias=d=>new Date(new Date(hoje+'T12:00:00').getTime()+d*86400000)
    .toISOString().slice(0,10);
  return [
   {id:'seu-burguer',nome:'Seu Burguer',cnpj:'',cidade:'Santa Maria - RS',
    plano:'premium',vencimento:emDias(25),testeAte:'',bloqueada:false,
    corPrimaria:'#0b3d2e',corDestaque:'#c9a227',slogan:'Você merece o extraordinário',
    criadoEm:'2026-12-27'},
   {id:'demo-pizzaria',nome:'Pizzaria Demo (exemplo)',cnpj:'00.000.000/0001-00',
    cidade:'Santa Maria - RS',plano:'profissional',vencimento:'',testeAte:emDias(9),
    bloqueada:false,corPrimaria:'#7a1f1f',corDestaque:'#e8a13a',
    slogan:'Pizza de verdade, todo dia',criadoEm:hoje}];}
// === fim lógica pura SaaS ===

// === lógica pura: segurança da demo (testada em Node) ===
// Limite de tentativas de login/PIN e expiração de sessão. Na versão live
// isso é conferido no SERVIDOR (rate limit por IP+conta) — navegador
// sozinho nunca é barreira de verdade. Ver SEGURANCA.md / PLANO-SAAS.md.
const LOGIN_MAX_TENTATIVAS=5,LOGIN_BLOQUEIO_MIN=5,SESSAO_HORAS=12;
function registrarFalhaLogin(estado,chave,agoraMs){
  estado=estado||{};const atual=estado[chave]||{falhas:0,bloqueadoAte:0};
  if(atual.bloqueadoAte>agoraMs)return {estado,bloqueado:true,
    minutosRestantes:Math.ceil((atual.bloqueadoAte-agoraMs)/60000)};
  atual.falhas=(atual.bloqueadoAte&&atual.bloqueadoAte<=agoraMs)?1:atual.falhas+1;
  if(atual.falhas>=LOGIN_MAX_TENTATIVAS){
    atual.bloqueadoAte=agoraMs+LOGIN_BLOQUEIO_MIN*60000;atual.falhas=0;
    estado[chave]=atual;
    return {estado,bloqueado:true,minutosRestantes:LOGIN_BLOQUEIO_MIN};}
  estado[chave]=atual;
  return {estado,bloqueado:false,tentativasRestantes:LOGIN_MAX_TENTATIVAS-atual.falhas};}
function loginBloqueado(estado,chave,agoraMs){
  const atual=(estado||{})[chave];
  if(!atual||!atual.bloqueadoAte||atual.bloqueadoAte<=agoraMs)return null;
  return Math.ceil((atual.bloqueadoAte-agoraMs)/60000);}
const sessaoExpirada=(sessao,agoraMs)=>!sessao||!sessao.expiraEm||sessao.expiraEm<=agoraMs;
// === fim lógica pura segurança ===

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
    mk('Totem','Lucas T. (demo)',[['brabo',1],['batata150',1]],'Pix','preparando','balcao',6),
    mk('Totem','Maria T. (demo)',[['classico',1],['refri-lata',1]],'Cartão','pronto','retirada',14),
    mk('Mesa QR','Mesa 5 · QR',[['queridinho',1],['onion150',1]],'A receber (mesa)','pronto','balcao',9),
    mk('Balcão','Mesa 7',[['crocante',1],['chopp300',1]],'A receber (mesa)','preparando','balcao',5),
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
    p.entregaParceira=['iFood','99Food','Keeta'].includes(p.canal)&&p.tipo==='delivery';
    p.baixaInsumosFeita=false;p.insumosEstornados=false;
    if(p.cliente==='Lucas T. (demo)')p.senha='T001';
    if(p.cliente==='Maria T. (demo)')p.senha='T002';
    if(p.canal==='Mesa QR'){p.mesa=5;p.mesas=[5];p.comandaId='comanda-demo-5';p.garcomNome='Rafael (demo)';}
    if(p.cliente==='Mesa 7'){p.mesa=7;p.mesas=[7];p.comandaId='comanda-demo-7';p.garcomNome='Camila (demo)';}});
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
  return {insumos,produtosEstoque:{},importacoes:[],pedidos,seq,config,mesas:{total:12},garcons,comandas:[],mesasReservas:{},caixas,rotas:[],cargos:cargosPadrao(),usuarios:usuariosPadrao(new Date().toISOString().slice(0,10)),auditoria:[],monitorTV:monitorTVPadrao(),painelSenhas:painelSenhasPadrao(),chamadasSenhas:[],atrasosCfg:atrasosCfgPadrao(),receituario:{},produtosNovos:[],inventarios:[],baixas:[],checklistModelos:checklistModelosPadrao(),checklistExecucoes:[],checklistPendencias:[],totem:{ativo:true,nome:'Totem 1',inatividadeSeg:60,pinAdmin:'1234'},mesaQR:{ativo:true,desativadas:{},codigos:{}},
    automacao:{aceitarAutomatico:false,imprimirAoAceitar:true,avisarAtraso:true},
    notasLote:{emitirAoEntregar:false,serie:'1'},movimentacoes,precos:{},fichas:{},origens:{},canaisCfg,precosCanal,motoboys,contas,cupons,clientes,fidelidade,ifood:{aplicado:true,data:IFOOD_IMPORT.data,pedidoMinimo:IFOOD_IMPORT.pedidoMinimo}};
}
// ---------- plataforma SaaS multi-empresas (demonstração) ----------
// Cada empresa tem sua chave de dados separada no navegador (isolamento da
// demo). No backend de verdade: empresa_id em todas as tabelas + RLS.
let SAAS;
try{SAAS=JSON.parse(localStorage.getItem('seuburguer-saas'))||null;}catch(e){SAAS=null;}
if(!SAAS||!SAAS.empresas){
  SAAS={empresas:empresasPadrao(new Date().toISOString().slice(0,10)),
    empresaAtivaId:'seu-burguer',auditoriaPlataforma:[]};
  localStorage.setItem('seuburguer-saas',JSON.stringify(SAAS));}
const salvarSaas=()=>localStorage.setItem('seuburguer-saas',JSON.stringify(SAAS));
const empresaAtiva=()=>SAAS.empresas.find(e=>e.id===SAAS.empresaAtivaId)||SAAS.empresas[0];
const marcaNome=()=>empresaAtiva()?.nome||'Seu Burguer';
const marcaSlogan=()=>empresaAtiva()?.slogan||'Você merece o extraordinário';
function registrarAuditoriaPlataforma(acao,detalhe){
  SAAS.auditoriaPlataforma=SAAS.auditoriaPlataforma||[];
  SAAS.auditoriaPlataforma.unshift({data:new Date().toISOString(),acao,detalhe});
  if(SAAS.auditoriaPlataforma.length>200)SAAS.auditoriaPlataforma.length=200;
  salvarSaas();}
function aplicarMarcaEmpresa(){
  const e=empresaAtiva();if(!e)return;
  const raiz=document.documentElement.style;
  if(e.corPrimaria){raiz.setProperty('--green-900',e.corPrimaria);
    raiz.setProperty('--green-950',e.corPrimaria);raiz.setProperty('--green-800',e.corPrimaria);}
  if(e.corDestaque){raiz.setProperty('--gold',e.corDestaque);}
  document.title=e.nome+' — Gestão';
  const bt=document.querySelector('.brand-text');
  if(bt)bt.innerHTML='<strong></strong><small></small>',
    bt.querySelector('strong').textContent=e.nome,
    bt.querySelector('small').textContent='Gestão · '+(e.cidade||'');
  const h1=document.querySelector('#login h1');if(h1)h1.textContent=e.nome;
  const sub=document.querySelector('.login-sub');if(sub)sub.textContent=e.slogan||'';
  const foot=document.querySelector('.foot');
  if(foot)foot.textContent=e.nome+' · '+(e.cidade||'')+' · Plano '
    +planoPorId(e.plano).nome+' · Dados de demonstração, sem integrações reais.';}
function trocarEmpresa(id,suporte){
  const alvo=SAAS.empresas.find(e=>e.id===id);if(!alvo)return;
  salvar(); // grava a empresa atual na chave dela antes de trocar
  SAAS.empresaAtivaId=id;salvarSaas();
  if(suporte){sessionStorage.setItem('sb-suporte',alvo.nome);
    registrarAuditoriaPlataforma('Suporte: entrou como empresa',alvo.nome);}
  else sessionStorage.removeItem('sb-suporte');
  location.reload();}
function seedEmpresaNova(empresa,donoNome,donoLogin,donoPin){
  const novo=seed();
  novo.pedidos=[];novo.clientes=[];novo.contas=[];novo.comandas=[];novo.rotas=[];
  novo.caixas=[];novo.movimentacoes=[];novo.auditoria=[];novo.baixas=[];
  novo.inventarios=[];novo.chamadasSenhas=[];novo.checklistExecucoes=[];novo.checklistPendencias=[];
  novo.importacoes=[];novo.mesasReservas={};
  novo.usuarios=[{id:'user-dono-'+empresa.id,nome:donoNome,login:donoLogin,pin:donoPin,
    cargoId:'super-admin',ativo:true,telefone:'',admissao:new Date().toISOString().slice(0,10),
    expiraEm:'',garcomId:null,motoboyId:null}];
  novo.empresaId=empresa.id;
  return novo;}
let DB;
try{DB=JSON.parse(localStorage.getItem(chaveDadosEmpresa(SAAS.empresaAtivaId)))||null;}catch(e){DB=null;}
function aplicarProdutosNovos(){(DB.produtosNovos||[]).forEach(p=>{
  if(!CARDAPIO.find(x=>x.id===p.id))CARDAPIO.push(p);});}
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
  DB.cargos=DB.cargos||cargosPadrao();DB.usuarios=DB.usuarios||usuariosPadrao(new Date().toISOString().slice(0,10));DB.auditoria=DB.auditoria||[];
  DB.checklistModelos=DB.checklistModelos||checklistModelosPadrao();DB.checklistExecucoes=DB.checklistExecucoes||[];DB.checklistPendencias=DB.checklistPendencias||[];
  DB.cargos.forEach(c=>{c.perms=c.perms||{};const padrao=cargosPadrao().find(x=>x.id===c.id);TODAS_PERMISSOES.forEach(id=>{if(c.perms[id]===undefined)c.perms[id]=padrao?!!padrao.perms[id]:false;});});
  DB.rotas=DB.rotas||[];DB.monitorTV=DB.monitorTV||monitorTVPadrao();DB.receituario=DB.receituario||{};DB.produtosNovos=DB.produtosNovos||[];DB.inventarios=DB.inventarios||[];DB.baixas=DB.baixas||[];
  DB.atrasosCfg={...atrasosCfgPadrao(),...(DB.atrasosCfg||{})};
  DB.monitorTV.canais=DB.monitorTV.canais||monitorTVPadrao().canais;
  DB.painelSenhas={...painelSenhasPadrao(),...(DB.painelSenhas||{})};DB.chamadasSenhas=DB.chamadasSenhas||[];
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
  // baixa/estorno de pedidos antigos: deduz do histórico de movimentações
  DB.pedidos.forEach(p=>{if(p.baixaInsumosFeita===undefined)
    p.baixaInsumosFeita=DB.movimentacoes.some(m=>m.tipo==='saída (venda)'
      &&String(m.motivo||'').startsWith('Pedido #'+p.id+' '));
    if(p.insumosEstornados===undefined)
      p.insumosEstornados=DB.movimentacoes.some(m=>m.tipo==='estorno (cancelamento)'
        &&String(m.motivo||'').startsWith('Pedido #'+p.id+' '));});
  aplicarProdutosNovos();
  salvar();}
function salvar(){DB.seq=seq;DB.empresaId=SAAS.empresaAtivaId;localStorage.setItem(chaveDadosEmpresa(SAAS.empresaAtivaId),JSON.stringify(DB));}
function resetDemo(){if(confirm('Apagar os dados desta demonstração e voltar aos exemplos?')){localStorage.removeItem(chaveDadosEmpresa(SAAS.empresaAtivaId));DB=seed();DB.empresaId=SAAS.empresaAtivaId;salvar();pedidoAberto=null;toast('Demonstração resetada');render();}}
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
// Ficha técnica completa: insumos do prato + embalagem. A embalagem entra
// na ficha (1 un por prato, editável); bebida pronta e adicional (vai dentro
// do prato) não levam embalagem própria. É esta ficha que baixa o estoque.
function fichaCompleta(p){
  const f={...fichaDe(p)};
  if(!('embalagem' in f)&&!['Bebidas','Adicionais'].includes(p.cat))f.embalagem=1;
  return f;}
const temFicha=p=>Object.entries(fichaDe(p)).some(([ins,qt])=>ins!=='embalagem'&&qt>0&&DB.insumos[ins]);
function custoFicha(ficha){return Object.entries(ficha||{})
  .reduce((s,[ins,qt])=>s+(DB.insumos[ins]?.custo||0)*qt,0);}
function custoPrato(p){return custoFicha(fichaCompleta(p));}
// Quantas unidades dá pra produzir com o estoque atual (inclui embalagem)
function podeProduzir(p,ficha){
  const f=ficha||fichaCompleta(p);let pode=Infinity,limitante=null;
  Object.entries(f).forEach(([ins,qt])=>{if(qt>0&&DB.insumos[ins]){
    const n=Math.floor(DB.insumos[ins].qtd/qt);
    if(n<pode){pode=n;limitante=DB.insumos[ins].nome;}}});
  return {qtd:pode===Infinity?0:pode,limitante};}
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
// Baixa automática pela ficha técnica completa (insumos + embalagem +
// adicionais, que são itens do pedido com ficha própria). Ponto único:
// novoPedido() — PDV, mesa/QR (na rodada), totem, cardápio digital,
// WhatsApp e apps passam por ele, então baixa uma vez só por pedido
// (trava baixaInsumosFeita). Retorna insumos que ficaram abaixo do
// mínimo; .semFicha lista pratos sem ficha (estoque NÃO baixou).
function baixarInsumos(itens,pedidoId,pedido){
  const faltas=[],semFicha=[];
  if(pedido&&pedido.baixaInsumosFeita){const r=[];r.semFicha=[];return r;}
  itens.forEach(({pid,q})=>{const prato=prod(pid);if(!prato)return;
    if(!temFicha(prato))semFicha.push(prato.nome);
    Object.entries(fichaCompleta(prato)).forEach(([ins,qtd])=>{
      if(qtd>0&&DB.insumos[ins]){
        DB.insumos[ins].qtd=Math.round((DB.insumos[ins].qtd-qtd*q)*100)/100;
        registrarMov(ins,'saída (venda)',-Math.round(qtd*q*100)/100,
          `Pedido #${pedidoId||'—'} · ${q}x ${prato.nome}`);
        if(DB.insumos[ins].qtd<DB.insumos[ins].min)faltas.push(DB.insumos[ins].nome);}});});
  if(pedido){pedido.baixaInsumosFeita=true;
    if(semFicha.length)pedido.semFicha=[...new Set(semFicha)];}
  const r=[...new Set(faltas)];r.semFicha=[...new Set(semFicha)];return r;}
// Estorno ao cancelar: só devolve o que realmente baixou, uma vez só.
function estornarInsumos(p){
  if(!p.baixaInsumosFeita||p.insumosEstornados)return false;
  p.itens.forEach(({pid,q})=>{const prato=prod(pid);if(!prato)return;
    Object.entries(fichaCompleta(prato)).forEach(([ins,qtd])=>{
      if(qtd>0&&DB.insumos[ins]){
        DB.insumos[ins].qtd=Math.round((DB.insumos[ins].qtd+qtd*q)*100)/100;
        registrarMov(ins,'estorno (cancelamento)',Math.round(qtd*q*100)/100,
          `Pedido #${p.id} cancelado · ${q}x ${prato.nome}`);}});});
  p.insumosEstornados=true;return true;}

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
  if(!opts.semSenha&&ehPedidoSenha(p))p.senha=proximaSenhaDia(DB.pedidos,canal,tipo,Date.now());
  DB.pedidos.unshift(p);const faltas=baixarInsumos(itens,p.id,p);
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
  salvar();return {pedido:p,faltas,semFicha:faltas.semFicha||[]};}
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
  inventario:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="m4 6 1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>',
  importacao:'<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
  custos:'<path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  financeiro:'<path d="M3 3v18h18"/><path d="M7 15l4-5 3 3 5-7"/>',
  bot:'<path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5Z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/>',
  salao:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  garcom:'<circle cx="12" cy="8" r="3.5"/><path d="M5 21c.8-3.8 3.6-5.5 7-5.5s6.2 1.7 7 5.5"/>',
  garcons:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.4 3.4-5 6.5-5s5.7 1.6 6.5 5"/><circle cx="17.5" cy="9" r="2.5"/><path d="M16 15.2c2.6.2 4.7 1.7 5.5 4.8"/>',
  rotas:'<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M6 16.5v-4a3 3 0 0 1 3-3h6a3 3 0 0 0 3-3"/>',
  receituario:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4a2 2 0 0 0-2-2H6.5A2.5 2.5 0 0 0 4 4.5Z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/><path d="M9 7h7"/>',
  monitor:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
  senhas:'<path d="M6 9a6 6 0 0 1 12 0c0 5 2 6 2 6H4s2-1 2-6"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  entregas:'<circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M5.5 17.5 9 9h4l2.5 8.5M9 9H6.5M13 9l3-4h3"/>',
  promocoes:'<path d="M3 9V4a1 1 0 0 1 1-1h5l11 11-6 6L3 9Z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  fidelidade:'<path d="M12 21s-7-4.6-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6C19 16.4 12 21 12 21Z"/>',
  clientes:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.4 3.4-5 6.5-5s5.7 1.6 6.5 5"/><circle cx="17.5" cy="9" r="2.5"/><path d="M16 15.2c2.6.2 4.7 1.7 5.5 4.8"/>',
  contas:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M7 14h4M7 17h7"/>',
  assinatura:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  plataforma:'<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 9h18M7 21h10"/>',
  checklists:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="m9 12 2 2 4-4M9 7h6"/>',
  usuarios:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.4 3.4-5 6.5-5s5.7 1.6 6.5 5"/><path d="M16 11l2 2 4-4"/>',
  config:'<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2Z"/>',
};
const ico=(n,s=18)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]||''}</svg>`;
const NAV=[
  ['Operação',[['dashboard','Dashboard'],['pedidos','Pedidos'],['kds','Cozinha · KDS'],['receituario','Receituário'],['salao','Salão · Mesas'],['garcom','Garçom'],['garcons','Garçons'],['pdv','Caixa / PDV'],['entregas','Entregas · Motoboys'],['rotas','Rotas de entrega'],['monitor','Monitor TV'],['senhas','Painel de senhas'],['checklists','Checklists']]],
  ['Vendas',[['cardapio','Cardápio Digital'],['clientes','Clientes'],['promocoes','Promoções e cupons'],['fidelidade','Fidelidade'],['bot','Bot WhatsApp']]],
  ['Gestão',[['estoque','Estoque'],['insumos','Insumos'],['inventario','Inventário'],['baixas','Baixas e perdas'],['dre','DRE — resultado'],['importacao','Importação em massa'],['precos','Preços por canal'],['custos','Custos & CMV'],['contas','Contas a pagar/receber'],['financeiro','Financeiro'],['usuarios','Usuários e acessos'],['assinatura','Assinatura / plano'],['plataforma','Painel SaaS'],['config','Configurações']]],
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
function sessaoAtual(){try{return JSON.parse(sessionStorage.getItem('sb-user'))||{};}catch(e){return {};}}
// usuário logado enriquecido com o cadastro atual (cargo/permissões valem na hora)
function usuarioAtual(){
  const sess=sessaoAtual();
  const u=(DB.usuarios||[]).find(x=>x.id===sess.id)
    ||(DB.usuarios||[]).find(x=>x.login===(sess.login||'').toLowerCase());
  if(u){const cargo=cargoPorIdEm(DB.cargos,u.cargoId);
    return {...u,perfil:cargo?cargo.nome:(sess.perfil||''),cargo};}
  // sessão antiga (antes dos usuários): mapeia o perfil para o cargo equivalente
  const mapa={'Administrador':'super-admin','Caixa':'caixa','Cozinha':'montador',
    'Atendimento':'atendimento','Garçom':'garcom'};
  const cargo=cargoPorIdEm(DB.cargos,mapa[sess.perfil]||'super-admin');
  return {nome:sess.nome||'Renato',login:sess.login||'renato',perfil:cargo?cargo.nome:'Super Admin',
    cargoId:cargo?.id,garcomId:sess.garcomId||null,motoboyId:sess.motoboyId||null,cargo};}
const cargoAtual=()=>usuarioAtual().cargo||null;
const pode=perm=>podeCom(cargoAtual(),perm);
const podeVerTela=t=>(!PERMISSAO_TELA[t]||pode(PERMISSAO_TELA[t]))&&!planoBloqueiaTela(empresaAtiva(),t);
function primeiraTelaPermitida(){
  for(const [,itens] of NAV)for(const [id] of itens)if(podeVerTela(id))return id;
  return 'dashboard';}
function registrarAuditoria(acao,detalhe,autorizadoPor){
  DB.auditoria=DB.auditoria||[];
  const u=usuarioAtual();
  DB.auditoria.unshift({id:'aud-'+(++seq),data:agora(),usuario:u.nome||'—',
    login:u.login||'',cargo:u.perfil||'',acao,detalhe:detalhe||'',
    autorizadoPor:autorizadoPor||''});
  if(DB.auditoria.length>500)DB.auditoria.length=500;
  salvar();}
// ação sensível: se o cargo não pode, pede PIN de gerente/super admin
function autorizarComPIN(perm,descricao){
  if(pode(perm))return usuarioAtual();
  const pin=prompt('🔒 '+descricao+'\nSeu cargo ('+(usuarioAtual().perfil||'—')
    +') não tem essa permissão.\nPIN de um gerente ou do Renato (Super Admin) para autorizar:');
  if(pin===null)return null;
  const autorizador=autorizadorPorPinEm(DB.usuarios,DB.cargos,pin,perm,
    new Date().toISOString().slice(0,10));
  const chavePin='pin:'+(usuarioAtual().login||'');
  const bloqPin=loginBloqueado(tentativasLogin(),chavePin,Date.now());
  if(bloqPin){toast('Muitas tentativas de PIN. Aguarde '+bloqPin+' min.');return null;}
  if(!autorizador){
    const r=registrarFalhaLogin(tentativasLogin(),chavePin,Date.now());
    salvarTentativas(r.estado);
    registrarAuditoria('Autorização por PIN negada',descricao);
    toast(r.bloqueado?'PIN bloqueado por '+r.minutosRestantes+' min (muitas tentativas)'
      :'PIN não autorizado para essa ação');return null;}
  registrarAuditoria('Autorização por PIN',descricao,autorizador.nome);
  toast('Autorizado por '+autorizador.nome);
  return autorizador;}
function tentativasLogin(){try{return JSON.parse(localStorage.getItem('sb-tentativas'))||{};}catch(e){return {};}}
function salvarTentativas(t){localStorage.setItem('sb-tentativas',JSON.stringify(t));}
function assinaturaPermiteOperar(acao){
  if(!assinaturaBloqueia(empresaAtiva(),hojeISOCheck()))return true;
  toast('Assinatura vencida/bloqueada: '+acao+' está em modo somente leitura. Regularize em Assinatura / plano.');
  registrarAuditoria('Ação bloqueada por assinatura',acao+' · empresa '+empresaAtiva().nome);
  return false;}
function montarMenu(){
  const nav=NAV.map(([sec,itens])=>[sec,itens.filter(([id])=>podeVerTela(id))])
    .filter(([,itens])=>itens.length);
  document.getElementById('menu').innerHTML=nav.map(([sec,itens])=>
    `<div class="nav-section">${sec}</div>`+itens.map(([id,label])=>
      `<button data-tela="${id}" class="${tela===id?'ativo':''}" onclick="ir('${id}')">${ico(id)}<span>${label}</span>${id==='pedidos'?'<span class="count" id="badge-novos"></span>':''}</button>`).join('')
  ).join('');
}
function ir(t){
  if(planoBloqueiaTela(empresaAtiva(),t)){registrarAuditoria('Acesso negado (plano)','Tela '+t);toast('Módulo fora do plano '+planoPorId(empresaAtiva().plano).nome+' — veja em Assinatura / plano');return;}
  if(!podeVerTela(t)){toast('Seu cargo ('+(usuarioAtual().perfil||'—')
    +') não tem acesso a essa tela');return;}
  tela=t;document.getElementById('sidebar').classList.remove('open');montarMenu();render();window.scrollTo(0,0);}
function sair(){registrarAuditoria('Logout','Saiu do sistema');
  sessionStorage.removeItem('sb-user');location.reload();}
function preencherLoginDemo(login,pin){
  document.getElementById('login-user').value=login;
  document.getElementById('login-pass').value=pin;
  document.getElementById('login-form').requestSubmit();}
document.getElementById('login-form').addEventListener('submit',e=>{
  e.preventDefault();
  const login=document.getElementById('login-user').value.trim();
  const pin=document.getElementById('login-pass').value;
  const chaveLogin='login:'+login.toLowerCase();
  const bloq=loginBloqueado(tentativasLogin(),chaveLogin,Date.now());
  if(bloq){toast('Muitas tentativas de login. Aguarde '+bloq+' min e tente de novo.');return;}
  const r=validarLoginEm(DB.usuarios,DB.cargos,login,pin,
    new Date().toISOString().slice(0,10));
  if(!r.ok){
    const f=registrarFalhaLogin(tentativasLogin(),chaveLogin,Date.now());
    salvarTentativas(f.estado);
    DB.auditoria=DB.auditoria||[];
    DB.auditoria.unshift({id:'aud-'+(++seq),data:agora(),usuario:login||'—',login,
      cargo:'—',acao:'Login recusado',detalhe:r.motivo,autorizadoPor:''});
    salvar();toast(f.bloqueado?'Login bloqueado por '+f.minutosRestantes+' min (muitas tentativas)':r.motivo);return;}
  {const t=tentativasLogin();delete t[chaveLogin];salvarTentativas(t);}
  sessionStorage.setItem('sb-user',JSON.stringify({expiraEm:Date.now()+SESSAO_HORAS*3600000,id:r.usuario.id,nome:r.usuario.nome,
    login:r.usuario.login,cargoId:r.usuario.cargoId,perfil:r.cargo.nome,
    garcomId:r.usuario.garcomId||null,motoboyId:r.usuario.motoboyId||null}));
  registrarAuditoria('Login','Entrou no sistema');
  entrar();
});
function entrar(){
  aplicarMarcaEmpresa();
  const u=usuarioAtual();
  document.getElementById('login').hidden=true;
  document.getElementById('shell').hidden=false;
  document.getElementById('user-nome').textContent=u.nome;
  document.getElementById('user-perfil').textContent=u.perfil;
  document.getElementById('user-avatar').textContent=(u.nome||'?').charAt(0).toUpperCase();
  if(!podeVerTela(tela))tela=primeiraTelaPermitida();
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
  if(!podeVerTela(tela))tela=primeiraTelaPermitida();
  ({dashboard:telaDashboard,pedidos:telaPedidos,kds:telaKDS,pdv:telaPDV,entregas:telaEntregas,rotas:telaRotas,monitor:telaMonitor,senhas:telaSenhas,cardapio:telaCardapio,
    receituario:telaReceituario,salao:telaSalao,garcom:telaGarcom,garcons:telaGarcons,clientes:telaClientes,promocoes:telaPromocoes,fidelidade:telaFidelidade,estoque:telaEstoque,insumos:telaInsumos,inventario:telaInventario,baixas:telaBaixas,dre:telaDRE,importacao:telaImportacao,precos:telaPrecos,
    custos:telaCustos,contas:telaContas,financeiro:telaFinanceiro,bot:telaBot,config:telaConfig,usuarios:telaUsuarios,checklists:telaChecklists,assinatura:telaAssinatura,plataforma:telaPlataforma}[tela])();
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
  +avisoAssinaturaDashboard()
  +avisoChecklistsDashboard()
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
    <td>${esc(p.cliente)} ${seloCompra(p)}</td><td class="small">${p.itens.map(i=>`${i.q}x ${esc(prod(i.pid).nome)}`).join(', ')}</td>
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
    ${ehPedidoMesa(p)?'<div class="ped-destino">🍽️ ENTREGAR NA MESA '+esc(mesaDoPedido(p)||'?')+'</div>'
      :p.senha?'<div class="ped-destino">🔔 SENHA '+esc(p.senha)+'</div>':''}
    <div class="ped-itens">${p.itens.map(i=>i.q+'x '+esc(prod(i.pid).nome)).join(' · ')}</div>
    ${cli&&cli.telefone?'<div class="small muted">'+esc(cli.telefone)+'</div>':''}
    ${p.garcomNome?'<div class="small muted">Garçom: '+esc(p.garcomNome)+(p.mesa?' · Mesa '+p.mesa:'')+'</div>':''}
    <div class="ped-rodape">
      <span class="ped-status stc-${colunaDoPedido(p)}">${ROTULO_STATUS[p.status]||p.status}</span>
      <button class="icon-btn ped-print" title="Imprimir comanda" aria-label="Imprimir comanda do pedido ${p.id}"
        onclick="event.stopPropagation();imprimirComanda(${p.id})">🖨</button>
      <strong class="ped-total">${fmt(p.total)}</strong>
    </div>
    ${p.status==='pronto'&&(ehPedidoSenha(p)||ehPedidoMesa(p))?`<button class="btn btn-sm ped-chamar" onclick="event.stopPropagation();chamarNovamente(${p.id})">🔔 Chamar de novo</button>`:''}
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
  ${p.semFicha?.length?`<p class="alerta">⚠ Sem ficha técnica: ${p.semFicha.map(esc).join(', ')} — o estoque desses itens NÃO foi baixado. Cadastre a ficha em Receituário.</p>`:''}
  ${p.itens.map((i,idx)=>`<div class="linha"><span>${i.q}x ${esc(prod(i.pid).nome)} <span class="muted small">(${fmt(precoItemPedido(p,i))} no ${p.canal})</span>${i.obs?' <span class="small alerta">Obs.: '+esc(i.obs)+'</span>':''}
    <button class="btn btn-sm btn-montagem" onclick="abrirMontagemPedido(${p.id},${idx})">👁 Ver montagem</button></span><span>${fmt(precoItemPedido(p,i)*i.q)}</span></div>`).join('')}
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
    ${p.status==='pronto'&&(ehPedidoSenha(p)||ehPedidoMesa(p))?`<button class="btn" onclick="chamarNovamente(${p.id})">🔔 Chamar de novo (${esc(rotuloChamadaPedido(p))})</button>`:''}
    <button class="btn" onclick="imprimirComanda(${p.id})">Imprimir comanda</button>
    ${!['cancelado','entregue'].includes(p.status)?`<button class="btn btn-danger" onclick="mudarStatus(${p.id},'cancelado')">Cancelar pedido</button>`:''}
  </div></div>`;
}
function registrarChamadaPedido(p){
  if(!p||(p.status!=='pronto'&&!p.prontoEm))return null;
  if(!ehPedidoSenha(p)&&!ehPedidoMesa(p))return null;
  DB.chamadasSenhas=DB.chamadasSenhas||[];
  const chamada={pedidoId:p.id,senha:p.senha||null,mesa:mesaDoPedido(p),
    cliente:p.cliente,rotulo:rotuloChamadaPedido(p),data:agora()};
  DB.chamadasSenhas.unshift(chamada);
  if(DB.chamadasSenhas.length>30)DB.chamadasSenhas.length=30;
  p.ultimaChamadaEm=chamada.data;
  return chamada;}
function chamarNovamente(id){
  const p=DB.pedidos.find(x=>x.id===id);if(!p)return;
  if(p.status!=='pronto'){toast('Só chama de novo quando o pedido está pronto');return;}
  const chamada=registrarChamadaPedido(p);
  if(!chamada){toast('Este pedido não entra no painel de senhas/mesas');return;}
  salvar();
  if(cfgSenhas().som)bipTV();
  toast('Chamando: '+chamada.rotulo,'sucesso');
  if(senhasAberto)renderPainelSenhas();else render();}
function mudarStatus(id,st){const p=DB.pedidos.find(x=>x.id===id);
  if(st==='cancelado'&&p.status!=='cancelado'){
    if(!autorizarComPIN('pedidos.cancelar','Cancelar o pedido #'+id))return;
    registrarAuditoria('Cancelamento de pedido','Pedido #'+id+' · '+p.cliente+' · '+fmt(p.total));}
  if(st==='cancelado'&&p.status!=='cancelado'){estornarInsumos(p);
    estornarPagamentosNoCaixa(p.pagamentos,'Cancelamento',{pedidoId:p.id,motivo:'Estorno cancelamento pedido #'+p.id});}
  p.status=st;
  if(st==='preparando'&&!p.aceitoEm)p.aceitoEm=agora();
  if(st==='pronto'){p.prontoEm=agora();registrarChamadaPedido(p);}
  registrarAtrasosPedido(p);
  if(st==='saiu')p.saiuEm=agora();
  if(st==='entregue'){p.entregueEm=agora();
    (DB.rotas||[]).forEach(r=>r.paradas.forEach(par=>{
      if(par.pedidoId===id&&par.status==='pendente'){par.status='entregue';par.entregueEm=agora();}
      finalizarRotaSeCompleta(r);}));}
  salvar();pedidoDestaqueId=id;pedidoDestaqueAte=Date.now()+1600;
  toast(`Pedido #${id} agora está: ${st}`,st==='entregue'?'sucesso':undefined);render();}
function simularPedido(){
  if(!assinaturaPermiteOperar('criar pedido'))return;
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
   <h2>${esc(marcaNome().toUpperCase())}</h2><div style="text-align:center">${esc(marcaSlogan())}<br>${esc(empresaAtiva().cidade||'')}</div><hr>
   <div><strong>PEDIDO #${p.id}</strong> — ${p.canal}<br>${new Date(p.criado).toLocaleString('pt-BR')}<br>
   Cliente: ${esc(p.cliente)}${numeroDaCompra(p)?' — '+rotuloCompra(numeroDaCompra(p)).toUpperCase():''}<br>Tipo: ${p.tipo}
   ${ehPedidoMesa(p)?'<div style="text-align:center;font-size:22px;font-weight:800">ENTREGAR NA MESA '+esc(mesaDoPedido(p)||'?')+'</div>'
     :p.senha?'<div style="text-align:center;font-size:26px;font-weight:800">SENHA '+esc(p.senha)+'</div>':''}</div><hr>
   ${p.itens.map(i=>`<div>${i.q}x ${esc(prod(i.pid).nome)} (${fmt(precoItemPedido(p,i))}) .... ${fmt(precoItemPedido(p,i)*i.q)}</div>`).join('')}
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
  const prontosChamar=DB.pedidos.filter(p=>p.status==='pronto'&&(ehPedidoSenha(p)||ehPedidoMesa(p)))
    .sort((a,b)=>new Date(a.prontoEm||a.criado)-new Date(b.prontoEm||b.criado));
  app().innerHTML=head('Cozinha · KDS','Tela de produção — pedidos novos e em preparo, do mais antigo ao mais novo',
    `<button class="btn" onclick="ir('senhas')">🔔 Painel de senhas</button>
     <button class="btn" onclick="render()">Atualizar</button>`)
  +(prontosChamar.length?`<div class="card kds-prontos"><h3>✅ Prontos — chamar / entregar</h3>
    ${prontosChamar.map(p=>`<div class="linha"><span><strong>${esc(rotuloChamadaPedido(p))}</strong>
      · ${esc(p.cliente)} · pedido #${p.id}${p.garcomNome?' · garçom '+esc(p.garcomNome):''}</span>
      <span style="display:flex;gap:8px;flex-wrap:wrap">
      <button class="btn btn-sm" onclick="chamarNovamente(${p.id})">🔔 Chamar de novo</button>
      <button class="btn btn-sm btn-gold" onclick="mudarStatus(${p.id},'entregue')">${ehPedidoMesa(p)?'Entregue na mesa':'Cliente retirou'}</button>
      </span></div>`).join('')}</div>`:'')
  +(fila.length?`<div class="kds">${fila.map(p=>{
      const min=minutosDesde(p.criado),atrasado=!!avaliarAtraso(p,DB.atrasosCfg,Date.now());
      const prox=p.status==='novo'?'preparando':'pronto';
      return `<article class="kds-card ${atrasado?'atrasado':''}">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <h3>#${p.id}</h3><span class="timer">${min} min</span></div>
        <p style="margin:2px 0 10px">${canalBadge(p.canal)} ${statusBadge(p.status)} <span class="small">${esc(p.cliente)} · ${p.tipo}</span> ${seloCompra(p)} ${seloAtraso(p)}</p>
        ${ehPedidoMesa(p)?'<div class="ped-destino">🍽️ ENTREGAR NA MESA '+esc(mesaDoPedido(p)||'?')+'</div>'
          :p.senha?'<div class="ped-destino">🔔 SENHA '+esc(p.senha)+'</div>':''}
        ${p.itens.map((i,idx)=>`<button type="button" class="kds-item kds-item-btn" onclick="abrirMontagemPedido(${p.id},${idx})"
          title="Ver como monta: ${esc(prod(i.pid).nome)}"><span>${i.q}x ${esc(prod(i.pid).nome)}${i.obs?' <span class="kds-obs">'+esc(i.obs)+'</span>':''}</span>
          <span class="ver-montagem">👁 Ver montagem</span></button>`).join('')}
        ${p.garcomNome?'<div class="small muted">Garçom: '+esc(p.garcomNome)+(p.mesa?' · Mesa '+p.mesa:'')+'</div>':''}
        ${p.obs?`<div class="kds-obs">OBS: ${esc(p.obs)}</div>`:''}
        <div style="display:flex;gap:8px;margin-top:14px">
          <button class="btn btn-gold" style="flex:1" onclick="mudarStatus(${p.id},'${prox}')">${p.status==='novo'?'Começar preparo':'Marcar pronto'}</button>
          <button class="btn" onclick="imprimirComanda(${p.id})">Comanda</button>
        </div></article>`;}).join('')}</div>`
    :'<div class="card empty">Nenhum pedido na cozinha agora. Bom trabalho, equipe!</div>');
}

// ---------- receituário / ficha de montagem da cozinha (v16) ----------
// Mesmo estilo das imagens do receituário do Renato: foto real do prato +
// vista explodida numerada, montagem de baixo pra cima. As quantidades das
// camadas vêm da ficha técnica (fichaDe) — editar a ficha em Receituário ou
// em Custos & CMV atualiza a montagem, o custo/CMV e a baixa de estoque.
// Camada: [cor, rótulo, detalhe, insumoId?, fração da ficha?]
// No detalhe, {qtd} é trocado pela quantidade atual da ficha.
const FOTO_COMBO='data:image/jpeg;base64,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',FOTO_BATATA='data:image/jpeg;base64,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',FOTO_ONION='data:image/jpeg;base64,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';
const FOTOS_MONTAGEM={
'pesadelo':'data:image/jpeg;base64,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',
'classico':'data:image/jpeg;base64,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',
'leve':'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA4KCw0LCQ4NDA0QDw4RFiQXFhQUFiwgIRokNC43NjMuMjI6QVNGOj1OPjIySGJJTlZYXV5dOEVmbWVabFNbXVn/2wBDAQ8QEBYTFioXFypZOzI7WVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVn/wAARCADwAUADASIAAhEBAxEB/8QAGwAAAQUBAQAAAAAAAAAAAAAAAAIDBAUGAQf/xAAzEAACAgIBAwQBAwQBBAIDAAABAgADBBEhBRIxBhMiQVEUMmEVI0JxgQczQ1IkU5Gxwf/EABkBAAMBAQEAAAAAAAAAAAAAAAACAwEEBf/EACIRAAIDAAMAAwEBAQEAAAAAAAABAgMREiExE0FRBCIUMv/aAAwDAQACEQMRAD8Ah+jfSf8AViM7PBGEp0qA6Np//gnpuPjUYlIqxqUprHhUUARHT8RMHAx8WoAJSgQa/iSIrYRjgQI+/wAQgfEwYpessVtTX3IaHe9yT1xtW1CRFM4bW0ysEPBif9RnqA3jkiOqY3kr3VN+JkGwkjJWOfcaMOS3A8xdpY5bqo+5b9O6aGAst8zolbxRsatK3C6Xdc4Y8LNLjY6Y6AL+77i1CAdqjWp3fOpx2WtnXCtIUdkRyttiIsI7OIms6WQ5SKZEdJ/ENxvc7uNyYcUK7pzZiSYAw5MOKFbM6GiTE7hyYcUObh3xIPE59w5MOKF753Odzbidw3Dkw4oLFDjmV+V0iq/9vEsROHbGMptCutSMtf0e6m0EcqJpekFkrCsNDUc2NaI3BT2txwJ0w/o+mRlSvonl0QEyDlWV3DRMbzLm9khZRre4u0xPmX1PwSMXH0tF6TXb8uYk9ErP5ljhW/2YpbybNRlmCSm96M/m9CUKSNzOZHT3Rj2z0LMc+0eJnn7C7dwm9C62ZRqLFXkcy89H9563T3DxJnsU2b4EsegYSV9TSxfqbqFkmbb7MIfZhGJoRfTVkVNVfWltbeUdQQf+J5v6y9Ir09G6h01dYo/7tXn2/wCR/H/6npcRfTXkUWU2r3V2KUYfkHgwTMlHRcIQgMED5hAzGYZ31A2sioSMp5jvqRtZNMYrOzOCzdLw8JP41C0d1TRKkbirG7V1JuWDJaylowAMprGH3LHx44E53ckxDN3cyc56dsIYhwN+IruB8eYx3agr6YakimDx2DzBm0Ym2waGvMSSTqamw4od3DZiToThP4m6Zg5uc7o13H7h3fmYGDvdAmN7/EO78w03B0GdjXcPqAYw0zB3cIjcNmboCtw2TORO+Zuhg4PjAncTviA5gYlgcEEEcSFfgBm71ktt/wDEA3EpGxoJLReMpSnX8RuhibzFhyV0IihdWkmd1diaOKyvGSsixe3RlTkYytsrG+rXvU/wnMO9nA75VokiK1NiE63LP087/wBRRWnGA2ZL6OijqCEeYq9GcejWfZhD7MJU5whCEDQhCEACB8QnDADLeqT25NEYqbjcT6zs9vJolbRmcTgs9Lw8L2tgBsxu59niQEyyQItrxrZOpGRSHo6WI4iC2hGherf5CIewH7Ek4nemsFtZzF1vyNyKCCfMfq0TyZmBqHi27P4ne/5GJchU2IkcpuZhmjpbYgG0OYz3aEO7Ym4At35ie/cQYnu1MNHhbqK7+4SL3bMX36XiBpIDcxfcNSMG3Dv19wDCR36MUGkUHfMcVppmD/cYktG++J7+YAP90O/iMd3EO/iAEgttY13aM7U/dxG7zpuIaA6rcxxH00ibOgRFgnW48J4xZwTRMswUyuTIt+MuN4+pKxsntGojLQ3+J3xs05HXjK05Cyf0OwN1BOZAfpzjZk7oeM9fUUY+BKJiTXRsfswh9mEqcgQhCBoQhCABAwgYAYj1yN5FEpcdOTNF6wTvvplVTWAZxTjsisRylI5fji2sgbBjtSdsfrDE8CK6x1LDP/o767O1SdGJyKrsZe4kmaKylm8CdbESytRYJOSwd2GTxrci520DJ6V5YUETRVYeLSp7QNzopU8a4MV4arGUDZN6p8x4nKeoLoggmXGZhp7egOZDxunIuywEMG+UijPQsdggRS5dO+DF34lZY6WVl+FYCTXuZxG+UthdW/8AkJ3YPGxM8K8lW1zFs+TV8m3qHAZWl4Rr7nO4g8ShHU33yY6vUiTxB1sZWl13D7gG34leMiwrvtOotM4AfIaicRvkLBdxXIleuchPmPjJVhwYcTeZILmcBjIcH7nGbnzDDeQ/3TgfRjWzqA3DA0kYz6cxd37txmo6O4q23czDdDkGLBjIsiw+4ZhujqmPe/2CRgYjIbtWWrZNosa7w45lh0/tOQpGpl68g71uXvRrd5KDc7I6QszizT/ZhD7MJ0HnhCEIGhCEIAEDCH3zAwzvqPGe+2sr4ErBjqhHewE7636vZgWVKn3MPkdYyshjpiJNx7KJ9G2fMxKN9zjYkO/1Fj1Kfb5mLFltzhWcnc0HTOhrYoa08GZLEikY8i86Z1J81SyjgR7K6iK1HEapoowhqs6kLOtRix1OOb5PoqqGNWdaPunXgSX0jrlV2Ua7CP4mbylNh+A1IC419d4sr2CvMaNafpvwM9PvdX14kRmrZuwHmZujquS1PbcCNDzGx1W2mzZGwfuJKOeCulmuWmoV6Mh5RqqBPEz93X3VeJU5XVsjI3yZsYSYfDI0q202WfUfz6A+HtV+pjsfOtrcE/Uv6uvK9Sow4muDQfG0Qsfp3u2drA7Jlzj9BUa35nKsyjhhoGWKZqqO7uEVtiPUxX6IV19oUGV+ThqVO11LanPqYfJhGsjJpdSOIqN5NGXtwyh2DxBaLR4Mm5baBKciVq5VzXBQp1uNhitZIZMmvXkwZ8kaJU6mjwqksoUuOdR96KHUjtEXoorTLLndvD+Y+ufWV2THczptb2nWhK67pliPpeRNxDK0tqrR2dxI0Y37uyTviVn6fJ2FG9RwY2Ui8gxXEorCwD8bi1s439StW66s6ZeIuvLJJBHEVxH5loth1uKrAu2GkEZKOwU8CPlwaSynWo9cewlJYMZVbVWaQ7k705ba/VqlO9fcqq/ee3v5Imq9O4yPcLtaYT0II4Zzfhqf8jCH2YShzhCEIGhCEIAE4Rs7/E7OHf1Aw84/6lhv1OPoTILWT/G5sv8AqQ2r8cDmZFUsfXaDqK2PmiqKwLV55E01FrCpQpMhdP6KLUFljakqwLjfAcgSNibR3/zRS9F23EDRJ3OY6LfYFY8SFZkJ9mIrzVqfYbmc0Ys9GXEu8vp1VVfcsi04gIDkSJb1n3FCk8CLTq6e2Fc6EokyXRLyWqZQnaBqV2dSoqBUDUcfPxgvB2TINuZWwPym8Ww/yRXqBHcPEZ7PoCOnIrUeYy+Wn1GSYsppB7R/EO3R4iRma8DcPcsckqsbiybnEV7tingmL/XXLx3GQnts3yCDG+8seYyrX2Sk4snjqF9Z/cZYYHU/ctC2nQMo05OzH97II4IiyhEz49N9j4tNtYIIIMeXAxxz2jcxuH1bJxl0p2JOX1Bcw0w1IOBN0aaOy9aFIB4Erx1mpWILCUt/UrbQQPuVT0WMSdnmEav01fzs0eVnLZYGR5Jxsuu3SMw3Mj+nuA/cYJ+opbuBMf40DoaN8ntAg8GSvdpI7So8TDY3Vb0ID7lonVECd5POojjgjg0WNjUvaU0ASYl+nqK9oNzOWdSNmV3g60Zoul9TVkCto7mOP6K9Q4nTK7EGzppw9POOpUnYMnO1bHuVtf6kS260E/5CUgjG3hL6djozhNcGaLDorx7Atf3+JlUzWoA7RyZb9FzC2UEJ2WnSiRpfswh9mEcmEIQgaEIQgAThGzOzhmMxmT9WYNeVkUl+dSobEpqrbtUEiaXr4X3K+eZWV1KGPcNgyEpYzoh4Z6rqD1OUI0ojz2JeN/Zj+d0wWWlqx5kMYV1B5B1GT06q3gxbgh986kQ9K5PyMuez4753GWLANwZqSRTkVn9KUAEuYpun1qP3bj9trBV4MjWWsD9x1xAafHrHG5GfHBPEcsvA87kdsk7+Im9GeHLMUgbJkN1CmSLb7W+jqRSSx5m7EjJnVM0PQTUe8XAeJntEeJKxMn2WO+Nw6CLX2Ts72WvYIBqRlx1s4XW4hm727h9xwKyr3bIm4dC4iWw3HiINbJ53HPddf8txa5P/ALKDFdZq6GVP3siOAr+Ytnps5PxP4nRXUfBk3WxozQI2vEko35jHst/jqADCScJHRGSJwZdRYRGHIEhBiPMfSzQERxZvTHmwFsPxES/S3C/xJuJfpwT4kmzOV62AHImCOtMpW6PobB5iqMW2h+NyYt7HzFjI19RXJiuhMk0WWdoBEkBjsb+5BGUw8LJNDGxxv7jQkSsoSQZLDW1HMs/TgL5qMfqQHr7QxPMnenTY3UF0NJOqJ5k1htPswh9mEoRCEIQNCEIQAIGED4gBSdcWsshY8yodhrSS560iFk7jKe+vsG0nJY+ysGSsTG2O5vuLvoU+QNQpsIxVY8alD1XrTKxrrPM523p0RZPuGNWdEjZjOqLSUXRMx2Zl5Fj9zORDBz7sewt3Fpbi2h30ax8BG47RG26OrAcSAnqI9m2XUtOm9XpyAPlyYnCSDkQ7OgKx8RA9OL3eJrURbEBEUK1XzJ8mmZyMm3p6thrUi2emVB2JtzSrDY8xk0aPMdWSQhhbPTZPiMH024P3PQDUv4iTSD9Qf9EjTC1+nrFP3qS7OkN7Pb28zYitR9CcZawOQIytl6MpdnnuR0i1dkAyuei6skMs9Itxq33rUrbumq+/iDKxvY/Mwfg8iKDa+5qruiqSdLIVvQmPgS0bkMpFKLnHhpOwf72+8xVnRb1PAMVVg3VrrREfnFg5aF/alelOzuR2u7SBHLMHIA3omMWYt3cNqZuxNUsFrnMh4ix1DfGtSIca3f7TFJgXuf2mRkosdWk+vIVvuP1/I7XmRKemXr5BlrgYrVcMJzySQ/8A0Z0JrRzywIEs+n1hm5OpOqwxZQdrzK+2m3Fs3yBNrjrOa67RGW5rsKk8bl16dtT9Qir5Mobf77gNLvodQqz6gJ15hwSlpsfswh9mEYmEIQgaEIQgAQI5hAwAy3qrIel6yg2JX4+cltWnPMufUvaaxteZjbKWG2U6nn2vsZMvLc+r2GrV+Zl7x/eZ3jtHcthLcyN1Gw/USPpWEyFcTY+jwIvHxzptjj6jVTB3GzLTuUVedTq3DoUkyqYdvcrDiOYFjpkVhRoExFye5YQp3udrrspdWPhZu6jGj07BYfp0J/EcuYlvjKvo2Yt+Eo38hJq9xY/icUljFwkK+uYo2A+ZCyrxj19xPEzmT6jCXaEFFsDWu6r+JGuzqqh8mAmVu9R9ynR5lPkZl2SS3eQIyobNw2OT1qhVPa3MoMr1DaGPbyJQvZYRqMrsvpjOiNX6YXB69kb8mWGB1/kC86lBWyjWxuSWxRaoYDU2VaNSN1i5NOQgKaO5M9isjZ1PP6L78Rx2MSglzR6i0AH8yDg/o00xxa/sCJbBqceADKI+oa+OZZYXUkyNEMJmSQu4S/0FetdgMZs6XU4/YJYV293EU50IvJo3Sl/pVYb9gkurAqA/YJKBG4skBNiapMNIxxaQuu0bmf6xmV4NygAST1vqTYqEJ5mPyMi3Lt77eZWuLb7BGqweu1Wuqb1LbMqXKxu9T4mAw/jeGA1ozX5Ga2P09ewb2Juf6xE5sr3IruCnxNB0dwc6oDmZU5a2sDZ8TL/086v1GrtbYnXmEdWG3+zCH+RhGJhCEIAEIQgaED+YTh8iBhSdd1Z2qeNzJ5o9nuG+JdesLLEtqKEjUosVhksRcfM863/0MMq9a197SLc1OSe3gSTnVogKodgSkyFK/tOpkULrDJxRQe5G3qM1ZZs2p+opPeZTv5ST0bHVrrPdSdHSj2UhPBmqxVbZjz5Csrb8Sdk4NToe0BTKbIxbagQORFhJPwsrUX/pjJ/v9hPE2IITu5+p5t0KyyvMB14M12Z1YV07PGhJ2x7N5pld6h6gyqUBmaqrOQe4xXUM4ZmSedCLob2a9jmVS4rsaPYtOnl28xw4ZrXZOo2maQ/J1JVXdlE9x0og5NDuSRWWFg2lE58AOT8pY34YWssh2ZWOgU78mPCxSF1MXXosAOZY2M6Y/HErMffujiWrv3qFIhKQ8SJTc/7WGxC8KRxwZYV0V62ZDzUAPwipmtFfpgeTJ+Fk24zBgTqRQFH/AHDqPCypyFrbujPGiefpqcD1AlukY6Mvq8pXTg7nm74uSP7ldZAEt+j9VI/tZB7SJCdf2jNRsS/4MdVt1ncqqc7HZebBJBzKPaPbZsyKFckZ31O27gFlQlZCcyb1XI/UZXHgSFbYTrfGvqdSeIFJfold77V87mlxCLqErfnQmapLG0MBxLKl7ywCAgfmTcs7JzaZc5XRqbK9qQDD07g24/Wa+SUERRkdmlusl/0VVsvD1HuA8mXrt5dMkaP7MIfZhOgUIQhAAhCEDQgfzCB8QAzfqOkX21jUrU6Wo2fEu+t/F0YzM5fUnWxlUzz7vSvWEbOxTWWPkSotpNm9CaCsPlV/IeYy+MtKkkSSkIUCK9O/jwJJwHLW93bofccNqmwgjid/VU1bUDRaUctWCYGZcA57TKjJzH5Uc7km07c8+Ywcb5d/nUatKIeEvpFDqPcYeZZ2IlyFXicAM9Q7V4k8Y44JEjObcjeRQHoisxKyHmYduOvx3Nh2KBpQIw+Mtp0w2Iyve9mqbMGGs7iCh2ZoenqacPdvDGWj4GOhB9sSt6rcqjsXjUs7FPpGSkzlVoYuv0fEo8gmrIZW4kivIKuCPzJt+AuenuKdECNBKLxmxkypruAbYMnU5Ssw7jKi+k0WFQ29RpHfu8mWdafZVW4aa3KrCaXzK9ne19KdmRKC9rheZddIw/8A5+n8akpLitGd2o5X0lr0BeScXpVWPZ3Ecy8rrCkgeJ16lceBucjub6RzuTIJO1KDxM7nVPReX1xNW1BH7RKbqYLN2Eczap4zNIWNk9wH1LfGsU1kfcpkx/b5krGtFbdxPEpYtehmhe5S4/DZjTUva2ysn/qKbfkANztNqmzWpnLEGEeqvsIGpdYGIzkc6EFw1s0wEVc9mMvxkuQ5Mt6WpOzzLj01UKEsUD7lDh9RaxwrTTdFG0cj8y9Po7zC3EIDxCd5IIQhAwIQhA0IGEDAwqOtBQgLTFZSgXlvrc1PqW0qUQfcp6enG1Cz+JwWx1lox6G8S/YAUaERnsSCNeY7TWKLGGuJIatbe06nLJNFoVaUKYhIJ7eYUdJbIs2V8eJokqQHxJNAVTwNQjIr8KSMnldJeuzcbGM2iupsMmpbF3Kd6ilh0OI3M5p0sax3rwsTbEAyoy/UHbsINydlY1mUewb1IlnpuzWwNmUrUfZGRqZX19fsawb4Eu6s7vrDj7lLf0G1fCnck4a2UaqdTxKWKGdCutouhaLaHJOiBMX1K92ubn7msLItLHxsTPX4ZuZmAi0NJ9k5JlOL2VZrekAWdMU+GPmZyzBImh9N+fZfkCdF0ouPQi9HLui12t3GMf0iitudTS5BVKyAso7tljsTljY/0ZkU4FYPdTrckYqWY9nuMP43Ga7WqJIGxFrnvc5rKcCa22CTbFdQ6qcddDyZXV+obQ/IJncjCuzbO4KdCPU+n7W1pTqUiq0uy0a2yywOtpc4V+Nx3PpW5w6cyGPT706cb3J+OjqvaedSE8T2IOplc2Iz8aknH6K9lZ2JaYuP3PthLipFrTQi8ykKjHf01qLNdp1FHFNbAhZqLVUtyJHelG+ospF3SmRcRz2DiM5d/lWEnBVqU8SM2OMi4A+IRi2RnVhEwUAuDEzb9IANO1mVvwGo0y+Jf+nLS9LA/U6qVjIyj0XohAQneSCEIQNCEIQAIa5hON/vUAKHrtSPkVF20JAtyUUGuttyb6iUe5VuVftVqO4Dmclj7Lx8GQxd+0DZHmSEI0QPIjXelNbMv7jIleT2v3H7kbFqOiDwsVbUeWzjgSOCHQOp/wBxQJP+pyNHSuyRvuHmN2VhgJzu/E4WImBiE1oEs32ydWQ4PgSL3DXM6t2jHUhHEkewrb7gJGs6bUW7u0bMfW/Y1F+5xN0XimU2X00Nwo0JCbB9pT+JomPdE2Yq2U6M1MlKtGNvxtkkQ6cxxsktriXtvTiAdCRLMQIn8xub8OSUAu6grOBvictVbFBQ73IRxe9/EnY9Jr0BFfQyr60htjMeAI/0fAZuoEWL8dS0roG9/cm41ft290bk8LV1/o5Tg1VbAAj6VBTxoCcazRjVl8nyOjDtzDRGtyItQJ8ajvuhjOM+vEHIZRHFQAcTpft+4yGPmBIP+4g+C3s39RonnicJMRa4pTZPM2KMbwU+jwOTGVsKv2kaMjDJPuhhJjFLO19fKdkFiOab0lJkV2r7djASy6BWtfudp2NykNNZ+RGjLn06P7dmj9ytb1nPPwvQITi/7nZ1kQhCEACEIQAIEcQgf9zDDM+pNm6sb1Klq7O06slp6qrZ3rK8alStD+1stuck/Tpr8G7D2qATsmQ2PcxAkoUs7bJ0BGLnTu7VHI+5KXZXwTiZxpu7H/bLmsi75IfjM7em/A5nMbNtxWAYnt/ESUCkZmn0DwPM4xOtGR8fPptQEEK0lFe5AwO5JwKqQw5Ma7iI+68SOVIPI4kmmUTQ9XYdR03aEjD+IhiZpjiWNL93Md97jUhYrg8bkhlG+I6ZNoU9gK6ldZSxYk+JPCfc6wB4msm4plWuPpt6klahreo92jcUBr6gbxSEouvkYPZo7Hidt2w0oiL0NeIN+Zv0avQa3YjL2HcQpOoNz/uSZZI6CY6u/uNIrb8SQqwUWa2kd5I4ndA8fc65FS7Y6ldm9TqqUhOW/MqoEnIk33Ljqe88ymsymyLiP8ZEsvuyn2xJEfqXtHjRlVDonKQ/WdNoyYvzX4toyPSUf4kaP5jopZH1vYMaLJkgVv282S89NbCWDe+ZQW47ivYaXvpatq6n7udy0PSNhotahAf7hOo5whCE00TVYttSWIdo6hgf4MVMT6E9SVXYtXScpuzIrHbSx8WL+P8AYm2gKnqCBAPmE40wYpOvIXUTN2GxDpTNL1u3tsrQ/cpsnHb9ynxPPtlkjor8IFws7PPJjK0dqln8xx7HDfKM32kjQmFBprBsgCR7qSw2ZLrqJGyv/Mbs2G7RyI2j4QCzKfgSNSVR1i7H0tgJWIZPlwJxqvcHadTcTM3C7xerY94AYhT/ADJwFdg2rhh/Exd+K1Z2oInasrLxxtWOojgmOpmvaognXiNMh/EoKuvX604O5No62jH58RHWP8hY0/FxLNV3KROqYxYEkSYvVsb/AOwQUBXLSyK6EbKd0if1THP/AJBD+pY//uJrgI2SuwCAXZkM9Rx//sE4eq46jhxGUDZSzCyAA4Mi5lodfbHmV79apB33iQf6qn6g2E/GHHoeD3stUrJEdSn/ANpQ2ddIJ7BuQ7etZVp7U2BFVYOw1VltNI29iysyuuVVbFQ7j/EztjZFzfNidx+nD47iD/zHUEhXIev6jkZJ+wsaUF+DyY/28aAna01yBzGzBPRVVZrG5IrdWbWtTlQ7/wB3E7YhQ7C6mNhg61BHySPp7nZ/MYquPbox2p7GOh4iPoUdr9yzhjNT0NeykjUo8fHKjuYy66Jb3o4/Bj1S1k7C4AA8QnBOz0DnCEJkfW/qSrAw7enYzd2Zcva2v/Ep87/kjx/+YGN4j//Z',
'queridinho':'data:image/jpeg;base64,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',
'veg':'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAA4KCw0LCQ4NDA0QDw4RFiQXFhQUFiwgIRokNC43NjMuMjI6QVNGOj1OPjIySGJJTlZYXV5dOEVmbWVabFNbXVn/2wBDAQ8QEBYTFioXFypZOzI7WVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVlZWVn/wAARCADwAUADASIAAhEBAxEB/8QAGwAAAgMBAQEAAAAAAAAAAAAAAAUCAwQGAQf/xAA2EAACAgIBAwMDAwMDBAEFAAABAgADBBEhBRIxBhMiMkFRFGFxI0KBFlKRBxUzNDVDcqGxwf/EABkBAAMBAQEAAAAAAAAAAAAAAAABAgMEBf/EACQRAAICAQQDAQEAAwAAAAAAAAABAhEDEhMhMQRBUTIiFEJh/9oADAMBAAIRAxEAPwDH6N9J/wDdiM7PBGEp0qA6Np//AIJ9Nx8ajEpFWNSlNY8KigCQ6fiJg4GPi1ABKUCDX7TRJbCMaCB8QgfBiKE/qC8UVJv7zhuq2++/H2nYeq6y9dIH5nMXYmgdDZnn5cd5bOmD/gU0oe4bEa4i9rg6kKsVh5GpsHt1Adzjc12yW+Sy3LSvW4Jmq4mZrcW+9a9gkx1V0ygIvxnPLHR0RmK7MlRM7dSC8aja/pSFuBKn6TVWncw3J0FqQvHU07D8eZFepA89vEvGBQ7aX/iMqOj1e3ysNA9dCxeoLoaEn+tBjUdKxyeF1PLOkU6icQ3BWMxD9xJDIT8ibP8As1LH4zPkdGbzU2hFoK1lRsB8SQaLr8TKpb4niZnyMmlvkCYaR6hyWgpicZ9h/tMtTKuP9hhoDUNS4HEgXmD9WfuDuSGUf9hMnSPUbg8GbRGphGRv9pdRaC/J3DSPUMGs7axuVBh5lN13cdAcSHcdcAxOI7NHJO9w7wDsiUpZrz4npfZ0p4jjwIv/AFGuQJpoytnUV3OVTjiZP17IdKpJndBcGEqR1gsBHMibKjcnyG5z1ORlXaA2AZtx6WGQhsbc1SMJTR2tQ/pLo8ScroH9BNHjUs3Nl0cjfJ7CEIDIX01ZFTVX1pbW3lHUEH/E+b+svSK9PRuodNXWKP8Ay1efb/cft/8AqfS5C+mvIosptXursUow/IPBgmTKNk4QhAoIHgGE8bhSYCEXqjIpx6qmtIHM5DM67QpIr0Zv/wCqLMMXD7SRsnc+fMCAPJMhxV2axf8AI6yOv2v8UE2YFF2chexiJl6H0c5X9SzhftudTXjLRWK1E5M2VJ0iWxHh4Yxuoix3+IM7JslGx++thpROazcRzvtBmNMu/FQ1nZEyU9Rrjdsfp16oWFHI2JDJ6vVZU3aeZyFh3aX2eZdWNnY3NEenixqRM52TXkmwE9u51/ReonKpHedanIsulO5OjKtxx/TOhGXPxzu7chF534i/I6vVUCGYTnj1C+xNbOzFt2LkZVmu8jcFG2YPDR0FnqWqtuDGeB1KvNr/AKbAkzhMrouRQncxOpp9P5LYGV2vvtMtwVE6Gd69PcOV2Zntwq2b5JJ0dUoc/WJoGVU/y2JgyGmjEnSqSd9sDjVo3b7f/wCJsfKrq5LgTNl9Uxkq7u4bgK2Qt6fjnkgAytMfHTg6ik9aXIuKK0tZLCO8PsQoaYxfplN4JTQmK7pFtQJraX4eX7ZAZozF6WD4kRUPk5azHzazs7IlX6jIQ6KkzpszIqqr+ZEW1ZONkWBV1uPSUmYFyWI+SkS+pww86McDEx7NfERdmYPbbqk6iUQciL1NYAPsJ7X073mArGvzNuDjWJ8bfE3K1ddnZVyT5P4nZBcHJN2ypOlWJWAjAtE91edR1JFcHt3Oma8YyaT52N4/aaKa1uCteB3zWjJm/F/9Ws/fUu8zxAAoC+J7vmUjKz2EIQGEIQgAQhCABA+DCB8GAjgv+qH/AK+H/M4NKrLDpFJ3PqXrPAXPrxlf7GKKum4+GBpQTMck+aNoRuJn6Olgxa0Ze3U3m0VuQxlqt3J8V7dRd1BH7C886cf6sTjR7fmhb1VvpaX24tNqjQB7oiybPcrQ/dZvwM1hX8/7fElquUTF0eZPRdHa8CYMjH/TeDxGF3WDaSg41FGVcX7gx3NoX7N4eTKHR57qEcmAKtoBhFj9xJ1PaqL3G0Jm9I6o+a32dFj1AMp3sTeaKktRhqcsgzax2hiJtx7shebWJ1HaXRT8iMhx1vIX2VQETnm5PEtzM3vGmXcxnJReY7cjSOaKJe9bU3xJmrH6lkaO2IEXDIFraWacet7X7NSZRS7CWWD5LLc/IuJ7mOhFuRkXWbUudToGqo9vs47opzMB1O1HEcHEwlkizBS71t3BuY0p6teF7SeIvGI45+0mEZftLk4srG4jH9baxB3NtGfcp+qKK21NCNz5mTguztjCEkXdQfKyvDGUYePlY9gcEnc113amuu7sG/O4OVKg2UbMXMuRR3AybX2vaGAMzDJGuRNNWUoXxITIngN6ZrBNWCXKEC99bct5imzIDrzxLenObO4d3jxNoz5OTJ46irGFVvZZ+W+0a4zEuGsPmKsehmtE1M1gvRADoTezgkdGCAo7fvPZGrQqXfnUlLMj2EIQGEIQgAQhCABA+IQPiACX1EdVV/mJFJJ+Yjz1DoV1b8xGzbHM4sn7OjG/5LV45J4/Ez5z+5X2hZ6QzEH7CXaD6JmeRCfKENlArU9w8yVSr29u44y8dCgJ4EX0UVvZw44mVMzURXkYz959tT/MoXDssbkGdZ246qFJG5N8RAAUA5lJtG0Yo5ZOks3JE010riKQRszolxzrWpmyOnF+dSZNsUoL0c5lX7O1GpguybCw0OJ0V3St/aVnpSlfHMuMq7JWMSNUbq+/xMb4TMSBudR+g7V0BJV4Y9wBkg82noUkc90zp5S75DYjnIWrFpazYU6jCzHSpCV4M5vqKXZBNfcSscZ65f0JJ0J7M+z3zYG2NzpOn3rm4ZJIBAnOt02xCR2nUc9Ir9rDK/3ToyaK4I0snTV3uVP5lzdPZ/Cf5jHBwwU7yPlN9xGPjb43ORyafBUZNHNHEWpwryy3AVgGVtCeW2+9kc/mMaqlK6PiPcaN4eRKPQrON2Dhu6ed4U6L61JZ2QuNb2pzF5dbbdnjc0ir5Z1w8toYe8m/q3LVsB+ltzKmIGA7TGOLiV0L32HiTI0/zit+8jngRp02vhe3gxZZkrZYQv0/aMMFm+IWEG7OXN5Osf4ysti8xtXQvcGYcmKMZyrr3eY1bJ7e0TtRym9RxqeyKElAZKbGL7PYQhEMIQhAAhCEACB8QhABN6gANdZ+8RWbPniPfUO/br7RsxRXX3n+pxOPJ+jeH5I1KxHbrgy8VhAAZNAAeToDxJN/UBA8xNopCf1DnpXi+2h+U5FMu+o7DHZjHrVTDM+bcbmN617fj5lRo0orbPyTaCzGdp0XPruxQLGHcJxYXtHyG5Kq50b4MVETimGk+kJdSeO4blhUMOJ84PUb6hxYSROo9N9XbKXssOzMZQaDodWUhuNSoYny8RgijfM9bSmZ1YWjEcNdeJkOC3u8nib78uqn63Aiy/rNKknuEegmkXPhAjRO5kPTE39ImY+oagTzK/8AUdXaeRGoP0PSjRd05NEdoi/9J7TfEcTRX6hqtbtOuZuT2712rDmDiwcUL/esRNKJlvtttUAk6jk4Z/xPUwlJ5EzaaIcEIP0rDRA5lntZAGlB1Onqw04GtzUuGgH0iNcgoUceOkta3dYNmeWdCIPcBqde1CofE8b2+35aEu36NeDlKcKyoa1I5eLkWUnggR1nZNOOpOxKcHNTLPbxqCT9mbic7iVMp7G+0eYgNRUiXdRw6a2R1IXfmSVV7V7G3NoY23ZlRf8Aqu61fyJrS57LkEzU1oXDEeJordP1A7W1OtCbOmq4qUGSkKj/AEkPmTlmLPYQhAYQhCAwhCEACB8QgfEAE/X2VErJOv2iVr2sOgvH5jf1Gq9lRY8xMpH8CceX9HTj/Jb3HXncyX574xOl3Nap3gnwBMmUqsCGmE5EydHPdSyTlWdxXUxIwB5Pibs2n5HXEWvQ/PZzLhIUcvPJqD12OF4hlJVXV3AjcW1+4pJI8Smy9mfTH/E1UbZssiZtqUW/5jToBON1ZE38TFWIpZdjgy5L7KLhaOWUxSRVpn04WD7RX1Tq1eGh2eYpT1FX+nUE6fU5vquXZl2k+VmUcduw0lfUus35Vx7WIG5Ql1ti8kyKKuuRLlesLoeZ06YpE6SBX47JmfQZ+3epu7qmr1vmL3Td3x8QQGh6zXooeZsx+o30AHZ4mbHYa089sdSdLzFJFHX9H60mQoS3gx6jVv8ARoifOKGNY2OGjLpHXnryhVaeCdTJxsR3aL2Hjky7u7V0fMx0XqQGB3sT2+4LUX3wJz02+BsMrJWipmYzh8/1BY+SyIToSzrHV2uc1VtuJ0xd7sPn7zoxwXsRfZkX5Y2xOox6K3Y+geYoN4Re1Yx6MwW3uc6lSiO0dJl1HJRVJ0RFbU5VFmqyWE2351bFVQ/5mvGtSvTNphNISSOVvkX0dTaluy9CNxri2497qytzPXxsbPVvgATM+P044uQo3xvibvoTOyq/9dAPxLPtIY/xoQftJ/eNdGZ7CEIDCEIQAIQhAAgfEIHwYCEfqNe5af5iZiCe0R16kftqq/mJ8dRsu04836OnH+T1+5aDo6i7ZY/I8Tdfb7m1XxF940NDzObJ2TNWVZK1MPMwGtnftQaE1DHZ30TJ21+3oJ5kp0RttmC3ECKQfJmK3o7OQwm96bRtnJm3FuQqFaaLI10PQ0c+2Ffjj47MztkWpsOhnW+0HY6GxKLunLZ/YJUcyfYamjkltLtvUsawquzHF/TEp5Gphsx/cBUCbLImx7jMS2o+/lzNOHje4C7SCdJYvsbjerDcUhVEc5xrhi3GZVx05GuZnfFei33NbX8RmyihNv5ltHbkLsaP7TFZJIFN2JMq6vWgO0yWPbWtPyHP5nvWMT+tpBoyqrHamjusHE3TTjZe4Re4tYe3xCsqjdx+oTTSKrqW7RogRUpb3irfmVFJoNw7fpfVkrxQbG+QizrHqB77DXUe1P2iynEtZdhjozVjdIJs23Mx/mL5DcMKks+02zGaPbyn47dAzp8PpePTWXZRvUS5WQ65jheFHiLXfRLyGG7FelVLiFdh3pSRNd1xvq0eTNHTsHuAJWJz4Jcme4n0/L/mNMdLD2leV/EKcZFsCuNCMaqvZB7fEMabYIlQ7BtAduptqtFtqg+RF7OQwIE34aAOGbyZ2L4NnSUnVKyUjTzUJL9pafFGTPYQhAYQhCABCEIAED4hCACP1L/4qf5iZ3IrAXyY59S8JV/MS9hXTHxOTL+jox/k8qTs5PJMpen3LN/iaEIL8+J6XCd0ycUxpFfsgFT95D2Q1wbUlZeAFMuGioZOSZjNG0EibYlVyjuAEzZODUF+IAImtXK+ZG4huZk2zXQmLlxyv0maPZsFZ1zAuAZMZOuIkJ4YinIwbrGJJMsw8JRxYI3SwHyJ41YPI4l6iJeOvRiauipvAkRbUuwAOZO7H720JhvxXTxuJNnNLCzF1en3EPYYo6dbkYeQAQShMfV0ux0wl56YHUHWp0RnUaYtpleRQmQFbXJgvTVsTsbkS9U9twCOBNYYa2Jjrfoh42Icjo3tN31nQ/EUZeJ/ULeCJ1rtZcCoHEyt0t7CSRNYZWuy1hYj6XkWC322G1nS0XKugVHMx19M9lydTWtBVRvmLJJSfBDg0y6wtZwDoGJ3VFzGRhsfmOB2quy2otyTW9pYeZCs1jgbI/p0Fg7RsGMkpCKpU61MFdyKNn7S9c1Suo3FjfjyXo3qy+4pbncvynDAKh1FuNYtl6nu3+03WaZzvjU6sPHZO249ksUd1gU8keJsBY5Sq3x1MVfwYMp5mmrbZKs58zpTtk2dXV/4Vk97kKeaV1JiWYPs9hCECghCEACEIQAIHwYQPEBCT1GhdKdfmLLh/RC/eNPUZ1XUd65iqh+/anmcOf8AR04vyYSxU/xIu3cf5l2RQa7P2aZcjSjsQ8xJloz5FvPb+Jbg5vtOBZ4mcp7fL8kyq1e8bHEhq2WnR0wYXAMutSm5T/iIcbOsxW0SSI4pz6r1GyAZnKJrGRXYNcysb8zb7ZcfHRlDUspPdMXE2Ugpt1wfMt9w71My1/Libaa9+RBJg5HlabbZkmp79kiX9hHiTVdy0ZsXGgd2gJqWk+3oiafaA5gfxAzYvux1PgcypKCvmNCgaQdVA1E1Q1FMyIgTwJ77uh4nr8nQlF9i0ISYJNmkV6JWOntknUUZXUANrXzM2VmtaxAOhMk2jjOqOCL5ZY19lnkkSHexGp5CaqNG8Yxj0GyBrcBwPMISqQ3G/RJHZD3KdETVj9RsrJL/ACH7zHCPozlgi+zocbKryU13drfYRhSVWysMeZyCMyMCp1qOek9QByUrs5BPk/aaQkcHkeNS4PodWlpTXjUnK8cqaFCnY1wZZ+06Ls8p8HsIQgIIQhAAhCEBhA+IQPgwEIfVAJSgD8xSh9pgY29Tt210n94lsbupLGcuVWzpxfk2NrIqJ+/2ixqPZJd+ZZh22Ly3CzZfWmRXsGckrTLEVgNr9x4WUtsH9ptsqdGIPCTM69x0viUmUjO6AjxKQjq21JE3ABRozxqQay3iV2UiFfUcijQ5Im9Os1soFo0YsTg6I2Ja3TxaO4cROJVjevOxrNEECbK7qSOGE4+/DtpfQJH8SC25FfAJi0Ieo7kWof7hPfeT7ETiP1uUPBM9XqeUDDQTqO3NvHBnncfM5AdZyFHIl9fXbAORDSO7On9zUpssJM523rtngDmUt1u7W9Q0WK6dI6K1hWhsJnOZ+W91hAPEi3Urr003AmbZJlRjR34oKtTDQ1+8J6FY+BL68K+wbUcTTUbLLjXszwl74d1f1akBS5OhCx7mP6Vwl7YlyjZE8GLafAitD3oL2Uwl36W7etS1em5T/SBFqQnlg/8AYyeJ6CUO08za3SM1RtgJBunZNa70DKbXoWvE1TkjqvS3WfeQY9p+Q4G51k+X4uJmY1qX1j6Z9A6PmjMxQf71+qdGOVo8XyscU7ixjCA8QmpyBCEICCEIQGED4hA+DABD6nLCurtGxuIgVdD38a+06H1CSEq8a394kuoS5Now7hOfI7NsfRiLW5B7ANIv3l9V3sHt3uDWmmsKF8eZk7vct2OP5mDRozdetdw+J+Ri8g0MQRCy9arB2tzL1uruADkbmDVMtGcKAe88yFjGz6eBL7au3lCCJFSoX7Ayky0ZzWAOZKtmTweJY9YddhhPEp0vJEpMZCy4MeRuerXXYu5B+1SVGjJ01k/eOxFLULuVHGB8Rg1Pb95UU7fvADGMX9p6MbnXbNW2XnUsS062ANwEYnxhv6ZX+l0TteBGJdiN6EqvtdELEDmVG6Kgk5UhfVUb7eysc71GY6PfiILcgD2z4mbpBJ6gux5M7P1Im+lVKOJcV/LZvnyOFY/pyT9lZ4Eml51ocSt17Ts86k6wrnfAMys56Ivtj8mnnt/7ZY9O2+oSwBUA5ETYEEsKjtbme9vYe7c9cg+NEyyuoa3Yw1IbEyKIbn44jCopSv1fITFZkpWuqyJXVatpO25glbIZsttbIOu4iUCy2k+24JU/eVq/tWc8zYHN1ZUr58GbJEpAz9igId/tHvpgsardrrmJ6aEoTbsC37x56fJNdvjW5vjZnkQ5HiEB4EJ0GIQhCAghCEBhCEICMedgV5qgWkgDxqZKuh49TbVmO425hE4pgpNC1+jY7+ZQ/p3Ff7kfxHMItEStTEDelcNjssdzw+lcM/3sJ0ENRPHENchLX6dxkGgxP8zx/TOIx2WIjuEW1H4GuX0R/wCmcT/cZ6PTeKBruMdwj24/B7kvojX0xhj7kyQ9OYo8Ex1CG3H4G5L6KD6fxiNbMgfTeKTvZjqENuPwNyX0T/6exdanh9O4utcxzAg/aG3H4G5L6JR6cxFbWzqJ/VPTacLpgsq3vep2W9ic1642eiLr/dE8aSZr483uo5Do/OdXv8z6NkYdefiJVZsACfOukNrOq8AceZ9Mx3Vwva6k68CTCmqOvzr1Jiz/AE3iH7mRHpjEDbDGPIS9uPw8/cl9EjemsVvLGeH0ziH+4x5CG3H4G5L6JU9N4qeCTPLfTeNZ5Zh/Edwi2o/Ba5fTn/8ASuHr6mnq+lsNTwzR/qEaxxDXITp6exU+5P8AMvXo+OniMYR6IhqYos6Fj2N3MzTbg4NeEpFRJB87mqEaikS22ewhCMYQhCABCEIAEIQgB5PdTyEBBDUIQCw1CEIxBxDiEIhhxDiEICDiHEIQGEIQgINQHEIRjADUVeoscZHTGUjeuY018ZVlV+5jun5GpMuUVilpyJnyZSQ5Ckgg64nS+ib7bOrXI7syheNxF1DHOHnPWR5O459C/wDy9/8A9s54cSo9zPUsMpf8O+/MOIfmE6TwQ4hxCEBBxCEIDDiGoQjEEIQiHZ7PIQgB7CEIDCEIQAIQhAAhCEAPIQHJI/EIEhCEIAEIQgMIQhAAhCEACEIQAIQhAAhCEBBAjmA8Q+0BnG+runHf6lBzMnoXnqtxPB7Z22VjJlUtXYN78TmvT/TbcD1FkbHwI4My0/0mehDPeGUH8OsH3hD8wmp54QhCABCEIAEIQgAQhCAghCB4IEAPYQhAoIQhACNVi21JYh2jqGB/YyU4n0J6kquxauk5TdmRWO2lj4sX8fyJ20CU7QQJ0ITN1K443Tcq8ea6mf8A4ECi8aPP3nv1c/cRb0XqFfUenparA2f3CMt8bEAaD94Q1rmECQhCEBhCEIAEIQgAQhCABCEIAEIQgIIQhCx9Brf+JEKveXA+X5kvtAHjWoUFhCEIAEIQgAQhCABCEIAEP3hDX3gIPp5+5nh0OfvPd8bMW9b6hX07Ae1mAsP0iBSQzHIhM3Tbjk9Nxbz5sqVz/kTTAAhCcj639SVYGHb07GbuzLl7W1/9JT53+5Hj/mAm6R//2Q==',
'crocante':'data:image/jpeg;base64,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',
'brabo':'data:image/jpeg;base64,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',
'gourmet':'data:image/jpeg;base64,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',
'monstro':'data:image/jpeg;base64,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',
'sonho':'data:image/jpeg;base64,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',
'vegano':'data:image/jpeg;base64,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',
'apimentado':'data:image/jpeg;base64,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',
'tort-trad':'data:image/jpeg;base64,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',
'tort-mex':'data:image/jpeg;base64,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',
'tort-veg':'data:image/jpeg;base64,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',
'combo-barato':FOTO_COMBO,
'combo-casal':FOTO_COMBO,
'balde':FOTO_COMBO,
'batata150':FOTO_BATATA,
'batata300':FOTO_BATATA,
'onion150':FOTO_ONION,
'onion300':FOTO_ONION
};
const CAMADA_CORES={pao:'#e8b06e',molho:'#f3e9c8',molhoVerde:'#b7d99a',carne:'#7a3b26',
  queijo:'#f2c14e',bacon:'#a63a2e',salada:'#79b657',extra:'#cbb59a',ovo:'#f6d97b',
  vermelho:'#c94f42',folha:'#efe3c2',frito:'#e0a83c',bebida:'#7fb3d5'};
const L={
 base:['pao','Base do pão','base apoiada na bancada'],
 baseBrioche:['pao','Base do pão brioche','base apoiada na bancada'],
 tampa:['pao','Tampa do pão','fechar e servir'],
 tampaBrioche:['pao','Tampa do pão brioche','fechar e servir'],
 folha:['folha','Pão folha aberto','sobre a bancada'],
 enrolar:['folha','Enrolar e fechar','dobrar as pontas e enrolar firme'],
};
const molho=(rot,ins,cor='molho',onde='na base')=>[cor,rot,`3 voltas de bisnaga ${onde} ({qtd})`,ins];
const MONTAGEM={
 pesadelo:{ponto:'Sem carne — ovo no ponto pedido na observação',camadas:[L.baseBrioche,
   molho('Maionese da casa','maionese'),['ovo','Ovo','fritar na chapa','ovo'],
   ['queijo','Queijo mussarela','sobre o ovo quente','mussarela'],
   ['extra','Pimenta do reino','finalizar a gosto da casa'],L.tampaBrioche]},
 classico:{ponto:'Smash bem prensado e dourado dos dois lados',camadas:[L.base,
   molho('Maionese da casa','maionese'),['carne','Smash de carne','prensar na chapa quente','carne'],
   ['queijo','Queijo mussarela','sobre a carne quente','mussarela'],L.tampa]},
 leve:{camadas:[L.base,molho('Maionese verde','maioneseVerde','molhoVerde'),
   ['carne','Hambúrguer de carne','selar dos dois lados','carne'],
   ['queijo','Queijo mussarela','sobre a carne quente','mussarela'],
   ['salada','Cebola roxa','3 a 5 rodelas ({qtd})','cebolaRoxa'],
   ['salada','Alface e tomate','1 a 2 folhas de alface + tomate ({qtd})','alface'],L.tampa]},
 queridinho:{camadas:[L.base,molho('Maionese verde','maioneseVerde','molhoVerde'),
   ['carne','Hambúrguer de carne','selar dos dois lados','carne'],
   ['queijo','Queijo cheddar','sobre a carne quente','cheddar'],
   ['bacon','Bacon','sobre o queijo','bacon'],
   ['extra','Cebola caramelizada','sobre o bacon','cebolaCaramelizada'],L.tampa]},
 veg:{ponto:'Hambúrguer de lentilha dourado dos dois lados',camadas:[L.base,
   molho('Maionese da casa','maionese'),
   ['carne','Hambúrguer de lentilha','dourar dos dois lados','lentilha'],
   ['queijo','Queijo mussarela','sobre o hambúrguer quente','mussarela'],
   ['salada','Alface e tomate','1 a 2 folhas de alface + tomate ({qtd})','alface'],L.tampa]},
 crocante:{camadas:[L.base,molho('Maionese verde','maioneseVerde','molhoVerde'),
   ['carne','Hambúrguer de carne','selar dos dois lados','carne'],
   ['queijo','Queijo cheddar','sobre a carne quente','cheddar'],
   ['bacon','Bacon','sobre o queijo','bacon'],
   ['frito','Onion ring','sobre o bacon, pra manter a crocância','onionRing'],
   molho('Barbecue','barbecue','vermelho','sobre o onion ring'),L.tampa]},
 brabo:{ponto:'Dois smash bem prensados e dourados',camadas:[L.base,
   molho('Maionese de alho confitado e bacon','maioneseAlho'),
   ['carne','Smash de carne (1º)','prensar na chapa quente','carne',.5],
   ['carne','Smash de carne (2º)','sobre o primeiro','carne',.5],
   ['queijo','Queijo cheddar','sobre a carne quente','cheddar'],
   ['bacon','Bacon','sobre o queijo','bacon'],
   ['extra','Cebola caramelizada','sobre o bacon','cebolaCaramelizada'],
   ['salada','Alface e tomate','1 a 2 folhas de alface + tomate ({qtd})','alface'],L.tampa]},
 vegano:{ponto:'Carne de soja dourada dos dois lados',camadas:[L.base,
   molho('Maionese de soja','maioneseSoja'),
   ['carne','Carne de soja','dourar dos dois lados','soja'],
   ['queijo','Queijo tofu','sobre o hambúrguer quente','tofu'],
   ['bacon','Bacon vegano de arroz','sobre o queijo','baconVegano'],
   molho('Barbecue','barbecue','vermelho','sobre o bacon vegano'),L.tampa]},
 apimentado:{camadas:[L.base,molho('Maionese verde','maioneseVerde','molhoVerde'),
   ['carne','Hambúrguer de carne','selar dos dois lados','carne'],
   ['queijo','Queijo cheddar','sobre a carne quente','cheddar'],
   ['bacon','Pepperoni','sobre o queijo','pepperoni'],
   ['salada','Cebola roxa','3 a 5 rodelas ({qtd})','cebolaRoxa'],
   molho('Geleia de pimenta','geleiaPimenta','vermelho','sobre a cebola'),
   ['vermelho','Pimenta biquinho','finalizar','pimentaBiquinho'],
   molho('Barbecue','barbecue','vermelho','finalizar'),L.tampa]},
 gourmet:{camadas:[L.base,molho('Maionese de alho confitado e bacon','maioneseAlho'),
   ['carne','Hambúrguer de carne','selar dos dois lados','carne'],
   ['queijo','Queijo cheddar','sobre a carne quente','cheddar'],
   ['bacon','Pepperoni na chapa','sobre o queijo','pepperoni'],
   ['salada','Rúcula e tomate seco','sobre o pepperoni ({qtd} de rúcula)','rucula'],
   ['extra','Doritos','finalizar, pra manter a crocância','doritos'],L.tampa]},
 // Seu Monstro exatamente como no receituário: 2 fatias de cheddar em cada
 // carne (4 no total) e 3 fatias de bacon.
 monstro:{camadas:[L.base,molho('Maionese verde','maioneseVerde','molhoVerde'),
   ['carne','Hambúrguer (1º)','sobre a maionese','carne',.5],
   ['queijo','Queijo cheddar','sobre a primeira carne','cheddar',.5],
   ['carne','Hambúrguer (2º)','sobre o queijo','carne',.5],
   ['queijo','Queijo cheddar','sobre a segunda carne','cheddar',.5],
   ['bacon','Bacon','sobre o queijo','bacon'],
   ['salada','Alface e tomate','1 a 2 folhas de alface + tomate ({qtd})','alface'],L.tampa]},
 sonho:{ponto:'Carne de panela desfiada bem quente',camadas:[L.baseBrioche,
   molho('Maionese de alho confitado e bacon','maioneseAlho'),
   ['carne','Carne de panela desfiada','sobre a maionese','carnePanela'],
   ['queijo','Queijo prato','sobre a carne quente','queijoPrato'],
   ['salada','Rúcula','sobre o queijo','rucula'],
   molho('Molho de mostarda e mel','mostardaMel','molho','sobre a rúcula'),
   ['frito','Cebola crisps','finalizar, pra manter a crocância','cebolaCrisps'],L.tampaBrioche]},
 'tort-trad':{ponto:'Carne moída refogada e quente',camadas:[L.folha,
   ['carne','Carne moída','no centro do pão folha','carne'],
   ['salada','Repolho, tomate e cenoura','20 a 25 g de cada ({qtd} de repolho)','repolho'],L.enrolar]},
 'tort-mex':{ponto:'Carne quente, queijo derretendo',camadas:[L.folha,
   ['carne','Carne','no centro do pão folha','carne'],
   ['queijo','Queijo mussarela','sobre a carne quente','mussarela'],
   ['bacon','Bacon','sobre o queijo','bacon'],
   ['salada','Alface, pimentão e tomate','20 a 25 g de cada ({qtd} de alface)','alface'],
   molho('Geleia de pimenta','geleiaPimenta','vermelho','sobre a salada'),L.enrolar]},
 'tort-veg':{ponto:'Ovo no ponto pedido na observação',camadas:[L.folha,
   ['ovo','Ovo','no centro do pão folha','ovo'],
   ['queijo','Queijo mussarela','sobre o ovo quente','mussarela'],
   ['salada','Repolho, tomate e cenoura ou alface','20 a 25 g de cada ({qtd} de repolho)','repolho'],L.enrolar]},
 'combo-barato':{camadas:[['extra','1x Seu Clássico','montar pela ficha do Clássico'],
   ['frito','Batata frita','fritar, escorrer bem e porcionar','batata'],
   ['bebida','Refri 200 ml','conferir o sabor do pedido','refri200']]},
 'combo-casal':{camadas:[['extra','2x Seu Clássico','montar pela ficha do Clássico'],
   ['frito','Batata frita','fritar, escorrer bem e porcionar','batata'],
   ['bebida','2x refri 200 ml (brinde)','conferir o sabor do pedido','refri200']]},
 balde:{camadas:[['frito','Batata frita','base do balde, bem escorrida','batata'],
   ['carne','6 mini-hambúrgueres','de diversos sabores, sobre a batata'],
   ['bebida','2 mini refrigerantes','conferir o sabor do pedido','refri200']]},
 batata150:{camadas:[['frito','Batata frita','fritar até dourar, escorrer bem e porcionar','batata']]},
 batata300:{camadas:[['frito','Batata frita','fritar até dourar, escorrer bem e porcionar','batata']]},
 onion150:{camadas:[['frito','Onion ring (cebola empanada)','fritar até dourar e escorrer bem','onionRing']]},
 onion300:{camadas:[['frito','Onion ring (cebola empanada)','fritar até dourar e escorrer bem','onionRing']]},
};
// Quantidade da camada a partir da ficha técnica atual (editável)
function qtdCamada(p,camada){
  const ins=camada[3];if(!ins)return '';
  const ficha=fichaDe(p);if(!(ins in ficha))return '';
  const qt=Math.round(ficha[ins]*(camada[4]||1)*100)/100;
  const un=DB.insumos[ins]?.un||'';
  const n=String(qt).replace('.',',');
  if(un==='un')return ['cheddar','mussarela','queijoPrato','tofu','bacon','baconVegano','pepperoni'].includes(ins)
    ?`${n} fatia${qt===1?'':'s'}`:`${n} un`;
  return `${n} ${un}`;}
// Camadas do prato; itens sem ficha de montagem própria (adicionais, bebidas
// e importados) geram a vista a partir da ficha técnica/descrição.
function camadasDe(p){
  if(MONTAGEM[p.id])return MONTAGEM[p.id].camadas;
  if(p.cat==='Bebidas')return [['bebida',p.nome,'servir bem gelada, conferindo o pedido']];
  const ficha=Object.entries(fichaDe(p));
  if(p.cat==='Adicionais')return ficha.length
    ?ficha.map(([ins])=>['extra',p.nome.replace(/^Adicional:\s*/,''),'aplicar sobre o prato do pedido',ins])
    :[['extra',p.nome,'aplicar sobre o prato do pedido']];
  return ficha.length
    ?ficha.map(([ins])=>['extra',DB.insumos[ins]?.nome||ins,'conforme a ficha técnica',ins])
    :[['extra',p.nome,p.desc||'conforme o pedido']];}
const pontoDe=p=>(DB.receituario?.[p.id]?.ponto)||MONTAGEM[p.id]?.ponto
  ||(p.cat==='Hambúrgueres'?'Selar dos dois lados; ponto conforme a observação do pedido':'Conforme a observação do pedido');
const tempoDe=p=>(DB.receituario?.[p.id]?.tempo)||'';
const fotoMontagem=p=>FOTOS_MONTAGEM[p.id]||'';
// Vista explodida numerada (desenho de cima pra baixo, número de baixo pra cima)
function vistaExplodidaHTML(p){
  const camadas=camadasDe(p);
  return `<div class="vista-explodida" aria-label="Vista explodida de ${esc(p.nome)}">
    ${camadas.map((c,i)=>{const qtd=qtdCamada(p,c);
      const detalhe=(c[2]||'').replace('{qtd}',qtd).replace(/\s*\(\)/,'');
      return `<div class="camada">
        <span class="camada-desenho" style="background:${CAMADA_CORES[c[0]]||CAMADA_CORES.extra}"></span>
        <span class="camada-linha" aria-hidden="true"></span>
        <span class="camada-texto"><strong><span class="camada-num">${i+1}</span> ${esc(c[1])}${qtd&&!(c[2]||'').includes('{qtd}')?' — '+esc(qtd):''}</strong>
        <small>${esc(detalhe)}</small></span></div>`;}).reverse().join('')}
  </div>`;}
// ----- modal em tela cheia (cozinha) -----
let montagemCtx=null;
function abrirMontagem(ctx){montagemCtx=ctx;renderMontagem();}
function abrirMontagemPedido(pedidoId,idx){
  const p=DB.pedidos.find(x=>x.id===pedidoId);if(!p)return;
  abrirMontagem({titulo:'Pedido #'+p.id+' · '+p.canal,cliente:p.cliente,obsPedido:p.obs||'',
    itens:p.itens.map(i=>({pid:i.pid,q:i.q,obs:i.obs||''})),idx});}
function abrirMontagemComanda(comandaId,uid){
  const c=comandaPorId(comandaId);if(!c)return;
  const itens=c.itens.filter(i=>!i.cancelado);
  const idx=Math.max(0,itens.findIndex(i=>i.uid===uid));
  abrirMontagem({titulo:'Comanda · Mesa '+(c.mesas||[c.mesa]).join(' + '),
    cliente:c.cliente||'',obsPedido:'',
    itens:itens.map(i=>({pid:i.pid,q:i.q,obs:i.obs||''})),idx});}
function abrirMontagemPrato(pid){
  abrirMontagem({titulo:'Receituário',cliente:'',obsPedido:'',
    itens:[{pid,q:1,obs:''}],idx:0});}
function montagemIr(d){
  if(!montagemCtx)return;
  montagemCtx.idx=Math.min(montagemCtx.itens.length-1,Math.max(0,montagemCtx.idx+d));
  renderMontagem();}
function fecharMontagem(){
  montagemCtx=null;const ov=document.getElementById('overlay-montagem');
  if(ov){ov.hidden=true;ov.innerHTML='';}document.body.style.overflow='';}
function renderMontagem(){
  const ov=document.getElementById('overlay-montagem');if(!ov||!montagemCtx)return;
  const ctx=montagemCtx,item=ctx.itens[ctx.idx],p=prod(item.pid);
  if(!p){fecharMontagem();return;}
  const adicionais=ctx.itens.filter((i,j)=>j!==ctx.idx&&
    (prod(i.pid)?.cat==='Adicionais'||/^adicional/i.test(i.obs||'')));
  const tempo=tempoDe(p);
  ov.hidden=false;document.body.style.overflow='hidden';
  ov.innerHTML=`<div class="montagem-wrap" role="dialog" aria-modal="true" aria-label="Ficha de montagem de ${esc(p.nome)}">
    <header class="montagem-topo">
      <div><div class="montagem-kicker">Receituário · montagem passo a passo</div>
        <div class="montagem-contexto">${esc(ctx.titulo)}${ctx.cliente?' · '+esc(ctx.cliente):''}
          · item ${ctx.idx+1} de ${ctx.itens.length}</div></div>
      <button class="montagem-fechar" onclick="fecharMontagem()" aria-label="Fechar ficha de montagem">✕ Fechar</button>
    </header>
    <div class="montagem-nome">${item.q>1?item.q+'x ':''}${esc(p.nome)}</div>
    ${item.obs?`<div class="montagem-alerta">⚠ Observação deste item: ${esc(item.obs)}</div>`:''}
    ${ctx.obsPedido?`<div class="montagem-alerta">⚠ Observação do pedido: ${esc(ctx.obsPedido)}</div>`:''}
    ${adicionais.length?`<div class="montagem-adicionais"><strong>Adicionais pedidos:</strong>
      ${adicionais.map(i=>esc(i.q+'x '+prod(i.pid).nome)).join(' · ')}</div>`:''}
    <div class="montagem-corpo">
      <div class="montagem-foto-col">
        ${fotoMontagem(p)?`<img class="montagem-foto" src="${fotoMontagem(p)}" alt="Foto real de ${esc(p.nome)}">
          <div class="montagem-foto-legenda">Foto real do produto</div>`
          :`<div class="montagem-sem-foto" aria-hidden="true">🍔</div>`}
        <div class="montagem-ficha">
          <h3>Ficha do item</h3>
          <p>${esc(p.desc||'')}</p>
          <p><strong>Ponto / preparo:</strong> ${esc(pontoDe(p))}</p>
          ${tempo?`<p><strong>Tempo:</strong> ${esc(tempo)}</p>`:''}
          <p><strong>Tempo-alvo do pedido:</strong> ${DB.config.tempoPreparo} min</p>
          ${DB.receituario?.[p.id]?.obs?`<p><strong>Obs. da casa:</strong> ${esc(DB.receituario[p.id].obs)}</p>`:''}
        </div>
      </div>
      <div class="montagem-vista-col">
        <h3 class="montagem-vista-titulo">Vista explodida — montagem de baixo pra cima</h3>
        ${vistaExplodidaHTML(p)}
        <p class="montagem-slogan">${esc(marcaSlogan())}</p>
      </div>
    </div>
    <footer class="montagem-rodape">
      <button class="btn montagem-nav" ${ctx.idx===0?'disabled':''} onclick="montagemIr(-1)">← Item anterior</button>
      <div class="montagem-itens">${ctx.itens.map((i,j)=>
        `<button class="chip ${j===ctx.idx?'ativo':''}" onclick="montagemCtx.idx=${j};renderMontagem()">${i.q}x ${esc(prod(i.pid)?.nome||i.pid)}</button>`).join('')}</div>
      <button class="btn montagem-nav" ${ctx.idx>=ctx.itens.length-1?'disabled':''} onclick="montagemIr(1)">Próximo item →</button>
    </footer>
  </div>`;
  ov.scrollTop=0;}
if(typeof document!=='undefined')document.addEventListener('keydown',e=>{
  if(!montagemCtx)return;
  if(e.key==='Escape')fecharMontagem();
  if(e.key==='ArrowRight')montagemIr(1);
  if(e.key==='ArrowLeft')montagemIr(-1);});
// ----- tela Receituário (consulta + edição do admin) -----
let buscaReceituario='',catReceituario='Todas',receituarioEditando=null;
function buscaReceituarioInput(el){
  buscaReceituario=el.value;const pos=el.selectionStart;render();
  const novo=document.getElementById('busca-receituario');
  if(novo){novo.focus();try{novo.setSelectionRange(pos,pos);}catch(e){}}}
function editarReceituario(pid,campo,valor){
  if(!pode('receituario.editar')){toast('Seu cargo não edita o receituário');render();return;}
  registrarAuditoria('Alteração de receituário',prod(pid).nome+' · '+campo);
  DB.receituario=DB.receituario||{};DB.receituario[pid]={...(DB.receituario[pid]||{}),[campo]:valor};
  salvar();toast('Receituário atualizado: '+prod(pid).nome);}
// ----- cadastro de prato novo: ficha técnica completa é obrigatória -----
// Sem ficha o estoque não baixa na venda, então o cadastro exige todos os
// insumos + quantidades + embalagem antes de salvar.
let novoPrato=null;
const CATS_PRATO=['Hambúrgueres','Combos','Tortilhas','Porções','Bebidas','Adicionais'];
function unidadesDe(insumo){
  const un=insumo?.un||'un';
  if(['g','kg','mg'].includes(un))return ['g','kg','mg'];
  if(['ml','L'].includes(un))return ['ml','L'];
  if(un==='un')return ['un','dz'];
  return [un];}
function abrirNovoPrato(){
  novoPrato={id:null,nome:'',cat:'Hambúrgueres',preco:'',desc:'',embalagem:1,
    linhas:[{ins:'carne',qtd:'',un:'g'},{ins:'pao',qtd:1,un:'un'}]};}
function abrirEditarPrato(pid){
  const p=prod(pid);if(!p)return;
  const ficha=fichaDe(p);
  novoPrato={id:pid,nome:p.nome,cat:p.cat,preco:precoDe(p),desc:p.desc||'',
    embalagem:ficha.embalagem??(['Bebidas','Adicionais'].includes(p.cat)?0:1),
    linhas:Object.entries(ficha).filter(([ins])=>ins!=='embalagem')
      .map(([ins,qtd])=>({ins,qtd,un:DB.insumos[ins]?.un||'un'}))};
  if(!novoPrato.linhas.length)novoPrato.linhas=[{ins:'carne',qtd:'',un:'g'}];
  render();window.scrollTo(0,0);}
// Converte as linhas do formulário para a ficha (unidade do insumo),
// juntando linhas repetidas do mesmo insumo.
function fichaDoFormulario(){
  const ficha={},erros=[];
  (novoPrato?.linhas||[]).forEach(l=>{
    const insumo=DB.insumos[l.ins];const qtd=parseFloat(String(l.qtd).replace(',','.'));
    if(!insumo||!(qtd>0))return;
    const conv=converterUnidade(qtd,1,l.un||insumo.un,insumo.un);
    if(!conv){erros.push(`Não sei converter ${l.un} para ${insumo.un} (${insumo.nome})`);return;}
    ficha[l.ins]=Math.round(((ficha[l.ins]||0)+conv.qtd)*10000)/10000;});
  const emb=parseFloat(String(novoPrato?.embalagem).replace(',','.'));
  if(emb>0)ficha.embalagem=emb;else if(emb===0)ficha.embalagem=0;
  return {ficha,erros};}
function validarNovoPrato(){
  const erros=[];const {ficha,erros:errosConv}=fichaDoFormulario();
  erros.push(...errosConv);
  if(!novoPrato.nome.trim())erros.push('Informe o nome do prato');
  if(!(parseFloat(String(novoPrato.preco).replace(',','.'))>0))erros.push('Informe o preço de venda');
  const insumos=Object.entries(ficha).filter(([ins,qt])=>ins!=='embalagem'&&qt>0);
  if(!insumos.length)erros.push('Ficha técnica obrigatória: adicione pelo menos um insumo com quantidade — sem ficha, o estoque não baixa na venda');
  if(!['Bebidas','Adicionais'].includes(novoPrato.cat)&&!(ficha.embalagem>0))
    erros.push('Informe a embalagem (quantidade por prato) — ela também baixa do estoque');
  return {erros,ficha};}
function salvarNovoPrato(){
  const {erros,ficha}=validarNovoPrato();
  if(erros.length){toast(erros[0]);render();return;}
  const preco=Math.round(parseFloat(String(novoPrato.preco).replace(',','.'))*100)/100;
  let p;
  if(novoPrato.id){p=prod(novoPrato.id);
    Object.assign(p,{nome:novoPrato.nome.trim(),cat:novoPrato.cat,preco,desc:novoPrato.desc.trim()});
    const salvo=DB.produtosNovos.find(x=>x.id===p.id);if(salvo)Object.assign(salvo,p);
    if(DB.precos[p.id]!=null)DB.precos[p.id]=preco;
  }else{
    const slug=novoPrato.nome.trim().toLowerCase().normalize('NFD')
      .replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'prato';
    p={id:slug+'-'+(++seq),nome:novoPrato.nome.trim(),preco,cat:novoPrato.cat,
      desc:novoPrato.desc.trim(),ficha:{...ficha},cadastrado:true};
    DB.produtosNovos.push(p);CARDAPIO.push(p);}
  DB.fichas[p.id]={...ficha};p.ficha={...ficha};
  novoPrato=null;salvar();render();
  toast(`Prato salvo com ficha técnica completa: ${p.nome} — a cada venda os insumos e a embalagem baixam do estoque`,'sucesso');}
function novoPratoSet(campo,valor){novoPrato[campo]=valor;
  if(campo==='cat'&&['Bebidas','Adicionais'].includes(valor)&&+novoPrato.embalagem===1)novoPrato.embalagem=0;
  render();}
function novoPratoLinha(i,campo,valor){const l=novoPrato.linhas[i];l[campo]=valor;
  if(campo==='ins')l.un=DB.insumos[valor]?.un||'un';render();}
function formNovoPratoHTML(){
  if(!novoPrato)return '';
  const {erros,ficha}=validarNovoPrato();
  const preco=parseFloat(String(novoPrato.preco).replace(',','.'))||0;
  const custo=custoFicha(ficha),cmv=preco?custo/preco*100:0,[rot,cls]=semaforo(cmv);
  const pode=podeProduzir({cat:novoPrato.cat},ficha);
  const cats=[...new Set([...CATS_PRATO,...CARDAPIO.map(p=>p.cat)])];
  return `<div class="card" style="margin-bottom:16px;border:2px solid var(--gold)">
    <h3>${novoPrato.id?'Editar prato':'Novo prato'} — ficha técnica completa (obrigatória)</h3>
    <p class="small muted">Cadastre <strong>todos os insumos e quantidades</strong> que vão em cada unidade,
      incluindo a <strong>embalagem</strong>. A cada venda (PDV, mesa/QR, totem, cardápio digital,
      WhatsApp e apps) o sistema baixa esses insumos do estoque automaticamente, registra no
      histórico ligado ao pedido e estorna se o pedido for cancelado.</p>
    <div class="form-grid">
      <label>Nome do prato<input value="${esc(novoPrato.nome)}" placeholder="Ex.: Seu Defumado"
        onchange="novoPratoSet('nome',this.value)"></label>
      <label>Categoria<select onchange="novoPratoSet('cat',this.value)">
        ${cats.map(c=>`<option ${c===novoPrato.cat?'selected':''}>${esc(c)}</option>`).join('')}</select></label>
      <label>Preço de venda (R$)<input type="number" step="0.5" min="0" value="${esc(novoPrato.preco)}"
        placeholder="Ex.: 38" onchange="novoPratoSet('preco',this.value)"></label>
      <label>Descrição<input value="${esc(novoPrato.desc)}" placeholder="Ingredientes resumidos p/ cardápio"
        onchange="novoPratoSet('desc',this.value)"></label>
    </div>
    <h4 style="margin:16px 0 6px">Ficha técnica — insumos por unidade</h4>
    ${novoPrato.linhas.map((l,i)=>{const insumo=DB.insumos[l.ins];return `
      <div class="ficha-linha">
        <select aria-label="Insumo" onchange="novoPratoLinha(${i},'ins',this.value)">
          ${Object.values(DB.insumos).filter(x=>x.id!=='embalagem').map(x=>
            `<option value="${x.id}" ${x.id===l.ins?'selected':''}>${esc(x.nome)} (${esc(x.un)})</option>`).join('')}
        </select>
        <input type="number" step="any" min="0" value="${esc(l.qtd)}" placeholder="Qtd"
          aria-label="Quantidade" onchange="novoPratoLinha(${i},'qtd',this.value)">
        <select aria-label="Unidade" onchange="novoPratoLinha(${i},'un',this.value)">
          ${unidadesDe(insumo).map(u=>`<option ${u===l.un?'selected':''}>${u}</option>`).join('')}
        </select>
        <span class="small muted">${insumo?'estoque: '+insumo.qtd+' '+esc(insumo.un):''}</span>
        <button class="btn btn-sm" onclick="novoPrato.linhas.splice(${i},1);render()" aria-label="Remover insumo">×</button>
      </div>`;}).join('')}
    <p style="margin:8px 0"><button class="btn btn-sm"
      onclick="novoPrato.linhas.push({ins:'cheddar',qtd:'',un:'un'});render()">+ Adicionar insumo</button>
      <span class="small muted">Quantidade pode ser em kg/L/dúzia — o sistema converte para a unidade do insumo.</span></p>
    <div class="ficha-linha">
      <span><strong>Embalagem</strong> <span class="small muted">(caixa/saco delivery)</span></span>
      <input type="number" step="any" min="0" value="${esc(novoPrato.embalagem)}" aria-label="Quantidade de embalagem"
        onchange="novoPratoSet('embalagem',this.value)">
      <span>un</span>
      <span class="small muted">estoque: ${DB.insumos.embalagem?.qtd??0} un</span><span></span>
    </div>
    <div class="previa-ficha">
      <span>Custo da ficha: <strong>${fmt(custo)}</strong></span>
      <span>Preço: <strong>${preco?fmt(preco):'—'}</strong></span>
      <span>Margem: <strong>${preco?fmt(preco-custo):'—'}</strong></span>
      <span>CMV: <strong class="${cls}">${preco?pct(cmv)+' · '+rot:'—'}</strong></span>
      <span>Dá pra produzir agora: <strong>${pode.qtd}</strong>${pode.limitante?' (limitado por '+esc(pode.limitante)+')':''}</span>
    </div>
    ${erros.length?`<p class="alerta" style="margin-top:10px">⚠ ${erros.map(esc).join('<br>⚠ ')}</p>`:''}
    <p style="display:flex;gap:10px;flex-wrap:wrap;margin-top:14px">
      <button class="btn btn-gold" ${erros.length?'disabled':''} onclick="salvarNovoPrato()">
        ${novoPrato.id?'Salvar prato e ficha':'Cadastrar prato com ficha técnica'}</button>
      <button class="btn" onclick="novoPrato=null;render()">Cancelar</button>
    </p></div>`;}
function telaReceituario(){
  const admin=pode('receituario.editar');
  const q=buscaReceituario.trim().toLowerCase();
  const cats=['Todas',...new Set(CARDAPIO.map(p=>p.cat))];
  const lista=CARDAPIO.filter(p=>(catReceituario==='Todas'||p.cat===catReceituario)
    &&(!q||p.nome.toLowerCase().includes(q)||(p.desc||'').toLowerCase().includes(q)));
  app().innerHTML=head('Receituário','Ficha de montagem de todos os pratos — a mesma vista explodida que a cozinha abre no KDS e na comanda',
    `<button class="btn btn-gold" onclick="abrirNovoPrato();render()">+ Novo prato (ficha obrigatória)</button>
     <button class="btn" onclick="ir('kds')">Abrir cozinha · KDS</button>`)
  +formNovoPratoHTML()
  +`<div class="toolbar">
      <div class="search" style="max-width:380px"><input id="busca-receituario" placeholder="Buscar prato ou ingrediente…"
        value="${esc(buscaReceituario)}" oninput="buscaReceituarioInput(this)"></div>
      <span class="muted small">${lista.length} prato(s)${admin?' · você pode editar quantidades, tempo e ponto':' · edição só para quem tem a permissão de editar receituário'}</span>
    </div>
    <div class="chips" style="margin-bottom:14px">${cats.map(c=>
      `<button class="chip ${c===catReceituario?'ativo':''}" onclick="catReceituario='${c}';render()">${c}</button>`).join('')}</div>
    ${lista.length?`<div class="receituario-grid">${lista.map(p=>`
      <article class="card receituario-card">
        ${fotoMontagem(p)?`<img class="receituario-foto" src="${fotoMontagem(p)}" alt="Foto real de ${esc(p.nome)}" loading="lazy">`
          :`<div class="receituario-sem-foto" aria-hidden="true">${p.cat==='Bebidas'?'🥤':'🍔'}</div>`}
        <h3>${esc(p.nome)}${p.cadastrado?' <span class="badge st-pronto">cadastrado</span>':''}</h3>
        ${temFicha(p)?'':'<p class="alerta">⚠ Sem ficha técnica — o estoque não baixa na venda. Edite a ficha abaixo.</p>'}
        <p class="small muted">${esc(p.cat)} · ${camadasDe(p).length} camada(s) de montagem</p>
        <p class="small">${esc(p.desc||'')}</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
          <button class="btn btn-sm btn-gold" onclick="abrirMontagemPrato('${p.id}')">👁 Ver montagem</button>
          ${admin?`<button class="btn btn-sm" onclick="receituarioEditando=receituarioEditando==='${p.id}'?null:'${p.id}';render()">${receituarioEditando===p.id?'Fechar edição':'Editar ficha'}</button>`:''}
          ${admin&&p.cadastrado?`<button class="btn btn-sm" onclick="abrirEditarPrato('${p.id}')">Editar prato</button>`:''}
        </div>
        ${admin&&receituarioEditando===p.id?editorReceituarioHTML(p):''}
      </article>`).join('')}</div>`
    :'<div class="card empty">Nenhum prato encontrado nessa busca.</div>'}`;}
function editorReceituarioHTML(p){
  const ficha=fichaCompleta(p),cfg=DB.receituario?.[p.id]||{};
  return `<div class="receituario-editor">
    <h4>Editar ficha — ${esc(p.nome)}</h4>
    <p class="small muted">Quantidades são as da ficha técnica: mudar aqui atualiza a vista explodida,
      o custo/CMV e a baixa de estoque. Padrões da casa: 1 fatia de queijo, 2 de bacon
      (Monstro: 2 de cheddar em cada carne e 3 de bacon), molho 3 voltas de bisnaga.</p>
    ${Object.entries(ficha).map(([ins,qt])=>{const i=DB.insumos[ins];return `
      <label class="receituario-linha"><span>${esc(i?.nome||ins)}</span>
        <span><input class="input-mini" type="number" step="any" min="0" value="${qt}"
          onchange="editarFicha('${p.id}','${ins}',this.value)" aria-label="Quantidade de ${esc(i?.nome||ins)}"> ${i?.un||''}</span></label>`;}).join('')
      ||'<p class="small muted">Sem ficha técnica de insumos (ex.: bebida pronta).</p>'}
    <label>Tempo de preparo/montagem<input value="${esc(cfg.tempo||'')}" placeholder="Ex.: 8 min na chapa + montagem"
      onchange="editarReceituario('${p.id}','tempo',this.value)"></label>
    <label>Ponto / preparo<input value="${esc(cfg.ponto||'')}" placeholder="${esc(pontoDe(p))}"
      onchange="editarReceituario('${p.id}','ponto',this.value)"></label>
    <label>Observação da casa<input value="${esc(cfg.obs||'')}" placeholder="Ex.: Doritos só no final"
      onchange="editarReceituario('${p.id}','obs',this.value)"></label>
    ${DB.fichas[p.id]?`<p style="margin-top:10px"><button class="btn btn-sm"
      onclick="delete DB.fichas['${p.id}'];salvar();toast('Ficha restaurada ao padrão do receituário');render()">Restaurar quantidades padrão</button></p>`:''}
  </div>`;}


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
    html:itens.length?itens.map(([id,q])=>`<div class="linha"><span>${q}x ${esc(prod(id).nome)}</span><span>${fmt(precoCanal(prod(id),canal)*q)}</span></div>`).join('')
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
  if(!assinaturaPermiteOperar('vender no PDV'))return;
  const {r,total,val,descontoValor,subtotal}=pdvTotais();
  const pctDesconto=subtotal>0?descontoValor/subtotal*100:0;
  const limite=cargoAtual()?.limiteDescontoPct??0;
  if(pctDesconto>limite&&!pode('pedidos.desconto')
    &&!autorizarComPIN('pedidos.desconto',
      'Desconto de '+pctDesconto.toFixed(1).replace('.',',')+'% (seu limite é '+limite+'%)'))return;
  if(descontoValor>0)registrarAuditoria('Desconto no PDV',
    fmt(descontoValor)+' ('+pctDesconto.toFixed(1).replace('.',',')+'%)'
    +(pdvDesconto.motivo?' · '+pdvDesconto.motivo:''));
  if(!val.ok){toast(val.erro||'Pagamento incompleto');return;}
  const cliente=(document.getElementById('pdv-cliente')?.value||pdvClienteTexto||'').trim()||'Balcão';
  const usaPontos=pdvDesconto.motivo&&pdvDesconto.motivo.includes('Resgate fidelidade')?DB.fidelidade.pontosResgate:0;
  const {pedido,faltas,semFicha}=novoPedido('Balcão',cliente,r.itens,'','balcao','',
    {desconto:pdvDesconto.valor>0?{...pdvDesconto}:null,pagamentos:pdvPagamentos,
     clienteId:pdvClienteId||null,pontosUsados:usaPontos});
  pedido.status='preparando';
  lancarPagamentosNoCaixa(pedido.pagamentos,'PDV / Balcão',{pedidoId:pedido.id,motivo:'Venda PDV · pedido #'+pedido.id+' · '+cliente});
  salvar();
  carrinhoPDV={};pdvPagamentos=[];pdvDesconto={tipo:'%',valor:0,motivo:''};
  pdvValorTexto='';pdvRecebidoTexto='';pdvClienteTexto='';pedidoAberto=pedido.id;
  avisoSemCaixa('PDV');
  imprimirComanda(pedido.id);ir('pedidos');
  toast((semFicha.length?'⚠ Sem ficha técnica (estoque não baixou): '+semFicha.join(', ')+'. ':'')
    +(faltas.length?'Venda fechada. Insumos abaixo do mínimo: '+faltas.join(', '):'Venda fechada e enviada para a cozinha'));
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
  if(tipo==='sangria'&&!autorizarComPIN('caixa.sangria',
    'Sangria de '+fmt(valor)+' em '+caixaFormaSel))return;
  if(tipo==='sangria'){
    const disponivel=saldoCaixa(cx).porForma[caixaFormaSel]||0;
    if(valor>disponivel+0.001){
      toast('Sangria maior que o saldo em '+caixaFormaSel+' ('+fmt(disponivel)+')');return;}}
  cx.movimentos.push({id:'cxmov-'+(++seq),tipo,forma:caixaFormaSel,valor,
    motivo:motivo||(tipo==='suprimento'?'Suprimento':'Sangria'),
    data:agora(),origem:'Controle de caixa'});
  registrarAuditoria(tipo==='sangria'?'Sangria':'Suprimento',
    fmt(valor)+' em '+caixaFormaSel+' · '+(motivo||'sem motivo'));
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
   <h2>${esc(marcaNome().toUpperCase())}</h2><div style="text-align:center">${esc(marcaSlogan())}<br>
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
  if(!assinaturaPermiteOperar('finalizar pedido do cardápio digital'))return;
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
  const texto=encodeURIComponent(`Olá, ${marcaNome()}! Fiz o pedido #${pedido.id} pelo cardápio digital (${fmt(pedido.total)}). Pode confirmar?`);
  app().innerHTML=`<div class="card empty" style="padding:48px">
    <h1>Pedido #${pedido.id} recebido</h1>
    ${pedido.descontoValor?`<p>Subtotal ${fmt(pedido.subtotal)} · desconto do cupom ${esc(codigo)}: <span class="ok">− ${fmt(pedido.descontoValor)}</span></p>`:''}
    <p>Total: <strong>${fmt(pedido.total)}</strong> · Pagamento: ${esc(pag)} · ${tipo}</p>
    ${pedido.numeroCompra?`<p>${pedido.numeroCompra===1?'Seja bem-vindo(a) ao '+esc(marcaNome())+' — é a sua <strong>1ª compra</strong> com a gente!':`É a sua <strong>${pedido.numeroCompra}ª compra</strong> com a gente. Obrigado pela preferência!`}</p>`:''}
    ${cli?`<p class="small muted">Fidelidade: +${pedido.pontosGanhos} pontos · saldo ${cli.pontos} pontos</p>`:''}
    <p style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:18px">
      <a class="btn btn-gold" target="_blank" rel="noopener" href="https://wa.me/5555991701028?text=${texto}">Confirmar no WhatsApp</a>
      <button class="btn" onclick="ir('pedidos')">Ver na fila de pedidos</button></p></div>`;
}

// ---------- estoque / insumos ----------
function telaEstoque(){
  const q=buscaGlobal.trim().toLowerCase();
  const produtos=CARDAPIO.filter(p=>!q||p.nome.toLowerCase().includes(q)).map(p=>{
    const pp=podeProduzir(p);return {...p,pode:pp.qtd,limitante:pp.limitante,semFicha:!temFicha(p)};});
  const produtosEstoque=Object.values(DB.produtosEstoque||{}).filter(p=>!q||p.nome.toLowerCase().includes(q));
  app().innerHTML=head('Estoque de produtos','Quantas unidades de cada item dá para produzir com os insumos atuais (ficha técnica) e produtos de revenda em estoque',
    `<button class="btn btn-gold" onclick="abrirNovoPrato();ir('receituario')">+ Novo prato (com ficha técnica)</button>
     <button class="btn" onclick="ir('inventario')">Inventário / contagem</button>
     <button class="btn" onclick="ir('baixas')">Baixas e perdas</button>
     <button class="btn" onclick="ir('importacao')">Importar em massa (XML/planilha)</button>`)
  +ajusteRapidoHTML()
  +`<div class="table-wrap"><table><thead><tr><th>Produto</th><th>Categoria</th><th>Preço</th><th>Dá para fazer</th><th>Status</th></tr></thead><tbody>
  ${produtos.map(p=>`<tr><td><strong>${esc(p.nome)}</strong>${p.semFicha?' <span class="alerta">⚠ sem ficha técnica — estoque não baixa</span>':''}</td><td>${esc(p.cat)}</td><td>${fmt(precoDe(p))}</td>
    <td><strong>${p.pode}</strong>${p.limitante?'<div class="small muted">limitado por: '+esc(p.limitante)+'</div>':''}</td>
    <td>${p.semFicha?'<span class="alerta">Cadastrar ficha</span>':p.pode===0?'<span class="alerta">Esgotado</span>':p.pode<10?'<span class="warn">Acabando</span>':'<span class="ok">OK</span>'}</td></tr>`).join('')}
  </tbody></table></div>
  <h2>Produtos de estoque (revenda)</h2>
  ${produtosEstoque.length?`<div class="table-wrap"><table><thead><tr><th>Produto</th><th>Estoque</th><th>Mínimo</th><th>Custo compra</th><th>Preço venda</th><th>Margem</th><th>Valor em estoque</th><th>Fornecedor</th><th>Status</th><th></th></tr></thead><tbody>
  ${produtosEstoque.map(p=>{const m=margemVenda(p.custo,p.precoVenda);return `<tr><td><strong>${esc(p.nome)}</strong>${p.codigoBarras?'<div class="small muted">EAN '+esc(p.codigoBarras)+'</div>':''}</td>
    <td><strong>${p.qtd}</strong> ${esc(p.un)}</td><td>${p.min||0} ${esc(p.un)}</td><td>${fmt(p.custo)}</td>
    <td>${p.precoVenda?fmt(p.precoVenda):'—'}</td><td>${m==null?'—':'<strong class="'+(m<0?'alerta':m<30?'warn':'ok')+'">'+pct(m)+'</strong>'}</td>
    <td>${fmt(p.qtd*p.custo)}</td><td>${esc(p.fornecedor||'—')}</td>
    <td>${p.qtd<(p.min||0)?'<span class="alerta">Repor</span>':'<span class="ok">OK</span>'}</td>
    <td><button class="btn btn-sm" onclick="abrirAjusteRapido('${p.id}')">Ajustar</button></td></tr>`;}).join('')}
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
     <button class="btn" onclick="ir('inventario')">Inventário / contagem</button>
     <button class="btn btn-green" onclick="ir('importacao')">Importar em massa</button>
     <button class="btn" onclick="exportarInsumosCSV()">Exportar CSV</button>
     <button class="btn" onclick="imprimirRelatorio()">Imprimir</button>`)
  +`<div class="grid">
    ${kpiCard(fmt(valor),'Valor total em estoque')}
    ${kpiCard(Object.keys(DB.insumos).length,'Insumos cadastrados')}
    ${kpiCard(`<span style="color:${alertas.length?'var(--danger)':'var(--ok)'}">${alertas.length}</span>`,'Abaixo do estoque mínimo')}
    ${kpiCard(DB.movimentacoes.length,'Movimentações registradas')}
  </div>
  ${ajusteRapidoHTML()}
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
      <button class="btn btn-sm" onclick="abrirAjusteRapido('${i.id}')">Ajuste</button></td></tr>`;}).join('')}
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


// ---------- inventário / ajuste manual de estoque (v16 reforço) ----------
// Contagem física x sistema, com divergência em quantidade e em R$.
// Confirmar aplica o ajuste registrando movimentação no histórico (o
// passado não é apagado) e guarda o inventário para relatório/auditoria.
const MOTIVOS_AJUSTE=['Inventário','Perda/quebra','Vencimento','Erro de lançamento','Outro'];
const podeAjustarEstoque=()=>pode('estoque.ajustar');
// === lógica pura: divergência de inventário (testada em Node) ===
function divergenciaInventario(sistema,contado,custo){
  if(contado==null||contado===''||isNaN(contado))return null;
  const diferenca=Math.round((contado-sistema)*100)/100;
  return {sistema,contado,diferenca,
    valorDiferenca:Math.round(diferenca*(custo||0)*100)/100,
    tipo:diferenca>0?'sobra':diferenca<0?'falta':'ok'};}
function resumoInventario(linhas){
  const contadas=(linhas||[]).filter(l=>l.div);
  const divergentes=contadas.filter(l=>l.div.diferenca!==0);
  const sobra=divergentes.filter(l=>l.div.diferenca>0)
    .reduce((s,l)=>s+l.div.valorDiferenca,0);
  const falta=divergentes.filter(l=>l.div.diferenca<0)
    .reduce((s,l)=>s+l.div.valorDiferenca,0);
  return {contados:contadas.length,divergentes:divergentes.length,
    sobra:Math.round(sobra*100)/100,falta:Math.round(falta*100)/100,
    liquido:Math.round((sobra+falta)*100)/100};}
// === fim lógica pura inventário ===
let contagemInventario={},motivoInventario='Inventário',responsavelInventario='',
  buscaInventario='',filtroInventario='todos',inventarioAberto=null,ajusteRapido=null;
function itensInventario(){
  const insumos=Object.values(DB.insumos).map(i=>({id:i.id,nome:i.nome,tipo:'Insumo',
    un:i.un,sistema:i.qtd,custo:i.custo,min:i.min,ref:i}));
  const produtos=Object.values(DB.produtosEstoque||{}).map(p=>({id:p.id,nome:p.nome,
    tipo:'Produto de revenda',un:p.un,sistema:p.qtd,custo:p.custo,min:p.min||0,ref:p}));
  return [...insumos,...produtos].sort((a,b)=>a.nome.localeCompare(b.nome));}
function linhasInventario(){
  return itensInventario().map(item=>{
    const bruto=contagemInventario[item.id];
    const contado=bruto==null||bruto===''?null:parseFloat(String(bruto).replace(',','.'));
    return {...item,contado,div:divergenciaInventario(item.sistema,contado,item.custo)};});}
function contagemInput(id,el){
  contagemInventario[id]=el.value;
  // atualiza só o resumo/diferença sem perder o foco do campo
  const pos=el.selectionStart;render();
  const novo=document.getElementById('cont-'+id);
  if(novo){novo.focus();try{novo.setSelectionRange(pos,pos);}catch(e){}}}
function aplicarAjustesInventario(linhas,motivo,responsavel,origem){
  const divergentes=linhas.filter(l=>l.div&&l.div.diferenca!==0);
  const inv={id:'inv-'+(++seq),numero:(DB.inventarios?.length||0)+1,data:agora(),
    motivo,responsavel,origem:origem||'Inventário',
    itens:divergentes.map(l=>({id:l.id,nome:l.nome,tipo:l.tipo,un:l.un,
      sistema:l.sistema,contado:l.contado,diferenca:l.div.diferenca,
      custo:l.custo,valorDiferenca:l.div.valorDiferenca})),
    ...resumoInventario(linhas)};
  divergentes.forEach(l=>{
    l.ref.qtd=l.contado;
    registrarMov(l.id,'ajuste de inventário',l.div.diferenca,
      `${inv.origem} #${inv.numero} · ${motivo} · resp. ${responsavel} · sistema ${l.sistema} ${l.un} → contado ${l.contado} ${l.un}`);});
  DB.inventarios=DB.inventarios||[];DB.inventarios.unshift(inv);
  salvar();return inv;}
function confirmarInventario(){
  if(!podeAjustarEstoque()
    &&!autorizarComPIN('estoque.ajustar','Aplicar ajustes de inventário'))return;
  const responsavel=(responsavelInventario||usuarioAtual().nome||'').trim();
  if(!responsavel){toast('Informe o responsável pela contagem');return;}
  const linhas=linhasInventario(),resumo=resumoInventario(linhas);
  if(!resumo.contados){toast('Conte pelo menos um item antes de confirmar');return;}
  if(!resumo.divergentes){toast('Nenhuma divergência: o estoque do sistema bate com a contagem');return;}
  if(!confirm(`Aplicar ${resumo.divergentes} ajuste(s) de inventário?\n`+
    `Sobra: ${fmt(resumo.sobra)} · Falta: ${fmt(resumo.falta)} · Líquido: ${fmt(resumo.liquido)}\n`+
    `Motivo: ${motivoInventario} · Responsável: ${responsavel}\n`+
    'Cada ajuste fica registrado no histórico de movimentações.'))return;
  const inv=aplicarAjustesInventario(linhas,motivoInventario,responsavel,'Inventário');
  registrarAuditoria('Ajuste de inventário','Inventário #'+inv.numero+' · '
    +inv.divergentes+' ajuste(s) · líquido '+fmt(inv.liquido)+' · '+motivoInventario);
  contagemInventario={};inventarioAberto=inv.id;render();
  toast(`Inventário #${inv.numero} aplicado: ${inv.divergentes} ajuste(s), líquido ${fmt(inv.liquido)}`,'sucesso');}
function exportarDivergenciasCSV(){
  const linhas=linhasInventario().filter(l=>l.div&&l.div.diferenca!==0);
  const fonte=linhas.length?linhas:(DB.inventarios?.[0]?.itens||[])
    .map(i=>({...i,div:{diferenca:i.diferenca,valorDiferenca:i.valorDiferenca}}));
  if(!fonte.length){toast('Nenhuma divergência para exportar — faça a contagem ou um inventário primeiro');return;}
  const n=v=>String(v).replace('.',',');
  baixarCSV('divergencias-inventario-seu-burguer.csv',
    [['Item','Tipo','Unidade','Sistema','Contado','Diferença','Custo unitário','Diferença R$','Motivo','Responsável'],
     ...fonte.map(l=>[l.nome,l.tipo,l.un,n(l.sistema),n(l.contado),n(l.div.diferenca),
       n(l.custo),n(l.div.valorDiferenca),motivoInventario,
       responsavelInventario||usuarioAtual().nome||''])]);}
function telaInventario(){
  const pode=podeAjustarEstoque();
  const q=buscaInventario.trim().toLowerCase();
  const todas=linhasInventario(),resumo=resumoInventario(todas);
  const linhas=todas.filter(l=>(!q||l.nome.toLowerCase().includes(q))
    &&(filtroInventario==='todos'
      ||(filtroInventario==='divergentes'&&l.div&&l.div.diferenca!==0)
      ||(filtroInventario==='contados'&&l.div)
      ||(filtroInventario==='abaixo-minimo'&&l.sistema<l.min)));
  if(!responsavelInventario)responsavelInventario=usuarioAtual().nome||'';
  app().innerHTML=head('Inventário · ajuste manual de estoque',
    'Conte o estoque físico, compare com o sistema e aplique as diferenças com motivo e responsável',
    `<button class="btn" onclick="exportarDivergenciasCSV()">Relatório de divergências (CSV)</button>
     <button class="btn" onclick="imprimirRelatorio()">Imprimir</button>`)
  +`${pode?'':'<div class="card" style="margin-bottom:14px;border-color:#f0c9c6"><strong class="alerta">Somente leitura:</strong> ajuste de estoque exige a permissão do cargo ou PIN de gerente/Renato na confirmação.</div>'}
  <div class="grid">
    ${kpiCard(resumo.contados+' / '+todas.length,'Itens contados')}
    ${kpiCard(resumo.divergentes,'Divergências')}
    ${kpiCard('<span class="ok">'+fmt(resumo.sobra)+'</span>','Sobra (R$)')}
    ${kpiCard('<span class="alerta">'+fmt(resumo.falta)+'</span>','Falta (R$)')}
    ${kpiCard(fmt(resumo.liquido),'Diferença líquida (R$)')}
  </div>
  <div class="card" style="margin-top:14px">
    <div class="form-grid">
      <label>Motivo do ajuste<select ${pode?'':'disabled'} onchange="motivoInventario=this.value">
        ${MOTIVOS_AJUSTE.map(m=>`<option ${m===motivoInventario?'selected':''}>${m}</option>`).join('')}</select></label>
      <label>Responsável<input value="${esc(responsavelInventario)}" ${pode?'':'disabled'}
        placeholder="Quem contou" onchange="responsavelInventario=this.value"></label>
      <label>Buscar item<input id="busca-inventario" value="${esc(buscaInventario)}"
        placeholder="Nome do insumo/produto" oninput="buscaInventario=this.value;render();
          const el=document.getElementById('busca-inventario');el.focus();
          try{el.setSelectionRange(el.value.length,el.value.length)}catch(e){}"></label>
    </div>
    <div class="chips" style="margin:12px 0">
      ${[['todos','Todos'],['contados','Contados'],['divergentes','Divergentes'],['abaixo-minimo','Abaixo do mínimo']]
        .map(([id,label])=>`<button class="chip ${filtroInventario===id?'ativo':''}"
          onclick="filtroInventario='${id}';render()">${label}</button>`).join('')}
      <button class="chip" onclick="contagemInventario={};render()">Limpar contagem</button>
    </div>
    <div class="table-wrap"><table><thead><tr><th>Item</th><th>Tipo</th><th>No sistema</th>
      <th>Quantidade contada</th><th>Diferença</th><th>Diferença em R$</th><th>Status</th></tr></thead><tbody>
    ${linhas.map(l=>`<tr>
      <td><strong>${esc(l.nome)}</strong>${l.sistema<l.min?' <span class="alerta small">abaixo do mínimo ('+l.min+' '+esc(l.un)+')</span>':''}</td>
      <td class="small">${esc(l.tipo)}</td>
      <td><strong>${l.sistema}</strong> ${esc(l.un)}</td>
      <td><input id="cont-${l.id}" class="input-contagem" type="number" step="any" min="0"
        value="${esc(contagemInventario[l.id]??'')}" placeholder="contar…" ${pode?'':'disabled'}
        aria-label="Quantidade contada de ${esc(l.nome)}" oninput="contagemInput('${l.id}',this)"> ${esc(l.un)}</td>
      <td>${l.div?`<strong class="${l.div.diferenca>0?'ok':l.div.diferenca<0?'alerta':''}">${l.div.diferenca>0?'+':''}${l.div.diferenca} ${esc(l.un)}</strong>`:'<span class="muted">—</span>'}</td>
      <td>${l.div?`<strong class="${l.div.valorDiferenca>0?'ok':l.div.valorDiferenca<0?'alerta':''}">${fmt(l.div.valorDiferenca)}</strong>`:'<span class="muted">—</span>'}</td>
      <td>${!l.div?'<span class="muted">não contado</span>':l.div.tipo==='ok'?'<span class="ok">bate ✓</span>'
        :l.div.tipo==='sobra'?'<span class="ok">sobra</span>':'<span class="alerta">falta</span>'}</td>
    </tr>`).join('')||'<tr><td colspan="7">Nenhum item neste filtro.</td></tr>'}
    </tbody></table></div>
    <p style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">
      <button class="btn btn-gold btn-lg" ${pode&&resumo.divergentes?'':'disabled'}
        onclick="confirmarInventario()">Confirmar ajustes (${resumo.divergentes} divergência(s))</button>
      <span class="small muted" style="align-self:center">Confirmar grava movimentação de ajuste no histórico
        de cada item (sem apagar o passado) e guarda o inventário abaixo.</span>
    </p>
  </div>
  <h2>Histórico de inventários e ajustes</h2>
  ${(DB.inventarios||[]).length?`<div class="table-wrap"><table><thead><tr>
    <th>#</th><th>Data/hora</th><th>Origem</th><th>Motivo</th><th>Responsável</th>
    <th>Ajustes</th><th>Sobra</th><th>Falta</th><th>Líquido</th><th></th></tr></thead><tbody>
    ${DB.inventarios.map(inv=>`<tr>
      <td><strong>#${inv.numero}</strong></td>
      <td>${new Date(inv.data).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}</td>
      <td>${esc(inv.origem||'Inventário')}</td><td>${esc(inv.motivo)}</td><td>${esc(inv.responsavel)}</td>
      <td>${inv.divergentes}</td><td class="ok">${fmt(inv.sobra)}</td>
      <td class="alerta">${fmt(inv.falta)}</td><td><strong>${fmt(inv.liquido)}</strong></td>
      <td><button class="btn btn-sm" onclick="inventarioAberto=inventarioAberto==='${inv.id}'?null:'${inv.id}';render()">
        ${inventarioAberto===inv.id?'Fechar':'Ver itens'}</button></td></tr>
      ${inventarioAberto===inv.id?`<tr><td colspan="10" style="background:var(--surface-2)">
        ${inv.itens.map(i=>`<div class="linha"><span>${esc(i.nome)} <span class="muted small">${esc(i.tipo)}</span></span>
          <span>sistema ${i.sistema} ${esc(i.un)} → contado ${i.contado} ${esc(i.un)} ·
          <strong class="${i.diferenca>0?'ok':'alerta'}">${i.diferenca>0?'+':''}${i.diferenca} ${esc(i.un)} (${fmt(i.valorDiferenca)})</strong></span></div>`).join('')}
      </td></tr>`:''}`).join('')}
    </tbody></table></div>`
    :'<div class="card empty">Nenhum inventário ainda. Faça a contagem acima e confirme os ajustes.</div>'}`;}
// ----- ajuste rápido individual (Insumos/Estoque) -----
function abrirAjusteRapido(id){
  const item=itensInventario().find(i=>i.id===id);if(!item)return;
  ajusteRapido={id,contado:item.sistema,motivo:'Inventário',
    responsavel:usuarioAtual().nome||''};
  if(tela!=='insumos'&&tela!=='estoque')ir('insumos');else render();
  window.scrollTo(0,0);}
function confirmarAjusteRapido(){
  if(!podeAjustarEstoque()
    &&!autorizarComPIN('estoque.ajustar','Ajuste manual de estoque'))return;
  const item=itensInventario().find(i=>i.id===ajusteRapido?.id);if(!item)return;
  const contado=parseFloat(String(ajusteRapido.contado).replace(',','.'));
  if(isNaN(contado)||contado<0){toast('Informe a quantidade contada');return;}
  if(!ajusteRapido.responsavel.trim()){toast('Informe o responsável pelo ajuste');return;}
  const linha={...item,contado,div:divergenciaInventario(item.sistema,contado,item.custo)};
  if(!linha.div.diferenca){toast('Sem diferença: o sistema já está com '+contado+' '+item.un);ajusteRapido=null;render();return;}
  const inv=aplicarAjustesInventario([linha],ajusteRapido.motivo,
    ajusteRapido.responsavel.trim(),'Ajuste rápido');
  registrarAuditoria('Ajuste manual de estoque',item.nome+' '
    +(linha.div.diferenca>0?'+':'')+linha.div.diferenca+' '+item.un
    +' · '+ajusteRapido.motivo);
  ajusteRapido=null;render();
  toast(`Ajuste registrado: ${item.nome} ${linha.div.diferenca>0?'+':''}${linha.div.diferenca} ${item.un} (${fmt(linha.div.valorDiferenca)}) · inventário #${inv.numero}`,'sucesso');}
function ajusteRapidoHTML(){
  if(!ajusteRapido)return '';
  const item=itensInventario().find(i=>i.id===ajusteRapido.id);if(!item)return '';
  const contado=parseFloat(String(ajusteRapido.contado).replace(',','.'));
  const div=divergenciaInventario(item.sistema,isNaN(contado)?null:contado,item.custo);
  return `<div class="card" style="margin:14px 0;border:2px solid var(--gold)">
    <h3>Ajuste rápido — ${esc(item.nome)}</h3>
    <p class="small muted">No sistema: <strong>${item.sistema} ${esc(item.un)}</strong> ·
      custo ${fmt(item.custo)}/${esc(item.un)}${podeAjustarEstoque()?'':' · <span class="alerta">somente leitura (sem permissão de ajuste)</span>'}</p>
    <div class="form-grid">
      <label>Quantidade contada (${esc(item.un)})<input type="number" step="any" min="0"
        value="${esc(ajusteRapido.contado)}" ${podeAjustarEstoque()?'':'disabled'}
        onchange="ajusteRapido.contado=this.value;render()"></label>
      <label>Motivo<select ${podeAjustarEstoque()?'':'disabled'}
        onchange="ajusteRapido.motivo=this.value">
        ${MOTIVOS_AJUSTE.map(m=>`<option ${m===ajusteRapido.motivo?'selected':''}>${m}</option>`).join('')}</select></label>
      <label>Responsável<input value="${esc(ajusteRapido.responsavel)}" ${podeAjustarEstoque()?'':'disabled'}
        onchange="ajusteRapido.responsavel=this.value"></label>
    </div>
    ${div?`<p style="margin-top:10px">Diferença: <strong class="${div.diferenca>0?'ok':div.diferenca<0?'alerta':''}">
      ${div.diferenca>0?'+':''}${div.diferenca} ${esc(item.un)} (${fmt(div.valorDiferenca)})</strong>
      ${div.diferenca===0?'— bate com o sistema':div.diferenca>0?'— sobra':'— falta'}</p>`:''}
    <p style="display:flex;gap:10px;flex-wrap:wrap;margin-top:12px">
      <button class="btn btn-gold" ${podeAjustarEstoque()&&div&&div.diferenca?'':'disabled'}
        onclick="confirmarAjusteRapido()">Confirmar ajuste</button>
      <button class="btn" onclick="ajusteRapido=null;render()">Cancelar</button>
      <button class="btn" onclick="ir('inventario')">Inventário completo</button>
    </p></div>`;}


// ---------- baixas: quebras, perdas, brindes e consumo próprio ----------
// Saída sem venda, com motivo. Não confundir com inventário: o inventário
// corrige a contagem (sistema x contado); a baixa registra por que algo saiu.
const TIPOS_BAIXA=[
  ['quebra','Quebra/perda'],['vencimento','Vencimento'],
  ['brinde','Brinde/cortesia'],['consumo','Consumo próprio/equipe'],['doacao','Doação']];
const rotuloBaixa=t=>(TIPOS_BAIXA.find(x=>x[0]===t)||[t,t])[1];
const grupoBaixa=t=>['quebra','vencimento'].includes(t)?'perdas':t==='brinde'?'brindes':'consumo';
let baixaForm={tipo:'quebra',itemSel:'',qtd:'',motivo:'',responsavel:'',paraQuem:''};
let filtroBaixaTipo='todos',filtroBaixaDias=30;
function podeLancarBaixa(){return pode('baixas.lancar');}
// Monta a baixa (custo, detalhe de insumos, se excede o estoque) sem aplicar.
function montarBaixa(tipo,itemTipo,itemId,qtd){
  qtd=+qtd||0;
  if(itemTipo==='prato'){
    const pr=prod(itemId);if(!pr||!temFicha(pr))return null;
    const detalhe=Object.entries(fichaCompleta(pr)).map(([ins,q])=>({insumoId:ins,
      nome:DB.insumos[ins]?.nome||ins,qtd:Math.round(q*qtd*100)/100,un:DB.insumos[ins]?.un||'un',
      estoque:DB.insumos[ins]?.qtd??0}));
    return {tipo,itemTipo,itemId,nome:pr.nome,qtd,un:'un',custoUnit:custoPrato(pr),
      custoTotal:custoPrato(pr)*qtd,detalhe,
      excede:detalhe.filter(d=>d.qtd>d.estoque).map(d=>d.nome)};
  }
  const it=itemTipo==='produto'?DB.produtosEstoque?.[itemId]:DB.insumos[itemId];
  if(!it)return null;
  return {tipo,itemTipo,itemId,nome:it.nome,qtd,un:it.un,custoUnit:it.custo||0,
    custoTotal:(it.custo||0)*qtd,detalhe:[{insumoId:itemId,nome:it.nome,qtd,un:it.un,estoque:it.qtd}],
    excede:qtd>it.qtd?[it.nome]:[]};
}
function aplicarBaixa(b,motivo,responsavel,paraQuem){
  const registro={id:'bx'+(++seq),data:agora(),tipo:b.tipo,itemTipo:b.itemTipo,itemId:b.itemId,
    nome:b.nome,qtd:b.qtd,un:b.un,custoUnit:b.custoUnit,custoTotal:b.custoTotal,
    motivo:motivo||'',responsavel:responsavel||'',paraQuem:paraQuem||'',detalhe:b.detalhe};
  b.detalhe.forEach(d=>{
    const alvo=DB.insumos[d.insumoId]||DB.produtosEstoque?.[d.insumoId];if(!alvo)return;
    alvo.qtd=Math.round((alvo.qtd-d.qtd)*100)/100;
    registrarMov(d.insumoId,'baixa — '+rotuloBaixa(b.tipo).toLowerCase(),-d.qtd,
      `${rotuloBaixa(b.tipo)}: ${b.qtd}× ${b.nome}${b.itemTipo==='prato'?' (ficha técnica)':''}`+
      `${motivo?' · '+motivo:''}${paraQuem?' · para: '+paraQuem:''} · resp.: ${responsavel}`);
  });
  DB.baixas.unshift(registro);
  return registro;
}
function resumoBaixas(lista){
  const r={total:0,perdas:0,brindes:0,consumo:0,qtd:lista.length,porTipo:{}};
  lista.forEach(b=>{r.total+=b.custoTotal;r[grupoBaixa(b.tipo)]+=b.custoTotal;
    r.porTipo[b.tipo]=(r.porTipo[b.tipo]||0)+b.custoTotal;});
  return r;
}
function baixasPeriodo(dias){
  const limite=dias?Date.now()-dias*864e5:0;
  return (DB.baixas||[]).filter(b=>new Date(b.data).getTime()>=limite);
}
function confirmarBaixa(){
  if(!podeLancarBaixa()){toast('Seu perfil não lança baixa — peça ao caixa, à cozinha ou ao admin');return;}
  const [itemTipo,itemId]=(baixaForm.itemSel||'').split(':');
  const qtd=parseFloat(String(baixaForm.qtd).replace(',','.'));
  if(!itemId||!(qtd>0)){toast('Escolha o item e a quantidade da baixa');return;}
  if(!baixaForm.motivo.trim()){toast('Escreva o motivo/observação (ex.: cebola roxa murchou)');return;}
  if(!baixaForm.responsavel.trim()){toast('Informe o responsável pela baixa');return;}
  if(['brinde','consumo','doacao'].includes(baixaForm.tipo)&&!baixaForm.paraQuem.trim()){
    toast('Informe para quem foi o brinde/consumo/doação');return;}
  const b=montarBaixa(baixaForm.tipo,itemTipo,itemId,qtd);
  if(!b){toast('Prato sem ficha técnica — não dá para baixar os insumos. Complete a ficha no Receituário.');return;}
  const aviso=b.excede.length?`\n\n⚠ ATENÇÃO: baixa maior que o estoque atual de: ${b.excede.join(', ')}. O estoque vai ficar negativo — confira a contagem (inventário) depois.`:'';
  if(!confirm(`Lançar baixa de ${rotuloBaixa(b.tipo)}?\n${qtd} ${b.un} de ${b.nome} · custo ${fmt(b.custoTotal)}\nMotivo: ${baixaForm.motivo}${aviso}`))return;
  aplicarBaixa(b,baixaForm.motivo.trim(),baixaForm.responsavel.trim(),baixaForm.paraQuem.trim());
  registrarAuditoria('Baixa/perda',rotuloBaixa(b.tipo)+' · '+qtd+' '+b.un+' de '
    +b.nome+' · custo '+fmt(b.custoTotal)+' · '+baixaForm.motivo.trim());
  salvar();
  toast(`Baixa registrada: ${rotuloBaixa(b.tipo)} de ${b.nome} (${fmt(b.custoTotal)} de custo)`);
  baixaForm={tipo:baixaForm.tipo,itemSel:'',qtd:'',motivo:'',responsavel:baixaForm.responsavel,paraQuem:''};
  render();
}
function exportarBaixasCSV(){
  const lista=baixasPeriodo(filtroBaixaDias).filter(b=>filtroBaixaTipo==='todos'||b.tipo===filtroBaixaTipo);
  const n=v=>v.toFixed(2).replace('.',',');
  baixarCSV('baixas-e-perdas-seu-burguer.csv',[['Data','Tipo','Item','Origem','Quantidade','Unidade','Custo unitário','Custo total','Motivo/observação','Responsável','Para quem'],
    ...lista.map(b=>[new Date(b.data).toLocaleString('pt-BR'),rotuloBaixa(b.tipo),b.nome,
      b.itemTipo==='prato'?'prato (ficha técnica)':b.itemTipo,b.qtd,b.un,n(b.custoUnit),n(b.custoTotal),
      b.motivo,b.responsavel,b.paraQuem])]);
}
function telaBaixas(){
  const pode=podeLancarBaixa();
  const lista=baixasPeriodo(filtroBaixaDias).filter(b=>filtroBaixaTipo==='todos'||b.tipo===filtroBaixaTipo);
  const r=resumoBaixas(lista);
  const opcoesInsumos=Object.values(DB.insumos).sort((a,b)=>a.nome.localeCompare(b.nome))
    .map(i=>`<option value="insumo:${i.id}" ${baixaForm.itemSel==='insumo:'+i.id?'selected':''}>${esc(i.nome)} — estoque ${i.qtd} ${i.un}</option>`).join('');
  const opcoesProdutos=Object.values(DB.produtosEstoque||{}).sort((a,b)=>a.nome.localeCompare(b.nome))
    .map(i=>`<option value="produto:${i.id}" ${baixaForm.itemSel==='produto:'+i.id?'selected':''}>${esc(i.nome)} — estoque ${i.qtd} ${i.un}</option>`).join('');
  const opcoesPratos=CARDAPIO.filter(p=>temFicha(p))
    .map(p=>`<option value="prato:${p.id}" ${baixaForm.itemSel==='prato:'+p.id?'selected':''}>${esc(p.nome)} — baixa os insumos pela ficha técnica</option>`).join('');
  const [selTipo,selId]=(baixaForm.itemSel||'').split(':');
  const previa=selId&&+String(baixaForm.qtd).replace(',','.')>0
    ?montarBaixa(baixaForm.tipo,selTipo,selId,parseFloat(String(baixaForm.qtd).replace(',','.'))):null;
  const precisaParaQuem=['brinde','consumo','doacao'].includes(baixaForm.tipo);
  app().innerHTML=head('Baixas e perdas','Quebras, perdas, vencimento, brindes, consumo da equipe e doações — saída sem venda, com motivo e custo. Inventário corrige a contagem; a baixa registra por que algo saiu.',
    `<button class="btn" onclick="exportarBaixasCSV()">Relatório CSV</button>
     <button class="btn" onclick="window.print()">Imprimir</button>
     <button class="btn" onclick="ir('inventario')">Inventário / contagem</button>`)
  +`<div class="grid">
    ${kpiCard(fmt(r.total),'Custo total das baixas no período')}
    ${kpiCard(fmt(r.perdas),'Perdas (quebra + vencimento)')}
    ${kpiCard(fmt(r.brindes),'Brindes/cortesias')}
    ${kpiCard(fmt(r.consumo),'Consumo próprio/equipe + doações')}
    ${kpiCard(r.qtd,'Lançamentos no período')}
  </div>
  <div class="two-col" style="margin-top:16px">
    <div class="card"><h3>Lançar baixa (saída sem venda)</h3>
      ${pode?'':'<p class="alerta">👁 Somente leitura: lançar baixa exige a permissão do cargo (montador, caixa, gerente…).</p>'}
      <label>Tipo de baixa
        <select ${pode?'':'disabled'} onchange="baixaForm.tipo=this.value;render()">
          ${TIPOS_BAIXA.map(([v,l])=>`<option value="${v}" ${baixaForm.tipo===v?'selected':''}>${l}</option>`).join('')}
        </select></label>
      <label>Item
        <select ${pode?'':'disabled'} onchange="baixaForm.itemSel=this.value;render()">
          <option value="">Escolha insumo, produto ou prato…</option>
          <optgroup label="Insumos">${opcoesInsumos}</optgroup>
          ${opcoesProdutos?`<optgroup label="Produtos de estoque">${opcoesProdutos}</optgroup>`:''}
          <optgroup label="Pratos do cardápio (baixa pela ficha técnica)">${opcoesPratos}</optgroup>
        </select></label>
      <label>Quantidade ${selTipo==='prato'?'(unidades do prato)':'(na unidade do item)'}
        <input type="number" min="0" step="any" value="${esc(baixaForm.qtd)}" ${pode?'':'disabled'}
          onchange="baixaForm.qtd=this.value;render()"></label>
      ${previa?`<div class="linha"><span>Custo desta baixa</span><strong>${fmt(previa.custoTotal)}</strong></div>
        ${previa.excede.length?`<p class="alerta">⚠ Baixa maior que o estoque atual de: ${previa.excede.map(esc).join(', ')} — o estoque ficará negativo.</p>`:''}
        ${previa.detalhe.length>1?`<p class="small muted">Baixa da ficha: ${previa.detalhe.map(d=>esc(d.nome)+' '+d.qtd+' '+d.un).join(' · ')}</p>`:''}`:''}
      <label>Motivo/observação
        <input value="${esc(baixaForm.motivo)}" placeholder="Ex.: cebola roxa murchou" ${pode?'':'disabled'}
          onchange="baixaForm.motivo=this.value"></label>
      ${precisaParaQuem?`<label>Para quem foi
        <input value="${esc(baixaForm.paraQuem)}" placeholder="Ex.: cliente da mesa 4 / equipe do turno" ${pode?'':'disabled'}
          onchange="baixaForm.paraQuem=this.value"></label>`:''}
      <label>Responsável
        <input value="${esc(baixaForm.responsavel)}" placeholder="Quem lançou" ${pode?'':'disabled'}
          onchange="baixaForm.responsavel=this.value"></label>
      <button class="btn btn-gold btn-lg" style="margin-top:12px" ${pode?'':'disabled'} onclick="confirmarBaixa()">Baixar do estoque agora</button>
      <p class="small muted" style="margin-top:10px">A baixa sai do estoque na hora, entra no histórico de movimentações e no custo (perdas e brindes separados no Financeiro), sem contar como venda. Prato do cardápio baixa todos os insumos da ficha técnica, incluindo embalagem.</p>
    </div>
    <div class="card"><h3>Relatório por tipo e período</h3>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px">
        ${[[7,'7 dias'],[30,'30 dias'],[0,'Tudo']].map(([d,l])=>`<button class="btn ${filtroBaixaDias===d?'btn-gold':''}" onclick="filtroBaixaDias=${d};render()">${l}</button>`).join('')}
        <select onchange="filtroBaixaTipo=this.value;render()">
          <option value="todos" ${filtroBaixaTipo==='todos'?'selected':''}>Todos os tipos</option>
          ${TIPOS_BAIXA.map(([v,l])=>`<option value="${v}" ${filtroBaixaTipo===v?'selected':''}>${l}</option>`).join('')}
        </select>
      </div>
      ${TIPOS_BAIXA.map(([v,l])=>`<div class="linha"><span>${l}</span><strong>${fmt(r.porTipo[v]||0)}</strong></div>`).join('')}
      <div class="linha"><span><strong>Total do período</strong></span><strong>${fmt(r.total)}</strong></div>
      <h3 style="margin-top:18px">Lançamentos</h3>
      ${lista.length?lista.map(b=>`<div class="linha"><span><strong>${rotuloBaixa(b.tipo)}</strong> · ${b.qtd} ${b.un} de ${esc(b.nome)}
        <div class="small muted">${new Date(b.data).toLocaleString('pt-BR')} · ${esc(b.motivo)}${b.paraQuem?' · para: '+esc(b.paraQuem):''} · resp.: ${esc(b.responsavel)}</div></span>
        <strong>${fmt(b.custoTotal)}</strong></div>`).join('')
        :'<p class="muted">Nenhuma baixa lançada neste período.</p>'}
    </div>
  </div>`;
}
function baixasFinanceiroHTML(totalVendas,custoVendido){
  const r=resumoBaixas(DB.baixas||[]);
  if(!r.qtd)return `<div class="card" style="margin-top:16px"><h3>Baixas sem venda (perdas, brindes e consumo)</h3>
    <p class="muted small">Nenhuma baixa lançada ainda. Quebras, vencimento, brindes, consumo da equipe e doações se lançam em <strong>Baixas e perdas</strong> — entram no custo, separados das vendas.</p></div>`;
  return `<div class="card" style="margin-top:16px"><h3>Baixas sem venda (perdas, brindes e consumo)</h3>
    <div class="linha"><span>Perdas (quebra + vencimento)</span><strong>${fmt(r.perdas)}</strong></div>
    <div class="linha"><span>Brindes/cortesias</span><strong>${fmt(r.brindes)}</strong></div>
    <div class="linha"><span>Consumo próprio/equipe + doações</span><strong>${fmt(r.consumo)}</strong></div>
    <div class="linha"><span><strong>Total de baixas</strong> (${r.qtd} lançamento${r.qtd>1?'s':''})</span><strong>${fmt(r.total)}</strong></div>
    <div class="linha"><span>Margem bruta após baixas (vendas − custo vendido − baixas)</span><strong>${fmt(totalVendas-custoVendido-r.total)}</strong></div>
    <p class="small muted">Baixa não é venda: não entra no faturamento nem no CMV dos pratos vendidos, mas o custo dela sai da margem. Detalhe por tipo/período em Baixas e perdas.</p></div>`;
}

// ---------- DRE: faturamento x gastos x lucro ----------
// Cruza vendas, comissões, CMV (ficha técnica), contas a pagar, baixas
// (perdas/brindes/consumo) e lançamentos manuais, sem duplicar:
// - compra de insumo (contas categoria Insumos) NÃO entra como despesa,
//   porque o custo já entra pelo CMV quando o prato é vendido;
// - fiado (contas receber categoria Vendas) NÃO entra como receita,
//   porque a venda já entrou pelo pedido;
// - pedido cancelado não entra na receita (aparece só como memo).
const CATEGORIAS_DESPESA=['Aluguel','Energia','Água','Internet','Salários/equipe',
  'Entrega/motoboy','Marketing','Manutenção','Impostos/taxas','Outros'];
function categoriaDespesa(c){
  const cat=(c.categoria||'').trim(),desc=(c.descricao||'').toLowerCase();
  if(CATEGORIAS_DESPESA.includes(cat))return cat;
  if(/aluguel|loca/.test(desc))return 'Aluguel';
  if(/energia|elétr|eletr|luz/.test(desc))return 'Energia';
  if(/água|agua|saneamento/.test(desc))return 'Água';
  if(/internet|telefone|celular/.test(desc))return 'Internet';
  if(/salário|salario|equipe|funcion|folha/.test(desc))return 'Salários/equipe';
  if(/motoboy|entrega|tele/.test(desc))return 'Entrega/motoboy';
  if(/marketing|anúncio|anuncio|tráfego|trafego/.test(desc))return 'Marketing';
  if(/manuten|conserto|reparo/.test(desc))return 'Manutenção';
  if(/imposto|taxa|simples|das\b/.test(desc))return 'Impostos/taxas';
  return 'Outros';
}
const noPeriodoDRE=(data,ini,fim)=>{const t=new Date(data).getTime();return t>=ini&&t<fim;};
function calcularDRE(ini,fim){
  const pedidos=DB.pedidos.filter(p=>noPeriodoDRE(p.criado,ini,fim));
  const validosP=pedidos.filter(p=>p.status!=='cancelado');
  const cancelados=pedidos.filter(p=>p.status==='cancelado');
  const porCanal={};CANAIS.forEach(c=>porCanal[c]=0);
  validosP.forEach(p=>{porCanal[p.canal]=(porCanal[p.canal]||0)+subtotalDe(p);});
  const receitaBruta=validosP.reduce((s,p)=>s+subtotalDe(p),0);
  const descontos=validosP.reduce((s,p)=>s+descontoDe(p),0);
  const comissoes=validosP.reduce((s,p)=>s+comissaoPedido(p),0);
  const taxaCartaoPct=DB.config.taxaCartaoPct||0;
  const vendasCartao=validosP.reduce((s,p)=>s+pagamentosDe(p)
    .filter(x=>/cart/i.test(x.forma)).reduce((a,x)=>a+x.valor,0),0);
  const taxasCartao=Math.round(vendasCartao*taxaCartaoPct)/100;
  const receitaLiquida=receitaBruta-descontos-comissoes-taxasCartao;
  const cmv=validosP.reduce((s,p)=>s+custoPedido(p),0);
  const lucroBruto=receitaLiquida-cmv;
  const despesas={};CATEGORIAS_DESPESA.forEach(c=>despesas[c]=0);
  (DB.contas||[]).filter(c=>c.tipo==='pagar'&&noPeriodoDRE(c.vencimento,ini,fim)
      &&!['Insumos','Vendas','Outra despesa'].includes((c.categoria||'').trim()))
    .forEach(c=>{despesas[categoriaDespesa(c)]+=c.valor;});
  // taxa de entrega/motoboy registrada nos pedidos (dado real do app)
  despesas['Entrega/motoboy']+=validosP.reduce((s,p)=>s+(p.taxaEntrega||0),0);
  const totalDespesas=Object.values(despesas).reduce((s,v)=>s+v,0);
  const baixasP=(DB.baixas||[]).filter(b=>noPeriodoDRE(b.data,ini,fim));
  const rb=resumoBaixas(baixasP);
  const resultadoOperacional=lucroBruto-totalDespesas-rb.total;
  const outrasReceitas=(DB.contas||[]).filter(c=>c.tipo==='receber'
    &&(c.categoria||'').trim()==='Outra receita'&&noPeriodoDRE(c.vencimento,ini,fim))
    .reduce((s,c)=>s+c.valor,0);
  const outrasDespesas=(DB.contas||[]).filter(c=>c.tipo==='pagar'
    &&(c.categoria||'').trim()==='Outra despesa'&&noPeriodoDRE(c.vencimento,ini,fim))
    .reduce((s,c)=>s+c.valor,0);
  const lucroLiquido=resultadoOperacional+outrasReceitas-outrasDespesas;
  return {ini,fim,pedidos:validosP.length,porCanal,receitaBruta,descontos,comissoes,
    taxaCartaoPct,vendasCartao,taxasCartao,receitaLiquida,cmv,lucroBruto,despesas,
    totalDespesas,perdas:rb.perdas,brindes:rb.brindes,consumo:rb.consumo,
    totalBaixas:rb.total,resultadoOperacional,outrasReceitas,outrasDespesas,lucroLiquido,
    canceladosQtd:cancelados.length,canceladosValor:cancelados.reduce((s,p)=>s+p.total,0)};
}
let drePeriodo='mes',dreIni='',dreFim='';
let dreForm={tipo:'pagar',categoria:'Aluguel',descricao:'',valor:'',data:''};
function dreIntervalo(){
  const agoraD=new Date(),iniDia=new Date(agoraD.getFullYear(),agoraD.getMonth(),agoraD.getDate());
  if(drePeriodo==='dia')return [iniDia.getTime(),iniDia.getTime()+864e5];
  if(drePeriodo==='semana')return [iniDia.getTime()-6*864e5,iniDia.getTime()+864e5];
  if(drePeriodo==='personalizado'&&dreIni&&dreFim)
    return [new Date(dreIni+'T00:00:00').getTime(),new Date(dreFim+'T00:00:00').getTime()+864e5];
  return [new Date(agoraD.getFullYear(),agoraD.getMonth(),1).getTime(),
          new Date(agoraD.getFullYear(),agoraD.getMonth()+1,1).getTime()];
}
function lancarDREManual(){
  const valor=parseFloat(String(dreForm.valor).replace(',','.'));
  if(!dreForm.descricao.trim()||!(valor>0)||!dreForm.data){
    toast('Preencha descrição, valor e data do lançamento');return;}
  const categoria=dreForm.tipo==='receber'?'Outra receita':dreForm.categoria;
  DB.contas.unshift({id:'conta-'+(++seq),tipo:dreForm.tipo,descricao:dreForm.descricao.trim(),
    categoria,valor,vencimento:dreForm.data,status:'aberta',baixaEm:null,manualDRE:true});
  salvar();
  toast(dreForm.tipo==='receber'?'Receita avulsa lançada (contas a receber)':'Despesa lançada (contas a pagar)');
  dreForm={tipo:dreForm.tipo,categoria:dreForm.categoria,descricao:'',valor:'',data:dreForm.data};
  render();
}
function exportarDRECSV(){
  const [ini,fim]=dreIntervalo(),d=calcularDRE(ini,fim);
  const n=v=>v.toFixed(2).replace('.',','),pc=v=>d.receitaBruta?(v/d.receitaBruta*100).toFixed(1).replace('.',','):'0';
  const linhas=[['DRE Seu Burguer',new Date(ini).toLocaleDateString('pt-BR')+' a '+new Date(fim-864e5).toLocaleDateString('pt-BR'),''],
    ['Linha','Valor (R$)','% da receita bruta']];
  const add=(l,v)=>linhas.push([l,n(v),pc(v)]);
  CANAIS.forEach(c=>{if(d.porCanal[c])add('Receita bruta — '+c,d.porCanal[c]);});
  add('RECEITA BRUTA DE VENDAS',d.receitaBruta);
  add('(-) Descontos e cupons',-d.descontos);
  add('(-) Comissões dos apps de delivery',-d.comissoes);
  add('(-) Taxas de cartão/gateway ('+d.taxaCartaoPct+'%)',-d.taxasCartao);
  add('RECEITA LÍQUIDA',d.receitaLiquida);
  add('(-) CMV — custo dos insumos vendidos (ficha técnica)',-d.cmv);
  add('LUCRO BRUTO',d.lucroBruto);
  CATEGORIAS_DESPESA.forEach(c=>{if(d.despesas[c])add('(-) Despesa — '+c,-d.despesas[c]);});
  add('(-) Perdas, quebras e vencimentos',-d.perdas);
  add('(-) Brindes/cortesias',-d.brindes);
  add('(-) Consumo próprio/equipe e doações',-d.consumo);
  add('RESULTADO OPERACIONAL',d.resultadoOperacional);
  add('(+) Outras receitas',d.outrasReceitas);
  add('(-) Outras despesas',-d.outrasDespesas);
  add('LUCRO LÍQUIDO DO PERÍODO',d.lucroLiquido);
  baixarCSV('dre-seu-burguer.csv',linhas);
}
function telaDRE(){
  const [ini,fim]=dreIntervalo(),d=calcularDRE(ini,fim);
  const dur=fim-ini,ant=calcularDRE(ini-dur,ini);
  const pc=v=>d.receitaBruta?pct(v/d.receitaBruta*100):'—';
  const delta=(v,a)=>a?` <span class="small muted">(${v>=a?'▲':'▼'} ${pct(Math.abs((v-a)/a*100))} vs. anterior)</span>`:'';
  const linha=(rotulo,v,opts={})=>`<div class="linha" ${opts.forte?'style="font-weight:700;border-top:2px solid var(--border,#ddd);padding-top:8px"':''}>
    <span>${opts.rec?'&nbsp;&nbsp;&nbsp;':''}${rotulo}${opts.fonte?` <span class="small muted">${opts.fonte}</span>`:''}</span>
    <span>${v<0?'− ':''}${fmt(Math.abs(v))} <span class="small muted">${pc(Math.abs(v))}</span>${opts.delta||''}</span></div>`;
  app().innerHTML=head('DRE — faturamento × gastos × lucro',
    'Demonstrativo de resultados do período: quanto entrou de venda, quanto saiu de custo e despesa, e quanto sobrou. % = parte da receita bruta.',
    `<button class="btn" onclick="exportarDRECSV()">Exportar CSV</button>
     <button class="btn" onclick="window.print()">Imprimir</button>`)
  +`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;align-items:center">
    ${[['dia','Hoje'],['semana','Últimos 7 dias'],['mes','Este mês'],['personalizado','Personalizado']]
      .map(([v,l])=>`<button class="btn ${drePeriodo===v?'btn-gold':''}" onclick="drePeriodo='${v}';render()">${l}</button>`).join('')}
    ${drePeriodo==='personalizado'?`<input type="date" value="${dreIni}" onchange="dreIni=this.value;render()">
      <span>até</span><input type="date" value="${dreFim}" onchange="dreFim=this.value;render()">`:''}
    <span class="small muted">${new Date(ini).toLocaleDateString('pt-BR')} a ${new Date(fim-864e5).toLocaleDateString('pt-BR')} · ${d.pedidos} pedidos</span>
  </div>
  <div class="grid">
    ${kpiCard(fmt(d.receitaBruta),'Faturamento (receita bruta de vendas)')}
    ${kpiCard(fmt(d.receitaLiquida),'Receita líquida (após comissões, descontos e taxas)')}
    ${kpiCard(fmt(d.cmv+d.totalDespesas+d.totalBaixas),'Gastos do período (CMV + despesas + baixas)')}
    ${kpiCard(fmt(d.lucroLiquido),'Lucro líquido do período')}
  </div>
  <div class="two-col" style="margin-top:16px">
    <div class="card"><h3>Demonstrativo</h3>
      ${CANAIS.filter(c=>d.porCanal[c]).map(c=>linha('Receita bruta — '+c,d.porCanal[c],{rec:1,fonte:'automático (pedidos)'})).join('')||'<p class="muted">Sem vendas no período.</p>'}
      ${linha('RECEITA BRUTA DE VENDAS',d.receitaBruta,{forte:1,delta:delta(d.receitaBruta,ant.receitaBruta)})}
      ${linha('(−) Descontos e cupons',-d.descontos,{rec:1,fonte:'automático'})}
      ${linha('(−) Comissões dos apps de delivery',-d.comissoes,{rec:1,fonte:'automático · taxa por canal'})}
      ${linha(`(−) Taxas de cartão/gateway (${d.taxaCartaoPct}% sobre ${fmt(d.vendasCartao)} em cartão)`,-d.taxasCartao,{rec:1,fonte:'% configurada abaixo'})}
      ${linha('RECEITA LÍQUIDA',d.receitaLiquida,{forte:1,delta:delta(d.receitaLiquida,ant.receitaLiquida)})}
      ${linha('(−) CMV — custo dos insumos vendidos',-d.cmv,{rec:1,fonte:'automático · ficha técnica'})}
      ${linha('LUCRO BRUTO',d.lucroBruto,{forte:1,delta:delta(d.lucroBruto,ant.lucroBruto)})}
      ${CATEGORIAS_DESPESA.filter(c=>d.despesas[c]).map(c=>linha('(−) Despesa — '+c,-d.despesas[c],{rec:1,fonte:c==='Entrega/motoboy'?'contas + taxa dos pedidos':'manual · contas a pagar'})).join('')}
      ${linha('(−) Perdas, quebras e vencimentos',-d.perdas,{rec:1,fonte:'automático · Baixas e perdas'})}
      ${linha('(−) Brindes/cortesias',-d.brindes,{rec:1,fonte:'automático · Baixas e perdas'})}
      ${linha('(−) Consumo próprio/equipe e doações',-d.consumo,{rec:1,fonte:'automático · Baixas e perdas'})}
      ${linha('RESULTADO OPERACIONAL',d.resultadoOperacional,{forte:1,delta:delta(d.resultadoOperacional,ant.resultadoOperacional)})}
      ${linha('(+) Outras receitas',d.outrasReceitas,{rec:1,fonte:'manual'})}
      ${linha('(−) Outras despesas',-d.outrasDespesas,{rec:1,fonte:'manual'})}
      ${linha('LUCRO LÍQUIDO DO PERÍODO',d.lucroLiquido,{forte:1,delta:delta(d.lucroLiquido,ant.lucroLiquido)})}
      <p class="small muted" style="margin-top:12px">Memo: ${d.canceladosQtd} pedido(s) cancelado(s) no período (${fmt(d.canceladosValor)}) — fora da receita. Compra de insumo não entra como despesa (o custo entra pelo CMV) e fiado não entra como receita (a venda já entrou pelo pedido): nada é contado duas vezes. Despesas entram pela data de vencimento da conta (competência).</p>
      <label>Taxa de cartão/gateway (% sobre vendas no cartão)
        <input type="number" min="0" step="0.1" value="${d.taxaCartaoPct}"
          onchange="DB.config.taxaCartaoPct=parseFloat(this.value)||0;salvar();render()"></label>
    </div>
    <div>
      <div class="card"><h3>Para onde foi cada real faturado</h3>
        <div class="chart-box"><canvas id="dre-chart"></canvas></div>
        <p class="small muted">Comparativo com o período anterior de mesma duração aparece nas linhas principais do demonstrativo.</p>
      </div>
      <div class="card" style="margin-top:16px"><h3>Lançar despesa/receita avulsa</h3>
        <p class="small muted">Lançamento <strong>manual</strong>: entra em Contas a pagar/receber e aparece aqui na categoria escolhida. Vendas, CMV, comissões e baixas são <strong>automáticos do app</strong> — não lance de novo.</p>
        <label>Tipo
          <select onchange="dreForm.tipo=this.value;render()">
            <option value="pagar" ${dreForm.tipo==='pagar'?'selected':''}>Despesa (contas a pagar)</option>
            <option value="receber" ${dreForm.tipo==='receber'?'selected':''}>Outra receita (contas a receber)</option>
          </select></label>
        ${dreForm.tipo==='pagar'?`<label>Categoria
          <select onchange="dreForm.categoria=this.value">
            ${[...CATEGORIAS_DESPESA,'Outra despesa'].map(c=>`<option ${dreForm.categoria===c?'selected':''}>${c}</option>`).join('')}
          </select></label>`:''}
        <label>Descrição<input value="${esc(dreForm.descricao)}" placeholder="Ex.: aluguel de janeiro"
          onchange="dreForm.descricao=this.value"></label>
        <label>Valor (R$)<input type="number" min="0" step="0.01" value="${esc(dreForm.valor)}"
          onchange="dreForm.valor=this.value"></label>
        <label>Data (vencimento/competência)<input type="date" value="${dreForm.data}"
          onchange="dreForm.data=this.value"></label>
        <button class="btn btn-gold btn-lg" style="margin-top:12px" onclick="lancarDREManual()">Lançar</button>
      </div>
    </div>
  </div>`;
  if(typeof Chart!=='undefined'&&document.getElementById('dre-chart')){
    charts.push(new Chart(document.getElementById('dre-chart'),{type:'bar',
      data:{labels:['Receita líquida','CMV','Despesas','Baixas','Lucro líquido'],
        datasets:[{data:[d.receitaLiquida,d.cmv,d.totalDespesas,d.totalBaixas,d.lucroLiquido],
          backgroundColor:['#0b3d2e','#c81e1e','#e0a800','#b3261e','#c9a227'],borderRadius:8}]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},
        tooltip:{callbacks:{label:x=>fmt(x.parsed.y)}}},
        scales:{y:{ticks:{callback:v=>'R$ '+v},grid:{color:'#eef0ea'}},x:{grid:{display:false}}}}}));
  }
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
  if(!pode('precos.editar')){toast('Seu cargo não edita preços');render();return;}
  const v=Math.max(0,parseFloat(String(valor).replace(',','.'))||0);
  registrarAuditoria('Alteração de preço',prod(id).nome+' no '+canal+' → '+fmt(v));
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
  const ficha=fichaCompleta(p);
  const linhas=Object.entries(ficha).map(([ins,qt])=>{const i=DB.insumos[ins];
    return `<tr><td>${esc(i?.nome||ins)}</td>
      <td><input class="input-mini" type="number" step="any" min="0" value="${qt}" onchange="editarFicha('${p.id}','${ins}',this.value)" aria-label="Quantidade de ${esc(i?.nome||ins)}"> ${i?.un||''}</td>
      <td>${fmt(i?.custo||0)}/${i?.un||''}</td><td><strong>${fmt((i?.custo||0)*qt)}</strong></td>
      <td><button class="btn btn-sm" onclick="removerDaFicha('${p.id}','${ins}')">Remover</button></td></tr>`;}).join('');
  const emb=0; // embalagem já está dentro da ficha completa
  const c=custoPrato(p),preco=precoDe(p),cmv=cmvPrato(p),[rot,cls]=semaforo(cmv);
  const disponiveis=Object.values(DB.insumos).filter(i=>!(i.id in fichaDe(p)));
  return `<h3 style="margin-top:4px">Cálculo aberto — ${esc(p.nome)}</h3>
  <div class="table-wrap"><table><thead><tr><th>Ingrediente</th><th>Quantidade (editável)</th><th>Custo unitário</th><th>Custo no prato</th><th></th></tr></thead>
  <tbody>${linhas}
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
  if(!pode('precos.editar')){toast('Seu cargo não edita preços');render();return;}
  const v=Math.max(0,parseFloat(String(valor).replace(',','.'))||0);
  registrarAuditoria('Alteração de preço',prod(id).nome+': '+fmt(precoDe(prod(id)))+' → '+fmt(v));
  DB.precos[id]=v;salvar();toast(`Preço base (balcão) de ${prod(id).nome}: ${fmt(v)} — canais por fórmula e CMV recalculados`);render();
}
function editarFicha(pid,ins,valor){
  if(!pode('receituario.editar')){toast('Seu cargo não edita ficha técnica');render();return;}
  registrarAuditoria('Alteração de ficha técnica',prod(pid).nome+' · '+(DB.insumos[ins]?.nome||ins)+' → '+valor);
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
    `<button class="btn btn-gold" onclick="ir('dre')">DRE — faturamento × gastos × lucro</button>
     <button class="btn" onclick="exportarVendasCSV()">Exportar vendas CSV</button>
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
      ${top.map(([id,qt])=>`<div class="linha"><span>${esc(prod(id).nome)}</span><strong>${qt} un</strong></div>`).join('')||'<p class="muted">Sem vendas.</p>'}</div>
  </div>
  ${baixasFinanceiroHTML(total,custo)}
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
      <label>PIN do admin p/ sair do totem (demo)<input type="password" value="${esc(DB.totem.pinAdmin)}" onchange="DB.totem.pinAdmin=this.value;salvar();toast('PIN do totem salvo')"></label>
    </div>
    <p style="margin-top:12px"><button class="btn btn-gold" onclick="entrarTotem()">Entrar no modo totem</button></p>
  </div>
  <div class="card" style="margin-top:16px"><h3>Rotas e monitor TV</h3>
    <p class="small muted">Rotas de entrega por motoboy (paradas, acerto, Google Maps) e tela de
    monitor para a sala de espera dos motoboys, com os pedidos saindo em ordem.</p>
    <p style="display:flex;gap:10px;flex-wrap:wrap">
      <button class="btn" onclick="ir('rotas')">Rotas de entrega</button>
      <button class="btn btn-gold" onclick="entrarMonitorTV()">Abrir monitor TV</button>
       <button class="btn btn-gold" onclick="entrarPainelSenhas()">Abrir painel de senhas</button></p>
  </div>
  <div class="card" style="margin-top:16px"><h3>Dados da loja</h3>
    <div class="linha"><span>Nome</span><strong>${esc(marcaNome())}</strong></div>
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
const dataBR=iso=>!iso?'—':/^\d{4}-\d{2}-\d{2}$/.test(iso)?iso.split('-').reverse().join('/'):new Date(iso).toLocaleDateString('pt-BR');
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
      <td class="small">${p.itens.map(i=>`${i.q}x ${esc(prod(i.pid).nome)}`).join(', ')}</td>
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
  if(u.cargoId!=='garcom')return null;
  if(u.garcomId&&garcomPorId(u.garcomId))return garcomPorId(u.garcomId);
  const nome=String(u.nome||'').trim().toLowerCase();
  return (DB.garcons||[]).find(g=>g.codigo.toLowerCase()===nome
    ||g.nome.replace(/ \(demo\)$/,'').toLowerCase()===nome
    ||g.nome.toLowerCase().startsWith(nome))||null;}
const ehGarcom=()=>usuarioAtual().cargoId==='garcom';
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
  const planoEmp=planoPorId(empresaAtiva().plano);
  if(!dentroDoLimite(planoEmp,total,planoEmp.limiteMesas)){
    toast('Limite de mesas do plano '+planoEmp.nome+' atingido — upgrade em Assinatura / plano');return;}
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
      ${i.obs?'<div class="small muted">Obs.: '+esc(i.obs)+'</div>':''}
      ${i.cancelado?'':'<button class="btn btn-sm btn-montagem" onclick="abrirMontagemComanda(\''+c.id+'\',\''+i.uid+'\')">👁 Ver montagem</button>'}</span>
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
  const {pedido,faltas,semFicha}=novoPedido('Balcão','Mesa '+(c.mesas||[c.mesa]).join('+')+(c.cliente?' · '+c.cliente:''),
    pendentes.map(i=>({pid:i.pid,q:i.q,obs:i.obs||''})),'','balcao',
    ['Comanda digital · rodada '+c.rodadaAtual,g?'Garçom: '+g.nome:'',obsItens].filter(Boolean).join(' · '),{semSenha:true});
  pedido.comandaId=c.id;pedido.mesa=(c.mesas||[c.mesa])[0];pedido.mesas=c.mesas;
  pedido.garcomId=c.garcomId;pedido.garcomNome=g?g.nome:'';
  // preço da comanda manda (pode ter sido transferido de outra mesa)
  pedido.itens.forEach((pi,idx)=>{pi.precoUnit=pendentes[idx].precoUnit;pi.obs=pendentes[idx].obs||'';});
  pedido.subtotal=arred(pedido.itens.reduce((s,i)=>s+i.precoUnit*i.q,0));
  pedido.total=pedido.subtotal;pedido.pagamentos=[];pedido.pagamento='A receber (mesa)';
  pendentes.forEach(i=>{i.pedidoId=pedido.id;i.enviadoEm=agora();});
  c.rodadaAtual=(c.rodadaAtual||1)+1;salvar();render();
  toast('Rodada enviada p/ cozinha — pedido #'+pedido.id+' no Gestor e no KDS'
    +(faltas.length?' · insumos abaixo do mínimo: '+faltas.join(', '):'')
    +(semFicha.length?' · ⚠ sem ficha técnica (estoque não baixou): '+semFicha.join(', '):''));}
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
   <h2>${esc(marcaNome().toUpperCase())}</h2><div style="text-align:center">${esc(marcaSlogan())}<br>${esc(empresaAtiva().cidade||'')}</div><hr>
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
      <p class="small muted">Cargo Garçom: seu cadastro para ver só as suas mesas. (Demo — PIN real entra com login no backend.)</p>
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
    No fechamento, a taxa vira a comissão do garçom no relatório. Usuário com cargo <strong>Garçom</strong> vê só as próprias mesas; Caixa, Gerente e o Super Admin veem tudo.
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
    '<h2>'+esc(marcaNome().toUpperCase())+'</h2><div style="text-align:center">'+esc(marcaSlogan())+'<br>Escaneie o QR da sua mesa e peça pelo celular</div>'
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
    <header class="cliente-head"><div><strong>${esc(marcaNome())}</strong><small>${esc(marcaSlogan())}</small></div>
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
  if(!assinaturaPermiteOperar('receber pelo QR da mesa'))return;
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
      <p class="muted">${esc(marcaSlogan())}.</p>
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
      <div class="totem-logo">🎩🍔</div><h1>${esc(marcaNome())}</h1>
      <p class="totem-slogan">${esc(marcaSlogan())}</p>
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
  if(!assinaturaPermiteOperar('vender no totem'))return;
  const itens=totemItens();if(!itens.length)return;
  const nome=totem.nome||'Cliente totem';
  const pagamentos=forma==='Pagar no caixa'?[]:[{forma,valor:totemTotal()}];
  const {pedido}=novoPedido('Totem',nome,itens,forma==='Pagar no caixa'?'':forma,
    totem.tipo==='local'?'balcao':'retirada',
    'Totem de autoatendimento · '+(totem.tipo==='local'?'comer no local':'para levar'),
    {pagamentos,telefone:totem.telefone||''});
  lancarPagamentosNoCaixa(pedido.pagamentos,'Totem',{pedidoId:pedido.id,motivo:'Venda totem · pedido #'+pedido.id});
  if(!pedido.senha)pedido.senha=proximaSenhaDia(DB.pedidos.filter(x=>x.id!==pedido.id),'Totem',pedido.tipo,Date.now());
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
  const lista=(pedidos||[]).filter(p=>visivel(p)&&p.tipo==='delivery'); // teles: só delivery/apps; senha e mesa têm painel próprio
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

// === lógica pura: painel de senhas + entregar na mesa (testada em Node) ===
function mesaDoPedido(p){
  if(!p)return null;
  if(Array.isArray(p.mesas)&&p.mesas.length)return p.mesas.join('+');
  if(p.mesa)return String(p.mesa);
  if(p.canal==='Mesa QR'||p.comandaId){
    const m=String(p.cliente||'').match(/mesa\s*(\d+(?:\+\d+)*)/i);if(m)return m[1];}
  return null;}
function ehPedidoMesa(p){return !!(p&&(p.comandaId||mesaDoPedido(p)||p.canal==='Mesa QR'));}
function ehPedidoSenha(p){
  if(!p||ehPedidoMesa(p)||p.tipo==='delivery')return false;
  return !!(p.senha||p.canal==='Totem'||p.canal==='Balcão'||p.tipo==='retirada');}
function prefixoSenha(canal,tipo){return canal==='Totem'?'T':canal==='Balcão'?'B':'R';}
// senha sequencial do dia: maior número já emitido hoje + 1 (T001, B002, R003...)
function proximaSenhaDia(pedidos,canal,tipo,agoraMs){
  const dia=new Date(agoraMs||Date.now()).toDateString();
  let maior=0;
  (pedidos||[]).forEach(p=>{
    if(!p.senha||new Date(p.criado).toDateString()!==dia)return;
    const n=parseInt(String(p.senha).replace(/\D/g,''),10);
    if(!isNaN(n)&&n>maior)maior=n;});
  return prefixoSenha(canal,tipo)+String(maior+1).padStart(3,'0');}
function filaPainelSenhas(pedidos,cfg,agoraMs){
  cfg={...painelSenhasPadrao(),...(cfg||{})};
  const fifo=(a,b)=>new Date(a.criado)-new Date(b.criado);
  const lista=pedidos||[];
  const preparando=lista.filter(p=>ehPedidoSenha(p)&&['novo','preparando'].includes(p.status)).sort(fifo);
  const limite=(cfg.minutosNaTela??15)*60000;
  const pronto=lista.filter(p=>ehPedidoSenha(p)&&p.status==='pronto'
    &&(!p.prontoEm||agoraMs-new Date(p.prontoEm).getTime()<=limite))
    .sort((a,b)=>new Date(a.prontoEm||a.criado)-new Date(b.prontoEm||b.criado));
  const mesasProntas=cfg.mostrarMesas===false?[]:lista
    .filter(p=>ehPedidoMesa(p)&&p.status==='pronto')
    .sort((a,b)=>new Date(a.prontoEm||a.criado)-new Date(b.prontoEm||b.criado));
  const mesasPreparando=cfg.mostrarMesas===false?[]:lista
    .filter(p=>ehPedidoMesa(p)&&['novo','preparando'].includes(p.status)).sort(fifo);
  return {preparando,pronto,mesasProntas,mesasPreparando};}
function rotuloChamadaPedido(p){
  if(ehPedidoMesa(p))return 'ENTREGAR NA MESA '+(mesaDoPedido(p)||'?');
  return 'SENHA '+(p.senha||('#'+p.id));}
// === fim lógica pura painel de senhas ===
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
  const uAtual=usuarioAtual();
  const soMinhas=uAtual.cargoId==='entregador'&&uAtual.motoboyId;
  const disponiveis=soMinhas?[]:pedidosParaRota();
  const ativas=(DB.rotas||[]).filter(r=>['montando','saiu','entregando'].includes(r.status)
    &&(!soMinhas||r.motoboyId===uAtual.motoboyId));
  const historico=(DB.rotas||[]).filter(r=>['concluida','cancelada'].includes(r.status)
    &&(!soMinhas||r.motoboyId===uAtual.motoboyId));
  if(soMinhas){rotaSelMotoboy=uAtual.motoboyId;rotaVisaoMoto=uAtual.motoboyId;}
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
// Correção 31/12/2026 (Renato: "tá bugando na tela dos tele" no celular):
// 1) requestFullscreen() nem sempre devolve Promise — em WebView/visualizador
//    de arquivo no Android ele devolve undefined e o .catch() quebrava a
//    abertura da TV (TypeError). Idem exitFullscreen() e erro síncrono.
// 2) prompt()/alert() em tela cheia no celular derruba o fullscreen e pode
//    nem aparecer — PIN de saída agora é teclado numérico dentro da própria TV.
// 3) O tick de 5s trocava o innerHTML e a rolagem voltava pro topo no celular.
// 4) AudioContext novo a cada bip (vazava e nascia suspenso) — reaproveita um só.
let tvAberto=false,tvTimer=null,tvProntosConhecidos=null,tvConhecidos=null;
let tvPinAberto=false,tvPinDigitado='',tvPinErro=false,tvAudioCtx=null;
function cfgTV(){ // auto-cura config antiga/incompleta salva no aparelho
  const padrao=monitorTVPadrao();
  DB.monitorTV={...padrao,...(DB.monitorTV||{}),
    canais:{...padrao.canais,...((DB.monitorTV||{}).canais||{})}};
  return DB.monitorTV;}
function tvPedirTelaCheia(el){
  try{const pedir=el&&(el.requestFullscreen||el.webkitRequestFullscreen);
    if(!pedir)return;
    const r=pedir.call(el);
    if(r&&typeof r.catch==='function')r.catch(()=>{});}catch(e){}}
function tvSairTelaCheia(){
  try{if(!document.fullscreenElement&&!document.webkitFullscreenElement)return;
    const sair=document.exitFullscreen||document.webkitExitFullscreen;
    if(!sair)return;
    const r=sair.call(document);
    if(r&&typeof r.catch==='function')r.catch(()=>{});}catch(e){}}
function entrarMonitorTV(){
  if(tvAberto){renderMonitorTV();return;} // toque duplo não duplica timer/listener
  tvAberto=true;tvProntosConhecidos=null;tvConhecidos=null;
  tvPinAberto=false;tvPinDigitado='';tvPinErro=false;
  renderMonitorTV();
  clearInterval(tvTimer);
  tvTimer=setInterval(()=>{if(tvAberto)renderMonitorTV();},5000);
  document.addEventListener('keydown',tvTecla);
  tvPedirTelaCheia(document.getElementById('overlay-tv'));}
function sairMonitorTV(){ // abre o teclado de PIN dentro da TV (sem prompt)
  tvPinAberto=true;tvPinDigitado='';tvPinErro=false;renderMonitorTV();}
function tvPinCancelar(){tvPinAberto=false;tvPinDigitado='';tvPinErro=false;renderMonitorTV();}
function tvPinTecla(d){
  if(tvPinDigitado.length>=12)return;
  tvPinDigitado+=d;tvPinErro=false;renderMonitorTV();}
function tvPinApagar(){tvPinDigitado=tvPinDigitado.slice(0,-1);tvPinErro=false;renderMonitorTV();}
function tvPinConfirmar(){
  if(tvPinDigitado===String(cfgTV().pin||'1234')){fecharMonitorTV();return;}
  tvPinDigitado='';tvPinErro=true;renderMonitorTV();}
function tvPinHTML(){
  if(!tvPinAberto)return '';
  const teclas=['1','2','3','4','5','6','7','8','9','⌫','0','OK'];
  return `<div class="tv-pin-fundo" role="dialog" aria-label="PIN para sair do monitor">
    <div class="tv-pin">
      <h2>🔒 PIN para sair do monitor</h2>
      <div class="tv-pin-dots" aria-live="polite">${'●'.repeat(tvPinDigitado.length)||'○ ○ ○ ○'}</div>
      ${tvPinErro?'<p class="tv-pin-erro">PIN incorreto — tenta de novo.</p>':''}
      <div class="tv-pin-teclado">${teclas.map(t=>t==='⌫'
        ?`<button type="button" onclick="tvPinApagar()" aria-label="Apagar">⌫</button>`
        :t==='OK'
        ?`<button type="button" class="tv-pin-ok" onclick="tvPinConfirmar()">OK</button>`
        :`<button type="button" onclick="tvPinTecla('${t}')">${t}</button>`).join('')}</div>
      <button type="button" class="tv-pin-cancelar" onclick="tvPinCancelar()">Cancelar e voltar ao monitor</button>
    </div></div>`;}
function fecharMonitorTV(){
  tvAberto=false;tvPinAberto=false;tvPinDigitado='';
  clearInterval(tvTimer);tvTimer=null;
  document.removeEventListener('keydown',tvTecla);
  tvSairTelaCheia();
  document.getElementById('overlay-tv')?.remove();
  // se a TV foi aberta da tela de login, não renderiza o sistema atrás dela
  const shell=document.getElementById('shell');
  if(shell&&!shell.hidden)render();}
function tvTecla(e){
  if(!tvAberto)return;
  if(tvPinAberto){
    if(e.key==='Escape')tvPinCancelar();
    else if(/^[0-9]$/.test(e.key))tvPinTecla(e.key);
    else if(e.key==='Backspace')tvPinApagar();
    else if(e.key==='Enter')tvPinConfirmar();
    return;}
  if(e.key==='Escape')sairMonitorTV();}
function bipTV(){
  try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
    if(!tvAudioCtx)tvAudioCtx=new AC();
    const ctx=tvAudioCtx;
    if(ctx.state==='suspended'&&ctx.resume)ctx.resume().catch(()=>{});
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
  const rolagem=el.scrollTop||0; // tick de 5s não joga a lista de volta pro topo
  el.innerHTML=`<div class="tv-wrap">
    <header class="tv-topo">
      <div class="tv-marca">🎩🍔 <strong>${esc(marcaNome())}</strong>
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
  </div>`+tvPinHTML();
  if(rolagem)el.scrollTop=rolagem;}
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

// ---------- painel de senhas / chamada (totem, balcão e mesas) ----------
// Pedido do Renato (31/12/2026): totem/balcão chamam por senha no painel
// estilo praça de alimentação; QR/garçom sai como ENTREGAR NA MESA N.
// Delivery/apps continuam só no Monitor TV dos teles.
let senhasAberto=false,senhasTimer=null,senhasUltimaConhecida=null;
let senhasPinAberto=false,senhasPinDigitado='',senhasPinErro=false;
function cfgSenhas(){DB.painelSenhas={...painelSenhasPadrao(),...(DB.painelSenhas||{})};
  return DB.painelSenhas;}
function entrarPainelSenhas(){
  if(senhasAberto){renderPainelSenhas();return;}
  senhasAberto=true;senhasUltimaConhecida=null;
  senhasPinAberto=false;senhasPinDigitado='';senhasPinErro=false;
  renderPainelSenhas();
  clearInterval(senhasTimer);
  senhasTimer=setInterval(()=>{if(senhasAberto)renderPainelSenhas();},5000);
  document.addEventListener('keydown',senhasTecla);
  tvPedirTelaCheia(document.getElementById('overlay-senhas'));}
function sairPainelSenhas(){senhasPinAberto=true;senhasPinDigitado='';
  senhasPinErro=false;renderPainelSenhas();}
function senhasPinCancelar(){senhasPinAberto=false;senhasPinDigitado='';
  senhasPinErro=false;renderPainelSenhas();}
function senhasPinTecla(d){if(senhasPinDigitado.length>=12)return;
  senhasPinDigitado+=d;senhasPinErro=false;renderPainelSenhas();}
function senhasPinApagar(){senhasPinDigitado=senhasPinDigitado.slice(0,-1);
  senhasPinErro=false;renderPainelSenhas();}
function senhasPinConfirmar(){
  if(senhasPinDigitado===String(cfgSenhas().pin||'1234')){fecharPainelSenhas();return;}
  senhasPinDigitado='';senhasPinErro=true;renderPainelSenhas();}
function senhasPinHTML(){
  if(!senhasPinAberto)return '';
  const teclas=['1','2','3','4','5','6','7','8','9','⌫','0','OK'];
  return `<div class="tv-pin-fundo" role="dialog" aria-label="PIN para sair do painel de senhas">
    <div class="tv-pin"><h2>🔒 PIN para sair do painel</h2>
      <div class="tv-pin-dots" aria-live="polite">${'●'.repeat(senhasPinDigitado.length)||'○ ○ ○ ○'}</div>
      ${senhasPinErro?'<p class="tv-pin-erro">PIN incorreto — tenta de novo.</p>':''}
      <div class="tv-pin-teclado">${teclas.map(t=>t==='⌫'
        ?`<button type="button" onclick="senhasPinApagar()" aria-label="Apagar">⌫</button>`
        :t==='OK'?`<button type="button" class="tv-pin-ok" onclick="senhasPinConfirmar()">OK</button>`
        :`<button type="button" onclick="senhasPinTecla('${t}')">${t}</button>`).join('')}</div>
      <button type="button" class="tv-pin-cancelar" onclick="senhasPinCancelar()">Cancelar e voltar ao painel</button>
    </div></div>`;}
function fecharPainelSenhas(){
  senhasAberto=false;senhasPinAberto=false;senhasPinDigitado='';
  clearInterval(senhasTimer);senhasTimer=null;
  document.removeEventListener('keydown',senhasTecla);
  tvSairTelaCheia();
  document.getElementById('overlay-senhas')?.remove();
  const shell=document.getElementById('shell');
  if(shell&&!shell.hidden)render();}
function senhasTecla(e){
  if(!senhasAberto)return;
  if(senhasPinAberto){
    if(e.key==='Escape')senhasPinCancelar();
    else if(/^[0-9]$/.test(e.key))senhasPinTecla(e.key);
    else if(e.key==='Backspace')senhasPinApagar();
    else if(e.key==='Enter')senhasPinConfirmar();
    return;}
  if(e.key==='Escape')sairPainelSenhas();}
function senhaCardHTML(p,classe,nova){
  const cfg=cfgSenhas();
  return `<article class="senha-card ${classe}${nova?' senha-nova':''}">
    <div class="senha-numero">${esc(p.senha||('#'+p.id))}</div>
    ${cfg.mostrarNome?'<div class="senha-nome">'+esc(primeiroNome(p.cliente))+'</div>':''}
    <div class="senha-meta">${esc(p.canal)} · pedido #${p.id} · ⏱ ${minutosDesde(p.criado)} min</div>
  </article>`;}
function renderPainelSenhas(){
  if(!senhasAberto)return;
  let el=document.getElementById('overlay-senhas');
  if(!el){el=document.createElement('div');el.id='overlay-senhas';document.body.appendChild(el);}
  const cfg=cfgSenhas();
  const fila=filaPainelSenhas(DB.pedidos,cfg,Date.now());
  const chamadas=DB.chamadasSenhas||[];
  const ultima=chamadas[0]||null;
  const chaveUltima=ultima?ultima.data+'|'+ultima.pedidoId:null;
  const chamadaNova=!!(senhasUltimaConhecida&&chaveUltima&&chaveUltima!==senhasUltimaConhecida);
  if(chamadaNova&&cfg.som)bipTV();
  senhasUltimaConhecida=chaveUltima;
  const rolagem=el.scrollTop||0;
  el.innerHTML=`<div class="tv-wrap senhas-wrap">
    <header class="tv-topo">
      <div class="tv-marca">🎩🍔 <strong>${esc(marcaNome())}</strong>
        <small>Painel de senhas · retire no balcão</small></div>
      <div class="tv-relogio">${new Date().toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}
        <small>${new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'2-digit'})}</small></div>
      <button class="tv-sair" onclick="sairPainelSenhas()" aria-label="Sair do painel (PIN)">⚙</button>
    </header>
    ${ultima?`<section class="ultima-chamada${chamadaNova?' ultima-nova':''}" aria-live="polite">
      <small>🔔 ÚLTIMA CHAMADA · ${hora(ultima.data)}</small>
      <strong>${esc(ultima.rotulo)}</strong>
      ${cfg.mostrarNome&&ultima.cliente?'<span>'+esc(primeiroNome(ultima.cliente))+'</span>':''}
    </section>`:`<section class="ultima-chamada ultima-vazia">
      <small>🔔 ÚLTIMA CHAMADA</small><strong>Aguardando pedidos…</strong></section>`}
    <div class="senhas-colunas">
      <section class="tv-col preparando"><header>🍳 PREPARANDO<span>${fila.preparando.length}</span></header>
        <div class="tv-lista">${fila.preparando.length
          ?fila.preparando.map(p=>senhaCardHTML(p,'preparando',false)).join('')
          :'<div class="tv-vazio">—</div>'}</div></section>
      <section class="tv-col pronto"><header>✅ PRONTO — RETIRE AQUI<span>${fila.pronto.length}</span></header>
        <div class="tv-lista">${fila.pronto.length
          ?fila.pronto.map(p=>senhaCardHTML(p,'pronto',
              !!(ultima&&ultima.pedidoId===p.id))).join('')
          :'<div class="tv-vazio">—</div>'}</div></section>
    </div>
    ${cfg.mostrarMesas!==false?`<section class="mesas-prontas">
      <h2>🍽️ ENTREGAR NA MESA</h2>
      ${fila.mesasProntas.length?`<div class="mesas-prontas-lista">
        ${fila.mesasProntas.map(p=>`<article class="mesa-pronta-card${ultima&&ultima.pedidoId===p.id?' senha-nova':''}">
          <strong>MESA ${esc(mesaDoPedido(p)||'?')}</strong>
          <span>pedido #${p.id}${p.garcomNome?' · garçom '+esc(primeiroNome(p.garcomNome)):''}
          · ${esc(p.canal)}</span></article>`).join('')}</div>`
        :'<p class="senhas-vazio">Nenhuma mesa aguardando entrega agora.</p>'}
      ${fila.mesasPreparando.length?'<p class="mesas-preparando">Preparando para as mesas: '
        +fila.mesasPreparando.map(p=>'Mesa '+esc(mesaDoPedido(p)||'?')).join(' · ')+'</p>':''}
    </section>`:''}
    ${chamadas.length>1?`<footer class="tv-entregues senhas-historico">
      <strong>Chamadas recentes:</strong>
      ${chamadas.slice(1,9).map(c=>'<span class="tv-entregue-item">'+esc(c.rotulo)
        +' · '+hora(c.data)+'</span>').join('')}
    </footer>`:''}
  </div>`+senhasPinHTML();
  if(rolagem)el.scrollTop=rolagem;}
function telaSenhas(){
  const cfg=cfgSenhas();
  const fila=filaPainelSenhas(DB.pedidos,cfg,Date.now());
  const chamadas=DB.chamadasSenhas||[];
  app().innerHTML=head('Painel de senhas',
    'TV de chamada do totem/balcão e entrega nas mesas — delivery e apps ficam no Monitor TV dos teles',
    `<button class="btn btn-gold btn-lg" onclick="entrarPainelSenhas()">▶ Abrir painel em tela cheia</button>
     <button class="btn" onclick="ir('monitor')">Monitor TV (teles)</button>`)
  +`<div class="grid">
    ${kpiCard(fila.preparando.length,'Senhas preparando')}
    ${kpiCard(fila.pronto.length,'Prontas — retire aqui')}
    ${kpiCard(fila.mesasProntas.length,'Mesas p/ entregar')}
    ${kpiCard(chamadas[0]?esc(chamadas[0].rotulo):'—','Última chamada')}
  </div>
  <div class="card" style="margin-top:16px"><h3>Configurações do painel</h3>
    <div class="switch-row"><div><strong>Mostrar primeiro nome do cliente</strong>
      <div class="small muted">Desligado mostra só a senha/mesa</div></div>
      <label class="switch"><input type="checkbox" ${cfg.mostrarNome?'checked':''}
        onchange="cfgSenhas().mostrarNome=this.checked;salvar();render()"><span></span></label></div>
    <div class="switch-row"><div><strong>Aviso sonoro ao chamar</strong>
      <div class="small muted">Bip quando uma senha/mesa fica pronta ou é chamada de novo</div></div>
      <label class="switch"><input type="checkbox" ${cfg.som?'checked':''}
        onchange="cfgSenhas().som=this.checked;salvar();render()"><span></span></label></div>
    <div class="switch-row"><div><strong>Mostrar faixa ENTREGAR NA MESA</strong>
      <div class="small muted">Pedidos do QR da mesa e do garçom, separados das senhas</div></div>
      <label class="switch"><input type="checkbox" ${cfg.mostrarMesas!==false?'checked':''}
        onchange="cfgSenhas().mostrarMesas=this.checked;salvar();render()"><span></span></label></div>
    <div class="form-grid">
      <label>Manter senha pronta na tela por (min)
        <input type="number" min="1" max="120" value="${cfg.minutosNaTela}"
          onchange="cfgSenhas().minutosNaTela=Math.max(1,+this.value||15);salvar();render()"></label>
      <label>PIN para sair do painel (demo)
        <input value="${esc(cfg.pin)}" onchange="cfgSenhas().pin=this.value;salvar();toast('PIN do painel salvo')"></label>
    </div>
    <p class="small muted">Senha sequencial do dia (T = totem, B = balcão, R = retirada),
    mostrada ao cliente no fim do pedido do totem e impressa na comanda.
    Para sair do painel, tecla Esc ou botão ⚙ + PIN. A tela atualiza a cada 5 segundos.</p>
  </div>
  <h2>Prévia da fila</h2>
  <div class="card">
    <h3>🍳 Preparando (${fila.preparando.length})</h3>
    ${fila.preparando.length?fila.preparando.map(p=>`<div class="linha">
      <span><strong>SENHA ${esc(p.senha||('#'+p.id))}</strong> · ${esc(p.cliente)} ${canalBadge(p.canal)}</span>
      <span class="small muted">há ${minutosDesde(p.criado)} min</span></div>`).join('')
      :'<p class="muted small">Nenhuma senha preparando.</p>'}
    <h3 style="margin-top:14px">✅ Pronto — retire aqui (${fila.pronto.length})</h3>
    ${fila.pronto.length?fila.pronto.map(p=>`<div class="linha">
      <span><strong>SENHA ${esc(p.senha||('#'+p.id))}</strong> · ${esc(p.cliente)} ${canalBadge(p.canal)}</span>
      <span style="display:flex;gap:8px"><button class="btn btn-sm" onclick="chamarNovamente(${p.id})">🔔 Chamar de novo</button>
      <button class="btn btn-sm btn-gold" onclick="mudarStatus(${p.id},'entregue')">Cliente retirou</button></span></div>`).join('')
      :'<p class="muted small">Nenhuma senha pronta.</p>'}
    <h3 style="margin-top:14px">🍽️ Entregar na mesa (${fila.mesasProntas.length})</h3>
    ${fila.mesasProntas.length?fila.mesasProntas.map(p=>`<div class="linha">
      <span><strong>MESA ${esc(mesaDoPedido(p)||'?')}</strong> · pedido #${p.id} ${canalBadge(p.canal)}
      ${p.garcomNome?'· garçom '+esc(p.garcomNome):''}</span>
      <span style="display:flex;gap:8px"><button class="btn btn-sm" onclick="chamarNovamente(${p.id})">🔔 Chamar de novo</button>
      <button class="btn btn-sm btn-gold" onclick="mudarStatus(${p.id},'entregue')">Entregue na mesa</button></span></div>`).join('')
      :'<p class="muted small">Nenhuma mesa aguardando entrega.</p>'}
    ${chamadas.length?`<h3 style="margin-top:14px">Histórico de chamadas</h3>
      ${chamadas.slice(0,10).map(c=>`<div class="linha"><span><strong>${esc(c.rotulo)}</strong>
        ${c.cliente?'· '+esc(c.cliente):''}</span><span class="small muted">${hora(c.data)}</span></div>`).join('')}`:''}
  </div>`;}



// ---------- usuários, cargos, permissões e auditoria ----------
let abaUsuarios='usuarios',usuarioForm=null,cargoSelPermissoes='gerente',novoCargoForm=null;
let filtroAuditoria='';
const hojeISO=()=>new Date().toISOString().slice(0,10);
function cargosOrdenados(){return [...(DB.cargos||[])].sort((a,b)=>b.nivel-a.nivel);}
function seloAcesso(u){
  const a=acessoValido(u,hojeISO());
  if(!u.ativo)return '<span class="badge st-cancelado">inativo</span>';
  if(!a.ok)return '<span class="badge st-novo">expirado</span>';
  if(u.expiraEm)return '<span class="badge st-preparando">até '+dataBR(u.expiraEm)+'</span>';
  return '<span class="badge st-entregue">ativo</span>';}
function abrirFormUsuario(id){
  const u=id?DB.usuarios.find(x=>x.id===id):null;
  if(u&&!podeGerenciarUsuario(cargoAtual(),cargoPorIdEm(DB.cargos,u.cargoId))){
    toast('Hierarquia: você não edita usuário de cargo igual ou acima do seu');return;}
  usuarioForm=u?{...u,pin:''}:{id:'',nome:'',login:'',pin:'',cargoId:'montador',
    telefone:'',admissao:hojeISO(),expiraEm:'',ativo:true,garcomId:'',motoboyId:''};
  abaUsuarios='usuarios';render();}
function usuarioFormSet(campo,valor){usuarioForm[campo]=valor;
  if(campo==='cargoId'&&valor==='freelancer'&&!usuarioForm.expiraEm)
    usuarioForm.expiraEm=new Date(Date.now()+7*86400000).toISOString().slice(0,10);
  render();}
function salvarUsuario(){
  if(!pode('usuarios.editar')){toast('Seu cargo não gerencia usuários');return;}
  const f=usuarioForm,ator=cargoAtual();
  const nome=f.nome.trim(),login=f.login.trim().toLowerCase();
  if(!nome||!login){toast('Informe nome e login');return;}
  if(!/^[a-z0-9._-]+$/.test(login)){toast('Login só com letras, números, ponto, hífen ou _');return;}
  if(DB.usuarios.some(x=>x.login===login&&x.id!==f.id)){toast('Já existe usuário com esse login');return;}
  const cargoNovo=cargoPorIdEm(DB.cargos,f.cargoId);
  if(!cargoNovo){toast('Escolha um cargo');return;}
  if(ehSuperAdmin(cargoNovo)&&!f.id){
    toast('O cargo Super Admin é só do Renato');return;}
  if(!podeGerenciarNivel(ator,cargoNovo.nivel)
    &&!(f.id&&cargoNovo.id===DB.usuarios.find(x=>x.id===f.id)?.cargoId)){
    toast('Hierarquia: você só cria/edita usuários abaixo do seu cargo');return;}
  if(cargoNovo.id==='freelancer'&&!f.expiraEm){
    toast('Freelancer precisa de data de expiração do acesso');return;}
  if(f.id){
    const u=DB.usuarios.find(x=>x.id===f.id);
    if(ehSuperAdmin(cargoPorIdEm(DB.cargos,u.cargoId))&&!ehSuperAdmin(ator)){
      toast('Ninguém altera o Super Admin além dele mesmo');return;}
    Object.assign(u,{nome,login,cargoId:f.cargoId,telefone:f.telefone.trim(),
      admissao:f.admissao,expiraEm:f.expiraEm||'',ativo:!!f.ativo,
      garcomId:f.garcomId||null,motoboyId:f.motoboyId||null});
    if(f.pin)u.pin=String(f.pin);
    registrarAuditoria('Usuário editado',nome+' ('+login+') · cargo '+cargoNovo.nome);
    toast('Usuário atualizado: '+nome,'sucesso');
  }else{
    const planoEmp=planoPorId(empresaAtiva().plano);
    if(!dentroDoLimite(planoEmp,DB.usuarios.filter(x=>x.ativo).length,planoEmp.limiteUsuarios)){
      toast('Limite de usuários do plano '+planoEmp.nome+' atingido — faça upgrade em Assinatura / plano');return;}
    if(!f.pin||String(f.pin).length<4){toast('Defina um PIN de pelo menos 4 dígitos');return;}
    DB.usuarios.push({id:'user-'+(++seq),nome,login,pin:String(f.pin),cargoId:f.cargoId,
      telefone:f.telefone.trim(),admissao:f.admissao||hojeISO(),expiraEm:f.expiraEm||'',
      ativo:!!f.ativo,garcomId:f.garcomId||null,motoboyId:f.motoboyId||null});
    registrarAuditoria('Usuário criado',nome+' ('+login+') · cargo '+cargoNovo.nome
      +(f.expiraEm?' · acesso até '+dataBR(f.expiraEm):''));
    toast('Usuário criado: '+nome+' · login '+login,'sucesso');
  }
  usuarioForm=null;salvar();render();}
function alternarAtivoUsuario(id){
  const u=DB.usuarios.find(x=>x.id===id);if(!u)return;
  if(ehSuperAdmin(cargoPorIdEm(DB.cargos,u.cargoId))){
    toast('O Super Admin não pode ser desativado');return;}
  if(!podeGerenciarUsuario(cargoAtual(),cargoPorIdEm(DB.cargos,u.cargoId))){
    toast('Hierarquia: você não altera usuário de cargo igual ou acima do seu');return;}
  u.ativo=!u.ativo;salvar();
  registrarAuditoria(u.ativo?'Usuário ativado':'Usuário desativado',u.nome+' ('+u.login+')');
  toast(u.nome+(u.ativo?' ativado':' desativado'));render();}
function redefinirPinUsuario(id){
  const u=DB.usuarios.find(x=>x.id===id);if(!u)return;
  const ehEleMesmo=usuarioAtual().id===id;
  if(!ehEleMesmo&&!podeGerenciarUsuario(cargoAtual(),cargoPorIdEm(DB.cargos,u.cargoId))){
    toast('Hierarquia: você não redefine o PIN desse usuário');return;}
  const pin=prompt('Novo PIN para '+u.nome+' (mínimo 4 dígitos):');
  if(pin===null)return;
  if(String(pin).length<4){toast('PIN precisa de pelo menos 4 dígitos');return;}
  u.pin=String(pin);salvar();
  registrarAuditoria('PIN redefinido',u.nome+' ('+u.login+')');
  toast('PIN de '+u.nome+' redefinido');render();}
function excluirUsuario(id){
  const u=DB.usuarios.find(x=>x.id===id);if(!u)return;
  if(ehSuperAdmin(cargoPorIdEm(DB.cargos,u.cargoId))){
    toast('O Super Admin não pode ser excluído');return;}
  if(!podeGerenciarUsuario(cargoAtual(),cargoPorIdEm(DB.cargos,u.cargoId))){
    toast('Hierarquia: você não exclui usuário de cargo igual ou acima do seu');return;}
  if(!confirm('Excluir o usuário '+u.nome+' ('+u.login+')?\n'
    +'O histórico de auditoria dele continua registrado.'))return;
  DB.usuarios=DB.usuarios.filter(x=>x.id!==id);salvar();
  registrarAuditoria('Usuário excluído',u.nome+' ('+u.login+')');
  toast('Usuário excluído: '+u.nome);render();}
function formUsuarioHTML(){
  if(!usuarioForm)return '';
  const f=usuarioForm,ator=cargoAtual();
  const cargosDisp=cargosOrdenados().filter(c=>!ehSuperAdmin(c)
    &&(podeGerenciarNivel(ator,c.nivel)||c.id===f.cargoId));
  return `<div class="card" style="margin-bottom:16px;border-color:var(--gold)">
    <h3>${f.id?'Editar usuário':'Novo usuário'}</h3>
    <div class="form-grid">
      <label>Nome<input value="${esc(f.nome)}" onchange="usuarioFormSet('nome',this.value)" placeholder="Nome do funcionário"></label>
      <label>Login<input value="${esc(f.login)}" onchange="usuarioFormSet('login',this.value)" placeholder="ex.: caixa.maria"></label>
      <label>${f.id?'Novo PIN (vazio mantém)':'PIN (mín. 4 dígitos)'}<input value="${esc(f.pin)}"
        inputmode="numeric" onchange="usuarioFormSet('pin',this.value)" placeholder="••••" type="password"></label>
      <label>Cargo<select onchange="usuarioFormSet('cargoId',this.value)">
        ${cargosDisp.map(c=>`<option value="${c.id}" ${f.cargoId===c.id?'selected':''}>${esc(c.nome)} (nível ${c.nivel})</option>`).join('')}
      </select></label>
      <label>Telefone<input value="${esc(f.telefone||'')}" onchange="usuarioFormSet('telefone',this.value)" placeholder="(55) 99999-0000"></label>
      <label>Data de admissão<input type="date" value="${esc(f.admissao||'')}" onchange="usuarioFormSet('admissao',this.value)"></label>
      <label>Acesso expira em ${f.cargoId==='freelancer'?'(obrigatório p/ freelancer)':'(opcional)'}
        <input type="date" value="${esc(f.expiraEm||'')}" onchange="usuarioFormSet('expiraEm',this.value)"></label>
      <label>Vincular garçom (se cargo Garçom)<select onchange="usuarioFormSet('garcomId',this.value)">
        <option value="">— nenhum —</option>
        ${(DB.garcons||[]).map(g=>`<option value="${g.id}" ${f.garcomId===g.id?'selected':''}>${esc(g.nome)} (${esc(g.codigo)})</option>`).join('')}
      </select></label>
      <label>Vincular motoboy (se Entregador)<select onchange="usuarioFormSet('motoboyId',this.value)">
        <option value="">— nenhum —</option>
        ${(DB.motoboys||[]).map(m=>`<option value="${m.id}" ${f.motoboyId===m.id?'selected':''}>${esc(m.nome)}</option>`).join('')}
      </select></label>
      <label style="display:flex;align-items:center;gap:8px">Ativo
        <input type="checkbox" style="width:auto" ${f.ativo?'checked':''} onchange="usuarioFormSet('ativo',this.checked)"></label>
    </div>
    <p style="display:flex;gap:10px;margin-top:12px">
      <button class="btn btn-gold" onclick="salvarUsuario()">Salvar usuário</button>
      <button class="btn" onclick="usuarioForm=null;render()">Cancelar</button></p>
    <p class="small muted">PIN aqui é demonstração local. Login real (senha protegida, sessão no servidor) entra com o backend.</p>
  </div>`;}
function abaUsuariosHTML(){
  const ator=cargoAtual();
  return formUsuarioHTML()+`<div class="table-wrap"><table>
    <thead><tr><th>Usuário</th><th>Login</th><th>Cargo</th><th>Admissão</th><th>Acesso</th><th></th></tr></thead><tbody>
    ${[...DB.usuarios].sort((a,b)=>(cargoPorIdEm(DB.cargos,b.cargoId)?.nivel||0)
      -(cargoPorIdEm(DB.cargos,a.cargoId)?.nivel||0)).map(u=>{
      const c=cargoPorIdEm(DB.cargos,u.cargoId);
      const podeMexer=pode('usuarios.editar')&&podeGerenciarUsuario(ator,c);
      return `<tr><td><strong>${esc(u.nome)}</strong>${ehSuperAdmin(c)?' 👑':''}
        <div class="small muted">${esc(u.telefone||'')}</div></td>
        <td>${esc(u.login)}</td>
        <td>${esc(c?c.nome:'—')}<div class="small muted">nível ${c?c.nivel:'—'}</div></td>
        <td>${dataBR(u.admissao)}</td><td>${seloAcesso(u)}</td>
        <td style="white-space:nowrap">
          ${podeMexer||usuarioAtual().id===u.id?`<button class="btn btn-sm" onclick="abrirFormUsuario('${u.id}')">Editar</button>
          <button class="btn btn-sm" onclick="redefinirPinUsuario('${u.id}')">PIN</button>`:''}
          ${podeMexer&&!ehSuperAdmin(c)?`<button class="btn btn-sm" onclick="alternarAtivoUsuario('${u.id}')">${u.ativo?'Desativar':'Ativar'}</button>
          <button class="btn btn-sm" onclick="excluirUsuario('${u.id}')">Excluir</button>`:''}
        </td></tr>`;}).join('')}
    </tbody></table></div>
    <p class="small muted" style="margin-top:10px">Hierarquia: ninguém cria/edita usuário de cargo igual ou acima do seu — só o Renato (Super Admin) mexe em todos. Freelancer tem data de expiração e perde o acesso sozinho.</p>`;}
function alternarPermissaoCargo(cargoId,perm,valor){
  const cargo=cargoPorIdEm(DB.cargos,cargoId);if(!cargo)return;
  if(ehSuperAdmin(cargo)){toast('O Super Admin tem todas as permissões, sem exceção');render();return;}
  if(!pode('cargos.editar')||!podeGerenciarNivel(cargoAtual(),cargo.nivel)){
    toast('Hierarquia: você não edita permissões de cargo igual ou acima do seu');render();return;}
  cargo.perms[perm]=!!valor;salvar();
  registrarAuditoria('Permissão alterada',cargo.nome+' · '+perm+' → '+(valor?'permitido':'negado'));
  toast(cargo.nome+': permissão '+(valor?'liberada':'retirada'));render();}
function editarCargoCampo(cargoId,campo,valor){
  const cargo=cargoPorIdEm(DB.cargos,cargoId);if(!cargo||ehSuperAdmin(cargo))return;
  if(!pode('cargos.editar')||!podeGerenciarNivel(cargoAtual(),cargo.nivel)){
    toast('Hierarquia: você não edita cargo igual ou acima do seu');render();return;}
  if(campo==='limiteDescontoPct')cargo.limiteDescontoPct=Math.max(0,Math.min(100,+valor||0));
  if(campo==='nome'&&valor.trim())cargo.nome=valor.trim();
  if(campo==='descricao')cargo.descricao=valor;
  salvar();registrarAuditoria('Cargo editado',cargo.nome+' · '+campo);
  toast('Cargo atualizado: '+cargo.nome);render();}
function criarCargo(){
  const nome=(novoCargoForm?.nome||'').trim();
  const nivel=Math.max(1,Math.min(90,+novoCargoForm?.nivel||30));
  if(!nome){toast('Informe o nome do cargo');return;}
  if(!podeGerenciarNivel(cargoAtual(),nivel)){
    toast('Hierarquia: o novo cargo precisa ficar abaixo do seu nível');return;}
  const id='cargo-'+(++seq);
  DB.cargos.push({id,nome,nivel,sistema:false,limiteDescontoPct:0,
    descricao:(novoCargoForm.descricao||'').trim(),
    perms:permsDe(['ver.dashboard','ver.pedidos','ver.receituario'])});
  novoCargoForm=null;cargoSelPermissoes=id;salvar();
  registrarAuditoria('Cargo criado',nome+' · nível '+nivel);
  toast('Cargo criado: '+nome+' — ajuste as permissões na matriz','sucesso');render();}
function excluirCargo(id){
  const cargo=cargoPorIdEm(DB.cargos,id);if(!cargo)return;
  if(cargo.sistema){toast('Cargo padrão do sistema não é excluído — edite as permissões dele');return;}
  if(!podeGerenciarNivel(cargoAtual(),cargo.nivel)){
    toast('Hierarquia: você não exclui cargo igual ou acima do seu');return;}
  const usando=DB.usuarios.filter(u=>u.cargoId===id);
  if(usando.length){toast('Há '+usando.length+' usuário(s) nesse cargo — mude o cargo deles antes');return;}
  if(!confirm('Excluir o cargo '+cargo.nome+'?'))return;
  DB.cargos=DB.cargos.filter(c=>c.id!==id);cargoSelPermissoes='gerente';salvar();
  registrarAuditoria('Cargo excluído',cargo.nome);
  toast('Cargo excluído: '+cargo.nome);render();}
function abaCargosHTML(){
  const ator=cargoAtual();
  const cargo=cargoPorIdEm(DB.cargos,cargoSelPermissoes)||cargosOrdenados()[1];
  const podeEditarCargo=pode('cargos.editar')&&!ehSuperAdmin(cargo)
    &&podeGerenciarNivel(ator,cargo.nivel);
  return `<div class="two-col">
    <div class="card"><h3>Cargos (hierarquia)</h3>
      ${cargosOrdenados().map(c=>`<div class="linha" style="cursor:pointer" onclick="cargoSelPermissoes='${c.id}';render()">
        <span><strong>${esc(c.nome)}</strong>${ehSuperAdmin(c)?' 👑':''}
        <span class="small muted">· nível ${c.nivel} · desconto até ${c.limiteDescontoPct}%</span>
        <div class="small muted">${esc(c.descricao||'')}</div></span>
        <span class="small">${DB.usuarios.filter(u=>u.cargoId===c.id&&u.ativo).length} usuário(s)</span>
      </div>`).join('')}
      ${pode('cargos.editar')?`<h3 style="margin-top:16px">Novo cargo</h3>
      <div class="form-grid">
        <label>Nome<input value="${esc(novoCargoForm?.nome||'')}" placeholder="ex.: Estoquista"
          onchange="novoCargoForm={...(novoCargoForm||{}),nome:this.value}"></label>
        <label>Nível (abaixo do seu: ${ator.nivel})<input type="number" min="1" max="90"
          value="${novoCargoForm?.nivel||30}"
          onchange="novoCargoForm={...(novoCargoForm||{}),nivel:this.value}"></label>
        <label>Descrição<input value="${esc(novoCargoForm?.descricao||'')}"
          onchange="novoCargoForm={...(novoCargoForm||{}),descricao:this.value}"></label>
      </div>
      <button class="btn btn-gold" style="margin-top:10px" onclick="criarCargo()">Criar cargo</button>`:''}
    </div>
    <div class="card"><h3>Matriz de permissões — ${esc(cargo.nome)}</h3>
      ${ehSuperAdmin(cargo)?'<p class="small muted">👑 Super Admin (Renato) acessa tudo e não pode ser rebaixado, desativado ou excluído.</p>'
        :podeEditarCargo?`<div class="form-grid">
          <label>Nome do cargo<input value="${esc(cargo.nome)}" onchange="editarCargoCampo('${cargo.id}','nome',this.value)"></label>
          <label>Limite de desconto sem aprovação (%)<input type="number" min="0" max="100" value="${cargo.limiteDescontoPct}"
            onchange="editarCargoCampo('${cargo.id}','limiteDescontoPct',this.value)"></label>
        </div>
        ${cargo.sistema?'':'<button class="btn btn-sm" style="margin:8px 0" onclick="excluirCargo(\''+cargo.id+'\')">Excluir cargo</button>'}`
        :'<p class="small muted">Somente leitura: seu cargo não edita permissões deste cargo (hierarquia).</p>'}
      ${PERMISSOES.map(([grupo,itens])=>`<h4 style="margin:14px 0 6px">${grupo}</h4>`
        +itens.map(([id,label])=>`<label class="linha" style="cursor:pointer">
          <span>${label} <span class="small muted">${id}</span></span>
          <input type="checkbox" style="width:auto" ${podeCom(cargo,id)?'checked':''}
            ${podeEditarCargo?'':'disabled'}
            onchange="alternarPermissaoCargo('${cargo.id}','${id}',this.checked)">
        </label>`).join('')).join('')}
    </div></div>`;}
function exportarAuditoriaCSV(){
  baixarCSV('auditoria-seu-burguer.csv',[['Data/hora','Usuário','Login','Cargo','Ação','Detalhe','Autorizado por'],
    ...(DB.auditoria||[]).map(a=>[new Date(a.data).toLocaleString('pt-BR'),
      a.usuario,a.login,a.cargo,a.acao,a.detalhe,a.autorizadoPor])]);}
function abaAuditoriaHTML(){
  if(!pode('auditoria.ver'))return '<div class="card empty">Seu cargo não vê a auditoria.</div>';
  const q=filtroAuditoria.trim().toLowerCase();
  const lista=(DB.auditoria||[]).filter(a=>!q
    ||(a.usuario+' '+a.acao+' '+a.detalhe+' '+a.cargo).toLowerCase().includes(q));
  return `<div class="toolbar">
      <input placeholder="Buscar na auditoria (usuário, ação, detalhe)…" value="${esc(filtroAuditoria)}"
        oninput="filtroAuditoria=this.value;render()" style="max-width:420px">
      <button class="btn" onclick="exportarAuditoriaCSV()">Exportar CSV</button>
    </div>
    <div class="table-wrap"><table><thead><tr><th>Quando</th><th>Quem</th><th>Ação</th><th>Detalhe</th><th>Autorizado por</th></tr></thead><tbody>
    ${lista.slice(0,200).map(a=>`<tr>
      <td style="white-space:nowrap">${new Date(a.data).toLocaleString('pt-BR')}</td>
      <td><strong>${esc(a.usuario)}</strong><div class="small muted">${esc(a.cargo)} · ${esc(a.login)}</div></td>
      <td>${esc(a.acao)}</td><td>${esc(a.detalhe)}</td><td>${esc(a.autorizadoPor||'—')}</td></tr>`).join('')
      ||'<tr><td colspan="5">Nenhum registro ainda.</td></tr>'}
    </tbody></table></div>
    <p class="small muted" style="margin-top:10px">Registra login (e login recusado), cancelamento, desconto, sangria/suprimento, ajuste de estoque/inventário, baixa/perda, alteração de preço/ficha/receituário, usuários, cargos, permissões e autorizações por PIN. Guardamos os últimos 500 registros nesta demonstração.</p>`;}
function telaUsuarios(){
  const u=usuarioAtual();
  const abas=[['usuarios','Usuários'],['cargos','Cargos e permissões'],['auditoria','Auditoria']];
  app().innerHTML=head('Usuários e acessos',
    'Você é '+esc(u.nome)+' · '+esc(u.perfil)+' (nível '+(u.cargo?.nivel??'—')+') — cada funcionário entra com login e PIN e vê só o que o cargo permite',
    pode('usuarios.editar')?'<button class="btn btn-gold" onclick="abrirFormUsuario()">+ Novo usuário</button>':'')
  +`<div class="toolbar">${abas.map(([id,label])=>
      `<button class="btn ${abaUsuarios===id?'btn-gold':''}" onclick="abaUsuarios='${id}';render()">${label}</button>`).join('')}</div>`
  +(abaUsuarios==='cargos'?abaCargosHTML()
    :abaUsuarios==='auditoria'?abaAuditoriaHTML():abaUsuariosHTML())
  +`<div class="card" style="margin-top:16px"><h3>Como funciona</h3>
    <p class="small muted">👑 <strong>Renato é o Super Admin</strong>: acessa tudo e não pode ser rebaixado, desativado ou excluído.
    <strong>Gerente</strong> faz quase tudo e gerencia quem está abaixo dele. <strong>Caixa</strong> não vê DRE/financeiro completo.
    <strong>Montador</strong> fica na cozinha (KDS/receituário/baixas), <strong>Garçom</strong> só nas mesas dele,
    <strong>Entregador</strong> só nas rotas dele e <strong>Freelancer</strong> tem acesso limitado com data para expirar.
    Desconto acima do limite do cargo, cancelamento, sangria e ajuste de inventário pedem <strong>PIN de gerente ou do Renato</strong> —
    e tudo fica na <strong>auditoria</strong>. PIN é demonstração local; login real exige backend.</p></div>`;
}

// ---------- checklists operacionais ----------
let abaChecklists='hoje',execucaoAbertaId=null,modeloEditando=null;
let filtroHistCheck={data:'',responsavel:'',status:''},periodoRelCheck='30';
const hojeISOCheck=()=>new Date().toISOString().slice(0,10);
const nomeCargo=id=>(DB.cargos.find(c=>c.id===id)||{}).nome||id||'—';
const execucaoDoDia=(modeloId,data)=>DB.checklistExecucoes.find(e=>e.modeloId===modeloId&&e.data===data);
function avisoChecklistsDashboard(){
  if(!podeVerTela('checklists'))return '';
  const abertura=DB.checklistModelos.filter(m=>m.momento==='abertura'&&checklistDevidoEm(m,hojeISOCheck()))
    .filter(m=>{const e=execucaoDoDia(m.id,hojeISOCheck());return !e||e.status!=='concluido';});
  const pend=DB.checklistPendencias.filter(x=>x.status==='aberta').length;
  if(!abertura.length&&!pend)return '';
  return `<div class="card" style="border-color:#ead9a0;background:var(--gold-soft);margin-bottom:14px">
    <strong>📋 Checklists:</strong> ${abertura.length?`abertura de hoje ainda não concluída (${abertura.map(m=>esc(m.nome)).join(', ')})`:''}
    ${abertura.length&&pend?' · ':''}${pend?`${pend} pendência(s) de checklist aguardando o gerente`:''}
    <button class="btn btn-sm" style="margin-left:10px" onclick="ir('checklists')">Abrir checklists</button></div>`;}
function iniciarChecklist(modeloId){
  if(!assinaturaPermiteOperar('executar checklist'))return;
  if(!pode('checklists.executar')){toast('Seu cargo não executa checklists');return;}
  const m=DB.checklistModelos.find(x=>x.id===modeloId);if(!m)return;
  let e=execucaoDoDia(modeloId,hojeISOCheck());
  if(e&&e.status==='concluido'){execucaoAbertaId=e.id;render();return;}
  if(!e){const u=usuarioAtual();
    e={id:'chkex-'+(++seq),modeloId,nome:m.nome,momento:m.momento,data:hojeISOCheck(),
      status:'em-andamento',iniciadoEm:agora(),concluidoEm:null,
      executor:u.nome,executorLogin:u.login,cargo:u.perfil,assinadoPor:'',
      respostas:{},naoConformes:[],conformes:0,respondidos:0};
    DB.checklistExecucoes.unshift(e);
    registrarAuditoria('Checklist iniciado',m.nome+' · '+e.data);}
  execucaoAbertaId=e.id;salvar();render();}
function responderChecklist(execId,itemId,valor){
  const e=DB.checklistExecucoes.find(x=>x.id===execId);
  if(!e||e.status==='concluido')return;
  e.respostas[itemId]={...(e.respostas[itemId]||{}),valor,respondidoEm:agora()};
  salvar();render();}
function obsChecklist(execId,itemId,obs){
  const e=DB.checklistExecucoes.find(x=>x.id===execId);
  if(!e||e.status==='concluido')return;
  e.respostas[itemId]={...(e.respostas[itemId]||{}),obs};salvar();}
function fotoChecklist(execId,itemId,input){
  const nome=input.files&&input.files[0]?input.files[0].name:'';
  if(nome)responderChecklist(execId,itemId,'📷 '+nome);}
function concluirChecklist(execId){
  const e=DB.checklistExecucoes.find(x=>x.id===execId);if(!e)return;
  const m=DB.checklistModelos.find(x=>x.id===e.modeloId);if(!m)return;
  const prog=progressoChecklist(m,e.respostas);
  if(!prog.podeConcluir){toast('Faltam itens obrigatórios: '
    +(prog.obrigatorios-prog.obrigRespondidos)+' sem resposta');return;}
  const pin=prompt('Assinatura do responsável\nDigite seu PIN para concluir "'+m.nome+'":');
  if(pin===null)return;
  const u=usuarioAtual();
  const meu=(DB.usuarios||[]).find(x=>x.login===u.login);
  const autorizador=(meu&&String(meu.pin)===String(pin))?u
    :autorizadorPorPinEm(DB.usuarios,DB.cargos,pin,'checklists.executar',hojeISOCheck());
  if(!autorizador){toast('PIN não confere — checklist não concluído');return;}
  e.status='concluido';e.concluidoEm=agora();e.assinadoPor=autorizador.nome||u.nome;
  e.conformes=prog.conformes;e.respondidos=prog.respondidos;
  e.naoConformes=prog.naoConformes.map(i=>({itemId:i.id,texto:i.texto,
    obs:(e.respostas[i.id]||{}).obs||''}));
  e.naoConformes.forEach(nc=>DB.checklistPendencias.unshift({
    id:'chkpend-'+(++seq),execucaoId:e.id,checklist:m.nome,item:nc.texto,
    descricao:nc.obs||'Item não conforme no checklist',status:'aberta',
    criadoEm:agora(),resolvidoEm:null,resolvidoPor:''}));
  registrarAuditoria('Checklist concluído',m.nome+' · '+prog.conformes+'/'+prog.respondidos
    +' conformes'+(e.naoConformes.length?' · '+e.naoConformes.length+' não conforme(s) → pendência p/ gerente':''));
  salvar();toast('Checklist "'+m.nome+'" concluído e assinado','sucesso');render();}
function resolverPendenciaCheck(id){
  const x=DB.checklistPendencias.find(p=>p.id===id);if(!x)return;
  x.status='resolvida';x.resolvidoEm=agora();x.resolvidoPor=usuarioAtual().nome;
  registrarAuditoria('Pendência de checklist resolvida',x.checklist+' · '+x.item);
  salvar();toast('Pendência resolvida','sucesso');render();}
function especialChecklistHTML(item){
  if(item.especial==='insumos-minimo'){
    const abaixo=Object.values(DB.insumos).filter(i=>i.qtd<i.min);
    return abaixo.length?`<div class="small" style="color:var(--danger);margin-top:6px">⚠️ Abaixo do mínimo agora: ${abaixo.map(i=>esc(i.nome)+' ('+i.qtd+' '+esc(i.un)+' · mín. '+i.min+')').join(' · ')}</div>`
      :'<div class="small muted" style="margin-top:6px">✓ Nenhum insumo abaixo do mínimo agora.</div>';}
  if(item.especial==='caixa')return `<div class="small" style="margin-top:6px">${caixaAberto()
    ?'✓ Caixa aberto: '+esc(caixaAberto().nome)+' · fundo '+fmt(caixaAberto().fundo||0)
    :'<span style="color:var(--danger)">⚠️ Nenhum caixa aberto — abra no Caixa/PDV.</span>'}</div>`;
  if(item.especial==='caixa-fechamento')return `<div class="small" style="margin-top:6px">${caixaAberto()
    ?'<span style="color:var(--danger)">⚠️ Ainda há caixa aberto ('+esc(caixaAberto().nome)+') — feche e confira antes de concluir.</span>'
    :'✓ Nenhum caixa aberto.'}</div>`;
  return '';}
function controleItemChecklist(e,item){
  const r=e.respostas[item.id]||{};const travado=e.status==='concluido';
  const conf=respostaConforme(item,r);
  let controle='';
  if(item.tipo==='ok'||item.tipo==='simnao'){
    const opcoes=item.tipo==='ok'?[['ok','✓ OK'],['nao-ok','✗ Não OK']]:[['sim','Sim'],['nao','Não']];
    controle=`<div class="chips">${opcoes.map(([v,label])=>
      `<button class="chip ${r.valor===v?'ativo':''}" ${travado?'disabled':''}
        onclick="responderChecklist('${e.id}','${item.id}','${v}')">${label}</button>`).join('')}</div>`;}
  else if(item.tipo==='numero')
    controle=`<input type="number" step="any" class="input-mini" style="width:130px" placeholder="Quantidade"
      value="${esc(r.valor??'')}" ${travado?'disabled':''}
      onchange="responderChecklist('${e.id}','${item.id}',this.value)">`;
  else if(item.tipo==='foto')
    controle=`<label class="btn btn-sm" style="display:inline-block;margin:0">📷 ${r.valor?esc(r.valor):'Anexar foto'}
      <input type="file" accept="image/*" style="display:none" ${travado?'disabled':''}
        onchange="fotoChecklist('${e.id}','${item.id}',this)"></label>
      <span class="small muted">na demo guardamos só o nome do arquivo</span>`;
  else controle=`<input placeholder="Escreva a observação" value="${esc(r.valor??'')}" ${travado?'disabled':''}
      onchange="responderChecklist('${e.id}','${item.id}',this.value)">`;
  return `<div class="linha" style="align-items:flex-start;gap:12px;padding:12px 0">
    <div style="flex:1;min-width:220px">
      <div>${conf===true?'✅':conf===false?'❌':'⬜'} <strong>${esc(item.texto)}</strong>
        ${item.obrigatorio?'':'<span class="small muted">(opcional)</span>'}</div>
      ${especialChecklistHTML(item)}
      ${conf===false&&!travado?`<input placeholder="O que aconteceu? (vira pendência p/ o gerente)"
        value="${esc(r.obs||'')}" style="margin-top:8px"
        onchange="obsChecklist('${e.id}','${item.id}',this.value)">`:''}
      ${r.obs&&travado?`<div class="small muted">Obs.: ${esc(r.obs)}</div>`:''}
    </div><div>${controle}</div></div>`;}
function execucaoChecklistHTML(e){
  const m=DB.checklistModelos.find(x=>x.id===e.modeloId);
  if(!m)return '<div class="card empty">Modelo removido.</div>';
  const prog=progressoChecklist(m,e.respostas);
  const categorias=[...new Set(m.itens.map(i=>i.categoria||'Geral'))];
  return `<div class="card" style="margin-top:16px">
    <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap">
      <h3 style="margin:0">${esc(m.nome)} · ${e.data.split('-').reverse().join('/')}</h3>
      <button class="btn btn-sm" onclick="execucaoAbertaId=null;render()">Fechar</button></div>
    <p class="small muted">Responsável: ${esc(nomeCargo(m.cargoResponsavelId))} · executando: ${esc(e.executor)}
      (${esc(e.cargo)}) · início ${hora(e.iniciadoEm)}${e.concluidoEm?' · fim '+hora(e.concluidoEm)
      +' · assinado por '+esc(e.assinadoPor):''}</p>
    <div class="progress"><div style="width:${prog.pct}%" class="${prog.pct<100?'low':''}"></div></div>
    <p class="small">${prog.respondidos}/${prog.total} itens respondidos (${prog.pct}%)
      ${prog.naoConformes.length?'· <span style="color:var(--danger)">'+prog.naoConformes.length+' não conforme(s)</span>':''}</p>
    ${categorias.map(cat=>`<h4 style="margin:16px 0 4px">${esc(cat)}</h4>`
      +m.itens.filter(i=>(i.categoria||'Geral')===cat)
        .map(i=>controleItemChecklist(e,i)).join('')).join('')}
    ${e.status!=='concluido'?`<p style="margin-top:16px">
      <button class="btn btn-gold" onclick="concluirChecklist('${e.id}')">
      Concluir e assinar com PIN${prog.podeConcluir?'':' (faltam obrigatórios)'}</button></p>`
      :'<p style="margin-top:16px">✅ Concluído e assinado.</p>'}
  </div>`;}
const ROTULO_STATUS_CHECK={'pendente':'⏳ Pendente','atrasado':'🔴 Atrasado',
  'em-andamento':'🟡 Em andamento','em-andamento-atrasado':'🔴 Em andamento · atrasado',
  'concluido':'✅ Concluído'};
function abaChecklistsHojeHTML(){
  const devidos=DB.checklistModelos.filter(m=>checklistDevidoEm(m,hojeISOCheck()));
  const manuais=DB.checklistModelos.filter(m=>m.ativo!==false&&m.recorrencia==='manual');
  const card=m=>{const e=execucaoDoDia(m.id,hojeISOCheck());
    const st=statusChecklistDia(m,e,new Date());
    const prog=e?progressoChecklist(m,e.respostas):null;
    return `<div class="card">
      <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">
        <strong>${esc(m.nome)}</strong><span class="badge">${ROTULO_STATUS_CHECK[st]}</span></div>
      <p class="small muted">${rotuloMomento(m.momento)} · responsável: ${esc(nomeCargo(m.cargoResponsavelId))}
        ${m.horarioLimite?'· até '+esc(m.horarioLimite):''} · ${m.itens.length} itens
        ${e?'<br>Por '+esc(e.executor)+' · início '+hora(e.iniciadoEm)
          +(e.concluidoEm?' · fim '+hora(e.concluidoEm):''):''}</p>
      ${prog?`<div class="progress"><div style="width:${prog.pct}%"></div></div>
        <p class="small">${prog.pct}% respondido</p>`:''}
      <button class="btn ${st==='concluido'?'':'btn-gold'} btn-sm"
        onclick="iniciarChecklist('${m.id}')">${st==='concluido'?'Ver':e?'Continuar':'Iniciar'}</button>
    </div>`;};
  const aberta=DB.checklistExecucoes.find(e=>e.id===execucaoAbertaId);
  return `<h2>Checklists de hoje</h2>
    ${devidos.length?`<div class="grid">${devidos.map(card).join('')}</div>`
      :'<div class="card empty">Nenhum checklist programado para hoje.</div>'}
    ${manuais.length?`<h2>Quando precisar</h2><div class="grid">${manuais.map(card).join('')}</div>`:''}
    ${aberta?execucaoChecklistHTML(aberta):''}`;}
function novoModeloChecklist(){
  modeloEditando={id:'',nome:'',momento:'personalizado',recorrencia:'diario',diaSemana:1,
    horarioLimite:'',cargoResponsavelId:'gerente',ativo:true,
    itens:[{id:'item-1',texto:'',categoria:'Geral',obrigatorio:true,tipo:'ok',especial:''}]};
  render();}
function editarModeloChecklist(id){
  const m=DB.checklistModelos.find(x=>x.id===id);if(!m)return;
  modeloEditando=JSON.parse(JSON.stringify(m));render();}
function salvarModeloChecklist(){
  const f=modeloEditando;if(!f)return;
  f.nome=document.getElementById('chk-nome').value.trim();
  f.momento=document.getElementById('chk-momento').value;
  f.recorrencia=document.getElementById('chk-recorrencia').value;
  f.diaSemana=Number(document.getElementById('chk-dia').value);
  f.horarioLimite=document.getElementById('chk-horario').value;
  f.cargoResponsavelId=document.getElementById('chk-cargo').value;
  f.ativo=document.getElementById('chk-ativo').checked;
  f.itens=f.itens.map((i,idx)=>({id:i.id||('item-'+(++seq)),
    texto:document.getElementById('chk-item-'+idx).value.trim(),
    categoria:document.getElementById('chk-cat-'+idx).value.trim()||'Geral',
    obrigatorio:document.getElementById('chk-obr-'+idx).checked,
    tipo:document.getElementById('chk-tipo-'+idx).value,especial:i.especial||''}))
    .filter(i=>i.texto);
  if(!f.nome){toast('Dê um nome ao checklist');return;}
  if(!f.itens.length){toast('Adicione pelo menos um item');return;}
  if(f.id){const i=DB.checklistModelos.findIndex(x=>x.id===f.id);
    DB.checklistModelos[i]=f;registrarAuditoria('Modelo de checklist editado',f.nome);}
  else{f.id='chk-'+(++seq);DB.checklistModelos.push(f);
    registrarAuditoria('Modelo de checklist criado',f.nome);}
  modeloEditando=null;salvar();toast('Modelo salvo','sucesso');render();}
function excluirModeloChecklist(id){
  const m=DB.checklistModelos.find(x=>x.id===id);if(!m)return;
  if(!confirm('Excluir o modelo "'+m.nome+'"? O histórico já executado fica guardado.'))return;
  DB.checklistModelos=DB.checklistModelos.filter(x=>x.id!==id);
  registrarAuditoria('Modelo de checklist excluído',m.nome);
  salvar();render();}
function abaModelosChecklistHTML(){
  const podeEditar=pode('checklists.modelos');
  const form=modeloEditando?`<div class="card" style="margin-bottom:16px">
    <h3>${modeloEditando.id?'Editar modelo':'Novo modelo de checklist'}</h3>
    <div class="form-grid">
      <div><label>Nome</label><input id="chk-nome" value="${esc(modeloEditando.nome)}" placeholder="Ex.: Abertura da loja"></div>
      <div><label>Momento</label><select id="chk-momento">${MOMENTOS_CHECKLIST.map(([id,l])=>
        `<option value="${id}" ${modeloEditando.momento===id?'selected':''}>${l}</option>`).join('')}</select></div>
      <div><label>Recorrência</label><select id="chk-recorrencia">
        ${[['diario','Diário'],['semanal','Semanal'],['manual','Manual (quando precisar)']].map(([id,l])=>
        `<option value="${id}" ${modeloEditando.recorrencia===id?'selected':''}>${l}</option>`).join('')}</select></div>
      <div><label>Dia da semana (se semanal)</label><select id="chk-dia">
        ${['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'].map((l,i)=>
        `<option value="${i}" ${Number(modeloEditando.diaSemana)===i?'selected':''}>${l}</option>`).join('')}</select></div>
      <div><label>Horário limite</label><input id="chk-horario" type="time" value="${esc(modeloEditando.horarioLimite||'')}"></div>
      <div><label>Cargo responsável</label><select id="chk-cargo">${DB.cargos.map(c=>
        `<option value="${c.id}" ${modeloEditando.cargoResponsavelId===c.id?'selected':''}>${esc(c.nome)}</option>`).join('')}</select></div>
      <div><label class="check-inline"><input type="checkbox" id="chk-ativo" ${modeloEditando.ativo!==false?'checked':''}> Modelo ativo</label></div>
    </div>
    <h4 style="margin:16px 0 6px">Itens</h4>
    ${modeloEditando.itens.map((i,idx)=>`<div style="display:grid;grid-template-columns:2fr 1fr 1fr auto auto;gap:8px;margin-bottom:8px;align-items:end">
      <input id="chk-item-${idx}" value="${esc(i.texto)}" placeholder="Item (ex.: Tudo limpo?)">
      <input id="chk-cat-${idx}" value="${esc(i.categoria||'Geral')}" placeholder="Categoria">
      <select id="chk-tipo-${idx}">${TIPOS_RESPOSTA.map(([id,l])=>
        `<option value="${id}" ${i.tipo===id?'selected':''}>${l}</option>`).join('')}</select>
      <label class="check-inline" style="margin:0"><input type="checkbox" id="chk-obr-${idx}" ${i.obrigatorio?'checked':''}> Obrigatório</label>
      <button class="btn btn-sm" onclick="modeloEditando.itens.splice(${idx},1);render()">×</button></div>`).join('')}
    <p><button class="btn btn-sm" onclick="modeloEditando.itens.push({id:'item-'+Date.now(),texto:'',categoria:'Geral',obrigatorio:true,tipo:'ok',especial:''});render()">+ Item</button>
    <button class="btn btn-gold" onclick="salvarModeloChecklist()">Salvar modelo</button>
    <button class="btn" onclick="modeloEditando=null;render()">Cancelar</button></p></div>`:'';
  return form+`<div class="grid">${DB.checklistModelos.map(m=>`<div class="card">
    <strong>${esc(m.nome)}</strong> ${m.ativo===false?'<span class="badge">inativo</span>':''}
    <p class="small muted">${rotuloMomento(m.momento)} · ${m.recorrencia==='diario'?'diário'
      :m.recorrencia==='semanal'?'semanal':'manual'}${m.horarioLimite?' · até '+esc(m.horarioLimite):''}
      <br>Responsável: ${esc(nomeCargo(m.cargoResponsavelId))} · ${m.itens.length} itens</p>
    ${podeEditar?`<button class="btn btn-sm" onclick="editarModeloChecklist('${m.id}')">Editar</button>
      <button class="btn btn-sm" onclick="excluirModeloChecklist('${m.id}')">Excluir</button>`:''}
  </div>`).join('')}</div>
  ${podeEditar?'':'<p class="small muted">Criar/editar modelos é do gerente ou do Renato (permissão na matriz de cargos).</p>'}`;}
function abaHistoricoChecklistHTML(){
  const f=filtroHistCheck;
  const lista=DB.checklistExecucoes.filter(e=>
    (!f.data||e.data===f.data)&&(!f.status||e.status===f.status)
    &&(!f.responsavel||(e.executor||'').toLowerCase().includes(f.responsavel.toLowerCase())));
  return `<div class="toolbar">
      <input type="date" value="${esc(f.data)}" onchange="filtroHistCheck.data=this.value;render()">
      <input placeholder="Responsável" value="${esc(f.responsavel)}"
        oninput="filtroHistCheck.responsavel=this.value;render()">
      <select onchange="filtroHistCheck.status=this.value;render()">
        <option value="">Todos os status</option>
        <option value="concluido" ${f.status==='concluido'?'selected':''}>Concluídos</option>
        <option value="em-andamento" ${f.status==='em-andamento'?'selected':''}>Em andamento</option></select>
      <button class="btn" onclick="exportarHistoricoChecklistCSV()">Exportar CSV</button></div>
    <div class="table-wrap"><table><thead><tr><th>Data</th><th>Checklist</th><th>Quem executou</th>
      <th>Início → fim</th><th>Progresso</th><th>Não conformes</th><th>Status</th></tr></thead><tbody>
    ${lista.map(e=>{const m=DB.checklistModelos.find(x=>x.id===e.modeloId);
      const prog=m?progressoChecklist(m,e.respostas):{pct:100};
      return `<tr><td>${e.data.split('-').reverse().join('/')}</td><td><strong>${esc(e.nome)}</strong></td>
      <td>${esc(e.executor)}<div class="small muted">${esc(e.cargo)}</div></td>
      <td>${hora(e.iniciadoEm)}${e.concluidoEm?' → '+hora(e.concluidoEm):''}</td>
      <td>${prog.pct}%</td><td>${(e.naoConformes||[]).length||'—'}</td>
      <td>${e.status==='concluido'?'✅ Concluído':'🟡 Em andamento'}</td></tr>`;}).join('')
      ||'<tr><td colspan="7">Nenhuma execução com esses filtros.</td></tr>'}
    </tbody></table></div>`;}
function exportarHistoricoChecklistCSV(){
  baixarCSV('checklists-historico.csv',[['Data','Checklist','Momento','Executor','Cargo','Início','Fim','Assinado por','Respondidos','Conformes','Não conformes','Status'],
    ...DB.checklistExecucoes.map(e=>[e.data,e.nome,rotuloMomento(e.momento),e.executor,e.cargo,
      e.iniciadoEm,e.concluidoEm||'',e.assinadoPor||'',e.respondidos||0,e.conformes||0,
      (e.naoConformes||[]).map(n=>n.texto).join(' | '),e.status])]);}
function abaPendenciasChecklistHTML(){
  const abertas=DB.checklistPendencias.filter(x=>x.status==='aberta');
  const resolvidas=DB.checklistPendencias.filter(x=>x.status==='resolvida').slice(0,20);
  const linha=x=>`<div class="linha" style="align-items:flex-start;gap:10px;padding:10px 0">
    <div style="flex:1"><strong>${esc(x.item)}</strong>
      <div class="small muted">${esc(x.checklist)} · ${new Date(x.criadoEm).toLocaleString('pt-BR')}
      ${x.descricao?'· '+esc(x.descricao):''}
      ${x.status==='resolvida'?'<br>Resolvida por '+esc(x.resolvidoPor)+' em '
        +new Date(x.resolvidoEm).toLocaleString('pt-BR'):''}</div></div>
    ${x.status==='aberta'?`<button class="btn btn-sm btn-gold" onclick="resolverPendenciaCheck('${x.id}')">Resolver</button>`:'✅'}
  </div>`;
  return `<h2>Pendências para o gerente (${abertas.length} abertas)</h2>
    <div class="card">${abertas.map(linha).join('')||'<p class="muted">Nenhuma pendência aberta. 🎉</p>'}</div>
    ${resolvidas.length?`<h2>Resolvidas recentes</h2><div class="card">${resolvidas.map(linha).join('')}</div>`:''}`;}
function abaRelatorioChecklistHTML(){
  const dias=periodoRelCheck==='tudo'?null:Number(periodoRelCheck);
  const desde=dias?new Date(Date.now()-dias*86400000).toISOString().slice(0,10):'';
  const rel=conformidadeExecucoes(DB.checklistExecucoes.filter(e=>!desde||e.data>=desde));
  const tabela=(titulo,linhas)=>`<div class="card"><h3>${titulo}</h3>
    ${linhas.length?linhas.map(x=>`<div class="linha"><span>${esc(x.nome)}
      <span class="small muted">(${x.execucoes} execução(ões))</span></span>
      <span><strong style="color:${x.pct>=90?'var(--ok)':x.pct>=70?'#b07d00':'var(--danger)'}">${x.pct}%</strong>
      <span class="small muted"> · ${x.naoConformes} não conforme(s)</span></span></div>`).join('')
      :'<p class="muted">Sem execuções concluídas no período.</p>'}</div>`;
  return `<div class="toolbar">${[['7','7 dias'],['30','30 dias'],['tudo','Tudo']].map(([id,l])=>
      `<button class="chip ${periodoRelCheck===id?'ativo':''}" onclick="periodoRelCheck='${id}';render()">${l}</button>`).join('')}</div>
    <div class="grid">${kpiCard(rel.pct+'%','Conformidade geral')}
      ${kpiCard(rel.execucoes,'Checklists concluídos')}
      ${kpiCard(rel.conformes+'/'+rel.respondidos,'Itens conformes')}
      ${kpiCard(DB.checklistPendencias.filter(x=>x.status==='aberta').length,'Pendências abertas')}</div>
    <div class="two-col" style="margin-top:16px">
      ${tabela('Por checklist',rel.porChecklist)}${tabela('Por equipe (quem executou)',rel.porEquipe)}</div>`;}
function telaChecklists(){
  const abas=[['hoje','Hoje'],['modelos','Modelos'],['historico','Histórico'],
    ['pendencias','Pendências'+(DB.checklistPendencias.some(x=>x.status==='aberta')
      ?' ('+DB.checklistPendencias.filter(x=>x.status==='aberta').length+')':'')]];
  if(pode('checklists.relatorios'))abas.push(['relatorio','Relatório']);
  if(abaChecklists==='relatorio'&&!pode('checklists.relatorios'))abaChecklists='hoje';
  app().innerHTML=head('Checklists','Abertura, fechamento, cozinha e salão — tudo conferido e assinado, sem papel',
    pode('checklists.modelos')?'<button class="btn btn-gold" onclick="abaChecklists=\'modelos\';novoModeloChecklist()">+ Novo modelo</button>':'')
  +`<div class="toolbar">${abas.map(([id,label])=>
      `<button class="btn ${abaChecklists===id?'btn-gold':''}" onclick="abaChecklists='${id}';render()">${label}</button>`).join('')}</div>`
  +(abaChecklists==='modelos'?abaModelosChecklistHTML()
    :abaChecklists==='historico'?abaHistoricoChecklistHTML()
    :abaChecklists==='pendencias'?abaPendenciasChecklistHTML()
    :abaChecklists==='relatorio'?abaRelatorioChecklistHTML()
    :abaChecklistsHojeHTML());}

// ---------- SaaS: assinatura da empresa + painel do dono da plataforma ----------
const ROTULO_ASSINATURA={ativa:'✅ Ativa',teste:'🧪 Em teste',
  inadimplente:'🔴 Inadimplente (vencida)',bloqueada:'⛔ Bloqueada'};
function avisoAssinaturaDashboard(){
  const e=empresaAtiva();const st=statusAssinatura(e,hojeISOCheck());
  const suporte=sessionStorage.getItem('sb-suporte');
  let html='';
  if(suporte)html+=`<div class="card" style="border-color:#bcd3f2;background:#eef4fd;margin-bottom:14px">
    🛟 <strong>Modo suporte:</strong> você está dentro da empresa <strong>${esc(suporte)}</strong> como dono da plataforma.
    <button class="btn btn-sm" style="margin-left:8px" onclick="trocarEmpresa('seu-burguer')">Voltar ao Seu Burguer</button></div>`;
  if(assinaturaBloqueia(e,hojeISOCheck()))
    html+=`<div class="card" style="border-color:#f0c4c0;background:#fdf0ef;margin-bottom:14px">
      <strong>Assinatura ${st==='bloqueada'?'bloqueada':'vencida'}.</strong>
      Modo somente leitura/aviso nesta demonstração — regularize em
      <button class="btn btn-sm" onclick="ir('assinatura')">Assinatura / plano</button></div>`;
  else if(st==='teste')
    html+=`<div class="card" style="border-color:#ead9a0;background:var(--gold-soft);margin-bottom:14px">
      🧪 Período de teste até <strong>${(e.testeAte||'').split('-').reverse().join('/')}</strong>
      no plano ${planoPorId(e.plano).nome}.</div>`;
  return html;}
function cartoesPlanosHTML(empresa,acao){
  return `<div class="grid">${PLANOS_SAAS.map(p=>`<div class="card"
    style="${empresa.plano===p.id?'outline:2px solid var(--gold)':''}">
    <h3>${p.nome} ${empresa.plano===p.id?'· plano atual':''}</h3>
    <div class="kpi">${fmt(p.preco)}<span class="small muted">/mês</span></div>
    <p class="small muted">${p.descricao}</p>
    <p class="small">Usuários: <strong>${p.limiteUsuarios||'ilimitados'}</strong> ·
      Mesas: <strong>${p.limiteMesas||'ilimitadas'}</strong><br>
      Canais: ${p.canais.join(', ')}</p>
    ${acao&&empresa.plano!==p.id?`<button class="btn btn-gold btn-sm"
      onclick="${acao}('${empresa.id}','${p.id}')">Mudar para ${p.nome}</button>`:''}
  </div>`).join('')}</div>`;}
function trocarPlanoEmpresa(empresaId,planoId){
  const e=SAAS.empresas.find(x=>x.id===empresaId);if(!e)return;
  const de=planoPorId(e.plano).nome;e.plano=planoId;
  if(e.testeAte&&e.testeAte<hojeISOCheck())e.testeAte='';
  e.vencimento=new Date(Date.now()+30*86400000).toISOString().slice(0,10);
  e.bloqueada=false;salvarSaas();
  registrarAuditoriaPlataforma('Plano alterado',e.nome+': '+de+' → '+planoPorId(planoId).nome);
  registrarAuditoria('Assinatura: plano alterado',de+' → '+planoPorId(planoId).nome);
  toast(e.nome+' agora está no plano '+planoPorId(planoId).nome,'sucesso');render();}
function telaAssinatura(){
  const e=empresaAtiva();const plano=planoPorId(e.plano);
  const st=statusAssinatura(e,hojeISOCheck());
  const usuariosAtivos=DB.usuarios.filter(u=>u.ativo).length;
  app().innerHTML=head('Assinatura / plano',
    esc(e.nome)+' · '+(e.cidade||'')+(e.cnpj?' · CNPJ '+esc(e.cnpj):''))
  +`<div class="grid">
    ${kpiCard(plano.nome,'Plano atual · '+fmt(plano.preco)+'/mês')}
    ${kpiCard(ROTULO_ASSINATURA[st],'Status da assinatura')}
    ${kpiCard(st==='teste'?(e.testeAte||'').split('-').reverse().join('/')
      :(e.vencimento||'—').split('-').reverse().join('/'),
      st==='teste'?'Teste termina em':'Próximo vencimento')}
    ${kpiCard(usuariosAtivos+' / '+(plano.limiteUsuarios||'∞'),'Usuários ativos')}
    ${kpiCard((DB.mesas.total||12)+' / '+(plano.limiteMesas||'∞'),'Mesas')}
  </div>
  <h2>Planos</h2>${cartoesPlanosHTML(e,'trocarPlanoEmpresa')}
  <div class="card" style="margin-top:16px"><h3>Marca da empresa (white-label)</h3>
    <div class="form-grid">
      <div><label>Nome</label><input id="emp-nome" value="${esc(e.nome)}"></div>
      <div><label>Cidade</label><input id="emp-cidade" value="${esc(e.cidade||'')}"></div>
      <div><label>CNPJ</label><input id="emp-cnpj" value="${esc(e.cnpj||'')}" placeholder="00.000.000/0001-00"></div>
      <div><label>Slogan</label><input id="emp-slogan" value="${esc(e.slogan||'')}"></div>
      <div><label>Cor primária</label><input id="emp-cor1" type="color" value="${esc(e.corPrimaria||'#0b3d2e')}"></div>
      <div><label>Cor de destaque</label><input id="emp-cor2" type="color" value="${esc(e.corDestaque||'#c9a227')}"></div>
    </div>
    <p style="margin-top:12px"><button class="btn btn-gold" onclick="salvarMarcaEmpresa()">Salvar marca</button>
    <span class="small muted">Reflete no login, menu, totem, QR da mesa, cardápio digital e monitor TV.</span></p></div>
  <p class="small muted" style="margin-top:12px">Demonstração: troca de plano e cobrança aqui são simuladas.
    Cobrança recorrente de verdade (Pix/cartão/boleto com gateway), bloqueio automático e
    isolamento no servidor exigem backend — ver PLANO-SAAS.md.</p>`;}
function salvarMarcaEmpresa(){
  const e=empresaAtiva();
  e.nome=document.getElementById('emp-nome').value.trim()||e.nome;
  e.cidade=document.getElementById('emp-cidade').value.trim();
  e.cnpj=document.getElementById('emp-cnpj').value.trim();
  e.slogan=document.getElementById('emp-slogan').value.trim();
  e.corPrimaria=document.getElementById('emp-cor1').value;
  e.corDestaque=document.getElementById('emp-cor2').value;
  salvarSaas();aplicarMarcaEmpresa();
  registrarAuditoria('Marca da empresa atualizada',e.nome);
  toast('Marca atualizada','sucesso');render();}
let formEmpresaNova=null;
function abrirFormEmpresaNova(){
  formEmpresaNova={nome:'',cnpj:'',cidade:'',plano:'profissional',
    donoNome:'',donoLogin:'',donoPin:'1234',corPrimaria:'#0b3d2e',
    corDestaque:'#c9a227',slogan:''};render();}
function criarEmpresaSaas(){
  const v=id=>document.getElementById(id).value.trim();
  const nome=v('ne-nome'),donoNome=v('ne-dono'),donoLogin=v('ne-login').toLowerCase(),
    donoPin=v('ne-pin');
  if(!nome||!donoNome||!donoLogin){toast('Informe empresa, dono e login do dono');return;}
  if(!/^[a-z0-9._-]+$/.test(donoLogin)){toast('Login só com letras, números, ponto, hífen ou _');return;}
  if(donoPin.length<4){toast('PIN do dono com pelo menos 4 dígitos');return;}
  const id='emp-'+(++seq);
  const empresa={id,nome,cnpj:v('ne-cnpj'),cidade:v('ne-cidade'),
    plano:document.getElementById('ne-plano').value,vencimento:'',
    testeAte:new Date(Date.now()+14*86400000).toISOString().slice(0,10),
    bloqueada:false,corPrimaria:document.getElementById('ne-cor1').value,
    corDestaque:document.getElementById('ne-cor2').value,
    slogan:v('ne-slogan'),criadoEm:hojeISOCheck()};
  SAAS.empresas.push(empresa);salvarSaas();
  const dados=seedEmpresaNova(empresa,donoNome,donoLogin,donoPin);
  localStorage.setItem(chaveDadosEmpresa(id),JSON.stringify(dados));
  registrarAuditoriaPlataforma('Empresa criada',nome+' · plano '
    +planoPorId(empresa.plano).nome+' · teste de 14 dias · dono '+donoLogin);
  formEmpresaNova=null;toast('Empresa "'+nome+'" criada em teste de 14 dias','sucesso');
  render();}
function alternarBloqueioEmpresa(id){
  const e=SAAS.empresas.find(x=>x.id===id);if(!e)return;
  if(id==='seu-burguer'){toast('O Seu Burguer é a sua empresa — não bloqueia');return;}
  e.bloqueada=!e.bloqueada;salvarSaas();
  registrarAuditoriaPlataforma(e.bloqueada?'Empresa bloqueada':'Empresa desbloqueada',e.nome);
  toast(e.nome+(e.bloqueada?' bloqueada':' desbloqueada'));render();}
function telaPlataforma(){
  const hoje=hojeISOCheck();
  const ativas=SAAS.empresas.filter(e=>statusAssinatura(e,hoje)==='ativa').length;
  const teste=SAAS.empresas.filter(e=>statusAssinatura(e,hoje)==='teste').length;
  const vencendo=SAAS.empresas.filter(e=>statusAssinatura(e,hoje)==='ativa'
    &&e.vencimento&&e.vencimento<=new Date(Date.now()+7*86400000).toISOString().slice(0,10)).length;
  const form=formEmpresaNova?`<div class="card" style="margin-bottom:16px">
    <h3>Nova empresa cliente (teste de 14 dias)</h3>
    <div class="form-grid">
      <div><label>Nome do restaurante</label><input id="ne-nome" placeholder="Ex.: Pizzaria do Zé"></div>
      <div><label>CNPJ</label><input id="ne-cnpj" placeholder="00.000.000/0001-00"></div>
      <div><label>Cidade</label><input id="ne-cidade" placeholder="Santa Maria - RS"></div>
      <div><label>Plano</label><select id="ne-plano">${PLANOS_SAAS.map(p=>
        `<option value="${p.id}" ${p.id==='profissional'?'selected':''}>${p.nome} · ${fmt(p.preco)}/mês</option>`).join('')}</select></div>
      <div><label>Nome do dono</label><input id="ne-dono"></div>
      <div><label>Login do dono</label><input id="ne-login" placeholder="ex.: ze.pizzaria"></div>
      <div><label>PIN do dono</label><input id="ne-pin" value="1234"></div>
      <div><label>Slogan</label><input id="ne-slogan"></div>
      <div><label>Cor primária</label><input id="ne-cor1" type="color" value="#0b3d2e"></div>
      <div><label>Cor de destaque</label><input id="ne-cor2" type="color" value="#c9a227"></div>
    </div>
    <p style="margin-top:12px"><button class="btn btn-gold" onclick="criarEmpresaSaas()">Criar empresa</button>
    <button class="btn" onclick="formEmpresaNova=null;render()">Cancelar</button></p></div>`:'';
  app().innerHTML=head('Painel SaaS — dono da plataforma',
    'Você, Renato, acima de todas as empresas clientes · demonstração sem backend',
    '<button class="btn btn-gold" onclick="abrirFormEmpresaNova()">+ Nova empresa</button>')
  +`<div class="grid">
    ${kpiCard(fmt(mrrPlataforma(SAAS.empresas,hoje)),'MRR (assinaturas ativas)')}
    ${kpiCard(SAAS.empresas.length,'Empresas clientes')}
    ${kpiCard(ativas,'Assinaturas ativas')}
    ${kpiCard(teste,'Em teste')}
    ${kpiCard(vencendo,'Vencendo em até 7 dias')}
  </div>`+form
  +`<h2>Restaurantes clientes</h2>
  <div class="table-wrap"><table><thead><tr><th>Empresa</th><th>Plano</th><th>Status</th>
    <th>Vencimento/teste</th><th>Ações</th></tr></thead><tbody>
  ${SAAS.empresas.map(e=>{const st=statusAssinatura(e,hoje);return `<tr>
    <td><strong>${esc(e.nome)}</strong>${e.id===SAAS.empresaAtivaId?' <span class="badge">você está aqui</span>':''}
      <div class="small muted">${esc(e.cidade||'')}${e.cnpj?' · '+esc(e.cnpj):''}</div></td>
    <td>${planoPorId(e.plano).nome}<div class="small muted">${fmt(planoPorId(e.plano).preco)}/mês</div></td>
    <td>${ROTULO_ASSINATURA[st]}</td>
    <td>${(st==='teste'?e.testeAte:e.vencimento||'—').split('-').reverse().join('/')}</td>
    <td style="white-space:nowrap">
      <select onchange="trocarPlanoEmpresa('${e.id}',this.value)" aria-label="Trocar plano">
        ${PLANOS_SAAS.map(p=>`<option value="${p.id}" ${e.plano===p.id?'selected':''}>${p.nome}</option>`).join('')}</select>
      ${e.id!==SAAS.empresaAtivaId?`<button class="btn btn-sm" onclick="trocarEmpresa('${e.id}',true)">Entrar (suporte)</button>`:''}
      ${e.id!=='seu-burguer'?`<button class="btn btn-sm" onclick="alternarBloqueioEmpresa('${e.id}')">${e.bloqueada?'Desbloquear':'Bloquear'}</button>`:''}
    </td></tr>`;}).join('')}
  </tbody></table></div>
  <h2>Auditoria da plataforma</h2>
  <div class="card">${(SAAS.auditoriaPlataforma||[]).slice(0,30).map(a=>
    `<div class="linha"><span><strong>${esc(a.acao)}</strong> · ${esc(a.detalhe)}</span>
     <span class="small muted">${new Date(a.data).toLocaleString('pt-BR')}</span></div>`).join('')
    ||'<p class="muted">Nenhum registro ainda.</p>'}</div>
  <p class="small muted" style="margin-top:12px">Nesta demonstração cada empresa guarda os dados numa chave
    separada deste navegador e a troca recarrega o app. Para vender de verdade: backend multi-tenant
    com <strong>empresa_id</strong> em tudo, login real, cobrança recorrente e LGPD — plano completo em PLANO-SAAS.md.</p>`;}

// ---------- início ----------
(function(){
  if(abrirMesaPorHash())return;
  try{const u=JSON.parse(sessionStorage.getItem('sb-user'));
    if(u&&(u.id||u.perfil)&&!sessaoExpirada(u,Date.now())){entrar();return;}
    if(u)sessionStorage.removeItem('sb-user');}catch(e){}
  aplicarMarcaEmpresa();
  document.getElementById('login').hidden=false;
})();
