# Contributing to Pomodoro Timer

## Development Requirements

- Node.js 20.9 or newer
- npm 10 or newer

## Setup

```bash
git clone https://github.com/victorbecerra/learn-nextjs-pomodoro.git
cd learn-nextjs-pomodoro
npm install
```

## Local Workflow

Create a branch, make your changes, and run the full local verification set before opening a PR:

```bash
npm run lint
npm run typecheck
npm run test:ci
npm run build
```

For iterative work:

```bash
npm run dev
npm run test:watch
```

## Contribution Expectations

- Keep changes focused.
- Add or update tests for behavior changes.
- Update documentation when scripts, setup, or behavior changes.
- Prefer testing user-visible behavior over implementation details.

## Pull Requests

- Use a clear branch name such as `fix/timer-sync` or `feature/sound-alerts`.
- Summarize the change, the risk, and the local verification performed.
- If UI behavior changes, include screenshots or a short note describing the difference.
