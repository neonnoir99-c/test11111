# Next.js 14+ Solana App

Modern Next.js application with TypeScript, Tailwind CSS, dark mode, and Solana integration.

## Features

- ⚡ Next.js 14+ with App Router
- 🎨 Tailwind CSS with semantic design tokens
- 🌓 Dark mode with next-themes
- 📘 TypeScript with strict mode
- 🎯 Organized project structure
- 🔑 Environment variable configuration with fallback

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles with design tokens
│   ├── layout.tsx         # Root layout with theme provider
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ApiStatus.tsx      # API configuration status
│   ├── ThemeProvider.tsx  # Theme context provider
│   └── ThemeToggle.tsx    # Dark mode toggle
├── hooks/                 # Custom React hooks
│   └── useApiMode.ts      # API mode detection hook
├── types/                 # TypeScript type definitions
│   ├── api.ts            # API-related types
│   └── index.ts          # Type exports
├── utils/                 # Utility functions
│   ├── api.ts            # API utilities
│   └── env.ts            # Environment variable utilities
└── README.md
```

## Getting Started

### Installation

```bash
npm install
# or
yarn install
# or
pnpm install
```

### Environment Configuration

1. Copy the example environment file:
```bash
cp .env.local.example .env.local
```

2. Add your Helius API key (optional):
```bash
HELIUS_API_KEY=your_helius_api_key_here
```

**Note:** If `HELIUS_API_KEY` is not provided, the app will automatically fall back to seed mode.

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Build

```bash
npm run build
npm start
```

### Type Checking

```bash
npm run type-check
```

## Design System

The app uses semantic design tokens defined in `app/globals.css`. All colors automatically adapt to dark mode.

### Using Semantic Tokens

```tsx
// ✅ CORRECT - Use semantic tokens
className="text-foreground bg-background border-border"
className="text-primary bg-primary-foreground"

// ❌ WRONG - Never use direct colors
className="text-white bg-black border-gray-200"
```

### Custom Gradients & Shadows

```tsx
className="bg-gradient-primary shadow-elegant"
className="bg-gradient-subtle shadow-glow"
```

## API Configuration

The app supports two modes:

1. **Helius API Mode**: When `HELIUS_API_KEY` is configured
2. **Seed Mode**: Fallback mode when API key is not provided

The current mode is displayed on the home page and can be checked programmatically:

```typescript
import { useApiMode } from '@/hooks/useApiMode';

const { mode, isConfigured } = useApiMode();
```

## License

MIT
