import type { Metadata } from "next";
import { Document, rootMetadata, rootViewport } from "@/components/document";
import { SiteShell } from "@/components/site-shell";

// "./" resolves against each page's own path on metadataBase, so every public page names its edbridgeafrica.org
// address as canonical, whichever of the four domains or query string it was reached through.
export const metadata: Metadata = { ...rootMetadata, alternates: { canonical: "./" } };
export const viewport = rootViewport;

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <Document>
      <SiteShell>{children}</SiteShell>
    </Document>
  );
}
