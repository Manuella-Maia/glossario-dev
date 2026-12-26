# Segurança

O site não tem login, banco de dados nem coleta de dados em formulários, o que reduz os riscos.

| Risco | Situação | Cuidado |
|---|---|---|
| XSS pelo uso de `innerHTML` | Textos dos termos passam por `escapar` | Usar `escapar` em todo texto novo |
| Campos `id`, `cor` e `icone` sem tratamento | Risco baixo, vêm do próprio projeto | Revisar alterações em `categorias.json` |
| Contribuição maliciosa | Possível via pull request | Revisar antes de aceitar |
| Dependências vulneráveis | Podem surgir com o tempo | Rodar `npm audit` periodicamente |
| Exposição de segredos | O projeto não usa chaves | Nunca colocar senhas no código ou em variáveis `VITE_` |
| Cabeçalhos de segurança | Sem política de conteúdo (CSP) própria | Configurar em `vercel.json` |
| Fontes externas | O navegador acessa o Google Fonts | Hospedar as fontes no projeto, se a privacidade for prioridade |