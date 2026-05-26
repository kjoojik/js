export const PROPOSALS = [
  {
    category: "nauka",
    title: "Dziennik nauki JavaScript",
    problem:
      "Latwo zgubic kontekst tego, czego ostatnio sie uczylismy i co warto powtorzyc.",
    mvp: [
      "dodawanie krotkich wpisow z tematem i data",
      "oznaczanie wpisu jako do powtorki",
      "lista trzech najstarszych tematow do odswiezenia",
    ],
    firstStep:
      "Zacznij od modulu, ktory zapisuje wpisy w tablicy i sortuje je po dacie.",
    extension:
      "Dodaj zapis do pliku JSON albo localStorage, zaleznie od tego czy wybierzesz CLI czy przegladarke.",
  },
  {
    category: "produktywnosc",
    title: "Focus Board",
    problem:
      "Przy wielu drobnych zadaniach trudno wybrac jedno najwazniejsze na teraz.",
    mvp: [
      "dodawanie zadan z krotkim opisem",
      "wybor jednego aktywnego zadania",
      "checklista krokow dla aktywnego zadania",
    ],
    firstStep:
      "Zaprojektuj model zadania i funkcje wybierajaca dokladnie jedno zadanie aktywne.",
    extension:
      "Dodaj licznik postepu oraz zapis stanu w localStorage.",
  },
  {
    category: "narzedzia",
    title: "Generator opisow commitow",
    problem:
      "Po serii malych zmian opis commita bywa zbyt ogolny albo niespojny.",
    mvp: [
      "formularz lub CLI przyjmujace typ zmiany",
      "krotki opis obszaru kodu",
      "generowanie komunikatu w ustalonym formacie",
    ],
    firstStep:
      "Zaimplementuj funkcje skladajaca komunikat z typu, zakresu i opisu.",
    extension:
      "Dodaj tryb podpowiadania typu zmiany na podstawie listy zmienionych plikow.",
  },
  {
    category: "frontend",
    title: "Karta podgladu linku",
    problem:
      "Udostepniane linki sa czytelniejsze, gdy maja tytul, opis i stan bledu.",
    mvp: [
      "komponent renderujacy tytul, opis i adres URL",
      "stan ladowania, pusty i bledny",
      "walidacja minimalnych danych wejsciowych",
    ],
    firstStep:
      "Napisz funkcje normalizujaca dane karty przed przekazaniem ich do widoku.",
    extension:
      "Dodaj demo w przegladarce z kilkoma przykladowymi fixture'ami.",
  },
  {
    category: "automatyzacja",
    title: "Checklist runner",
    problem:
      "Powtarzalne checklisty wdrozen lub review latwo wykonac niekompletnie.",
    mvp: [
      "definicja checklisty w JSON",
      "interaktywny wybor wykonanych punktow",
      "podsumowanie brakujacych krokow",
    ],
    firstStep:
      "Zacznij od parsera checklisty i funkcji liczacej status wykonania.",
    extension:
      "Dodaj eksport raportu do Markdown.",
  },
];

export function listCategories(proposals = PROPOSALS) {
  return [...new Set(proposals.map((proposal) => proposal.category))].sort();
}

export function pickProposal({ category, seed, random = Math.random } = {}) {
  const pool = filterByCategory(category);

  if (pool.length === 0) {
    throw new Error(`Brak propozycji dla kategorii: ${category}`);
  }

  const index =
    typeof seed === "string" && seed.length > 0
      ? hashSeed(`${category ?? "all"}:${seed}`) % pool.length
      : Math.floor(random() * pool.length);

  return pool[index];
}

export function formatProposal(proposal) {
  return [
    `Propozycja: ${proposal.title}`,
    "",
    `Kategoria: ${proposal.category}`,
    "",
    proposal.problem,
    "",
    "MVP:",
    ...proposal.mvp.map((item) => `- ${item}`),
    "",
    `Pierwszy krok: ${proposal.firstStep}`,
    "",
    `Rozszerzenie: ${proposal.extension}`,
  ].join("\n");
}

function filterByCategory(category) {
  if (!category) {
    return PROPOSALS;
  }

  return PROPOSALS.filter((proposal) => proposal.category === category);
}

function hashSeed(seed) {
  let hash = 2166136261;

  for (const character of seed) {
    hash ^= character.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }

  return hash >>> 0;
}
