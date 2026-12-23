---
title: Design
description: The design goals behind SmartBiltong.
---

- **65 L enclosure:** IKEA SAMLA, nominal 56 × 39 × 42 cm
- **Ventilation:** 80 mm PWM exhaust fan and 120 mm passive intake
- **Hanging:** four 5 mm stainless rods, 400 mm long

The target is a 2–2.5 kg batch of long strips with the fat cap kept on. The lid stays fully removable. All electrical parts sit on the outside walls or outside the cabinet. There's no heater: fan speed is adjustable, and room conditions determine the drying air.

![Side view, not to scale. Air enters low on one end and is extracted high on the opposite end.](../../../assets/images/airflow.svg)

## Principles

- **Repairable:** standard parts, standard screws, nothing glued.
- **Low voltage:** 12 V only, with no mains power in or on the box.
- **No waste on upgrade:** SmartBiltong Connect reuses SmartBiltong Base's fan, power supply and holes.
- **Food contact in stainless:** the rods are sold as 304 stainless steel. Hook material is still under review. No printed parts touch food.

## Heat: an open question

The dryer has no heater, for the reasons in [how it works](/how-it-works/#why-theres-no-heater). Whether one is ever needed will be decided with data: inside and room temperature and humidity, logged during fan-only runs in summer and winter.

If fan-only drying turns out too slow, or the humidity stays too high, a heat module would follow these rules:

- The heat source stays outside the box or runs on low voltage: for example a heat mat under the box, or a 12 V or 24 V PTC heater near the intake, on its own power supply.
- An independent thermostat with a probe inside the box controls it, plus a hard over-temperature cut-off that doesn't depend on Home Assistant.
- With SmartBiltong Connect, a certified smart plug switched from the humidity reading can add control on top of that thermostat.
- It's a separate optional module, never part of SmartBiltong Base.
