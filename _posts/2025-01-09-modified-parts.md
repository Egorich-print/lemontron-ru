---
layout: post
title: Модифицированные детали
categories: guide
kofi: true
thumbnail: /assets/guide/motors---cut-shaft.jpg
permalink: /lemontron/:title
---

В отличие от других принтеров без таких жёстких ограничений по пространству, на Lemontron вам нужно модифицировать несколько деталей.
Для справки, вот детали, которые будут модифицированы:

{% assign modified_items = site.bom | where:"modification", true %}
{% include bom_list.html items=modified_items hide_price=true %}