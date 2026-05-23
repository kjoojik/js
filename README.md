# JavaScript w praktyce: API + UI + testy

Ten projekt uczy JavaScript na malym, praktycznym przykladzie: aplikacji
"Lista zadan". Zobaczysz tu:

- proste API HTTP w Node.js,
- UI w czystym JavaScript bez frameworka,
- testy API,
- testy UI z symulacja zachowania uzytkownika.

## Uruchomienie

```bash
npm install
npm test
npm start
```

Po `npm start` otworz w przegladarce:

```text
http://localhost:3000
```

## Struktura

```text
src/api/server.js   # backend: endpointy /api/tasks
src/ui/app.js       # frontend: DOM, fetch, formularz, checkboxy
public/index.html   # widok aplikacji
public/styles.css   # proste style
tests/api.test.js   # testy API
tests/ui.test.js    # testy UI
```

## Czego sie uczysz

### 1. API

Plik `src/api/server.js` tworzy serwer HTTP i trzy endpointy:

- `GET /api/tasks` - zwraca liste zadan,
- `POST /api/tasks` - dodaje zadanie,
- `PATCH /api/tasks/:id/toggle` - przelacza status zadania.

Najwazniejsze pojecia JavaScript:

- funkcje eksportowane przez `export`,
- obiekty i tablice,
- `async/await`,
- parsowanie JSON,
- statusy HTTP: `200`, `201`, `400`, `404`.

### 2. UI

Plik `src/ui/app.js` laczy HTML z API:

- znajduje elementy przez `querySelector`,
- obsluguje formularz przez `addEventListener("submit", ...)`,
- wysyla requesty przez `fetch`,
- tworzy elementy listy przez `document.createElement`,
- reaguje na klikniecie checkboxa.

### 3. Test API

`tests/api.test.js` uruchamia prawdziwy serwer na losowym porcie i sprawdza
odpowiedzi HTTP:

```bash
npm run test:api
```

Przyklad sprawdzanego scenariusza:

1. wyslij `POST /api/tasks`,
2. oczekuj statusu `201`,
3. sprawdz, czy API zwrocilo nowe zadanie.

### 4. Test UI

`tests/ui.test.js` uruchamia UI w sztucznym DOM-ie (`jsdom`) i podstawia
falszy `fetch`, dzieki czemu test nie potrzebuje prawdziwego serwera:

```bash
npm run test:ui
```

Przyklad sprawdzanego scenariusza:

1. wpisz tekst do inputa,
2. kliknij przycisk "Dodaj",
3. sprawdz, czy UI wyslalo `POST /api/tasks`,
4. sprawdz, czy nowe zadanie pojawilo sie na ekranie.

## Proponowana kolejnosc nauki

1. Uruchom `npm test` i zobacz zielone testy.
2. Otworz `tests/api.test.js` i przeczytaj nazwy testow.
3. Otworz `src/api/server.js` i znajdz kod, ktory spelnia te testy.
4. Otworz `tests/ui.test.js` i zobacz, jak test symuluje uzytkownika.
5. Otworz `src/ui/app.js` i znajdz `fetch`, `submit` oraz `change`.
6. Zmien komunikat statusu w UI, uruchom testy i zobacz, co sie stanie.

## Zadania do samodzielnego treningu

- Dodaj endpoint `DELETE /api/tasks/:id`.
- Dodaj przycisk "Usun" w UI.
- Napisz test API dla usuwania.
- Napisz test UI, ktory klika "Usun" i sprawdza, czy zadanie znika.
