import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { ShareWhatsApp } from "@/components/ShareWhatsApp";
import { HeroMotion } from "@/components/HeroMotion";
import { Reveal } from "@/components/Reveal";
import { ExpandImage } from "@/components/ExpandImage";
import { JourneyScroll } from "@/components/JourneyScroll";
import { Magnetic } from "@/components/Magnetic";
import { TechFrame } from "@/components/TechFrame";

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
        <div className="hero__content">
          <TechFrame className="hero__panel">
            <HeroMotion>
              <h1 className="hero__brand" data-hero-item>
                {dict.home.brand}
              </h1>
              <p className="hero__headline" data-hero-item>
                {dict.home.headline}
              </p>
              <p className="hero__subhead" data-hero-item>
                {dict.home.subhead}
              </p>
              <div className="hero__actions" data-hero-item>
                <Magnetic>
                  <Link href={`/${locale}/contact`} className="btn">
                    {dict.common.ctaPrimary}
                  </Link>
                </Magnetic>
                <Magnetic strength={12}>
                  <Link href={`/${locale}/opportunities`} className="btn btn--ghost">
                    {dict.common.ctaSecondary}
                  </Link>
                </Magnetic>
              </div>
            </HeroMotion>
          </TechFrame>
        </div>
      </section>

      <JourneyScroll
        label={dict.home.journeyLabel}
        scenes={dict.home.journeyScenes}
      />

      <section className="trust-strip" aria-label="Trust signals">
        <div className="shell">
          <TechFrame>
            <div className="trust-strip__grid">
              {dict.home.trustItems.map((item, index) => (
                <Reveal key={item.label} className="trust-strip__item" delay={index * 0.06}>
                  <p className="trust-strip__label">{item.label}</p>
                  <p className="trust-strip__body">{item.body}</p>
                </Reveal>
              ))}
            </div>
          </TechFrame>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <Reveal>
            <h2 className="section__title">{dict.home.sectionTitle}</h2>
            <p className="section__lead">{dict.home.sectionBody}</p>
          </Reveal>
          <TechFrame className="feature-grid">
            {dict.home.points.map((point, index) => (
              <Reveal key={point.title} as="article" className="feature" delay={index * 0.1}>
                <h3>{point.title}</h3>
                <p>{point.body}</p>
              </Reveal>
            ))}
          </TechFrame>
        </div>
      </section>

      <section className="section section--principal">
        <div className="shell">
          <TechFrame>
            <Reveal className="principal-card" mode="clip">
              <div className="principal-card__media">
                <Image
                  src="/images/hunde-abebe.png"
                  alt={dict.about.photoAlt}
                  width={640}
                  height={800}
                  className="principal-card__image"
                />
              </div>
              <div className="principal-card__copy">
                <p className="section__eyebrow">{dict.home.principalEyebrow}</p>
                <h2 className="principal-card__name">{dict.home.principalName}</h2>
                <p className="principal-card__role">{dict.home.principalRole}</p>
                <p className="section__lead">{dict.home.principalBody}</p>
                <div className="principal-card__actions">
                  <Magnetic>
                    <Link href={`/${locale}/about`} className="btn">
                      {dict.home.principalCta}
                    </Link>
                  </Magnetic>
                  <Magnetic strength={12}>
                    <Link href={`/${locale}/contact`} className="btn btn--ghost">
                      {dict.common.ctaPrimary}
                    </Link>
                  </Magnetic>
                </div>
              </div>
            </Reveal>
          </TechFrame>
        </div>
      </section>

      <section className="section oregon-static" aria-label={dict.home.oregonScrollTitle}>
        <div className="shell">
          <Reveal>
            <p className="section__eyebrow">{dict.home.oregonScrollEyebrow}</p>
            <h2 className="section__title">{dict.home.oregonScrollTitle}</h2>
          </Reveal>
          <div className="oregon-static__grid oregon-static__grid--three">
            {dict.home.oregonScroll.map((item, index) => (
              <Reveal
                key={item.title}
                as="article"
                className="oregon-static__item"
                delay={index * 0.08}
                mode="clip"
              >
                <figure className="oregon-static__media">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                    quality={90}
                    className="oregon-static__image"
                    style={{ objectFit: "cover", objectPosition: "center" }}
                  />
                </figure>
                <p className="oregon-static__kicker">{item.number}</p>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ExpandImage
        src="/images/oregon-expand.jpg"
        alt={dict.home.expandAlt}
        eyebrow={dict.home.expandEyebrow}
        title={dict.home.expandTitle}
        body={dict.home.expandBody}
      />

      <section className="section">
        <div className="shell">
          <Reveal>
            <h2 className="section__title">{dict.home.clarityTitle}</h2>
            <p className="section__lead">{dict.home.clarityLead}</p>
          </Reveal>
          <TechFrame className="clarity-grid">
            <Reveal className="clarity-panel" delay={0.06}>
              <h3>{dict.home.clarityDoTitle}</h3>
              <ul>
                {dict.home.clarityDo.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal className="clarity-panel clarity-panel--muted" delay={0.12}>
              <h3>{dict.home.clarityDontTitle}</h3>
              <ul>
                {dict.home.clarityDont.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          </TechFrame>
        </div>
      </section>

      <section className="section--tight">
        <div className="shell">
          <TechFrame className="bridge-frame">
            <Reveal className="bridge">
              <h2>{dict.home.bridgeTitle}</h2>
              <p>{dict.home.bridgeBody}</p>
              <div className="bridge__actions">
                <Magnetic>
                  <Link href={`/${locale}/about`} className="btn">
                    {dict.nav.about}
                  </Link>
                </Magnetic>
                <ShareWhatsApp
                  label={dict.common.shareWhatsApp}
                  text={`${dict.common.company}: ${dict.meta.description}`}
                  path={`/${locale}`}
                  className="btn btn--ghost"
                />
              </div>
            </Reveal>
          </TechFrame>
        </div>
      </section>
    </>
  );
}
