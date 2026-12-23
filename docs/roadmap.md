# Roadmap

## V1 completion

- Fit and test shorter hooks and measure usable hanging height. The four rods are installed.
- Repeat the [first manual run](../experiments/airflow/2026-12-11-empty-box-manual.md) with marked settings and a fan-off baseline. Then install the smart controller and sensor. Run the electrical checkout and the airflow tests in `experiments/airflow/`.
- Run drying batch 2 with the [changes proposed after batch 01](../experiments/drying/2026-12-13-batch-01/README.md#proposed-changes-for-batch-2).
- Resolve meat supply and establish a validated food-processing method. Batch 01 was an unvalidated trial.
- Test whether fan-only drying at room temperature works in both summer and winter. Log inside and room temperature and humidity. See [heat](https://smartbiltong.eu/docs/design/#heat-an-open-question).

## V2 prototypes

- Breadboard the independent ESP32-S3 controller and compare readings and fan control with V1.
- Evaluate 20 mm rod placement, improved collars, a printable bending jig with metal pins and a controller enclosure.
- Measure the 80 mm and 120 mm grids and tapered SAMLA recesses. Prototype fitted ventilation templates with a moulding alignment edge, four mounting-hole guides, a centre pilot mark and an optional circle guide. Verify fit before publishing printable and editable files.
- Design a custom PCB and record measured performance.
- Develop a "lite" controller as a simpler, lower-cost alternative to the Arthofer in the smart add-on. Scope: ESP32-S3 module (pre-certified for radio), 12 V barrel input with 3.3 V regulator, one 4-pin fan output (25 kHz PWM via MOSFET, protected tachometer input), one or two Qwiic sensor ports, ESPHome firmware. Cost target: under €10 per assembled board in volume (estimate).
  - Before reusing any Arthofer design files, check the licence in its GitHub repository. Use them only if it allows commercial derivatives, and follow its terms. Otherwise design independently.
  - Path: breadboard ([V2 controller design](../electronics/README.md)) → run alongside the Arthofer in the same box and compare → soldered prototype → KiCad board → small assembled batch → EMC pre-compliance testing.
  - Selling it needs RED, EMC, RoHS, a declaration of conformity, CE marking and WEEE registration. The 12 V supply keeps it outside the Low Voltage Directive. Keep selling the add-on with the Arthofer until the lite board passes.
- Prototype an optional heat module only if the fan-only tests show it is needed.

## Documentation and publishing

- Photograph the vent installation and controller checkout as the build progresses.
- Document upstream terms before redistributing any third-party files. Licences for original project materials are [settled](../LICENSE.md).
- Consider [OSHWA certification](https://certification.oshwa.org/) once the design files are published.

## Repository growth

Add these paths when there are design files, configurations or research notes to put in them.

| Path | Files |
| --- | --- |
| `hardware/v2/` | Revised build records, native CAD and STEP exports |
| `3d-printing/` | Editable designs and STL or 3MF exports for hooks, rod caps, drilling templates and enclosures. Initial printing and material research is in [`docs/3d-printing.md`](3d-printing.md). |
| `electronics/schematics/` and `electronics/pcb/` | KiCad schematic and board sources for the DIY controller |
| `firmware/` | ESPHome YAML and setup notes for the DIY controller |
| `experiments/airflow/` and `experiments/drying/` | Setup notes and measured readings in CSV |
| `experiments/recipes/` | Sourced curing and flavour research with its applicability and limitations |
