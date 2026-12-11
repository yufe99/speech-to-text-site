import { SiteChrome } from "@/components/site/SiteChrome";
import { renderCopy } from "@/lib/copy-markup";
import { uiStringsFor } from "@/lib/ui-strings";

type Content = {
  title?: string;
  description?: string;
  h1: string;
  heroText: string;
  ctas: { label: string; href: string; primary?: boolean; product?: string }[];
  sections: {
    id: string;
    title: string;
    body: string;
    items?: { title: string; body: string }[];
    table?: {
      caption?: string;
      columns: string[];
      rows: { cells: string[] }[];
      lastCheckedAt?: string;
    };
  }[];
  faq?: { question: string; answer: string }[];
};

const TIER_BY_ITEM: Record<string, string> = {
  "Pro — for regular file transcription": "pro",
  "Pro yearly — the same plan, billed once": "pro-yearly",
  "Studio — for heavy monthly volume": "studio",
  "Studio yearly — heavy volume, billed once": "studio-yearly",
  "120-Minute Pass — for one project this month": "120-minute-pass",
};

export default function PricingPage({ content }: { content: Content }) {
  const s = uiStringsFor("en");
  const plansSection = content.sections.find((s2) => s2.id === "plans");
  const comparison = content.sections.find((s2) => s2.id === "comparison");

  return (
    <SiteChrome>
      <div className="pricing-shell">
        <header className="pricing-hero">
          <h1 className="pricing-h1">{content.h1}</h1>
          <p className="pricing-lede">{renderCopy(content.heroText)}</p>
        </header>

        {plansSection ? (
          <section className="pricing-plans" id={plansSection.id}>
            <h2>{plansSection.title}</h2>
            <p className="pricing-plans-body">{plansSection.body}</p>
            <div className="pricing-cards">
              {plansSection.items?.map((item) => {
                const tierId = TIER_BY_ITEM[item.title];
                const isFree = item.title.startsWith("Free");
                return (
                  <div key={item.title} className={`pricing-card${isFree ? " is-free" : ""}`}>
                    <h3>{item.title}</h3>
                    <p>{renderCopy(item.body)}</p>
                    {isFree ? (
                      <a className="pricing-card-link" href="/">
                        {s.pricingFreeCta}
                      </a>
                    ) : tierId ? (
                      <p className="pricing-card-paused">{s.pricingPaused}</p>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </section>
        ) : null}

        {comparison && comparison.table ? (
          <section className="pricing-comparison" id={comparison.id}>
            <h2>{comparison.title}</h2>
            <p className="pricing-comparison-body">{comparison.body}</p>
            <table className="pricing-table">
              <caption>{comparison.table.caption}</caption>
              <thead>
                <tr>
                  {comparison.table.columns.map((col) => (
                    <th key={col} scope="col">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.table.rows.map((row, i) => (
                  <tr key={i}>
                    {row.cells.map((cell, j) => (
                      <td key={j}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {comparison.table.lastCheckedAt ? (
              <p className="pricing-table-date">
                {s.lastChecked} <time dateTime={comparison.table.lastCheckedAt}>{comparison.table.lastCheckedAt}</time>.
              </p>
            ) : null}
          </section>
        ) : null}

        {content.sections
          .filter((s) => s.id !== "plans" && s.id !== "comparison")
          .map((sec) => (
            <section key={sec.id} className="pricing-section">
              <h2>{sec.title}</h2>
              <div className="pricing-body">{renderCopy(sec.body)}</div>
            </section>
          ))}

        {(content.faq?.length ?? 0) > 0 ? (
          <section className="pricing-faq">
            <h2>{s.pricingFaqTitle}</h2>
            <div className="pricing-faq-list">
              {(content.faq ?? []).map((item) => (
                <details key={item.question} className="pricing-faq-item">
                  <summary>{item.question}</summary>
                  <p>{renderCopy(item.answer)}</p>
                </details>
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </SiteChrome>
  );
}
