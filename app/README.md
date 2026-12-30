# Seu Burguer — App de Gestão (demonstração refinada)

Sistema navegável completo: login da equipe (simulado), dashboard com gráficos,
pedidos unificados (Balcão, Cardápio Digital, WhatsApp, iFood, 99Food, Keeta)
com comanda 80mm, **cozinha/KDS**, caixa/PDV, cardápio digital com cupom
VOLTEI10, estoque, insumos com baixa automática pela ficha técnica,
financeiro com gráficos e exportação CSV, configurações da loja e simulador
do bot de WhatsApp.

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
