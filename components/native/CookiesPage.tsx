import { Section } from "@/components/Layout";
import { SiteChrome } from "@/components/site/SiteChrome";
import { renderCopy } from "@/lib/copy-markup";

type Content = {
  title?: string;
  description?: string;
  h1: string;
  heroText: string;
  ctas: { label: string; href: string }[];
  sections: { id: string; title: string; body: string }[];
};

export default function CookiesPage({ content }: { content: Content }) {
  return (
    <SiteChrome>
      <div className="legal-shell">
        <header className="legal-hero">
          <p className="legal-eyebrow">Policy</p>
          <h1 className="legal-h1">{content.h1}</h1>
          <p className="legal-lede">{renderCopy(content.heroText)}</p>
        </header>

        {content.sections.map((sec) => (
          <Section key={sec.id} id={sec.id} title={sec.title}>
            <div className="legal-body">{renderCopy(sec.body)}</div>
          </Section>
        ))}

        <footer className="legal-foot">
          Last updated 2026-12-11. Practices change only after this page is updated.
        </footer>
      </div>
    </SiteChrome>
  );
}
