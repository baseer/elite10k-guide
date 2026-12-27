Latest preserved release: weapons v4.07 and optional HUD v2.65. December 26 receipts record installation on the local client and loopback practice server. A fresh client hash check instead matches weapons v4.05 / HUD v2.62; the cause was not established and files were left unchanged. The latest pair adds shared-color recovery, suicide victim colors and stock health-material restoration. Pair weapons 4.06+ with HUD 2.63+. Public-server deployment and natural full-match behavior were not rechecked; calculator values retain their documented inherited model.

December 26 update: 240 selectable versions; all 237 earlier snapshot files preserved byte-for-byte. See release-through-20261226-evidence.json. Creator-ID prototype remains investigation-only.

# Elite10K field guide

Weapons v4.04 and optional HUD v2.26 are installed on the local client and loopback practice server. Projectile weapon-bar icons now default On. Spectacular adds 40 damage, with the 210 cap retained. HUD 2.26 reduces repeated scorecard work. Public-server deployment and live full-match behavior were not rechecked; other calculator fields retain their documented inherited model. Matching preserved and local hashes checked against the new installation receipts.



Intermediate release archive restored: 237 selectable snapshots, 106 added. The original 131 snapshots remain byte-exact. Global release changes appear on Overview; left-hand sections filter the same history to the relevant weapon or system, including version comparisons. Staged and record-only entries are labeled. See release-intermediate-archive-evidence.json and run verify-intermediate-archive.cjs.



Updated December 24, 2026. Weapons v4.03 and optional HUD v2.25 are installed on the local client and loopback practice server. Public-server deployment was not rechecked. Spectacular now adds 40 damage; Nice adds 10 and Amazing adds 20, with the 210 cap retained. Other calculator values inherit the December 21 model unless explicitly noted. Live full-match behavior remains unverified. All 130 prior snapshots are preserved. See changes.html and release-through-20261224-evidence.json.

The inherited combo explorer model uses the 20–30% weighted hidden-history ramp, maximum 400%, obstruction recency 3 and sample interval 0.04 seconds. Other numerical fields retain the explicitly inherited historical v2.30 snapshot and are not newly gameplay-validated. No full-match/FPS proof; release readiness is false.

Read AGENTS.md and docs/ONBOARDING.md. Run node verify-history.cjs, node verify-movement.cjs, node verify-neutral-gap.cjs, node verify-current-release.cjs, node verify-release-archive.cjs and node verify-december-update.cjs. Run node build-routes.cjs after shell changes.

Historical onboarding and architecture notes remain in docs/README-before-v284.md.
