import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { faqPage, faqQuestions, type FaqQuestion } from "@/content/faq";
import { FaqBrowser } from "./faq-browser";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description:
    "Answers to common questions about EdBridge Africa: our mission, programs, registration, donations, volunteering, partnerships, safeguarding and disability inclusion.",
};

// Search engines accept a few HTML tags in an answer, which keeps question 9's list a list.
function answerHtml({ answer, list }: FaqQuestion) {
  return list ? `<p>${answer}</p><ul>${list.map((item) => `<li>${item}</li>`).join("")}</ul>` : answer;
}

const structuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqQuestions.map((question) => ({
    "@type": "Question",
    name: question.question,
    acceptedAnswer: { "@type": "Answer", text: answerHtml(question) },
  })),
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <PageHeader eyebrow="About us" title={faqPage.title} intro={faqPage.intro} cloth={false} />
      <Container className="py-14 sm:py-20">
        <FaqBrowser />
      </Container>
      <Section id="faq-contact" tone="brand">
        <h2 className="max-w-4xl text-3xl sm:text-4xl lg:text-5xl">{faqPage.tagline}</h2>
        <p className="mt-6 max-w-2xl text-lg text-on-brand-muted">
          Still have a question? Get in touch and we&apos;ll be glad to help.
        </p>
        <ButtonLink href="/contact" variant="secondary" className="mt-6 text-on-brand">
          Contact us
        </ButtonLink>
      </Section>
    </>
  );
}
