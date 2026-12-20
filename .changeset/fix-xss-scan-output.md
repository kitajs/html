---
'@kitajs/ts-html-plugin': patch
---

Fix `xss-scan` dropping findings that share a position with a finding in another file, and
truncating large reports when its output is piped. Replace Chalk and Yargs with Node.js
built-ins.
