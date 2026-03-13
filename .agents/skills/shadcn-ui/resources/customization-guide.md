# shadcn/ui Customization Guide

## Theming with CSS Variables

shadcn/ui uses CSS custom properties (variables) for theming:

```css
@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --primary: 221.2 83.2% 53.3%;
    --primary-foreground: 210 40% 98%;
  }
}
```

### Modifying Colors
1. Edit values in `globals.css`
2. Use HSL format: `hue saturation% lightness%`
3. Always update both light and dark mode values

### Adding Custom Colors
```css
:root {
  --brand: 230 60% 50%;
  --brand-foreground: 0 0% 100%;
}
```

```javascript
// tailwind.config.js
theme: {
  extend: {
    colors: {
      brand: {
        DEFAULT: "hsl(var(--brand))",
        foreground: "hsl(var(--brand-foreground))",
      },
    },
  },
}
```

## Component Variants with CVA

Use `class-variance-authority` to create component variants:

```typescript
import { cva } from "class-variance-authority"

const buttonVariants = cva(
  "base-classes",
  {
    variants: {
      variant: {
        default: "variant-classes",
        outline: "variant-classes",
      },
      size: {
        default: "size-classes",
        sm: "size-classes",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)
```

## Border Radius Customization

The `--radius` variable controls all component roundness:

```css
:root {
  --radius: 0.5rem; /* Default */
}
```

Values:
- `0rem`: Sharp corners
- `0.3rem`: Subtle rounding
- `0.5rem`: Default
- `0.75rem`: Rounded
- `1rem`: Very rounded

## Typography Customization

Override default fonts in your Tailwind config:

```javascript
theme: {
  extend: {
    fontFamily: {
      sans: ["Inter", "sans-serif"],
      mono: ["JetBrains Mono", "monospace"],
    },
  },
}
```

## Dark Mode

shadcn/ui supports class-based dark mode:

```javascript
// tailwind.config.js
darkMode: ["class"],
```

Toggle with:
```tsx
<html className="dark">
```

Or use libraries like `next-themes` for automatic switching.
