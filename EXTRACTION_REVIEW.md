# Menu Extraction Review

Manual review notes from Phase 3 source inspection. Uncertain or incomplete items are **not** published with guessed values.

## Source inventory

### Le Monde
| Asset | Path |
| --- | --- |
| Logo | `public/images/restaurants/le-monde/logo.jpg` |
| Menu page 1 | `public/images/restaurants/le-monde/menu/menu-01.jpg` — Cold Starters, Salads |
| Menu page 2 | `public/images/restaurants/le-monde/menu/menu-02.jpg` — Hot Starters, Main Course |
| Menu page 3 | `public/images/restaurants/le-monde/menu/menu-03.jpg` — Oven, Manakish, Sandwiches |

### Epic Lounge
| Asset | Path |
| --- | --- |
| Logo | `public/images/restaurants/epic-lounge/logo.jpg` |
| Menu page 1 | `public/images/restaurants/epic-lounge/menu/menu-01.jpg` — Chicken Platters |
| Menu page 2 | `public/images/restaurants/epic-lounge/menu/menu-02.jpg` — Hot Starters, Special Basket |
| Menu page 3 | `public/images/restaurants/epic-lounge/menu/menu-03.jpg` — Sandwiches |
| Menu page 4 | `public/images/restaurants/epic-lounge/menu/menu-04.jpg` — Salads |
| Menu page 5 | `public/images/restaurants/epic-lounge/menu/menu-05.jpg` — Pasta, Meat Platters |

## Currency

No currency symbol or code is printed on either restaurant’s menu images. Published prices are plain numbers only — **no currency was invented**.

## Language policy

- Dish names and descriptions are kept in **Arabic** as printed.
- English dish names are included **only** where the printed menu itself shows English (Epic Lounge salads page).
- Category English labels follow the printed English section headers; Arabic category labels are UI equivalents for RTL navigation.

## Le Monde — unresolved / omitted

| Source | Category | Item | Issue |
| --- | --- | --- | --- |
| menu-01.jpg | Cold Starters (left column) | طاجن دجاج، طاجن زهرة، كريم ثوم، مايونيز، لبنة زيتون، أجبان اكسترا، سلطة زيتون، سلطة فطر | Names readable; prices not confidently readable — **omitted** |
| menu-01.jpg | Cold Starters (handwritten) | ملوخية، كبة لبنية، شاكرية | Names readable; prices missing — **omitted** |
| menu-01.jpg | Salads | مقشرة | Price sticker partially cut / unclear — **omitted** |
| menu-01.jpg | Salads (handwritten) | ورق عنب، شينا برك | Names readable; prices unclear — **omitted** |
| menu-02.jpg | Main Course | سمك بحري (2685) | Price published; possible “per kg” unit not confidently verified — flagged with a note in content |
| menu-03.jpg | Sandwiches | شاورما لحمة | Price sticker blank / dash — **omitted** |

## Epic Lounge — unresolved / omitted prices

| Source | Category | Item | Issue |
| --- | --- | --- | --- |
| menu-04.jpg | Salads | Ceasar salad / سلطة سيزر بالدجاج | Name clear; sticker value (~120) anomalously low vs rest of menu — **price withheld** |
| menu-04.jpg | Salads | Shawarma ceasar salad / سلطة سيزر شاورما | Same — **price withheld** |
| menu-04.jpg | Salads | pasta salad / سلطة باستا | Same — **price withheld** |
| menu-04.jpg | Salads | Mexican salad / سلطة مكسيكية | Same — **price withheld** |
| menu-05.jpg | Meat Platters | وجبة شرحات اللحم | Sticker reads like `1,75-`; published as **1750** pending human confirmation |

## Extraction status

**Partial extraction with verification gaps.** Confidently readable names, descriptions, and prices are published. Items above require human review of the original photos before they can be added or priced.
