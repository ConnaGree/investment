import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { ShareWhatsApp } from "@/components/ShareWhatsApp";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) return {};
  const dict = getDictionary(localeParam);
  return {
    title: dict.meta.title,
    description: dict.meta.description,
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam as Locale;
  const dict = getDictionary(locale);

  return (
    <>
      <section className="hero">
        <div className="hero__media" aria-hidden="true" />
        <div className="hero__content">
          <h1 className="hero__brand">{dict.home.brand}</h1>
          <p className="hero__headline">{dict.home.headline}</p>
          <p className="hero__subhead">{dict.home.subhead}</p>
          <div className="hero__actions">
            <Link href={`/${locale}/contact`} className="btn btn--light">
              {dict.common.ctaPrimary}
            </Link>
            <Link href={`/${locale}/opportunities`} className="btn btn--ghost" style={{ color: "white", borderColor: "rgba(255,255,255,0.45)" }}>
              {dict.common.ctaSecondary}
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <h2 className="section__title">{dict.home.sectionTitle}</h2>
          <p className="section__lead">{dict.home.sectionBody}</p>
          <div className="feature-grid">
            {dict.home.points.map((point) => (
              <article key={point.title} className="feature">
                <h3>{point.title}</h3>
                <p>{point.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section--tight">
        <div className="shell">
          <div className="bridge">
            <h2>{dict.home.bridgeTitle}</h2>
            <p>{dict.home.bridgeBody}</p>
            <div style={{ marginTop: "1.25rem", display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <Link href={`/${locale}/about`} className="btn btn--light">
                {dict.nav.about}
              </Link>
              <ShareWhatsApp
                label={dict.common.shareWhatsApp}
                text={`${dict.common.company} — ${dict.meta.description}`}
                path={`/${locale}`}
                className="btn btn--ghost"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
