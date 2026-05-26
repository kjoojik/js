# Propozycja

Male narzedzie CLI, ktore odpowiada na otwarte "zaproponuj cos" i podsuwa
praktyczna aktywnosc z wybranej kategorii.

## Wymagania

- Node.js 20 lub nowszy

## Uzycie

```bash
npm start
```

Przyklady:

```bash
npm start -- --category technologia
npm start -- --seed cursor
npm start -- --list-categories
```

Opcje:

- `--category <nazwa>` - wybiera kategorie propozycji.
- `--seed <tekst>` - zwraca deterministyczna propozycje dla podanego tekstu.
- `--list-categories` - wypisuje dostepne kategorie.
- `--help` - pokazuje pomoc.

## Kategorie

- `kreatywnie`
- `nauka`
- `praktycznie`
- `relaks`
- `technologia`

## Testy

```bash
npm test
```
