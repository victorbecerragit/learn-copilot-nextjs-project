# Contributing to Pomodoro Timer

First off, thank you for considering contributing to this project! It's people like you that make this project such a great tool.

## Code of Conduct

This project and everyone participating in it is governed by our [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code.

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the issue list as you might find out that you don't need to create one. When you are creating a bug report, please include as many details as possible:

* **Use a clear and descriptive title**
* **Describe the exact steps which reproduce the problem**
* **Provide specific examples to demonstrate the steps**
* **Describe the behavior you observed after following the steps**
* **Explain which behavior you expected to see instead and why**
* **Include screenshots and animated GIFs if possible**
* **Include your environment details** (OS, Node version, etc.)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, please include:

* **Use a clear and descriptive title**
* **Provide a step-by-step description of the suggested enhancement**
* **Provide specific examples to demonstrate the steps**
* **Describe the current behavior and expected behavior**
* **Explain why this enhancement would be useful**

### Pull Requests

* Follow the JavaScript/TypeScript style guide (see below)
* Include appropriate test cases
* Include documentation updates
* Use ES6+ syntax where possible
* Avoid platform-dependent code

## Development Setup

1. **Fork and clone the repository**
   ```bash
   git clone https://github.com/yourusername/learn-nextjs-pomodoro.git
   cd learn-nextjs-pomodoro
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create a branch for your changes**
   ```bash
   git checkout -b feature/your-feature-name
   ```

4. **Make your changes and test**
   ```bash
   npm test
   npm run dev
   ```

5. **Commit and push**
   ```bash
   git commit -m "Description of changes"
   git push origin feature/your-feature-name
   ```

6. **Create a Pull Request**
   - Provide a clear description of your changes
   - Reference any related issues
   - Include before/after screenshots for UI changes

## Style Guides

### JavaScript/TypeScript Style Guide

* Use TypeScript for new files
* Use `const` by default, `let` when needed, avoid `var`
* Use meaningful variable and function names
* Add JSDoc comments for public functions
* Use React hooks (functional components)
* Use React.memo for component optimization
* Keep components small and focused

### Commit Messages

* Use present tense ("Add feature" not "Added feature")
* Use imperative mood ("Move cursor to..." not "Moves cursor to...")
* Limit the first line to 72 characters or less
* Reference issues and pull requests liberally after the first line

### Git Workflow

1. Create feature branches from `main`
2. Use descriptive branch names: `feature/add-sound-notifications` or `fix/timer-reset-bug`
3. Rebase before submitting PR if needed
4. Include a clear PR description

## Testing

* Write tests for new features
* Ensure all tests pass before submitting PR
* Run `npm test` to execute tests
* Run `npm run test:coverage` to check coverage

### Testing Guidelines

* Use descriptive test names
* Test user behavior, not implementation
* Use React Testing Library best practices
* Aim for >80% code coverage

## Documentation

* Update README.md if you add features
* Add/update JSDoc comments
* Include inline comments for complex logic
* Document new component props in component files

## Additional Notes

### Issues and Pull Requests

* Avoid duplicating existing issues/PRs
* Link related issues in PR description
* Be respectful and constructive

### Review Process

* At least one maintainer review required
* All checks must pass (tests, linting)
* Feedback will be provided if changes are needed
* Thank you for your patience!

## Questions?

Feel free to:
* Create an issue with the question label
* Reach out to the maintainers
* Check existing documentation

## Recognition

Contributors will be recognized in:
* README.md contributors section
* Release notes
* GitHub contributors page

---

Thank you for contributing! 🎉
