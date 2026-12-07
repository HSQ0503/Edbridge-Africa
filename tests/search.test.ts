import assert from "node:assert/strict";
import { test } from "node:test";
import { searchEntries, searchTerms, type SearchEntry } from "../src/lib/search";

const entries: SearchEntry[] = [
  { href: "/apply", title: "Apply for education support", summary: "Help to stay in school.", group: "Programs", keywords: "scholarship school fees" },
  { href: "/donate", title: "Donate or sponsor a child's education", summary: "Your gift pays for school.", group: "Donations & sponsorship" },
  { href: "/programs", title: "Programs and core activities", summary: "Eight areas of focus.", group: "Programs" },
  {
    href: "/campaigns/equip",
    title: "Equip EdBridge Africa",
    summary: "Help us build our capacity.",
    group: "Campaigns & initiatives",
    body: ["Laptops", "We need reliable equipment to run our work well across many communities, including ten new laptops for field officers."],
  },
];

const hrefs = (query: string) => searchEntries(entries, query).groups.flatMap((group) => group.results.map((result) => result.href));

test("plurals, case, punctuation and British spellings all find the same page", () => {
  assert.deepEqual(hrefs("SCHOLARSHIPS!"), ["/apply"]);
  assert.deepEqual(hrefs("programme"), ["/programs"]);
  assert.deepEqual(hrefs("childs"), ["/donate"]);
  assert.deepEqual(hrefs("community"), ["/campaigns/equip"]);
});

test("filler words are ignored unless they are all there is", () => {
  assert.deepEqual(searchTerms("how do I apply for a scholarship"), ["apply", "scholarship"]);
  assert.deepEqual(searchTerms("who we are"), ["who", "we", "are"]);
});

test("a title match ranks above a match in the summary", () => {
  assert.deepEqual(hrefs("education school"), ["/apply", "/donate"]);
});

test("a match deeper in the page shows the passage it came from", () => {
  const [group] = searchEntries(entries, "laptop").groups;
  assert.match(group.results[0].excerpt ?? "", /ten new laptops for field officers/);
});

test("pages with some of the words are offered when none has them all", () => {
  const results = searchEntries(entries, "scholarship laptop");
  assert.equal(results.partial, true);
  assert.equal(results.total, 2);
});

test("nothing matches nonsense or an empty search", () => {
  assert.equal(searchEntries(entries, "zzzz").total, 0);
  assert.equal(searchEntries(entries, " ?! ").total, 0);
});
