# Seu Burguer — App de Gestão (demonstração refinada)

Sistema navegável completo: login da equipe (simulado), dashboard com gráficos,
pedidos unificados (Balcão, Cardápio Digital, WhatsApp, iFood, 99Food, Keeta)
com comanda 80mm, **cozinha/KDS**, caixa/PDV, cardápio digital com cupom
VOLTEI10, estoque, insumos com baixa automática pela ficha técnica,
financeiro com gráficos e exportação CSV, configurações da loja, simulador
do bot de WhatsApp e **importação em massa** de estoque/insumos por XML de
NF-e, planilha CSV/XLSX ou cadastro rápido (custo de compra, preço de
venda e margem).

**É uma demonstração**: dados de exemplo no navegador (localStorage),
pedidos dos apps simulados. Integrações reais exigem backend, credenciais e
homologações — ver `PLANO-INTEGRACOES.md`.

## O que mudou no refinamento (v2)
- Visual profissional: sidebar por seções, topbar com busca global, tipografia
  Inter + Playfair Display, ícones SVG (sem emojis na interface), badges de
  canal/status, cards, tabelas e toasts de confirmação.
- Tela de login da equipe (simulada, com perfil) e configurações da loja
  (aberta/fechada, delivery/retirada/balcão, canais ativos, tempo de preparo).
- Modo cozinha/KDS: fila de produção com cronômetro e alerta de atraso.
- Gráficos no dashboard e no financeiro (Chart.js), busca/filtros,
  exportação CSV de vendas e insumos, impressão de relatório.
- Responsivo: menu lateral recolhível no celular.

## Referências open source e licenças
Usadas como **referência de padrões de UX/funcionalidades** (nenhum código
copiado):
- **TastyIgniter** (github.com/tastyigniter/TastyIgniter) — MIT. Pedido online
  e gestão de restaurante: fluxo do cardápio digital e status de pedidos.
- **Odoo POS** (github.com/odoo/odoo) — LGPL-3.0 (Community). PDV de
  restaurante, fluxo de cozinha/KDS e impressão de comandas.
- **Open Source POS / OSPOS** (github.com/opensourcepos/opensourcepos) —
  licença própria com exigência de rodapé (não reutilizado). Estoque e
  relatórios de vendas como referência conceitual.

Bibliotecas utilizadas via CDN:
- **Chart.js 4.4.1** — MIT License (gráficos).
- **Inter** e **Playfair Display** — SIL Open Font License 1.1 (Google Fonts).

## Insumos, estoque e CMV (v3)
- **Insumos**: cadastro completo (nome, unidade, custo unitário editável,
  estoque atual, estoque mínimo, fornecedor), entradas/saídas/ajustes de
  inventário com **histórico de movimentações**, alertas de reposição e
  **valor total em estoque**. Exportação CSV e impressão.
- **Custos & CMV** (tela dedicada): ficha técnica de todos os itens do
  cardápio (hambúrgueres, combos, tortilhas, porções e bebidas, nos padrões
  do receituário), **custo de cada prato** calculado dos insumos (+ embalagem),
  preço de venda editável, margem bruta em R$ e %, **CMV % do prato** com
  semáforo (saudável ≤40%, atenção 40–50%, crítico >50%), tabela ordenável
  com filtro por categoria e **cálculo aberto por prato**
  (ingrediente × quantidade × custo), com edição da ficha
  (quantidades, adicionar/remover ingrediente, restaurar padrão).
- **Simulação**: alterar custo de insumo, preço ou quantidade da ficha
  recalcula custo/margem/CMV de tudo na hora.
- **CMV geral e por canal**: CMV % = custo dos itens vendidos ÷ faturamento.
  Cada venda baixa os insumos, registra a movimentação e grava o custo do
  pedido; cancelar um pedido estorna os insumos. Gráfico de CMV por canal,
  exportação CSV de custos/CMV e impressão do relatório.
- Custos de insumo da demonstração são **estimativas** — substituir pelos
  valores reais das notas de compra para o CMV refletir a operação.

## Importação do cardápio do iFood (v4)
- Botão **Importar do iFood** nas telas **Cardápio Digital** e
  **Configurações**: aplica com um clique o cardápio capturado da página
  pública da loja no iFood em 29/12/2026 (41 itens: 10 hambúrgueres,
  2 tortilhas, 20 adicionais, 9 bebidas; pedido mínimo R$ 20).
- Itens que já existiam têm o **preço atualizado** para o do iFood e ganham
  **selo iFood**; itens novos (adicionais e bebidas) entram no cardápio com
  ficha simples. Itens locais sem correspondente no iFood (Seu Vegano,
  Seu Apimentado, combos, Seu Balde, porções, chopp) são **mantidos**, assim
  como fichas técnicas e CMV existentes.
- **Voltar aos preços locais** (Configurações) desfaz os preços importados.
- Diferenças principais (local → iFood): Clássico R$ 20 → R$ 25, Leve
  R$ 25 → R$ 30, Sonho R$ 55 → R$ 65, Gourmet R$ 45 → R$ 49, Monstro
  R$ 45 → R$ 47, tortilhas +R$ 5; Brabo, Pesadelo e Veg iguais. Comparação
  completa em `cardapio-ifood-2026-12-29.md` (workspace do Seu Burguer).
  Fotos dos itens permanecem no iFood (não incorporadas ao repositório).
- Decisão pendente do Renato: quais preços valem no cardápio digital próprio.

## Como abrir/testar
1. Abra `index.html` no navegador (ou sirva a pasta: `python3 -m http.server`).
   Para os gráficos/fonte carregarem, é preciso internet (CDN).
2. Entre com qualquer usuário/senha (login simulado).
3. Em **Pedidos**, simule um pedido chegando, avance status, imprima a comanda.
4. Em **Cozinha · KDS**, acompanhe a fila de produção.
5. No **Caixa/PDV**, feche uma venda; no **Cardápio Digital**, peça como
   cliente (teste o cupom VOLTEI10).
6. Em **Financeiro**, exporte o CSV; em **Configurações**, feche a loja e veja
   o aviso no cardápio digital.
7. Em **Insumos**, cadastre um insumo, registre entrada/saída/ajuste e edite
   um custo; em **Custos & CMV**, abra o cálculo de um prato, simule um preço
   novo e exporte o CSV de custos.
7. "Resetar demonstração" (menu lateral) volta aos dados de exemplo.

## Arquivos
- `index.html`, `style.css`, `app.js` — o app.
- `PLANO-INTEGRACOES.md` — o que cada integração exige de verdade e as fases.

## Preço por canal (v5)
Decisão do Renato (29/12/2026): **devido à porcentagem dos apps de delivery,
o preço no balcão é diferente do preço nos apps.**

- Cada item tem **preço base** (balcão / cardápio digital próprio / WhatsApp)
  e **preço por canal** (iFood, 99Food, Keeta). Nova tela **Preços por canal**
  (Gestão): tabela item × canal editável célula a célula, com CSV.
- Por canal: **acréscimo %** sobre a base (fórmula automática) com botão
  **"Aplicar acréscimo a todos os itens"** (grava item a item) e **"Limpar
  preços manuais"** (volta à fórmula). Preço manual/importado (●) vale sobre
  a fórmula. Acréscimo padrão de 25% nos três apps (Renato, 29/12/2026), editável.
