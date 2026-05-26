# Propozycja: mini tracker nawykow

## Cel

Zbudowac mala aplikacje w JavaScripcie, ktora pomaga sledzic codzienne nawyki bez koniecznosci zakladania konta lub uzywania backendu.

## Dlaczego to dobry start

- Jest wystarczajaco prosta, aby szybko dojsc do dzialajacego MVP.
- Pozwala przejsc przez realne elementy aplikacji: stan, formularze, walidacje, zapis danych i podstawowe testy.
- Daje miejsce na dalszy rozwoj, np. statystyki, eksport danych albo synchronizacje.

## MVP

1. Dodawanie, edycja i usuwanie nawykow.
2. Oznaczanie wykonania nawyku dla dzisiejszego dnia.
3. Zapisywanie danych lokalnie w `localStorage`.
4. Widok prostych statystyk: aktualna seria i liczba wykonan w tygodniu.

## Proponowana struktura

```text
src/
  app.js
  habits.js
  storage.js
  stats.js
test/
  habits.test.js
  stats.test.js
```

## Nastepne kroki

1. Utworzyc minimalny projekt Node/Vite.
2. Dodac model danych dla nawyku i warstwe zapisu.
3. Zaimplementowac podstawowy interfejs.
4. Dodac testy dla logiki statystyk i operacji na nawykach.
