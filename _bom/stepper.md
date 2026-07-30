---
layout: bom
title: Шаговые моторы
qty: 4
orders: 1
total: 30.91
description: 20mm NEMA17
new: false
links:
  - vendor: AliExpress
    url: https://www.aliexpress.us/item/3256805340023072.html
    note: 17HS08-1004S — бренд Hanpose. Самый дешёвый вариант, используется в JourneyMaker, и вы получаете запасной!
  - vendor: Amazon
    url: https://www.amazon.com/dp/B091YDBK1S?&tag=lemontron-20
    note: Другая модель, работает у меня
modification: true
kofi: true
optional: false
category: Electronics
---
Эти моторы NEMA17 20mm имеют лицевую панель шириной 1.7" (43.2 мм) и длину корпуса 20 мм, не считая вала.
Lemontron требует 4 таких мотора, в отличие от 3 на
[JourneyMaker](https://github.com/mcfazio2001/JourneyMaker-Positron). Конструкция Lemontron требует точности от
сборщика, поэтому необходимо обрезать провода и переобжать их! Иначе ваше гнездо из проводов будет слишком
большим, чтобы поместиться в корпус Lemontron, и электроника перегреется.
## Требуемые доработки
<ol class="steps">
    {% include step.html
    title = "Обрежьте провода моторов"
    image = "motors---cut-wires.jpg"
    content = "Обрежьте провода моторов до длины 15см, 15см, 10см, 23см." %}
    {% include step.html
    title = "Отметьте вал"
    image = "motors---mark-shaft.jpg"
    content = "Наденьте один из 10мм шкивов и отметьте вал." %}
    {% include step.html
    title = "Укоротите вал"
    image = "motors---cut-shaft.jpg"
    content = "Обрежьте вал дремелем с отрезным кругом или ножовкой." %}
</ol>