---
layout: post
title:  "Как выполнить калибровку"
categories: guide
thumbnail: /assets/guide/calibration---adjust-screw.jpg
permalink: /lemontron/how-to-calibrate/
---

После сборки Lemontron необходимо выполнить разовую калибровку! Это очень важный шаг, чтобы ваша
сетка стола (bed mesh) имела хорошую начальную точку. Да, ваш стол будет меняться в дороге, но щуп компенсирует
небольшие отклонения.

Все хорошие отпечатки начинаются с выровненного стола — стол почти параллелен направляющим. Это разовый процесс, вам нужно
повторить его только при нарушении выравнивания.

<ol class="steps">
{% include step.html
title="Отпаркуйте принтер"
image="calibration---home.png"
content="Нажмите кнопку Home."
%}

{% include step.html
title="Переместите головку"
image="calibration---xy.png"
content="Переместите головку в X=105 и Y=5."
%}

{% include step.html
title="Опустите стол"
image="calibration---z.png"
content="Опустите стол до Z=0."
%}

{% include step.html
title="Отключите моторы"
image="calibration---disengage.png"
content="Когда моторы под напряжением, их трудно двигать вручную. Нажмите кнопку, чтобы отключить питание
моторов."
%}

{% include step.html
title="Вставьте бумагу"
image="calibration---insert-paper.jpg"
content="Вставьте лист бумаги поверх сопла."
%}

{% include step.html
title="Поверните ходовой винт вручную"
image="calibration---twist-lead-screw.jpg"
content="Поворачивайте ходовой винт так, чтобы бумага могла двигаться, но только начинала оказывать сопротивление."
%}

{% include step.html
title="Переместите головку"
image="calibration---move-front-left.jpg"
content="Рукой переместите головку в передний левый угол."
%}

{% include step.html
title="Отрегулируйте винт"
image="calibration---adjust-screw.jpg"
content="Регулируйте винт, многократно проверяя бумагой, пока она не будет слегка задевать."
%}

{% include step.html
title="Повторите с другой стороны"
image="calibration---repeat-right.jpg"
content="Repeat the process on the front right corner. Now the bed is level! Remove the paper."
%}
</ol>

## Z-offset calibration

После выравнивания стола можно откалибровать Z offset. Это расстояние между кончиком щупа и
кончиком сопла, необходимое для правильного позиционирования сопла. Многие проблемы связаны с неправильным Z offset!

<ol class="steps">
{% include step.html
title="Home the bed again"
image="calibration---home.png"
content="Click the home button. This will leave the nozzle in the center of the build plate."
%}

{% include step.html
title="Place the paper again"
image="calibration---paper-front.jpg"
content="Place the paper between the nozzle and the bed."
%}

{% include step.html
title="Set z-offset"
image="calibration---z-offset.png"
content="Use the Z offset buttons in the UI to finely adjust the bed up or down so that the paper
just barely drags."
%}

{% include step.html
title="Save"
image="calibration---save.png"
content="Нажмите значок сохранения. Это зафиксирует ваш Z offset — расстояние между кончиком щупа и соплом.
tip."
%}
</ol>

Your Lemontron is now calibrated and ready to print. You should only need to come back and do it again if your Lemontron
собьётся или вы замените стол, сопло или щуп.