- **Comissão % do app** editável por canal, **25% por padrão** nos apps
  (informado pelo Renato; ajustar se o contrato de cada app diferir).
- Uso: **PDV** cobra preço balcão; **cardápio digital** cobra preço próprio;
  pedidos simulados de iFood/99Food/Keeta usam o preço do canal; o preço
  unitário fica gravado no pedido. **Comanda** e detalhe mostram canal,
  preço aplicado e, se houver comissão, comissão e receita líquida.
- **Custos & CMV por canal**: no cálculo aberto de cada prato, tabela com
  preço, comissão, líquido, margem, CMV e **CMV líquido**
  (custo ÷ (preço − comissão)) por canal; no detalhe por canal do período,
  vendas, comissão, líquido, custo, CMV, CMV líquido e margem. Financeiro
  mostra comissões e margem após comissões; CSVs de custos, preços e vendas
  incluem os canais.
- **Importação do iFood** agora alimenta **só a coluna iFood**, sem
  sobrescrever o preço balcão. Exemplo: **Seu Clássico R$ 20 no balcão ·
  R$ 25 no iFood** (Monstro R$ 45 · R$ 47).
- **Atualização do Renato (29/12/2026): considerar 25% nos apps.**
  Acréscimo e comissão padrão de **25%** em iFood, 99Food e Keeta (campos
  editáveis por canal). No CMV por canal, os 25% de comissão são descontados
  da venda do app: **CMV líquido = custo ÷ (preço do canal × 0,75)** e margem
  líquida = preço × 0,75 − custo. Exemplo Seu Clássico no iFood: preço
  R$ 25,00 · comissão R$ 6,25 · líquido R$ 18,75 · custo R$ 7,11 · margem
  líquida R$ 11,64 · CMV líquido 37,9% (no balcão: R$ 20,00, margem
  R$ 12,89, CMV 35,5%).

## Desconto, pagamento dividido e novos módulos (v6)
Pedido do Renato (30/12/2026): desconto no caixa, várias formas de pagamento
(inclusive mais de uma ao mesmo tempo) e os módulos de crescimento.

- **Desconto no caixa/PDV**: em **% ou R$**, com **motivo opcional**, aplicado
  sobre o subtotal (trava no valor da venda). Aparece no pedido, na comanda
  80mm, no financeiro (KPI "Descontos concedidos") e no CSV de vendas.
  Convive com o cupom do cardápio digital.
- **Pagamento dividido**: dinheiro, Pix, cartão crédito, cartão débito,
  vale-refeição/alimentação e fiado/a receber. No PDV, adicione pagamentos
  parciais até fechar o total (mostra **pago / falta receber / troco**);
  dinheiro acima do restante vira troco; formas sem dinheiro não passam do
  total. Atalhos "Tudo no dinheiro/Pix/cartão". No **detalhe do pedido**
  também dá para registrar pagamento parcial até fechar. O pedido grava a
  **lista de pagamentos**; financeiro soma por forma considerando os parciais;
  a comanda lista cada forma (com recebido/troco).
- **Fiado** gera automaticamente uma **conta a receber** (vencimento em 7 dias).
- **Entregas · Motoboys**: cadastro (telefone, veículo, taxa padrão),
  atribuição de motoboy ao pedido de delivery (grava a taxa), fila de
  entregas com "saiu/entregue", entregas e taxas acumuladas por motoboy.
- **Contas a pagar/receber**: lançamentos com categoria, vencimento, baixa
  (paguei/recebi), reabrir, excluir, alerta de vencidas e de vencendo em
  até 3 dias, CSV. Dashboard mostra contas vencendo e entregas em andamento.
- **Promoções e cupons**: cupons configuráveis (% ou R$, validade, ativar/
  desativar) além do **VOLTEI10**; o cardápio digital valida qualquer cupom
  ativo e lista os disponíveis. Contagem de usos por cupom.
- **Fidelidade**: pontos por cliente (regra editável: pontos por R$ 1,
  pontos para resgate e valor do resgate; padrão 1 ponto/R$ 1, 100 pontos =
  R$ 10). Ganha pontos no caixa e no cardápio digital (pelo telefone),
  resgata como desconto no PDV, histórico de pontos e ajuste manual.
- Lógica de desconto/pagamento dividido testada em Node (16 casos: %/R$,
  trava no subtotal, dividido Pix+dinheiro com troco, parcial, três formas,
  fiado, excesso sem dinheiro).

## Clientes e contador de compras (v7)
Pedido do Renato (30/12/2026): aviso e controle de primeira/segunda/terceira
compra — quantas compras o cliente já fez.

- **Cadastro de clientes** (nome, telefone, endereço) ligado aos pedidos de
  **todos os canais**. Identificação automática: **telefone** (balcão,
  cardápio digital, WhatsApp) ou **identificador do cliente no app**
  (iFood/99Food/Keeta, campo `canalIds`, pronto para a API). Pedido de
  mesa/balcão sem identificação não cria cliente.
- **Contador por cliente**: total de compras, primeira compra, última
  compra, ticket médio e total gasto (inclui histórico anterior ao sistema,
  quando lançado). Pedido cancelado não conta como compra.
- **Selo/aviso visual** no pedido (lista e detalhe), no **KDS** e na
  **comanda**: "1ª compra · cliente novo" (destaque dourado, com aviso para
  caprichar e oferecer cupom de 2ª compra), "2ª compra", "3ª compra",
  "4ª compra" e **"Cliente fiel · X compras"** a partir de 5. Dashboard
  mostra as primeiras compras do dia; PDV e cardápio digital mostram qual
  compra será a próxima / acabaram de fazer.
- **Tela Clientes** (Vendas): busca por nome/telefone/endereço, ranking por
  compras ou gasto (ou compra mais recente), cadastro, detalhe com
  estatísticas, histórico completo de pedidos, edição de telefone/endereço,
  atalho para WhatsApp e para a fidelidade, exportação CSV.
- Integração com a **fidelidade** existente: mesmos clientes, pontos e
  resgate; a tela de Fidelidade também mostra o nº de compras.
- Simulação de pedido dos apps alterna cliente novo (identificador novo do
  canal) e cliente já conhecido, para ver os selos funcionando.
- **iFood/API**: documentado em `PLANO-INTEGRACOES.md` — com a API oficial
  dá para contar as compras do cliente na loja pelo identificador que o
  pedido traz, com limitações de privacidade (telefone pode vir mascarado,
  cruzamento com balcão só com dado comum, histórico só a partir da
  integração, LGPD). Nenhum dado é prometido além do que a API garante.
- Lógica testada em Node (17 casos: selos da demo, vínculo por telefone e
  por id do app, cliente novo 1ª→2ª, mesa sem cadastro, cancelado não conta).

## Importação em massa de estoque e insumos (v8)
Pedido do Renato (30/12/2026): cadastro em massa usando o XML da nota
fiscal ou uma planilha, já com custo de compra e preço de venda.
Nova tela **Importação em massa** (Gestão), também acessível pelos botões
em **Insumos** e **Estoque**. Tudo é lido no navegador; nenhum arquivo sai
do aparelho.

