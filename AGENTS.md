# Projeto

Este projeto usa Next.js com App Router, React e CSS global.

## Convenções

- Preserve a simplicidade da implementação.
- Use as convenções do App Router.
- Mantenha interfaces responsivas e acessíveis.
- Use português do Brasil para textos e metadados voltados ao usuário.
- Use Node.js 20.9 ou superior.

## Comandos

- `npm run dev`: inicia o servidor de desenvolvimento.
- `npm run build`: cria a versão de produção.
- `npm start`: executa a versão de produção.
- `npm run db:up`: inicia o banco de dados Postgres no Docker.
- `npm run db:down`: para o banco de dados.

## Testes

- Toda rota precisa de um teste E2E, que acessa o servidor e o banco de dados de verdade.
- Os testes E2E ficam em `test/e2e/*.test.ts` e rodam com `npm run test`.
