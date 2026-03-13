# shadcn/ui Setup Guide

This guide walks you through setting up shadcn/ui in both new and existing projects.

## Prerequisites

Before you begin, ensure you have:
- **Node.js 18+** installed
- **React 18+** in your project
- **Tailwind CSS 3.0+** configured
- A package manager: npm, yarn, pnpm, or bun

## Quick Start (New Project)

### Option 1: npx shadcn create (Recommended)
The easiest way to start a new project with shadcn/ui is using the `create` command, which allows you to customize everything (framework, library, style, font, etc.).

```bash
npx shadcn@latest create
```

This interactive command will guide you through:
1. **Project Name**: Directory for your app.
2. **Visual Style**: Choose from Vega, Nova, Maia, Lyra, Mira, or Classic.
3. **Base Color**: Select your primary theme color.
4. **Framework**: Next.js, Vite, Laravel, etc.
5. **Component Library**: Choose **Radix UI** or **Base UI**.
6. **RTL Support**: Enable Right-to-Left support if needed.

### Option 2: Classic Manual Setup (Next.js)
```bash
# Create a new Next.js project
npx create-next-app@latest my-app
cd my-app

# Initialize shadcn/ui
npx shadcn@latest init

# Add your first component
npx shadcn@latest add button
```

### Option 3: Classic Manual Setup (Vite + React)
```bash
# Create a new Vite project
npm create vite@latest my-app -- --template react-ts
cd my-app
npm install

# Install Tailwind CSS
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Initialize shadcn/ui
npx shadcn@latest init

# Add your first component
npx shadcn@latest add button
```

## Existing Project Setup

### Step 1: Ensure Tailwind CSS is Installed
If Tailwind is not installed:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Configure `tailwind.config.js`:

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### Step 2: Initialize shadcn/ui
Run the initialization command:

```bash
npx shadcn@latest init
```

You'll be asked to configure:

1. **Style**: Choose between `default`, `new-york`, or one of the new styles (Vega, Nova, etc.)
2. **Base Color**: Choose your primary color palette (slate, gray, zinc, neutral, stone)
3. **CSS Variables**: Recommend `yes` for easier theming
4. **TypeScript**: Recommend `yes` for type safety
5. **Import Alias**: Default is `@/components` (recommended)
6. **React Server Components**: Choose based on your framework
7. **RTL Support**: Answer `yes` if you need Right-to-Left layout support

## Advanced Features

### Visual Styles
shadcn/ui now offers multiple visual styles beyond the defaults:
- **Vega**: The classic shadcn/ui look.
- **Nova**: Reduced padding/margins, compact.
- **Maia**: Soft, rounded, generous spacing.
- **Lyra**: Boxy, sharp, mono font friendly.
- **Mira**: Dense, compact.

### Base UI Support
You can now choose between **Radix UI** and **Base UI** as the underlying primitive library.

### Step 3: Verify Configuration
The init command creates/updates several files:

**components.json** (root of project):
```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.js",
    "css": "src/index.css",
    "baseColor": "slate",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib"
  }
}
```

**src/lib/utils.ts**:
```typescript
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

### Step 4: Configure Path Aliases
Ensure your `tsconfig.json` includes path aliases:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

For Vite, also update `vite.config.ts`:

```typescript
import path from "path"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
```

### Step 5: Add Components
Now you can add components:

```bash
# Add individual components
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add dialog

# Add multiple components at once
npx shadcn@latest add button card dialog input label
```

Components will be added to `src/components/ui/` by default.

## Framework-Specific Considerations

### Next.js App Router
- Set `rsc: true` in `components.json`
- Add `"use client"` to stateful components
- Import components work from server components by default

### Next.js Pages Router
- Set `rsc: false` in `components.json`
- All components are client-side by default

### Vite
- Ensure path aliases are configured in `vite.config.ts`
- Import `globals.css` in your main entry point (`main.tsx`)

### Create React App
- Use `craco` or `react-app-rewired` for path alias support
- Or use relative imports instead of aliases

## Verification Steps

1. **Check file structure**:
   ```
   src/
   ├── components/
   │   └── ui/
   ├── lib/
   │   └── utils.ts
   └── index.css (or globals.css)
   ```

2. **Test a simple component**:
   ```tsx
   import { Button } from "@/components/ui/button"

   export default function App() {
     return <Button>Click me</Button>
   }
   ```

3. **Verify Tailwind is working**: Component should render with proper styling

4. **Test dark mode** (if using CSS variables):
   ```tsx
   <html className="dark">
   ```

## Troubleshooting

### "Cannot find module '@/components/ui/button'"
- Check path aliases in `tsconfig.json`
- Verify `baseUrl` is set correctly
- For Vite, check `vite.config.ts` alias configuration

### Styles not applying
- Ensure `globals.css` is imported in root layout/entry point
- Check Tailwind config `content` paths include component files
- Verify CSS custom properties are defined in `globals.css`

### TypeScript errors in components
- Ensure `tsx: true` in `components.json`
- Check that all required dependencies are installed
- Run `npm install` to ensure peer dependencies are present

### Components look broken
- Check that `tailwindcss-animate` plugin is installed and configured
- Verify CSS variables match between components and theme
- Ensure fonts are properly loaded

## Next Steps

1. Browse the [component catalog](./component-catalog.md)
2. Read the [customization guide](./customization-guide.md)
3. Check examples in the `examples/` directory
4. Visit [ui.shadcn.com](https://ui.shadcn.com) for documentation

## Additional Resources
- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Radix UI Primitives](https://www.radix-ui.com/primitives)
- [Base UI Documentation](https://base-ui.com/)
