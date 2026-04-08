# GitHub Checklist

Use this checklist before pushing or opening a pull request.

## Local Verification

- [ ] `npm run lint`
- [ ] `npm run typecheck`
- [ ] `npm run test:ci`
- [ ] `npm run build`

## Change Quality

- [ ] Behavior changes are covered by tests
- [ ] Documentation was updated if setup, scripts, or behavior changed
- [ ] No placeholder GitHub URLs remain in edited docs
- [ ] New scripts or workflow changes were validated locally when possible

## Repository Hygiene

- [ ] Dependency changes include an updated lockfile
- [ ] CI workflow exists and matches the local verification commands
- [ ] Node.js requirements in docs and `package.json` are aligned
