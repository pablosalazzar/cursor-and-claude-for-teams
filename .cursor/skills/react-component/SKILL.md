---
name: react-component
description: Use this skill whenever creating a new React component for the Acme frontend, or editing an existing one. Covers folder structure, TypeScript conventions, styling with design tokens, accessibility requirements, testing, and validation.
---

# React Component — Acme Frontend Standards

Before writing a new component, inspect at least one existing component under
`src/components/` (e.g. `Button` or `Card`) and follow the same shape. Do not
invent a different structure.

## 1. Inspect existing components first

Look at `src/components/Button/` and `src/components/Card/` and match:
- How props are typed (a named, exported `interface`, not an inline type).
- How the component itself is exported (named export, not `export default`).
- How styling is applied (CSS module, values from `src/design-system/tokens.ts`
  / the CSS custom properties in `src/index.css` — never hard-coded hex
  colors or raw pixel values for spacing).

## 2. Folder structure

Every component gets its own folder under `src/components/<ComponentName>/`
with exactly these files:

```
<ComponentName>/
├── <ComponentName>.tsx           # component + exported props interface
├── <ComponentName>.module.css    # styles, tokens only
├── <ComponentName>.test.tsx      # colocated tests
└── index.ts                      # re-exports the component + its props type
```

## 3. TypeScript conventions

- Component name in `PascalCase`, file name matches the component name.
- Props interface named `<ComponentName>Props`, extending the relevant native
  HTML attributes interface when the component wraps a native element
  (e.g. `ButtonHTMLAttributes<HTMLButtonElement>`).
- No `any`. No default exports.

## 4. Design system

- Colors, spacing, and radius must come from `var(--color-*)`,
  `var(--space-*)`, `var(--radius-*)` in the CSS module — see
  `src/index.css` for the full token list.
- Do not introduce a new color or spacing value without adding it to the
  token list first.

## 5. Accessibility

- Prefer semantic HTML elements over `<div>`/`<span>` with ARIA bolted on.
- Interactive elements must be reachable and operable by keyboard (native
  `<button>`/`<a>`, not a `<div onClick>`).
- Provide an accessible name for anything a screen reader announces
  (visible label, `aria-label`, or `aria-labelledby`).
- Respect `:focus-visible` styling already defined globally — don't
  suppress it with `outline: none`.

## 6. Testing

- Every component ships with a `<ComponentName>.test.tsx` using
  `@testing-library/react` + `vitest`.
- Test behavior and accessible output (roles, labels, disabled state),
  not implementation details like internal class names.
- At minimum: one test that the component renders its essential content,
  and one test per interactive behavior (click handlers, disabled/loading
  states, etc).

## 7. Validation

After generating or editing a component, run:

```
npm run lint
npm test
```

Fix any failures before considering the task done.
