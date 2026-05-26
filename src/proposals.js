const PROPOSALS = [
  {
    id: "focus-pulse",
    title: "Focus Pulse",
    category: "productivity",
    pitch:
      "Build a lightweight focus timer that suggests one small task, starts a short timer, and records a local session note.",
    why:
      "It is small enough for a first useful JavaScript app, but still touches state, time, persistence, and CLI or UI design.",
    mvp: [
      "Ask for one goal for the next session.",
      "Run a configurable countdown.",
      "Save finished sessions to a local JSON file.",
      "Print a short summary after each session."
    ],
    stretch: [
      "Add weekly stats.",
      "Suggest break lengths from session history.",
      "Export a Markdown activity report."
    ],
    tags: ["cli", "local-first", "productivity"]
  },
  {
    id: "snippet-shelf",
    title: "Snippet Shelf",
    category: "developer-tools",
    pitch:
      "Create a local snippet manager for saving reusable code fragments with tags, language names, and full-text search.",
    why:
      "It gives the project a practical developer audience while staying dependency-free for the first iteration.",
    mvp: [
      "Add snippets from stdin or a text prompt.",
      "List snippets by tag or language.",
      "Search snippets by title and content.",
      "Copy or print the selected snippet."
    ],
    stretch: [
      "Import snippets from a folder.",
      "Detect language from file extensions.",
      "Add fuzzy search."
    ],
    tags: ["cli", "search", "developer-tools"]
  },
  {
    id: "habit-ledger",
    title: "Habit Ledger",
    category: "personal-data",
    pitch:
      "Track tiny daily habits in a plain JSON ledger and generate streaks, gaps, and simple text charts.",
    why:
      "The app is useful without accounts or services, and it encourages careful data modeling in vanilla JavaScript.",
    mvp: [
      "Define a habit with a name and target cadence.",
      "Mark a habit complete for today or a custom date.",
      "Show current streak and longest streak.",
      "Print a compact weekly overview."
    ],
    stretch: [
      "Support notes per completion.",
      "Add CSV export.",
      "Warn about habits at risk of breaking."
    ],
    tags: ["cli", "json", "personal-data"]
  },
  {
    id: "meeting-brief",
    title: "Meeting Brief",
    category: "automation",
    pitch:
      "Turn a rough agenda into a clear meeting brief with goals, decisions to make, open questions, and follow-ups.",
    why:
      "It is a simple automation that can be built as a pure formatter before any AI integration is needed.",
    mvp: [
      "Read agenda bullets from a text file.",
      "Group bullets into goals, questions, decisions, and follow-ups.",
      "Render a Markdown brief.",
      "Validate that each section has at least one item."
    ],
    stretch: [
      "Add templates for standups and retros.",
      "Detect owners from @mentions.",
      "Generate action-item checklists."
    ],
    tags: ["automation", "markdown", "workflows"]
  }
];

export function listCategories() {
  return [...new Set(PROPOSALS.map((proposal) => proposal.category))].sort();
}

export function getProposal({ category, seed } = {}) {
  const normalizedCategory = normalizeCategory(category);
  const candidates = normalizedCategory
    ? PROPOSALS.filter((proposal) => proposal.category === normalizedCategory)
    : PROPOSALS;

  if (candidates.length === 0) {
    throw new RangeError(
      `Unknown category "${category}". Available categories: ${listCategories().join(", ")}.`
    );
  }

  const index = pickIndex(seed ?? new Date().toISOString().slice(0, 10), candidates.length);
  return candidates[index];
}

export function formatProposal(proposal) {
  return [
    `${proposal.title} (${proposal.category})`,
    "",
    proposal.pitch,
    "",
    `Why: ${proposal.why}`,
    "",
    "MVP:",
    ...proposal.mvp.map((item) => `- ${item}`),
    "",
    "Stretch ideas:",
    ...proposal.stretch.map((item) => `- ${item}`),
    "",
    `Tags: ${proposal.tags.join(", ")}`
  ].join("\n");
}

function normalizeCategory(category) {
  return category?.trim().toLowerCase();
}

function pickIndex(seed, length) {
  return hashSeed(seed) % length;
}

function hashSeed(seed) {
  return [...String(seed)].reduce((hash, character) => {
    return (hash * 31 + character.charCodeAt(0)) >>> 0;
  }, 0);
}