- **XML de NF-e**: selecione o `.xml` completo da nota de compra
  (`nfeProc`/`NFe`, com ou sem namespace). O app extrai emitente/fornecedor,
  número/série, data, chave de acesso, total e os itens (`cProd`, `xProd`,
  `cEAN`, `NCM`, `CFOP`, `uCom`, `qCom`, `vUnCom`, `vProd`). XML resumido
  (`resNFe`, sem itens) e arquivo que não é NF-e geram erro claro pedindo o
  XML completo. Se a mesma chave já foi importada, avisa antes de somar o
  estoque de novo.
- **Planilha CSV ou Excel (.xlsx)**: botão **Baixar modelo** gera
  `modelo-importacao-seu-burguer.csv` com as colunas `nome; tipo
  (insumo/produto); unidade; quantidade; custo_compra; preco_venda;
  estoque_minimo; fornecedor; codigo_barras`. Aceita separador `;`, `,` ou
  tab, decimal com vírgula (`1.234,56`) e cabeçalhos equivalentes
  (ex.: `produto`, `qtd`, `custo`, `venda`, `ean`). O `.xlsx` é lido sem
  biblioteca externa (zip + XML da planilha no próprio navegador).
  Linhas com erro (nome vazio, quantidade/custo inválidos) ficam de fora e
  aparecem num relatório com o número da linha.
- **Cadastro rápido em massa**: linhas editáveis para lançar vários itens
  de uma vez, sem arquivo.
- **Prévia editável** (igual para as três fontes): incluir/excluir item,
  nome, quantidade, unidade, **custo de compra**, **preço de venda**,
  **margem** calculada ((venda − custo) ÷ venda), estoque mínimo,
  fornecedor e **destino** — novo insumo, produto de estoque (revenda),
  insumo existente ou produto existente. O destino é sugerido por código
  de barras, código do fornecedor ou nome parecido. Unidades compatíveis
  são convertidas (ex.: nota em **kg** entra num insumo controlado em
  **g**, com o custo convertido junto).
- **Ao confirmar**: soma as quantidades ao estoque, cria os itens novos,
  atualiza fornecedor/códigos/NCM/CFOP e o preço de venda, registra
  **movimentação de entrada** com referência à nota/planilha e guarda o
  histórico em **Importações recentes**. Para item que já existe, escolha
  **custo médio ponderado** (padrão recomendado) ou **último custo**; o
  novo custo recalcula custo e **CMV** de todos os pratos na hora.
  Produtos de revenda aparecem em **Estoque → Produtos de estoque
  (revenda)** com custo, venda, margem e valor em estoque.
- **Segurança**: limite de 5 MB por arquivo e 2.000 linhas, XML com
  DOCTYPE/ENTITY rejeitado, todo texto importado é escapado antes de ir
  para a tela (sem XSS), sem `eval`. Dados seguem em `localStorage`
  (demonstração).
- Lógica testada em Node (41 casos: NF-e com/sem namespace, resumida,
  XXE, CSV `;`/`,` com decimal em vírgula e linhas com erro, XLSX real,
  custo médio/último custo, conversão kg→g, destino sugerido,
  movimentações) + teste de fumaça da tela (prévia, escape, confirmar).

## Gestor de Pedidos em kanban (v9)
Pedido do Renato (30/12/2026), a partir de uma referência de gestor de
pedidos (padrão de UX, sem copiar marca/código): a tela **Pedidos** virou
**Gestor de Pedidos** em quadro kanban, na identidade verde/dourado.

- **Desktop**: 5 colunas coloridas — **AGUARDANDO** (vermelho),
  **EM PRODUÇÃO** (laranja), **SAIU / PRONTO** (roxo), **ENTREGUE**
  (verde) e **CANCELADO** (cinza) — com quantidade e total em R$ no
  cabeçalho de cada coluna e rolagem horizontal quando precisar.
  Coluna vazia mostra **NENHUM PEDIDO**.
- **Cards**: selo do canal (iFood, 99Food, Keeta, WhatsApp, Balcão,
  Cardápio Digital), número do pedido no app + número interno, data/hora,
  cliente, selo **DELIVERY / RETIRADA / BALCÃO**, aviso **ENTREGA
  PARCEIRA** nos apps, itens, botão de status colorido, total, ícone de
  imprimir comanda e botão de avançar. Clicar abre o detalhe existente.
- **Arrastar e soltar** (desktop): arraste o card para outra coluna para
  mudar o status (soltar em Cancelado estorna os insumos, como no botão).
  Entregue/cancelado não arrastam. No celular, use o botão de avançar.
- **Mobile reformulado**: as colunas viram **abas coloridas com contador**
  no topo e a lista de cards ocupa a largura toda, com botões grandes
  para o toque.
- **Topo**: período **Hoje / Ontem / 7 dias / Mais** (30 dias ou todos),
  busca por **número, nome ou telefone**, filtro por canal e os botões
  **Automatizar Pedidos** (aceite automático, imprimir ao aceitar, aviso
  de atraso — configuração de demonstração), **Gerar Notas em Lote**
  (seleção dos entregues; NFC-e real exige certificado/backend),
  **Mesas** (12 mesas, livre/ocupada, abre venda no caixa ou o pedido),
  **iFood** (configurações de canais) e **+ NOVO PEDIDO** (caixa/PDV).
- Status internos inalterados: aguardando=`novo`, produção=`preparando`,
  saiu/pronto=`pronto`+`saiu` (selo diferencia), entregue e cancelado.
  KDS, detalhe, comanda e relatórios seguem como estavam.
- Lógica de agrupamento/filtro/período/transições testada em Node
  (20 casos) + teste de fumaça da tela e do KDS.

## Salão: garçons, mesas e comanda digital (v10)
Pedido do Renato (30/12/2026): controle de garçom com comanda digital,
mesas e pedidos do salão, integrado ao Gestor de Pedidos, KDS, caixa,
clientes, financeiro e baixa de insumos.

- **Garçons** (menu Operação → Garçons): cadastro com nome, código,
  PIN (demonstração), ativo/inativo e **comissão % configurável**
  (padrão 10% = taxa de serviço). Relatório por período: mesas
  atendidas, vendas, ticket médio, **taxa/comissão arrecadada**,
  mesas abertas agora e exportação **CSV**.
- **Salão · Mesas**: mapa das 12 mesas (quantidade editável) com
  status **livre / ocupada / aguardando conta / reservada**, tempo de
  ocupação, total parcial e garçom de cada mesa. Reserva com nome e
  horário; aviso de **pedido pronto para entregar** e de **mesa
  chamando o garçom**.
- **Comanda digital por mesa**: abrir com garçom responsável, nº de
  pessoas e cliente opcional; adicionar itens do cardápio com
  **observação por item**; **enviar rodada para a cozinha** gera
  pedido no kanban e no KDS (canal Balcão, identificado com mesa e
  garçom) e baixa os insumos; novas rodadas na mesma comanda.
  **Transferir itens** marcados para outra comanda ou mesa livre,
  **juntar mesas/comandas**, **transferir de mesa**, trocar o garçom,
  pedir a conta, desconto %, taxa de serviço opcional por mesa.
