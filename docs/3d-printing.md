# 3D printing research & experiments

These experiments are planned for the Bambu Lab X2D. The parts, materials and settings below still need testing.

## Printable components

| Part | Plan | Status |
| --- | --- | --- |
| 80 / 120 mm drilling templates | Fit the actual tapered SAMLA recess; include four mounting holes, pivot guide and circle marking guide. | Measure and prototype |
| Bolt-on external cutting backing plate | Bolts onto the outside wall through the 4× 4.5 mm M4 mounting holes with a recessed centre pivot socket so the pivot stays anchored after the centre disc separates (fixes V1 pivot jump-out without clamps or scrap wood). | Concept |
| Fixed-radius Dremel circle-cutting jig *(workshop only)* | Rigid PETG/ABS/ASA arm with fixed 37.5 mm and 55 mm pivot holes, 3/4"-12 nose thread (or split clamp collar) and a steel M3/M4 pin/bolt pivot; pairs with the bolt-on backing plate. Personal workshop tooling only—do not bundle as a commercial power-tool attachment. | Concept |
| Wire bending jig | Printed base with metal bending pins; trial 6–7 mm upper and 10–12 mm lower pin diameters, adjust for springback. | Concept |
| Miniature hook | Compare S-hook, compact C-hook and hybrid printed clip with food-contact-rated stainless hook. Target 25–35 mm overall height; fit 5 mm rod. Test geometry and load without food. | Concept |
| Controller enclosure | Removable external housing for future DIY ESP32 controller; ventilation, strain relief and accessible connectors. | Future V2 |

## Optional printed upgrades — V2 design catalogue

These parts are optional V2 prototypes. Prioritise external parts away from food contact, and retain metal fasteners and fine insect mesh.

| Option | Material candidate | Design and verification |
| --- | --- | --- |
| Push-fit rod end caps | TPU | Fit actual 5 mm rods; test pull-off force, creep and retention under full load. Prevent lateral rod movement. |
| Split clamp shaft collars | PETG + metal screw/nut | Alternative to aluminium collars; verify clamping and long-term retention. |
| Fan mounting frame / SAMLA adapter | PETG | Match tapered moulding and actual mounting holes; verify flat seating, airflow and vibration. |
| Fan safety guard | PETG | Test finger access, strength and blade clearance; retain a proven guard until verified. |
| Passive intake grille / removable mesh cartridge | PETG frame + metal insect mesh | Sandwich fine mesh between frames; verify insect exclusion, gaps, cleanability and airflow. Do not substitute coarse printed grille for fine mesh. |
| Controller dock / tool-free fan mount | PETG + metal fasteners | Removable external mount; test retention and cable access. |
| Adjustable humidity sensor holder | PETG | Shield from drips without obstructing sensor airflow; avoid meat contact. |
| Cable clips and strain relief | PETG / TPU | Keep cables secure and clear of blades and moisture. |
| Stacking feet | PETG / TPU | Test stability and loaded strength; do not obstruct ventilation or lid access. |
| Adjustable intake damper | PETG | Experimental airflow adjustment; prevent accidental closure and test loaded airflow. Not a food-safety control. |
| Numbered rod clips | PETG | Identify hanging positions for individual weight tracking; keep away from meat. |
| Printed M4 screws | Not recommended | Retain stainless steel screws, nuts and washers for reliable structural fastening. |

## Dimensional calibration

Proposed starting CAD dimensions for a 0.4 mm nozzle; not guaranteed printer tolerances. Print coupons using the intended material, orientation and slicer settings before committing to parts.

| Feature | Initial dimension |
| --- | --- |
| Sliding hole for 5 mm rod | 5.3–5.5 mm |
| M4 clearance hole | 4.4–4.5 mm |
| Snug mating clearance | 0.1–0.2 mm per side |
| Sliding mating clearance | 0.2–0.3 mm per side |
| Functional wall thickness | 1.8–2.4 mm initial trial |
| Grille bars | 0.9–1.35 mm initial trial; guard strength and opening safety must be tested separately |

