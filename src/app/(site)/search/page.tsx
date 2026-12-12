import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { getSearchEntries } from "@/cms/search";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import { SearchForm } from "@/components/search-form";
import { matchesTerms, searchEntries, searchTerms, type SearchResult } from "@/lib/search";

type SearchProps = Pick<PageProps<"/search">, "searchParams">;

const popularPages = [
  { label: "Programs & core activities", href: "/programs" },
  { label: "Apply for support", href: "/apply" },
  { label: "Disability inclusion", href: "/disability-inclusion" },
  { label: "Campaigns & initiatives", href: "/campaigns" },
  { label: "Donate or sponsor a child", href: "/donate" },
  { label: "Volunteer", href: "/volunteer" },
  { label: "Frequently asked questions", href: "/faq" },
  { label: "Contact us", href: "/contact" },
];

async function queryFrom(searchParams: SearchProps["searchParams"]) {
  const { q } = await searchParams;
  return (Array.isArray(q) ? q[0] : q)?.trim() ?? "";
}

export async function generateMetadata({ searchParams }: SearchProps): Promise<Metadata> {
  const query = await queryFrom(searchParams);
  return {
    title: query ? `Search results for "${query}"` : "Search",
    description: "Search the EdBridge Africa website.",
    robots: { index: false },
  };
}

function Highlighted({ text, terms }: { text: string; terms: string[] }) {
  return text.split(/(\s+)/).map((word, index) =>
    matchesTerms(word, terms) ? (
      <mark key={index} className="rounded-xs bg-accent/35 text-inherit">
        {word}
      </mark>
    ) : (
      word
    ),
  );
}

function Result({ result, terms }: { result: SearchResult; terms: string[] }) {
  return (
    <li className="py-5">
      <h3 className="text-xl">
        <Link href={result.href} className="link">
          {result.title}
        </Link>
      </h3>
      <p className="mt-2 max-w-2xl text-base text-muted">
        <Highlighted text={result.excerpt ?? result.summary} terms={terms} />
      </p>
    </li>
  );
}

function PopularPages() {
  return (
    <nav aria-labelledby="popular-pages" className="mt-10">
      <h2 id="popular-pages" className="text-label font-medium text-muted">
        Popular pages
      </h2>
      <ul className="mt-2 grid max-w-2xl sm:grid-cols-2">
        {popularPages.map((page) => (
          <li key={page.href}>
            <Link href={page.href} className="inline-flex min-h-11 items-center font-medium text-ink no-underline">
              <span className="nav-link">{page.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

async function QueryForm({ searchParams }: SearchProps) {
  const query = await queryFrom(searchParams);
  return <SearchForm key={query} id="page-search" query={query} autoFocus={!query} />;
}

async function Results({ searchParams }: SearchProps) {
  const query = await queryFrom(searchParams);
  if (!query) {
    return (
      <>
        <p className="text-lg text-muted">Type a word or two above, such as &ldquo;scholarship&rdquo; or &ldquo;volunteer&rdquo;.</p>
        <PopularPages />
      </>
    );
  }

  const terms = searchTerms(query);
  const { groups, total, partial } = searchEntries(await getSearchEntries(), query);
  if (total === 0) {
    return (
      <>
        <p role="status" className="text-2xl break-words">No results for &ldquo;{query}&rdquo;</p>
        <p className="mt-3 max-w-2xl text-lg text-muted">
          Check the spelling or try a simpler word. If you still can&apos;t find what you need,{" "}
          <Link href="/contact" className="link font-medium">
            contact us
          </Link>{" "}
          and we&apos;ll help.
        </p>
        <PopularPages />
      </>
    );
  }

  return (
    <>
      <p role="status" className="text-2xl break-words">
        {total} {total === 1 ? "result" : "results"} for &ldquo;{query}&rdquo;
      </p>
      {partial && <p className="mt-3 text-lg text-muted">No page has all of those words, so these have some of them.</p>}
      {groups.map(({ name, results }) => (
        <div key={name} className="mt-10 grid gap-x-10 border-t border-line pt-5 lg:grid-cols-[14rem_1fr]">
          <h2 className="text-label font-medium text-muted lg:pt-5">
            {name} <span className="font-normal tabular-nums">({results.length})</span>
          </h2>
          <ul className="divide-y divide-line">
            {results.map((result) => (
              <Result key={result.href} result={result} terms={terms} />
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

export default function SearchPage({ searchParams }: PageProps<"/search">) {
  return (
    <>
      <PageHeader title="Search" cloth={false}>
        <Suspense fallback={<SearchForm id="page-search" />}>
          <QueryForm searchParams={searchParams} />
        </Suspense>
      </PageHeader>
      <Container className="py-14 sm:py-20">
        <Suspense fallback={<p className="text-lg text-muted">Searching…</p>}>
          <Results searchParams={searchParams} />
        </Suspense>
      </Container>
    </>
  );
}
