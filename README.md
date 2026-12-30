# Site do Seu Burguer 🍔👑

Site estático (HTML + CSS + JS, sem dependências) da hamburgueria **Seu Burguer**,
Santa Maria-RS — *“Você merece o extraordinário”*.

## ⚠️ RASCUNHO PARA APROVAÇÃO — NÃO PUBLICAR AINDA

- **Preços do cardápio precisam de confirmação do Renato antes de publicar.**
  Os valores exibidos são os do cardápio enviado em 27/12/2026; a loja está
  fechada em reforma e os preços da reabertura ainda não foram confirmados.
- **Missão, visão e valores** são uma proposta de redação aguardando aprovação.
- Reabertura **05/01/2027 somente delivery** nas primeiras semanas
  (Rua Tuiuti, 2083 — Centro, Santa Maria-RS, 11h às 23h). Não anunciar
  consumo no local até o salão abrir.
- Sem deploy/GitHub Pages por enquanto: publicar só após o ok do Renato.

## Estrutura

- `index.html` — página única: hero, sobre, missão/visão/valores,
  família/personagens (mascote e Seu Vagem), cardápio digital com abas,
  promoções de reabertura (VOLTEI10 e batata dos 30 primeiros pedidos),
  endereço/horário/contato/redes e botão de WhatsApp.
- `style.css` — identidade verde escuro e dourado, responsivo.
- `script.js` — abas do cardápio.
- `assets/` — fotos reais do banco do Renato (otimizadas) e personagens.

## ⚠️ Assets (fotos) — adicionar manualmente

As fotos de `assets/` (12 imagens, ~1,8 MB) **não foram enviadas pelo conector**
do GitHub, que só envia arquivos de texto UTF-8. Sem elas, o site abre mas as
imagens ficam quebradas. Para completar:

1. No GitHub, abra a branch `site-seu-burguer` → **Add file → Upload files**.
2. Arraste a pasta `assets/` inteira (ou as imagens dentro de uma pasta
   `assets/`), mantendo os nomes: `hero-monstro.jpg`, `casa-nova.jpg`,
   `combo-casal.jpg`, `burguer-bacon.jpg`, `burguer-doritos.jpg`,
   `tortilhas.jpg`, `batata.jpg`, `onion-rings.jpg`, `banco-tonel.jpg`,
   `logo.jpg`, `familia.webp`, `casal.webp`.
3. Commit direto na branch `site-seu-burguer` (o PR atualiza sozinho).

## Como ver localmente

Abra `index.html` no navegador ou rode `python3 -m http.server` nesta pasta.
