# shadcn/ui Migration Guide

## Migrating from Other UI Libraries

### From Material UI (MUI)

**Key differences:**
- MUI uses styled-components/emotion; shadcn uses Tailwind
- MUI components are installed as packages; shadcn copies source files
- MUI uses `sx` prop; shadcn uses `className` with `cn()`

**Common mappings:**
| MUI Component | shadcn/ui Equivalent |
|---------------|---------------------|
| `<Button>` | `<Button>` |
| `<TextField>` | `<Input>` + `<Label>` |
| `<Dialog>` | `<Dialog>` |
| `<Select>` | `<Select>` |
| `<Card>` | `<Card>` |
| `<Snackbar>` | `<Toast>` or `<Sonner>` |
| `<Drawer>` | `<Sheet>` |
| `<AppBar>` | Custom with `<NavigationMenu>` |

### From Chakra UI

**Key differences:**
- Chakra uses a theme provider; shadcn uses CSS variables
- Chakra has built-in hooks; shadcn relies on Radix primitives or Base UI
- Chakra uses style props; shadcn uses Tailwind classes

### From Ant Design

**Key differences:**
- Ant Design is a comprehensive framework; shadcn is modular
- Ant Design has built-in form validation; use zod + react-hook-form with shadcn
- Migrate CSS-in-JS to Tailwind classes

## Migration Steps

1. **Set up shadcn/ui** alongside existing library
2. **Migrate component by component** (not all at once)
3. **Replace imports** gradually
4. **Remove old library** when migration is complete
5. **Clean up** unused dependencies

## Form Migration Example

**Before (with custom form handling):**
```tsx
<form onSubmit={handleSubmit}>
  <label htmlFor="email">Email</label>
  <input id="email" type="email" value={email} onChange={handleChange} />
  {errors.email && <span>{errors.email}</span>}
</form>
```

**After (with shadcn/ui + react-hook-form + zod):**
```tsx
<Form {...form}>
  <form onSubmit={form.handleSubmit(onSubmit)}>
    <FormField
      control={form.control}
      name="email"
      render={({ field }) => (
        <FormItem>
          <FormLabel>Email</FormLabel>
          <FormControl>
            <Input type="email" {...field} />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  </form>
</Form>
```
