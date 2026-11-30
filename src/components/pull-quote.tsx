export function PullQuote({ children }: { children: React.ReactNode }) {
  return (
    <blockquote className="my-10 border-l-2 border-accent pl-5 text-2xl leading-snug tracking-[-0.02em] sm:text-3xl">
      {children}
    </blockquote>
  );
}
