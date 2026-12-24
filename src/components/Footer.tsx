import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/config";
import { CONTACT } from "@/lib/contact";
import { LEGAL_PARTNER } from "@/lib/partner";
import { ShareWhatsApp } from "./ShareWhatsApp";

type FooterProps = {
  locale: Locale;
  dict: Dictionary;
};

export function Footer({ locale, dict }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="site-footer__stage">
        <Image
          src="/images/footer.jpg"
          alt=""
          fill
          sizes="100vw"
          quality={90}
          className="site-footer__image site-footer__image--full"
          priority={false}
        />
        <Image
          src="/images/footer-photo.jpg"
          alt=""
          fill
          sizes="100vw"
          quality={90}
          className="site-footer__image site-footer__image--photo"
          priority={false}
        />
        <div className="site-footer__veil" aria-hidden="true" />

        <div className="site-footer__top">
          <div className="site-footer__nav">
            <p className="site-footer__label">{dict.footer.explore}</p>
            <ul>
              <li>
                <Link href={`/${locale}/about`}>{dict.nav.about}</Link>
              </li>
              <li>
                <Link href={`/${locale}/opportunities`}>{dict.nav.opportunities}</Link>
              </li>
              <li>
                <Link href={`/${locale}/how-it-works`}>{dict.nav.howItWorks}</Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`}>{dict.nav.contact}</Link>
              </li>
            </ul>
          </div>

          <div className="site-footer__nav">
            <p className="site-footer__label">{dict.contact.directTitle}</p>
            <ul>
              <li>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </li>
              <li>
                <a href={`tel:${CONTACT.phone}`}>{CONTACT.phoneDisplay}</a>
              </li>
              <li>
                <a href={CONTACT.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </li>
              <li>
                <ShareWhatsApp
                  label={dict.common.shareWhatsApp}
                  text={`${dict.common.company}: ${dict.meta.description}`}
                  path={`/${locale}`}
                  className="site-footer__share"
                />
              </li>
              <li>
                <a href={LEGAL_PARTNER.url} target="_blank" rel="noopener noreferrer">
                  {dict.footer.partnerLabel}: {LEGAL_PARTNER.displayUrl}
                </a>
              </li>
            </ul>
          </div>

          <p className="site-footer__hero-line">
            {dict.footer.heroLine.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
        </div>

        <div className="site-footer__wordmark" aria-hidden="true">
          <Image
            src="/images/blue-nile-wordmark.svg"
            alt=""
            width={2377}
            height={303}
            unoptimized
            className="site-footer__wordmark-image"
          />
        </div>
      </div>

      <div className="site-footer__legal">
        <p className="site-footer__disclaimer">{dict.footer.disclaimer}</p>
        <p>
          © 2026 {dict.common.company}. {dict.footer.rights}
        </p>
      </div>
    </footer>
  );
}
