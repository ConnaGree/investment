"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";

const languages: { code: Locale; label: string; native: string }[] = [
  { code: "en", label: "English", native: "English" },
  { code: "am", label: "Amharic", native: "አማርኛ" },
];

type LanguageSwitcherProps = {
  locale: Locale;
};

export function LanguageSwitcher({ locale }: LanguageSwitcherProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const current = languages.find((lang) => lang.code === locale) ?? languages[0];

  function pathFor(next: Locale) {
    return pathname.replace(`/${locale}`, `/${next}`) || `/${next}`;
  }

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className={open ? "lang-picker is-open" : "lang-picker"} ref={rootRef}>
      <button
        type="button"
        className="lang-picker__trigger"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="lang-picker__code" aria-hidden="true">
          {locale.toUpperCase()}
        </span>
        <span className="lang-picker__label">{current.native}</span>
        <span className="lang-picker__chevron" aria-hidden="true" />
      </button>

      {open ? (
        <div className="lang-picker__popup" role="listbox" id={menuId} aria-label="Language">
          <p className="lang-picker__heading">{locale === "am" ? "ቋንቋ" : "Language"}</p>
          <ul className="lang-picker__list">
            {languages.map((lang) => {
              const active = lang.code === locale;
              return (
                <li key={lang.code} role="option" aria-selected={active}>
                  <Link
                    href={pathFor(lang.code)}
                    hrefLang={lang.code}
                    className={active ? "lang-picker__option is-active" : "lang-picker__option"}
                    onClick={() => setOpen(false)}
                  >
                    <span className="lang-picker__option-code">{lang.code.toUpperCase()}</span>
                    <span className="lang-picker__option-text">
                      <strong>{lang.native}</strong>
                      <small>{lang.label}</small>
                    </span>
                    {active ? <span className="lang-picker__check" aria-hidden="true" /> : null}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
