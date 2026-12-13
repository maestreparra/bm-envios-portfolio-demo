# Third-Party Notices

This project's own source code is provided under the terms in
[`LICENSE`](./LICENSE) (all rights reserved, portfolio-source). This file
lists the open-source software this project depends on. Each listed
package remains governed by its own license, which continues to apply to
that package regardless of the license of this repository as a whole. Full
license texts are not reproduced here; they are available from each
package's own repository or npm registry page.

## Runtime dependencies

| Package | License |
|---|---|
| `next` | MIT |
| `react`, `react-dom` | MIT |
| `next-intl` | MIT |
| `@mui/material`, `@mui/material-nextjs`, `@mui/icons-material` | MIT |
| `@emotion/react`, `@emotion/styled`, `@emotion/cache` | MIT |
| `sharp` (available to Next.js for image optimization during build or runtime, depending on deployment) | Apache-2.0 |
| `@img/sharp-libvips-*` (native `libvips` binary packaged by `sharp`) | **LGPL-3.0-or-later** |

## Development and build tooling

| Package | License |
|---|---|
| `typescript` | Apache-2.0 |
| `eslint`, `eslint-config-next` | MIT |
| `vite`, `vitest`, `@vitejs/plugin-react` | MIT |
| `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event` | MIT |
| `jsdom` | MIT |
| `@playwright/test`, `playwright`, `playwright-core` | Apache-2.0 |
| `@axe-core/playwright` | MPL-2.0 |
| Transitive dependencies (build tooling, polyfills, type packages) | Predominantly MIT, Apache-2.0, BSD-3-Clause, ISC, 0BSD, and CC-BY-4.0 |

The LGPL-3.0-or-later notice above applies specifically to the `libvips`
native binary that `sharp` packages as an image-processing dependency, not
to this project's own application code. `sharp` is also used directly
during asset preparation (converting screenshots and source images to
WebP), in addition to its role in Next.js image optimization where the
selected build and deployment mode uses it.

## Store and brand marks

Store/retailer names and logos shown on the Home page are trademarks of
their respective owners. This project claims no affiliation with, and has
no official relationship to, any of the stores shown; see
[`docs/ASSET_AND_ATTRIBUTION.md`](./docs/ASSET_AND_ATTRIBUTION.md) for the
full disclaimer.

## Visual assets

Photography, brand marks, and visual design shown in this repository are
displayed under a separate, limited, client-authorized portfolio
permission described in [`docs/ASSET_AND_ATTRIBUTION.md`](./docs/ASSET_AND_ATTRIBUTION.md)
and [`LICENSE`](./LICENSE). They are not licensed under any of the
open-source terms listed above.
