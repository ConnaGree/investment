import type { Metadata } from "next";
import Image from "next/image";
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
    title: dict.about.title,
    description: dict.about.lead,
  };
}

export default async function AboutPage({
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
          <p className="section__eyebrow">{dict.about.eyebrow}</p>
          <h1 className="section__title">{dict.about.title}</h1>
          <p className="section__lead">{dict.about.lead}</p>
        </div>

        <div className="about-layout">
          <figure className="portrait">
            <Image
              src="/images/hunde-abebe.png"
              alt={dict.about.photoAlt}
              width={720}
              height={900}
              priority
            />
          </figure>

          <div className="about-copy">
            {dict.about.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <h2 className="section__eyebrow" style={{ marginTop: "2rem" }}>
              {dict.about.credentialsTitle}
            </h2>
            <ul className="credential-list">
              {dict.about.credentials.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div style={{ marginTop: "2rem" }}>
              <Link href={`/${locale}/contact`} className="btn">
                {dict.common.ctaPrimary}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
