const proposals = [
  {
    title: "Kwadrans porzadkow",
    category: "produktywnosc",
    description:
      "Wybierz jedna mala rzecz, ktora zalega od dawna, i poswiec jej dokladnie 15 minut.",
  },
  {
    title: "Spacer bez telefonu",
    category: "odpoczynek",
    description:
      "Wyjdz na krotki spacer bez sluchawek i powiadomien, zeby przewietrzyc glowe.",
  },
  {
    title: "Mini prototyp",
    category: "technologia",
    description:
      "Zbuduj najprostsza wersje pomyslu, ktora da sie pokazac w terminalu albo przegladarce.",
  },
  {
    title: "Jedno pytanie",
    category: "relacje",
    description:
      "Napisz do kogos jedno konkretne pytanie, ktore moze zaczac dobra rozmowe.",
  },
  {
    title: "Notatka przyszlosci",
    category: "refleksja",
    description:
      "Zapisz trzy zdania: co dziala, co przeszkadza i jaki bedzie kolejny maly krok.",
  },
  {
    title: "Kolacja z ograniczeniem",
    category: "kreatywnosc",
    description:
      "Przygotuj cos z maksymalnie pieciu skladnikow, ktore juz masz pod reka.",
  },
];

function hashSeed(seed) {
  return [...String(seed)].reduce(
    (hash, character) => (hash * 31 + character.charCodeAt(0)) >>> 0,
    0,
  );
}

function pickIndex(length, seed = Date.now()) {
  if (!Number.isInteger(length) || length <= 0) {
    throw new RangeError("length must be a positive integer");
  }

  return hashSeed(seed) % length;
}

export function listCategories() {
  return [...new Set(proposals.map((proposal) => proposal.category))].sort();
}

export function getProposals() {
  return proposals.map((proposal) => ({ ...proposal }));
}

export function generateProposal(options = {}) {
  const category = options.category?.trim().toLowerCase();
  const matchingProposals = category
    ? proposals.filter((proposal) => proposal.category === category)
    : proposals;

  if (matchingProposals.length === 0) {
    const availableCategories = listCategories().join(", ");
    throw new Error(
      `Unknown category "${options.category}". Available categories: ${availableCategories}.`,
    );
  }

  return { ...matchingProposals[pickIndex(matchingProposals.length, options.seed)] };
}

export function formatProposal(proposal) {
  return [
    `Propozycja: ${proposal.title}`,
    `Kategoria: ${proposal.category}`,
    proposal.description,
  ].join("\n");
}
