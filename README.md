# Smart Biltong Dryer

A build and learning repo for a repairable biltong box based on a 65 L IKEA SAMLA. The project records construction, part costs, design decisions and experiments as it works towards a public open-source release, with official kits sold as SmartBiltong.

**V1 is in testing.** The manual SAMLA cabinet is built and running initial trials. See [project status](https://smartbiltong.eu/status/) for current hardware state, and [`experiments/`](experiments/) for airflow and drying logs. The cabinet is experimental and has no validated food-processing method. [Food-safety notes](https://smartbiltong.eu/docs/food-safety/)

## Start here

1. Review the [V1 hardware record](hardware/v1/README.md) and [bill of materials](docs/bill-of-materials.md).
2. Follow the [build guide](https://smartbiltong.eu/guide/) for the tested rod installation, ventilation cutouts and planned electronics layout.
3. Check the [build log](https://smartbiltong.eu/docs/build-log/) for decisions and observations, [`experiments/airflow/`](experiments/airflow/README.md) and [`experiments/drying/`](experiments/drying/README.md) for test runs, the [V2 ESP32-S3 controller design](electronics/README.md), and the [roadmap](docs/roadmap.md) for upcoming work.

## Repository layout

| Location | Contents |
| --- | --- |
| [`site/`](site/) | Website and the only copy of the build guide, design, electronics, food-safety, build log and licensing pages, with all photos and diagrams (Astro + Starlight) |
| [`docs/`](docs/) | Working notes that aren't on the site: bill of materials, roadmap and 3D-printing research |
| [`hardware/v1/`](hardware/v1/) | Status and references for the SAMLA build with the Arthofer controller |
| [`electronics/`](electronics/) | V2 ESP32-S3 controller design and future KiCad hardware files |
| [`experiments/`](experiments/) | Airflow tests, drying batch logs and unvalidated curing/recipe research notes |

The [roadmap](docs/roadmap.md#repository-growth) maps out where V2 hardware, printable parts, electronics, firmware and experiment data will go as they become available.

## Read and edit the docs

The build guide and project pages live in [`site/src/content/docs/`](site/src/content/docs/) and are published at [smartbiltong.eu](https://smartbiltong.eu). That is the only copy: edit the pages there, not elsewhere. Photos and diagrams live in [`site/src/assets/images/`](site/src/assets/images/); keep diagrams as SVGs, and give build photos alt text and a caption at the relevant step. See [`site/README.md`](site/README.md) to run the site locally.

See the [changelog](CHANGELOG.md) for project history. The project is open source: CERN-OHL-S-2.0 for hardware, CC BY-SA 4.0 for documentation and MIT for firmware. See the [licensing page](https://smartbiltong.eu/docs/licensing/) for details, the trademark note and the V1 controller’s upstream sources.
