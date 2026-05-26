# zaproponuj-cos

Male narzedzie CLI w Node.js, ktore odpowiada na prosbe "zaproponuj cos"
konkretna propozycja mini-projektu JavaScript.

## Wymagania

- Node.js 20 lub nowszy

Projekt nie wymaga zewnetrznych zaleznosci.

## Uruchomienie

Losowa propozycja:

```bash
npm start
```

Powtarzalna propozycja dla podanego ziarna:

```bash
npm start -- --seed demo
```

Filtrowanie po kategorii:

```bash
npm start -- --category nauka
```

Lista kategorii:

```bash
npm start -- --list-categories
```

Wynik jako JSON:

```bash
npm start -- --seed demo --json
```

## Testy

```bash
npm test
```

## Struktura

```text
src/
  cli.js        # parsowanie argumentow i wyjscie terminalowe
  proposals.js  # katalog propozycji i logika wyboru
test/
  proposals.test.js
```
