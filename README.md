# JS Idea Compass

Male narzedzie CLI, ktore odpowiada na prosbe "zaproponuj cos" konkretna,
powtarzalna propozycja mini-projektu JavaScript. Wynik mozna zawezic przez
obszar zainteresowan, rozmiar zadania i seed, dzieki czemu nadaje sie do
automatycznych przebiegow oraz szybkich warsztatow.

## Uruchomienie

```bash
npm start
```

Zawezenie propozycji:

```bash
npm start -- --focus productivity --effort small --seed poranek
```

Wynik jako JSON:

```bash
npm start -- --json --focus learning
```

Pomoc CLI:

```bash
node src/cli.js --help
```

## Testy

```bash
npm test
```

## Dostepne filtry

- `--focus`: `frontend`, `learning`, `productivity`, `data`, `cli`
- `--effort`: `tiny`, `small`, `medium`

## Przykladowy wynik

```text
Propozycja: Dziennik mikro-nawykow
Dlaczego teraz: Pomaga zamienic ogolny cel w codzienne, mierzalne akcje.
MVP:
1. Dodawanie nawyku z dzienna intencja.
2. Oznaczanie wykonania dla dzisiejszej daty.
3. Tygodniowe podsumowanie serii.
Pierwszy krok: Zacznij od modelu danych i funkcji liczacej serie.
```
