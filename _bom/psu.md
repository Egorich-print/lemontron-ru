---
layout: bom
title: Блок питания
qty: 1
orders: 1
total: 49.71
description: LOP-300-24
new: false
modification: true
links:
  - vendor: Digikey
    url: https://www.digikey.com/en/products/detail/mean-well-usa-inc/LOP-300-24/22040910
  - vendor: AliExpress
    url: https://www.aliexpress.us/item/3256807058463517.html
  - vendor: Mouser
    url: https://www.mouser.com/ProductDetail/MEAN-WELL/LOP-300-24?qs=Z%252BL2brAPG1J53tTb9OPXAA%3D%3D
kofi: true
optional: false
category: Electronics
---

Следующие блоки питания также подходят: LOP-300-27, LOP-200-24, LOP-200-24.
Варианты LOP и EPP довольно близки по габаритам, но EPP немного выше.

Если вы переделываете JourneyMaker, вы _можете_ повторно использовать БП EPP-200-24; фактически модель EPP использовалась в анонсирующем видео и стоит в моём Lemontron. Однако трансформаторы часто установлены небрежно, под наклоном, что требует среза верхней части пластикового корпуса, чтобы верхние пластины встали заподлицо.

## Required Modification

<ol class="steps">
    {% include step.html
    title = "Modify PSU"
    image = "psu---cut.jpg"
    content = "Bevel the two corners of the PSU that face outwards. The cut should bisect the screw post holes." %}
</ol>
