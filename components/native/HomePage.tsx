import { siteConfig } from "@/lib/site-config";
import { loadPageContent } from "@/lib/content-loader";
import { uiStringsFor } from "@/lib/ui-strings";
import { Section, Points, Cards, Closing } from "@/components/Layout";
import { DictationTool } from "./DictationTool";
import { SiteChrome } from "@/components/site/SiteChrome";
import { renderCopy } from "@/lib/copy-markup";

type Content = Awaited<ReturnType<typeof loadPageContent>>;

export default async function HomePage() {
  const content = await loadPageContent("home", siteConfig.routes[0]);
  const s = uiStringsFor("en");
  const strings = {
    mic: s.dictMic,
    micListening: s.dictMicListening,
    micStop: s.dictMicStop,
    micStarting: s.dictMicStarting,
    statusIdle: s.dictStatusIdle,
    statusListening: s.dictStatusListening,
    statusProcessing: s.dictStatusProcessing,
    statusSuccess: s.dictStatusSuccess,
    statusError: s.dictStatusError,
    statusDenied: s.dictStatusDenied,
    statusUnsupported: s.dictStatusUnsupported,
    outputLabel: s.dictOutputLabel,
    outputPlaceholder: s.dictOutputPlaceholder,
    copy: s.dictCopy,
    copied: s.dictCopied,
    copyAgain: s.dictCopyAgain,
    clear: s.dictClear,
    hint: s.dictHint,
  };

  return (
    <SiteChrome>
      <div className="home-shell">
        <section className="home-hero">
          <h1 className="home-h1">{content.h1}</h1>
          <p className="home-lede">{renderCopy(content.heroText)}</p>
        </section>

        <section className="home-tool" aria-label={s.dictToolLabel}>
          <DictationTool strings={strings} />
        </section>

        <section className="home-actions">
          <a className="home-action-link" href="/transcribe/">
            {content.ctas.find((c) => !c.primary)?.label ?? "Transcribe a file"}
          </a>
        </section>

        {content.sections.map((sec) => (
          <Section key={sec.id} id={sec.id} title={sec.title}>
            {sec.body ? <div className="home-section-body">{renderCopy(sec.body)}</div> : null}
            {sec.steps ? (
              <Points items={sec.steps.map((st) => ({ title: st.title, text: st.body }))} />
            ) : null}
            {sec.items ? (
              <Cards>
                {sec.items.map((it) => (
                  <article key={it.title} className="home-card">
                    <h3 className="home-card-title">{it.title}</h3>
                    <div className="home-card-body">{renderCopy(it.body)}</div>
                  </article>
                ))}
              </Cards>
            ) : null}
          </Section>
        ))}

        <Closing
          id="start-here"
          title={content.sections.find((x) => x.id === "start-here")?.title ?? "Start dictating"}
          line={renderCopy(content.sections.find((x) => x.id === "start-here")?.body ?? "")}
          action={<a className="ss-closing-link" href="#main">{content.ctas.find((c) => c.primary)?.label ?? "Start dictating"}</a>}
        />

        {content.faq && content.faq.length > 0 && (
          <section className="home-faq">
            <h2 className="home-faq-title">{s.faqTitle}</h2>
            <dl className="home-faq-list">
              {content.faq.map((item) => (
                <div key={item.question} className="home-faq-item">
                  <dt className="home-faq-q">{item.question}</dt>
                  <dd className="home-faq-a">{renderCopy(item.answer)}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </div>
    </SiteChrome>
  );
}
