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

## Control rules (draft, untested)

Starting values for the firmware, not validated food-safety limits. All of this runs on the ESP32 itself, so it works without Wi-Fi or Home Assistant.

**Where the target comes from:** [Karolenko et al. (2020)](https://www.mdpi.com/2076-2607/8/5/791) dried biltong at one constant 55 % RH setpoint and 22–25 °C. They tested no other humidity, so 55 % is a tested working point, not a proven optimum. The paper gives no air speed and does not cover mould or case hardening. The band, alarm limits, steps and times below are our own judgement.

### Parameters

Expose these as adjustable settings.

| Name | Start value | Notes |
| --- | --- | --- |
| `RH_LOW` / `RH_HIGH` | 50 % / 60 % | Hold band around the 55 % target |
| `RH_ALARM` | 70 % for 30 min | |
| `TEMP_ALARM` | 25 °C for 30 min | Alert only: the fan cannot hold a temperature |
| `DUTY_MIN` | **to be measured** | Lowest duty at which the fan always starts and keeps spinning, plus a margin |
| `DUTY_DEFAULT` | 40 % | Boot and sensor-failure speed; must be above `DUTY_MIN` |
| `DUTY_MAX` | 100 % | |
| `STEP` / `STEP_INTERVAL` | 5 points / 5 min | |

### Inputs

- Read both sensors and the fan RPM every 10 s. Use 5-minute averages of temperature and RH for control.
- Inside sensor is invalid if it gives no good reading for 60 s, RH is outside 1–99 %, or temperature is outside 0–50 °C. Same test for the room sensor.
- Absolute humidity (g/m³): `AH(T, RH) = 216.7 × (RH / 100) × 6.112 × exp(17.62 × T / (243.12 + T)) / (273.15 + T)`
- Lowest RH that ventilation can reach: `RH_FLOOR = 100 × AH(T_room, RH_room) / AH(T_in, 100)`

### Fan speed

At boot, run at `DUTY_DEFAULT` for 10 minutes. After that, check every 10 s; the first matching rule wins.

| # | Condition | Fan |
| --- | --- | --- |
| 1 | Stall: RPM is 0 for 10 s | 100 % for 5 s, then return to the rules. After 3 failed tries, stay at 100 % and alert |
| 2 | Manual mode | Manual duty, never below `DUTY_MIN` |
| 3 | Inside sensor invalid | `DUTY_DEFAULT` and alert |
| 4 | Inside RH at or above `RH_ALARM` for 30 min | `DUTY_MAX` and alert, until RH is below `RH_HIGH` |
| 5 | Inside RH above `RH_HIGH` | Add `STEP` every `STEP_INTERVAL`, up to `DUTY_MAX` |
| 6 | Inside RH below `RH_LOW` | Subtract `STEP` every `STEP_INTERVAL`, down to `DUTY_MIN` |
| 7 | Otherwise | Hold |

The fan never switches off during a batch.

### Alerts that do not change the fan

- Inside temperature above `TEMP_ALARM`.
- Room sensor invalid. Control continues, since it uses only the inside sensor.
- `RH_FLOOR` at or above `RH_HIGH`: the room air is too damp, and more fan will not bring the box into the band.
- Inside RH below `RH_LOW` for 2 h at `DUTY_MIN`: information only. The room air is too dry for the fan to reach the band.

### Known limit

Every cabinet reading in [batch 01](../experiments/drying/2026-12-13-batch-01/README.md) was 39–50 % RH, so in dry winter air these rules would probably settle at `DUTY_MIN` and stay there. [Batch 02](../experiments/drying/2026-12-28-batch-02/README.md) shows the wet start can differ: on the lowest manual fan speed it reached 58 % within 16 minutes of hanging. The problem is more likely later, as the meat gives off less water. Reaching 55 % then may need a smaller intake opening or a pulsed fan. Test that by hand before adding it to the rules.

### Before enabling automatic control

1. Run both SHT41s side by side for a few hours and record the offset.
2. Measure `DUTY_MIN` with the fan mounted and both meshes fitted.
3. Log a batch with the fan in manual mode.
4. Test each rule without meat: breathe on or dampen the air near the sensor, unplug each sensor, and unplug the fan's tach wire.
5. Reset the ESP32 and check that the fan keeps running. With the gate pulled low, the MOSFET is off and the fan's own PWM pull-up should take it to full speed.

## Development path

Breadboard → run alongside the Arthofer in the same box and compare T/RH and fan PWM/RPM curves → soldered perfboard prototype (screw terminals or JST, strain relief) → KiCad board and printed enclosure. See the [roadmap](../docs/roadmap.md) for the "lite" board that follows.
