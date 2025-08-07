# Node.js TypeScript Template

A production-ready Node.js TypeScript template with comprehensive tooling, testing, and CI/CD workflows. This template provides a solid foundation for building TypeScript Node.js applications with best practices and automated quality assurance.

## 🎯 Template Features

### Core Stack
- **TypeScript**: Full TypeScript support with strict type checking and modern ES2020 features
- **Node.js**: Modern Node.js runtime with ES modules support
- **Yarn**: Fast package manager with lockfile for reproducible builds

### Development Tools
- **ESLint**: Code linting with TypeScript-specific rules and Prettier integration
- **Prettier**: Automatic code formatting with consistent style
- **Jest**: Testing framework with TypeScript support and coverage reporting
- **Nodemon & ts-node**: Hot reloading for development
- **Strict TypeScript Configuration**: Enhanced type safety with strict compiler options

### Quality Assurance
- **100% Test Coverage**: Enforced coverage thresholds (statements, branches, functions, lines)
- **Automated Linting**: ESLint with TypeScript parser and Jest plugin
- **Code Formatting**: Prettier integration with format checking
- **Security Auditing**: Automated dependency vulnerability scanning

## 🚀 Quick Start

### Prerequisites
- Node.js 20.x or 22.x
- Yarn package manager

### Getting Started
1. **Use this template** to create a new repository
2. **Clone** your new repository
3. **Install dependencies**:
   ```bash
   yarn install
   ```
4. **Start development**:
   ```bash
   yarn dev
   ```

## 📜 Available Scripts

### Development
```bash
yarn dev          # Start development server with hot reload
yarn build        # Compile TypeScript to JavaScript
yarn start        # Run compiled JavaScript
```

### Testing
```bash
yarn test         # Run tests once
yarn test:watch   # Run tests in watch mode
yarn test:coverage # Run tests with coverage report
yarn test:ci      # Run tests for CI (no watch, with coverage)
```

### Code Quality
```bash
yarn lint         # Check code with ESLint
yarn lint:fix     # Fix ESLint issues automatically
yarn format       # Format code with Prettier
yarn format:check # Check if code is properly formatted
yarn validate     # Run all quality checks (lint + format + test)
```

## 🔄 GitHub Workflows

This template includes comprehensive GitHub Actions workflows for automated quality assurance and deployment:

### CI Workflow (`ci.yml`)
Runs on every push and pull request to main branch:
- **Multi-Node Testing**: Tests against Node.js 20.x and 22.x
- **Build Validation**: TypeScript compilation check
- **Code Quality**: ESLint and Prettier validation
- **Test Coverage**: Jest tests with 100% coverage enforcement
- **Security**: Dependency vulnerability scanning
- **Artifact Upload**: Built distribution files for deployment

### PR Validation (`pr-validation.yml`)
Enhanced validation for pull requests:
- **Merge Conflict Detection**: Automatic conflict checking
- **Detailed Reporting**: Status comments on PRs with validation results
- **Coverage Analysis**: Detailed coverage breakdown
- **TODO Detection**: Identifies TODO/FIXME comments
- **Package Validation**: Ensures package.json integrity

### Release Workflow (`release.yml`)
Automated release process for main branch and tags:
- **Full Validation**: Complete test suite and quality checks
- **Coverage Publishing**: Deploys coverage reports to GitHub Pages
- **Release Artifacts**: Creates distributable packages
- **GitHub Releases**: Automatic release creation for version tags

### Dependabot Configuration
Automated dependency management:
- **Weekly Updates**: Scheduled dependency updates every Monday
- **Grouped PRs**: Limits open PRs to prevent spam
- **Auto-Assignment**: Assigns PRs to repository maintainers
- **Proper Labeling**: Categorizes dependency and CI updates

## 📁 Project Structure

```
node-ts-template/
├── .github/                  # GitHub workflows and configurations
│   ├── workflows/
│   │   ├── ci.yml           # Main CI workflow
│   │   ├── pr-validation.yml # PR validation workflow
│   │   └── release.yml      # Release workflow
│   └── dependabot.yml       # Dependency update configuration
├── src/                     # Source TypeScript files
│   ├── index.ts            # Main application entry point
│   └── index.test.ts       # Test files
├── dist/                   # Compiled JavaScript (generated)
├── coverage/               # Test coverage reports (generated)
├── package.json            # Project configuration and dependencies
├── tsconfig.json           # TypeScript compiler configuration
├── jest.config.js          # Jest testing framework configuration
├── eslint.config.js        # ESLint linting configuration
└── README.md              # This documentation
```

