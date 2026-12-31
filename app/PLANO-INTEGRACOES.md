# Plano de integrações — Seu Burguer (o que cada uma exige de verdade)

> Este MVP é uma **demonstração navegável** (dados locais no navegador).
> Nenhuma integração abaixo funciona "só conectando": todas dependem de
> contas, credenciais, homologação e um **backend** (servidor + banco de dados).
> Custos marcados como *(estimativa)* precisam ser confirmados com cada fornecedor.

## Arquitetura necessária para produção
- **Backend + banco de dados** (ex.: Node.js/Python + PostgreSQL) hospedado
  (ex.: VPS ou nuvem — *(estimativa)* R$ 50–200/mês no início).
- **Domínio + HTTPS** (ex.: app.seuburguer.com.br; domínio ~R$ 40/ano).
- **Autenticação** da equipe (login por usuário, perfis: caixa, cozinha, gerente).
- **Segurança/LGPD**: dados de clientes (nome, telefone, endereço) exigem
  consentimento, política de privacidade, backup e controle de acesso.
- **Fila de pedidos em tempo real** (WebSocket/polling) ligando todos os canais
  à tela de gestão e à impressora.

## iFood
- Exige **loja ativa no iFood** e acesso à **API oficial de pedidos**
  (portal do desenvolvedor iFood, criação de aplicativo, credenciais
  client_id/secret, homologação conforme o tipo de integração).
- Fluxo real: iFood envia eventos (novo pedido, cancelamento) → nosso backend
  confirma, imprime comanda e devolve status (preparando/despachado).
- Taxas/comissões do iFood são do contrato da loja (não do sistema).
- **Depende do Renato**: conta/loja iFood ativa e autorização para criar o app de integração.

## 99Food e Keeta
- A disponibilidade de **API pública para lojistas/integradores** varia e deve
  ser confirmada com cada plataforma no momento da implantação — não assumir
  que existe self-service como o do iFood.
- Alternativas reais usadas pelo mercado:
  1. **Agregadores/gestores de pedidos** (ex.: sistemas que já têm integração
     homologada com vários apps) — mensalidade *(estimativa)* R$ 100–400/mês.
  2. Operar os apps nos painéis próprios e lançar manualmente no sistema
     (a fila unificada do MVP já aceita esse lançamento).
- **Depende do Renato**: lojas ativas no 99Food/Keeta e decisão entre
  integração direta (se houver) ou agregador.

## Bot de WhatsApp
- O número comercial atual no WhatsApp comum **não** pode ser automatizado
  oficialmente. O caminho oficial é a **WhatsApp Business Platform (API)**:
  - Número dedicado (pode migrar o atual, perdendo o app comum nele) ou novo.
  - Conta Meta Business verificada + provedor BSP (ex.: Twilio, Zenvia, Take Blip)
    ou Cloud API direto da Meta.
  - **Templates aprovados** para mensagens fora da janela de 24h; dentro da
    janela, respostas livres.
  - Custo por conversa *(estimativa)*: centavos a poucos reais por conversa,
    conforme categoria (utilidade/marketing) e provedor.
- O bot manda o link do cardápio digital, recebe confirmação de pagamento e
  avisa status do pedido — tudo via backend.
- **Depende do Renato**: decidir o número do bot e criar/verificar a conta Meta Business.

## Pagamento online (cardápio digital)
- Gateway de pagamento (ex.: Mercado Pago, PagSeguro, Asaas, Stripe):
  Pix (confirmação automática via webhook), cartão de crédito/débito.
- Taxas *(estimativa)*: Pix ~0–1%, cartão ~3–5% + prazo de repasse.
- **Depende do Renato**: conta no gateway (CNPJ/MEI) e chaves de API.

## Impressão de comanda
- MVP: impressão pelo navegador (`window.print`) em impressora térmica 80mm
  instalada no computador do caixa — já funciona para teste.
- Produção: **agente local** (programinha no PC da loja) que recebe pedidos do
  backend e imprime automaticamente na térmica (USB/rede, padrão ESC/POS),
  sem ninguém clicar. Impressora térmica 80mm *(estimativa)* R$ 400–900.

## Fases sugeridas
1. **Fase 1 — Uso interno**: backend + login + PDV/balcão + cardápio digital
   com Pix + impressão automática. (Maior retorno, sem depender de terceiros.)
2. **Fase 2 — WhatsApp**: bot oficial + status automático do pedido.
3. **Fase 3 — Apps de delivery**: iFood via API oficial; 99Food/Keeta via
   agregador ou API se disponível.
4. **Fase 4 — Gestão avançada**: CMV real com custos de compra, fluxo de
   caixa, DRE simples, fidelidade/cupons, relatórios por período.

## O que este MVP já prova
Telas e fluxo completos (dashboard, fila unificada, PDV, cardápio digital,
estoque, insumos com baixa automática pela ficha técnica, financeiro e
simulador do bot) para o Renato validar a operação antes de investir nas
integrações.

## Contador de compras por cliente (1ª, 2ª, 3ª compra...) — e o iFood

O app já tem cadastro de clientes, contador de compras, selo no pedido/KDS/
comanda ("1ª compra · cliente novo", "2ª", "3ª", "Cliente fiel · X compras")
e tela de clientes com ranking e histórico. A identificação é por **telefone**
(balcão, cardápio digital, WhatsApp) ou pelo **identificador do cliente no
app de delivery**. A pergunta do Renato: dá para pegar isso também no iFood
ao implementar a API? Resposta honesta:

- **Sim, em grande parte.** Na API oficial de pedidos do iFood, cada pedido
  traz os dados do cliente que a plataforma disponibiliza para a loja
  (em geral nome e um identificador do cliente; telefone e endereço de
  entrega conforme o tipo de entrega — própria ou do iFood — e as
  permissões da integração). Com um identificador estável por cliente,
  o nosso backend conta quantos pedidos aquela pessoa já fez **na nossa
  loja pelo iFood** e mostra o selo de 1ª/2ª/3ª compra igual aos outros canais.
- **Limitações reais, sem promessa indevida:**
  - O iFood pode **mascarar o telefone** (número intermediário/anonimizado)
    e limitar dados pessoais por privacidade. Nem sempre vem o telefone
    real do cliente.
  - Sem telefone real, o cruzamento "mesma pessoa no iFood e no balcão"
    **não é garantido**: tratamos como clientes separados (um identificado
    pelo app, outro pelo telefone) e só unificamos quando houver um dado
    comum confiável (ex.: telefone informado no cardápio digital/WhatsApp).
  - O contador nasce **quando a integração entra no ar**: pedidos antigos
    do iFood (antes da API) não vêm retroativamente pela API de pedidos.
    Dá para lançar um histórico inicial manual, se a loja tiver esse registro.
  - **LGPD**: guardar nome/telefone/endereço exige finalidade clara,
    política de privacidade, controle de acesso e retenção adequada;
    marketing para o cliente (ex.: cupom de 2ª compra) precisa de base
    legal/consentimento conforme o canal.
- O mesmo raciocínio vale para 99Food/Keeta **se** houver API/agregador que
  entregue identificador do cliente; isso precisa ser confirmado com cada
  plataforma/agregador na implantação — não assumir.
- Na prática: primeira compra detectada → a equipe capricha e oferece cupom
  de segunda compra; cliente fiel → reconhecimento e fidelidade. O sistema
  já está pronto para receber esses identificadores quando a API ligar.
