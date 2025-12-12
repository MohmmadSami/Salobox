# Contributing to SaloBox

Thank you for your interest in contributing to SaloBox! This document provides guidelines and instructions for contributing.

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the community

## How to Contribute

### Reporting Bugs

1. Check if the bug has already been reported
2. Use the bug report template
3. Include steps to reproduce
4. Include expected vs actual behavior
5. Add screenshots if applicable

### Suggesting Features

1. Check if the feature has been suggested
2. Use the feature request template
3. Explain the use case
4. Provide examples if possible

### Pull Requests

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Make your changes
4. Write/update tests
5. Ensure all tests pass
6. Commit with clear messages
7. Push to your fork
8. Create a Pull Request

## Development Setup

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Configure .env
npm run migrate
npm run seed
npm run dev
```

### Mobile

```bash
cd mobile
flutter pub get
flutter run
```

## Code Style

### Backend (TypeScript)

- Use ESLint configuration
- Follow Airbnb style guide
- Use async/await over promises
- Add JSDoc comments for functions

### Mobile (Dart)

- Follow Flutter style guide
- Use meaningful variable names
- Add comments for complex logic
- Keep widgets small and focused

## Testing

### Backend

```bash
npm test
npm run test:coverage
```

### Mobile

```bash
flutter test
flutter test --coverage
```

## Commit Messages

Use conventional commits:

- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation
- `style:` Code style changes
- `refactor:` Code refactoring
- `test:` Adding tests
- `chore:` Maintenance tasks

Example: `feat: add movie recommendation endpoint`

## Pull Request Process

1. Update documentation if needed
2. Add tests for new features
3. Ensure CI passes
4. Request review from maintainers
5. Address review comments
6. Squash commits if requested

## Questions?

Feel free to open an issue for questions or reach out to the maintainers.