## ⚙️ Configuration Details

### TypeScript Configuration (`tsconfig.json`)
- **Strict Mode**: Enhanced type safety with strict compiler options
- **Modern Target**: ES2020 for modern JavaScript features
- **Source Maps**: Debug support with source map generation
- **Declaration Files**: Generates .d.ts files for library usage
- **Enhanced Checks**: `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`

### Jest Configuration (`jest.config.js`)
- **TypeScript Support**: ts-jest preset for seamless TypeScript testing
- **Coverage Enforcement**: 100% coverage thresholds for all metrics
- **HTML Reports**: Beautiful coverage reports in `coverage/` directory
- **File Matching**: Automatic test file discovery with `.test.ts` and `.spec.ts`

### ESLint Configuration (`eslint.config.js`)
- **TypeScript Parser**: Full TypeScript AST support
- **Prettier Integration**: Automatic formatting rule integration
- **Jest Plugin**: Testing-specific linting rules
- **Strict Rules**: Enhanced code quality enforcement

## 🎨 Customizing the Template

### Adding New Features
1. **Install Dependencies**: Use `yarn add` for runtime dependencies, `yarn add -D` for dev dependencies
2. **Update Scripts**: Add new scripts to `package.json` as needed
3. **Configure Tools**: Modify configuration files (`tsconfig.json`, `jest.config.js`, etc.)
4. **Update Workflows**: Enhance GitHub Actions workflows for new requirements

### Example: Adding Express.js
```bash
yarn add express
yarn add -D @types/express
```

### Example: Adding Database Support
```bash
yarn add prisma @prisma/client
yarn add -D prisma
```

## 📊 Quality Standards

This template enforces high quality standards through automated tooling:

### Coverage Requirements
- **Statements**: 100% coverage required
- **Branches**: 100% coverage required  
- **Functions**: 100% coverage required
- **Lines**: 100% coverage required

The Jest configuration enforces these coverage thresholds and will fail builds if coverage drops below 100%.

### Code Quality Standards
- **TypeScript Strict Mode**: All strict compiler options enabled
- **ESLint Rules**: Comprehensive linting with TypeScript-specific rules
- **Prettier Formatting**: Consistent code style enforcement
- **No TODO/FIXME**: Automated detection of unresolved development comments

## 🚢 Deployment & Distribution

### Building for Production
```bash
yarn build
```
This generates optimized JavaScript in the `dist/` directory with:
- Compiled JavaScript files
- Source maps for debugging
- TypeScript declaration files (.d.ts)

### Creating Releases
1. **Update Version**: Bump version in `package.json`
2. **Create Tag**: `git tag v1.0.0 && git push origin v1.0.0`
3. **Automatic Release**: GitHub Actions will create a release automatically

### Distribution Files
The template generates distribution-ready files:
- `dist/`: Compiled JavaScript
- `coverage/`: Test coverage reports
- Release archives with all necessary files

## 🤝 Contributing

When contributing to projects built with this template:

1. **Fork and Clone**: Create your own copy of the repository
2. **Create Branch**: `git checkout -b feature/your-feature-name`
3. **Make Changes**: Implement your feature or fix
4. **Run Quality Checks**: `yarn validate` to ensure all checks pass
5. **Commit Changes**: Use conventional commit messages
6. **Push and PR**: Create a pull request for review

### Commit Message Format
```
type(scope): description

Examples:
feat(auth): add user authentication
fix(api): resolve validation error
docs(readme): update installation guide
```

## 🆘 Troubleshooting

### Common Issues

**Tests failing with coverage below 100%**
- Ensure all code paths are tested
- Check for unreachable code or branches
- Add tests for error conditions

**ESLint errors**
- Run `yarn lint:fix` to automatically fix issues
- Check ESLint configuration for rule conflicts

**TypeScript compilation errors**
- Verify all types are properly defined
- Check import/export statements
- Ensure all dependencies have type definitions

**Build failures in CI**
- Check Node.js version compatibility (20.x, 22.x)
- Verify all dependencies are in `package.json`
- Ensure tests pass locally before pushing

## 📄 License

This template is available under the ISC license. See the project's package.json for details.

---

**Built with ❤️ for the Node.js TypeScript community**

This template provides everything you need to start building production-ready Node.js applications with TypeScript, comprehensive testing, and automated quality assurance.
