# Electrobun Desktop Template

A cross-platform Electrobun desktop app template with React, Tailwind CSS, Vite, and a capability-driven platform layer that can grow into native adapters without forcing them on day one.

## Use As A GitHub Template

This repository is ready to be used as a GitHub template repository.

The only part that cannot be stored in git is the GitHub repository setting itself. After pushing this repo to GitHub:

1. Open `Settings` in the GitHub repository.
2. Enable `Template repository`.
3. Users can then click `Use this template` to create a new repo from it.

## After Creating A New Repo

Update the default metadata before shipping:

1. Rename the package in `package.json`.
2. Set the app `name` and `identifier` in `electrobun.config.ts`.
3. Replace the README title and description with project-specific copy.
4. Run `bun install` and `bun run check`.

## Getting Started

```bash
# Install dependencies
bun install

# Development without HMR (uses bundled assets)
bun run dev

# Development with HMR (recommended)
bun run dev:hmr

# Run static checks
bun run check

# Build for production
bun run build

# Build the canary channel
bun run build:canary
```

## How HMR Works

When you run `bun run dev:hmr`:

1. **Vite dev server** starts on `http://localhost:5176` with HMR enabled
2. **Electrobun** starts and detects the running Vite server
3. The app loads from the Vite dev server instead of bundled assets
4. Changes to React components update instantly without full page reload

When you run `bun run dev` (without HMR):

1. Electrobun starts and loads from `views://mainview/index.html`
2. You need to rebuild (`bun run build`) to see changes

## Quality Gates

- `bun run typecheck` checks the Bun, Electrobun, renderer, and root config TypeScript files.
- `bun run lint` runs type-aware ESLint rules against the project.
- `bun run check` runs both and is the fastest way to verify the repo is still agent-safe.

## Project Structure

```
├── src/
│   ├── bun/
│   │   ├── index.ts        # Main process entry
│   │   └── capabilities/   # Bun-side capability contracts, services, adapters
│   ├── shared/
│   │   ├── platform.ts     # Shared platform/capability types
│   │   └── rpc-schema.ts   # Shared RPC contract
│   └── mainview/
│       ├── App.tsx         # React app component
│       ├── hooks/platform/ # Capability-driven renderer hooks
│       ├── main.tsx        # React entry point
│       ├── index.html      # HTML template
│       └── index.css       # Tailwind CSS
├── electrobun.config.ts    # Electrobun configuration
├── vite.config.ts          # Vite configuration
└── package.json
```

## Platform Architecture

The template keeps the stable boundary in TypeScript:

```text
renderer -> shared RPC -> Bun capability service -> adapter implementation
```

The default adapter is plain TypeScript. Native implementations stay optional.

- `platform:capabilities` is the forward-looking renderer API
- `platform:info` remains as a small legacy compatibility request
- renderer code should prefer capabilities over raw OS checks

## Native Adapter Slots

The template includes example slots for three adapter styles:

- JS: default and active today
- FFI: for narrow, in-process native calls
- Sidecar: for heavier native helpers with crash isolation

Native guidance now lives in `src` without shipping real native source in the template:

- `src/bun/native/README.md`

Recommended rule of thumb:

- start with JS
- add FFI only for small high-value native calls
- prefer sidecars for complex or risky native integrations

## Customizing

- **React components**: Edit files in `src/mainview/`
- **Tailwind theme**: Edit `src/mainview/index.css`
- **Vite settings**: Edit `vite.config.ts`
- **Window settings**: Edit `src/bun/index.ts`
- **Platform capabilities**: Edit files in `src/bun/capabilities/`
- **Native adapters**: Start from `src/bun/native/README.md`
- **Shared contracts**: Edit files in `src/shared/`
- **App metadata**: Edit `electrobun.config.ts`
