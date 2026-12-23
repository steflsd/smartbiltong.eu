---
title: Electronics
description: The 12 V electrical system, the smart controller and the planned own-design controller.
---

## SmartBiltong Base

A 12 V regulated power supply feeds a 4-pin PWM speed controller, which drives the Arctic P8 fan. Everything sits outside the box.

## SmartBiltong Connect

We plan to test the [Arthofer ESP32-S2 Wi-Fi Fan Controller](https://fancontroller.arthofer.dev/) (Rev 3.3).

| Feature | Spec |
| --- | --- |
| Power input | 5.5 × 2.1 mm barrel, centre positive, 12 V ±5 %, regulated supply only |
| Fan outputs | 4 × 4-pin, 25 kHz PWM, fan speed reported as RPM |
| Sensors | Onboard HDC1080 for room air; Qwiic port for the SHT41 inside the box |
| Firmware | ESPHome, pre-flashed, with Home Assistant integration |
| Environment | 5–40 °C, 5–85 % RH non-condensing: mount outside the box |
| Board | 70 × 45 mm bare board, 4 × 3.2 mm holes on a 60 × 35 mm pattern, no enclosure |
| Compliance | CE (RED) marked, RoHS compliant |

The SHT41 and the onboard HDC1080 share the I²C bus without conflict (addresses 0x44 and 0x40). The USB-C port powers only the microcontroller, not the fans. Specs are from the [Rev 3.3 datasheet](https://fancontroller.arthofer.dev/reference/datasheet/), checked 5 December 2026.

![How the controller, sensors, fan and Home Assistant connect. Architecture only, not a wiring diagram.](../../../assets/images/controller-architecture.svg)

## Planned monitoring

Inside and room temperature and humidity, fan speed and RPM, and batch start. Planned alerts would flag a stalled fan or a failed sensor. Ventilation alone can't hold the temperature or humidity at a set point; it can only move room air through the box. None of these readings prove the meat is safe.

## Own controller

A simpler ESP32-S3 controller, designed for this dryer, is in development as a learning project.
