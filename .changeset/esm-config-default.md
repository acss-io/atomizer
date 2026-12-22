---
'atomizer': patch
---

fix(atomizer): load the default export of an ES module config

An `atomizer.config.js` written as an ES module (`export default { ... }`) came back from `require()` as a module namespace, so Atomizer read no `content`, custom values or other options and built empty CSS without an error. The config loader now uses the module's default export, for the CLI and for postcss-atomizer.
