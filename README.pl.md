<div align="center">

<img src="assets/icons/icon-v112.png" width="112" alt="Godzivo" />

# Godzivo

**Czas pracy, zarobki i cele finansowe w jednym miejscu.**

[![Uruchom Godzivo](https://img.shields.io/badge/Uruchom%20Godzivo-5976C9?style=for-the-badge&logo=googlechrome&logoColor=white)](https://horkiroman4408-cyber.github.io/Godzivo/)

![Wersja](https://img.shields.io/badge/Wersja-1.3.5-5976C9?style=flat-square) ![Platforma](https://img.shields.io/badge/Platforma-Web%20/%20PWA-8195BB?style=flat-square) ![Języki](https://img.shields.io/badge/J%C4%99zyki-RU%20/%20PL%20/%20EN-8195BB?style=flat-square) ![Waluty](https://img.shields.io/badge/Waluty-13-8195BB?style=flat-square)

[Русский](README.md) · **Polski** · [English](README.en.md)

</div>

## O aplikacji

Godzivo to osobista aplikacja webowa do ewidencji zmian, planowania grafiku, obliczania zarobków i zarządzania oszczędnościami. Działa na komputerze i telefonie bez rejestracji i serwerowej bazy danych.

## Funkcje

| Moduł | Funkcje |
| --- | --- |
| Kalendarz | Zmiany dzienne i nocne, dni wolne, urlop, zwolnienie chorobowe, zmiany przez północ i grafik cykliczny. Wybór wielu dat, szybkie menu, dodawanie, edycja i usuwanie zmian z możliwością cofnięcia. Bilans dni i realizacja grafiku uwzględniają wszystkie zmiany wybranego miesiąca niezależnie od waluty. |
| Wszystkie zmiany | Historia wpisów, czas pracy, status, zarobki i edycja. |
| Zarobki | Stawka godzinowa, dodatek za dzień, zarobiona kwota, prognoza miesięczna i godziny pracy. |
| Skarbonka | Wiele niezależnych celów, kwota początkowa, wpłaty, wypłaty, notatki i pasek postępu. |
| Planowanie | Konstruktor grafików cyklicznych z podglądem i zapisem; edytor szablonów zmian i statusu. |
| Ustawienia | Motywy, animacje, ekran startowy, początek tygodnia, język i kopie zapasowe. Początek tygodnia i zapamiętywanie miesiąca są w sekcji Wygląd. |
| Informacje | Historia wersji, informacje o aplikacji i twórcy. |

## Pierwsze kroki

1. Otwórz aplikację za pomocą powyższego odnośnika.
2. W ustawieniach wynagrodzenia wybierz walutę i stawkę godzinową.
3. Wybierz datę, dodaj zmianę oraz ewentualny dodatek.
4. Korzystaj z szablonów i grafiku cyklicznego podczas planowania.
5. Utwórz cel w skarbonce i ręcznie dodawaj oszczędności.

## Obliczanie zarobków i oszczędności

`Zarobki za dzień = czas zmiany × zapisana stawka + dodatek za dzień`

Zarobiona kwota obejmuje wpisy ze statusem „Przepracowano”, a prognoza wszystkie wpisy miesiąca w wybranej walucie. Stawka i waluta są zapisywane w każdej zmianie. Przy zmianie stawki można wybrać okres przeliczenia. Zmiana nocna jest przypisana do daty rozpoczęcia. Automatyczny status jest ustalany na podstawie czasu zakończenia podczas tworzenia wpisu, jeśli wybrano ten tryb.

Skarbonka działa niezależnie od wynagrodzenia: `Saldo = kwota początkowa + wpłaty − wypłaty`.

## Personalizacja

Motyw jasny, ciemny lub systemowy; sterowanie animacjami; zapamiętywanie karty, miesiąca, zmian i parametrów grafiku. Interfejs jest dostępny po rosyjsku, polsku i angielsku.

Jasny i ciemny motyw z czytelnymi stanami przycisków, kalendarza i zaznaczenia.

**Waluty:** PLN · BYN · EUR · USD · GBP · CHF · CZK · SEK · NOK · DKK · HUF · RON · UAH.

## Instalacja i przechowywanie danych

Na iPhonie: Safari → Udostępnij → Do ekranu początkowego. Na komputerze użyj opcji instalacji w Edge lub Chrome, jeśli jest dostępna. Możesz też korzystać z aplikacji bezpośrednio w przeglądarce. Pełny tryb offline nie jest jeszcze dostępny.

Dane są przechowywane lokalnie w `localStorage` przeglądarki. Nie ma kont ani automatycznej synchronizacji. Eksport i import JSON w ustawieniach umożliwiają przenoszenie i przywracanie danych. Wyczyszczenie danych witryny może usunąć wpisy.

## Ograniczenia

Jeden wpis na datę. Podatki, wynagrodzenie urlopowe, chorobowe, dodatki nocne i odliczenia za przerwy nie są obliczane automatycznie. Ręczne dodatki są uwzględniane. Waluty nie są przeliczane ani sumowane do wspólnej kwoty. Zmiana czasu letniego i zimowego nie jest uwzględniana osobno.

## Architektura

Statyczna aplikacja w HTML, CSS i JavaScript, bez części serwerowej i obowiązkowego procesu budowania.

```mermaid
flowchart TD
    UI["Interfejs HTML / CSS"] --> App["Kalendarz i zarobki"]
    UI --> Savings["Skarbonka"]
    UI --> Settings["Ustawienia"]
    App --> Storage[("Pamięć przeglądarki localStorage")]
    Savings --> Storage
    Settings --> Storage
    Storage <--> Backup["Kopia zapasowa JSON"]
    UI --> Manifest["Manifest aplikacji"]
```

| Ścieżka | Przeznaczenie |
| --- | --- |
| `index.html` | Układ, nawigacja i okna dialogowe |
| `assets/js/app.js` | Kalendarz, obliczenia, stan i kopie zapasowe |
| `assets/js/savings.js` | Cele oszczędnościowe i operacje |
| `assets/js/preferences.js` | Ustawienia domyślne i zgodność |
| `assets/js/settings.js` | Interfejs ustawień i tłumaczenia |
| `assets/js/motion.js` | Animacje i komunikaty |
| `assets/css/` | Style podstawowe, adaptacja, motywy i wygląd modułów |
| `assets/icons/` | Identyfikacja wizualna i ikony |
| `manifest.webmanifest` | Metadane instalacji aplikacji |
| `scripts/check.mjs` | Sprawdzanie składni i zasobów |
| `CHANGELOG.md` | Historia wersji |

## Historia wersji

| Wersja | Zmiany |
| --- | --- |
| **1.3.5** | Bilans miesiąca według rodzaju dni i realizacja grafiku; kompaktowa karta następnej zmiany. |
| **1.3.4** | Stałe, delikatne cienie kart i płynne reakcje przycisków, kalendarza oraz menu w obu motywach. |
| **1.3.3** | Subtelne kolory zmian i przełączniki; ustawienia kalendarza w sekcji Wygląd. |
| 1.3.2 | Poprawiono kontrast obu motywów. |
| **1.3.1** | Szklane menu kontekstowe i edytor zmian w planowaniu. |
| **1.3.0** | Zbiorcza edycja zmian i kreator grafików. |
| **1.2.3** | Uproszczenie karty marki i wyśrodkowanie bloków informacyjnych. |
| **1.2.2** | Nowa sekcja „O aplikacji”: karty produktu, autor i inne projekty. |
| **1.2.1** | Poprawiono narożniki kart i kontrast ciemnego motywu oraz poszerzono obszar roboczy na komputerze. |
| **1.2.0** | Godzivo Signature: nowy logotyp, przypięty szklany nagłówek i kompaktowa nawigacja podczas przewijania. |
| **1.1.3** | Stawkę każdej zmiany można zmienić ręcznie. Zmiana stawki ogólnej umożliwia przeliczenie wybranego okresu w jednej walucie; dodatki pozostają bez zmian. |
| 1.1.2 | Identyfikacja wizualna, ikony i usunięcie powtórzeń w ustawieniach |
| 1.1.1 | Język angielski, 13 walut i uproszczone ustawienia |
| 1.1.0 | Ustawienia, szablony zmian, motywy i personalizacja |
| 1.0.0 | Kalendarz, zarobki, skarbonka i kopie zapasowe |

[Pełna historia wersji (po rosyjsku)](CHANGELOG.md)

---

<div align="center">

**Godzivo · v1.3.5**

Twórca: **Raman Horki**

[Uruchom Godzivo](https://horkiroman4408-cyber.github.io/Godzivo/)

[Русский](README.md) · **Polski** · [English](README.en.md)

</div>
