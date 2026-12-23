# Curing, cut & flavour notes

**Status:** Research notes. These are collected references and personal recommendations for future comparison—not a blessed recipe or a validated food-processing protocol. See the [food-safety notes](https://smartbiltong.eu/docs/food-safety/) before any food use.

## Sourcing and own baseline

*Moved from the old journal's food-safety page on 2026-12-07.*

- **Bottleneck:** beef with the fat kept on. Ask local butchers or farmers for a 2–3 kg whole *Unterschale* or *Oberschale*, untrimmed, with the natural fat cap. Tafelspitz is an alternative. Prefer grass- or hay-fed beef long term, but first find suitable cuts.
- **Strip length:** 20–28 cm, depending on the actual rod-to-tray clearance and hook drop. Measure before cutting.
- **Flavour direction:** whole toasted coriander, cracked black pepper, salt and 5 % vinegar (Sarson's malt vinegar is the candidate).
- **Earlier proposed baseline for 2.5 kg:** 62.5 g salt, 37.5 g coriander, 12.5 g pepper, 200 g 5 % vinegar. A record of discussion, **not a validated curing recipe**.
- **Unresolved:** brief vinegar dips versus refrigerated marination.

## Reference 1 — Crown National Safari + layered marinade

*Source: personal notes from a friend.*

### Cut & prep notes
- **Cut:** Silverside (*Unterschale*) is the standard choice, but **topside (*Oberschale*) from an older cow** with natural fat retained is recommended for better flavour and fat cap.
- **Slicing:** Keep strip thickness uniform across the batch so pieces dry evenly.

### Spice mix (per 1 kg base seasoning)
- 1 kg [Crown National Safari Biltong Seasoning](https://www.takealot.com/crown-national-safari-biltong-seasoning/PLID103584880)
- 2 tbsp beef stock (umami boost)
- 1 tbsp fine salt

Mix dry ingredients thoroughly before applying.

### Layered marinade method
1. Squeeze vinegar onto the bottom of the marinating dish and sprinkle a generous layer of the spice mix over it.
2. Lay down a single layer of cut meat.
3. Squeeze vinegar over the meat layer and sprinkle spice until fully covered.
4. Repeat layers until all meat is coated.
5. Marinate for ~4 hours total, turning the top layer over after 2 hours, then hang.

### Drying & airflow observations (from the same build)
- Internal PC fans mounted directly in the box were reported as too strong and poorly angled; gentle indirect airflow worked better (supports V1's external PWM exhaust approach).
- Typical drying time varied noticeably with seasonal ambient conditions in **South Africa** (~5 days in winter vs ~2.5 days in summer). Expect different behaviour in Central European indoor climates (e.g. heated dry winter rooms vs warmer/more humid summers), making local Home Assistant RH/temperature logging essential rather than relying on fixed day counts.

### Applicability & limitations
- Crown National Safari is a commercial South African seasoning blend; check its exact ingredient list (salt, preservatives, flavour enhancers) if comparing against a from-scratch coriander/pepper/salt mix.
- Marination temperature, vinegar strength and pathogen-reduction steps are not validated here; evaluate against the [food-safety notes](https://smartbiltong.eu/docs/food-safety/) before running food trials.

## Reference 2 — Salt, vinegar soak, dry rub (video)

*Source: [The Easiest and Best Way to Make South African Biltong—My Secret Recipe Revealed!](https://youtu.be/TRnDb_rrTXY) (YouTube). Method as watched and summarised on 2026-12-12; quantities from the video description.*

### Quantities (from the description)
For 4 kg sliced silverside, giving about 2 kg dried biltong (about 50 % weight loss), with a stated curing time of 3–5 days:

| Ingredient | For 4 kg | Per kg of raw meat |
| --- | --- | --- |
| Vinegar | 1 L | 250 ml |
| Coarse salt | 250 g | 62.5 g |
| Coriander, freshly roasted, coarse ground | 60 g | 15 g |
| Black pepper, coarse ground | 60 g | 15 g |

The salt is a covering amount and partly washes off in the vinegar, so 62.5 g/kg is not the salt left in the meat. The video uses equal weights of coriander and pepper, three times the 5 g/kg pepper in the own baseline above.

### Method
1. Trim off silver skin and keep as much fat as possible.
2. Cut with the grain where possible into slices 2–3 cm thick. Thinner dries faster and gives drier biltong.
3. Cover the meat fully in salt and let it sit for 30 minutes.
4. Put the salted meat into malt vinegar for 20 minutes. Some of the salt dissolves into the vinegar.
5. Take it out and rub in a ground mix of roasted coriander and black pepper.
6. Hang to dry.

### Applicability & limitations
- The salt partly washes off in the vinegar, so the final salt level depends on salting time and amount. Weigh the salt and time the salting to make a batch repeatable.
- The 20-minute vinegar soak wets every surface. That is closer to the acid dip used in the Karolenko et al. (2020) trials than splashing vinegar over layers, but malt vinegar is not the lactic acid dip they tested. See [Processing of Biltong to Achieve 5-log Reduction of Salmonella](https://www.mdpi.com/2076-2607/8/5/791).
- Not validated; see the [food-safety notes](https://smartbiltong.eu/docs/food-safety/).

## Ingredient costs (first batch, 2026-12)

Bought on Amazon.de. "All-in" adds each sub-order's extra charge (€8.29 on the coriander, €9.35 on the vinegar; probably shipping, not itemised) to the item price.

| Ingredient | Product and pack | Item price | Per kg or L (item) | Per kg or L (all-in) |
| --- | --- | --- | --- | --- |
| Black pepper | vinativo organic whole, 500 g | €12.40 | €24.80/kg | €24.80/kg |
| Salt | La Baleine coarse sea salt, 1 kg × 2 | €1.89 each | €1.89/kg | €1.89/kg |
| Coriander | vom-Achterhof organic whole, 1 kg | €13.95 | €13.95/kg | €22.24/kg |
| Malt vinegar | Sarson's Original, 2 × 250 ml × 2 packs (1 L) | €7.79 per pack | €15.58/L | €24.93/L |

### Cost estimate: 2.24 kg trimmed silverside, all-malt Reference 2 method

Estimate for a full-malt batch (note: [Batch 01](../drying/2026-12-13-batch-01/README.md) split the soak between 250 ml malt vinegar and 175 ml diluted red wine vinegar):

| Ingredient | Used | Cost (item) | Cost (all-in) |
| --- | --- | --- | --- |
| Salt | 140 g | €0.26 | €0.26 |
| Malt vinegar | 560 ml | €8.72 | €13.96 |
| Coriander | 34 g | €0.47 | €0.76 |
| Black pepper | 17 g | €0.42 | €0.42 |
| **Total** | | **€9.87** | **€15.40** |

At about 50 % weight loss (about 1.12 kg biltong), that is roughly €8.80–13.75 per kg of biltong for seasoning alone, before the meat. The vinegar soak is about 90 % of the cost. Cheaper options to compare: Sarson's in larger bottles, a local malt vinegar, or 5 % spirit vinegar (Branntweinessig) for the soak, which changes the flavour.

