const proposals = [
  {
    title: "Dziennik mikro-nawykow",
    description:
      "Prosta aplikacja CLI do zapisywania codziennych mikro-nawykow i podsumowania serii.",
    why: "Ma maly zakres, daje praktyczny feedback i latwo rozbudowac ja o zapis do pliku."
  },
  {
    title: "Generator planu dnia",
    description:
      "Narzedzie, ktore uklada trzy najwazniejsze zadania dnia na podstawie krotkiej listy priorytetow.",
    why: "Pokazuje przetwarzanie danych wejsciowych, walidacje i czytelny wynik w terminalu."
  },
  {
    title: "Porzadkowanie zakladek",
    description:
      "Skrypt, ktory przyjmuje liste linkow i grupuje je wedlug domeny oraz tematu.",
    why: "Dobrze cwiczy prace z URL, strukturami danych i testowalna logika bez zaleznosci."
  },
  {
    title: "Kalkulator kosztu subskrypcji",
    description:
      "CLI sumujace miesieczne i roczne koszty subskrypcji z prostego pliku JSON.",
    why: "Jest uzyteczne od razu i naturalnie prowadzi do obslugi plikow oraz raportow."
  },
  {
    title: "Losowy prompt kreatywny",
    description:
      "Program generujacy krotkie prompty do pisania, nauki lub burzy mozgow.",
    why: "Pasuje do malego repozytorium JS i moze rosnac przez dodawanie kategorii."
  }
];

export function getProposals() {
  return [...proposals];
}

export function pickProposal(random = Math.random) {
  if (typeof random !== "function") {
    throw new TypeError("random must be a function");
  }

  const index = Math.floor(random() * proposals.length);
  return proposals[Math.min(index, proposals.length - 1)];
}

export function formatProposal(proposal) {
  return [
    `Propozycja: ${proposal.title}`,
    "",
    proposal.description,
    "",
    `Dlaczego warto: ${proposal.why}`
  ].join("\n");
}
