---
title: Parts list
description: Components used on the manual V1 prototype and the parts planned for Connect.
---

These are the parts we used on the first prototype. The [planned kits](/kits/) may differ. Check the dimensions on your own box before cutting.

**Approximate V1 parts cost:** around **€56** in hardware, mesh, fan, power adapter and speed control used per dryer, plus **~€10** for the IKEA SAMLA 65&nbsp;L box and lid and **~€8.50** for a drip tray (**~€75 total**, or **~€81** with an inside thermo-hygrometer). That counts only the quantities used in one dryer and excludes reusable tools, shipping and multi-pack leftovers. See the detailed [bill of materials on GitHub](https://github.com/steflsd/smartbiltong.eu/blob/main/docs/bill-of-materials.md).

## Cabinet and hanging hardware

| Quantity | Part | V1 specification |
| --- | --- | --- |
| 1 | Box and lid | IKEA SAMLA 65 L, 56 × 39 × 42 cm |
| 4 | Rods | 304 stainless steel, 5 mm diameter × 400 mm |
| 8 | Shaft collars | Aluminium, 5.05 mm bore, 10 mm outside diameter, 5 mm wide, with grub screws |
| 1 | Drip tray | Easy-clean tray that fits the floor and clears the intake |

**Hooks are still in development.** The 28 mm hooks fit the rods but the lower curve looks too small. The wire we bought for prototypes has no verified food-contact documentation. See [hook trials](/guide/hooks/).

## Ventilation

| Location | Hardware | Hole in the box | Fasteners |
| --- | --- | --- | --- |
| Exhaust | 80 mm aluminium mesh and one Arctic P8 PWM PST 80 × 25 mm fan | 75 mm diameter | 4 × M4 × 35 mm |
| Intake | 120 mm aluminium mesh | 110 mm diameter | 4 × M4 × 12 mm |

We used stainless button-head screws, eight M4 nuts and sixteen washers. The exhaust screw length is for the build without a fan guard. [Check the mounting order](/guide/vent-assembly/) before choosing screws for a different stack.

## Manual control

- One Mean Well GST25E12-P1J regulated 12 V, 25 W supply with a 5.5 × 2.1 mm centre-positive plug
- One Aideepen CNY-F-A5-PRO four-pin PWM speed controller
- One matching female DC socket with screw terminals
- Red and black 22 AWG insulated wire, about 40 cm total

We used a battery thermo-hygrometer inside and a separate room sensor for the [first test](/lab/). The manual controller enclosure is still in development.

## Planned Connect upgrade

**Wait for [Connect](/guide/connect/) testing before ordering these parts.** We’re evaluating an Arthofer ESP32-S2 Wi-Fi Fan Controller Rev 3.3, an SHT41 humidity/temperature sensor and a compatible I²C cable, and still need to verify the sensor connector, enclosure and mount.
