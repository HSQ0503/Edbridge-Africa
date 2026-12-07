import Form from "next/form";
import { Search } from "lucide-react";
import { buttonClass } from "./button-link";

export function SearchForm({
  id,
  query,
  autoFocus,
  onSubmit,
}: {
  id: string;
  query?: string;
  autoFocus?: boolean;
  onSubmit?: () => void;
}) {
  return (
    <Form action="/search" role="search" onSubmit={onSubmit} className="flex max-w-2xl gap-2">
      <label htmlFor={id} className="sr-only">
        Search this website
      </label>
      <input
        id={id}
        name="q"
        type="search"
        defaultValue={query}
        autoFocus={autoFocus}
        maxLength={100}
        autoComplete="off"
        enterKeyHint="search"
        placeholder="Search this website"
        className="min-h-12 w-full min-w-0 rounded-lg border border-field bg-surface px-3 py-2.5 text-ink transition-colors duration-150 placeholder:text-muted hover:border-ink"
      />
      <button type="submit" className={buttonClass("primary", "cursor-pointer")}>
        <Search aria-hidden="true" className="size-5" />
        <span className="max-sm:sr-only">Search</span>
      </button>
    </Form>
  );
}
