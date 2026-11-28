<div align="center">

<img src="assets/icons/icon-v112.png" width="112" alt="Godzivo" />

# Godzivo

**Working time, earnings and financial goals in one place.**

[![Open Godzivo](https://img.shields.io/badge/Open%20Godzivo-5976C9?style=for-the-badge&logo=googlechrome&logoColor=white)](https://horkiroman4408-cyber.github.io/Godzivo/)

![Version](https://img.shields.io/badge/Version-1.3.5-5976C9?style=flat-square) ![Platform](https://img.shields.io/badge/Platform-Web%20/%20PWA-8195BB?style=flat-square) ![Languages](https://img.shields.io/badge/Languages-RU%20/%20PL%20/%20EN-8195BB?style=flat-square) ![Currencies](https://img.shields.io/badge/Currencies-13-8195BB?style=flat-square)

[Русский](README.md) · [Polski](README.pl.md) · **English**

</div>

## About the app

Godzivo is a personal web app for tracking shifts, planning work schedules, calculating earnings and managing savings. It works on desktop and mobile without registration or a server database.

## Features

| Module | Features |
| --- | --- |
| Calendar | Day and night shifts, days off, vacation, sick leave, overnight shifts and recurring schedules. Multi-date selection, quick menu, bulk addition, editing and deletion with undo. Month balance and schedule completion include all shifts in the selected month regardless of currency. |
| All shifts | Entry history, working time, status, earnings and editing. |
| Earnings | Hourly rate, daily bonus, actual earnings, monthly forecast and working hours. |
| Savings | Multiple independent goals, starting balance, deposits, withdrawals, notes and progress bar. |
| Planning | Recurring schedule builder with preview and saved patterns; shift template and status editor. |
| Settings | Themes, animations, startup page, week start, language and backups. Week start and remembered month are configured in Appearance. |
| Information | Release history, app and developer information. |

## Getting started

1. Open the app using the link above.
2. Choose your currency and hourly rate in pay settings.
3. Select a date, add a shift and enter a bonus if needed.
4. Use templates and recurring schedules to plan your work.
5. Create a savings goal and add savings manually.

## Earnings and savings calculations

`Daily earnings = shift duration × saved hourly rate + daily bonus`

Actual earnings include entries marked as completed; the forecast includes all entries for the month in the selected currency. The rate and currency are stored with each shift. When changing the default rate, you can choose which existing shifts to recalculate. Overnight shifts belong to their start date. Automatic status is determined by the end time when creating an entry, if that mode is selected.

Savings are independent of earnings: `Balance = starting balance + deposits − withdrawals`.

## Personalization

Light, dark and system themes; animation controls; remembering the tab, month, shifts and schedule parameters. The interface is available in Russian, Polish and English.

Light and dark themes with distinct button, calendar and selection states.

**Currencies:** PLN · BYN · EUR · USD · GBP · CHF · CZK · SEK · NOK · DKK · HUF · RON · UAH.

## Installation and data storage

On iPhone: Safari → Share → Add to Home Screen. On desktop, use the install option in Edge or Chrome if available. You can also use the app directly in the browser. Full offline mode is not yet implemented.

Data is stored locally in browser `localStorage`. There are no accounts or automatic synchronization. JSON export and import in settings allow manual transfer and recovery. Clearing site data may delete entries.

## Limitations

One entry per date. Taxes, paid vacation, sick pay, night premiums and break deductions are not calculated automatically. Manual bonuses are included. Currencies are not converted or combined into a single monetary total. Daylight saving time changes are not handled separately.

## Architecture

A static HTML, CSS and JavaScript app without a server backend or mandatory build step.

```mermaid
flowchart TD
    UI["HTML / CSS interface"] --> App["Calendar and earnings"]
    UI --> Savings["Savings"]
    UI --> Settings["Settings"]
    App --> Storage[("Browser localStorage")]
    Savings --> Storage
    Settings --> Storage
    Storage <--> Backup["JSON backup"]
    UI --> Manifest["Web app manifest"]
```

| Path | Responsibility |
| --- | --- |
| `index.html` | Layout, navigation and dialogs |
| `assets/js/app.js` | Calendar, calculations, state and backups |
| `assets/js/savings.js` | Savings goals and transactions |
| `assets/js/preferences.js` | Default preferences and compatibility |
| `assets/js/settings.js` | Settings interface and translations |
| `assets/js/motion.js` | Animations and feedback |
| `assets/css/` | Base styles, responsive layout, themes and module styling |
| `assets/icons/` | Brand assets and icons |
| `manifest.webmanifest` | App installation metadata |
| `scripts/check.mjs` | Syntax and resource checks |
| `CHANGELOG.md` | Release history |

## Version history

| Version | Changes |
| --- | --- |
| **1.3.5** | Month balance by day type and schedule completion; compact next-shift card. |
| **1.3.4** | Stable, subtle card shadows and smooth button, calendar and menu feedback in both themes. |
| **1.3.3** | Soft shift colours and switches; calendar preferences moved to Appearance. |
| 1.3.2 | Improved contrast in both themes. |
| **1.3.1** | Anchored glass menus and shift editor in Planning. |
| **1.3.0** | Bulk shift management and schedule builder. |
| **1.2.3** | Simplified brand card and centered information tiles. |
| **1.2.2** | New About section: product cards, developer and other projects. |
| **1.2.1** | Fixed card background corners and dark-theme contrast; expanded the desktop workspace. |
| **1.2.0** | Godzivo Signature: new wordmark, fixed glass header and compact navigation on scroll. |
| **1.1.3** | Each shift rate can be edited manually. Changing the default rate allows recalculation for a selected period in one currency; bonuses are preserved. |
| 1.1.2 | Brand identity, icons and removal of duplicate settings elements |
| 1.1.1 | English, 13 currencies and simplified settings |
| 1.1.0 | Settings, shift templates, themes and personalization |
| 1.0.0 | Calendar, earnings, savings and backups |

[Full changelog (in Russian)](CHANGELOG.md)

---

<div align="center">

**Godzivo · v1.3.5**

Developer: **Raman Horki**

[Open Godzivo](https://horkiroman4408-cyber.github.io/Godzivo/)

[Русский](README.md) · [Polski](README.pl.md) · **English**

</div>
