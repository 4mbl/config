---
'@4mbl/lint': minor
---

Updated dependencies to address security advisories.

Existing lint rules stay enabled at their previous severities, with one rule ID change in the Next.js preset. React Compiler diagnostics previously reported under `react-compiler/react-compiler` now use `react-hooks/*` rule IDs.
