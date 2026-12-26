# 📘 DevGlossary

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?logo=bootstrap&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-5-6E9F18?logo=vitest&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)
![Status](https://img.shields.io/badge/status-em%20desenvolvimento-yellow)

Glossário técnico para estudantes de TI consultarem e revisarem conceitos de forma rápida e didática.

## 🎯 Proposta

Reunir em um só lugar os termos estudados, organizados por categorias, com definições, analogias do cotidiano e exemplos de código. O código é propositalmente simples, para que iniciantes consigam entender e contribuir.

## ✨ Funcionalidades

- Grupos de estudo organizados por categoria
- Busca por grupo ou termo, ignorando acentos e maiúsculas
- Verbetes com definição, analogia, exemplo e imagem opcional
- Layout responsivo, com animações de resposta ao usuário
- Conteúdo em arquivos JSON, sem banco de dados

## 🛠️ Tecnologias

| Tecnologia | Uso |
|---|---|
| TypeScript | Linguagem do projeto |
| Vite | Servidor local e build |
| Bootstrap e Bootstrap Icons | Layout e ícones |
| Vitest | Testes unitários |
| Vercel | Hospedagem |

## 📁 Estrutura de pastas

```text
glossario/
├── data/
│   ├── categorias.json   # lista de grupos
│   └── source/           # termos, um arquivo por grupo
├── public/               # favicon e imagens
├── src/
│   ├── components/       # cards e campo de busca
│   ├── pages/            # telas: início, categoria e sobre
│   ├── services/         # leitura dos dados
│   ├── styles/           # CSS do projeto
│   ├── utils/            # busca e tratamento de texto
│   ├── main.ts           # inicialização e rotas
│   ├── types.ts          # formato dos dados
│   └── vite-env.d.ts     # tipos do Vite
├── tests/                # testes unitários
├── index.html
├── package.json
└── tsconfig.json
```

## 🚀 Como executar

É necessário ter o [Node.js](https://nodejs.org/) instalado.

```bash
git clone https://github.com/SEU-USUARIO/glossario.git
cd glossario
npm install
npm run dev
```

Acesse `http://localhost:5173`.

| Comando | O que faz |
|---|---|
| `npm run dev` | Inicia o servidor local |
| `npm test` | Executa os testes |
| `npm run build` | Verifica os tipos e gera a pasta `dist` |
| `npm run preview` | Mostra a versão de produção localmente |

## ✏️ Como adicionar um termo

Inclua um item no arquivo da categoria, em `data/source/`:

```json
{
  "id": "pilha",
  "termo": "Pilha",
  "resumo": "O último a entrar é o primeiro a sair",
  "tags": ["Filas e pilhas", "LIFO"],
  "definicao": "Estrutura em que se insere e remove apenas pelo topo.",
  "analogia": "Uma pilha de pratos.",
  "exemplo": "pilha.push(1);\npilha.pop();"
}
```

Os campos `id`, `termo` e `definicao` são obrigatórios.

Para criar uma **nova categoria**, adicione o arquivo em `data/source/`, registre-a em `data/categorias.json` e importe o arquivo em `src/services/dados.ts`.

## ☁️ Deploy na Vercel

1. Envie o projeto para o GitHub.
2. Na Vercel, importe o repositório.
3. Mantenha o preset **Vite** e clique em **Deploy**.

## 📄 Licença

Distribuído sob a licença MIT. Veja o arquivo [LICENSE](LICENSE).