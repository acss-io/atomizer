---
'atomizer': patch
---

fix: keep `:left`, `:right` and `:first` selectors (for example `Mend(0):l`) out of combined rules, so they no longer break other classes that share the same declaration (#580). Combining selectors is also much faster on large stylesheets (#234); the generated CSS is otherwise unchanged.
