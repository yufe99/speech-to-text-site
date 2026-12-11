"use client";

import { useState } from "react";
import { SiteChrome } from "@/components/site/SiteChrome";
import { Field } from "@/components/Layout";
import { renderCopy } from "@/lib/copy-markup";
import { uiStringsFor } from "@/lib/ui-strings";

type Content = {
  title?: string;
  description?: string;
  h1: string;
  heroText: string;
  ctas: { label: string; href: string }[];
  sections: { id: string; title: string; body: string; items?: { title: string; body: string }[] }[];
};

export default function ContactPage({ content }: { content: Content }) {
  const s = uiStringsFor("en");
  const [status, setStatus] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);
    try {
      const form = e.currentTarget as HTMLFormElement;
      const fd = new FormData(form);
      const res = await fetch("/api/_site/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name") ?? "",
          email: fd.get("email") ?? "",
          message: fd.get("message") ?? "",
        }),
      });
      setStatus(res.ok ? s.contactSaved : s.contactError);
    } catch {
      setStatus(s.contactError);
    }
    setSending(false);
  };

  return (
    <SiteChrome>
      <div className="contact-shell">
        <header className="contact-hero">
          <h1 className="contact-h1">{content.h1}</h1>
          <p className="contact-lede">{renderCopy(content.heroText)}</p>
        </header>

        <section className="contact-section">
          <h2>Send a message</h2>
          <p className="contact-body">
            Use the form to reach the people behind Speech to Text — questions about a transcript, an
            account, or a plan all go through it.
          </p>
          <form className="contact-form" data-shipsite-contact onSubmit={onSubmit}>
            <Field label={s.contactNameLabel} htmlFor="contact-name">
              <input
                id="contact-name"
                name="name"
                type="text"
                className="contact-input"
                placeholder={s.contactNamePlaceholder}
              />
            </Field>
            <Field label={s.contactEmailLabel} htmlFor="contact-email">
              <input
                id="contact-email"
                name="email"
                type="email"
                className="contact-input"
                placeholder={s.contactEmailPlaceholder}
                required
              />
            </Field>
            <Field label={s.contactMessageLabel} htmlFor="contact-message">
              <textarea
                id="contact-message"
                name="message"
                className="contact-input contact-textarea"
                rows={6}
                placeholder={s.contactMessagePlaceholder}
                required
              />
            </Field>
            <button type="submit" className="contact-submit" disabled={sending}>
              {sending ? s.contactSending : s.contactSubmit}
            </button>
            <p data-shipsite-status role="status" aria-live="polite">
              {status ?? s.contactStatusRole}
            </p>
          </form>
        </section>

        {content.sections.map((sec) => (
          <section key={sec.id} className="contact-section">
            <h2>{sec.title}</h2>
            <div className="contact-body">{renderCopy(sec.body)}</div>
          </section>
        ))}
      </div>
    </SiteChrome>
  );
}
