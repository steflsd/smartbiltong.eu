# SmartBiltong website (smartbiltong.eu)

Public website and build guide, built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build).

This is the only copy of the build guide and project pages; the old offline journal in `../docs/` was merged in and removed. The working notes left in `../docs/` (bill of materials with prices and sources, roadmap, 3D-printing research) are deliberately not part of the site.

```sh
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # static site in dist/
pnpm run deploy   # build and deploy to Cloudflare Workers (static assets)
```

Deployment uses `cloudflare.config.ts`: a Worker named `smartbiltong` serving `dist/` as static assets, on the custom domains `smartbiltong.eu` and `www.smartbiltong.eu`. Log in once with `pnpm exec cf auth login`.

| Path | Contents |
| --- | --- |
| `src/content/docs/` | Pages: home, kits, how it works, FAQ, waitlist |
| `src/content/docs/guide/` | Step-by-step build guide |
| `src/content/docs/docs/` | Design, food safety, electronics, build log, licensing |
| `src/assets/images/` | All photos and diagrams |
| `src/styles/custom.css` | Colours and small component styles |

Placeholders still to fill: final prices.
