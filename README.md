# Pronto — Gerenciador de Projetos Pessoais

O Pronto organiza projetos de programação e de estudo. Você pode cadastrar um projeto com nome, horas estimadas, status e prioridade, acompanhar o quadro por status e marcar, desmarcar ou excluir projetos na página **Cadastro**.

Projeto da N2 de Programação Web II, s4 de Análise e Desenvolvimento de Sistemas no IFCE.

## Integrantes

- Richard Gabriel Vasconcelos Martins
- Murilo Soares Maciel

## Como rodar

Use Node.js **22.12 ou superior**. Na raiz do projeto, instale as dependências:

```bash
npm ci
```

Abra dois terminais na mesma pasta:

| Terminal | Comando | Endereço |
| --- | --- | --- |
| 1 — API | `npm run api` | `http://localhost:3001/projetos` |
| 2 — Aplicação | `npm run dev` | Endereço mostrado pelo Vite, normalmente `http://localhost:5173` |

O JSON Server consulta e grava os projetos em `db.json`. Com a API rodando, cadastre um projeto de teste, altere a sua prioridade e recarregue a página. Depois, exclua o projeto de teste e recarregue de novo para confirmar a exclusão.

Para testar os erros, carregue a lista e desligue só a API com `Ctrl + C`. Sem recarregar a página, tente alterar a prioridade e excluir um projeto. Cada ação mostra sua mensagem de erro abaixo do item.

## Como instalar o app

1. Mantenha a API rodando com `npm run api`.
2. Em outro terminal, execute `npm run build`. O build gera `dist/manifest.webmanifest` e `dist/sw.js`.
3. Rode `npm run preview` e abra o endereço exibido, normalmente `http://localhost:4173`, no Chrome ou Edge.
4. Clique no ícone de instalação na barra de endereço ou procure **Instalar Pronto** no menu do navegador.

O service worker guarda os arquivos da interface. Listar, criar, atualizar e excluir projetos exige que a API esteja acessível, inclusive ao abrir o app instalado.

## Organização da Etapa 4

- `src/services/projetosService.js` reúne as requisições de listar (`GET`), criar (`POST`), atualizar (`PUT`) e excluir (`DELETE`).
- `src/Rotas.jsx` entrega o serviço por props para as páginas Cadastro e Início. O formulário e os botões chamam o serviço a partir de `src/pages/Cadastro.jsx`.
- `vite.config.js` configura o manifest, os ícones do app e a geração do service worker.
