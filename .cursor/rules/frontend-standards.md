---
description: Always-on frontend conventions for the Acme codebase
alwaysApply: true
---

- This is a React + TypeScript app built with Vite.
- Never introduce a new UI library, CSS framework, or state management
  library without asking first — the team standardizes on plain React
  state + CSS modules.
- Never hard-code colors, spacing, or border-radius. Use the design
  tokens in `src/index.css` / `src/design-system/tokens.ts`.
- Every new component follows the `react-component` Skill.
