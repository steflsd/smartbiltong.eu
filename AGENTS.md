# Repository notes

## Single source of truth

- Public build guide, design, electronics, food-safety, build log, status, lab and licensing pages live **only** in `site/src/content/docs/`. Edit them there; do not create duplicate copies in `docs/`.
- Working notes that stay off the site live in `docs/` (BOM with prices/sources, roadmap, 3D-printing research), `hardware/`, `electronics/`, and `experiments/`.
- Keep `site/src/content/docs/status.md` as the live status summary rather than repeating changing status across multiple READMEs.

## Experiments

- Airflow runs live in `experiments/airflow/`.
- Drying batches live in `experiments/drying/YYYY-MM-DD-batch-NN/` with `README.md`, `readings.csv`, and `pieces.csv`. Update the batch index in `experiments/drying/README.md` when adding a batch.
- Keep food-safety caveats intact: cabinet measurements and recipe notes are experimental and not a validated food-processing protocol.

## Website (`site/`)

- Astro + Starlight site deployed to Cloudflare Workers (`smartbiltong.eu`).
- Commands (run from `site/`): `pnpm dev`, `pnpm build`, `pnpm run deploy:dry`, `pnpm run deploy`.
- When running the dev server in the background, use `astro dev --background` (manage with `astro dev status` / `astro dev logs` / `astro dev stop`).
- Never bypass `pnpm run check:legal` or commit `.env` secrets.
