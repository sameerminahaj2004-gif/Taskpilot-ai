# TaskPilot AI

A full-stack project management and AI-powered task breakdown system.

## Project Structure

This is a monorepo containing:

### Apps (`artifacts/`)
- **taskpilot** - Main React frontend application
- **api-server** - Node.js/Express backend API
- **mockup-sandbox** - UI component sandbox for mockups

### Libraries (`lib/`)
- **api-client-react** - React hooks and utilities for API communication
- **api-spec** - OpenAPI specification and code generation
- **api-zod** - Zod schemas for API validation
- **db** - Database schema and migrations (Drizzle ORM)
- **integrations-openai-ai-react** - OpenAI integration for React (audio, etc.)
- **integrations-openai-ai-server** - OpenAI integration for server-side operations

### Scripts (`scripts/`)
- Utility scripts for the project

## Tech Stack

- **Frontend**: React, TypeScript, Vite
- **Backend**: Node.js, Express, TypeScript
- **Database**: Drizzle ORM
- **Package Manager**: pnpm
- **API**: OpenAPI/Swagger specification
- **AI**: OpenAI integration

## Prerequisites

- Node.js (v18+)
- pnpm

## Getting Started

### Install Dependencies

```bash
pnpm install
```

### Development

```bash
# Start all dev servers
pnpm dev

# Or run specific workspace
pnpm --filter taskpilot dev
pnpm --filter api-server dev
```

### Build

```bash
pnpm build
```

## Project Management

This project uses TaskPilot for managing tasks and AI-assisted project breakdown.

## License

[Add your license here]

## Contributing

[Add contribution guidelines here]
