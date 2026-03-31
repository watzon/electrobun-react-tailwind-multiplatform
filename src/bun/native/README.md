# Native Adapter Notes

This template is intentionally JavaScript-first.

If a feature eventually needs native code, keep the stable contract in TypeScript and add the native implementation behind the Bun capability layer.

Recommended wiring:

```text
renderer -> shared RPC -> Bun capability service -> adapter implementation
```

Where each adapter implementation can be:

- `js.ts`: default pure TypeScript implementation
- `ffi.ts`: small in-process native adapter loaded through Bun FFI
- `sidecar.ts`: external helper process for larger or riskier native work

Suggested process:

1. Define or update the capability contract in `src/bun/capabilities/contracts/`
2. Keep the renderer contract stable in `src/shared/`
3. Start with a JS adapter in `src/bun/capabilities/adapters/`
4. Add an `ffi.ts` adapter only for narrow, high-value native calls
5. Prefer a `sidecar.ts` adapter for long-running, crash-prone, or privileged integrations

Template rule:

- renderer code should not know whether an adapter is JS, FFI, or sidecar-backed
- native ABI details should stay private to the Bun adapter layer
- native toolchains should remain optional for template users

Language guidance:

- Rust: best default for substantial adapters
- Zig: good for small low-level utilities and simple cross-platform binaries
- C/C++: usually only when wrapping an existing SDK or vendor library
