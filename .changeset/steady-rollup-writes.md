---
'atomizer-plugins': patch
---

fix: wait for the css file to be written before the build ends, so tools that read it right after a build no longer see a missing or empty file
