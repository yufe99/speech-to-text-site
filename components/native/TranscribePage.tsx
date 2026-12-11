import { siteConfig } from "@/lib/site-config";
import { loadPageContent } from "@/lib/content-loader";
import { uiStringsFor } from "@/lib/ui-strings";
import { Section, Points, Cards, Closing } from "@/components/Layout";
import { FileTranscribeTool } from "./FileTranscribeTool";
import { SiteChrome } from "@/components/site/SiteChrome";
import { renderCopy } from "@/lib/copy-markup";

type Content = Awaited<ReturnType<typeof loadPageContent>>;

export default async function TranscribePage() {
  const content = await loadPageContent("transcribe", siteConfig.routes[1]);
  const s = uiStringsFor("en");
  const strings = {
    toolLabel: s.transcribeToolLabel,
    chooseFile: s.transcribeChooseFile,
    dropHint: s.transcribeDropHint,
    fileRowLabel: s.transcribeFileRow,
    moreOptions: s.transcribeMoreOptions,
    retainLabel: s.transcribeRetainLabel,
    retain7days: s.transcribeRetain7days,
    retainDelete: s.transcribeRetainDelete,
    retainNote7days: s.transcribeRetainNote7days,
    retainNoteDelete: s.transcribeRetainNoteDelete,
    start: s.transcribeStart,
    startNotReady: s.transcribeStartNotReady,
    working: s.transcribeWorking,
    paidState: s.transcribePaidState,
    paidPlans: s.transcribePaidPlans,
    notConnected: s.transcribeNotConnected,
    jobFailed: s.transcribeJobFailed,
    timeout: s.transcribeTimeout,
    network: s.transcribeNetwork,
    resultLabel: s.transcribeResultLabel,
    downloadTxt: s.transcribeDownloadTxt,
    again: s.transcribeAgain,
    progressLabel: s.transcribeProgressLabel,
    signIn: s.transcribeSignIn,
    allowance: s.transcribeAllowance,
  };

  return (
    <SiteChrome>
      <div className="transcribe-shell">
        <header className="transcribe-hero">
          <h1 className="transcribe-h1">{content.h1}</h1>
          <p className="transcribe-lede">{renderCopy(content.heroText)}</p>
          <div className="transcribe-ctas">
            {content.ctas.map((cta) => (
              <a key={cta.label} href={cta.href} className={cta.primary ? "cta-primary" : "cta-quiet"}>
                {cta.label}
              </a>
            ))}
          </div>
        </header>

        <section className="transcribe-tool" id="transcribe-tool" aria-label={strings.toolLabel}>
          <FileTranscribeTool strings={strings} />
        </section>

        {content.sections.map((sec) => (
          <Section key={sec.id} id={sec.id} title={sec.title}>
            {sec.body ? <div className="transcribe-section-body">{renderCopy(sec.body)}</div> : null}
            {sec.steps ? (
              <Points items={sec.steps.map((st) => ({ title: st.title, text: st.body }))} />
            ) : null}
            {sec.items ? (
              <Cards>
                {sec.items.map((it) => (
                  <article key={it.title} className="transcribe-card">
                    <h3 className="transcribe-card-title">{it.title}</h3>
                    <div className="transcribe-card-body">{renderCopy(it.body)}</div>
                  </article>
                ))}
              </Cards>
            ) : null}
          </Section>
        ))}

        <Closing
          id="transcribe-again"
          title={content.sections.find((x) => x.id === "start-here")?.title ?? "Transcribe a file now"}
          line={renderCopy(content.sections.find((x) => x.id === "start-here")?.body ?? "")}
          action={<a className="ss-closing-link" href="#transcribe-tool">{content.ctas.find((c) => c.primary)?.label ?? "Transcribe a file now"}</a>}
        />

        {content.faq && content.faq.length > 0 && (
          <section className="transcribe-faq">
            <h2 className="transcribe-faq-title">{s.faqTitle}</h2>
            <dl className="transcribe-faq-list">
              {content.faq.map((item) => (
                <div key={item.question} className="transcribe-faq-item">
                  <dt className="transcribe-faq-q">{item.question}</dt>
                  <dd className="transcribe-faq-a">{renderCopy(item.answer)}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </div>
    </SiteChrome>
  );
}
