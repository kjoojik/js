const FOCUS_AREAS = ["frontend", "learning", "productivity", "data", "cli"];
const EFFORT_LEVELS = ["tiny", "small", "medium"];

const PROPOSALS = [
  {
    title: "Dziennik mikro-nawykow",
    focus: ["productivity", "learning", "frontend"],
    effort: "small",
    pitch: "Pomaga zamienic ogolny cel w codzienne, mierzalne akcje.",
    mvp: [
      "Dodawanie nawyku z dzienna intencja.",
      "Oznaczanie wykonania dla dzisiejszej daty.",
      "Tygodniowe podsumowanie serii."
    ],
    firstStep: "Zacznij od modelu danych i funkcji liczacej serie.",
    upgrade: "Dodaj eksport JSON oraz wykres aktywnosci."
  },
  {
    title: "Kalkulator kosztow subskrypcji",
    focus: ["data", "productivity", "frontend"],
    effort: "tiny",
    pitch: "Szybko pokazuje, ile miesiecznie i rocznie kosztuja drobne uslugi.",
    mvp: [
      "Lista subskrypcji z cena i cyklem rozliczenia.",
      "Przeliczenie sumy miesiecznej oraz rocznej.",
      "Sortowanie od najdrozszych pozycji."
    ],
    firstStep: "Zaimplementuj normalizacje cyklu rozliczenia do kosztu miesiecznego.",
    upgrade: "Dodaj alerty dla subskrypcji bez uzycia od wielu dni."
  },
  {
    title: "Generator pytan retrospektywy",
    focus: ["cli", "productivity", "learning"],
    effort: "tiny",
    pitch: "Ulatwia szybkie podsumowanie sprintu, projektu albo tygodnia nauki.",
    mvp: [
      "Losowanie pytania z kilku kategorii.",
      "Opcjonalny seed dla powtarzalnego wyniku.",
      "Tryb JSON do integracji z innymi narzedziami."
    ],
    firstStep: "Przygotuj katalog pytan i deterministyczny wybor po seedzie.",
    upgrade: "Dodaj zapisywanie odpowiedzi do lokalnego pliku Markdown."
  },
  {
    title: "Mapa linkow do przeczytania",
    focus: ["frontend", "learning", "data"],
    effort: "medium",
    pitch: "Porzadkuje materialy do nauki wedlug tematu, priorytetu i statusu.",
    mvp: [
      "Dodawanie linku z tytulem, tagami i priorytetem.",
      "Filtrowanie po statusie: nowe, czytane, skonczone.",
      "Podsumowanie najczesciej wystepujacych tagow."
    ],
    firstStep: "Zaprojektuj strukture wpisu i funkcje filtrowania po tagach.",
    upgrade: "Dodaj import zakladek z pliku HTML."
  },
  {
    title: "Mini audyt tekstu README",
    focus: ["cli", "data", "learning"],
    effort: "small",
    pitch: "Pomaga szybko sprawdzic, czy opis projektu jest czytelny i kompletny.",
    mvp: [
      "Wczytanie pliku Markdown z argumentu CLI.",
      "Sprawdzenie obecnosci sekcji: instalacja, uruchomienie, testy.",
      "Raport z brakujacymi elementami i liczba slow."
    ],
    firstStep: "Napisz parser naglowkow Markdown i reguly wymaganych sekcji.",
    upgrade: "Dodaj sugestie poprawek dla zbyt dlugich akapitow."
  },
  {
    title: "Planer pierwszego kroku",
    focus: ["productivity", "cli"],
    effort: "tiny",
    pitch: "Zmniejsza tarcie startu przez zamiane celu na jeden konkretny ruch.",
    mvp: [
      "Przyjecie celu jako tekstu.",
      "Dopasowanie celu do kategorii: kod, nauka, porzadki, komunikacja.",
      "Zwrocenie pierwszego kroku i limitu czasu."
    ],
    firstStep: "Zdefiniuj reguly klasyfikacji celu po slowach kluczowych.",
    upgrade: "Dodaj historie wykonanych krokow i statystyki kategorii."
  }
];

export function listFilters() {
  return {
    focus: [...FOCUS_AREAS],
    effort: [...EFFORT_LEVELS]
  };
}

export function generateSuggestion(options = {}) {
  const normalized = normalizeOptions(options);
  const matches = PROPOSALS.filter((proposal) => {
    return proposal.focus.includes(normalized.focus) && proposal.effort === normalized.effort;
  });
  const pool = matches.length > 0
    ? matches
    : PROPOSALS.filter((proposal) => proposal.focus.includes(normalized.focus));

  if (pool.length === 0) {
    throw new Error(`No proposals available for focus "${normalized.focus}".`);
  }

  const index = hashString(`${normalized.seed}:${normalized.focus}:${normalized.effort}`) % pool.length;
  const selected = pool[index];

  return {
    title: selected.title,
    pitch: selected.pitch,
    focus: [...selected.focus],
    effort: selected.effort,
    requested: normalized,
    mvp: [...selected.mvp],
    firstStep: selected.firstStep,
    upgrade: selected.upgrade
  };
}

export function formatSuggestion(suggestion) {
  return [
    `Propozycja: ${suggestion.title}`,
    `Dlaczego teraz: ${suggestion.pitch}`,
    `Filtry: focus=${suggestion.requested.focus}, effort=${suggestion.requested.effort}, seed=${suggestion.requested.seed}`,
    "MVP:",
    ...suggestion.mvp.map((item, index) => `${index + 1}. ${item}`),
    `Pierwszy krok: ${suggestion.firstStep}`,
    `Rozszerzenie: ${suggestion.upgrade}`
  ].join("\n");
}

function normalizeOptions(options) {
  const focus = options.focus ?? "productivity";
  const effort = options.effort ?? "small";
  const seed = String(options.seed ?? "zaproponuj-cos");

  if (!FOCUS_AREAS.includes(focus)) {
    throw new Error(`Unsupported focus "${focus}". Use one of: ${FOCUS_AREAS.join(", ")}.`);
  }

  if (!EFFORT_LEVELS.includes(effort)) {
    throw new Error(`Unsupported effort "${effort}". Use one of: ${EFFORT_LEVELS.join(", ")}.`);
  }

  return { focus, effort, seed };
}

function hashString(value) {
  let hash = 2166136261;

  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }

  return hash >>> 0;
}
