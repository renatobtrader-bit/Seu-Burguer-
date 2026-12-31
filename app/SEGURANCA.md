# Segurança digital do Seu Burguer 🔒

Guia simples para o Renato. Auditoria feita em 30/12/2026 no site e no app (MVP).

## Resumo da auditoria

**Boa notícia:** não há senhas, chaves de API nem segredos no código nem no GitHub. O repositório é público, mas só contém código e textos do cardápio — nada que dê acesso às contas.

### Achados e correções feitas agora
- **XSS (injeção de código por texto digitado):** alguns campos editáveis (nome de produto/insumo, descrição) eram exibidos sem escape. Corrigido: agora todo texto de usuário é escapado antes de ir para a tela.
- **Biblioteca externa (Chart.js via CDN):** adicionada verificação de integridade (SRI) — se o arquivo for adulterado na origem, o navegador recusa carregar.
- **Links externos:** já usavam `rel="noopener"`; mantido e conferido.
- **Login atual é simulado** (qualquer senha entra) — é só demonstração, **não protege nada**. Não usar com dados reais.

### Riscos atuais (enquanto é demonstração)
- Dados ficam no **localStorage do navegador**: quem tem acesso ao computador/celular vê tudo. Não cadastre clientes reais nem valores reais na demo.
- **Repositório público:** qualquer pessoa vê o código e os preços. Nunca coloque senha, chave ou dado de cliente no GitHub.
- Sem backup automático: limpar o navegador apaga a demo.

## Checklist obrigatório ANTES de ir ao ar (live)

### Acesso e contas
- [ ] Login real com senha forte (hash no servidor) + **2FA** para administrador
- [ ] Permissões por perfil: caixa, cozinha, atendimento e admin veem só o que precisam
- [ ] Senhas únicas e longas + 2FA em **todas** as contas: GitHub, iFood, 99Food, Keeta, Meta/Instagram, Google, gateway de pagamento e hospedagem
- [ ] Gerenciador de senhas para a equipe; nunca compartilhar senha por WhatsApp
- [ ] Acesso ao servidor só por **chave SSH**, senha de root desativada, firewall ativo

### Sistema
- [ ] **HTTPS** em tudo (certificado válido, redirecionar HTTP)
- [ ] Headers de segurança (CSP, HSTS, X-Content-Type-Options, frame-ancestors)
- [ ] **Rate limit** e bloqueio após tentativas de login erradas; captcha no cardápio digital se houver abuso
- [ ] Validação de todos os campos no servidor (não confiar só no navegador)
- [ ] Segredos (chaves de API, tokens) só em variáveis de ambiente no servidor, nunca no código
- [ ] **Nunca guardar número de cartão** — pagamento só pelo gateway (Pix/cartão via Mercado Pago/Asaas etc.)
- [ ] Webhooks (gateway, iFood, WhatsApp) com **assinatura verificada**
- [ ] Atualizações do servidor e das bibliotecas em dia
- [ ] Logs de acesso e de alterações (quem fez o quê), sem registrar senhas/dados sensíveis

### Dados e LGPD
- [ ] Coletar só o necessário do cliente (nome, telefone, endereço)
- [ ] Aviso de privacidade no cardápio digital; consentimento para marketing/cupom
- [ ] Cliente pode pedir exclusão dos dados; definir quem é o responsável (Renato)
- [ ] **Backup diário automático** do banco, guardado fora do servidor, e teste de restauração

## Se algo der errado (plano de resposta)
1. Trocar imediatamente as senhas das contas afetadas e ativar/revisar o 2FA.
2. Tirar o sistema do ar se houver vazamento em andamento.
3. Avisar os clientes afetados com transparência (LGPD: comunicar incidente relevante à ANPD e aos titulares).
4. Restaurar do backup limpo e revisar como entrou antes de religar.
5. Me chamar na hora — a gente resolve junto.

