---
lang: ru
layout: post
title: "Как собрать Klipper"
category: guide
kofi: true
thumbnail: /lemontron-rev-a/build-guide/intro---print-the-parts.jpg
---
Вы всегда можете скачать предварительно скомпилированную прошивку, но сборка самостоятельно может быть хорошим способом сохранить контроль над процессом, например, чтобы включить или отключить дополнительные функции. Это руководство даст вам базовое понимание того, как собрать Klipper.

<div class="paragraph">
{% include button.html
title = "Download Firmware"
link = "/assets/downloads/klipper.uf2"
%}
</div>

### Получите актуальную версию

Подключитесь по SSH к Raspberry Pi и выполните следующие команды:

```bash
sudo apt update
sudo apt upgrade
```

### Сборка прошивки

Мы будем собирать прошивку на Raspberry Pi, а затем прошивать её на SKR Pico.

```bash
cd klipper
git pull
make menuconfig
make
```

1. Выберите **Enable extra low-level configuration options**
2. Выберите **Raspberry Pi RP2040**
3. Выберите **Serial (on UART0 GPIO1/GPIO0)**

### Прошивка SKR Pico

1. С помощью компьютера скачайте файл `klipper.uf2` из директории `klipper/out` на ваш компьютер.
2. Установите перемычку на контакты `BOOT` на SKR Pico (расположены в центре, под буквами `TE` в `BIGTREETECH`).
3. Удерживайте кнопку `BOOT` на SKR Pico и подключите SKR Pico к компьютеру через USB-C.
