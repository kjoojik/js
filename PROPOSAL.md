# Propozycja: lokalny dziennik nauki JavaScript

## Cel

Zbudowac mala aplikacje w JavaScripcie, ktora pomaga planowac i sledzic
codzienna nauke bez konta, backendu ani zewnetrznych uslug. Dane moga byc
przechowywane lokalnie w przegladarce.

## Dlaczego warto

- Pasuje do pustego repozytorium jako pierwszy praktyczny projekt.
- Cwiczy najwazniejsze elementy frontendu: formularze, walidacje, stan,
  filtrowanie, `localStorage` i renderowanie list.
- Ma jasne MVP, ale mozna go latwo rozbudowac o statystyki, eksport danych
  lub tryb PWA.

## MVP

1. Dodawanie wpisow nauki z data, tematem, czasem i krotka notatka.
2. Filtrowanie wpisow po temacie oraz zakresie dat.
3. Podsumowanie tygodnia: laczny czas nauki i liczba dni z aktywnoscia.
4. Zapisywanie i odczytywanie danych z `localStorage`.
5. Prosty eksport wpisow do pliku JSON.

## Proponowana struktura

```text
src/
  app.js
  entries.js
  storage.js
  summary.js
  export.js
test/
  entries.test.js
  summary.test.js
```

## Nastepne kroki

1. Utworzyc minimalny projekt Node/Vite z test runnerem.
2. Zaimplementowac model wpisu i walidacje danych.
3. Dodac warstwe zapisu do `localStorage`.
4. Zbudowac prosty interfejs formularza, listy i podsumowania.
5. Pokryc testami logike filtrowania oraz liczenia tygodniowego podsumowania.
