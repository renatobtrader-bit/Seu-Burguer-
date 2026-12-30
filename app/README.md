# Seu Burguer — App de Gestão (MVP demonstração)

Primeira versão navegável do sistema completo: dashboard, pedidos unificados
(Balcão, Cardápio Digital, WhatsApp, iFood, 99Food, Keeta), caixa/PDV,
cardápio digital, estoque, insumos com baixa automática pela ficha técnica,
financeiro/relatórios e simulador do bot de WhatsApp.

**É uma demonstração**: os dados são de exemplo, ficam no navegador
(localStorage) e os pedidos dos apps são simulados. As integrações reais
exigem backend, credenciais e homologações — ver `PLANO-INTEGRACOES.md`.

## Como abrir/testar
1. Abra `index.html` no navegador (ou sirva a pasta: `python3 -m http.server`).
2. Na aba **Pedidos**, clique em "Simular pedido chegando" e avance os status;
   use "Imprimir comanda" (layout 80mm para impressora térmica).
3. No **Caixa/PDV**, monte uma venda e feche: gera pedido + comanda e baixa insumos.
4. No **Cardápio Digital**, monte um pedido como cliente (teste o cupom VOLTEI10).
5. Em **Insumos**, veja alertas de estoque mínimo e registre entradas.
6. No **Bot WhatsApp**, converse como cliente (opções 1–4).
7. Botão "Resetar demo" volta aos dados de exemplo.

## Arquivos
- `index.html`, `style.css`, `app.js` — o app (sem dependências).
- `PLANO-INTEGRACOES.md` — o que cada integração exige de verdade e as fases.
