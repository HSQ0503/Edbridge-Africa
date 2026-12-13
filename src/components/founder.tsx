import Image from "next/image";
import { founder, type FounderBlock } from "@/content/founder";
import { KenteFold } from "./kente-fold";
import { PullQuote } from "./pull-quote";

// The founder's name and title beside his words, like a letterhead. A folded kente swatch holds the portrait's
// place until one is set in the content file, so the column reads as finished either way. It sticks a little
// below the header, or the fold would touch it.
export function FounderIdentity({ children }: { children?: React.ReactNode }) {
  return (
    <div className="lg:sticky lg:top-36 lg:self-start">
      {founder.portrait ? (
        <div className="relative mb-6 aspect-[4/5] w-full max-w-xs overflow-hidden rounded-2xl bg-brand-tint">
          <Image
            src={founder.portrait.src}
            alt={founder.portrait.alt}
            fill
            sizes="(min-width: 64rem) 20rem, 100vw"
            className="object-cover"
          />
        </div>
      ) : (
        <KenteFold className="mb-6" />
      )}
      <p className="text-2xl tracking-[-0.02em] sm:text-3xl">{founder.name}</p>
      <p className="mt-1 text-base font-medium text-muted">{founder.title}</p>
      {children}
    </div>
  );
}

export function FounderBlocks({ blocks }: { blocks: FounderBlock[] }) {
  return blocks.map((block) => {
    if (block.type === "emphasis") {
      return (
        <PullQuote key={block.text}>
          <p>{block.text}</p>
        </PullQuote>
      );
    }
    if (block.type === "heading") {
      return (
        <h3 key={block.text} className="mt-12 text-2xl tracking-[-0.02em]">
          {block.text}
        </h3>
      );
    }
    return <p key={block.text}>{block.text}</p>;
  });
}