- **Dividir a conta**: por pessoa ou por itens marcados (com serviço
  proporcional), registrando o pagamento de cada parte; fechamento
  com **pagamento dividido igual ao caixa** (dinheiro com troco, Pix,
  cartões, vale, fiado vira conta a receber) e **impressão da conta
  80mm**. Ao fechar, a taxa de serviço vira a comissão do garçom no
  relatório e os pedidos da mesa ficam pagos no financeiro, sem
  duplicar a venda.
- **Tela do garçom** (mobile-first): minhas mesas com parcial e
  tempo, **itens prontos para entregar** com aviso, pedir conta,
  imprimir conta e abrir mesa livre. Login com perfil **Garçom**
  (nome ou código, ex.: Rafael/G1) vê **só as próprias mesas** e o
  menu reduzido; Caixa/Administrador veem tudo.

## Totem de autoatendimento (v11)
Pedido do Renato (30/12/2026): modo totem para tablet, em tela cheia.

- Tela inicial **"Toque para pedir"** na identidade verde/dourado →
  **comer no local ou para levar** → cardápio visual por categorias
  com nomes, descrições e preços do balcão → item com **adicionais e
  observação** → carrinho → identificação opcional por nome/telefone
  (liga ao contador de compras e à fidelidade) → pagamento.
- Pagamento **simulado**: Pix com QR ilustrativo, cartão
  crédito/débito ou **pagar no caixa** — a tela avisa que pagamento
  real exige gateway/maquininha integrada.
- Ao finalizar: **senha de chamada** grande na tela, pedido entra no
  Gestor de Pedidos e no KDS com canal **Totem**, baixa insumos e
  imprime a comanda.
- Configurações → Totem: ativar/desativar, nome do totem, tempo de
  inatividade para voltar à tela inicial (limpa o pedido) e **PIN do
  admin** para sair do modo totem. Botão de entrada nas
  Configurações e na tela de login.

## Cardápio digital na mesa — QR Code (v12)
Pedido do Renato (30/12/2026): cliente pede pelo celular escaneando
o QR da mesa, sem depender do garçom.

- Cada mesa tem **QR/link próprio** (QR de verdade, gerado no app com
  a biblioteca qrcode-generator, MIT, embutida). Na demonstração o
  link abre o próprio app em **modo mesa** (`#mesa=N&cod=XXXX`).
- Cliente abre o cardápio mobile daquela mesa, monta o pedido com
  observação e envia: os itens caem na **mesma comanda digital da
  mesa** (criada na hora se a mesa estava livre, com garçom ativo
  menos ocupado), vão para cozinha/KDS e kanban identificados como
  **Mesa N · QR** (canal Mesa QR, preço de balcão).
- Pelo celular dá para **acompanhar a comanda** (itens e status),
  **chamar o garçom** (aviso no Salão e na tela do garçom), **pedir a
  conta** e **pagar agora** (Pix/cartão simulados, demo) ou pagar
  depois na saída, no caixa. Pagando tudo, a mesa fecha e libera.
- Painel no Salão: **imprimir a folha de QR de todas as mesas**,
  ativar/desativar o QR geral ou **por mesa**, abrir como cliente
  para testar e **trocar o código** de uma mesa ou de todas.
- Segurança (demo): **código rotativo por mesa** no link — QR antigo
  com código trocado é recusado, para não pedirem de fora. Na versão
  real, o código deve ser validado no servidor e a sessão da mesa
  expira no fechamento.

Lógica de comanda/divisão/comissão/código testada em Node (21 casos:
totais com desconto e serviço, dividir por pessoa e por itens,
status de mesa, rodada → pedido + baixa de insumos, pagamento
dividido com troco, fechamento, relatório do garçom, código QR,
fluxo totem com adicional e identificação) + fumaça das telas
(Salão, Garçom, Garçons, kanban, KDS, Configurações, totem e modo
mesa QR).

## PDV, controle de caixa e mapa de mesas estilo touch (v13)
Pedido do Renato (30/12/2026), a partir de referências visuais de
PDV/caixa/mesas (padrão de UX adaptado, identidade verde/dourado):

- **PDV com abas grandes**: **Venda / Mesa / Comanda / Caixa** (+ ⚙️
  configurações). Na aba Venda: categorias em botões grandes
  (TODOS, HAMBÚRGUERES, COMBOS, TORTILHAS, PORÇÕES, BEBIDAS,
  ADICIONAIS, PROMOÇÕES) e grade de produtos com ícone, nome e preço
  em botões grandes de toque. À direita, o **cupom**: campo **Código**
  (leitor de código de barras ou nome do item; Enter adiciona),
  **Qtde** com +/−, tabela Produto/Qtde/Unitário/Total, cliente/mesa,
  fidelidade, desconto, **Valor Total bem grande**, formas de
  pagamento em grade, valor + recebido/troco com **teclado numérico**
  na tela, pagamento dividido, **Cancelar** e **Receber e Finalizar**.
  Aba Mesa mostra o mapa; aba Comanda lista as comandas abertas.
- **Controle de caixa de verdade (na demo)**: **Abrir Caixa** com
  fundo de caixa, responsável e data/hora; formas de pagamento em
  grade (Dinheiro, Pix, Cartão crédito/débito, Cheque, Crédito loja,
  Vale alimentação/refeição/presente/combustível, Fiado/a receber,
  Outro) e teclado numérico. Rodapé fixo: **Abrir Caixa, Suprimento,
  Sangria** (com motivo; bloqueia sangria maior que o saldo da forma),
  **Saldo Caixa** (por forma + movimentos), **Fechar Caixa** com
  conferência esperado x contado e diferença por forma/total,
  **Imprimir** relatório 80mm. **Histórico** de caixas fechados com
  imprimir/CSV. Vendas do **PDV, mesas/comanda, totem e QR na mesa**
  entram automaticamente no caixa aberto, por forma de pagamento
  (sem duplicar; cancelamento estorna). Sem caixa aberto, o sistema
  avisa e a venda não entra no controle.
- **Mapa de mesas** em grade grande colorida: livre **cinza**,
  ocupada **vermelha**, reservada **amarela**, **paga parcial azul**;
  número grande, hora de abertura + tempo decorrido, garçom/pessoas,
  selos **"N preparando"** (azul) e **"N pronto p/ servir"** (verde),
  ícone de info e total na faixa inferior. Topo com **busca por
  número**, filtros **Todos/Livres/Ocupadas/Paga parcial/Reservadas**
  com contadores e botões **Criar mesa, Balcão (POS), QR Code das
  mesas** e **Configurar mesas** (quantidade editável, sem reduzir
  abaixo de mesa ocupada/reservada). Integrado a garçons/comanda/QR.
- **Mesmo modelo no autoatendimento**, com abas próprias do cliente:
  - **Totem** (tablet tela cheia): **Início / Cardápio / Meu pedido /
    Pagamento** (comer no local ou levar). Grade de categorias/
    produtos igual à do PDV, **cupom lateral** com itens, quantidades
    e total bem visível, Cancelar e **Receber e Finalizar**, formas
    de pagamento em grade e teclado numérico para o telefone.
  - **QR na mesa** (celular): **Cardápio / Minha comanda / Chamar
    garçom / Pagar**. Grade de produtos, **cupom recolhível** +
    resumo fixo embaixo, pagamento total ou parcial (só a sua parte)
    com formas em grade e teclado numérico; dinheiro pede a conta e
    paga no caixa. Linguagem simples, sem funções internas.
  - Vendas de totem e QR entram no caixa aberto, por forma, igual
    às do PDV/mesas.
