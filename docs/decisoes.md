# Como foi criado e decisões

O projeto surgiu para reunir termos técnicos usados nos estudos. Foi desenvolvido em etapas, com apoio de IA: estrutura de pastas, configuração, código, testes, interface e conteúdo.

| Decisão | Motivo | Impacto |
|---|---|---|
| TypeScript sem framework | Facilitar o aprendizado | Menos dependências, mas as telas são montadas manualmente |
| Dados em JSON | Não exigir banco de dados | Simples de editar, mas cada mudança exige novo deploy |
| Um arquivo por categoria | Organizar o conteúdo | Nova categoria precisa ser importada em `dados.ts` |
| Rotas com `#` | Evitar erro 404 ao atualizar | O endereço fica com `#` |
| Bootstrap | Agilizar o layout | CSS maior, com classes que não são usadas |
| Vite e Vitest | Mesma configuração para build e testes | Ambiente mais simples |
| `tsc --noEmit` | Apenas conferir os tipos | Não gera cópias `.js` junto dos `.ts` |