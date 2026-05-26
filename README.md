# JS Proposal Generator

Male narzedzie CLI, ktore odpowiada na prosbe "zaproponuj cos" konkretna propozycja mini-projektu JavaScript. Wynik jest deterministyczny dla podanego ziarna, wiec mozna go latwo odtworzyc w testach albo w rozmowie z zespolem.

## Uruchomienie

```bash
npm start
```

Powtarzalny wynik:

```bash
npm start -- --seed klient-demo
```

Pomoc CLI:

```bash
node src/cli.js --help
```

## Testy

```bash
npm test
```

## Co generuje?

Kazda propozycja zawiera:

- problem do rozwiazania,
- zakres MVP,
- pierwszy krok implementacyjny,
- pomysl na rozszerzenie,
- seed uzyty do wygenerowania wyniku.
