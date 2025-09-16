# n8n - Workflow Automation Platform

A modern, responsive frontend for the n8n workflow automation platform built with Next.js 15, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern Stack**: Built with Next.js 15, React 19, TypeScript, and Tailwind CSS
- **Responsive Design**: Mobile-first responsive design with modern UI components
- **Code Quality**: Comprehensive ESLint and Prettier configuration
- **CI/CD Ready**: GitHub Actions workflow for automated testing and deployment
- **Performance Optimized**: Using Turbopack for fast development and builds
- **Type Safety**: Full TypeScript support with strict type checking

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Package Manager**: pnpm
- **Code Quality**: ESLint + Prettier
- **CI/CD**: GitHub Actions

## 📋 Prerequisites

- Node.js 20 or higher
- pnpm (recommended) or npm

## 🚀 Getting Started

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd n8n
   ```

2. **Install dependencies**

   ```bash
   pnpm install
   ```

3. **Run the development server**

   ```bash
   pnpm dev
   ```

4. **Open your browser**
   Visit [http://localhost:3000](http://localhost:3000) to see the application.

## 📜 Available Scripts

| Script              | Description                                |
| ------------------- | ------------------------------------------ |
| `pnpm dev`          | Start development server with Turbopack    |
| `pnpm build`        | Build production application               |
| `pnpm start`        | Start production server                    |
| `pnpm lint`         | Run ESLint                                 |
| `pnpm lint:fix`     | Run ESLint with auto-fix                   |
| `pnpm format`       | Format code with Prettier                  |
| `pnpm format:check` | Check code formatting                      |
| `pnpm type-check`   | Run TypeScript type checking               |
| `pnpm clean`        | Clean build artifacts                      |
| `pnpm pre-commit`   | Run formatting, linting, and type checking |

## 🔧 Code Quality & Conventions

### ESLint Configuration

The project includes a comprehensive ESLint configuration with:

- **TypeScript support** with strict rules
- **React and React Hooks** best practices
- **Import organization** with automatic sorting
- **Accessibility checks** (jsx-a11y)
- **Code formatting** integration with Prettier

### Prettier Configuration

Consistent code formatting with:

- Single quotes for strings
- Semicolons enabled
- Trailing commas (ES5)
- 2-space indentation
- 80 character line width

### Pre-commit Workflow

Before committing code, run:

```bash
pnpm pre-commit
```

This will:

1. Format all files with Prettier
2. Fix ESLint issues automatically
3. Run TypeScript type checking

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── Navbar.tsx         # Navigation component
│   ├── Hero.tsx           # Hero section
│   ├── Features.tsx       # Features section
│   └── Footer.tsx         # Footer component
└── ...

.github/
├── workflows/
│   └── ci.yml            # CI/CD pipeline
└── pull_request_template.md
```

## 🔄 CI/CD Pipeline

The project includes a comprehensive GitHub Actions workflow that:

- **Lints and formats** code
- **Runs type checking**
- **Builds the application**
- **Performs security scans**
- **Caches dependencies** for faster builds

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes**
4. **Run quality checks**
   ```bash
   pnpm pre-commit
   ```
5. **Commit your changes**
   ```bash
   git commit -m 'Add some amazing feature'
   ```
6. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
7. **Open a Pull Request**

### Pull Request Guidelines

- Use the provided PR template
- Ensure all CI checks pass
- Include screenshots for UI changes
- Write descriptive commit messages
- Keep PRs focused and atomic

## 📝 Code Style Guidelines

### React Components

- Use functional components with hooks
- Prefer TypeScript interfaces for props
- Use descriptive component and prop names
- Keep components focused and reusable

### Naming Conventions

- **Files**: PascalCase for components, camelCase for utilities
- **Components**: PascalCase
- **Variables/Functions**: camelCase
- **Constants**: UPPER_SNAKE_CASE
- **CSS Classes**: Follow Tailwind conventions

### TypeScript

- Enable strict mode
- Use explicit return types for functions
- Prefer interfaces over types for object shapes
- Use meaningful generic names

## 🔗 Integration with n8n

This frontend is designed to work with the n8n backend API. Key integration points:

- **Authentication**: JWT token management
- **Workflow Management**: CRUD operations for workflows
- **Real-time Updates**: WebSocket connections for live workflow status
- **API Client**: Centralized API communication layer

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [n8n Documentation](https://docs.n8n.io)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- n8n team for the amazing workflow automation platform
- Next.js team for the excellent React framework
- Tailwind CSS for the utility-first CSS framework
