# static-site-boilerplate-vite

A [Vite](https://vite.dev/) starter kit for static site development.

## Features

- [Vite](https://vite.dev/) for build and dev server
- [ESLint](https://eslint.org/) / [Stylelint](https://stylelint.io/) / [Prettier](https://prettier.io/) for linting and formatting
- [Lefthook](https://github.com/evilmartians/lefthook) for pre-commit linting
- [GitHub Actions](https://github.com/features/actions) for linting and building on pull requests and pushes to `main`

## Requirements

- [mise](https://mise.jdx.dev/)

## Setup

```bash
# Install Node.js and pnpm
mise install

# Install dependencies
pnpm i

# Set up Git hooks
pnpm exec lefthook install
```

## Commands

| Command        | Description               |
| -------------- | ------------------------- |
| `pnpm dev`     | Start dev server          |
| `pnpm build`   | Production build          |
| `pnpm preview` | Preview build output      |
| `pnpm lint`    | Run linters               |
| `pnpm fix`     | Run linters with auto-fix |

## Adding a page

1. Create the HTML file in `src/` (e.g. `src/contact.html`).
2. Add its entry script in `src/js/pages/` and its styles in `src/styles/pages/`, following the existing pages.
3. Add the HTML file to `build.rollupOptions.input` in `vite.config.js`. Pages not listed there are left out of the build.

## Recommended IDE

[Visual Studio Code](https://code.visualstudio.com/) or its forks (e.g. [Cursor](https://www.cursor.com/))

## License

[MIT](./LICENSE)
