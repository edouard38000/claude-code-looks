# Afterglow Looks

A Claude Code mod (plugin `afterglow-looks`): animated backgrounds picked with `/look`. Hooks live in `hooks/`, looks in `hooks/looks.ts`.

- TypeScript, because Claude Code mods must be; the Rust-first rule does not apply here.
- Don't edit `hooks/make-colors.js` (generated, checksummed) or the seven scenes NOTICE lists as taken unchanged (honu-lagoon, paper-garden, halftone-dawn, snow-pines, vector-range, night-reef, dither-dunes). Change them through a wrapper, as `hooks/scenes/fireworks.ts` does, or update NOTICE. `.claude/guarded-paths` enforces this.
- `/look <n>` picks `LOOKS[n - 1]` in `hooks/looks.ts`, so add new looks at the end of `LOOKS` and never reorder it. Adding one changes the count `tests/look.test.ts` checks.
- The default look is `afterglow` (`DEFAULT_LOOK`), an extra kept outside the numbered `LOOKS`.
- Checks (CI runs both): `claude plugin validate --strict .` and `claude plugin test`. Neither needs a login.
