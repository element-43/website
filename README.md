![Deployment](https://github.com/element-43/website/workflows/Deployment/badge.svg)

# Element 43 Website

The portfolio site for Element 43 Consulting Limited.

Built with [Vite](https://vite.dev/), [React](https://react.dev/), [zustand](https://zustand.docs.pmnd.rs/)
and [styled-components](https://styled-components.com/), and deployed to GitHub Pages.

#### Table of contents

- [Development](#development)
  - [1. Setting up the dev environment](#1-setting-up-the-dev-environment)
  - [2. Setting the environment variables](#2-setting-the-environment-variables)
  - [3. Running locally](#3-running-locally)
- [Scripts](#scripts)
- [Content](#content)
- [Project structure](#project-structure)
- [Deployment](#deployment)

## Development

### 1. Setting up the dev environment

Install [Node.js](https://nodejs.org/en/) 22 or later and [pnpm](https://pnpm.io/):

```shell
corepack enable pnpm
```

Install the dependencies:

```shell
pnpm install
```

### 2. Setting the environment variables

Copy `.env.example` into a `.env` file:

```shell
cp -n .env.example .env
```

| Variable         | Default | Description                                                                                 |
| ---------------- | ------- | ------------------------------------------------------------------------------------------- |
| `PORT`           | `8080`  | The port the dev server listens on.                                                         |
| `VITE_BASE_URL`  | `/`     | The base path the site is served from. Use `/<repo-name>/` for a GitHub Pages project site. |
| `VITE_LOG_LEVEL` | `error` | One of `debug`, `info`, `warn`, `error` or `silent`.                                        |

### 3. Running locally

```shell
pnpm dev
```

Then open `http://localhost:8080`.

## Scripts

| Script               | Description                                               |
| -------------------- | --------------------------------------------------------- |
| `pnpm build`         | Type-checks, then builds the production bundle to `dist`. |
| `pnpm dev`           | Starts the dev server.                                    |
| `pnpm lint`          | Lints with ESLint.                                        |
| `pnpm lint:fix`      | Lints and applies the fixable rules.                      |
| `pnpm prettier`      | Checks formatting.                                        |
| `pnpm prettier:fix`  | Rewrites files with Prettier.                             |
| `pnpm preview`       | Serves the built bundle.                                  |
| `pnpm test`          | Runs the test suite once.                                 |
| `pnpm test:coverage` | Runs the suite with coverage.                             |
| `pnpm test:watch`    | Runs the suite in watch mode.                             |
| `pnpm types:check`   | Type-checks without emitting.                             |

## Content

Everything the site says about the business lives in JSON under [`src/content/data`](src/content/data), and is
bundled at build time — there is no CMS and no runtime fetch. Edit the JSON, and the pages follow.

| File               | Feeds                                                       |
| ------------------ | ----------------------------------------------------------- |
| `profile.json`     | The name, tagline, availability, location and social links. |
| `services.json`    | The "What I do" cards on the home page.                     |
| `projects.json`    | The portfolio page, and the "Recent work" list at home.     |
| `skills.json`      | The toolbox on the home and about pages.                    |
| `engagements.json` | The "Ways to work together" cards on the about page.        |
| `principles.json`  | The "How I work" list on the about page.                    |

Each file is typed by a matching interface in [`src/content/types`](src/content/types), so a wrong shape is a
build error rather than a blank page. Add a project by appending an object to `projects.json`; set `featured`
to `true` to lift it into the featured grid.

## Project structure

```
src/
├── <feature>/         a slice of the site: about, contact, content, easter-eggs, home, not-found, portfolio
│   ├── components/
│   ├── constants/
│   ├── data/
│   ├── pages/
│   ├── slices/
│   ├── types/
│   └── utilities/
├── platform/          cross-cutting code: the design system, the store, routing and the app containers
├── test-utilities/    helpers shared by the test suite
└── types/             the store's public types
```

The conventions each unit follows are in [AGENTS.md](AGENTS.md).

## Deployment

Pushing to `main` runs the `Deployment` workflow, which builds the site and publishes `dist` to GitHub Pages.

The site is a single-page app, so the build also writes `dist/404.html` — GitHub Pages serves it for unknown
paths, which is what makes a deep link such as `/portfolio` resolve on a cold load.

If the site is ever served from a project sub-path rather than a custom domain, set the `VITE_BASE_URL`
repository variable to `/<repo-name>/`.

## Easter eggs

- Press `` ` `` anywhere for a terminal. `/help` lists what it knows.
- The Konami code (↑ ↑ ↓ ↓ ← → ← → B A) starts a game of asteroids. So does `/asteroids`.
- `/roll` does a barrel roll.
