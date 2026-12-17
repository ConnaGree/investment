"use client";

import { FormEvent, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { CONTACT } from "@/lib/contact";

type ContactFormProps = {
  dict: Dictionary["contact"];
};

export function ContactForm({ dict }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const phone = String(form.get("phone") ?? "").trim();
    const message = String(form.get("message") ?? "").trim();

    const subject = encodeURIComponent(`Meeting request — ${name || "Blue Nile Pacific Partners"}`);
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone / WhatsApp: ${phone}`,
        "",
        message,
      ].join("\n"),
    );

    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div className="form-success" role="status">
        <h3>{dict.successTitle}</h3>
        <p>{dict.successBody}</p>
        <div className="form-success__actions">
          <a className="btn" href={`mailto:${CONTACT.email}`}>
            {dict.emailValue}
          </a>
          <a
            className="btn btn--ghost"
            href={CONTACT.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <form className="contact-form" onSubmit={onSubmit}>
      <label>
        <span>{dict.name}</span>
        <input name="name" type="text" autoComplete="name" required />
      </label>
      <label>
        <span>{dict.email}</span>
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        <span>{dict.phone}</span>
        <input name="phone" type="tel" autoComplete="tel" />
      </label>
      <label>
        <span>{dict.message}</span>
        <textarea name="message" rows={5} placeholder={dict.messagePlaceholder} required />
      </label>
      <button type="submit" className="btn">
        {dict.submit}
      </button>
    </form>
  );
}
