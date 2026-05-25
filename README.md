# Propozycja projektu JS

## Pomysl: Focus Board

Focus Board to prosta aplikacja webowa w JavaScripcie, ktora pomaga wybrac
jedno najwazniejsze zadanie na teraz, rozbic je na male kroki i sledzic postep
bez rozbudowanego systemu zarzadzania projektami.

## Dla kogo?

- dla osob, ktore maja wiele drobnych zadan i chca szybko ustalic priorytet,
- dla poczatkujacych programistow jako praktyczny projekt do nauki DOM,
- dla zespolow jako lekka tablica do codziennego skupienia.

## MVP

1. Dodawanie zadan z nazwa i opcjonalnym opisem.
2. Oznaczanie jednego zadania jako "teraz".
3. Rozbijanie aktywnego zadania na checkliste krokow.
4. Zapisywanie stanu w `localStorage`.
5. Prosty licznik postepu dla aktywnego zadania.

## Proponowany stos

- HTML, CSS i vanilla JavaScript na start.
- `localStorage` jako pierwsza warstwa zapisu danych.
- Brak zaleznosci w MVP, zeby projekt byl prosty do uruchomienia.

## Nastepne kroki

1. Przygotowac statyczny szkielet: `index.html`, `styles.css`, `app.js`.
2. Zaimplementowac model zadania i zapis w przegladarce.
3. Dodac podstawowe testy logiki dla operacji na zadaniach.
4. Dopiero potem rozwazyc framework, jesli aplikacja zacznie rosnac.
