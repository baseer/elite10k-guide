# Elite10K field guide

Public site: https://baseer.github.io/elite10k-guide/. Development repository: https://github.com/baseer/Elite10K.

The guide defaults to **weapons v2.84**, the latest recorded server-only install on December 7, 2026. Independent companions remain **HUD v1.35**, **Combo Tiers v0.10**, and **movement v0.1**. Component identities and verification limits are in current-release.json; v2.84 installation/feature evidence is in release-v284-evidence.json. This website update does not install or test the game.

There are **126 selectable versions**. Every release from v2.64 through v2.82 and v2.84 is included; v2.83 is omitted by request. All 106 previously published snapshots are unchanged. Alternative same-version builds are retained under versions/VERSION/revisions and indexed in release-v264-v284-evidence.json. Earlier README notes are preserved in docs/README-before-v284.md.

v2.84 adds configurable Lightning beam/muzzle and independent impact hues, Standard/Red/Blue banks and sharing controls; the cooldown follows beam hue. Hue 0 preserves authored colors and 360 is red. The Hammer charge ring retains consistent proportions across resolutions. Rifle body, combo scoring and damage are preserved.

The current combo defaults are Nice 8+, Amazing 15+, Spectacular 38+, with +10/+20/+30 eligible own-core damage. Angle points cap at 30°, normalized lifetime-weighted perpendicular speed caps at 1000 UU/s, and weighted fully-hidden history can add up to 200%; movement and obstruction recency default to 2. Saved server settings can override defaults. Visibility uses collision samples rather than shader opacity. The explorer accepts already weighted lifetime means. Historical angular/area releases document their own rules and disable the classic movement explorer; their damage calculator accepts a known score. Unchanged weapon models inherit v2.30 and are explicitly outside this edit's gameplay validation.

Read AGENTS.md and docs/ONBOARDING.md before editing. After data changes run:

```powershell
node verify-history.cjs
node verify-movement.cjs
node verify-neutral-gap.cjs
node verify-current-release.cjs
node verify-release-archive.cjs
node verify-archive-browser.cjs
```

The browser check uses Playwright and Edge on Windows. Set PLAYWRIGHT_MODULE when Playwright is installed outside the checkout. It serves its own local HTTP preview, checks all newly added versions at desktop/mobile widths, and saves screenshots and archive-browser-verification.json. To check the deployed site, pass its URL as the first argument.

After index.html changes run node build-routes.cjs and commit generated section entry points. Keep relative paths compatible with /elite10k-guide/. GitHub Pages publishes main; verify the deployment and live content after a push, then sync the development repository's guide/dist mirror with the guide commit and per-file hashes. Full-match, FPS, new native public-join and exhaustive network checks remain unverified; release readiness remains false.
