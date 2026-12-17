# Help Desk

Aplicação de gerenciamento de chamados de suporte, desenvolvida com JavaScript e Node.js.

O projeto permite criar, consultar, atualizar e excluir chamados, com validação de dados e testes automatizados.

## Funcionalidades

- Criar chamados com título e descrição.
- Consultar chamados pelo ID.
- Filtrar chamados por status.
- Fechar chamados.
- Atualizar prioridade (`low`, `normal`, `high`).
- Excluir chamados.
- Gerar identificadores sequenciais.
- Validar entradas e tratar erros.

## Tecnologias

- JavaScript (ES Modules)
- Node.js
- Node.js Test Runner (`node:test`)
- Git

Não utiliza dependências externas.

## Como executar

Requer Node.js instalado.

Execute a aplicação:

```bash
node app.mjs
```

Executar os testes automatizados:

```bash
node --test
```

## Estrutura

```text
help_desk/
├── app.mjs
├── tickets.mjs
├── tickets.test.mjs
└── README.md
```

- `app.mjs`: ponto de entrada e execução da aplicação.
- `tickets.mjs`: implementação das operações de gerenciamento de chamados.
- `tickets.test.mjs`: testes automatizados das funcionalidades.

## Armazenamento

Atualmente, os chamados são armazenados em memória, utilizando um array JavaScript. Os dados são perdidos quando o processo é encerrado.

O projeto está em desenvolvimento.