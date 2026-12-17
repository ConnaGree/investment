import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { CONTACT } from "@/lib/contact";

export const instant = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) return {};
  const dict = getDictionary(localeParam);
  return {
    title: dict.contact.title,
    description: dict.contact.lead,
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const dict = getDictionary(localeParam as Locale);

  return (
    <section className="section">
      <div className="shell">
        <Reveal className="page-hero">
          <p className="section__eyebrow">{dict.contact.eyebrow}</p>
          <h1 className="section__title">{dict.contact.title}</h1>
          <p className="section__lead">{dict.contact.lead}</p>
        </Reveal>

        <div className="contact-grid">
          <Reveal className="contact-panel contact-panel--form" delay={0.08}>
            <h2
              className="section__title"
              style={{ fontSize: "clamp(1.4rem, 2.5vw, 1.8rem)", marginBottom: "1.35rem", maxWidth: "none" }}
            >
              {dict.contact.formTitle}
            </h2>
            <ContactForm dict={dict.contact} />
          </Reveal>

          <Reveal as="div" className="contact-panel" delay={0.14}>
            <aside>
              <h2
                className="section__title"
                style={{ fontSize: "clamp(1.4rem, 2.5vw, 1.8rem)", maxWidth: "none" }}
              >
                {dict.contact.directTitle}
              </h2>
              <ul className="direct-list">
                <li>
                  <div>{dict.common.email}</div>
                  <a href={`mailto:${CONTACT.email}`}>{dict.contact.emailValue}</a>
                </li>
                <li>
                  <div>{dict.common.phone}</div>
                  <a href={`tel:${CONTACT.phone}`}>{dict.contact.phoneDisplay}</a>
                </li>
                <li>
                  <div>WhatsApp</div>
                  <a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer">
                    {dict.common.callWhatsApp}
                  </a>
                  <p style={{ margin: "0.35rem 0 0", color: "var(--muted)", fontSize: "0.95rem" }}>
                    {dict.contact.whatsappNote}
                  </p>
                </li>
              </ul>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
