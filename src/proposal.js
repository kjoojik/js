const IDEAS = [
  {
    title: "Panel nawykow do nauki JavaScript",
    problem: "Latwo stracic ciaglosc nauki, gdy postep nie jest widoczny.",
    features: [
      "codzienne odhaczanie nauki",
      "licznik serii i najdluzszej passy",
      "notatka z jednego odkrycia z danego dnia"
    ],
    firstStep: "Zacznij od tablicy obiektow w localStorage i widoku listy ostatnich 7 dni."
  },
  {
    title: "Generator planu dnia dla freelancera",
    problem: "Male zadania latwo mieszaja sie z priorytetami i zabieraja skupienie.",
    features: [
      "trzy priorytety dnia",
      "automatyczne bloki pracy i przerw",
      "podsumowanie niewykonanych zadan"
    ],
    firstStep: "Napisz funkcje, ktora zamienia liste zadan z czasem trwania na uporzadkowany harmonogram."
  },
  {
    title: "Mini CRM dla rozmow z klientami",
    problem: "Po kilku rozmowach trudno pamietac, kto czeka na odpowiedz i w jakim temacie.",
    features: [
      "karty kontaktow z ostatnim statusem",
      "przypomnienia follow-up",
      "filtrowanie po etapie rozmowy"
    ],
    firstStep: "Zamodeluj kontakt, status i termin nastepnego kroku, a potem dodaj filtrowanie po statusie."
  },
  {
    title: "Biblioteka gotowych odpowiedzi",
    problem: "Powtarzalne wiadomosci zabieraja czas i latwo tracic spojny ton.",
    features: [
      "tagowanie szablonow",
      "wyszukiwarka po problemie klienta",
      "zmienne typu imie, termin i cena"
    ],
    firstStep: "Zbuduj funkcje podstawiania zmiennych w szablonie, np. 'Czesc {{name}}'."
  },
  {
    title: "Tracker kosztow subskrypcji",
    problem: "Miesieczne oplaty sa male pojedynczo, ale szybko rosna w skali roku.",
    features: [
      "lista aktywnych subskrypcji",
      "koszt miesieczny i roczny",
      "oznaczanie uslug do anulowania"
    ],
    firstStep: "Dodaj kalkulator sumujacy koszt miesieczny i przeliczajacy go na koszt roczny."
  },
  {
    title: "Asystent retrospektywy projektu",
    problem: "Po zakonczonym zadaniu wnioski czesto zostaja w glowie zamiast trafic do procesu.",
    features: [
      "pytania: co poszlo dobrze, co bolalo, co zmienic",
      "ocena ryzyka powtorki problemu",
      "lista konkretnych usprawnien"
    ],
    firstStep: "Przygotuj formularz trzech pytan i funkcje tworzaca z odpowiedzi czytelne podsumowanie Markdown."
  }
];

const STRETCH_GOALS = [
  "Dodaj eksport do Markdown, zeby latwo wkleic wynik do issue lub README.",
  "Dopisz tryb offline-first z zapisem w localStorage lub pliku JSON.",
  "Przygotuj prosty dashboard pokazujacy najwazniejsza metryke projektu.",
  "Dodaj walidacje danych wejsciowych i czytelne komunikaty bledow.",
  "Zbuduj testy dla najwazniejszej logiki biznesowej przed interfejsem."
];

export function normalizeSeed(seed) {
  if (seed === undefined || seed === null || seed === "") {
    return new Date().toISOString().slice(0, 10);
  }

  const normalized = String(seed).trim();
  return normalized.length > 0 ? normalized : new Date().toISOString().slice(0, 10);
}

export function hashSeed(seed) {
  let hash = 2166136261;

  for (const character of seed) {
    hash ^= character.codePointAt(0);
    hash = Math.imul(hash, 16777619);
  }

  return hash >>> 0;
}

function pickBySeed(items, seed) {
  return items[hashSeed(seed) % items.length];
}

export function createProposal(seed) {
  const normalizedSeed = normalizeSeed(seed);
  const idea = pickBySeed(IDEAS, normalizedSeed);
  const stretchGoal = pickBySeed(STRETCH_GOALS, `${normalizedSeed}:${idea.title}`);

  return {
    seed: normalizedSeed,
    ...idea,
    stretchGoal
  };
}

export function formatProposal(proposal) {
  return [
    `Propozycja: ${proposal.title}`,
    "",
    `Problem: ${proposal.problem}`,
    "",
    "Zakres MVP:",
    ...proposal.features.map((feature) => `- ${feature}`),
    "",
    `Pierwszy krok: ${proposal.firstStep}`,
    `Rozszerzenie: ${proposal.stretchGoal}`,
    "",
    `Seed: ${proposal.seed}`
  ].join("\n");
}
