---
lang: ru
layout: post
title: Модифицированные детали
categories: guide
kofi: true
thumbnail: /lemontron-rev-a/build-guide/motors---cut-shaft.jpg
permalink: /ru/news/:title/
---

В отличие от других принтеров без таких жёстких ограничений по пространству, на Lemontron вам нужно модифицировать несколько деталей.
Для справки, вот детали, которые будут модифицированы:

{% assign modified_items = site.pages | where: "layout", "bom" | where:"modification", true | where_exp: "item", "item.url contains '/lemontron/'" %}
{% include bom_list.html items=modified_items hide_price=true %}