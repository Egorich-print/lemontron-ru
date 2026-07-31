---
lang: ru
layout: post
title:  "Как перебрать хотэнд Positron 90"
categories: guide
thumbnail: /lemontron-rev-a/build-guide/hotend.jpg
banner: /lemontron-rev-a/build-guide/hotend.jpg
---

Despite its savage heat, high flow rate, solid engineering & high quality construction, there is one issue with the Positron 90
хотэнд! Он поставляется с завода незатянутым, что вызывает протечки и ужасные результаты, пока вы его не затянете. Крайне
важно перебрать хотэнд _до_ его использования.

<ol class="steps">
    {% include step.html
    title = "Открутите фиксирующий винт"
    image = "hotend---remove-retaining-screw.jpg"
    content = "Открутите винт M2.5, который удерживает термистор и носок." %}

    {% include step.html
    title = "Снимите носок"
    image = "hotend---remove-sock.jpg"
    content = "Стяните носок." %}

    {% include step.html
    title = "Снимите клипсу"
    image = "hotend---remove-clip.jpg"
    content = "Открутите винты, держащие клипсу." %}

    {% include step.html
    title = "Снимите нагреватель"
    image = "hotend---remove-heater.jpg"
    content = "Полностью снимите нагреватель и клипсу." %}

    {% include step.html
    title = "Вытащите термистор"
    image = "hotend---remove-thermistor.jpg"
    content = "Он выскользнет без усилия." %}

    {% include step.html
    title = "Вытащите хотбрейк"
    image = "hotend---remove-heat-break.jpg"
    content = "Этот странный конусообразный медный биметаллический хотбрейк — довольно удивительная вещь." %}

    {% include step.html
    title = "Затяните хотбрейк"
    image = "hotend---tighten-heat-break.jpg"
    content = "Using a 5mm wrench, tighten the heat break carefully! The heat break is copper (a ductile material). I had to shim the wrench with a 0.2 shim to avoid mangling it." %}

    {% include step.html
    title = "Apply boron nitride to the heat break"
    image = "hotend---apply-boron-nitride-to-heat-break.jpg"
    optional = true
    content = "Это совершенно опционально! Не переживайте, если не сделаете этого, я просто не могу удержаться, пока он разобран." %}

    {% include step.html
    title = "Apply boron nitride to the heater"
    image = "hotend---apply-boron-nitride-to-heater.jpg"
    optional = true
    content = "Тоже совершенно опционально. Мне говорили, что теплопередача отличная и без пасты." %}

    {% include step.html
    title = "Reattach heater and clip"
    image = "hotend---reattach-heater-and-clip.jpg"
    content = "Установите нагреватель и клипсу обратно, прикладывая равномерное давление к обоим винтам. Не перетягивайте." %}

    {% include step.html
    title = "Insert thermistor and replace sock"
    image = "hotend---insert-thermistor.jpg"
    content = "Установите термистор и носок обратно и верните фиксирующий винт на место." %}
</ol>