![Concept: rod-fit coupon with nominal hole diameters in mm. Measure actual holes, test fit and record results. Not a printable CAD file.](../site/src/assets/images/rod-fit-coupon.svg)

**Suggested sequence:** calibration coupon → TPU end caps → drilling templates → external controller/sensor mounts → ventilation frames and guards. Keep food-contact hooks a separate research track. Publish editable parametric CAD, STEP where appropriate, STL/3MF, tested tolerances and per-part material costs. No optional parts have been designed or tested yet.

## Polypropylene on the X2D

Earlier research suggests the printer has sufficient nozzle, bed and chamber temperature capability for PP, but PP is not confirmed as an officially supported X2D print material and no tested X2D-specific profile has been established. Prior discussion reported AMS 2 Pro PP support; verify exact filament feeding compatibility. Start with an external spool. Adhesion and warping are the main expected challenges. Refer to current manufacturer instructions before selecting a build surface or chamber settings.

**Candidate:** [FormFutura Centaur PP Natural, 500 g](https://www.3djake.at/formfutura/centaur-pp-natural) — previously quoted €34.49, not a confirmed purchase. [Manufacturer product and documentation](https://b2b.formfutura.com/filaments/pp/centaur-pp). Candidate adhesive: [Magigoo PP](https://www.amazon.de/s?k=Magigoo+PP); polypropylene tape is another experimental build surface. Check compatibility with the actual plate. Neither is assumed suitable for food contact.

## Provisional custom filament profile

| Setting | Starting point (untested) |
| --- | --- |
| Nozzle / temperature | 0.4 mm / 250°C |
| Bed / chamber | 85°C / 40°C, subject to printer and filament guidance |
| Layer height | 0.12 mm |
| Speed / first layer | 30–40 mm/s / 15 mm/s |
| Cooling | 20–30% part cooling; auxiliary fan off |
| Brim / infill | 5 mm / 100% |
| Feed | External spool initially |

Starting values from earlier discussion, not a verified profile. Calibrate adhesion, flow, cooling and dimensions on test pieces; record actual settings and results.

## Food-contact material research

Natural PP is promising for chemical resistance; natural PETG/PCTG and PLA Pure are useful geometry-prototype materials. Injection moulding produces a continuous surface and can be part of a controlled, tested manufacturing process, but does not automatically make a product food-safe. Food-contact declarations for filament or resin do not establish finished printed-part compliance. Bambu PLA Pure was previously identified as unsuitable for the prolonged fatty, acidic and humid contact proposed here; verify the current manufacturer instructions before any use.

Single-use hooks would reduce cross-batch contamination; ethanol treatment, sanding, fine layers, solid infill and dedicated clean extrusion hardware do not establish food-contact safety. Evaluate chemical migration under intended conditions, residues, cleanability, creep and strength. No printed hook is approved for meat contact in this project. Use verified food-contact stainless steel for food-contact parts unless a suitable finished-part process is established.

## Prototype economics

At the previously quoted €34.49 / 500 g, a 0.5–1.5 g hook would cost roughly €0.03–€0.10 in filament, or €0.69–€2.07 for twenty, excluding waste, power and other costs. Actual weight to be measured in the slicer.

## Test log & CAD deliverables

| Test | Record |
| --- | --- |
| PP adhesion coupon | Plate, adhesive, temperatures, warping — pending |
| Hook geometry | Rod clearance, finished height, mass, print orientation — pending |
| Mechanical test | Load, duration, deformation, failure mode; proposed 1 kg test load, not a rated capacity — pending |
| Food-contact assessment | Supplier declarations and finished-part suitability — unresolved |

Publish editable CAD, STL/3MF, dimensions, tested slicer profiles and photographs when available. Keep experimental hook files clearly labelled as non-food-contact prototypes.
