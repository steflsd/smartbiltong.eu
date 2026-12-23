# V1 SAMLA dryer

The first build uses a 65 L IKEA SAMLA with a manual Aideepen CNY-F-A5-PRO fan controller. This record summarises the physical build alongside the [design](https://smartbiltong.eu/docs/design/), [bill of materials](../../docs/bill-of-materials.md) and [build guide](https://smartbiltong.eu/guide/).

| Assembly | V1 configuration |
| --- | --- |
| Enclosure and hanging rods | Four 5 × 400 mm stainless rods, 25 mm below the top of the lid lip. The lid remains removable. |
| Hooks | 80 mm hooks were returned (too long). Testing compact 28 mm hooks and hand-bent 2 mm wire prototypes; see [hook notes](https://smartbiltong.eu/guide/hooks/). |
| Ventilation | 75 mm exhaust and 110 mm passive intake. 120 mm intake mesh on M4 × 12 mm screws; 80 mm exhaust mesh and Arctic P8 on M4 × 35 mm screws (no outer fan guard). [Assembly details and photos](https://smartbiltong.eu/guide/vent-assembly/) |
| Controller and monitoring | Running on the manual Aideepen PWM controller. Smart control (Arthofer + SHT41 + Home Assistant) is next; see [electronics notes](https://smartbiltong.eu/docs/electronics/). |

For live progress, see [project status](https://smartbiltong.eu/status/) and the [build log](https://smartbiltong.eu/docs/build-log/). Test runs live in [`experiments/airflow/`](../../experiments/airflow/README.md) and [`experiments/drying/`](../../experiments/drying/README.md).
