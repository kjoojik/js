export const categories = Object.freeze({
  kreatywnie: [
    "Napisz krotki szkic historii zaczynajacy sie od zdania: 'Dzisiaj wszystko bylo odrobine inne.'",
    "Zrob trzy zdjecia jednego przedmiotu z roznych perspektyw i wybierz najciekawsze.",
    "Wymysl nazwe, slogan i jedna funkcje dla fikcyjnej aplikacji, ktora chcialbys zobaczyc."
  ],
  nauka: [
    "Wybierz temat, ktory od dawna odkladasz, i zrob 20-minutowa notatke z trzema pytaniami.",
    "Przeczytaj dokumentacje jednego narzedzia, ktorego uzywasz, i zapisz jedna mniej znana opcje.",
    "Wyjasnij na glos trudne pojecie tak, jakbys tlumaczyl je osobie poczatkujacej."
  ],
  praktycznie: [
    "Uporzadkuj jeden maly folder albo liste zadan, ale zakoncz po 15 minutach.",
    "Zautomatyzuj powtarzalna czynnosc, ktora zajmuje ci kilka minut w tygodniu.",
    "Spisz jedna decyzje, ktora odkladasz, oraz najprostszy nastepny krok."
  ],
  relaks: [
    "Wyjdz na 10-minutowy spacer bez sluchawek i zwroc uwage na trzy szczegoly otoczenia.",
    "Zrob herbate lub kawe i przez piec minut nie otwieraj zadnej aplikacji.",
    "Wybierz jedna piosenke, ktorej dawno nie sluchales, i posluchaj jej bez robienia niczego innego."
  ],
  technologia: [
    "Napisz maly skrypt CLI, ktory rozwiazuje jeden realny drobiazg z twojego dnia.",
    "Sprawdz README projektu, ktorego uzywasz, i znajdz jedna rzecz do poprawienia albo doprecyzowania.",
    "Uruchom testy w jednym repozytorium i zapisz, co mozna przyspieszyc lub uproscic."
  ]
});

const DEFAULT_CATEGORY = "praktycznie";

export function listCategories() {
  return Object.keys(categories);
}

export function normalizeCategory(category) {
  if (category === undefined || category === null || category === "") {
    return DEFAULT_CATEGORY;
  }

  return String(category).trim().toLowerCase();
}

export function hashSeed(seed) {
  const text = String(seed ?? "");
  let hash = 0;

  for (const character of text) {
    hash = (hash * 31 + character.codePointAt(0)) >>> 0;
  }

  return hash;
}

export function getProposal({ category, seed } = {}) {
  const normalizedCategory = normalizeCategory(category);
  const proposals = categories[normalizedCategory];

  if (!proposals) {
    throw new RangeError(
      `Nieznana kategoria "${normalizedCategory}". Dostepne: ${listCategories().join(", ")}.`
    );
  }

  const index =
    seed === undefined
      ? Math.floor(Math.random() * proposals.length)
      : hashSeed(seed) % proposals.length;

  return {
    category: normalizedCategory,
    text: proposals[index]
  };
}
