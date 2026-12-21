# Elite10K field guide

Updated December 21, 2026. Weapons v3.48 and optional HUD v2.04 are installed on the client and server. The guide uses verified package defaults for projectile speeds and Stinger burst refill. Other calculator figures carry forward the December 18 guide model. Live joining and full-match behavior remain unverified. See changes.html and release-through-20261221-evidence.json. All 128 prior snapshots are preserved.

The inherited combo explorer model uses the 20–30% weighted hidden-history ramp, maximum 400%, obstruction recency 3 and sample interval 0.04 seconds. Other numerical fields retain the explicitly inherited historical v2.30 snapshot and are not newly gameplay-validated. No full-match/FPS proof; release readiness is false.

Read AGENTS.md and docs/ONBOARDING.md. Run node verify-history.cjs, node verify-movement.cjs, node verify-neutral-gap.cjs, node verify-current-release.cjs, node verify-release-archive.cjs and node verify-december-update.cjs. Run node build-routes.cjs after shell changes.

Historical onboarding and architecture notes remain in docs/README-before-v284.md.
