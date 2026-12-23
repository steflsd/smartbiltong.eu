# Empty box, manual controller: 2026-12-11

First empty-cabinet run on the base-kit setup. Readings are in [`2026-12-11-empty-box-manual.csv`](2026-12-11-empty-box-manual.csv).

## Setup

| Item | Value |
| --- | --- |
| Cabinet | V1 SAMLA, lid closed, rods empty. Intake and exhaust mesh fitted, no fan guard. See the [V1 hardware record](../../hardware/v1/README.md). |
| Fan and controller | Arctic P8 PWM PST on the Aideepen CNY-F-A5-PRO manual speed controller (candidate), Mean Well 12 V supply |
| Cabinet sensor | TN49 thermo-hygrometer inside the box. Position not recorded. |
| Room sensor | Living-room sensor |
| Not recorded | Drip tray position, fan-off baseline |

## Notes on the columns

- `elapsed_s` is blank: the run start time was not recorded.
- `fan_duty_pct` is blank: the manual controller has no duty readout. The knob setting is in `notes`.
- `fan_rpm` is blank: the manual controller has no RPM readout.
- The TN49 and the room sensor have not been compared side by side, so their offset is unknown. The 0.7-point RH difference is within typical household-sensor error.

## Observations

- With the fan at full, the box holds the same absolute humidity as the room (about 6.9 g/m³). The fan exchanges the air of the empty box with room air, as expected.
- Airflow direction at full speed: a tissue held outside the 120 mm intake mesh is pulled onto it, and air can be felt blowing out of the 80 mm exhaust fan. The fan is mounted the right way round, and air enters through the intake as intended.
- The controller board was still cold to the touch after more than 30 minutes at full speed.
- Controller output: pin 2 held 12.2 V while the pin 4 reading changed with the knob, so the controller sends a true PWM signal and leaves the fan supply constant.
- Airflow at minimum knob: only a very slight pull at the intake, hard to tell with a tissue. Turning the knob up slowly from minimum, the intake soon pulls a single tissue onto the mesh. The knob position where that starts was not marked.

## Result

The manual controller covers the range from little airflow at minimum to a strong draw at maximum. Run stopped here. Knob positions were not marked, and no fan-off baseline was taken.
