---
lang: ru
layout: guide
title: Скачать и настроить печать
header_title: Скачать
description: Настройки и материалы
category: Assembly
kofi: true
printer: lemontron-rev-a
thumbnail: /assets/content/printed-parts.jpg
permalink: /ru/lemontron/download/
---
<div class="paragraph btn-wrapper">
   {% include button.html
   title="Скачать Lemontron"
   link=site.download_link
   icon="cloud_download"
   target="_blank" %}
</div>
{% include tip.html tip="Не забудьте масштабировать все ABS детали до ~100.5%!" %}
- Поддержки? Какие поддержки? Lemontron не использует поддержки!
- Для точности размеров используйте **высоту слоя 0.2mm** и **сопло 0.4mm**.
- Верхние и нижние слои: Чтобы избежать заполнения на вертикальных элементах толщиной 1мм (например, верхние пластины), используйте 5 верхних
  и 5 нижних слоёв.
- Для максимально усиленного принтера используйте **50% Grid заполнения** и **8 периметров**, уменьшайте по своему
  усмотрению.
- При использовании моих настроек уйдёт 800-1000г филамента.
- Ориентация большинства деталей подсказывается **каплевидными отверстиями**. Если сомневаетесь, сверяйтесь с файлом раскладки.

## Шасси: перечень и материалы

<ul class="inventory">
{% include inventory-item.html
title="Верхние пластины"
id="top-plates"
description="Верхние пластины в основном декоративные, за исключением Lemonstruder. Покажите свои навыки печати
ярким филаментом и загрузите результаты в фотоальбом."
preferred_material="PLA" %}

{% include inventory-item.html
title="Монолитное шасси"
id="chassis"
description="Шасси должно быть из жёсткого материала, оно не подвергается сильному нагреву. Поэтому я рекомендую
PLA."
preferred_material="PLA" %}

{% include inventory-item.html
title="Средние пластины"
id="mid-plates"
description="Требуется высокотемпературный материал, так как они служат креплением для моторов."
preferred_material="ABS" %}

{% include inventory-item.html
title="Тензионер"
id="tensioner"
description="Тензионер испытывает кручение, поэтому рекомендуется устойчивый к деформации материал, например CF-PETG."
preferred_material="CF-PETG"
other_material="PLA" %}

{% include inventory-item.html
title="Lemonstruder"
id="lemonstruder"
description="Lemonstruder состоит из двух частей. Он испытывает сжатие от пружины, поэтому предпочтителен материал с
хорошей размерной точностью и устойчивостью к деформации."
preferred_material="CF-PETG"
other_material="PLA" %}

{% include inventory-item.html
title="Стойки"
id="risers"
description="К ним крепится Raspberry Pi, и они прижимают SKR Pico. Материал не имеет значения."
preferred_material="ABS" %}

{% include inventory-item.html
title="Z-Тензионер"
id="z-tensioner"
description="Не испытывает больших нагрузок, но нагревается от мотора, поэтому рекомендуется ABS."
preferred_material="ABS" %}

{% include inventory-item.html
title="XY-Проставка"
id="xy-spacer"
description="Соединяет X и Y рельсы, создавая XY-плоскость. Идеален жёсткий материал, устойчивый к деформации, например CF-PETG."
preferred_material="CF-PETG"
other_material="ABS" %}
</ul>

## Z-Ось: перечень

<ul class="inventory">
{% include inventory-item.html
title="Z-Ось"
id="z-axis"
description="Выбирайте любой материал для этой детали, главное — чтобы выглядело отлично."
preferred_material="PLA" %}

{% include inventory-item.html
title="Кронштейн стола"
id="bracket"
description="Кронштейн стола состоит из двух частей. Жёсткий материал вроде CF-PETG будет идеален."
preferred_material="CF-PETG"
other_material="PLA" %}

{% include inventory-item.html
title="Держатель стола"
id="bed-holder"
description="Лучше всего печатать из CF-PETG, а спинку можно из любого материала — рекомендую в тон
головке инструмента."
preferred_material="CF-PETG"
other_material="PLA" %}

{% include inventory-item.html
title="Держатель катушки"
id="spool-holder"
description="В нём есть гайка-закладная, не забудьте добавить паузу! Адгезия слоёв важна, поэтому PLA — хороший
выбор."
preferred_material="PLA" %}
</ul>

## Головка инструмента: перечень

<ul class="inventory">
{% include inventory-item.html
title="Головка и зажим"
id="tool"
description="Головка вмещает хотэнд и поэтому должна быть напечатана из ABS. Зажим — маленькая деталь, удерживающая
провода."
preferred_material="ABS" %}

{% include inventory-item.html
title="Клипса"
id="clip"
description="Крепит ремень к головке. Адгезия слоёв критична, поэтому рекомендую PETG или PLA."
preferred_material="PETG"
other_material="PLA" %}
</ul>
