# V1 empty-cabinet airflow test

**Status:** [First manual check complete](2026-12-11-empty-box-manual.md). The instrumented test below is planned. It will document how the assembled V1 cabinet responds at different fan settings. [Drying batch 01](../drying/2026-12-13-batch-01/README.md) went ahead before it, on the manual controller. [V1 hardware record](../../hardware/v1/README.md)

## Setup and procedure

1. Finish the [sensor and controller steps](https://smartbiltong.eu/guide/connect/). Fit the tray, intake mesh, exhaust mesh and, if used, the fan guard. Close the lid and leave the hanging rods empty.
2. Record the cabinet configuration, sensor locations and room conditions. Take a fan-off baseline for indoor and cabinet temperature and relative humidity.
3. Run several fan duty settings with the same tray, mesh and lid configuration. Record the commanded duty and reported RPM, then observe the direction of air movement at both vents using a light strip held outside each opening and clear of the blades.
4. Record the elapsed time for each reading. Repeat the same settings after changing one part of the setup, such as the tray position, if you want to compare configurations.

## Recording a run

Keep the setup notes and timestamped CSV together in this directory. Use one row per reading. Leave unmeasured values blank and explain them in the setup notes. Record the airflow direction and observations such as vibration, stalls or visible obstruction in `notes`.

```csv
timestamp,elapsed_s,fan_duty_pct,fan_rpm,cabinet_temp_c,cabinet_rh_pct,ambient_temp_c,ambient_rh_pct,notes
```

The strip shows local flow direction. A calibrated measurement would be needed to report airflow volume. For limits on what cabinet measurements can show about food use, see the [food-safety notes](https://smartbiltong.eu/docs/food-safety/).

## Phase 2 — Damp-sponge uniformity test (planned)

Instead of wasting meat while tuning airflow, use identical cellulose sponges (saturated and squeezed to the same starting mass, e.g. ±1 g) hung across all four rods to measure **drying uniformity** rather than raw speed.

- **Positions:** Hang sponges at repeatable positions across the four rods (e.g. intake-side, middle and exhaust-side positions) and weigh each sponge at fixed intervals (e.g. 2 h, 4 h, 8 h, 24 h) across several fan duty settings.
- **Zero-cost metrics from V1 sensors:** Log internal and ambient temperature/RH, fan RPM and **absolute humidity delta** ($\Delta\text{AH}$ in $\text{g/m}^3$, calculated in Home Assistant from the ambient HDC1080 and internal SHT41 readings) to track moisture pickup.
- **Goal:** Identify stagnant corners or overly strong local jets so the cabinet dries evenly across all hanging positions.

```csv
timestamp,elapsed_h,fan_duty_pct,fan_rpm,position_id,sponge_mass_g,cabinet_temp_c,cabinet_rh_pct,ambient_temp_c,ambient_rh_pct,notes
```

## Ventilation configurations to compare (V1 vs V2)

Keep **side extraction** for V1 and collect baseline sponge data first. Only change vent geometry in V2 if measurements show meaningful unevenness.

| Configuration | Potential advantage | Potential disadvantage |
| --- | --- | --- |
| **Side extraction** *(V1)* | Removable lid, wire-free lid, diagonal airflow | Possible stagnant corners |
| **Top extraction** *(traditional)* | More symmetrical upward airflow | Fan/wiring attached to lid |
| **Central bottom intake** *(vertical)* | Potentially more uniform distribution | Drip-tray obstruction, requires raised feet |

## Optional future instrumentation (not required for V1)

- **Integrated weight measurement (load cells):** Strain-gauge load cells (e.g. HX711 + bar/rod mount or hanging-hook load cell) could stream live weight-loss curves into Home Assistant. Cool future experiment, though it adds cost, wiring complexity and long-duration zero-drift/creep calibration—manual scale checks are simpler and more reliable for V1.
- **Hot-wire anemometer:** Better suited than a propeller anemometer for measuring gentle low-velocity airflow at specific points inside a small enclosure.
- **Water activity ($a_w$) measurement:** Relevant only if pursuing formal food-safety/process validation later (lab instruments are expensive and separate from mechanical airflow tuning).
