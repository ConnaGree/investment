import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) return {};
  const dict = getDictionary(localeParam);
  return {
    title: dict.opportunities.title,
    description: dict.opportunities.lead,
  };
}

export default async function OpportunitiesPage({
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
          <p className="section__eyebrow">{dict.opportunities.eyebrow}</p>
          <h1 className="section__title">{dict.opportunities.title}</h1>
          <p className="section__lead">{dict.opportunities.lead}</p>
        </div>

        <article>
          <h2 className="section__title" style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)" }}>
            {dict.opportunities.projectTitle}
          </h2>
          <p className="section__lead">{dict.opportunities.projectBody}</p>

          <ul className="detail-list">
            {dict.opportunities.details.map((detail) => (
              <li key={detail.label}>
                <span>{detail.label}</span>
                <strong>{detail.value}</strong>
              </li>
            ))}
          </ul>

          <div style={{ marginTop: "2.5rem" }}>
            <h3 className="section__title" style={{ fontSize: "1.6rem" }}>
              {dict.opportunities.whyTitle}
            </h3>
            <p className="section__lead">{dict.opportunities.whyBody}</p>
          </div>

          <p className="note-block">{dict.opportunities.note}</p>

          <div style={{ marginTop: "1.75rem" }}>
            <Link href={`/${locale}/contact`} className="btn">
              {dict.common.ctaPrimary}
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
