"use client";

import { useEffect, useRef, useState } from "react";

export type DictStrings = {
  mic: string;
  micListening: string;
  micStop: string;
  micStarting: string;
  statusIdle: string;
  statusListening: string;
  statusProcessing: string;
  statusSuccess: string;
  statusError: string;
  statusDenied: string;
  statusUnsupported: string;
  outputLabel: string;
  outputPlaceholder: string;
  copy: string;
  copied: string;
  copyAgain: string;
  clear: string;
  hint: string;
};

type RecognitionLike = {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: any) => void) | null;
  onerror: ((event: any) => void) | null;
  onend: (() => void) | null;
};

type RecognitionCtor = new () => RecognitionLike;

function getRecognition(): RecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as Record<string, unknown>;
  const Ctor = w.SpeechRecognition ?? w.webkitSpeechRecognition;
  return typeof Ctor === "function" ? (Ctor as RecognitionCtor) : null;
}

export function DictationTool({ strings }: { strings: DictStrings }) {
  const [state, setState] = useState<"idle" | "listening" | "processing" | "success" | "error">("idle");
  const [text, setText] = useState("");
  const [errorKind, setErrorKind] = useState<"denied" | "unsupported" | null>(null);
  const recRef = useRef<RecognitionLike | null>(null);
  const stateRef = useRef(state);
  stateRef.current = state;
  const supported = typeof window !== "undefined" && !!getRecognition();

  useEffect(() => {
    return () => { try { recRef.current?.abort(); } catch { /* noop */ } };
  }, []);

  const finalize = () => {
    setState("success");
    recRef.current = null;
  };

  const start = () => {
    if (!supported) { setErrorKind("unsupported"); setState("error"); return; }
    const Rec = getRecognition()!;
    const rec: RecognitionLike = new Rec();
    rec.lang = "en-US";
    rec.continuous = true;
    rec.interimResults = true;
    rec.onresult = (event: any) => {
      let interim = "";
      let final = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const r = event.results[i];
        if (r.isFinal) final += r[0].transcript;
        else interim += r[0].transcript;
      }
      setText((prev) => (final ? prev + final : prev + interim));
    };
    rec.onerror = (event: any) => {
      if (event.error === "not-allowed" || event.error === "service-not-allowed") setErrorKind("denied");
      else setErrorKind("unsupported");
      setState("error");
    };
    rec.onend = () => {
      if (stateRef.current === "listening") finalize();
    };
    recRef.current = rec;
    setState("processing");
    try { rec.start(); setState("listening"); }
    catch { setState("idle"); }
  };

  const stop = () => {
    try { recRef.current?.stop(); } catch { /* noop */ }
    setState("processing");
    setTimeout(finalize, 120);
  };

  const copy = async () => {
    if (!text) return;
    try { await navigator.clipboard.writeText(text); } catch { /* clipboard blocked */ }
  };

  const clear = () => { setText(""); setState("idle"); setErrorKind(null); };

  const listening = state === "listening";
  const micLabel = listening ? strings.micStop : state === "idle" ? strings.mic : state === "processing" ? strings.micStarting : strings.mic;
  const showOutput = state === "listening" || state === "processing" || state === "success";

  return (
    <div className="dict-card" data-tool="free-dictation" data-state={state}>
      <div className="capability-actions">
        <div className="dict-console">
          <div className="dict-console-top">
            <button
              type="button"
              className={`dict-mic${listening ? " is-listening" : ""}`}
              onClick={listening ? stop : start}
              disabled={state === "processing"}
              aria-label={micLabel}
              aria-pressed={listening}
              data-mic
              data-jtbd-action="dictate"
            >
              <span className="dict-record-light" data-record-light aria-hidden={!listening} />
              <span className="dict-mic-dot" aria-hidden="true" />
              <span className="dict-mic-label">{micLabel}</span>
            </button>
            <p className="dict-status" role="status" aria-live="polite">
              {state === "idle" && strings.statusIdle}
              {state === "listening" && strings.statusListening}
              {state === "processing" && strings.statusProcessing}
              {state === "success" && strings.statusSuccess}
              {state === "error" && (errorKind === "denied" ? strings.statusDenied : errorKind === "unsupported" ? strings.statusUnsupported : strings.statusError)}
            </p>
          </div>
          {showOutput ? (
            <>
              <label className="sr-only" htmlFor="dict-output">{strings.outputLabel}</label>
              <textarea
                id="dict-output"
                className="dict-output"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={strings.outputPlaceholder}
                rows={6}
                readOnly={state === "listening"}
                data-tool-output
              />
              <div className="dict-actions">
                <button
                  type="button"
                  className="dict-copy"
                  onClick={copy}
                  disabled={!text}
                  data-state={text ? undefined : "empty"}
                  data-copy
                  aria-label={text ? strings.copy : strings.copyAgain}
                >
                  {text ? strings.copy : strings.copyAgain}
                </button>
                <button
                  type="button"
                  className="dict-clear"
                  onClick={clear}
                  disabled={!text}
                >
                  {strings.clear}
                </button>
              </div>
            </>
          ) : (
            <p className="dict-hint">{supported ? strings.hint : strings.statusUnsupported}</p>
          )}
        </div>
      </div>
    </div>
  );
}