## Regra de ouro
Preço e cardápio podem ser públicos. **Senha, chave de API e dado de cliente, nunca.** Na dúvida, pergunta antes de compartilhar.

---

## Atualização 31/12/2026 — checklists, SaaS multi-empresas e anti-burla

### O que foi fechado na demonstração
- **XSS**: auditoria de todo texto de usuário/importado exibido em tela;
  nomes de produto que ainda iam sem escape em tabelas/comandas foram
  corrigidos. Sem `eval`/`document.write`. Toast usa `textContent`.
- **PIN não exposto**: campos de PIN (usuário, totem, monitor TV) viraram
  `type=password`; PIN de funcionário não aparece em lista nem relatório.
- **Limite de tentativas**: 5 erros de login ou de PIN de autorização
  bloqueiam por 5 minutos (por conta), com registro na auditoria.
- **Sessão com expiração**: login vale 12 horas; sessão antiga/expirada
  volta para a tela de login.
- **Isolamento entre empresas (demo)**: cada empresa numa chave separada;
  usuário de uma empresa não existe na outra; troca só pelo painel do
  dono da plataforma, com auditoria e faixa "modo suporte".
- **Assinatura vencida/bloqueada**: modo somente leitura de verdade na
  demo — vender no PDV/totem/QR/cardápio e executar checklist são
  bloqueados com aviso e registro; regularizar o plano libera.
- **Permissões por cargo** testadas (montador/garçom sem financeiro,
  gerente sem painel SaaS, caixa não autoriza sangria etc.) e tentativas
  negadas (login, PIN, tela fora do plano) ficam na auditoria.
- Testes automatizados de segurança cobrindo esses casos (24 verificações)
  + regressões de checklists/SaaS.

### Honestidade: o que a demo NÃO consegue impedir
A demonstração é um **arquivo local**: quem tem o arquivo pode copiar,
abrir o código e mexer nos dados do próprio navegador. **Ofuscação não é
segurança** e não prometemos isso. A proteção real contra uso sem pagar
vem da **versão live com backend**: o valor (dados, integrações,
atualizações, suporte) mora no servidor, e a assinatura é validada lá —
copiar a tela não copia o serviço.

### Desenho anti-pirataria/anti-burla da versão live
- **Autenticação no servidor**: senha com hash forte (argon2id/bcrypt),
  2FA para dono/gerente, sessão curta com refresh rotativo, bloqueio
  progressivo e rate limit por IP + conta, captcha em abuso.
- **Autorização no backend, nunca no navegador**: toda requisição confere
  usuário, cargo e `empresa_id`; isolamento com Row Level Security no
  banco. Esconder botão na tela é só usabilidade, não é a barreira.
- **Licença/assinatura no servidor**: status conferido a cada sessão e
  nas ações críticas; inadimplência entra em régua automática (aviso →
  somente leitura → bloqueio), com webhook de pagamento assinado
  reativando na hora. Sem "chave de ativação" copiável: a conta é a licença.
- **Limites do plano na API** (usuários, mesas, módulos, volume), não só
  na interface — burlar a tela não libera módulo.
- **Transporte e navegador**: HTTPS com HSTS, CSP, X-Content-Type-Options,
  frame-ancestors, cookies HttpOnly/Secure/SameSite e proteção CSRF.
- **Webhooks assinados** (gateway, iFood, WhatsApp) com verificação de
  assinatura e idempotência; segredos só em variáveis de ambiente/cofre.
- **Backup** diário fora do servidor com restauração testada; logs de
  acesso e auditoria imutável; monitoramento e alerta de anomalia
  (muitos logins, exportação em massa, troca de empresa).
- **LGPD**: contrato de tratamento com cada restaurante, privacidade,
  exportação/exclusão de dados, retenção definida e plano de resposta a
  incidente (acima).
- **Termos de uso** claros: licença por empresa/CNPJ, proibição de
  compartilhar acesso entre empresas, suspensão por inadimplência e
  propriedade intelectual do sistema.
