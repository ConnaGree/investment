"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type CSSProperties } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/config";
import { CONTACT } from "@/lib/contact";
import { LanguageSwitcher } from "./LanguageSwitcher";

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

  const isActive = (href: string) => {
    if (href === `/${locale}`) return pathname === href;
    return pathname.startsWith(href);
  };

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    document.body.style.overflow = open ? "hidden" : "";

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    if (open) window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.classList.remove("menu-open");
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header className={open ? "site-header is-menu-open" : "site-header"}>
        <div className="site-header__inner">
          <Link href={`/${locale}`} className="brand" onClick={() => setOpen(false)}>
            <span className="brand__mark" aria-hidden="true" />
            <span className="brand__text">
              <span className="brand__name">Blue Nile</span>
              <span className="brand__sub">Pacific Partners</span>
            </span>
          </Link>

          <nav className="primary-nav" aria-label="Primary">
            <ul className="primary-nav__list">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={isActive(link.href) ? "is-active" : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={`/${locale}/contact`} className="btn btn--small primary-nav__cta">
              {dict.common.ctaPrimary}
            </Link>
          </nav>

          <div className="site-header__end">
            <LanguageSwitcher locale={locale} />
            <button
              type="button"
              className={open ? "nav-toggle is-open" : "nav-toggle"}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">{open ? "Close menu" : "Menu"}</span>
              <span className={open ? "nav-toggle__bars is-open" : "nav-toggle__bars"} />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={open ? "mobile-menu is-open" : "mobile-menu"}
        aria-hidden={!open}
      >
        <div className="mobile-menu__panel">
          <p className="mobile-menu__eyebrow">{dict.footer.explore}</p>
          <nav aria-label="Mobile">
            <ul className="mobile-menu__list">
              {links.map((link, index) => (
                <li key={link.href} style={{ "--nav-i": index } as CSSProperties}>
                  <Link
                    href={link.href}
                    className={isActive(link.href) ? "is-active" : undefined}
                    onClick={() => setOpen(false)}
                    tabIndex={open ? undefined : -1}
                  >
                    <span className="mobile-menu__index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mobile-menu__footer">
            <Link
              href={`/${locale}/contact`}
              className="btn mobile-menu__cta"
              onClick={() => setOpen(false)}
              tabIndex={open ? undefined : -1}
            >
              {dict.common.ctaPrimary}
            </Link>
            <div className="mobile-menu__contact">
              <a href={`mailto:${CONTACT.email}`} tabIndex={open ? undefined : -1}>
                {CONTACT.email}
              </a>
              <a href={`tel:${CONTACT.phone}`} tabIndex={open ? undefined : -1}>
                {CONTACT.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
