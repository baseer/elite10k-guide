# Elite10K field guide

Updated December 24, 2026. Weapons v4.03 and optional HUD v2.25 are installed on the local client and loopback practice server. Public-server deployment was not rechecked. Spectacular now adds 40 damage; Nice adds 10 and Amazing adds 20, with the 210 cap retained. Other calculator values inherit the December 21 model unless explicitly noted. Live full-match behavior remains unverified. All 130 prior snapshots are preserved. See changes.html and release-through-20261224-evidence.json.

The inherited combo explorer model uses the 20–30% weighted hidden-history ramp, maximum 400%, obstruction recency 3 and sample interval 0.04 seconds. Other numerical fields retain the explicitly inherited historical v2.30 snapshot and are not newly gameplay-validated. No full-match/FPS proof; release readiness is false.

Read AGENTS.md and docs/ONBOARDING.md. Run node verify-history.cjs, node verify-movement.cjs, node verify-neutral-gap.cjs, node verify-current-release.cjs, node verify-release-archive.cjs and node verify-december-update.cjs. Run node build-routes.cjs after shell changes.

Historical onboarding and architecture notes remain in docs/README-before-v284.md.
