"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ChevronDown, Search, X } from "lucide-react";
import { faqAnchor, faqCategories, faqQuestions, type FaqCategory } from "@/content/faq";
import { matchesTerms, searchTerms } from "@/lib/search";

// A question matches on its category, question and answer, so "donations" finds every question in that section.
const searchable = new Map(
  faqCategories.flatMap((category) =>
    category.questions.map((question) => [
      question.number,
      [category.title, question.question, question.answer, ...(question.list ?? [])].join(" "),
    ]),
  ),
);

// Every word typed has to appear, so each extra word narrows the list.
function matchingCategories(terms: string[]): FaqCategory[] {
  if (!terms.length) return faqCategories;
  return faqCategories
    .map((category) => ({
      ...category,
      questions: category.questions.filter((question) =>
        terms.every((term) => matchesTerms(searchable.get(question.number) ?? "", [term])),
      ),
    }))
    .filter((category) => category.questions.length > 0);
}

function Highlighted({ text, terms }: { text: string; terms: string[] }) {
  if (!terms.length) return text;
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

function CategoryLinks({ categories, onNavigate }: { categories: FaqCategory[]; onNavigate?: () => void }) {
  return (
    <ul className="grid gap-0.5">
      {categories.map((category) => (
        <li key={category.id}>
          <a
            href={`#${category.id}`}
            onClick={onNavigate}
            className="flex min-h-11 items-center justify-between gap-3 rounded-lg px-3 py-1.5 text-base leading-snug text-ink no-underline transition-colors duration-150 hover:bg-sand"
          >
            <span>{category.title}</span>
            <span aria-hidden="true" className="text-sm tabular-nums text-muted">
              {category.questions.length}
            </span>
            <span className="sr-only">
              , {category.questions.length} {category.questions.length === 1 ? "question" : "questions"}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function FaqBrowser() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState<Set<number>>(() => new Set());
  const inputRef = useRef<HTMLInputElement>(null);
  const phoneCategoriesRef = useRef<HTMLDetailsElement>(null);

  const terms = searchTerms(query);
  const searching = terms.length > 0;
  const categories = matchingCategories(terms);
  const visibleNumbers = categories.flatMap((category) => category.questions.map((question) => question.number));
  const total = visibleNumbers.length;
  const allOpen = total > 0 && visibleNumbers.every((number) => open.has(number));
  const quoted = `“${query.trim()}”`;
  const status = !searching
    ? `Showing all ${faqQuestions.length} questions`
    : total === 0
      ? `No questions match ${quoted}`
      : `${total} ${total === 1 ? "question matches" : "questions match"} ${quoted}`;

  // Screen readers hear the count once typing pauses, not after every letter.
  const [announcement, setAnnouncement] = useState(status);
  useEffect(() => {
    const timer = setTimeout(() => setAnnouncement(status), 500);
    return () => clearTimeout(timer);
  }, [status]);

  // A link to /faq#faq-12 opens question 12 and puts focus on it.
  useEffect(() => {
    function openLinkedQuestion() {
      const target = document.getElementById(window.location.hash.slice(1));
      if (!(target instanceof HTMLDetailsElement)) return;
      target.open = true;
      target.querySelector("summary")?.focus();
    }
    // A search may be hiding the linked question, so it's cleared first.
    function handleHashChange() {
      if (/^#faq-\d+$/.test(window.location.hash)) flushSync(() => setQuery(""));
      openLinkedQuestion();
    }
    openLinkedQuestion();
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  function setQuestionOpen(number: number, isOpen: boolean) {
    setOpen((current) => {
      if (current.has(number) === isOpen) return current;
      const next = new Set(current);
      if (isOpen) next.add(number);
      else next.delete(number);
      return next;
    });
  }

  function toggleAll() {
    setOpen((current) => {
      const next = new Set(current);
      for (const number of visibleNumbers) {
        if (allOpen) next.delete(number);
        else next.add(number);
      }
      return next;
    });
  }

  function clearSearch() {
    setQuery("");
    inputRef.current?.focus();
  }

  return (
    // Phones read search, categories, questions; wide screens put the categories in a column on the left.
    <div className="grid gap-6 lg:grid-cols-[20rem_minmax(0,1fr)] lg:gap-x-16 lg:gap-y-8">
      <div role="search" className="lg:col-start-2 lg:row-start-1">
        <label htmlFor="faq-search" className="text-base font-medium">
          Search the questions
        </label>
        <div className="relative mt-2 max-w-2xl">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted"
          />
          <input
            ref={inputRef}
            id="faq-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            maxLength={100}
            autoComplete="off"
            enterKeyHint="search"
            placeholder="For example, volunteer"
            aria-describedby="faq-search-hint"
            className="min-h-12 w-full rounded-lg border border-field bg-surface py-2.5 pr-12 pl-11 text-ink transition-colors duration-150 placeholder:text-muted hover:border-ink [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={clearSearch}
              aria-label="Clear search"
              className="absolute inset-y-0 right-0 inline-flex w-12 cursor-pointer items-center justify-center rounded-lg text-muted transition-colors duration-150 hover:text-ink"
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          )}
        </div>
        <p id="faq-search-hint" className="sr-only">
          The questions below update as you type.
        </p>
      </div>

      {categories.length > 0 && (
        <>
          {/* Phones get the categories folded away, so the questions start near the top of the page. */}
          <nav aria-label="FAQ categories" className="lg:hidden">
            <details ref={phoneCategoriesRef} className="group rounded-2xl border border-line bg-surface">
              <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 font-medium [&::-webkit-details-marker]:hidden">
                Browse by category
                <ChevronDown
                  aria-hidden="true"
                  className="size-5 shrink-0 transition-transform duration-150 group-open:rotate-180"
                />
              </summary>
              <div className="border-t border-line p-1">
                {/* Folding the list before the jump keeps the page from shifting under the chosen section. */}
                <CategoryLinks
                  categories={categories}
                  onNavigate={() => phoneCategoriesRef.current?.removeAttribute("open")}
                />
              </div>
            </details>
          </nav>
          {/* The padding keeps focus rings clear of the edges when a short screen makes the column scroll. */}
          <nav
            aria-labelledby="faq-categories-title"
            className="hidden lg:sticky lg:top-32 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:-m-2 lg:block lg:max-h-[calc(100dvh-9rem)] lg:self-start lg:overflow-y-auto lg:overscroll-contain lg:p-2 lg:[scrollbar-width:thin]"
          >
            <h2 id="faq-categories-title" className="px-3 text-label font-medium text-muted">
              Categories
            </h2>
            <div className="mt-2">
              <CategoryLinks categories={categories} />
            </div>
          </nav>
        </>
      )}

      <div className="lg:col-start-2 lg:row-start-2">
        <p role="status" className="sr-only">
          {announcement}
        </p>

        {total === 0 ? (
          <div className="border-t border-line pt-6">
            <p aria-hidden="true" className="text-2xl break-words">
              {status}
            </p>
            <p className="mt-3 max-w-2xl text-lg text-muted">
              Check the spelling or try a simpler word. You can also{" "}
              <Link href={`/search?q=${encodeURIComponent(query.trim())}`} className="link font-medium">
                search the whole website
              </Link>
              , or{" "}
              <Link href="/contact" className="link font-medium">
                contact us
              </Link>{" "}
              and we&apos;ll help.
            </p>
            <button
              type="button"
              onClick={clearSearch}
              className="mt-6 inline-flex min-h-11 cursor-pointer items-center font-medium text-ink underline decoration-current/35 underline-offset-[6px] transition-colors duration-150 hover:decoration-current"
            >
              Clear search and show all questions
            </button>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
              <p aria-hidden="true" className="text-base text-muted">
                {status}
              </p>
              <button
                type="button"
                onClick={toggleAll}
                className="inline-flex min-h-11 cursor-pointer items-center font-medium text-brand underline decoration-current/35 underline-offset-[6px] transition-colors duration-150 hover:text-brand-strong hover:decoration-current"
              >
                {allOpen ? "Hide all answers" : "Show all answers"}
              </button>
            </div>

            {categories.map((category) => (
              <section
                key={category.id}
                id={category.id}
                aria-labelledby={`${category.id}-title`}
                className="mt-10 scroll-mt-6 first-of-type:mt-6"
              >
                <h2 id={`${category.id}-title`} className="text-2xl sm:text-3xl">
                  <Highlighted text={category.title} terms={terms} />
                </h2>
                <ul className="mt-4 border-t border-line">
                  {category.questions.map((question) => (
                    <li key={question.number} className="border-b border-line">
                      {/* The scroll margin keeps a linked question's focus ring clear of the sticky header. */}
                      <details
                        id={faqAnchor(question)}
                        open={open.has(question.number)}
                        onToggle={(event) => setQuestionOpen(question.number, event.currentTarget.open)}
                        className="group scroll-mt-4"
                      >
                        <summary className="flex min-h-14 cursor-pointer list-none items-start gap-3 py-4 transition-colors duration-150 hover:text-brand sm:gap-4 [&::-webkit-details-marker]:hidden">
                          <span className="w-7 shrink-0 pt-0.5 text-base tabular-nums text-muted sm:w-8">
                            {question.number}
                          </span>
                          <h3 className="flex-1 text-lg font-medium text-pretty">
                            <Highlighted text={question.question} terms={terms} />
                          </h3>
                          <ChevronDown
                            aria-hidden="true"
                            className="mt-1 size-5 shrink-0 transition-transform duration-150 group-open:rotate-180"
                          />
                        </summary>
                        <div className="prose pb-6 pl-10 sm:pl-12">
                          <p>
                            <Highlighted text={question.answer} terms={terms} />
                          </p>
                          {question.list && (
                            <ul>
                              {question.list.map((item) => (
                                <li key={item}>
                                  <Highlighted text={item} terms={terms} />
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </details>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
