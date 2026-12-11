// Speech to Text's own stylesheet — the design's palette, type steps, radius,
// imagery treatment and motion, written once and composed onto the layout kit.
// The platform's frame.css holds the page's lines and the spacing/type scale;
// this sheet holds every look.

export const recipeStyles = `
:root {
  --background: #f6f5f1;
  --surface: #ffffff;
  --text: #1a1916;
  --accent: #c0392b;
  --accent-pressed: #8e2a20;
  --accent-hover: #a93226;
  --on-accent: #ffffff;
  --secondary: #6b675f;
  --line: #d9d4c8;
  --radius: 10px;
  --radius-control: 6px;
  --font-display: "Big Shoulders Display", "Arial Narrow", sans-serif;
  --font-body: "Public Sans", system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, monospace;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  background: var(--background);
  color: var(--text);
  font-family: var(--font-body);
  font-size: 17px;
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
}
h1, h2, h3, h4 { font-family: var(--font-display); font-weight: 700; color: var(--text); margin: 0; text-wrap: balance; }
h1 { font-size: clamp(2.4rem, 5.5vw, 3.6rem); line-height: 1.02; letter-spacing: 0.005em; }
h2 { font-size: clamp(1.6rem, 3vw, 2.1rem); line-height: 1.08; }
h3 { font-size: 1.15rem; line-height: 1.25; }
p { margin: 0 0 1em; max-width: 68ch; }
a { color: var(--accent); }
img, svg { display: block; max-width: 100%; }
:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; border-radius: 2px; }
::selection { background: var(--accent); color: var(--on-accent); }

.ss-container { width: 100%; max-width: 1080px; margin: 0 auto; padding-inline: clamp(16px, 4vw, 32px); }
.ss-mono { font-family: var(--font-mono); font-size: 0.82rem; letter-spacing: 0.02em; }
.ss-lead { font-size: clamp(1.05rem, 2vw, 1.2rem); color: var(--secondary); max-width: 56ch; }
.ss-sr-only { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }

/* ---------- header ---------- */
.ss-header { border-bottom: 1px solid var(--line); background: var(--background); position: sticky; top: 0; z-index: 40; }
.ss-header-inner { display: flex; align-items: center; gap: 20px; min-height: 64px; }
.ss-brand { display: inline-flex; align-items: center; gap: 10px; text-decoration: none; color: var(--text); font-family: var(--font-display); font-weight: 700; font-size: 1.3rem; letter-spacing: 0.02em; text-transform: uppercase; }
.ss-brand-mark { width: 26px; height: 26px; flex: none; }
.ss-nav { display: flex; gap: 4px; margin-left: 8px; }
.ss-nav a {
  display: inline-block; padding: 10px 12px; border-radius: var(--radius-control);
  text-decoration: none; color: var(--text); font-weight: 600; font-size: 0.95rem;
}
.ss-nav a:hover { background: rgba(192, 57, 43, 0.08); color: var(--accent); }
.ss-nav a[aria-current="page"] { color: var(--accent); box-shadow: inset 0 -2px 0 var(--accent); }
.ss-header-right { margin-left: auto; display: flex; align-items: center; gap: 12px; }
.ss-menu-btn {
  display: none; width: 44px; height: 44px; border: 1px solid var(--line); border-radius: var(--radius-control);
  background: var(--surface); color: var(--text); cursor: pointer; align-items: center; justify-content: center;
}
.ss-menu-btn span { display: block; width: 18px; height: 2px; background: var(--text); position: relative; }
.ss-menu-btn span::before, .ss-menu-btn span::after { content: ""; position: absolute; left: 0; width: 18px; height: 2px; background: var(--text); }
.ss-menu-btn span::before { top: -6px; } .ss-menu-btn span::after { top: 6px; }
.ss-menu-btn:hover { border-color: var(--accent); color: var(--accent); }
.ss-menu-btn[aria-expanded="true"] span { background: transparent; }
.ss-menu-btn[aria-expanded="true"] span::before { transform: translateY(6px) rotate(45deg); }
.ss-menu-btn[aria-expanded="true"] span::after { transform: translateY(-6px) rotate(-45deg); }

.ss-drawer { border-top: 1px solid var(--line); background: var(--surface); box-shadow: 0 18px 40px rgba(28, 26, 23, 0.14); }
.ss-drawer-inner { padding: 12px clamp(16px, 4vw, 32px) 20px; display: grid; gap: 4px; }
.ss-drawer a { display: block; padding: 12px 8px; text-decoration: none; color: var(--text); font-weight: 600; border-bottom: 1px solid var(--line); }
.ss-drawer a:last-of-type { border-bottom: 0; }
.ss-drawer a:hover { color: var(--accent); }
.ss-drawer .ss-drawer-label { font-size: 0.78rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--secondary); padding: 12px 8px 4px; }

@media (max-width: 719px) {
  .ss-nav { display: none; }
  .ss-menu-btn { display: inline-flex; }
}

/* ---------- preview notice ---------- */
.ss-preview { background: var(--accent); color: var(--on-accent); text-align: center; font-size: 0.85rem; padding: 6px 12px; font-weight: 600; }

/* ---------- tool frame ---------- */
.ss-tool {
  background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius);
  padding: clamp(20px, 4vw, 36px); box-shadow: 0 1px 0 rgba(28, 26, 23, 0.04);
}
.ss-tool-head { display: flex; align-items: baseline; justify-content: space-between; gap: 16px; margin-bottom: 20px; }
.ss-tool-title { font-family: var(--font-display); font-weight: 700; font-size: 1.5rem; margin: 0; }
.ss-tool-hint { color: var(--secondary); font-size: 0.9rem; margin: 0; }

/* mic (free dictation) */
.ss-mic-row { display: flex; align-items: center; gap: 20px; flex-wrap: wrap; }
.ss-mic {
  flex: none; width: 104px; height: 104px; border-radius: 999px; border: 0; cursor: pointer;
  background: var(--accent); color: var(--on-accent);
  display: grid; place-items: center; transition: background 120ms ease, transform 120ms ease;
}
.ss-mic:hover { background: var(--accent-hover); }
.ss-mic:active { background: var(--accent-pressed); transform: scale(0.97); }
.ss-mic[disabled], .ss-mic[aria-disabled="true"] { background: rgba(192, 57, 43, 0.35); color: rgba(255, 255, 255, 0.9); cursor: not-allowed; }
.ss-mic svg { width: 40px; height: 40px; }
.ss-mic-state { font-weight: 700; font-size: 0.95rem; }
.ss-mic-hint { color: var(--secondary); font-size: 0.9rem; margin: 8px 0 0; max-width: 34ch; }

/* record light — the signature move */
.ss-record-light {
  flex: none; width: 12px; height: 12px; border-radius: 999px; background: var(--line);
  align-self: flex-start; margin-top: 6px;
}
.ss-record-light.is-live { background: var(--accent); animation: ss-pulse 1s ease-in-out infinite; }
.ss-record-light.is-answered { background: var(--accent); }
@keyframes ss-pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.45; transform: scale(0.82); } }

/* transcript output */
.ss-output {
  width: 100%; min-height: 210px; background: var(--background); color: var(--text);
  border: 1px solid var(--line); border-radius: var(--radius-control); padding: 14px 16px;
  font-family: var(--font-body); font-size: 1rem; line-height: 1.6; resize: vertical;
}
.ss-output:focus { outline: 3px solid var(--accent); outline-offset: 1px; border-color: var(--accent); }
.ss-output::placeholder { color: var(--secondary); }
.ss-output.ss-output-empty { color: var(--secondary); }
.ss-output-toolbar { display: flex; align-items: center; gap: 12px; margin-top: 14px; flex-wrap: wrap; }
.ss-word-count { color: var(--secondary); font-size: 0.85rem; }

/* buttons */
.ss-primary {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  min-height: 48px; padding: 10px 22px; border: 0; border-radius: var(--radius-control);
  background: var(--accent); color: var(--on-accent); font: inherit; font-weight: 700; font-size: 1rem;
  cursor: pointer; text-decoration: none; transition: background 120ms ease;
}
.ss-primary:hover { background: var(--accent-hover); }
.ss-primary:active { background: var(--accent-pressed); }
.ss-primary[disabled], .ss-primary[aria-disabled="true"] {
  background: rgba(192, 57, 43, 0.32); color: rgba(255, 255, 255, 0.92); cursor: not-allowed;
}
.ss-quiet {
  background: none; border: 0; padding: 10px 4px; color: var(--accent); font: inherit;
  font-weight: 600; text-decoration: underline; cursor: pointer; border-radius: var(--radius-control);
}
.ss-quiet:hover { color: var(--accent-hover); }
.ss-quiet[disabled] { color: var(--secondary); text-decoration: none; cursor: not-allowed; }
.ss-linkline { display: inline-block; margin-top: 18px; font-weight: 600; }

/* more options disclosure */
.ss-more { margin-top: 18px; border-top: 1px solid var(--line); padding-top: 14px; }
.ss-more summary {
  cursor: pointer; color: var(--secondary); font-weight: 600; font-size: 0.9rem;
  text-decoration: underline; list-style: none; display: inline-block; padding: 4px 0;
}
.ss-more summary::-webkit-details-marker { display: none; }
.ss-more summary::after { content: " —"; color: var(--secondary); }
.ss-more[open] summary::after { content: ""; }
.ss-more-fields { display: grid; gap: 12px; margin-top: 14px; }

/* fields */
.ss-field { display: grid; gap: 6px; }
.ss-field > span, .ss-label { font-size: 0.9rem; font-weight: 600; color: var(--text); }
.ss-input, .ss-select, .ss-textarea {
  width: 100%; background: var(--surface); color: var(--text);
  border: 1px solid var(--line); border-radius: var(--radius-control);
  padding: 10px 12px; font: inherit; font-size: 1rem;
}
.ss-input:hover, .ss-select:hover, .ss-textarea:hover { border-color: var(--secondary); }
.ss-input:focus, .ss-select:focus, .ss-textarea:focus { outline: 3px solid var(--accent); outline-offset: 1px; border-color: var(--accent); }
.ss-select {
  appearance: none; -webkit-appearance: none; cursor: pointer; padding-right: 36px;
  background-image: url("data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%236b675f' stroke-width='2'/%3E%3C/svg%3E");
  background-repeat: no-repeat; background-position: right 12px center;
}
.ss-textarea { min-height: 130px; resize: vertical; line-height: 1.55; }
.ss-retain-note { color: var(--secondary); font-size: 0.85rem; margin: 0; }

/* error state — next to the control that caused it */
.ss-error {
  display: flex; gap: 10px; align-items: flex-start; background: rgba(192, 57, 43, 0.08);
  border: 1px solid rgba(192, 57, 43, 0.4); border-radius: var(--radius-control);
  padding: 12px 14px; margin-top: 14px; color: var(--text); font-size: 0.95rem;
}
.ss-error strong { color: var(--accent); }
.ss-error svg { width: 18px; height: 18px; flex: none; margin-top: 2px; color: var(--accent); }

/* dropzone (file transcription) */
.ss-drop {
  border: 2px dashed var(--line); border-radius: var(--radius); background: var(--background);
  padding: clamp(20px, 4vw, 36px); text-align: center; transition: border-color 120ms ease, background 120ms ease;
}
.ss-drop:hover { border-color: var(--secondary); }
.ss-drop.ss-drop-over { border-color: var(--accent); background: rgba(192, 57, 43, 0.06); }
.ss-drop-icon { width: 44px; height: 44px; margin: 0 auto 10px; color: var(--accent); }
.ss-drop-prompt { font-weight: 600; margin: 0 0 4px; }
.ss-drop-formats { color: var(--secondary); font-size: 0.85rem; margin: 0 0 14px; }
.ss-file-row {
  display: flex; align-items: center; gap: 12px; margin-top: 14px; background: var(--surface);
  border: 1px solid var(--line); border-radius: var(--radius-control); padding: 10px 14px; flex-wrap: wrap;
}
.ss-file-name { font-family: var(--font-mono); font-size: 0.85rem; overflow-wrap: anywhere; }
.ss-file-size { color: var(--secondary); font-size: 0.8rem; }

/* job stages rail */
.ss-stages { display: grid; gap: 8px; margin-top: 16px; }
.ss-stage { display: flex; gap: 10px; align-items: baseline; color: var(--secondary); font-size: 0.9rem; }
.ss-stage.is-active { color: var(--text); font-weight: 600; }
.ss-stage.is-done { color: var(--text); }
.ss-stage-dot { width: 8px; height: 8px; border-radius: 999px; background: var(--line); flex: none; margin-top: 6px; }
.ss-stage.is-active .ss-stage-dot { background: var(--accent); animation: ss-pulse 1.2s ease-in-out infinite; }
.ss-stage.is-done .ss-stage-dot { background: var(--accent); }
.ss-progress { height: 6px; background: var(--line); border-radius: 999px; overflow: hidden; margin-top: 14px; }
.ss-progress-fill { height: 100%; background: var(--accent); border-radius: 999px; transition: width 240ms ease; }

/* transcript result with timestamps */
.ss-result { margin-top: 20px; border-top: 1px solid var(--line); padding-top: 18px; }
.ss-segments { display: grid; gap: 4px; max-height: 320px; overflow-y: auto; }
.ss-segment {
  display: grid; grid-template-columns: 64px 1fr; gap: 12px; padding: 6px 8px;
  border-radius: var(--radius-control); text-decoration: none; color: var(--text);
}
.ss-segment:hover { background: rgba(192, 57, 43, 0.06); }
.ss-segment.is-current { background: rgba(192, 57, 43, 0.1); }
.ss-segment-time { font-family: var(--font-mono); font-size: 0.78rem; color: var(--accent); padding-top: 3px; }
.ss-segment-text { margin: 0; }
.ss-audio { width: 100%; margin-top: 4px; }
.ss-audio-row { display: flex; align-items: center; gap: 12px; margin-top: 4px; flex-wrap: wrap; }
.ss-elapsed { font-family: var(--font-mono); font-size: 0.8rem; color: var(--secondary); min-width: 64px; }
.ss-result-actions { display: flex; gap: 10px; margin-top: 14px; flex-wrap: wrap; align-items: center; }
.ss-downloads { display: flex; gap: 10px; margin-top: 14px; flex-wrap: wrap; }
.ss-download {
  display: inline-flex; align-items: center; gap: 6px; min-height: 40px; padding: 6px 14px;
  border: 1px solid var(--line); border-radius: var(--radius-control); background: var(--surface);
  color: var(--text); font: inherit; font-weight: 600; font-size: 0.9rem; cursor: pointer; text-decoration: none;
}
.ss-download:hover { border-color: var(--accent); color: var(--accent); }
.ss-download:active { background: rgba(192, 57, 43, 0.08); }
.ss-copied { color: var(--accent); font-weight: 600; font-size: 0.9rem; }

/* sections below the tool */
.ss-section { padding-block: clamp(36px, 6vw, 56px); }
.ss-section-alt { background: var(--surface); border-block: 1px solid var(--line); }
.ss-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(24px, 4vw, 56px); align-items: start; }
.ss-steps { counter-reset: step; list-style: none; padding: 0; margin: 0; display: grid; gap: 14px; }
.ss-steps li { display: grid; grid-template-columns: 28px 1fr; gap: 12px; counter-increment: step; }
.ss-steps li::before {
  content: counter(step); font-family: var(--font-mono); font-size: 0.85rem; font-weight: 700;
  color: var(--accent); padding-top: 3px;
}
.ss-steps-title { font-weight: 700; display: block; }
.ss-limits { list-style: none; padding: 0; margin: 0; display: grid; gap: 12px; }
.ss-limits li { border-left: 3px solid var(--line); padding-left: 14px; color: var(--secondary); }
.ss-limits strong { color: var(--text); }

/* what-you-get sample (the tool's own result, drawn in code) */
.ss-sample { background: var(--background); border: 1px solid var(--line); border-radius: var(--radius-control); padding: 12px 14px; }
.ss-sample-time { font-family: var(--font-mono); font-size: 0.72rem; color: var(--accent); display: block; margin-bottom: 2px; }
.ss-sample-text { margin: 0; font-size: 0.9rem; }
.ss-sample + .ss-sample { margin-top: 10px; }

/* closing action back to the tool */
.ss-closing { text-align: center; padding-block: clamp(36px, 6vw, 56px); }
.ss-closing .ss-primary { padding-inline: 34px; }

/* FAQ */
.ss-faq { display: grid; gap: 0; }
.ss-faq details { border-bottom: 1px solid var(--line); padding: 4px 0; }
.ss-faq summary { cursor: pointer; padding: 14px 0; font-weight: 600; list-style: none; display: flex; justify-content: space-between; gap: 12px; }
.ss-faq summary::-webkit-details-marker { display: none; }
.ss-faq summary::after { content: "+"; color: var(--secondary); font-family: var(--font-mono); flex: none; }
.ss-faq details[open] summary::after { content: "−"; }
.ss-faq details[open] summary { color: var(--accent); }
.ss-faq .ss-faq-answer { padding-bottom: 16px; color: var(--secondary); max-width: 68ch; }

/* pricing */
.ss-toggle { display: inline-flex; border: 1px solid var(--line); border-radius: 999px; overflow: hidden; margin-bottom: 24px; }
.ss-toggle button {
  border: 0; background: transparent; color: var(--secondary); font: inherit; font-weight: 600;
  padding: 10px 20px; cursor: pointer; min-height: 40px;
}
.ss-toggle button[aria-pressed="true"] { background: var(--accent); color: var(--on-accent); }
.ss-plans { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; align-items: start; }
.ss-plan {
  background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius);
  padding: 20px; display: grid; gap: 10px; align-content: start;
}
.ss-plan.is-highlight { border: 2px solid var(--accent); box-shadow: 0 10px 30px rgba(192, 57, 43, 0.12); }
.ss-plan-name { font-family: var(--font-display); font-weight: 700; font-size: 1.25rem; text-transform: uppercase; letter-spacing: 0.03em; }
.ss-plan-price { font-family: var(--font-display); font-weight: 700; font-size: 2rem; line-height: 1; }
.ss-plan-price .ss-strike { color: var(--secondary); text-decoration: line-through; font-size: 1.2rem; margin-left: 6px; }
.ss-plan-period { color: var(--secondary); font-size: 0.85rem; margin-top: -4px; }
.ss-plan-features { list-style: none; padding: 0; margin: 0; display: grid; gap: 6px; font-size: 0.92rem; }
.ss-plan-cta { margin-top: 6px; }
.ss-plan.is-free .ss-primary { background: var(--text); }
.ss-plan-note { color: var(--secondary); font-size: 0.8rem; }
.ss-table { width: 100%; border-collapse: collapse; font-size: 0.92rem; }
.ss-table th, .ss-table td { text-align: left; padding: 10px 12px; border-bottom: 1px solid var(--line); vertical-align: top; }
.ss-table th { font-weight: 700; color: var(--text); border-bottom: 2px solid var(--line); }
.ss-table td:first-child { font-weight: 600; }
.ss-table-wrap { overflow-x: auto; }

/* paywall cards */
.ss-paywall { margin-top: 16px; border-radius: var(--radius); padding: 18px 20px; background: var(--surface); }
.ss-paywall.is-wait { border: 1px solid var(--line); box-shadow: none; display: flex; gap: 10px; align-items: baseline; flex-wrap: wrap; }
.ss-paywall.is-wait .ss-paywall-title { font-weight: 700; }
.ss-paywall.is-limit { border: 2px solid var(--accent); }
.ss-paywall.is-offer { border: 2px solid var(--accent); background: var(--surface); }
.ss-paywall-title { font-family: var(--font-display); font-weight: 700; font-size: 1.2rem; margin: 0 0 6px; }
.ss-paywall-body { margin: 0 0 10px; color: var(--secondary); font-size: 0.95rem; max-width: 62ch; }
.ss-paywall ul { list-style: none; padding: 0; margin: 0 0 14px; display: grid; gap: 6px; }
.ss-paywall li { padding-left: 18px; position: relative; font-size: 0.92rem; }
.ss-paywall li::before { content: ""; position: absolute; left: 2px; top: 0.55em; width: 7px; height: 7px; border-radius: 2px; background: var(--accent); }
.ss-paywall-terms { color: var(--secondary); font-size: 0.82rem; margin: 8px 0 0; }
.ss-paywall-alt { margin-top: 10px; }
.ss-paywall.is-wait .ss-paywall-link { margin-left: auto; }

/* contact form */
.ss-form { display: grid; gap: 16px; max-width: 560px; }
.ss-form-row { display: grid; gap: 16px; }
.ss-status { font-size: 0.9rem; font-weight: 600; }
.ss-status.is-saved { color: var(--accent); }
.ss-status.is-error { color: var(--accent); }

/* legal / reading pages */
.ss-legal { max-width: 720px; }
.ss-legal-section { margin-bottom: 28px; }
.ss-legal-items { display: grid; gap: 16px; margin-top: 12px; }
.ss-legal-item { border-left: 3px solid var(--line); padding-left: 14px; }
.ss-legal-item h3 { margin: 0 0 4px; }
.ss-legal-item p { margin: 0; color: var(--secondary); font-size: 0.95rem; max-width: 64ch; }
.ss-contact-aside { background: var(--surface); border: 1px solid var(--line); border-radius: var(--radius); padding: 20px 24px; margin-bottom: 28px; }
.ss-contact-aside h2 { margin: 0 0 6px; }
.ss-contact-aside p { margin: 0; color: var(--secondary); }

/* footer */
.ss-footer { background: var(--surface); border-top: 1px solid var(--line); margin-top: 40px; }
.ss-footer-inner { padding-block: 32px 24px; display: grid; gap: 24px; }
.ss-footer-groups { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
.ss-footer-group h3 { font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--secondary); margin: 0 0 10px; }
.ss-footer-group ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 8px; }
.ss-footer-group a { color: var(--text); text-decoration: none; font-size: 0.92rem; }
.ss-footer-group a:hover { color: var(--accent); text-decoration: underline; }
.ss-footer-note { color: var(--secondary); font-size: 0.85rem; max-width: 78ch; }
.ss-footer-social { display: flex; gap: 18px; }
.ss-footer-social a { color: var(--secondary); font-size: 0.9rem; text-decoration: none; }
.ss-footer-social a:hover { color: var(--accent); text-decoration: underline; }
.ss-footer-copy { color: var(--secondary); font-size: 0.85rem; }

@media (max-width: 719px) {
  .ss-grid-2 { grid-template-columns: 1fr; }
  .ss-plans { grid-template-columns: 1fr; }
  .ss-footer-groups { grid-template-columns: 1fr; }
  .ss-header-inner { gap: 10px; }
  .ss-mic-row { flex-direction: column-reverse; align-items: stretch; }
  .ss-mic { align-self: center; }
  .ss-segment { grid-template-columns: 56px 1fr; gap: 8px; }
  body { font-size: 16px; }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .ss-record-light.is-live, .ss-stage.is-active .ss-stage-dot { animation: none; }
  * { transition-duration: 0.01ms !important; }
}

/* ---- site chrome: header ---- */
.site-header { position: sticky; top: 0; z-index: 40; background: var(--paper); border-bottom: 1px solid var(--line); }
.site-header-inner { max-width: 1060px; margin: 0 auto; padding: 10px 20px; display: flex; align-items: center; gap: 18px; }
.site-brand { display: inline-flex; align-items: center; gap: 10px; text-decoration: none; color: var(--ink); min-height: 44px; }
.site-brand-mark { width: 24px; height: 24px; flex: none; }
.site-brand-name { font-family: var(--font-display); font-weight: 600; font-size: 17px; letter-spacing: -0.01em; white-space: nowrap; }
.site-nav { display: flex; align-items: center; gap: 2px; margin-left: auto; }
.site-nav-link { color: var(--ink-soft); text-decoration: none; font-size: 14.5px; font-weight: 500; padding: 9px 11px; border-radius: var(--radius); transition: background .15s ease, color .15s ease; }
.site-nav-link:hover { background: var(--cream); color: var(--ink); }
.site-nav-link[aria-current="page"] { color: var(--accent); font-weight: 600; }
.site-header-right { display: flex; align-items: center; gap: 10px; }
.site-menu-button { display: none; }
.site-menu { display: none; }
.site-footer { border-top: 1px solid var(--line); background: var(--cream); margin-top: 72px; }
.site-footer-grid { max-width: 1060px; margin: 0 auto; padding: 44px 20px 30px; display: grid; grid-template-columns: 1.5fr 1fr 1fr 1fr; gap: 28px; }
.site-footer-group-title { font-family: var(--font-display); font-weight: 600; font-size: 12.5px; letter-spacing: .05em; text-transform: uppercase; color: var(--ink-mute); margin: 0 0 12px; }
.site-footer-links { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 9px; }
.site-footer-link { color: var(--ink-soft); text-decoration: none; font-size: 14px; }
.site-footer-link:hover { color: var(--ink); text-decoration: underline; }
.site-footer-brand p { color: var(--ink-mute); font-size: 13.5px; line-height: 1.55; max-width: 32ch; margin: 0; }
.site-footer-bottom { border-top: 1px solid var(--line); }
.site-footer-note { color: var(--ink-mute); font-size: 12.5px; padding: 14px 20px 4px; margin: 0; }
.site-footer-legal { list-style: none; display: flex; gap: 18px; flex-wrap: wrap; padding: 10px 20px 26px; margin: 0; }
.site-footer-legal a { color: var(--ink-mute); font-size: 12.5px; text-decoration: none; }
.site-footer-legal a:hover { color: var(--ink); text-decoration: underline; }
.skip-link { position: absolute; left: 12px; top: -64px; z-index: 60; background: var(--ink); color: var(--paper); padding: 11px 16px; border-radius: var(--radius); text-decoration: none; font-weight: 600; font-size: 14px; transition: top .2s ease; }
.skip-link:focus { top: 12px; }
.site-main { min-height: 62vh; }

@media (max-width: 860px) {
  .site-nav { display: none; }
  .site-menu-button { display: inline-flex; align-items: center; gap: 8px; background: none; border: 1px solid var(--line); color: var(--ink); font: inherit; font-weight: 600; font-size: 14px; padding: 8px 14px; border-radius: var(--radius); min-height: 44px; cursor: pointer; }
  .site-menu { display: flex; position: fixed; inset: 0 auto 0 0; width: min(78vw, 300px); flex-direction: column; gap: 4px; background: var(--paper); border-right: 1px solid var(--line); padding: 16px; transform: translateX(-103%); transition: transform .25s ease; z-index: 50; }
  .site-menu[data-open] { transform: none; box-shadow: var(--shadow); }
  .site-menu-link { color: var(--ink-soft); text-decoration: none; font-size: 15px; font-weight: 500; padding: 13px 10px; border-radius: var(--radius); min-height: 44px; display: flex; align-items: center; }
  .site-menu-link:hover, .site-menu-link[aria-current="page"] { background: var(--cream); color: var(--ink); }
  .site-footer-grid { grid-template-columns: 1fr 1fr; gap: 26px; }
}
@media (max-width: 520px) {
  .site-footer-grid { grid-template-columns: 1fr; gap: 22px; }
  .site-footer-legal { gap: 12px; }
}

/* ---- home ---- */
.home-shell { max-width: 1060px; margin: 0 auto; padding: 0 20px; }
.home-hero { padding: 56px 0 8px; max-width: 640px; }
.home-h1 { font-family: var(--font-display); font-weight: 600; font-size: clamp(34px, 4.6vw, 46px); line-height: 1.08; letter-spacing: -0.02em; text-wrap: balance; margin: 0; }
.home-lede { font-size: 17px; line-height: 1.55; color: var(--ink-soft); margin: 14px 0 0; text-wrap: pretty; }
.home-tool { padding: 26px 0 6px; display: flex; justify-content: center; }
.home-actions { display: flex; justify-content: center; padding: 14px 0 4px; }
.home-action-link { color: var(--accent); font-weight: 600; font-size: 15.5px; text-decoration: none; border-bottom: 2px solid var(--accent); padding-bottom: 2px; }
.home-action-link:hover { color: var(--accent-deep); }
.home-section-body { max-width: 62ch; font-size: 16px; line-height: 1.65; color: var(--ink); text-wrap: pretty; }
.home-card { background: var(--cream); border-radius: var(--radius); padding: 18px 20px; }
.home-card + .home-card { margin-top: 12px; }
.home-card-title { font-family: var(--font-display); font-weight: 600; font-size: 16.5px; margin: 0 0 6px; }
.home-card-body { font-size: 14.5px; line-height: 1.6; color: var(--ink-soft); margin: 0; }
.home-faq { padding: 8px 0 24px; }
.home-faq-title { font-family: var(--font-display); font-weight: 600; font-size: 24px; margin: 0 0 18px; }
.home-faq-list { display: grid; gap: 4px; margin: 0; }
.home-faq-item { border-top: 1px solid var(--line); padding: 14px 0; }
.home-faq-item:last-child { border-bottom: 1px solid var(--line); }
.home-faq-q { font-weight: 600; font-size: 16px; margin: 0 0 6px; }
.home-faq-a { margin: 0; font-size: 15px; line-height: 1.6; color: var(--ink-soft); }

/* ---- dictation console ---- */
.dict-card { background: var(--cream); border-radius: var(--radius-lg); padding: 22px; box-shadow: var(--shadow); }
.dict-console { display: grid; gap: 14px; justify-items: center; }
.dict-mic { display: inline-flex; align-items: center; gap: 12px; min-height: 64px; padding: 12px 26px; border-radius: 999px; border: 2px solid var(--ink); background: var(--ink); color: var(--paper); font: inherit; font-weight: 600; font-size: 16px; cursor: pointer; transition: background .15s ease, border-color .15s ease, transform .1s ease; }
.dict-mic:hover { background: #2a2723; border-color: #2a2723; }
.dict-mic:active { transform: translateY(1px); background: #121110; }
.dict-mic:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
.dict-mic:disabled { background: var(--cream-2); border-color: var(--line); color: var(--ink-mute); cursor: not-allowed; }
.dict-mic-dot { width: 12px; height: 12px; border-radius: 50%; background: var(--accent); flex: none; }
.dict-mic.is-listening .dict-mic-dot { animation: dict-pulse 1.1s ease-in-out infinite; }
.dict-mic.is-listening { border-color: var(--accent); background: var(--accent); }
.dict-mic.is-listening:hover { background: var(--accent-deep); border-color: var(--accent-deep); }
@keyframes dict-pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: .45; transform: scale(.8); } }
.dict-mic-label { white-space: nowrap; }
.dict-status { margin: 0; font-size: 14px; font-weight: 600; color: var(--ink-soft); min-height: 20px; text-align: center; }
.dict-output { width: min(100%, 34rem); min-height: 120px; resize: vertical; background: var(--paper); border: 1px solid var(--line); border-radius: var(--radius); padding: 14px 16px; font: inherit; font-size: 15.5px; line-height: 1.6; color: var(--ink); }
.dict-output:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; border-color: var(--accent); }
.dict-output::placeholder { color: var(--ink-mute); }
.dict-actions { display: flex; gap: 10px; }
.dict-copy, .dict-clear { font: inherit; font-weight: 600; font-size: 14.5px; min-height: 44px; padding: 10px 22px; border-radius: var(--radius); cursor: pointer; transition: background .15s ease, color .15s ease, border-color .15s ease; }
.dict-copy { background: var(--accent); color: #fff; border: 2px solid var(--accent); }
.dict-copy:hover { background: var(--accent-deep); border-color: var(--accent-deep); }
.dict-copy:active { background: #8f2417; }
.dict-copy:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
.dict-copy:disabled { background: var(--cream-2); border-color: var(--line); color: var(--ink-mute); cursor: not-allowed; }
.dict-clear { background: none; border: 2px solid var(--line); color: var(--ink-soft); }
.dict-clear:hover { background: var(--cream); border-color: var(--ink); color: var(--ink); }
.dict-clear:active { background: var(--cream-2); }
.dict-clear:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
.dict-clear:disabled { color: var(--ink-mute); cursor: not-allowed; }
.dict-hint { margin: 0; font-size: 13.5px; color: var(--ink-mute); text-align: center; max-width: 46ch; line-height: 1.5; }

/* ---- file transcription tool ---- */
.file-tool { display: grid; gap: 14px; }
.capability-actions { display: grid; gap: 14px; justify-items: center; }
.file-input { width: 100%; }
.file-drop-label { margin: 10px 0 0; font-weight: 600; font-size: 15.5px; color: var(--ink); text-align: center; }
.file-drop-hint { margin: 4px 0 0; font-size: 13.5px; color: var(--ink-mute); text-align: center; }
.file-row { margin: 0; font-size: 14px; color: var(--ink-soft); text-align: center; max-width: 60ch; overflow-wrap: anywhere; }
.file-row-label { font-weight: 600; color: var(--ink); }
.file-retain-note { margin: 0; font-size: 13px; color: var(--ink-mute); text-align: center; }
.file-progress { width: 100%; height: 10px; border-radius: 999px; background: var(--cream-2); overflow: hidden; }
.file-progress-fill { height: 100%; border-radius: 999px; background: var(--accent); transition: width .4s ease; }
.file-paid { margin: 0; font-size: 15px; font-weight: 600; color: var(--ink); text-align: center; }
.file-paid-link { color: var(--accent); font-weight: 700; }
.file-error { margin: 0; font-size: 14.5px; font-weight: 600; color: var(--accent-deep); text-align: center; max-width: 52ch; }
.file-result { display: grid; gap: 10px; width: 100%; }
.file-result-label { font-weight: 600; font-size: 14.5px; color: var(--ink); }
.file-transcript { width: 100%; min-height: 160px; resize: vertical; background: var(--paper); border: 1px solid var(--line); border-radius: var(--radius); padding: 14px 16px; font: inherit; font-size: 15px; line-height: 1.6; color: var(--ink); }
.file-transcript:focus-visible { outline: 2px solid var(--accent); outline-offset: 1px; }
.file-result-actions { display: flex; gap: 10px; flex-wrap: wrap; }
.file-download, .file-again { font: inherit; font-weight: 600; font-size: 14.5px; min-height: 44px; padding: 10px 22px; border-radius: var(--radius); cursor: pointer; transition: background .15s ease, border-color .15s ease, color .15s ease; }
.file-download { background: var(--accent); color: #fff; border: 2px solid var(--accent); }
.file-download:hover { background: var(--accent-deep); border-color: var(--accent-deep); }
.file-download:active { background: #8f2417; }
.file-download:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
.file-again { background: none; border: 2px solid var(--line); color: var(--ink-soft); }
.file-again:hover { background: var(--cream); border-color: var(--ink); color: var(--ink); }
.file-again:active { background: var(--cream-2); }
.file-again:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
`;
