# Propozycja projektu JS

## Pomysl: prosty tracker nawykow

Lekka aplikacja w JavaScript do zapisywania codziennych nawykow, oznaczania ich jako wykonane i podgladu aktualnej serii dni.

## Dlaczego to dobry start

- ma niewielki zakres i da sie ja rozwijac iteracyjnie;
- pokazuje praktyczne uzycie JavaScriptu: stan aplikacji, zdarzenia, walidacje i zapis danych;
- nie wymaga backendu na start, bo dane moga byc przechowywane w `localStorage`;
- latwo dodac testy jednostkowe dla logiki liczenia serii.

## MVP

1. Dodawanie, edycja i usuwanie nawykow.
2. Oznaczanie nawyku jako wykonanego dla dzisiejszego dnia.
3. Widok listy nawykow z informacja o aktualnej serii.
4. Zapis danych lokalnie w przegladarce.
5. Prosty, responsywny interfejs bez dodatkowych zaleznosci.

## Kolejne rozszerzenia

- historia wykonania w kalendarzu;
- filtrowanie aktywnych i zakonczonych nawykow;
- eksport oraz import danych jako JSON;
- przypomnienia w przegladarce;
- tryb ciemny.

## Proponowana struktura

```text
src/
  app.js
  habitStore.js
  streaks.js
  ui.js
tests/
  streaks.test.js
index.html
styles.css
```

Najpierw warto wydzielic czysta logike liczenia serii do `streaks.js`, a dopiero potem podlaczyc interfejs. Dzieki temu najwazniejsza czesc aplikacji bedzie prosta do testowania.
