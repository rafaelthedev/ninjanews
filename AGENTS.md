<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Convenção de commits

As mensagens de commit devem seguir o padrão [Conventional Commits](https://www.conventionalcommits.org/pt-br/), no formato `tipo: descrição`. Exemplos de tipos:

- `feat:` nova funcionalidade
- `fix:` correção de bug
- `docs:` documentação
- `style:` formatação, sem mudança de comportamento
- `refactor:` reorganização de código, sem nova funcionalidade nem correção
- `test:` testes
- `chore:` manutenção, dependências e configuração

## Verificações antes do commit

- `npm run format`: formata os arquivos com o Prettier (`npm run format:check` só verifica)
- `npm run lint`: verifica o código com o ESLint

O hook de pre-commit (Husky + lint-staged) roda `eslint --fix` e `prettier --write` nos arquivos em stage. O que tem correção automática entra corrigido no commit; erros restantes do ESLint ou de sintaxe bloqueiam o commit (avisos não bloqueiam, como no `npm run lint`). A configuração fica em `.husky/pre-commit` e na chave `lint-staged` do `package.json`.

## Fluxo de trabalho (GitHub Flow)

1. Criar uma branch nova a partir da `main` atualizada.
2. Fazer as alterações, commitar e abrir um Pull Request.
3. O merge é feito pelo responsável pelo repositório.
4. Depois de confirmado o merge, apagar a branch local e a remota.

## Memória do projeto

Quando o usuário pedir para "salvar na memória", registrar a informação neste arquivo (`AGENTS.md`), fora dos blocos gerados pelo Next.js.
