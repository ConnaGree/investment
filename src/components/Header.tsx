"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/config";

type HeaderProps = {
  locale: Locale;
  dict: Dictionary;
};

export function Header({ locale, dict }: HeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/opportunities`, label: dict.nav.opportunities },
    { href: `/${locale}/how-it-works`, label: dict.nav.howItWorks },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  const otherLocale = dict.nav.languageCode as Locale;
  const switchedPath = pathname.replace(`/${locale}`, `/${otherLocale}`) || `/${otherLocale}`;

  const isActive = (href: string) => {
    if (href === `/${locale}`) return pathname === href;
    return pathname.startsWith(href);
  };

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href={`/${locale}`} className="brand" onClick={() => setOpen(false)}>
          <span className="brand__mark" aria-hidden="true" />
          <span className="brand__text">
            <span className="brand__name">Blue Nile</span>
            <span className="brand__sub">Pacific Partners</span>
          </span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Menu</span>
          <span className={open ? "nav-toggle__bars is-open" : "nav-toggle__bars"} />
        </button>

        <nav
          id="primary-nav"
          className={open ? "primary-nav is-open" : "primary-nav"}
          aria-label="Primary"
        >
          <ul className="primary-nav__list">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={isActive(link.href) ? "is-active" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="primary-nav__actions">
            <Link
              href={switchedPath}
              className="lang-switch"
              hrefLang={otherLocale}
              onClick={() => setOpen(false)}
            >
              {dict.nav.language}
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="btn btn--small"
              onClick={() => setOpen(false)}
            >
              {dict.common.ctaPrimary}
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