- Desktop e mobile utilizáveis (grade e cupom empilham no celular).
  Limitações honestas da demo: dados em `localStorage` (caixa é local
  ao navegador); itens do cardápio não têm EAN próprio — o campo
  Código aceita id/nome e reconhece código de barras de produto de
  estoque importado, cuja venda pelo PDV entra na versão com
  backend; pagamento Pix/cartão no totem/QR continua simulado.

Lógica do caixa testada em Node (66 casos: abertura com fundo,
venda/suprimento/sangria/estorno, saldo por forma, dinheiro
esperado, conferência com diferença positiva/negativa, fechamento,
reabertura, venda PDV/totem/QR entrando no caixa sem duplicar,
cancelamento estornando, pagamento parcial de mesa, teclado
numérico, código/Qtde) + fumaça das telas (PDV nas 4 abas, caixa,
mesas, garçom, kanban, KDS, dashboard, configurações, totem nas 6
etapas e QR nas 3 abas).

## Rotas de entrega, monitor TV e atrasos casa x tele (v14)

Pedidos do Renato em 30/12/2026.

- **Rotas de entrega** (Operação → Rotas de entrega): pedidos delivery
  prontos/em produção agrupados por bairro; selecionar pedidos e motoboy
  e **criar a rota** já ordenada por bairro (FIFO dentro do bairro).
  Paradas reordenáveis arrastando (desktop) ou com ↑ ↓ (celular), cada
  uma com cliente, endereço/bairro, telefone, valor a cobrar na porta
  (o que ainda não foi pago) ou "já pago", taxa e tempo de espera.
  Status da rota: **montando → saiu/entregando (parada atual destacada)
  → concluída**, com **Entregue ✓**, **Ocorrência** e **Retorno** por
  parada — tudo sincronizado com o kanban (iniciar a rota marca os
  pedidos como "saiu"; entregar marca "entregue"; retorno volta o
  pedido para "pronto"). Mapa esquemático da ordem (Loja → paradas),
  botão **Abrir rota no Google Maps** com todas as paradas (sem API
  paga), estimativa simples de km/tempo, resumo com taxas, valor a
  cobrar, **acerto do motoboy** (valores recebidos nas entregas),
  líquido (acerto − taxas) e registro de acerto recebido.
  **Visão do motoboy** mobile com botões grandes, Ligar, WhatsApp e
  Navegar por parada. Relatório de rotas/motoboy em **CSV**.
- **Monitor TV** (Operação → Monitor TV, botão na tela de login e nas
  Configurações): tela cheia para TV/monitor da sala de espera dos
  motoboys, verde/dourado, letras bem grandes e alto contraste.
  Colunas **PREPARANDO | PRONTO PARA RETIRADA | SAIU PARA ENTREGA** em
  ordem de saída (FIFO), número do pedido bem grande (número do app
  quando houver), selo colorido bem definido do canal — **iFood**
  (vermelho), **99Food** (amarelo), **Keeta** (verde) ou
  **PEDIDO PRÓPRIO** (dourado, com o canal: cardápio digital,
  WhatsApp, balcão, totem) — primeiro nome do cliente, status, tempo
  de espera com alerta de cor e senha do totem. Relógio, marca Seu
  Burguer, faixa de entregues recentes, atualização automática a cada
  5 s, **bip opcional** ao ficar pronto e saída com PIN/Esc.
  Configurações: canais exibidos, mostrar nome ou só número, som,
  tempo dos entregues na faixa e PIN.
- **Atrasos DA CASA x DO TELE**: tempos-alvo configuráveis por etapa —
  aceite (5 min) e produção (25 min) são da **casa**; espera do tele
  com pedido pronto (10 min) e entrega na rota (35 min) são do
  **tele**. Selos distintos **"⏰ ATRASO DA CASA +12 min"** (vermelho)
  e **"⏰ ATRASO DO TELE +8 min"** (laranja) nos cards do kanban, no
  KDS, na tela TV, nas paradas da rota e no detalhe do pedido.
  Cada pedido registra quem atrasou em cada etapa, e a tela de Rotas
  traz o **relatório de atrasos do dia**: pedidos/minutos da casa x do
  tele, tabela por motoboy e lista dos atrasos por etapa.

Lógica testada em Node (40 casos: bairro/ordem das paradas, valor a
cobrar, resumo/acerto/líquido da rota, link do Google Maps, canal do
monitor, fila da TV em FIFO com filtro de canais e janela de
entregues, atraso casa x tele por etapa, atrasos consumados e
relatório por responsável) + fumaça das telas (dashboard, pedidos,
KDS, rotas, monitor, entregas, configurações, PDV, salão) e do fluxo
completo de rota (criar → sair → entregar todas → concluída) e da TV.

## Transições e microanimações (v15)

Pedido do Renato em 30/12/2026 ("dá pra melhorar a transição de telas").

- **Troca de tela** com fade + leve deslize e entrada escalonada de
  cards/listas (dashboard, kanban, mesas, KDS, PDV). A animação roda
  **só ao trocar de tela** — digitar na busca, filtrar ou atualizar a
  mesma tela não pisca nem re-anima.
- **Feedback de toque** em botões, chips, abas, produtos e mesas
  (leve escala ao pressionar) e elevação ao passar o mouse no desktop.
- **Abas** (PDV, totem, QR) com indicador dourado que cresce na aba
  ativa; chips/segmentos com leve "pop" ao selecionar.
- **Kanban**: card arrastado fica translúcido/inclinado, coluna de
  destino acende ao passar por cima e o card que muda de coluna (ou
  pedido novo) ganha destaque dourado pulsante na chegada.
- **Modal** do item no totem abre com escala/fade; **totem e QR**
  animam a troca de etapa (Início → Cardápio → Meu pedido → Pagamento;
  Cardápio → Comanda → Pagar) com itens escalonados.
- **Sucesso**: check desenhado na tela de pedido recebido do totem e
  na conta paga pelo QR; senha do totem entra com "pop"; toast de
  sucesso (ex.: pedido entregue) com ✓ e borda dourada.
- **Monitor TV**: pedido novo entra deslizando na coluna e, ao ficar
  pronto, ganha destaque pulsante dourado (junto do bip opcional).
- Skeleton leve atrás dos gráficos do dashboard enquanto desenham;
  menu lateral do celular desliza por `transform`.
- **Performance e acessibilidade**: só `transform`/`opacity`, durações
  curtas (0,12–0,55 s) e respeito a `prefers-reduced-motion`
  (quem pede menos movimento no aparelho vê tudo praticamente sem
  animação). Impressão sem animações.

Testado com fumaça em Node (29 verificações: entrada animada só na
troca de tela, destaque do kanban, etapas do totem, check de sucesso,
TV renderizando e todas as telas principais) + `node --check`.

## Ficha de montagem da cozinha / Receituário (v16)

Pedido do Renato em 31/12/2026: na tela da cozinha e na comanda, clicar
num prato mostra como ele é feito, no mesmo estilo das imagens do
receituário dele (foto real + ficha + vista explodida numerada).

