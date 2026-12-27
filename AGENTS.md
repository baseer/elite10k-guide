Latest preserved release: weapons v4.07 and optional HUD v2.65. December 26 receipts record installation on the local client and loopback practice server. A fresh client hash check instead matches weapons v4.05 / HUD v2.62; the cause was not established and files were left unchanged. The latest pair adds shared-color recovery, suicide victim colors and stock health-material restoration. Pair weapons 4.06+ with HUD 2.63+. Public-server deployment and natural full-match behavior were not rechecked; calculator values retain their documented inherited model.

December 26 update: 240 selectable versions; all 237 earlier snapshot files preserved byte-for-byte. See release-through-20261226-evidence.json. Creator-ID prototype remains investigation-only.

Weapons v4.04 and optional HUD v2.26 are installed on the local client and loopback practice server. Projectile weapon-bar icons now default On. Spectacular adds 40 damage, with the 210 cap retained. HUD 2.26 reduces repeated scorecard work. Public-server deployment and live full-match behavior were not rechecked; other calculator fields retain their documented inherited model. Matching preserved and local hashes checked against the new installation receipts.

Intermediate release archive restored: 237 selectable snapshots, 106 added. The original 131 snapshots remain byte-exact. Global release changes appear on Overview; left-hand sections filter the same history to the relevant weapon or system, including version comparisons. Staged and record-only entries are labeled. See release-intermediate-archive-evidence.json and run verify-intermediate-archive.cjs.

Updated December 24, 2026. Weapons v4.03 and optional HUD v2.25 are installed on the local client and loopback practice server. Public-server deployment was not rechecked. Spectacular now adds 40 damage; Nice adds 10 and Amazing adds 20, with the 210 cap retained. Other calculator values inherit the December 21 model unless explicitly noted. Live full-match behavior remains unverified. All 130 prior snapshots remain byte-exact. See release-through-20261224-evidence.json and changes.html. Run verify-december24.cjs with the existing numerical and browser checks.

Current guide updated December 21, 2026. Weapons v3.48 and optional HUD v2.04 are installed on the client and server. The guide uses verified package defaults for projectile speeds and Stinger burst refill. Other calculator figures carry forward the December 18 guide model. Live joining and full-match behavior remain unverified. See release-through-20261221-evidence.json for package identities and prior snapshot hashes. Earlier current-status notes are historical.

Current guide updated December 18, 2026. The server files match weapons v3.43 and HUD v2.02. The local client files match weapons v3.30 and HUD v1.67. The calculators carry forward the v3.30 guide model, including its historical v2.30 weapon figures. Live joining and full-match behavior remain unverified. See release-through-20261218-evidence.json for package identities and prior snapshot hashes. Earlier current-status notes are historical.

Current guide updated December 12, 2026: weapons v3.30 and HUD v1.67 installed client and server. Default guide v3.30; 127 selectable snapshots, with all 126 prior snapshot files preserved exactly. Intervening revisions are documented in changes.html and release-through-20261212-evidence.json. Current obstruction uses weighted-history ramp 20–30%, maximum400%, recency3, interval0.04; no separate obstruction-angle gate. Other numerical fields inherit v2.30 without new gameplay validation. Run verify-december-update.cjs and verify-december-browser.cjs alongside the checks below. Older current-status notes below are historical.

Archive updated 2026-12-07: 126 selectable versions through v2.84. Default guide and latest confirmed server install v2.84; independent HUD v1.35 and Combo Tiers v0.10. All intervening releases and same-version revisions were freshly hash-checked. See release-v264-v284-evidence.json. All 106 pre-update snapshots remain unchanged. Earlier notes below are historical.

Current guide: weapons v2.82 / Combo Tiers v0.10 / HUD v1.35 (2026-12-07). Server-only recorded installation. Defaults 8/15/38, angle cap 30°, lifetime speed cap 1000, obstruction bonus 200%, movement/obstruction R=2; damage +10/+20/+30. See current-release.json and release-v282-evidence.json. The 106 prior snapshots are preserved; other numerical fields inherit v2.30. Earlier status notes below are historical.

v2.63 combo scoring corrected: thresholds 8/20/40, 1–2.5× distance factor, no separate minimum separation. Verified against preserved v2.63 bytecode; see combo-v263-bytecode-evidence.json. Other inherited numerical fields remain outside that check. Earlier notes below are historical.

Archive coverage: 106 selectable versions, including every v2.0–v2.63 release. Newly restored entries use freshly hash-checked artifacts and preserved receipts; modelProvenance identifies inherited calculator data, explicitly disclosed on every section. All 57 previously published snapshots are preserved.

v2.63 is selectable and the default guide version. Its numerical model explicitly inherits v2.30 without new gameplay validation; all 57 prior snapshots remain unchanged.

Latest installed status (2026-12-05): weapons v2.63, optional HUD v1.33, movement v0.1. See current-release.json and the v263/HUD-v133 evidence. Calculators retain the historical v2.30 snapshot; earlier descriptions below concern that model. Cross-map creator persistence is investigation-only, not installed.

# Elite10K guide agent instructions

Read README.md, docs/ONBOARDING.md and current-release.json before editing.
This repo publishes https://baseer.github.io/elite10k-guide/ through GitHub Pages.
The development repo is https://github.com/baseer/Elite10K; cooked packages and
build recipes belong there. The older chatgpt.site guide is historical.

Only verified preserved release artifacts establish current game behavior.
Installed client packages may have been overwritten by older server downloads.
Keep weapons, optional HUD and movement settings versions/hashes separate.
Current weapons v2.30, HUD v2.30 and movement v0.1 are recorded in current-release.json.
Original Elite means B19 SHA256 A17869BA76025E0F4FC3B9D52F37A271AF363E4760561AAB094DB82D4DD861CF.

Update comparison-data.json, its JS wrapper, versions-data.js, the selected
version's JSON, versions/releases.json and applicable evidence together.
Preserve prior same-version data under versions/VERSION/revisions before changing
it. Preserve every unrelated historical snapshot. Never rebuild history using
an older external script that discards appended releases.

Run node verify-history.cjs, node verify-movement.cjs, node verify-neutral-gap.cjs
and node verify-current-release.cjs after release/model changes. Run relevant
browser checks at desktop/mobile sizes for changed presentation. Preserve
shareable URL behavior and all existing calculators/sections.

After index.html changes run node build-routes.cjs and commit generated section
entry points. Use relative base paths compatible with /elite10k-guide/ hosting.
Serve over HTTP for previews. Do not silently change package versions or treat
ideal distance/time models as in-game network measurements. Native Flak decay
is age-based; constant-speed distance is an approximation.

Separate recorded runtime/deployment evidence from checks performed in this edit.
When publication is requested, push the authorized changes, check GitHub Pages
build status and verify live content. Never claim publication from a local test.

Archived v2.13 includes the Bullseye/Precise lethal settlement fix, 1,750-UU maximum-strength direct/splash eligibility, unchanged combo bonuses, Stinger recovery 0.45 s and ammo 50/120/200, zero Flak-primary/Bio momentum, and ground-dodge delay 0.125 s. See release-v213-evidence.json. All 51 prior snapshots remain unchanged.

Current installed weapons v2.30 is recorded in release-v230-evidence.json. Spectacular requires score 32+ and separation of at least two reference dodges. The release uses the tabbed Custom weapon effects and independent Weapon switch colors UI; Shock beam/core are defaults and training prediction remains. Prior snapshots stay unchanged. Numerical fields outside this targeted update inherit the earlier guide model.
