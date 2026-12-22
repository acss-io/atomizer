---
'atomizer-plugins': minor
---

feat(atomizer-plugins): emit the CSS as a build asset in Vite and Rollup

A new `asset` option, such as `asset: 'atomizer.css'`, makes the Vite and Rollup plugins emit the CSS with the bundle, in the build's output directory, instead of writing `outfile`. Before, the file was written outside the build, so a Vite production build could not reference it: `/dist/atomizer.css` was not in the output, and a file in `public/` or imported from `src/` held the previous build's classes.

With `asset`, Vite also adds a stylesheet link to `index.html`, and its dev server serves the CSS and updates it in place as classes are found. esbuild and webpack ignore the option. Without it, nothing changes.
