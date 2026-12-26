# Regras de negócio

## Conteúdo
- O `id` da categoria é igual ao nome do arquivo em `data/source/`.
- Todo termo tem `id`, `termo` e `definicao`.
- O `id` do termo não se repete dentro da categoria.
- `resumo`, `tags`, `analogia`, `exemplo` e `imagem` são opcionais.
- A numeração dos termos segue a ordem no arquivo.

## Comportamento
- A busca ignora acentos e maiúsculas.
- Na página inicial, procura no nome e nos conceitos do grupo, no termo e na definição.
- Dentro do grupo, procura no termo e na definição.
- Cada card mostra até 5 conceitos.
- A quantidade de termos é calculada automaticamente.
- Um endereço desconhecido leva à página inicial.