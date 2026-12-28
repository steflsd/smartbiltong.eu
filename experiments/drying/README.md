# Drying batches

Measured meat-drying runs in the cabinet. Each batch lives in its own dated folder with setup notes, cabinet/room readings, and per-piece weigh-ins.

**Not validated for food.** These logs track weight loss, temperature and humidity—they do not establish a validated food-processing method. See the [food-safety notes](https://smartbiltong.eu/docs/food-safety/).

## Batches

| Batch | Cabinet | Raw (trimmed) | Method | Status |
| --- | --- | --- | --- | --- |
| [2026-12-13 Batch 01](2026-12-13-batch-01/README.md) | V1 SAMLA (manual PWM) | 2.24 kg | Split test: malt vs red wine vinegar (Ref 2) | Done 2026-12-16 |
| [2026-12-28 Batch 02](2026-12-28-batch-02/README.md) | V1 SAMLA (manual PWM) | 2.056 kg | Shorter salt and soak, red wine vinegar topped up with malt | Drying since 2026-12-28 |

## Folder layout and schemas

One folder per batch: `YYYY-MM-DD-batch-NN/`

- `README.md` — meat cut/trimming, curing method, hanging layout, weigh-in summary, and observations.
- `readings.csv` — timestamped cabinet/room conditions and fan settings:

```csv
timestamp,elapsed_h,malt_weight_g,red_wine_weight_g,cabinet_temp_c,cabinet_rh_pct,ambient_temp_c,ambient_rh_pct,fan_setting,notes
```

*(Replace split-test weight columns with `batch_weight_g` for single-method batches, and leave unmeasured cells blank.)*

- `pieces.csv` — per-piece hanging position and weigh-ins (in grams):

```csv
piece,group,rod,rod_position,thickness_mm,hung_g,day1_g,day2_g,final_g,removed_at,notes
```

*(`group` is the split-test half, such as the vinegar. Add or drop `dayN_g` columns to match the weigh-ins. `removed_at` holds only a date or timestamp; put estimates and remarks in `notes`. Batch 01 has no `thickness_mm` column because thickness was not recorded.)*

## Checklist for repeatable runs

Lessons carried forward from earlier batches:

1. **Consistent weighing baseline:** weigh each piece *after* applying the rub and *with* its hook before hanging—or weigh a batch of empty hooks and record the rub weight—so day 0 and later weigh-ins are directly comparable.
2. **Record strip thickness:** note approximate thickness (mm) per piece; thickness affects drying rate more than minor seasoning changes.
3. **Balance split tests across rods:** alternate groups across rods (intake to exhaust) rather than putting one group on a single rod.
4. **Log `elapsed_h` from hanging time:** keep the reference time in `README.md` so all rows share the same zero point.
5. **Check sensor offset:** note which cabinet and room sensors are used and whether they have been compared side by side.
