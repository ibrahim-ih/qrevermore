# Contributing to QRevermore

Thanks for helping. QRevermore is a small open-source project: clear issues and focused pull
requests are the best way to get a change in.

## Before you start

- **A bug**: open an issue with the [bug template](https://github.com/ibrahim-ih/qrevermore/issues/new?template=bug.yml):
  what happened, the steps, your browser and device. For a code that won't scan, add the phone,
  the scanning app and the printed size.
- **An idea**: open an issue with the [feature template](https://github.com/ibrahim-ih/qrevermore/issues/new?template=feature.yml)
  before writing code, so we can agree on the approach.
- **A security issue**: never in a public issue. See [SECURITY.md](SECURITY.md).

## Set up

```bash
nvm use && corepack enable && pnpm install   # or: fnm use
cp .env.example .env
pnpm dev                                     # http://localhost:3000
```

Before opening a pull request, run what CI runs:

```bash
pnpm lint && pnpm typecheck && pnpm test && pnpm i18n:check
pnpm build && pnpm js-budget && pnpm test:e2e
```

## Pull requests

- Branch from `develop` as `feature/<issue>-<slug>` (or `fix/<issue>-<slug>`), and open the pull
  request against `develop`.
- Commits and the PR title follow [Conventional Commits](https://www.conventionalcommits.org/):
  `feat(web): …`, `fix(qr): …`, `docs: …`. A Git hook checks them.
- Fill in the pull request template: what changed, `Closes #<issue>`, how to test, and a
  screenshot for UI changes.
- Keep it focused: one issue per pull request.

## Guidelines

- **Privacy first**: what people type stays on their device. A change that sends content to a
  server needs an issue and a discussion first.
- **Every language**: user-facing text goes in `apps/web/messages/*.json`, in all six languages
  (`en.json` is the source). Check right-to-left layouts on `/ar`; use logical Tailwind
  utilities (`ms-*`, `pe-*`, `start-*`).
- **Codes must scan**: a new shape, color or layout comes with a round-trip test that decodes the
  rendered code (see `packages/qr/test`).
- **Accessible**: keyboard-usable, labelled controls, no axe violations (`e2e/a11y.spec.ts`).
- **Light**: the landing pages stay under the JavaScript budget (`pnpm js-budget`); load heavy
  parts on demand with `dynamic()`.

By contributing, you agree that your contribution is licensed under the [MIT license](LICENSE)
and that you follow the [code of conduct](CODE_OF_CONDUCT.md).
