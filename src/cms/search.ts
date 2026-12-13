import { convertLexicalToPlaintext } from "@payloadcms/richtext-lexical/plaintext";
import { allCampaigns, campaignHref, type Campaign } from "@/content/campaigns";
import { faqCategories, faqHref } from "@/content/faq";
import { founderHref, founderMessage, founderMessageHref, founderProfile, type FounderBlock } from "@/content/founder";
import { programHref, programs } from "@/content/programs";
import { searchPages } from "@/content/search-pages";
import { stories, storyHref } from "@/content/stories";
import type { SearchEntry } from "@/lib/search";
import type { News } from "./payload-types";
import { getLeaders, getNews, getOpenJobs } from "./queries";

// Keys in the campaign and story data that hold settings, not words on the page.
const settings = new Set(["type", "id", "slug", "href", "icon", "letter", "numbered"]);

function pageText(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(pageText);
  if (value === null || typeof value !== "object") return [];
  return Object.entries(value).flatMap(([key, child]) => (settings.has(key) ? [] : pageText(child)));
}

const richText = (data: News["body"]) => (data ? convertLexicalToPlaintext({ data }).split("\n").filter(Boolean) : []);

const founderText = (blocks: FounderBlock[]) => blocks.map((block) => block.text);

const campaignText = ({ tagline, facts, sections, closing }: Campaign) => pageText([tagline, facts, sections, closing]);

// Results show the start of an answer. A match further in still counts, and the result then shows that passage.
function opening(text: string, words = 30) {
  const all = text.split(" ");
  return all.length > words ? `${all.slice(0, words).join(" ")} …` : text;
}

const contentEntries: SearchEntry[] = [
  {
    href: founderHref,
    title: founderProfile.heading,
    summary: "Sampson Kuzorli, founder of EdBridge Africa, and the vision behind his work.",
    group: "About us",
    body: founderText(founderProfile.blocks),
  },
  {
    href: founderMessageHref,
    title: founderMessage.heading,
    summary: "A personal letter from Sampson Kuzorli to friends, partners, supporters and visitors.",
    group: "About us",
    body: founderText(founderMessage.blocks),
  },
  ...programs.map((program): SearchEntry => ({
    href: programHref(program),
    title: program.title,
    summary: program.summary,
    group: "Programs",
    body: pageText([program.intro, program.activities, program.whoWeSupport]),
  })),
  ...allCampaigns.map((campaign): SearchEntry => ({
    href: campaignHref(campaign.slug),
    title: campaign.title,
    summary: campaign.summary,
    group: "Campaigns & initiatives",
    body: campaignText(campaign),
  })),
  ...stories.map((story): SearchEntry => ({
    href: storyHref(story.slug),
    title: `${story.name}'s story`,
    summary: story.summary,
    group: "Projects & impact",
    body: pageText([story.title, story.parts]),
  })),
  // Each question is its own result, linking straight to its answer on the FAQ page.
  ...faqCategories.flatMap((category) =>
    category.questions.map((question): SearchEntry => ({
      href: faqHref(question),
      title: question.question,
      summary: opening(question.answer),
      group: "Frequently asked questions",
      keywords: category.title,
      body: [question.answer, ...(question.list ?? [])],
    })),
  ),
];

// Built only from what the public pages show: fixed page copy and the CMS queries that return published content.
export async function getSearchEntries(): Promise<SearchEntry[]> {
  const [news, jobs, leaders] = await Promise.all([getNews(), getOpenJobs(), getLeaders()]);
  const leaderNames = [...leaders.board, ...leaders.executive].map((leader) => leader.name ?? "").join(" ");
  return [
    ...searchPages.map((page) =>
      page.href === "/leadership" ? { ...page, keywords: `${page.keywords} ${leaderNames}` } : page,
    ),
    ...contentEntries,
    ...news.map((item): SearchEntry => ({
      href: `/news/${item.slug}`,
      title: item.title,
      summary: item.summary,
      group: item.type === "publication" ? "Publications" : "News & events",
      keywords: item.event?.venue ?? undefined,
      body: richText(item.body),
    })),
    ...jobs.map((job): SearchEntry => ({
      href: `/careers/${job.slug}`,
      title: job.title,
      summary: job.summary,
      group: "Get involved",
      keywords: `job vacancy ${job.department} ${job.location}`,
      body: richText(job.description),
    })),
  ];
}
