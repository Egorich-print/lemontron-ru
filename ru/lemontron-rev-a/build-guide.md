---
lang: ru
layout: guide
title: Инструкция по сборке
kofi: true
thumbnail: /lemontron-rev-a/build-guide/chassis---tool---screws.jpg
permalink: /ru/lemontron/build-guide/
---

**Добро пожаловать в руководство по сборке!** Перед сборкой убедитесь, что у вас есть всё
необходимое— <a href='../tools-needed/'>инструменты</a>, <a href='../download/'>напечатанные детали</a> и <a href='../bom/'>комплектующие</a>. Вся фурнитура — M3, если
не указано иное.

<ol class="steps">
{% include step.html
title = "Напечатайте детали"
image = "intro---slicer.png"
content = "Ознакомьтесь со страницей <a href='/lemontron/download/'>напечатанных деталей</a> для получения важной информации."
buttonTitle = "Download Lemontron"
buttonIcon = "cloud_download"
buttonLink = site.download_link
buttonTarget = "_blank"
%}

{% include step.html
title = "Установите программное обеспечение"
image = "intro---sd-card.jpg"
content = "Воспользуйтесь <a href='../software-guide/'>руководством по настройке ПО</a> для установки необходимого программного обеспечения на Raspberry
Pi и SKR Pico. После сборки Lemontron добраться до SKR Pico будет сложно!" %}

{% include step.html
title = "Вставьте винты"
image = "bed-holder---insert-screws.jpg"
content = "Опустите два винта в отверстия."
screw = "M3x40/BTN" %}

{% include step.html
title = "Зачистите поверхность сопряжения"
image = "bed-holder---scrape.jpg"
content = "С помощью лезвия слегка зачистите поверхность. Это устранит зазоры и обеспечит идеальную подгонку деталей." %}

{% include step.html
title = "Прикрутите шпильку"
image = "bed-holder---attach-spine.jpg"
content = "Закрепите 5 винтами."
screw = "M3x14/CSK"
%}

{% include step.html
title = "Установите стойки"
image = "bed-holder---posts.jpg"
content = "Наденьте на винты 12-мм шайбу, маленький подшипник, ещё одну шайбу, разрезанную пополам жёлтую пружину и гайку."
screw = "M3x20/BTN"
%}

{% include tip.html tip="Следуйте старому совету токарей: вкручивайте винт, выкручивайте его обратно и
снова вкручивайте, снова и снова. Это лучший способ гарантировать возможность повторного использования пластиковой резьбы." %}

{% include step.html
title = "Соберите детали оси Z"
image = "z-axis---parts.jpg"
content = "Соберите ось Z (напечатанную), кронштейн (напечатанный), линейную направляющую MGW9C, 6 &times; напечатанных проставок, 6 &times;
8-мм винтов с потайной головкой, 2 &times;
25-мм винта с полукруглой головкой, прокладки M5, подшипники M5, ходовой винт с гайкой, ведущий шкив и ремень." %}

{% include step.html
title = "Вставьте подшипники"
image = "z-axis---insert-bearings.jpg"
content = "Вставьте 3 подшипника MR115 в посадочные места."
note = "Или вы можете вообще пропустить верхний подшипник, если хотите."
%}

{% include step.html
title = "Вставьте ходовой винт"
image = "z-axis---lead-screw.jpg"
content = "Проденьте ходовой винт так, чтобы он лишь слегка выступал из нижнего подшипника." %}

{% include step.html
title = "Установите первую прокладку"
image = "z-axis---first-shim.jpg"
content = "Установите первую прокладку. Она позволяет подшипнику вращаться, прижимаясь к ведущему шкиву." %}

{% include step.html
title = "Установите ведущий шкив"
image = "z-axis---drive-pulley.jpg"
content = "Установите ведущий шкив с предварительно надетыми ремнём. Продвиньте ходовой винт заподлицо с верхней частью шкива." %}

{% include step.html
title = "Установите вторую прокладку"
image = "z-axis---second-shim.jpg"
content = "Используйте что-нибудь тонкое, чтобы установить вторую прокладку. Протолкните ходовой винт до конца." %}

{% include step.html
title = "Приклейте кронштейн"
image = "z-axis---bracket---glue.jpg"
content = "Нанесите немного суперклея на выступ кронштейна." %}

{% include step.html
title = "Прижмите и высушите клей"
image = "z-axis---bracket---press.jpg"
content = "Прижмите верхнюю часть кронштейна к плоской поверхности, пока клей сохнет." %}

{% include step.html
title = "Отрежьте поддержку"
image = "z-axis---bracket---remove-support.jpg"
content = "Отрежьте поддержку снизу заподлицо кусачками." %}

{% include step.html
title = "Вставьте гайку ходового винта"
image = "z-axis---insert-lead-nut.jpg"
content = "Вставьте гайку от ходового винта в кронштейн." %}

{% include step.html
title = "Закрепите гайку ходового винта"
image = "z-axis---screw-lead-nut.jpg"
content = "Закрепите гайку ходового винта на кронштейне."
note = "Если ваша гайка не зенкована, зенкуйте её."
screw = "M3x8/CSK" %}

{% include step.html
title = "Установите кронштейн"
image = "z-axis---add-bracket.jpg"
content = "Установите кронштейн на ходовой винт." %}

{% include step.html
title = "Обрежьте ходовой винт"
image = "z-axis---cut-lead-screw.jpg"
content = "Совместите верх ходового винта с верхней частью посадочного места подшипника и ОТРЕЖЬТЕ нижнюю часть." %}

{% include step.html
title = "Затяните установочные винты"
image = "z-axis---tighten-grub-screws.jpg"
content = "Затяните установочные винты шестигранником на 1,5 мм." %}

{% include step.html
title = "Установите рельс и проставки"
image = "z-axis---spacers.jpg"
content = "Уложите рельс, затем, начиная с верхнего отверстия, добавьте напечатанные проставки в первые 3 отверстия, пропустите 4-е,
если хотите использовать держатель катушки, затем добавьте последние 3 проставки. Оставьте два нижних отверстия пустыми для
крепления оси Z к шасси." %}

{% include step.html
title = "Прикрутите рельс"
image = "z-axis---install-rail.jpg"
content = "Закрепите рельс винтами в отверстиях, куда вы добавили проставки."
screw = "M3x8/CSK" %}

{% include step.html
title = "Соберите детали краевого разъёма"
image = "z-axis---edge-connector.jpg"
content = "Отрежьте примерно 50 см силиконового силового провода и сигнальных проводов." %}

{% include step.html
title = "Припаяйте силовые провода"
image = "z-axis---edge-connector---power-wires.jpg"
content = "Распушите жилы провода и используйте его для перемычки двух проводников, как показано. Скрутите конец. Припаяйте.
Обрежьте лишнее." %}

{% include step.html
title = "Припаяйте сигнальные провода"
image = "z-axis---edge-connector---signal-wires.jpg"
content = "Припаяйте два тонких сигнальных провода к двум средним проводникам." %}

{% include step.html
title = "Наденьте оплётку на провода"
image = "z-axis---edge-connector---sleeve.jpg"
content = "Отрежьте оплётку длиной 32 см и аккуратно наденьте на провода." %}

{% include step.html
title = "Обрежьте провода"
image = "z-axis---edge-connector---cut-wires.jpg"
content = "Обрежьте силовой провод до 44 см, а сигнальные — до 42 см." %}

{% include step.html
title = "Залудите силовые провода"
image = "z-axis---edge-connector---strip-power-wires.jpg"
content = "Strip 5mm of insulation from the power wires and tin them." %}

{% include tip.html
title="Примечание для диванных экспертов, которые плачут о наконечниках"
tip="Если я услышу ещё один идиотский комментарий о ваших дурацких наконечниках, я найду крошечный наконечник
для вашего крошечного... и зажму его так сильно, что вы пожалеете, что я не использовал паяльник." %}

{% include step.html
title = "Crimp signal wires"
image = "z-axis---edge-connector---crimp-signal-wires.jpg"
content = "Crimp the two signal wires. Learn how to crimp goooood <a href='/lemontron/how-to-crimp'>here</a>." %}

{% include step.html
title = "Insert connector"
image = "z-axis---edge-connector---insert-connector.jpg"
content = "Insert the two crimped signal wires into the JST connector. Polarity does not matter." %}

{% include step.html
title = "Slide in edge connector wire"
image = "z-axis---install-edge-connector.jpg"
content = "Slide the wires in through the slot in the bracket and press the edge connector into place." %}

{% include step.html
title = "Tighten bracket"
image = "z-axis---tighten-bracket.jpg"
content = "Tighten the bracket on to the carriage with two screws."
note = "Picture shows button head screws."
screw = "M3x25/WFR"
%}

{% include step.html
title = "Соберите детали Lemonstruder"
image = "lemonstruder---parts.jpg"
content = "Printed top & bottom halves, yellow spring, 8mm countersunk screw, small bearing, 2 small
shims, and super glue." %}

{% include step.html
title = "Glue halves together"
image = "lemonstruder---glue.jpg"
content = "Dap two tiny dots of super glue as pictured." %}

{% include step.html
title = "Insert the first shim"
image = "lemonstruder---first-shim.jpg"
content = "Insert the first shim, using a small screw to help guide it in. This shim will allow the bearing to
rotate against the plastic housing." %}

{% include step.html
title = "Insert the bearing"
image = "lemonstruder---bearing.jpg"
content = "Insert the bearing on top of the shim." %}

{% include step.html
title = "Insert the second shim"
image = "lemonstruder---second-shim.jpg"
content = "Using tweezers, insert the second shim between the bearing and the plastic housing." %}

{% include step.html
title = "Insert the screw"
image = "lemonstruder---insert-screw.jpg"
content = "Insert the screw, pushing out the small screw. This screw is designed to not fit completely flush."
screw = "M3x8/CSK"
%}

{% include step.html
title = "Insert the spring"
image = "lemonstruder---insert-spring.jpg"
content = "Insert the unmodified yellow boinger." %}

{% include step.html
title = "Вставьте Lemonstruder"
image = "lemonstruder---finished.jpg"
content = "Вставьте Lemonstruder в левую верхнюю пластину." %}

{% include step.html
title = "Обрежьте провода моторов"
image = "motors---cut-wires.jpg"
content = "Обрежьте провода моторов до длины 15 см, 15 см, 10 см, 23 см." %}

{% include step.html
title = "Обожмите провода моторов"
image = "motors---crimping.jpg"
content = "Обожмите каждый провод мотора." %}

{% include step.html
title = "Вставьте контакты в разъём"
image = "motors---connector.jpg"
content = "Начиная с отметки треугольника, вставляйте в порядке: чёрный, зелёный, синий, красный." %}

{% include step.html
title = "Соберите детали для инструмента"
image = "tool.jpg"
content = "Корпус инструмента (напечатанный), хотэнд, маленький вентилятор, большой вентилятор, датчик, разъёмы, контакты, силовые провода (силиконовые),
сигнальные провода, винты M2.5 x 6 мм, плата." %}

{% include step.html
title = "Затяните хитбрейк"
image = "hotend.jpg"
content = "Хитбрейк ослаблен с завода. Вам нужно перебрать хотэнд."
buttonTitle="Guide &rarr; Rebuild the Hotend"
buttonLink="/lemontron/how-to-rebuild-positron-hotend"
%}

{% include step.html
title = "Доработайте вентилятор обдува детали"
image = "fan---modify.jpg"
content = "Полностью удалите два крепёжных выступа и зажим для проводов." %}

{% include step.html
title = "Проденьте провода"
image = "tool---insert-wires.jpg"
content = "Проденьте провода вентилятора обдува детали через полость головки инструмента." %}

{% include step.html
title = "Установите хотэнд"
image = "tool---insert-hotend.jpg"
content = "Хотэнд прижмёт провода и зафиксирует их. Сейчас самое время зачистить провода." %}

{% include step.html
title = "Закрепите хотэнд"
image = "tool---fasten-hotend.jpg"
content = "Закрепите хотэнд на корпусе инструмента."
screw = "M2.5x6/CSK" %}

{% include step.html
title = "Закрепите датчик"
image = "tool---fasten-probe.jpg"
content = "Закрепите датчик на корпусе инструмента."
screw = "M2.5x6/CSK" %}

{% include step.html
title = "Вставьте маленький вентилятор"
image = "tool---insert-small-fan.jpg"
content = "Вставьте маленький вентилятор и продвиньте его под выступ, чтобы он касался радиатора." %}

{% include step.html
title = "Установите вентилятор обдува детали"
image = "tool---seat-part-cooling-fan.jpg"
content = "Закончите установку вентилятора обдува, чтобы зафиксировать всё на месте." %}

{% include step.html
title = "Залудите плату"
image = "tool---tin-pcb.jpg"
content = "Нанесите немного припоя для ускорения пайки проводов." %}

{% include step.html
title = "Закрепите плату"
image = "tool---fasten-pcb.jpg"
content = "Закрепите плату на радиаторе."
screw = "M2.5x6/CSK" %}

{% include step.html
title = "Припаяйте вентилятор хотэнда"
image = "tool---solder-hotend-fan.jpg"
content = "Припаяйте вентилятор хотэнда (маленький) к контактным площадкам на плате." %}

{% include step.html
title = "Припаяйте вентилятор обдува детали"
image = "tool---solder-part-cooling-fan.jpg"
content = "Припаяйте вентилятор обдува детали (большой) к контактным площадкам на плате." %}

{% include step.html
title = "Припаяйте нагреватель"
image = "tool---solder-heater.jpg"
content = "Обрежьте и зачистите провода на конце термоусадочной трубки. Припаяйте к контактным площадкам на плате." %}

{% include step.html
title = "Укоротите пружину термистора"
image = "tool---shorten-thermistor.jpg"
content = "Разрежьте пружину пополам." %}

{% include step.html
title = "Припаяйте термистор"
image = "tool---solder-thermistor.jpg"
content = "Обрежьте и зачистите провода и припаяйте их к контактным площадкам на плате." %}

{% include step.html
title = "Подключите и припаяйте датчик"
image = "tool---solder-probe-wires.jpg"
content = "Подключите датчик, отделите один из заземляющих проводов (чёрный или коричневый) и припаяйте его к площадке. Вы можете
использовать этот провод повторно, так что не выбрасывайте его." %}

{% include step.html
title = "Припаяйте провод нагревателя"
image = "tool---solder-ext-heater.jpg"
content = "Припаяйте провод нагревателя. Не паяйте так, как на картинке. На плате есть подписи, не знаю, почему я
перевернул её, но я это сделал. Я заменю это фото позже." %}

{% include step.html
title = "Припаяйте провод термистора"
image = "tool---solder-ext-thermistor.jpg"
content = "Используя оставшийся провод от датчика, припаяйте сигнальный провод термистора." %}

{% include step.html
title = "Припаяйте провода вентиляторов"
image = "tool---solder-ext-fan-wires.jpg"
content = "Отрежьте два провода примерно по 50 см и припаяйте их к двум контактным площадкам вентиляторов на плате."
note = "На плате в шёлкографии допущена ошибка. Маркировки HEF и PCF перепутаны. Сверху вниз правильное
подключение: PCF, TH+ и HEF."
%}

{% include step.html
title = "Оберните провода оплёткой"
image = "tool---wire-sleeve.jpg"
content = "Используйте 47 см оплётки для обёртывания проводов." %}

{% include step.html
title = "Вставьте зажим"
image = "tool---insert-clamp.jpg"
content = "Зажмите провода, вставив зажим и закрепив его винтом."
screw = "M3x12/BTN" %}

{% include step.html
title = "Обрежьте провода инструмента"
image = "tool---clip-wires.jpg"
content = "Обрежьте провод нагревателя и датчика до 53 см, остальные — до 55 см." %}

{% include step.html
title = "Залудите провода нагревателя"
image = "tool---tin-heater-wires.jpg"
content = "Подрежьте 5 мм с проводов нагревателя и залудите концы." %}

{% include step.html
title = "Обожмите провод термистора"
image = "tool---connector-thermistor.jpg"
content = "Обожмите провод термистора и вставьте в сторону разъёма без маркировки." %}

{% include step.html
title = "Обожмите провод вентилятора хотэнда"
image = "tool---connector-hotend-fan.jpg"
content = "Обожмите провод вентилятора хотэнда и вставьте в сторону разъёма без маркировки." %}

{% include step.html
title = "Обожмите провод вентилятора обдува детали"
image = "tool---connector-part-cooling-fan.jpg"
content = "Обожмите провод вентилятора обдува детали и вставьте в сторону разъёма без маркировки." %}

{% include step.html
title = "Обожмите провода датчика (сенсор)"
image = "tool---connector-probe-sensor.jpg"
content = "Обожмите сенсорные провода датчика и вставьте их в позиции 2 и 3, как показано." %}

{% include step.html
title = "Обожмите провода датчика (серво)"
image = "tool---connector-probe-servo.jpg"
content = "Обожмите сервопровода датчика и вставьте их, как показано: чёрный — на маркировку, белый — в другую позицию."
%}

{% include step.html
title = "Соберите детали шасси"
image = "chassis.jpg"
content = "Это оставшиеся детали! Нарисуйте остальную лошадь!" %}

{% include step.html
title = "Вставьте резьбовые вставки"
image = "chassis---threaded-inserts.jpg"
content = "Вдавите 4 верхних и 2 нижних вставки. Эти 10-мм резьбовые вставки очень прочные. После
вдавливания вставок прижмите поверхность плоским куском металла для охлаждения и обеспечения плоскостности." %}

{% include step.html
title = "Вставьте верхнюю вставку Z-блока"
image = "chassis---z-block-top-insert.jpg"
content = "Вставьте верхнюю вставку Z-блока спереди." %}

{% include step.html
title = "Вставьте нижние вставки Z-блока"
image = "chassis---z-block-bottom-inserts.jpg"
content = "Вставьте две нижние вставки Z-блока сзади." %}

{% include step.html
title = "Вставьте вертикальные усилители шасси"
image = "chassis---stiffener-vertical.jpg"
optional = true
content = "Опционально добавьте два усилителя M4 45 мм." %}

{% include step.html
title = "Вставьте горизонтальные усилители шасси"
image = "chassis---stiffener-horizontal.jpg"
optional = true
content = "Опционально добавьте два усилителя M5 80 мм." %}

{% include step.html
title = "Вставьте входной разъём питания"
image = "chassis---ac-input.jpg"
content = "Вставьте разъём переменного тока и закрепите двумя винтами."
screw = "M3x14/WFR" %}

{% include shock-warning.html %}

{% include step.html
title = "Доработайте блок питания"
image = "psu---cut.jpg"
content = "Скосите два внешних угла блока питания. Разрез должен проходить через центры отверстий для стоек." %}

{% include step.html
title = "Соедините вентиляторы вместе"
image = "chassis---fans.jpg"
content = "Wire two chassis fans in parallel so that the wire is long enough to reach the ports on the left of the
MCU." %}

{% include step.html
title = "Insert the right fan"
image = "chassis---insert-right-fan.jpg"
content = "Insert the fan and secure the bottom two screw holes."
screw = "M3x14/WFR" %}

{% include step.html
title = "Insert the left fan"
image = "chassis---insert-left-fan.jpg"
content = "Insert the fan and secure the bottom two screw holes."
screw = "M3x14/WFR" %}

{% include step.html
title = "Plug in the fans"
image = "chassis---plug-in-fans.jpg"
content = "Plug in the chassis fans to the top port of the MCU." %}

{% include step.html
title = "Plug in the power wires"
image = "chassis---plug-in-power.jpg"
content = "Connect the power wires to the PSU and cut to length, tin the ends, and plug in. The gauge of these wires
should be 18AWG or thicker. 14AWG is the largest wire the terminal blocks can accept." %}

{% include step.html
title = "Подключите разъёмы датчика"
image = "chassis---plug-in-probe.jpg"
content = "Подключите два разъёма датчика, как показано: ч/б сверху, ж/к снизу." %}

{% include step.html
title = "Подключите провода нагревателя хотэнда"
image = "chassis---plug-in-hotend-power.jpg"
content = "Вставьте два провода нагревателя в верхнюю клеммную колодку." %}

{% include step.html
title = "Подключите разъём термистора хотэнда"
image = "chassis---plug-in-thermistor.jpg"
content = "Вставьте провод термистора в нижний левый порт." %}

{% include step.html
title = "Подключите разъём вентилятора хотэнда"
image = "chassis---plug-in-hotend-fan.jpg"
content = "Вставьте разъём вентилятора хотэнда во второй порт." %}

{% include step.html
title = "Подключите разъём вентилятора обдува детали"
image = "chassis---plug-in-part-cooling-fan.jpg"
content = "Вставьте разъём вентилятора обдува детали в третий порт." %}

{% include step.html
title = "Подключите термистор стола"
image = "chassis---plug-in-bed-thermistor.jpg"
content = "Поднесите ось Z и вставьте разъём термистора стола рядом с термистором хотэнда." %}

{% include step.html
title = "Подключите нагреватель стола"
image = "chassis---plug-in-bed-heater.jpg"
content = "Вставьте силовые провода стола в среднюю клеммную колодку и затяните." %}

{% include step.html
title = "Вставьте моторы"
image = "chassis---insert-motors.jpg"
content = "Нижний левый мотор — провод 15 см, нижний правый — 23 см, верхний правый — 15 см, верхний левый — 10 см." %}

{% include step.html
title = "Подключите моторы"
image = "chassis---plug-motor-connectors.jpg"
content = "Согласно распиновке SKR Pico, порт E подключается к верхнему левому мотору (экструдер), порт X — к нижнему левому (A), порт Y
— к нижнему правому (B), порт Z1 — к верхнему правому (ось Z)."
buttonTitle = "SKR Pico Pinout"
buttonLink = "/lemontron/bom/skr/"
buttonIcon = "cable" %}

{% include step.html
title = "Припаяйте последовательный разъём"
image = "raspberry-pi---solder-serial-connector.jpg"
content = "Припаяйте разъём Raspberry Pi, как показано. Также можно попробовать использовать угловые штырьки!" %}

{% include step.html
title = "Подключите Raspberry Pi"
image = "chassis---connect-raspberry-pi.jpg"
content = "Подключите Raspberry Pi к последовательному порту." %}

{% include step.html
title = "Уложите MCU"
image = "chassis---smush-mcu.jpg"
content = "Прижмите провода вверх и установите MCU на место." %}

{% include step.html
title = "Вставьте проставки"
image = "chassis---risers.jpg"
content = "Установите проставки: левая закрывает все провода, правая — все, кроме проводов
мотора экструдера." %}

{% include step.html
title = "Прикрутите проставки"
image = "chassis---risers---screws.jpg"
content = "Переверните и закрепите проставку двумя 8-мм винтами с потайной головкой."
screw = "M3x8/CSK" %}

{% include step.html
title = "Закрепите Raspberry Pi"
image = "chassis---screw-raspberry-pi.jpg"
content = "Используйте четыре винта для крепления Raspberry Pi."
screw = "M2.5x6/CSK" %}

{% include step.html
title = "Вставьте гайку"
image = "rail---insert-nut.jpg"
content = "Insert a nut onto the Y-Rail (MGN12C) by pulling it in from behind with a screw." %}

{% include step.html
title = "Install tensioner"
image = "rail---install-tensioner.jpg"
content = "On the same rail, install the tensioner over the nut." %}

{% include step.html
title = "Подготовьте две стойки"
image = "rail---tensioner---posts.jpg"
content = "Наденьте на винт большой подшипник, прокладку и шайбу."
screw = "M3x12/BTN" %}

{% include step.html
title = "Установите стойки"
image = "rail---tensioner---install-bearings.jpg"
content = "Установите подшипниковые стойки в натяжитель." %}

{% include step.html
title = "Установите рельс"
image = "chassis---install-rail.jpg"
content = "Вставьте рельс. Возможно, стоит подбить его киянкой. Проверьте, что провода под рельсом
аккуратно уложены." %}

{% include step.html
title = "Закрепите рельс"
image = "chassis---fasten-rail.jpg"
content = "Прикрутите рельс к шасси. Нужно действовать медленно, чередовать короткие обороты и
не перегревать пластик."
screw = "M3x14/CSK" %}

{% include step.html
title = "Вставьте дополнительный винт"
image = "chassis---bonus-screw.jpg"
content = "Снизу плотно прикрутите рельс к шасси."
screw = "M3x20/CSK" %}

{% include step.html
title = "Заклейте моторы скотчем"
image = "chassis---tape.jpg"
content = "Заклейте моторы скотчем. Без скотча провода разлетятся. Заклеивать нужно до установки
средних пластин." %}

{% include step.html
title = "Установите правую среднюю пластину"
image = "chassis---install-right-midplate.jpg"
content = "Установите правую среднюю пластину поверх моторов, убедившись, что она ложится плоско. Проверьте со всех сторон,
что нет зазора." %}

{% include step.html
title = "Закрепите правые моторы"
image = "midplate---right---motor-mounts.jpg"
content = "Закрепите моторы на правой средней пластине, заполнив четыре потайных отверстия крепления моторов."
screw = "M3x8/CSK" %}

{% include step.html
title = "Установите дополнительный винт"
image = "midplate---right---locator-screw.jpg"
content = "Добавьте ещё один винт для дополнительной фиксации средней пластины к шасси."
screw = "M3x20/CSK" %}

{% include step.html
title = "Установите нижний шкив"
image = "midplate---right---lower-pulley.jpg"
content = "Наденьте на винты большой подшипник, среднюю прокладку и большую шайбу. Вкрутите через
шасси насквозь."
screw = "M3x25/WFR" %}

{% include step.html
title = "Установите верхний шкив"
image = "midplate---right---upper-pulley.jpg"
content = "Наденьте на винты маленький фланцевый подшипник, маленькую прокладку, ещё один маленький фланцевый подшипник и
ещё одну маленькую прокладку. Эта стойка вкручивается в мотор. Фланцы служат направляющими для ремня."
screw = "M3x14/WFR" %}

{% include step.html
title = "Установите шестерню экструдера"
image = "chassis---install-extruder-gear.jpg"
content = "На верхнем левом моторе, используя несколько пальцев, выровняйте верх шестерни экструдера со шкивом и
затяните установочный винт на плоской стороне вала." %}

{% include step.html
title = "Установите левую среднюю пластину"
image = "chassis---install-left-midplate.jpg"
content = "Вставьте жгуты проводов в пазы средней пластины и уложите пластину на место. Убедитесь,
что зазора нет." %}

{% include step.html
title = "Натяните кабели"
image = "chassis---tug-cables.jpg"
content = "Устраните провисание кабелей." %}

{% include step.html
title = "Вставьте винты крепления моторов"
image = "midplate---left---motor-mounts.jpg"
content = "Secure the motors to the left midplate, filling the four countersunk motor mount holes with 8mm
countersinks."
screw = "M3x8/CSK" %}

{% include step.html
title = "Insert the lower pulley"
image = "midplate---left---lower-pulley.jpg"
content = "Same as the right one." %}

{% include step.html
title = "Insert the upper pulley"
image = "midplate---left---upper-pulley.jpg"
content = "Same as the right one." %}

{% include step.html
title = "Установите дополнительный винт"
image = "midplate---left---locator-screw.jpg"
content = "Добавьте ещё один винт для дополнительной фиксации средней пластины к шасси."
screw = "M3x20/CSK" %}

{% include step.html
title = "Finish right fan"
image = "chassis---right---finish-fan-screws.jpg"
content = "Secure the right fan's top two screw holes."
screw = "M3x14/WFR" %}

{% include step.html
title = "Finish left fan"
image = "chassis---left---finish-fan-screws.jpg"
content = "Secure the left fan's top two screw holes."
screw = "M3x14/WFR" %}

{% include step.html
title = "Install left drive pulley"
image = "motor---left---install-drive-pulley.jpg"
content = "Temporarily put two sheets of paper under the pulley before tightening the grub screw to the flat side of the
shaft. If there are two grub screws, tighten them both but one should be on the flat side of the shaft." %}

{% include step.html
title = "Install right drive pulley"
image = "motor---right---install-drive-pulley.jpg"
content = "Repeat on the right. Verify the pulleys are friction-free by grabbing the pulley forcefully and rotating it a
full circle. If it catches on something, it's going to show up in your prints." %}

{% include step.html
title = "Modify X rail"
image = "rail---x---add-nuts.jpg"
content = "Cut one hole off the X rail (MGN9C)." %}

{% include step.html
title = "Install right drive pulley"
image = "rail---x---add-nuts.jpg"
content = "Add a nut to both sides of the rail." %}

{% include step.html
title = "Create bearing posts"
image = "rail---x---bearing-posts.jpg"
content = "On the screws, drop a big bearing and a medium shim."
screw = "M3x14/WFR" %}

{% include step.html
title = "Install bearing posts"
image = "rail---x---install-bearings.jpg"
content = "On both sides of the rail tighten down both bearing posts." %}

{% include step.html
title = "Drop on the spacer"
image = "rail---install-spacer.jpg"
content = "Drop the spacer (printed) onto the Y axis carriage." %}

{% include step.html
title = "Attach the X rail"
image = "rail---attach-x-rail.jpg"
content = "Установите рельс X поверх проставки и прикрутите двумя винтами." screw = "M3x20/CSK" %}

{% include step.html
title = "Создайте подшипниковые башни"
image = "rail---bearing-towers.jpg"
content = "Наденьте на винт большой подшипник, среднюю прокладку, большую шайбу, маленькую прокладку,
маленький фланцевый подшипник, маленькую прокладку, маленький обычный подшипник и маленькую прокладку."
screw = "M3x16/BTN"
note = "Ремень ходит по обычному подшипнику, а фланцевый предотвращает его сползание вверх." %}

{% include step.html
title = "Установите подшипниковые башни"
image = "rail---install-bearing-towers.jpg"
content = "Вкрутите две подшипниковые башни в верхние позиции каретки Y." %}

{% include step.html
title = "Отрежьте кусок ремня"
image = "clip---cut-belt.jpg"
content = "Отрежьте кусок ремня, который точно помещается в углубление зажима ремня." %}

{% include step.html
title = "Нанесите суперклей"
image = "clip---super-glue.jpg"
optional = true
content = "Нанесите немного суперклея на ремень. Клей не обязателен, но с ним гораздо проще вставить ремень
в зажим." %}

{% include step.html
title = "Соедините ремни"
image = "clip---glue-belts.jpg"
content = "Соедините длинный кусок ремня с коротким, перекрыв половину, как показано." %}

{% include step.html
title = "Вставьте одну сторону"
image = "clip---insert-belt.jpg"
content = "Вставьте ремень в зажим и убедитесь, что короткий ремень сидит правильно." %}

{% include step.html
title = "Вставьте другую сторону"
image = "clip---insert-other-side-belt.jpg"
content = "Временно вставьте другую сторону ремня. Вы сможете обрезать его позже." %}

{% include step.html
title = "Смажьте ремни"
image = "belt-route---lubrication.jpg"
content = "Смажьте боковые стороны ремня (не зубцы) силиконовой смазкой. Не пишите мне из-за секс-смазки,
это шутка." %}

{% include step.html
title = "Проложите ремни"
image = "belt-route---tower---lower-bearings.jpg"
content = "Зацепите ремень за башни, разместив его на самом нижнем подшипнике." %}

{% include step.html
title = "Вокруг нижних подшипников"
image = "belt-route---lower-bearings.jpg"
content = "Зацепите нижние подшипники." %}

{% include step.html
title = "Вокруг верхних подшипников"
image = "belt-route---upper-bearings.jpg"
content = "Обогнув ведущие шкивы, зацепите верхние подшипники." %}

{% include step.html
title = "Вокруг натяжителя"
image = "belt-route---tensioner.jpg"
content = "Оберните ремни вокруг подшипников натяжителя, две нити идут вниз посередине." %}

{% include step.html
title = "Снова вокруг башни"
image = "belt-route---tower---upper-bearings.jpg"
content = "Зацепите подшипники башни, на этот раз верхние, направляясь к подшипникам рельса X." %}

{% include step.html
title = "Вокруг рельса X"
image = "belt-route---x-rail.jpg"
content = "Проложите ремень вокруг рельса X. Обрежьте лишнее и закрепите ремень обратно в зажиме." %}

{% include step.html
title = "Прикрутите натяжитель"
image = "tensioner---screw.jpg"
content = "Толкните натяжитель к Z-блоку, затем зафиксируйте натяжитель винтом. Он должен быть свободным."
screw = "M3x25/WFR" %}

{% include tip.html
title = "Но ремень ослаблен? Lemontron — дурак?"
tip="Вы должны чувствовать эластичность, но не должны иметь возможность перебирать ремень как струну гитары.
С одним ремнём и тем же общим трением."
icon="info" %}

{% include step.html
title = "Тщательно протестируйте"
image = "belt-route---test.jpg"
content = "Тщательно протестируйте и отрегулируйте натяжение ремней. Когда трение станет незначительным, всё готово." %}

{% include step.html
title = "Установите верхние пластины"
image = "top-plates---install.jpg"
content = "Установите две верхние пластины." %}

{% include step.html
title = "Закрепите внешние винты"
image = "top-plates---outer-screws.jpg"
content = "Закрепите верхние пластины на шасси в 6 внешних отверстиях по краям."
screw = "M3x20/CSK" %}

{% include step.html
title = "Закрепите внутренние винты"
image = "top-plates---inner-screws.jpg"
content = "Закрепите верхние пластины на моторах в 4 внутренних отверстиях. Бонусные очки, если
сделаете 15-мм зенковку для лучшей посадки."
screw = "M3x14/CSK" %}

{% include step.html
title = "Установите головку инструмента"
image = "chassis---tool---install.jpg"
content = "Установите головку инструмента." %}

{% include step.html
title = "Прикрутите головку инструмента"
image = "chassis---tool---screws.jpg"
content = "Прикрутите головку инструмента."
screw = "M3x14/CSK" %}

{% include step.html
title = "Закрепите зажим ремня"
image = "chassis---tool---attach-clip.jpg"
content = "Переверните принтер и закрепите зажим двумя винтами."
screw = "M3x8/CSK" %}

{% include step.html
title = "Установите обводной рычаг оси Z"
image = "chassis---attach-z-idler.jpg"
content = "Установите обводной рычаг оси Z. Для сборки стопки подшипников: на 14-мм винт с полукруглой головкой наденьте большой подшипник, среднюю прокладку,
большой подшипник и среднюю прокладку." screw = "M3x14/WFR" %}

{% include step.html
title = "Установите ось Z"
image = "chassis---attach-z-axis.jpg"
content = "Зацепите приводной ремень оси Z за шкив. Установите ось Z на место. Затяните обводной рычаг." %}

{% include step.html
title = "Прикрутите ось Z"
image = "chassis---screw-in-z-axis.jpg"
content = "Прикрутите ось Z. Версия Rev B использует два винта с полукруглой головкой вместо потайных, как показано на фото."
screw = "M3x16/BTN" %}

{% include step.html
title = "Зашершавьте трубку Боудена"
image = "bowden---rough-up.jpg"
content = "Зашершавьте как минимум 1 см трубки Боудена." %}

{% include step.html
title = "Нанесите клей на трубку Боудена"
image = "bowden---glue.jpg"
content = "Нанесите щедрое количество клея на конец трубки Боудена." %}

{% include step.html
title = "Вставьте трубку Боудена"
image = "bowden---insert-outlet.jpg"
content = "Вставьте трубку Боудена в верхние пластины. Зазор большой, так что клей пройдёт
до конца." %}

{% include tip.html
title = "Наверняка есть способ лучше?"
tip="Иногда простые решения — самые лучшие. С абсурдной площадью контакта около 2 см² клей будет держать
трубку до скончания времён."
icon="info" %}

{% include step.html
title = "Зафиксируйте трубку Боудена стяжками"
image = "bowden---zip.jpg"
content = "Зафиксируйте трубку Боудена 2 стяжками: одну на 10 см, другую на 20 см." %}

{% include step.html
title = "Отметьте трубку Боудена"
image = "bowden---mark.jpg"
content = "Держа трубку примерно в нужном положении, отметьте трубку Боудена, как показано." %}

{% include step.html
title = "Обрежьте трубку Боудена"
image = "bowden---cut.jpg"
content = "ЧИК, ЧИК! Конец должен быть максимально ровным." %}

{% include step.html
title = "Вставьте трубку Боудена в инструмент"
image = "bowden---insert-inlet.jpg"
content = "Вставьте трубку Боудена до упора в сторону инструмента." %}

{% include step.html
title = "Вставьте зажим"
image = "bowden---insert-clip.jpg"
content = "While still putting pressure on the bowden tube, pull out the collar and install the orange clip." %}

{% include step.html
title = "Закрепите держатель стола"
image = "final---bed-holder.jpg"
content = "Закрепите держатель стола на каретке Z двумя невыпадающими винтами." %}

{% include step.html
title = "Установите стол"
image = "final---attach-bed.jpg"
content = "Установите стол на подпружиненные стойки." %}

{% include step.html
title = "Добавьте держатель катушки"
image = "final---filament-spool.jpg"
optional = true
content = "Закрепите держатель катушки через незанятое 4-е отверстие на оси Z."
screw = "M3x40/BTN"
note = "Эта обновлённая модель разработана @AngryTaco!" %}

{% include step.html
title = "Вы дошли до конца!"
image = "final---beauty.jpg"
content = "Вы только что собрали всё это. Теперь умойтесь — вы, вероятно, покрыты парами припоя." %}

{% include step.html
title = "Шутка, вы ещё не дошли до конца!"
image = "calibration---adjust-screw.jpg"
content = "Воспользуйтесь удобным руководством для одноразовой калибровки."
buttonTitle="Guide &rarr; How to Calibrate"
buttonLink="/lemontron/how-to-calibrate"
%}
</ol>