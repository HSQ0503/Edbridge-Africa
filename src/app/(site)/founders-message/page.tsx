import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { FounderBlocks, FounderIdentity } from "@/components/founder";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { founder, founderHref, founderMessage, founderProfile } from "@/content/founder";

export const metadata: Metadata = {
  title: "A message from our founder",
  description: `A personal letter from ${founder.name}, ${founder.title}, to friends, partners, supporters and visitors.`,
};

function BackToFounder({ className = "" }: { className?: string }) {
  return (
    <p className={className}>
      {/* The pseudo-element gives the link a 44px tap area without moving its underline away from the words. */}
      <Link
        href={founderHref}
        className="link relative inline-flex items-center gap-2 font-medium after:absolute after:inset-x-0 after:-inset-y-2 after:content-['']"
      >
        <ArrowLeft aria-hidden="true" className="size-4" strokeWidth={2} /> {founderProfile.heading}
      </Link>
    </p>
  );
}

export default function FoundersMessagePage() {
  return (
    <>
      <PageHeader eyebrow="About us" title={founderMessage.heading} />

      <Section id="message">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <FounderIdentity>
            <BackToFounder className="mt-4" />
          </FounderIdentity>

          <article className="max-w-[65ch]">
            <p className="text-xl font-medium sm:text-2xl">{founderMessage.salutation}</p>
            <div className="mt-8 space-y-6">
              <FounderBlocks blocks={founderMessage.blocks} />
            </div>

            <footer className="mt-12 border-t border-line pt-8">
              <p>{founderMessage.signOff}</p>
              <p className="mt-6 text-2xl tracking-[-0.02em]">{founder.name}</p>
              <p className="mt-1 text-base font-medium text-muted">{founder.title}</p>
              <p className="mt-8 font-logo text-xl font-bold text-brand sm:text-2xl">{founderMessage.closingLine}</p>
            </footer>

            {/* On wide screens the same link stays in view beside the letter. */}
            <BackToFounder className="mt-8 lg:hidden" />
          </article>
        </div>
      </Section>
    </>
  );
}
