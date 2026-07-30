---
layout: guide
title: Заказать детали
header_title: Список деталей
kofi: true
thumbnail: /assets/guide/intro---print-the-parts.jpg
permalink: /lemontron/bom/
---

Этот полный список включает все детали, необходимые для сборки 3D-принтера Lemontron. Детали, требующие
дополнительной обработки, отмечены пометкой MOD.

<div class="paragraph">
    {% include button.html title="Скачать CSV" icon="cloud_download" link="/lemontron/exports/bom.csv" %}
    {% include button.html title="Нужные инструменты" icon="carpenter" link="/lemontron/tools-needed/" %}
</div>

{%- assign total_new = 0 -%}
{%- assign bom_sorted = site.bom | sort: "url" -%}
{%- assign bom_required = bom_sorted | where: "optional", false -%}

{%- assign total_price = 0 -%}
{%- for bom in bom_required -%}
{%- assign total_price = total_price | plus: bom.total -%}

{%- if bom.new -%}
{%- assign total_new = total_new | plus: bom.total -%}
{%- endif -%}
{%- endfor -%}

{%- for screw in site.data.screws -%}
{%- assign total_price = total_price | plus: screw.total -%}
{%- endfor -%}

## Детали Positron

{% assign positron = bom_required | where: "category", "Positron" %}
{% include bom_list.html items=positron %}

## Метизы

{% assign hardware = bom_required | where: "category", "Hardware" %}
{% include bom_list.html items=hardware %}

## Электроника

{% assign electronics = bom_required | where: "category", "Electronics" %}
{% include bom_list.html items=electronics %}

## Опциональные улучшения

{% assign bom_optional = bom_sorted | where: "optional", true %}
{% include bom_list.html items=bom_optional %}

{% assign screws_price = 0 %}
{%- for screw in site.data.screws -%}
{%- assign screws_price = screws_price | plus: screw.total -%}
{%- endfor -%}

## Винты (${{screws_price}})

Этот список винтов может быть оптимизирован.

{% include screws_list.html %}

Значок **NEW** предназначен для владельцев [JourneyMaker](/lemontron/lemontron-journeymaker-origins), которые хотят
превратить его в
Lemontron. Стоимость **NEW** деталей составляет **${{total_new}}**, плюс ещё один [шаговый мотор](/lemontron/bom/stepper).
Если вы переделываете JourneyMaker, вы можете использовать свою головку инструмента повторно — покупать
[горячую часть от Positron](/lemontron/bom/hotend) не обязательно, но это большое улучшение.

## Итого: **${{total_price}}**