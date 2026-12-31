# Plano SaaS multi-empresas — vender o sistema para outros restaurantes

Pedido do Renato em 31/12/2026. Este documento separa o que já está
**demonstrado no app** do que exige **backend** para vender de verdade.

## O que a demonstração já mostra

- **Empresa (tenant)**: Seu Burguer é a empresa 1 (dados preservados);
  Pizzaria Demo é uma empresa de exemplo em teste. Cada empresa guarda os
  dados numa chave separada do navegador — cardápio, pedidos, estoque,
  usuários, caixa e financeiro não se misturam. Trocar de empresa recarrega
  o app na chave da outra.
- **White-label básico**: nome, cidade, CNPJ, slogan e cores próprias,
  refletindo em login, menu, totem, QR da mesa, cardápio digital e monitor TV.
- **Planos**: Essencial (R$ 79,90/mês), Profissional (R$ 149,90) e Premium
  (R$ 249,90), com limites de usuários/mesas, canais e módulos liberados
  (ex.: DRE só no Premium; rotas/monitor/importação fora do Essencial).
  Limite atingido bloqueia criar usuário/mesa e sugere upgrade.
- **Assinatura da empresa**: plano atual, status (ativa, teste,
  inadimplente, bloqueada), vencimento, uso x limites e troca de plano
  (simulada). Vencida/bloqueada gera aviso e modo somente leitura.
- **Painel do dono do SaaS** (Renato): MRR, empresas, ativas/teste/vencendo,
  criar empresa (teste de 14 dias, com dono e PIN), trocar plano,
  bloquear/desbloquear e **entrar como empresa para suporte**, com registro
  na auditoria da plataforma e faixa "modo suporte" na empresa acessada.

## Arquitetura para vender de verdade (backend)

1. **Banco multi-tenant**: `empresa_id` em TODAS as tabelas (pedidos,
   produtos, insumos, usuários, caixa, contas...). Isolamento reforçado
   com Row Level Security (PostgreSQL) ou equivalente: a sessão carrega o
   `empresa_id` e o banco recusa qualquer linha de outra empresa, mesmo se
   a aplicação errar. Índices compostos `(empresa_id, ...)`.
2. **Autenticação real**: senha com hash (argon2/bcrypt), sessão/JWT com
   `empresa_id` + cargo, 2FA para dono/gerente, recuperação de senha,
   rate-limit de login. PIN continua só para ações rápidas no PDV.
3. **Papéis em dois níveis**: dono da plataforma (Renato) acima das
   empresas; dentro de cada empresa, a hierarquia atual (Super Admin da
   empresa, gerente, caixa, montador, garçom, entregador, freelancer).
   Impersonação de suporte com consentimento, prazo curto e auditoria
   imutável dos dois lados.
4. **Cobrança recorrente**: gateway com assinatura (ex.: Asaas, Mercado
   Pago, Stripe, Pagar.me) — Pix, cartão e boleto; webhook confirma
   pagamento e renova vencimento; régua de inadimplência (aviso → somente
   leitura → bloqueio) automática; nota fiscal de serviço conforme o
   município/CNPJ do Renato.
5. **Planos no servidor**: limites e módulos conferidos na API (não só na
   tela), contadores de uso por empresa (usuários, mesas, pedidos/mês).
6. **Infra**: VPS no Brasil (começa ~R$ 30–60/mês), domínio com
   subdomínio por empresa (`pizzariadoze.seusistema.com.br`) ou caminho,
   HTTPS, backup diário com restauração testada, logs e monitoramento.
   Crescer: banco gerenciado e fila para webhooks (iFood/WhatsApp).
7. **Integrações por empresa**: credenciais de iFood/99Food/Keeta,
   WhatsApp Business e gateway de pagamento guardadas cifradas por
   empresa, nunca no código.
8. **LGPD**: Renato vira operador dos dados dos restaurantes (clientes
   finais deles); contrato de tratamento, política de privacidade,
   exportação/exclusão de dados por empresa, registro de acesso e
   retenção definida. Dados de cartão nunca no nosso banco (gateway).
9. **Onboarding**: cadastro self-service com teste de 14 dias, importação
   de cardápio (XML/planilha já demonstrada), modelos de checklist e
   receituário de exemplo, e-mail/WhatsApp de boas-vindas.

## Custos estimados (ordem de grandeza, reconfirmar)

- Começo (Fase 1 live do Seu Burguer, já orçada): VPS R$ 30–44/mês +
  domínio ~R$ 40/ano + taxas do gateway por venda/assinatura.
- Com clientes pagantes: VPS maior/banco gerenciado R$ 100–300/mês,
  e-mail transacional e monitoramento — dilui rápido: 10 clientes no
  Profissional = ~R$ 1.499/mês de MRR.
- Suporte e homologações (iFood/WhatsApp) são o custo maior no início:
  tempo, não servidor.

## Ordem sugerida

1. Fase 1 live só do Seu Burguer (backend single-tenant já com
   `empresa_id` desde o dia 1 — custa quase nada e evita retrabalho).
2. Painel da plataforma + cobrança recorrente + onboarding de teste.
3. Piloto com 1–2 restaurantes conhecidos, preço de fundador.
4. Abrir para venda com página de planos e contrato simples.

## Anti-pirataria / anti-burla (resumo)

A demonstração local não impede cópia do arquivo — e ofuscação não é
segurança. A proteção real é o serviço morar no servidor: autenticação
com hash forte + 2FA, autorização e isolamento por `empresa_id` no
backend (RLS), assinatura validada no servidor com régua de
inadimplência e bloqueio, limites do plano conferidos na API, rate
limiting, HTTPS/HSTS e headers, CSRF, webhooks assinados, backup,
monitoramento/auditoria e termos de uso por empresa/CNPJ. Detalhamento
em `SEGURANCA.md` (atualização de 31/12/2026).
