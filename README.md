# js

Maly generator propozycji po polsku. Dziala bez zaleznosci zewnetrznych i moze
byc uruchamiany jako biblioteka albo proste CLI.

## Uzycie

Losowa propozycja:

```bash
npm start
```

Powtarzalny wynik dla tego samego ziarna:

```bash
npm start -- --seed cursor
```

Propozycja z konkretnej kategorii:

```bash
npm start -- --category technologia
```

Lista kategorii:

```bash
npm start -- --list-categories
```

## Testy

```bash
npm test
```
