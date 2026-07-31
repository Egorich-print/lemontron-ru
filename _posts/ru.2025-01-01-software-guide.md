---
lang: ru
layout: post
title: Руководство по программному обеспечению
kofi: true
thumbnail: /lemontron-rev-a/build-guide/intro---sd-card.jpg
categories: [ guide ]
permalink: /ru/lemontron/software-guide/
---

Официальный программный стек Lemontron — Mainsail OS на Raspberry Pi.

## Подготовка SKR Pico

Установите перемычку на контакты `BOOT` на SKR Pico (расположены в центре, под буквами "TE" в "BIGTREETECH"). Затем,
удерживая кнопку `BOOT`, подключите SKR
Pico к компьютеру. Перетащите [этот файл прошивки](/assets/downloads/klipper.uf2) на появившийся диск PICO. Снимите
перемычку. Готово!

{% include separator.html %}

## Подготовка Raspberry Pi

Запишите Mainsail OS (64 bit) через [Raspberry Pi Imager](https://www.raspberrypi.com/software/) на SD-карту, убедившись, что вы
добавили свой SSH-ключ и настройки WiFi.

Подключитесь по SSH к терминалу Raspberry Pi и вставьте это:

```bash
sudo apt update && sudo apt upgrade
cd ~/klipper/
make menuconfig
```

В появившемся меню...

1. Измените архитектуру микроконтроллера на RP2040
2. Измените интерфейс связи на Serial
3. Сохраните конфигурацию (Save Config)
4. Запустите `make` в терминале

## Настройка Mainsail OS

1. Откройте веб-страницу Raspberry Pi, перейдя к сетевому имени Raspberry Pi в вашем браузере. Если вы назвали
   свой принтер "lemontron", то ваш URL будет `http://lemontron.local`
2. Обновите всё!
3. Нажмите на вкладку "Machine" (последнюю) и загрузите [файлы конфигурации](/assets/downloads/config-20241223-175652.zip).

## Установка AutoHotspot

AutoHotspot — это скрипт, который автоматически переключает ваш Raspberry Pi между режимами WiFi и точки доступа в зависимости от
наличия вашей домашней сети.
Ознакомьтесь
с [документацией AutoHotspot](https://github.com/RaspberryConnect/AutoHotspot-Installer/tree/master/AutoHotspot-Setup/Autohotspot)
для получения дополнительной информации. Некоторые руководства по AutoHotspot устарели; возможно, потребуется заменить URL на "https://www.raspberryconnect.com/images/hsinstaller/AutoHotspot-Setup.tar.xz"