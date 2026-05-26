#!/usr/bin/env node

const proposals = [
  {
    keywords: ["test", "testing", "quality", "qa"],
    title: "Add a focused regression test suite",
    reason: "It gives future changes a quick safety net around the most important behavior.",
    firstStep: "Pick one high-value workflow and cover its happy path plus one edge case.",
    metric: "The workflow can be verified with one repeatable command."
  },
  {
    keywords: ["docs", "documentation", "readme", "onboarding"],
    title: "Improve the project onboarding guide",
    reason: "A clear first-run path reduces setup friction and makes the project easier to maintain.",
    firstStep: "Document the install, run, test, and troubleshooting commands in the README.",
    metric: "A new contributor can run the project without asking for missing steps."
  },
  {
    keywords: ["cli", "tool", "automation", "developer"],
    title: "Create a small developer automation command",
    reason: "Automating a repeated task saves time while keeping the change easy to review.",
    firstStep: "Wrap the most common manual command sequence in a script with clear output.",
    metric: "The task takes one command and produces the same result every time."
  },
  {
    keywords: ["performance", "speed", "fast", "optimize"],
    title: "Measure and remove one performance bottleneck",
    reason: "A measurement-first improvement avoids speculative optimization.",
    firstStep: "Add a baseline measurement, then optimize the slowest confirmed step.",
    metric: "The measured path improves while preserving existing behavior."
  },
  {
    keywords: ["idea", "proposal", "project", "feature"],
    title: "Ship a narrow, useful first feature",
    reason: "A small complete feature is easier to validate than a broad unfinished concept.",
    firstStep: "Define one user, one problem, and one command or screen that solves it.",
    metric: "The feature can be demonstrated end-to-end in under a minute."
  }
];

const fallbackProposal = {
  title: "Build a tiny proposal generator",
  reason: "It turns an open-ended prompt into a concrete next step without adding dependencies.",
  firstStep: "Return one structured suggestion with a reason, first step, and success metric.",
  metric: "Running the tool produces a clear proposal for any short prompt."
};

export function normalizeTopic(topic) {
  return String(topic ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

export function selectProposal(topic = "") {
  const normalizedTopic = normalizeTopic(topic);

  if (!normalizedTopic) {
    return fallbackProposal;
  }

  const words = new Set(normalizedTopic.split(/[^a-z0-9]+/).filter(Boolean));
  return (
    proposals.find((proposal) =>
      proposal.keywords.some((keyword) => words.has(keyword))
    ) ?? fallbackProposal
  );
}

export function formatProposal(proposal, topic = "") {
  const normalizedTopic = normalizeTopic(topic);
  const heading = normalizedTopic ? `Proposal for "${normalizedTopic}"` : "Proposal";

  return [
    heading,
    `Title: ${proposal.title}`,
    `Why: ${proposal.reason}`,
    `First step: ${proposal.firstStep}`,
    `Success metric: ${proposal.metric}`
  ].join("\n");
}

export function buildProposal(topic = "") {
  return formatProposal(selectProposal(topic), topic);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const topic = process.argv.slice(2).join(" ");
  console.log(buildProposal(topic));
}
