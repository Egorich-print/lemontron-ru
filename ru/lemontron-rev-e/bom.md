---
lang: ru
layout: documentation
title: Список деталей
icon: shopping_cart
order: 2
---

Этот полный список включает все детали, необходимые для сборки 3D-принтера Lemontron Rev E. Детали, требующие
обрезки, подгонки и т.д., отмечены пометкой MOD.

{% include printer-context.liquid %}

{%- assign total_new = 0 -%}

{%- assign bom = site.pages | where: "layout", "bom" | where_exp: "item", "item.url contains slug" | sort: "url" -%}

{%- assign total_price = 0 -%}
{%- for item in bom -%}

{%- assign slug = item.url | split: "/" | last -%}
{%- assign library_item = site.data.library[slug] -%}
{%- assign total = library_item.price | multiply: item.qty -%}

{%- assign total_price = total_price | plus: total -%}

{%- if library_item.new -%}
{%- assign total_new = total_new | plus: total -%}
{%- endif -%}

{%- endfor -%}

{%- assign total_price = total_price | plus: printer_screws_price -%}

<div></div>

## Детали Positron

{% assign positron = bom | where_exp: "item", "item.url contains '/positron/'" %}
{% include bom-list.html items=positron %}

## Метизы

{% assign hardware = bom | where_exp: "item", "item.url contains '/hardware/'" %}
{% include bom-list.html items=hardware %}

## Электроника

{% assign electronics = bom | where_exp: "item", "item.url contains '/electronics/'" %}
{% include bom-list.html items=electronics %}

## Опциональные улучшения

{% assign bom_optional = bom | where_exp: "item", "item.url contains '/optional/'" %}
{% include bom-list.html items=bom_optional %}

## Винты (${{printer_screws_price}})

Здесь используется всего {{printer.screws | size}} типов винтов.

{% include screws_list.html %}

Значок **NEW** предназначен для владельцев [JourneyMaker](/news/journeymaker), которые хотят
превратить его в
Lemontron. Стоимость **NEW** деталей составляет **${{total_new}}**, плюс
ещё один [шаговый мотор](/lemontron-rev-e/bom/electronics/stepper/).
Если вы переделываете JourneyMaker, вы можете использовать свою головку инструмента повторно — покупать
[горячую часть Positron](/lemontron-rev-e/bom/positron/positron-hotend/) не обязательно, но это большое улучшение.

## Итого: **${{total_price}}**

{% assign csv_link = '/' | append: slug | append: '/exports/bom.csv' %}
<div class="paragraph">
    {% include button.liquid title="Скачать CSV" icon="cloud_download" link=csv_link %}
</div>
