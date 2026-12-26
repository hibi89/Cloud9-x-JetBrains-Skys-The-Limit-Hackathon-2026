# LAST FLEX — Find the ban that breaks your five

Cloud9 × JetBrains · Category 2 · Draft preparation

A coach sees two open roles and one playable champion in each column. The spreadsheet looks fine until both players reach for Poppy.

LAST FLEX lets a coach rehearse that mistake before a match. Change Blue's third pick, step through the second ban phase and see exactly which positions lose a legal assignment. The reply map makes every tested counterexample playable. Locking Gnar removes him from Red's ban targets, so the rewind also shows which opponent action had to change.

In the scripted third game, Vi leaves six breaking replies out of thirty. Gnar leaves two. A second implementation in Python checked every lineup across 2,580 synthetic branches. A per-role availability check would have missed 36 impossible positions. These counts measure lineup feasibility within the drill, not competitive win rates.

I adapted SOVIA's resource-conflict design to champion assignment, built a local JavaScript solver and used JetBrains PyCharm's command-line tooling on the Python verification and packaging code. The public repository includes the project style, tool evidence, test cases, methodology and offline build. No external service or private model is needed.
