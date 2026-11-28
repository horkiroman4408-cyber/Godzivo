<div align="center">

<img src="assets/icons/icon-v112.png" width="112" alt="Godzivo" />

# Godzivo

**YOUR TIME. YOUR MONEY.**

Рабочее время, заработок и финансовые цели в одном месте.

[![Открыть Godzivo](https://img.shields.io/badge/Открыть-Godzivo-5976C9?style=for-the-badge&logo=googlechrome&logoColor=white)](https://horkiroman4408-cyber.github.io/Godzivo/)

![Version](https://img.shields.io/badge/version-1.1.2-5976C9?style=flat-square) ![Platform](https://img.shields.io/badge/platform-Web%20%2F%20PWA-8195BB?style=flat-square) ![Languages](https://img.shields.io/badge/languages-RU%20%7C%20PL%20%7C%20EN-8195BB?style=flat-square) ![Currencies](https://img.shields.io/badge/currencies-13-8195BB?style=flat-square)

[Русский](#о-приложении) · [Polski](#o-aplikacji) · [English](#about-the-app)

</div>

## О приложении

Godzivo — персональное веб-приложение для учёта смен, планирования рабочего графика, расчёта заработка и управления накоплениями. Работает в браузере на компьютере и телефоне, без регистрации и серверной базы данных.

**[Запустить Godzivo](https://horkiroman4408-cyber.github.io/Godzivo/)**

### Возможности

| Раздел | Функциональность |
| --- | --- |
| Календарь | Дневные и ночные смены, выходные, отпуск, больничный, переход через полночь, повторяющийся график. |
| Все смены | История записей, время работы, статус, начисления и редактирование. |
| Заработок | Почасовая ставка, фиксированные надбавки за день, заработанное и прогноз за месяц, часы работы. |
| Копилка | Несколько независимых целей, начальная сумма, пополнения, снятия, заметки и шкала прогресса. |
| Настройки | Три редактируемых шаблона смен, запоминание времени и цикла, статус новой смены, темы, анимации, стартовая вкладка, начало недели, язык, резервные копии. |
| Информация | История выпусков, сведения о приложении и разработчике. |

### Начало работы

1. Откройте приложение по ссылке выше.
2. В настройках оплаты выберите валюту и укажите почасовую ставку.
3. Выберите дату в календаре, добавьте смену и при необходимости надбавку.
4. Используйте шаблоны и повторяющийся график для планирования.
5. Создайте финансовую цель в копилке и вручную добавляйте накопления.

### Как рассчитывается заработок

`Заработок за день = длительность смены × сохранённая ставка + надбавка за день`

Заработанное включает записи со статусом «Отработано», прогноз — все записи месяца в выбранной валюте. Ставка и валюта сохраняются в каждой смене, поэтому изменение настроек не пересчитывает старые записи. Ночная смена относится к дате начала. Автоматический статус определяется при создании смены по времени окончания, если выбран соответствующий режим.

Копилка независима от зарплаты: `Баланс = начальная сумма + пополнения − снятия`.

### Персонализация

Светлая, тёмная и системная темы; управление анимациями; запоминание вкладки, месяца и параметров графика. Интерфейс доступен на русском, польском и английском языках.

**Валюты:** PLN · BYN · EUR · USD · GBP · CHF · CZK · SEK · NOK · DKK · HUF · RON · UAH.

### Установка и данные

На iPhone: Safari → «Поделиться» → «На экран Домой». На компьютере: меню установки приложения в Edge или Chrome, если доступно. Можно пользоваться и непосредственно в браузере. Полноценный офлайн-режим пока не реализован.

Данные хранятся локально в `localStorage` браузера. Аккаунтов и автоматической синхронизации нет. Для переноса на другое устройство или восстановления используется экспорт и импорт JSON в настройках. Очистка данных сайта может удалить записи.

### Ограничения расчётов

Одна запись на дату. Налоги, оплачиваемый отпуск, больничные, ночные доплаты и вычет перерывов автоматически не рассчитываются. Ручные надбавки учитываются. Валюты не конвертируются и не объединяются в общий денежный итог. Переход на летнее и зимнее время отдельно не учитывается.

---

## O aplikacji

Godzivo to osobista aplikacja webowa do ewidencji zmian, planowania grafiku, obliczania zarobków i zarządzania oszczędnościami. Działa na komputerze i telefonie bez rejestracji.

**[Uruchom Godzivo](https://horkiroman4408-cyber.github.io/Godzivo/)**

| Moduł | Funkcje |
| --- | --- |
| Kalendarz | Zmiany dzienne i nocne, wolne, urlop, chorobowe, grafik cykliczny. |
| Wszystkie zmiany | Historia, czas pracy, status, zarobki i edycja wpisów. |
| Wynagrodzenie | Stawka godzinowa, dodatek za dzień, zarobki i prognoza miesięczna. |
| Skarbonka | Cele, kwota początkowa, wpłaty, wypłaty, notatki i postęp. |
| Ustawienia | Szablony zmian, zapamiętywanie grafiku, motywy, animacje, język, ekran startowy, początek tygodnia i kopie zapasowe. |
| Informacje | Historia wersji i informacje o aplikacji oraz twórcy. |

**Pierwsze kroki:** wybierz walutę i stawkę, dodaj zmianę w kalendarzu, a następnie zaplanuj grafik lub utwórz cel oszczędnościowy.

Zarobki za dzień = czas zmiany × zapisana stawka + dodatek za dzień. Prognoza obejmuje wszystkie wpisy miesiąca w wybranej walucie, a zarobiona kwota wpisy ze statusem „Przepracowano”. Stawka i waluta są zapisywane w każdej zmianie. Skarbonka działa niezależnie od wynagrodzenia.

Dostępne są 3 języki (RU, PL, EN), 13 walut i jasny, ciemny lub systemowy motyw. Dane są przechowywane lokalnie w przeglądarce; kopie JSON umożliwiają ich przenoszenie. Nie ma automatycznej synchronizacji ani pełnego trybu offline. Instalacja na iPhone: Safari → Udostępnij → Do ekranu początkowego; na komputerze przez menu instalacji przeglądarki, jeśli dostępne.

Aplikacja nie nalicza automatycznie podatków, wynagrodzenia urlopowego, chorobowego, dodatków nocnych ani odliczeń za przerwy. Nie przelicza walut. Jedna zmiana na datę; zmiana nocna jest przypisana do daty rozpoczęcia.

---

## About the app

Godzivo is a personal web app for tracking shifts, planning work schedules, calculating earnings and managing savings. It works on desktop and mobile without registration.

**[Launch Godzivo](https://horkiroman4408-cyber.github.io/Godzivo/)**

| Module | Features |
| --- | --- |
| Calendar | Day and night shifts, days off, vacation, sick leave and recurring schedules. |
| Shift history | Work time, status, earnings and editing. |
| Earnings | Hourly rates, fixed daily bonuses, monthly earnings and forecasts. |
| Savings | Multiple goals, starting balances, deposits, withdrawals, notes and progress. |
| Settings | Shift templates, schedule memory, themes, animation controls, language, startup page, week start and backups. |
| Information | Release history and developer information. |

**Getting started:** select your currency and hourly rate, add a shift to the calendar and create a savings goal if needed.

Daily earnings = shift duration × saved hourly rate + daily bonus. Actual earnings include completed entries; forecasts include all monthly entries in the selected currency. Rates and currencies are stored per shift. Savings are managed independently of earnings.

Three languages (RU, PL, EN), 13 currencies and light, dark or system appearance are supported. Data stays in browser local storage; JSON backups enable manual transfer. No accounts, automatic sync or full offline mode. On iPhone, use Safari → Share → Add to Home Screen; on desktop, use the browser install option when available.

Taxes, paid leave, sick pay, night premiums and break deductions are not calculated automatically. No currency conversion. One entry per date; overnight shifts belong to their start date.

---

## Architecture / Архитектура

Статическое приложение на HTML, CSS и JavaScript без серверной части и обязательной сборки.

```mermaid
flowchart TD
    UI[HTML / CSS interface] --> App[Calendar and earnings]
    UI --> Savings[Savings goals]
    UI --> Settings[Settings and preferences]
    App --> Storage[(Browser localStorage)]
    Savings --> Storage
    Settings --> Storage
    Storage <--> Backup[JSON backup / restore]
    UI --> Manifest[Web App Manifest]
```

| Path | Responsibility |
| --- | --- |
| `index.html` | Application layout, navigation and dialogs |
| `assets/js/app.js` | Calendar, earnings, state and backups |
| `assets/js/savings.js` | Savings goals and transactions |
| `assets/js/preferences.js` | Defaults, preferences and compatibility |
| `assets/js/settings.js` | Settings UI and translations |
| `assets/js/motion.js` | Transitions and feedback |
| `assets/css/` | Base, glass, mobile, motion, savings and settings styles |
| `assets/icons/` | Brand and app icons |
| `manifest.webmanifest` | Web app installation metadata |
| `scripts/check.mjs` | Syntax and resource reference checks |
| `CHANGELOG.md` | Release history |

### Version history

| Version | Highlights |
| --- | --- |
| **1.1.2** | Brand identity, app icons and settings refinement |
| 1.1.1 | English, 13 currencies and simplified settings |
| 1.1.0 | Settings, shift templates, themes and personalization |
| 1.0.0 | Calendar, earnings, savings and backups |

[Full changelog](CHANGELOG.md)

---

<div align="center">

**Godzivo · v1.1.2**

Developed by **Raman Horki**

[Open Godzivo](https://horkiroman4408-cyber.github.io/Godzivo/)

</div>
