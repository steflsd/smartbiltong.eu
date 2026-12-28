# Batch 01: malt vs red wine vinegar, 2026-12-13

First meat batch in the V1 box. A split test: the two halves differ only in the soak vinegar. Readings are in [`readings.csv`](readings.csv).

**Not validated for food.** See the [food-safety notes](https://smartbiltong.eu/docs/food-safety/).

## Meat

- 2.567 kg bought, 2.24 kg after trimming. Silver skin removed, fat kept.
- Cut with the grain into strips about 2 cm thick.
- Split into two halves of about 1.12 kg.

## Method

Based on [Reference 2](../../recipes/README.md#reference-2--salt-vinegar-soak-dry-rub-video).

| Step | Malt half | Red wine half |
| --- | --- | --- |
| Salt, 30 min in the fridge (both halves salted together) | 70 g La Baleine coarse sea salt | 70 g |
| Vinegar soak, 20 min in a zip-lock, turned at 10 min | 250 ml Sarson's malt vinegar (5 %) | 175 ml red wine vinegar (7.1 %) + 75 ml water, about 5 % |
| Drip, no rinse, no patting dry | | |
| Rub: 34 g roasted coarse-ground coriander + 17 g coarse-ground black pepper, mixed and split in half | 17 g + 8.5 g | 17 g + 8.5 g |

## Drying setup

- Hung 2026-12-13 at about 14:00 in the V1 box (`elapsed_h` in `readings.csv` is measured from 14:00). Malt and red wine strips marked by hook.
- Box moved to the pantry after hanging. Lid closed.
- Fan on the Aideepen manual controller, knob at about medium.
- Cabinet sensor: TN49. Room sensor: pantry sensor.
- Target: about 50 % weight loss (Reference 2 gives 4 kg raw to 2 kg dried over 3–5 days).

## Pieces

Rod 1 is at the back, nearest the 120 mm intake; rod 4 is at the front, nearest the exhaust fan. Positions run along each rod in the order the pieces were listed; the thermo-hygrometer hangs at rod 2, position 3. Per-piece weights are in [`pieces.csv`](pieces.csv).

| Rod | Pieces (vinegar: hung → day 1 g, loss) | Rod loss |
| --- | --- | --- |
| 1 (intake) | M 151 → 139 (7.9 %), R 198 → 160 (19.2 %), M 243 → 202 (16.9 %) | 15.4 % |
| 2 | R 56.5 → 48.7 (13.8 %), R 188 → 160.5 (14.6 %), sensor, R 208 → 176.8 (15.0 %) | 14.7 % |
| 3 | M 131 → 115.8 (11.6 %), R 164 → 143.5 (12.5 %), R 208 → 162.2 (22.0 %) | 16.2 % |
| 4 (exhaust) | M 187 → 160.7 (14.1 %), M 171 → 148.8 (13.0 %), M 244 → 203.8 (16.5 %) | 14.7 % |

| Half | Hung | Day 1 (25.5 h) | Loss | 50 % target |
| --- | --- | --- | --- | --- |
| Malt (6 pieces) | 1127 g | 970.1 g | 13.9 % | 563.5 g |
| Red wine (6 pieces) | 1022.5 g | 851.7 g | 16.7 % | 511.3 g |
| All | 2149.5 g | 1821.8 g | 15.2 % | 1074.8 g |

**Weighing baseline:** the hanging weights were taken after the vinegar soak but before the rub and without hooks. Day 1 and later weights include the rub and a hook. So the losses above understate the real loss: with up to 51 g of rub on the meat and about 2 g per hook, the overall day 1 loss is about 18 % rather than 15.2 %. Per-piece losses are understated by roughly 2–3 points each, more on small pieces. Later weigh-ins are on the same basis as each other, so day-to-day changes are accurate. Hooks measured on 2026-12-21: 5 hooks weighed 10.4 g together, about 2.1 g each. They are hand-made and vary a little in size. The corrected losses in this log assumed 1.5 g a hook; with 2.1 g they rise by about 0.3–0.4 points on most pieces and about 1 point on piece 4 (about 34 %). No conclusion changes.

The hanging total (2149.5 g) is below the 2.24 kg trimmed weight: salt and liquid lost in the soak and drip, and possibly trim during cutting.

## Limits of the split test

- Positions are not balanced: rod 2 holds only red wine pieces and rod 4 only malt pieces.
- Strip thickness was not recorded per piece, and thickness affects drying rate more than vinegar is likely to.

## Observations

- At hanging, the box air holds more water than the pantry air (about 8.4 vs 6.9 g/m³), so moisture is coming off the meat and the fan is carrying it out. The box is still about 1 °C warmer than the pantry after the move.
- At 15:38 the box was 1.8 °C cooler than the pantry (20.8 vs 22.6 °C) with the fan at medium-low, and its air held about 2.6 g/m³ more water than the pantry air. The cooling is from evaporation off the wet meat, and from the cold meat warming up for the first few hours.
- Tasting the dry rub on its own (2026-12-14): too much pepper at 2:1 coriander to pepper. Next batch: try 3:1 (15 g coriander and 5 g pepper per kg). Confirm against the finished biltong, since the raw rub tastes harsher than it will on dried meat.
- Day 1 weigh-in (25.5 h): 15.2 % weight loss overall, about 328 g of water, or about 13 g an hour. The rods lost 14.7–16.2 %, so drying is fairly even from intake to exhaust. The red wine half is ahead (16.7 % vs 13.9 %), but with unbalanced positions and unknown thickness that is not yet a vinegar effect.
- Outliers: piece 1 (malt, rod 1) lost only 7.9 %; piece 9 (red wine, rod 3) lost 22.0 %. Worth a re-weigh at the next check.
- Squeeze test: all pieces still soft, no case hardening. Pieces on rod 4, nearest the exhaust, feel slightly firmer outside: the air moves fastest near the fan.
- Taste, about 28 h (2026-12-14), small unrecorded piece, vinegar not noted: too much pepper, and a flavour that seemed off, like too much vinegar. Too early to judge: the meat was still mostly wet.

- Day 2 weigh-in (2026-12-15 13:45, about 47.75 h): 1567.7 g on the scale, 27.1 % raw loss, about 30 % corrected for rub and hooks. Malt 840.5 g (25.4 % raw), red wine 727.2 g (28.9 % raw). Day 2 removed about 254 g of water, about 11.5 g an hour, down from about 13 g an hour on day 1. Rods: 26.9, 26.8, 28.3 and 26.4 % raw, still even.
- Piece 9 (red wine) is furthest along at about 38 % corrected and will reach 40 % before the early pair. Piece 1 (malt) lags again at about 20 % corrected; it lost 10 % on day 2 against 12–17 % for the others, so it is probably thicker rather than misweighed.

- Piece 4 (red wine, the smallest) taken down and tasted on 2026-12-15 at 15:37: 40.3 g on the scale, 28.7 % raw loss, about 33 % corrected. Texture OK. Too much spice, too salty, and slightly too much vinegar. Overall pretty good, and no drier would be wanted: about 33–40 % loss suits this taster. Small pieces carry more rub per gram (more surface for their weight), so they taste strongest.

- Piece 7 (malt, rod 3) taken down on 2026-12-15 at 19:57: 98.2 g on the scale, 25.0 % raw loss, about 28 % corrected. Texture: perfectly soft. Taste still off, with vinegar coming through. Red wine (piece 4) preferred so far, but piece 4 was smaller and drier (about 33 %), and the vinegar taste fades with drying, so this is not yet a clean comparison.

- Piece 3 (malt, rod 1) taken down and eaten on 2026-12-15, evening. Weight not recorded; estimated at about 168 g from the day 2 weight of 171.7 g (about 31 % raw loss, about 33 % corrected). Too salty.

- Piece 12 (malt, rod 4, last position) taken down on 2026-12-16 at about 08:00, about 66 h after hanging: 151.3 g on the scale, 38.0 % raw loss, about 41 % corrected. The last piece to come down. Taste: vinegar OK at this dryness; salt is the main thing that is too strong.

- The last eight pieces were taken down on 2026-12-16 at 11:42, about 70 h after hanging (pantry 22.7 °C, 34 %). The batch is finished.

  | Piece | Vinegar | Rod | Hung g | Final g | Raw loss | Corrected loss |
  | --- | --- | --- | --- | --- | --- | --- |
  | 1 | malt | 1 | 151 | 111.1 | 26.4 % | ≈29 % |
  | 2 | red wine | 1 | 198 | 118.5 | 40.2 % | ≈43 % |
  | 5 | red wine | 2 | 188 | 123.3 | 34.4 % | ≈37 % |
  | 6 | red wine | 2 | 208 | 135.3 | 35.0 % | ≈38 % |
  | 8 | red wine | 3 | 164 | 113.1 | 31.0 % | ≈34 % |
  | 9 | red wine | 3 | 208 | 115.7 | 44.4 % | ≈47 % |
  | 10 | malt | 4 | 187 | 115 | 38.5 % | ≈41 % |
  | 11 | malt | 4 | 171 | 114 | 33.3 % | ≈36 % |

- Batch total: about 1,404 g off the hooks (including the estimated 168 g for piece 3) from 2,149.5 g hung, about 35 % raw loss, or about 37–38 % corrected. At 70 h, pieces of the same hanging weight ranged from about 38 % (piece 6) to 47 % (piece 9), so thickness, not position or vinegar, drove most of the spread. Only pieces 1 and 8 were still inside the preferred 28–35 % range. For that target, the bigger pieces wanted taking down at about 55–60 h, and the small ones earlier.

## Plan: wet vs dry

Pull one malt and one red wine piece early, at about 40 % loss, for moist biltong; leave the rest to about 50 %. Pieces 10 (malt, 187 g) and 5 (red wine, 188 g) are the early pair: nearly the same hanging weight, so the vinegar is the main difference, though they hang on different rods.

Scale targets include a hook (about 2 g; measured 2.1 g average) and rub (~2 % of hanging weight), since later weigh-ins include both.

| Piece | Vinegar | Hung g | Pull at 40 % (scale g) | Pull at 50 % (scale g) |
| --- | --- | --- | --- | --- |
| 1 | malt | 151 | 95 | 80 |
| 2 | red wine | 198 | 124 | 104 |
| 3 | malt | 243 | 152 | 128 |
| 4 | red wine | 56.5 | 37 | 31 |
| 5 | red wine | 188 | **118** | 99 |
| 6 | red wine | 208 | 130 | 110 |
| 7 | malt | 131 | 83 | 70 |
| 8 | red wine | 164 | 103 | 87 |
| 9 | red wine | 208 | 130 | 110 |
| 10 | malt | 187 | **117** | 99 |
| 11 | malt | 171 | 108 | 90 |
| 12 | malt | 244 | 153 | 128 |

## Proposed changes for batch 2

From the tastings (raw rub, a small piece at 28 h, pieces 4, 7, 3 and 12 at about 28–41 % loss), salt is the main thing that is too strong, followed by pepper. The vinegar was acceptable once the meat was dry enough.

| | Batch 1 | Batch 2 (proposed) |
| --- | --- | --- |
| Order | Salt, soak, drip, rub, hang | Same |
| Salt | 62.5 g/kg coarse salt to cover, 30 min in the fridge, into the vinegar with the salt still on | Same coarse salt to cover, but 15 min in the fridge, then shake or brush off the loose salt before the vinegar. 15 min is a guess to adjust in batch 3 |
| Vinegar soak | 20 min, turned at 10 min | 10 min, turned at 5 min, same 250 ml/kg. Pieces 4 and 7 tasted too vinegary at about 28–33 % loss, which is the new target range; only the drier piece 12 (about 41 %) was fine. Red wine vinegar diluted to about 5 % preferred so far |
| Rub | 15 g coriander + 7.5 g pepper per kg (2:1) | 9 g coriander + 3 g pepper per kg (3:1) |
| Strips | Mixed sizes (56–244 g) | More even sizes; thickness recorded per piece |
| Weighing | Before rub, without hook | After rub, on the hook |
| Target | 40–50 % loss | About 28–35 % loss (pieces 4 and 7 preferred at 28–33 %) |
| Layout | Vinegars grouped by rod | Groups alternated on every rod |

The salt is a covering amount and part of it comes off, so the salt left in the meat is not known in either batch. Time the salting exactly so the two can be compared. Alternative if the salt is still hard to control: a weighed 20 g/kg in a zip-lock with a little vinegar and the rub, about 2 h in the fridge, hung without rinsing.

Batch 2 changes the salting time, the soak time and the rub, and keeps the vinegar at about 5 %. Score salt and vinegar separately at each tasting, since both change. A shorter soak also rinses off less salt, so brush the loose salt off well first. Checked against the full Karolenko et al. (2020) paper on 2026-12-28: 3 % and 4 % vinegar reduced *Salmonella* more than 2 %, while 1.7–2.7 % salt made no significant difference. Those vinegar figures are the amount in the mix, not its acidity, so they cannot be compared with a 5 % soak, and the paper did not test a short soak like this one. The shorter salting and soak are not validated for safety either, and less time in the acid may mean less pathogen reduction.

With even strip thickness, the 28–35 % target should arrive at roughly 55–60 h under these conditions; weigh from about 48 h.
