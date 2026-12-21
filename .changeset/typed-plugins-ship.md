---
'atomizer-plugins': patch
---

fix: publish TypeScript types (#1054). The package now ships `.d.ts` files for CommonJS and `.d.mts` files for ESM, the `exports` map points TypeScript at them, and the `Options` type is exported.
