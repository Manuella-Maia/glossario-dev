# Testes

Executar com `npm test`.

| Arquivo | O que verifica |
|---|---|
| `busca.test.ts` | Acentos, maiúsculas e termo inexistente |
| `dados.test.ts` | Campos preenchidos e ids sem repetição |
| `html.test.ts` | Tratamento de caracteres HTML |

## Impacto
Evitam publicar termos incompletos ou quebrar a busca.

## Ainda não coberto
Telas, navegação e aparência. Esses pontos são conferidos manualmente.