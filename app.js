const agents = [
  {
    name: "Research Agent",
    description: "Zbiera kontekst i przygotowuje informacje do dalszej pracy.",
  },
  {
    name: "Build Agent",
    description: "Pomaga zamieniac ustalenia w gotowe zmiany w projekcie.",
  },
  {
    name: "Review Agent",
    description: "Sprawdza ryzyka, regresje oraz brakujace przypadki testowe.",
  },
  {
    name: "Test Agent",
    description: "Dodatkowy agent do uruchamiania i analizowania testow.",
    isNew: true,
  },
  {
    name: "Security Agent",
    description: "Dodatkowy agent do wykrywania problemow bezpieczenstwa.",
    isNew: true,
  },
  {
    name: "Docs Agent",
    description: "Dodatkowy agent do aktualizacji dokumentacji i opisow.",
    isNew: true,
  },
];

const agentList = document.querySelector("#agent-list");

agentList.innerHTML = agents
  .map(
    (agent) => `
      <li class="agent-card${agent.isNew ? " agent-card--new" : ""}">
        <div class="agent-card__top">
          <p class="agent-card__name">${agent.name}</p>
          ${agent.isNew ? '<span class="agent-badge">Nowy</span>' : ""}
        </div>
        <p class="agent-card__description">${agent.description}</p>
      </li>
    `,
  )
  .join("");
