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
7. "Resetar demonstração" (menu lateral) volta aos dados de exemplo.

## Arquivos
- `index.html`, `style.css`, `app.js` — o app.
- `PLANO-INTEGRACOES.md` — o que cada integração exige de verdade e as fases.