- **KDS**: cada item da comanda é clicável, com selo **👁 Ver montagem**.
  Abre painel em **tela cheia** amigável pra cozinha: nome do prato bem
  grande, **foto real** (recorte otimizado das páginas do receituário;
  porções usam fotos do banco de mídia), **vista explodida numerada de
  baixo pra cima** desenhada no app (camada colorida + número +
  ingrediente + quantidade/padrão), ficha do item, ponto/preparo,
  tempo (editável) e tempo-alvo do pedido.
- **Observações em destaque**: obs. do item e obs. do pedido em faixa
  dourada, e **adicionais pedidos** listados no topo do painel.
- **Navegação entre itens** da mesma comanda (botões anterior/próximo,
  chips com os itens, setas do teclado; Esc ou botão grande fecha).
- Mesmo acesso no **detalhe do pedido** (kanban) e na **comanda de
  mesa**, item a item.
- **Tela Receituário** no menu (Operação): consulta rápida de todos os
  pratos com busca e filtro por categoria. Perfil **Administrador**
  edita quantidades da ficha, tempo, ponto e observação da casa —
  quantidade editada reflete na vista explodida, no **custo/CMV** e na
  baixa de estoque, porque a camada lê a ficha técnica (`fichaDe`).
- Padrões do receituário respeitados: 1 fatia de queijo e 2 de bacon;
  **Seu Monstro exatamente como está** (2 fatias de cheddar em cada
  carne de 150 g e 3 fatias de bacon); molho 3 voltas de bisnaga;
  pepperoni 4 fatias; Doritos e cebola caramelizada 20 g; onion ring
  do Crocante 3 anéis; salada das tortilhas 20–25 g de cada item.
  Adicionais, bebidas e itens importados geram a vista a partir da
  ficha técnica/descrição, sem inventar ingrediente.
- Fotos embutidas em miniatura (320 px, JPEG otimizado, duplicadas
  compartilhadas) para o arquivo único continuar leve no celular.

Testado em Node (94 verificações: camadas de todos os itens, padrões
do Monstro/Queridinho/Gourmet, edição de ficha refletindo na camada e
no custo, modal a partir de pedido/comanda com obs. e adicionais,
navegação, botões no KDS/detalhe/comanda, tela Receituário e fumaça
das telas principais) + `node --check`.

### Reforço v16 — ficha técnica obrigatória no cadastro do prato

Pedido do Renato em 31/12/2026, na mesma entrega:

- **Cadastro de prato novo** (botão "+ Novo prato" no Receituário e no
  Estoque): nome, categoria, preço, descrição e **editor de ficha
  técnica** — adicionar/remover insumo, quantidade e **unidade com
  conversão** (kg→g, L→ml, dúzia→un). A **embalagem** é linha própria
  da ficha. Sem pelo menos um insumo com quantidade (e sem embalagem,
  fora bebida/adicional) **o cadastro é barrado**, porque sem ficha o
  estoque não baixa na venda. Prévia ao vivo de **custo, margem, CMV**
  (com semáforo) e **quantas unidades dá pra produzir** com o estoque
  atual (com o insumo limitante). Prato cadastrado persiste
  (`produtosNovos`), entra no cardápio/PDV/totem/QR e pode ser editado.
- **Baixa automática conferida em todos os canais**: PDV/balcão,
  mesa/QR (ao enviar a rodada), totem, cardápio digital, WhatsApp e
  apps (iFood/99Food/Keeta) criam o pedido pelo mesmo ponto
  (`novoPedido`), que baixa a **ficha técnica completa** — insumos +
  embalagem + **adicionais escolhidos** (itens com ficha própria, sem
  embalagem duplicada). Trava por pedido (`baixaInsumosFeita`): baixa
  **uma vez só**, registrada no **histórico de movimentações ligada ao
  pedido**; **cancelar estorna** uma vez só, e só o que realmente
  baixou. Insumo que fica **abaixo do mínimo** após a baixa gera alerta
  no fechamento/rodada e na tela de Insumos.
- **Aviso de prato sem ficha** no Estoque, no Receituário e no detalhe
  do pedido ("estoque não baixou"), para corrigir a ficha.
- Estoque mostra **quantas unidades dá pra produzir** incluindo a
  embalagem na conta e qual insumo limita.

Testado em Node (82 verificações: cadastro barrado sem ficha/sem
embalagem, conversão kg→g, prévia custo/CMV, baixa + adicional +
embalagem nos 8 canais sem duplicar, estorno sem duplicar, alerta de
mínimo, prato sem ficha) + os 94 da ficha de montagem.

### Reforço v16 — inventário / ajuste manual de estoque

Pedido do Renato em 31/12/2026, na mesma entrega:

- **Tela Inventário** (Gestão): lista de **insumos e produtos de
  revenda** com estoque no sistema, campo de **quantidade contada** e
  **diferença calculada na hora** (sobra/falta em quantidade e em R$,
  pelo custo do item), com resumo de contados, divergências, sobra,
  falta e diferença líquida. Busca e filtros (todos, contados,
  divergentes, abaixo do mínimo).
- **Motivo do ajuste** (inventário, perda/quebra, vencimento, erro de
  lançamento, outro) e **responsável** obrigatórios na confirmação.
  Confirmar aplica só as divergências, registrando **movimentação de
  ajuste no histórico** de cada item (sistema → contado, motivo e
  responsável) **sem apagar o passado**.
- **Relatório de divergências** em CSV e impressão, e **histórico de
  inventários** (data, origem, motivo, responsável, ajustes, sobra/
  falta/líquido, itens um a um).
- **Ajuste rápido individual** na tela de Insumos e nos produtos de
  revenda do Estoque: painel com contado, motivo, responsável e
  diferença em qtd/R$ antes de confirmar; entra no mesmo histórico.
- **Permissão**: ajustar só perfis **Administrador e Caixa**; os
  demais veem a tela em somente leitura.

Testado em Node (21 verificações: divergência sobra/falta em qtd e R$,
resumo, contagem e confirmação com motivo/responsável, produto de
revenda, ajuste rápido, permissão admin/caixa x cozinha) + regressão
da ficha técnica (82) e da ficha de montagem (94).

### Baixas e perdas (quebras, brindes, consumo próprio)

Pedido do Renato em 31/12/2026:

- **Tela Baixas e perdas** (Gestão, e botão no Estoque): lançar saída
  sem venda por tipo — **quebra/perda, vencimento, brinde/cortesia,
  consumo próprio/equipe, doação** — de **insumo, produto de estoque ou
  prato do cardápio** (prato baixa todos os insumos pela ficha técnica,
  incluindo embalagem), com quantidade, **motivo/observação** (ex.:
  "cebola roxa murchou"), **responsável** e, no brinde/consumo/doação,
  **para quem foi**.
- Baixa do estoque **na hora**, registrada no histórico de
  movimentações; prévia do custo e **alerta se baixar mais que o
  estoque** (estoque fica negativo para sinalizar a contagem).
- Custo entra no financeiro **separado** (perdas × brindes ×
  consumo/doações, com margem após baixas), **sem contar como venda**.
  Relatório por tipo/período (7/30 dias/tudo) com valor em R$, CSV e
  impressão. Lançar: Administrador, Caixa ou Cozinha.
- Sem duplicar conceito com o inventário: **inventário corrige a
  contagem; a baixa registra o motivo da saída**.

