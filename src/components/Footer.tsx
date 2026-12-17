import Link from "next/link";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/config";
import { CONTACT } from "@/lib/contact";
import { ShareWhatsApp } from "./ShareWhatsApp";

type FooterProps = {
  locale: Locale;
  dict: Dictionary;
};

export function Footer({ locale, dict }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <p className="site-footer__name">{dict.common.company}</p>
          <p className="site-footer__tagline">{dict.footer.tagline}</p>
          <ShareWhatsApp
            label={dict.common.shareWhatsApp}
            text={`${dict.common.company} — ${dict.meta.description}`}
            path={`/${locale}`}
          />
        </div>

        <div className="site-footer__cols">
          <div>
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
          <div>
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
            </ul>
          </div>
        </div>
      </div>
      <div className="site-footer__bottom">
        <p className="site-footer__disclaimer">{dict.footer.disclaimer}</p>
        <p>
          © {new Date().getFullYear()} {dict.common.company}. {dict.footer.rights}
        </p>
      </div>
    </footer>
  );
}
