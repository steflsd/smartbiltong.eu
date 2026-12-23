# V2 ESP32-S3 controller

An independent, simpler replacement for the V1 Arthofer controller, designed for this dryer. It runs ESPHome and integrates with Home Assistant.

**Status:** breadboard testing. Nothing here is validated yet. KiCad sources will go in `schematics/` and `pcb/`, and ESPHome config in [`firmware/`](../docs/roadmap.md#repository-growth).

## Requirements

- Match V1: inside and room temperature and humidity, fan speed control, fan RPM.
- Run the controller and fan from the base kit's single 12 V supply.
- Start the fan at a safe default speed with no Wi-Fi, and keep fan control running if a sensor fails.
- Detect a stalled fan (RPM 0 while duty > 0).

## Circuit decisions

| Block | Decision | Why |
| --- | --- | --- |
| MCU | ESP32-S3 module, ESPHome | Pre-certified radio module; native Home Assistant API |
| Fan PWM | 25 kHz on an N-channel MOSFET, open drain (2N7000 to start; logic-level BSS138, 2N7002 or AO3400 if 3.3 V gate drive isn't enough). 10 kΩ gate pull-down. ESPHome `ledc` with `inverted: true` | 4-pin fans pull their PWM pin up internally (up to ~5 V) and expect it pulled to GND. The MOSFET keeps that voltage off the 3.3 V GPIO, and the pull-down holds the gate low at boot |
| Fan tach | Open-collector tach to a GPIO with the 3.3 V pull-up. `pulse_counter`, × 0.5 | Standard PC fans give 2 pulses per revolution. Confirm no 12 V on the tach pin before connecting |
| Sensors | Two SHT41 (inside, room), each on its own I²C bus, Qwiic connectors. Inside sensor on GPIO8 (SDA) / GPIO9 (SCL), powered from the ESP32's 3.3 V into the module's `VIN` (its `3Vo` pad is a regulator output: leave it unconnected). Verified on the breadboard | Both modules have the fixed address 0x44 |
| Derived values | Absolute humidity (g/m³) for both sensors, and ΔAH inside − room | Shows whether the fan is removing moisture |
| Power | 12 V in through a 1–2 A inline fuse, buck converter to 5 V for the ESP32 board. Common ground between 12 V and logic | One supply for fan and controller |

## Development path

Breadboard → run alongside the Arthofer in the same box and compare T/RH and fan PWM/RPM curves → soldered perfboard prototype (screw terminals or JST, strain relief) → KiCad board and printed enclosure. See the [roadmap](../docs/roadmap.md) for the "lite" board that follows.
