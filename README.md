# js

## Propozycja projektu: Fokus Timer

Zbudujmy prostą aplikację w JavaScripcie do pracy w blokach skupienia. Projekt jest mały
na start, ale daje miejsce na ćwiczenie logiki czasu, stanu aplikacji, pracy z DOM-em i
zapisywania danych w przeglądarce.

### MVP

- Timer z trybami: fokus, krótka przerwa i długa przerwa.
- Przyciski start, pauza i reset.
- Licznik ukończonych sesji.
- Prosta lista zadań na bieżącą sesję.
- Zapamiętywanie ustawień w `localStorage`.

### Dlaczego to dobry pomysł

- Da się go zacząć bez frameworka, używając tylko HTML, CSS i JavaScript.
- Łatwo testować małe funkcje, np. formatowanie czasu lub przełączanie trybów.
- Można go później rozwinąć o statystyki, powiadomienia, motywy kolorystyczne albo PWA.

### Sugerowany pierwszy krok

Utworzyć strukturę:

```text
index.html
src/
  app.js
  timer.js
styles/
  main.css
```

Następnie zaimplementować moduł `timer.js`, który będzie odpowiadał za odmierzanie czasu
i zmianę trybów bez bezpośredniej zależności od widoku.