Testado em Node (18 verificações) + regressões anteriores.

### DRE — faturamento × gastos × lucro

Pedido do Renato em 31/12/2026:

- **Tela DRE — resultado** (Gestão, e botão no Financeiro) cruzando
  todos os módulos: **receita bruta por canal** (balcão, cardápio
  digital, WhatsApp, totem, mesa/QR, iFood, 99Food, Keeta) →
  **deduções** (descontos/cupons, comissões dos apps, taxa de
  cartão/gateway em % configurável sobre vendas no cartão) →
  **receita líquida** → **CMV** (ficha técnica) → **lucro bruto** →
  **despesas operacionais por categoria** vindas de contas a pagar
  (aluguel, energia, água, internet, salários/equipe, entrega/motoboy
  — incluindo a taxa de entrega dos pedidos —, marketing, manutenção,
  impostos/taxas, outros) + **perdas/quebras/vencimentos** e
  **brindes/consumo** separados → **resultado operacional** → outras
  receitas/despesas → **lucro líquido**, com **% da receita bruta** em
  cada linha.
- **Períodos**: hoje, últimos 7 dias, este mês, personalizado, com
  **comparativo vs. período anterior** nas linhas principais, gráfico
  simples, **CSV e impressão**.
- **Lançamento manual** de despesa/receita avulsa com categoria,
  integrado a contas a pagar/receber; a tela marca o que é
  **automático do app** (vendas, CMV, comissões, baixas) e o que é
  **manual** (despesas de contas).
- **Sem duplicar**: compra de insumo não entra como despesa (custo já
  entra pelo CMV), fiado não entra como receita (venda já entrou pelo
  pedido), cancelado fica só como memo. Despesas por vencimento
  (competência).

Testado em Node (18 verificações: canais, comissão 25%, taxa de
cartão, CMV sem cancelado, anti-duplicação, baixas separadas,
lançamento manual) + regressões anteriores.

### Usuários, cargos e acessos (Super Admin, hierarquia e auditoria)

Pedido do Renato em 31/12/2026:

- **Login por usuário + PIN** (atalhos demo na tela de login). **Renato é o
  Super Admin** (`renato` / PIN `1234`): acessa tudo e **não pode ser
  rebaixado, desativado ou excluído**. PIN é demonstração local — login
  real (senha protegida, sessão no servidor) exige backend.
- **Usuários demo**: `gerente.maria`/`2222` (Gerente), `caixa.joao`/`3333`
  (Caixa), `montador.pedro`/`4444` (Cozinha/Montador), `garcom.rafael`/`1111`
  (Garçom, vinculado ao Rafael G1), `entregador.lucas`/`5555` (Entregador,
  vinculado ao Lucas), `atendimento.luiza`/`7777` (Atendimento),
  `freelancer.ana`/`6666` (Freelancer, acesso expira em 7 dias) e um
  ex-funcionário desativado para testar o bloqueio.
- **Tela Usuários e acessos** (Gestão), com três abas:
  - **Usuários**: cadastro com nome, login, PIN, cargo, telefone, admissão,
    expiração do acesso (obrigatória para freelancer), vínculo com
    garçom/motoboy, ativar/desativar, redefinir PIN e excluir com
    confirmação.
  - **Cargos e permissões**: cargos padrão editáveis — Super Admin (100),
    Gerente (80), Caixa (60), Atendimento (50), Cozinha/Montador (40),
    Garçom (40), Entregador (40) e Freelancer (20) —, criação de cargos
    novos e **matriz de permissões** por módulo/ação (ver cada tela, criar,
    editar, cancelar pedido, aprovar desconto, sangria, ajustar estoque,
    ver DRE/financeiro, gerenciar usuários…), com limite de desconto por
    cargo. Padrão: **gerente vê o DRE; caixa não**.
  - **Auditoria**: quem fez o quê e quando — login e login recusado,
    cancelamento, desconto, sangria/suprimento, ajuste de
    estoque/inventário, baixa/perda, alteração de preço/ficha/receituário,
    usuários/cargos/permissões e autorizações por PIN — com busca e CSV.
- **Hierarquia de verdade**: ninguém cria/edita usuário ou cargo de nível
  igual ou acima do seu; só o Super Admin mexe em todos. Menu e telas
  escondem/bloqueiam o que o cargo não pode (montador sem PDV/DRE, garçom
  só nas mesas dele, entregador só nas rotas dele).
- **Ações sensíveis pedem PIN de gerente ou do Renato** quando o cargo não
  pode: desconto acima do limite do cargo, cancelamento de pedido, sangria
  e ajuste de inventário/estoque. A autorização fica registrada na auditoria
  com o nome de quem autorizou.

Testado em Node (50 verificações: login/PIN/inativo/freelancer expirado,
matriz por cargo, caixa sem DRE, hierarquia gerente x super admin, PIN de
autorização, menu filtrado, bloqueio de tela, CRUD com hierarquia, super
admin protegido, auditoria e fumaça de telas).

### Checklists operacionais (abertura, fechamento, cozinha e salão)

Pedido do Renato em 31/12/2026:

- **Tela Checklists** (Operação), com abas **Hoje · Modelos · Histórico ·
  Pendências · Relatório**.
- **Modelos padrão prontos**: **Abertura da loja** (limpeza, banheiros,
  equipamentos, chapa/fritadeira, **insumos conferidos com alerta dos que
  estão abaixo do mínimo** puxando do estoque, praça/mise en place, **caixa
  aberto com fundo**, cardápio digital e apps abertos, mesas/QR, equipe e
  foto opcional), **Fechamento** (limpeza, equipamentos desligados, estoque
  guardado/etiquetado, **caixa fechado e conferido — avisa se ainda há
  caixa aberto**, apps pausados, lixo, banheiros, portas/gás), **Cozinha /
  Montagem** e **Salão**.
- **Modelos criáveis/editáveis** (gerente/Renato): nome, momento (abertura,
  fechamento, troca de turno, limpeza, cozinha, salão, delivery,
  personalizado), recorrência **diária, semanal ou manual**, horário
  limite, cargo responsável e itens com categoria, **obrigatório/opcional**
  e tipo de resposta (**OK/Não OK, Sim/Não, número/quantidade, foto,
  observação**). Na demo a foto guarda só o nome do arquivo.
- **Execução do dia**: pendentes, **atrasados** (passou do horário limite),
  em andamento e concluídos, com progresso %, quem executou e hora de
  início/fim. Item obrigatório sem resposta **barra a conclusão**;
  concluir exige **assinatura com PIN** do responsável (ou de gerente/
  Renato). Item **não conforme** pede observação e vira **pendência para o
  gerente** na aba Pendências, até ser resolvida.
- **Histórico** com filtros por data, responsável e status + **CSV**;
  **relatório de conformidade** (% por checklist e por equipe, 7/30 dias
  ou tudo).
- **Integração**: dashboard avisa quando a **abertura de hoje não foi
  concluída** e quantas pendências aguardam o gerente. Permissões na
  matriz de cargos: todos executam; criar/editar modelos e ver relatório
  é do gerente/Renato. Execução, conclusão e resolução de pendência ficam
  na **auditoria**.

