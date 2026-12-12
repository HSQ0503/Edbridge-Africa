export type SearchGroup =
  | "About us"
  | "Programs"
  | "Disability inclusion"
  | "Campaigns & initiatives"
  | "Projects & impact"
  | "Get involved"
  | "Donations & sponsorship"
  | "Partnerships & grants"
  | "News & events"
  | "Publications"
  | "Frequently asked questions"
  | "Help & policies";

export type SearchEntry = {
  href: string;
  title: string;
  summary: string;
  group: SearchGroup;
  keywords?: string;
  // The page's paragraphs and list items, one string each.
  body?: string[];
};

export type SearchResult = SearchEntry & { excerpt: string | null };
export type SearchResults = { groups: { name: SearchGroup; results: SearchResult[] }[]; total: number; partial: boolean };

const maxQueryLength = 100;

const stopWords = new Set(
  "a an and are at by can do does for from how i in is it me my of on or our the to us we what when where who with you your".split(" "),
);

// EdBridge's own documents mix British and American spellings, and so will visitors.
const spellings: [RegExp, string][] = [
  [/ies\b/g, "y"],
  [/programme/g, "program"],
  [/organis/g, "organiz"],
  [/enroll/g, "enrol"],
  [/centre/g, "center"],
];

function normalize(text: string) {
  const plain = text
    .normalize("NFD")
    .replace(/[̀-ͯ'’]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
  return spellings.reduce((result, [from, to]) => result.replace(from, to), plain);
}

// Words match from their start, so dropping a plural "s" lets "scholarships" find "scholarship" too.
function singular(word: string) {
  return word.length > 3 && word.endsWith("s") && !word.endsWith("ss") ? word.slice(0, -1) : word;
}

export function searchTerms(query: string) {
  const words = normalize(query.slice(0, maxQueryLength)).split(" ").filter(Boolean);
  const meaningful = words.filter((word) => !stopWords.has(word));
  return [...new Set((meaningful.length ? meaningful : words).map(singular))];
}

function hasTerm(text: string, term: string) {
  return ` ${normalize(text)}`.includes(` ${term}`);
}

export function matchesTerms(text: string, terms: string[]) {
  return terms.some((term) => hasTerm(text, term));
}

function scoreTerm(entry: SearchEntry, term: string): number {
  if (hasTerm(entry.title, term)) return 10;
  if (hasTerm(entry.keywords ?? "", term)) return 6;
  if (hasTerm(entry.summary, term)) return 4;
  return entry.body?.some((passage) => hasTerm(passage, term)) ? 1 : 0;
}

// When the words only appear deeper in the page, the result shows that passage so it's clear why it matched.
function excerptFor(entry: SearchEntry, terms: string[]) {
  if (matchesTerms(`${entry.title} ${entry.summary}`, terms)) return null;
  // Shorter passages are headings and table cells, which say little on their own.
  const passage = entry.body?.find((text) => text.split(/\s+/).length > 5 && matchesTerms(text, terms));
  if (!passage) return null;
  const words = passage.split(/\s+/);
  const index = words.findIndex((word) => matchesTerms(word, terms));
  const start = Math.max(0, index - 12);
  const end = index + 18;
  return `${start > 0 ? "… " : ""}${words.slice(start, end).join(" ")}${end < words.length ? " …" : ""}`;
}

export function searchEntries(entries: SearchEntry[], query: string): SearchResults {
  const terms = searchTerms(query);
  const scored = entries
    .map((entry) => {
      const scores = terms.map((term) => scoreTerm(entry, term));
      return { entry, score: scores.reduce((sum, score) => sum + score, 0), matchesAll: scores.every((score) => score > 0) };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  const complete = scored.filter((item) => item.matchesAll);
  const matches = complete.length ? complete : scored;

  // Groups follow their best result, so the closest match is always first on the page.
  const groups = new Map<SearchGroup, SearchResult[]>();
  for (const { entry } of matches) {
    groups.set(entry.group, [...(groups.get(entry.group) ?? []), { ...entry, excerpt: excerptFor(entry, terms) }]);
  }
  return {
    groups: [...groups].map(([name, results]) => ({ name, results })),
    total: matches.length,
    partial: matches.length > 0 && complete.length === 0,
  };
}
