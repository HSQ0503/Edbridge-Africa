import Link from "next/link";
import { Search } from "lucide-react";
import { mainNav } from "@/content/site";
import { ButtonLink } from "./button-link";
import { Container } from "./container";
import { Logo } from "./logo";
import { NavMenu } from "./nav-menu";

export function SiteHeader() {
  return (
    // "Back to top" lands here (id="top"), and focus with it.
    <header
      id="top"
      tabIndex={-1}
      className="relative z-40 border-b border-line bg-paper focus-visible:shadow-none focus-visible:outline-none lg:sticky lg:top-0"
    >
      <div className="bg-brand text-on-brand">
        <Container className="flex min-h-10 items-center justify-end py-1 text-sm">
          <p>
            Worried about a child?{" "}
            <Link href="/report" className="link font-medium text-on-brand">
              Report a concern
            </Link>
          </p>
        </Container>
      </div>
      <Container className="flex min-h-18 items-center justify-between gap-2 py-3">
        <Logo />
        <div className="flex items-center gap-2 xl:gap-0">
          <NavMenu items={mainNav} />
          {/* Phones have no room for it beside Donate and Menu: there, a search field sits at the top of the menu. */}
          <Link
            href="/search"
            aria-label="Search"
            className="hidden size-11 items-center justify-center rounded-lg text-ink transition-colors duration-150 hover:bg-sand sm:inline-flex max-xl:order-first"
          >
            <Search aria-hidden="true" className="size-5" />
          </Link>
          <ButtonLink href="/donate" compact className="order-first xl:order-last xl:ml-2">
            Donate
          </ButtonLink>
        </div>
      </Container>
    </header>
  );
}
