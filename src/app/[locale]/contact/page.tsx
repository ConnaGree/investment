import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/ContactForm";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { CONTACT } from "@/lib/contact";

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
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);

  return (
    <section className="section">
      <div className="shell">
        <div className="page-hero">
          <p className="section__eyebrow">{dict.contact.eyebrow}</p>
          <h1 className="section__title">{dict.contact.title}</h1>
          <p className="section__lead">{dict.contact.lead}</p>
        </div>

        <div className="contact-grid">
          <div className="contact-panel">
            <h2 className="section__title" style={{ fontSize: "1.5rem", marginBottom: "1.25rem" }}>
              {dict.contact.formTitle}
            </h2>
            <ContactForm dict={dict.contact} />
          </div>

          <aside className="contact-panel">
            <h2 className="section__title" style={{ fontSize: "1.5rem" }}>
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
        </div>
      </div>
    </section>
  );
}
