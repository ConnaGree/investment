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
    title: dict.howItWorks.title,
    description: dict.howItWorks.lead,
  };
}

export default async function HowItWorksPage({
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
          <p className="section__eyebrow">{dict.howItWorks.eyebrow}</p>
          <h1 className="section__title">{dict.howItWorks.title}</h1>
          <p className="section__lead">{dict.howItWorks.lead}</p>
        </div>

        <ol className="steps">
          {dict.howItWorks.steps.map((step) => (
            <li key={step.number} className="step">
              <span className="step__number">{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <aside className="disclaimer">
          <h3>{dict.howItWorks.disclaimerTitle}</h3>
          <p>{dict.howItWorks.disclaimer}</p>
        </aside>

        <div style={{ marginTop: "2rem" }}>
          <Link href={`/${locale}/contact`} className="btn">
            {dict.common.ctaPrimary}
          </Link>
        </div>
      </div>
    </section>
  );
}
