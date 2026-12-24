import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { Reveal } from "@/components/Reveal";
import { TechFrame } from "@/components/TechFrame";
import { LEGAL_PARTNER } from "@/lib/partner";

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
        <Reveal className="page-hero">
          <p className="section__eyebrow">{dict.howItWorks.eyebrow}</p>
          <h1 className="section__title">{dict.howItWorks.title}</h1>
          <p className="section__lead">{dict.howItWorks.lead}</p>
        </Reveal>

        <TechFrame>
          <ol className="steps">
            {dict.howItWorks.steps.map((step, index) => (
              <Reveal key={step.number} as="li" className="step" delay={index * 0.06}>
                <span className="step__number">{step.number}</span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </TechFrame>

        <Reveal className="disclaimer" delay={0.1}>
          <h3>{dict.howItWorks.disclaimerTitle}</h3>
          <p>{dict.howItWorks.disclaimer}</p>
          <p className="disclaimer__partner">
            <a href={LEGAL_PARTNER.url} target="_blank" rel="noopener noreferrer">
              {dict.howItWorks.partnerCta}
            </a>
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <div style={{ marginTop: "2.5rem" }}>
            <Link href={`/${locale}/contact`} className="btn">
              {dict.common.ctaPrimary}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
