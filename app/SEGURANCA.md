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
