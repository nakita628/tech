# tech

A documentation site built with [Rspress](https://rspress.rs/).

Published at <https://nakita628.github.io/tech/>.

## Tech Stack

- Rspress
- TypeScript
- Markdown
- Bun

## Development

```bash
bun install
bun run dev      # http://localhost:3000/tech/
bun run build    # outputs to doc_build/
bun run preview
```

## Lint and Format

```bash
bun run check    # fmt:check + lint
bun run fix      # oxfmt + textlint --fix + markdownlint-cli2 --fix
```

| Script         | Tool              |
| -------------- | ----------------- |
| `fmt`          | oxfmt             |
| `lint:code`    | oxlint            |
| `lint:md`      | markdownlint-cli2 |
| `lint:text`    | textlint          |
| `lint:spell`   | cspell            |
| `lint:actions` | actionlint        |

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`.
It lints, builds and deploys `doc_build/` to GitHub Pages.
Set **Settings → Pages → Source** to **GitHub Actions** once.
