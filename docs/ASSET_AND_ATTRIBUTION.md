# Assets and Attribution

## Client authorization

This repository presents a client-authorized portfolio edition of a real
engagement. The brand name, logo, copy, and visual direction shown are
displayed with the client's permission for portfolio and recruiting
purposes. Public visibility of this repository does **not** grant
permission to copy, redistribute, sell, deploy, or otherwise reuse the
brand name, logo, photography, or visual design shown here. See
[`LICENSE`](../LICENSE) for the full rights statement.

## Store/partner marks disclaimer

The Home page displays a small set of well-known retailer marks (store
logos) purely as an illustrative "shop anywhere, ship to your mailbox"
concept. Those names and logos are trademarks of their respective owners.
BM Envios has no official affiliation with any of the stores shown, and
this repository claims none.

## Source-asset policy

- The BM Envios wordmark displayed in the header and footer is an optimized
  WebP derivative of the client-authorized transparent PNG master supplied
  for this project. The public derivative preserves the original artwork,
  proportions, transparency, and brand colors.
- Photography used across the site is sourced from the project's approved
  design reference material and is shown under the same client-approved
  portfolio permission described above.
- The six screenshots under [`docs/screenshots/`](./screenshots/) are
  direct captures of the running application (see the table below for
  exact provenance), converted to WebP without cropping, upscaling, added
  frames, or content alteration. None contain entered personal data,
  browser chrome, developer tools, or local filesystem paths.
- Upstream provenance of the design reference material itself (i.e., what
  the client's original source used before it reached this project) has
  not been independently verified and is not claimed here. Do not reuse
  any image from this repository without your own licensing check.

## Screenshot provenance

| Public file | Source (internal evidence) | Source dimensions | Output dimensions | Source bytes | Output bytes | Reduction |
|---|---|---|---|---|---|---|
| `home-desktop-es.webp` | `home-es-1440.png` | 1440×3710 | 1440×3710 | 2,045,318 | 278,550 | 86.4% |
| `home-mobile-es.webp` | `home-es-390.png` | 390×5012 | 390×5012 | 939,981 | 172,994 | 81.6% |
| `services-desktop-en.webp` | `services-en-1440.png` | 1440×2891 | 1440×2891 | 1,375,568 | 203,868 | 85.2% |
| `air-freight-mobile-en.webp` | `air_freight-en-390.png` | 390×3440 | 390×3440 | 404,574 | 103,512 | 74.4% |
| `quote-desktop-es.webp` | `quote-es-1440.png` | 1440×1733 | 1440×1733 | 747,420 | 87,214 | 88.3% |
| `registration-mobile-en.webp` | `registration-en-390.png` | 390×2207 | 390×2207 | 301,886 | 58,630 | 80.6% |

All six sources were already at or below the contract's maximum widths
(1440 px desktop, 390 px mobile), so processing was a lossy WebP re-encode
at quality 80 with no resize and no upscaling. Full SHA-256 checksums for
every source and output file are recorded in
internal QA records that are intentionally not published.

## Dependency licenses

Production and build-tool dependencies use standard permissive open-source
licenses: **MIT, Apache-2.0, BSD-3-Clause, ISC, 0BSD, and CC-BY-4.0**. One
native binary dependency, the `libvips` image-processing library packaged
inside `sharp` (used during asset preparation and available to Next.js for
image optimization during build or runtime, depending on deployment), is licensed
**LGPL-3.0-or-later**. This does not make the application itself
LGPL-licensed; it is noted here for transparency. See
[`THIRD_PARTY_NOTICES.md`](../THIRD_PARTY_NOTICES.md) for the full
dependency notice and each package's own license terms, which govern that
package's use.

No asset-license provenance beyond what is stated above is claimed; this
document does not assert rights that are not evidenced by the project's
own approved source material.
