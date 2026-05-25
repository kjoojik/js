export const PROPOSALS = [
  {
    id: "focus-sprint",
    category: "productivity",
    title: "Focus sprint timer",
    summary: "A minimal timer that suggests one concrete task and tracks short work sessions.",
    nextSteps: [
      "Define a session length and break length",
      "Store completed sessions in a local JSON file",
      "Show a weekly summary in the terminal"
    ],
    difficulty: "small"
  },
  {
    id: "recipe-remix",
    category: "lifestyle",
    title: "Recipe remix helper",
    summary: "A helper that turns available ingredients into simple meal ideas.",
    nextSteps: [
      "Model ingredients and pantry categories",
      "Match ingredients against a small recipe catalog",
      "Rank recipes by missing ingredients"
    ],
    difficulty: "medium"
  },
  {
    id: "readme-checkup",
    category: "developer-tools",
    title: "README checkup",
    summary: "A command that scans a README and suggests missing setup, test, and usage sections.",
    nextSteps: [
      "Parse Markdown headings",
      "Report missing sections with actionable messages",
      "Add an option to output a starter README template"
    ],
    difficulty: "small"
  },
  {
    id: "budget-nudge",
    category: "finance",
    title: "Budget nudge",
    summary: "A small CLI that groups expenses and highlights categories drifting above a target.",
    nextSteps: [
      "Accept a CSV export as input",
      "Group rows by merchant or category",
      "Compare totals with configurable monthly limits"
    ],
    difficulty: "medium"
  },
  {
    id: "learning-loop",
    category: "education",
    title: "Learning loop",
    summary: "A spaced repetition prompt that keeps a queue of concepts to review.",
    nextSteps: [
      "Create cards with question and answer fields",
      "Schedule reviews with a simple interval rule",
      "Persist the review queue locally"
    ],
    difficulty: "medium"
  }
];

export function listCategories(catalog = PROPOSALS) {
  return [...new Set(catalog.map((proposal) => proposal.category))].sort();
}

export function createSeededRandom(seed) {
  let state = normalizeSeed(seed);

  return function seededRandom() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 0x100000000;
  };
}

export function pickProposal(options = {}) {
  const {
    catalog = PROPOSALS,
    category,
    random = Math.random
  } = options;

  const matches = category
    ? catalog.filter((proposal) => proposal.category === category)
    : catalog;

  if (matches.length === 0) {
    const categories = listCategories(catalog).join(", ");
    throw new Error(`No proposals found for "${category}". Available categories: ${categories}`);
  }

  const index = Math.min(Math.floor(random() * matches.length), matches.length - 1);
  return matches[index];
}

function normalizeSeed(seed) {
  if (Number.isFinite(seed)) {
    return seed >>> 0;
  }

  const text = String(seed ?? "");
  let hash = 2166136261;

  for (const character of text) {
    hash ^= character.charCodeAt(0);
    hash = Math.imul(hash, 16777619);
  }

  return hash >>> 0;
}
