import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Notice } from "@/components/notice";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { getSiteSettings } from "@/cms/queries";
import { contactHref, isConfirmed } from "@/lib/contact";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Email EdBridge Africa or use our contact form to send a message.",
};

export default async function ContactPage() {
  const contact = await getSiteSettings();
  const details = [
    { icon: Phone, label: "Phone", value: contact.phone, kind: "phone" as const },
    { icon: MessageCircle, label: "WhatsApp", value: contact.whatsapp, kind: "whatsapp" as const },
    { icon: Mail, label: "Email", value: contact.email, kind: "email" as const },
    { icon: MapPin, label: "Office", value: [contact.address, contact.ghanaPostGps].filter(isConfirmed).join(" · ") },
    { icon: Clock, label: "Office hours", value: contact.hours },
  ].filter((detail) => isConfirmed(detail.value));
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Contact us"
        intro="Email us or use the form below. We’re happy to help."
      />

      <Section id="contact">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div className="space-y-6">
            <ul className="space-y-4 rounded-2xl border border-line bg-surface p-6">
              {details.map(({ icon: Icon, label, value, kind }) => (
                <li key={label} className="flex gap-3">
                  <Icon aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand" />
                  <div>
                    <p className="font-medium">{label}</p>
                    <p className="text-base text-muted">
                      {kind && isConfirmed(value) ? (
                        <a href={contactHref(kind, value)} className="link break-all text-ink">
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h2 className="text-xl">Visiting our office</h2>
              <p className="mt-2 text-base text-muted">
                Please contact us before your visit to ask about step-free access, accessible toilets or parking.
                Let us know if you need a Ghanaian Sign Language interpreter, another interpreter or any other support.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <Notice tone="urgent" title="Worried about a child?">
              <p>
                Please don&apos;t use this form.{" "}
                <Link href="/report" className="link font-medium">
                  Report a concern
                </Link>{" "}
                instead so it reaches our Safeguarding Lead straight away.
              </p>
            </Notice>
            <h2 className="text-2xl">Send us a message</h2>
            <ContactForm />
          </div>
        </div>
      </Section>
    </>
  );
}
