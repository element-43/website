# Element 43 Website

The portfolio site for Element 43 Consulting Limited.

Built with [Vite](https://vite.dev/), [React](https://react.dev/), [zustand](https://zustand.docs.pmnd.rs/) and [styled-components](https://styled-components.com/), and deployed to GitHub Pages.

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

The committed `.env.development` file holds the defaults for the dev server, so nothing is needed to run
locally. `.env.example` documents what each variable is for; override any of them with a `.env` file, which is
not committed. Production builds take their values from the environment, falling back to the defaults in
`vite.config.ts`.

| Variable           | Description                                                                                 |
| ------------------ | ------------------------------------------------------------------------------------------- |
| `PORT`             | The port the dev server listens on.                                                         |
| `VITE_BASE_URL`    | The base path the site is served from. Use `/<repo-name>/` for a GitHub Pages project site. |
| `VITE_DESCRIPTION` | The meta description, used in the HTML shell and as each page's default.                    |
| `VITE_LOG_LEVEL`   | One of `debug`, `info`, `warn`, `error` or `silent`.                                        |
| `VITE_TITLE`       | The site name, used in the HTML shell and in every page title.                              |

### 3. Running locally

```shell
pnpm dev
```

Then open `http://localhost:8080`.

## Scripts

| Script               | Description                                                            |
| -------------------- | ---------------------------------------------------------------------- |
| `pnpm check`         | Runs the formatting check, the linter, the type checker and the tests. |
| `pnpm build`         | Builds the production bundle to `dist`.                                |
| `pnpm dev`           | Starts the dev server.                                                 |
| `pnpm format`        | Rewrites files with Prettier.                                          |
| `pnpm format:check`  | Checks formatting without writing.                                     |
| `pnpm lint`          | Lints with ESLint.                                                     |
| `pnpm preview`       | Serves the built bundle.                                               |
| `pnpm test`          | Runs the test suite once.                                              |
| `pnpm test:coverage` | Runs the suite with coverage.                                          |
| `pnpm test:watch`    | Runs the suite in watch mode.                                          |
| `pnpm typecheck`     | Type-checks without emitting.                                          |

## Content

Everything the site says about the business lives in JSON under [`src/content/data`](src/content/data), and is
bundled at build time — there is no CMS and no runtime fetch. Edit the JSON, and the pages follow.

| File               | Feeds                                                                      |
| ------------------ | -------------------------------------------------------------------------- |
| `company.json`     | The company name, tagline, headline, intro, availability and social links. |
| `team.json`        | The team page, including each member's avatar and skills.                  |
| `services.json`    | The services page, and the summary list on the home page.                  |
| `clients.json`     | The clients page. An empty array hides the teaser on the home page.        |
| `engagements.json` | The "ways to work together" cards on the services page.                    |
| `principles.json`  | The "how we work" list on the about page.                                  |

Each file is typed by a matching interface in [`src/content/types`](src/content/types), so a wrong shape is a
build error rather than a blank page.

### Adding a client

Append an object to `clients.json`:

```json
{
  "delivered": "Replaced a spreadsheet with a routing API.",
  "description": "A haulier moving pallets around the Midlands.",
  "id": "acme-logistics",
  "logo": "logos/acme-logistics.svg",
  "name": "Acme Logistics",
  "sector": "Logistics",
  "url": "https://example.com"
}
```

`description` says who the client is; `delivered` says what we built for them. They render as a full-width
row, the logo on the left and the text on the right.

Logos go in `public/logos`. Many brands only publish a light mark made for a dark header — set
`"logoBackground": "dark"` and the card sits it on a dark plate, rather than recolouring somebody else's
trademark to suit ours.

`url` and `logo` are both optional. A logo lives in `public/logos` and is referenced relative to `public`
with no leading slash, the same convention as team avatars; a client without one simply has no logo frame.

A client who cannot be named publicly is listed by sector instead — add `"anonymous": true` and the name, the
logo, the description and the link are all withheld, so it is safe to keep the real ones in the file for your
own reference. The description goes too, because it would identify them as surely as the name does; only the
sector and what was built remain.

### Adding a team member

Drop their photo in `public/avatars` and point `avatar` at it, relative to `public` and with no leading slash
(`avatars/their_name.jpg`) so it still resolves if the site ever moves to a sub-path. A square image is
expected; it is cropped to a square either way. The photo is covered by a grid of pixels that are picked away
to reveal it when the card scrolls into view.

`name`, `role`, `avatar`, `bio`, `preferredOs`, `skills` and `social` are required. `focus` (what they most
enjoy working on, shown as the strapline under their name) and `freeTime` are optional, and their labels are
left out entirely when they are absent rather than rendering empty.

## Project structure

```
src/
├── <feature>/         a slice of the site: about, clients, contact, content, easter-eggs, home,
│                       not-found, services, team
│   ├── components/
│   ├── constants/
│   ├── data/
│   ├── pages/
│   ├── slices/
│   ├── types/
│   └── utilities/
└── platform/          cross-cutting code: the design system, the store, routing and the app containers

test/
├── setup.ts           registers the jest-dom matchers and stubs `matchMedia`
└── utilities/         helpers shared by the test suite, imported as `@@test/utilities`
```

The conventions each unit follows are in [AGENTS.md](AGENTS.md); the commit and pull request process is in
[CONTRIBUTING.md](CONTRIBUTING.md).

## Deployment

Pushing to `main` runs the `Deployment` workflow, which builds the site and publishes `dist` to GitHub Pages.

The site is a single-page app, so the build also writes `dist/404.html` — GitHub Pages serves it for unknown
paths, which is what makes a deep link such as `/portfolio` resolve on a cold load.

`Deploy` passes `VITE_TITLE`, `VITE_DESCRIPTION` and `VITE_LOG_LEVEL` from GitHub repository variables. Set
them under _Settings → Secrets and variables → Actions → Variables_. An unset variable arrives as an empty
string, so the `html-env-fallbacks` plugin in `vite.config.ts` supplies the title and description instead of
letting the deployed page ship blank ones.

If the site is ever served from a project sub-path rather than a custom domain, set `VITE_BASE_URL` to
`/<repo-name>/`.

## Easter eggs

- Press `` ` `` anywhere for a terminal. `/help` lists what it knows.
- The Konami code (↑ ↑ ↓ ↓ ← → ← → B A) starts a game of asteroids. So does `/asteroids`.
- `/roll` does a barrel roll.
