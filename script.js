const ideas = [
  {
    title: "Lista drobnych usprawnien",
    description:
      "Zbuduj prosta liste, w ktorej mozna zapisac male pomysly, oznaczyc je jako zrobione i filtrowac po statusie.",
  },
  {
    title: "Licznik skupienia",
    description:
      "Dodaj timer pracy i przerwy z zapisem ostatniej sesji w localStorage, aby cwiczyc stan aplikacji bez frameworka.",
  },
  {
    title: "Generator codziennych wyzwan",
    description:
      "Przygotuj zestaw krotkich zadan programistycznych i losuj jedno na dzien wraz z przyciskiem kopiowania tresci.",
  },
  {
    title: "Mini katalog linkow",
    description:
      "Stworz katalog przydatnych stron z tagami, wyszukiwarka i mozliwoscia szybkiego dodania nowej pozycji.",
  },
  {
    title: "Tablica decyzji",
    description:
      "Pozwol uzytkownikowi wpisac opcje, nadac im wagi i wylosowac rekomendacje z krotkim uzasadnieniem.",
  },
];

const titleElement = document.querySelector("#idea-title");
const descriptionElement = document.querySelector("#idea-description");
const drawButton = document.querySelector("#draw-idea");

let previousIdeaIndex = -1;

function getRandomIdeaIndex() {
  if (ideas.length === 1) {
    return 0;
  }

  let nextIdeaIndex = previousIdeaIndex;

  while (nextIdeaIndex === previousIdeaIndex) {
    nextIdeaIndex = Math.floor(Math.random() * ideas.length);
  }

  return nextIdeaIndex;
}

function drawIdea() {
  const ideaIndex = getRandomIdeaIndex();
  const idea = ideas[ideaIndex];

  titleElement.textContent = idea.title;
  descriptionElement.textContent = idea.description;
  previousIdeaIndex = ideaIndex;
}

drawButton.addEventListener("click", drawIdea);