Testado em Node (27 verificações de lógica: modelos padrão, recorrência,
progresso/obrigatórios, atraso, conformidade, permissões) + fumaça da
tela (iniciar, responder, concluir com PIN, pendência gerada/resolvida,
abas, aviso no dashboard e visão do montador).

### SaaS multi-empresas (vender o sistema para outros restaurantes)

Pedido do Renato em 31/12/2026 — **demonstração** da estrutura, sem
backend ainda (plano completo em `PLANO-SAAS.md`):

- **Empresas isoladas**: Seu Burguer é a empresa 1, com os dados
  preservados na chave original; cada outra empresa guarda cardápio,
  pedidos, estoque, usuários, caixa e financeiro numa chave separada do
  navegador. Trocar de empresa salva a atual e recarrega na outra.
  Pizzaria Demo vem como exemplo em período de teste.
- **White-label básico**: nome, cidade, CNPJ, slogan e cores por empresa,
  refletindo em login, menu, totem, QR da mesa, cardápio digital,
  comandas e monitor TV (editável em Assinatura / plano).
- **Planos e limites**: Essencial R$ 79,90/mês (3 usuários, 10 mesas, sem
  DRE/rotas/monitor/importação), Profissional R$ 149,90 (10 usuários, 30
  mesas, apps + totem + QR, sem DRE) e Premium R$ 249,90 (tudo ilimitado).
  Limite de usuários/mesas e módulo fora do plano bloqueiam com aviso de
  upgrade.
- **Assinatura da empresa**: plano atual, status (ativa, teste,
  inadimplente, bloqueada), vencimento, uso x limites e troca de plano
  simulada. Vencida/bloqueada mostra aviso e modo somente leitura;
  teste mostra a data final no dashboard.
- **Painel SaaS do Renato** (só ele, acima das empresas): MRR das
  assinaturas ativas, empresas/ativas/teste/vencendo, **criar empresa**
  com teste de 14 dias e dono próprio, trocar plano, bloquear/
  desbloquear e **entrar como empresa para suporte** (faixa "modo
  suporte" + auditoria da plataforma). Gerente não vê esse painel.
- **Para vender de verdade** (backend): `empresa_id` em todas as tabelas
  com isolamento no banco (RLS), login real com hash/2FA, cobrança
  recorrente por gateway com webhook e régua de inadimplência, limites
  conferidos na API, LGPD e onboarding — detalhado em `PLANO-SAAS.md`,
  incluindo custos estimados e ordem sugerida (Fase 1 live já nasce com
  `empresa_id`).

Testado em Node (22 verificações: planos, status/vencimento, bloqueio de
módulo por plano, limites, MRR, chaves isoladas, permissões) + fumaça de
isolamento (criar empresa, trocar, dados do Seu Burguer intactos ao
voltar, modo suporte, DRE bloqueado no Essencial, gerente sem painel).

### Segurança reforçada (anti-burla)

Pedido do Renato em 31/12/2026: limite de tentativas de login/PIN
(5 erros = bloqueio de 5 min, auditado), sessão com expiração de 12h,
PIN oculto em todos os campos e fora de listas/relatórios, XSS auditado
em texto de usuário/importado, isolamento entre empresas testado,
permissões por cargo testadas, assinatura vencida/bloqueada em modo
somente leitura (venda e checklist bloqueados) e auditoria de tentativas
negadas. Desenho anti-pirataria da versão live (autenticação e licença
no servidor, RLS por empresa, rate limit, HTTPS/HSTS, CSRF, webhooks
assinados, backup, LGPD, termos de uso) em `SEGURANCA.md` e
`PLANO-SAAS.md` — com a honestidade de que a demo local pode ser copiada
e ofuscação não é segurança. Testado em Node (24 verificações de
segurança + regressões).

### Correção: Monitor TV no celular (31/12/2026)

Renato relatou bug ao testar a tela dos teles no celular. Causa
reproduzida: `requestFullscreen()` nem sempre devolve Promise — em
WebView/visualizador de arquivo no Android devolve `undefined` e o
`.catch()` quebrava a abertura da TV (`TypeError`). Correções:
fullscreen com guarda de Promise/erro síncrono (entrar e sair, com
fallback `webkit`), PIN de saída em teclado numérico dentro da
própria TV (o `prompt()` derrubava o fullscreen no celular e podia
nem aparecer; PIN errado avisa sem fechar, cancelar volta ao
monitor, Esc/teclado físico continuam funcionando), rolagem
preservada no tick de atualização de 5s (a lista não volta mais pro
topo), bip reaproveitando um único `AudioContext`, toque duplo não
duplica o timer, config antiga/incompleta do monitor se auto-cura e
sair da TV aberta pela tela de login não renderiza o sistema atrás.
Testado em Node com DOM simulado carregando o `app.js` real (24
verificações: abrir, tick de 5s, pedido pronto + bip, PIN
certo/errado/cancelar, fullscreen undefined/rejeitando, dados
antigos, rotas e kanban sem regressão) + `node --check`.

### Painel de senhas / chamada + entregar na mesa (31/12/2026)

Pedido do Renato: faltava a tela de senhas dos pedidos do totem; os do
QR da mesa já saem com a mesa certa para entregar quando prontos.

- **Painel de senhas** (Operação → Painel de senhas, botão na tela de
  login e nas Configurações): tela cheia estilo praça de alimentação,
  com **PREPARANDO** e **PRONTO — RETIRE AQUI**, senhas bem grandes,
  primeiro nome do cliente, **última chamada em destaque gigante**
  (destaque animado + bip ao ficar pronto ou chamar de novo) e
  histórico das chamadas recentes. Atualiza a cada 5s, preserva a
  rolagem e sai com PIN em teclado numérico dentro da própria tela
  (mesma proteção do Monitor TV no celular).
- **Entregar na mesa**: pedidos do QR da mesa e do garçom não entram
  na fila de senha — aparecem separados na faixa **ENTREGAR NA
  MESA N** (com garçom e canal) assim que ficam prontos, e as mesas
  ainda preparando são listadas abaixo. Delivery/apps continuam só
  no **Monitor TV** dos teles (a fila dele agora é só delivery, sem
  misturar senha/mesa).
- **Senha sequencial do dia**: totem (T001…), balcão (B…) e retirada
  (R…) seguem a mesma sequência diária, gerada ao criar o pedido,
  mostrada ao cliente no fim do pedido do totem e impressa grande na
  comanda (mesa imprime **ENTREGAR NA MESA N**). Rodada de mesa não
  ganha senha.
- **Chamar de novo**: botão no kanban, no detalhe do pedido, na faixa
  "Prontos — chamar/entregar" do KDS e na prévia do painel; registra
  a chamada no histórico e bipa no painel. Ficar pronto já registra a
  primeira chamada automaticamente.
- **Configurações do painel**: mostrar nome, som, faixa de mesas,
  tempo que a senha pronta fica na tela e PIN de saída.
- Demo já abre com exemplos: T001 preparando, T002 pronta, Mesa 5
  (QR) pronta para entregar e Mesa 7 (garçom) preparando.
  Testado em Node com DOM simulado carregando o `app.js` real
  (36 verificações: filas, sequência, chamada/chamar de novo, painel,
  PIN, monitor TV sem regressão, KDS, kanban e comanda) +
  `node --check`.
