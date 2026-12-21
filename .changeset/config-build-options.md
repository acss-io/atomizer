---
'atomizer': minor
---

feat(atomizer): build options in the config file, `--banner` and `--config-outfile`

- `banner`, `bumpMQ`, `helpersNamespace`, `namespace`, `rtl`, `rules` and `verbose` can now be set in the config file; a command line value still wins (#494).
- New `--banner [text]` option adds a comment to the top of the generated CSS (#118).
- New `--config-outfile [file]` option writes the final config, with every class name found, as JSON or a `.js` module (#65).
