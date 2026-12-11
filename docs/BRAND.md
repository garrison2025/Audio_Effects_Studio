# Echo Trace identity — 2026-12-11

Approved direction: C / echo trace, warm audio identity. The mark pairs a peach waveform with a lower-amplitude copper echo on a dark plum surface. Brand name remains Slowed Reverb Tools. No change to tool names, routes, keyword records, editor functionality, layout structure or privacy policy.

Palette: #29232c mark surface; #ffbf8c primary waveform; #b77758 echo; #18171d social card background; #fff3e8 wordmark. The navigation keeps its compact responsive HTML wordmark and theme-aware foreground, with refined tracking and a warm accent dot. The mark is the same in light/dark modes to preserve recognition.

- Source: public/logo.svg and scripts/brand-assets.mjs, checked for exact SVG equality at build.
- Local build produces logo.svg, 192px and 512px standard PNG icons, 512px square maskable PNG, 180px Apple touch icon, and 1200 x 630 PNG social card.
- Social card lettering uses outlined Inter Display letterforms (Inter, SIL Open Font License; https://github.com/rsms/inter). No font file or font network request is included.
- Browser favicon, navigation, manifest, Apple icon, Organization logo, OpenGraph/Twitter image and offline icon resources use the same identity.
- Old static social card removed; all derivatives are generated deterministically with Node built-ins, no new package, API or external renderer.
- Tests check valid PNG dimensions, pixel decoding, transparency, maskable safe area, repeatability, all 29 route references, offline cache and live asset parity.
- Physical OS installation, browser icon cache refresh and independent production visual verification are separate from CI.

No claim of trademark clearance.
