# AGENTS.md
Guidance for agentic coding agents working in this repository.

## Overview
This is a template for an Electrobun desktop app using Bun, React, Vite, Tailwind CSS v4, strict TypeScript, and ESLint.
Keep changes small, direct, and easy for downstream projects to adapt.

## Repository Shape
Top-level areas:
- `src/bun/`: Bun/main-process code
- `src/mainview/`: renderer code loaded by Vite
- `src/shared/`: shared types and RPC contracts
- `build/`: generated Electrobun output
- `dist/`: generated Vite output
- `examples/`: example code and experiments

Important root files:
- `package.json`: scripts and dependencies
- `tsconfig.json`: strict TypeScript settings
- `eslint.config.mjs`: flat ESLint config
- `vite.config.ts`: renderer root and alias config
- `electrobun.config.ts`: packaging/config
- `components.json`: shadcn-style aliases/config

Renderer details:
- Vite `root` is `src/mainview`
- `@/*` maps to `src/mainview/*`
- renderer-only aliases like `@/components` and `@/hooks` come from `components.json`

Runtime split:
- put desktop/window/Electrobun logic in `src/bun`
- put React components, hooks, and browser UI state in `src/mainview`
- put shared RPC contracts and cross-runtime types in `src/shared`

## Commands
Install dependencies:

```bash
bun install
```

Primary commands:

```bash
bun run dev
bun run dev:hmr
bun run hmr
bun run build
bun run build:canary
bun run typecheck
bun run lint
bun run lint:fix
bun run check
```

Command notes:
- `bun run dev`: `electrobun dev --watch`
- `bun run dev:hmr`: Vite dev server plus Electrobun
- `bun run hmr`: Vite only on port `5176`
- `bun run build`: `vite build && electrobun build`
- `bun run build:canary`: `vite build && electrobun build --env=canary`
- `bun run typecheck`: `tsc --noEmit`
- `bun run lint`: `eslint .`
- `bun run lint:fix`: `eslint . --fix`
- `bun run check`: typecheck then lint

Recommended validation before finishing most changes:

```bash
bun run check
```

Also run this if you change renderer entrypoints, packaging, or cross-runtime contracts:

```bash
bun run build
```

## Tests
There is currently no test runner configured in this template.

Verified gaps:
- no `test` script in `package.json`
- no single-test script
- no Vitest, Jest, Playwright, or similar config
- no established `*.test.*` or `*.spec.*` suite in the template itself

Implications:
- do not assume `bun run test` exists
- do not claim you ran a repo-defined single-test command
- use `bun run check` as the current baseline quality gate

Single-test guidance for future contributors:
- if Bun tests are added later, prefer `bun test <path-or-pattern>`
- if Vitest is added later, prefer `vitest run <path-or-pattern>`
- once a runner exists, update this file with the exact single-test command

## TypeScript And Lint
`tsconfig.json` is strict and should be treated as authoritative.

Important compiler settings:
- `strict: true`
- `noUnusedLocals: true`
- `noUnusedParameters: true`
- `noUncheckedIndexedAccess: true`
- `noFallthroughCasesInSwitch: true`
- `isolatedModules: true`
- `moduleResolution: bundler`

ESLint-enforced rules to respect:
- use type-only imports where appropriate
- do not use `any`
- do not use non-null assertions
- follow React Hooks rules in renderer code
- respect React Refresh constraints in `src/mainview`

Editing implications:
- avoid unused locals, parameters, and imports
- handle indexed access defensively
- prefer explicit narrowing over assumptions
- keep files compatible with isolated module compilation

## Imports And Boundaries
Import style:
- prefer `import type { Foo } from "..."` for types
- use the `@` alias only in renderer files under `src/mainview`
- use relative imports for Bun/shared code unless a broader alias is added later

Boundary rules:
- do not import renderer-only code into `src/bun`
- do not import Bun/Electrobun runtime code into `src/mainview`
- keep shared contracts free of runtime coupling where possible
- change both sides of the RPC contract together when updating shared RPC types

## Naming And Formatting
Use the existing template patterns:
- React components: PascalCase
- hooks: `useX`
- utility functions: camelCase
- shared type/interface names: PascalCase
- non-component module files: kebab-case
- RPC request names: `domain:action`

Formatting guidance:
- use double quotes
- use semicolons
- preserve surrounding indentation and wrapping
- keep imports grouped simply and consistently
- avoid unrelated reformatting

There is no Prettier or Biome config in this repository, so keep diffs tight.

## Error Handling
Prefer straightforward, explicit error handling.

Guidelines:
- validate assumptions before acting on them
- throw descriptive errors when a runtime invariant is missing
- avoid swallowing errors silently
- in renderer code, prefer safe fallbacks for user-facing states
- in Bun/main-process code, fail clearly when app setup is invalid

Existing pattern to follow:
- `src/bun/index.ts` throws if the main window is used before creation

## UI Notes
UI uses React + Tailwind CSS v4.

Conventions visible in the template:
- shared UI primitives live under `src/mainview/components/ui`
- utility composition uses `cn()` from `src/mainview/lib/utils.ts`
- `components.json` indicates shadcn-style component organization

When editing UI:
- prefer existing primitives before adding new abstractions
- keep template copy generic unless the task requires branding
- preserve dark/light theme behavior if touching themed components

## Generated Files
Do not hand-edit generated output unless the user explicitly asks.
Treat `build/` and `dist/` as generated artifacts.
If a change requires updated output, regenerate it with the normal build commands.

## Agent Rule Files
Checked repo-local agent/editor rule locations:
- no root `AGENTS.md` existed before this file
- no `.cursorrules`
- no files under `.cursor/rules/`
- no `.github/copilot-instructions.md`

If any of those files are added later, treat them as higher-priority repo-specific instructions.

## Practical Workflow
For most code changes:
1. inspect the relevant runtime area first
2. edit the smallest correct set of files
3. run `bun run check`
4. run `bun run build` if you changed packaging, renderer entrypoints, or cross-runtime contracts

For template maintenance:
- keep guidance generic and reusable
- avoid baking product-specific assumptions into shared template code
- prefer simple defaults over framework-heavy additions
