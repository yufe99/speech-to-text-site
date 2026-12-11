"use client";

import { useEffect, useRef, useState } from "react";
import { Dropzone, PrimaryAction, Field } from "@/components/Layout";

export type FileTranscribeStrings = {
  toolLabel: string;
  chooseFile: string;
  dropHint: string;
  fileRowLabel: string;
  moreOptions: string;
  retainLabel: string;
  retain7days: string;
  retainDelete: string;
  retainNote7days: string;
  retainNoteDelete: string;
  start: string;
  startNotReady: string;
  working: string;
  paidState: string;
  paidPlans: string;
  notConnected: string;
  jobFailed: string;
  timeout: string;
  network: string;
  resultLabel: string;
  downloadTxt: string;
  again: string;
  progressLabel: string;
  signIn: string;
  allowance: string;
};

type Access = { signedIn: boolean; minutes: number };

type State = "idle" | "working" | "success" | "result" | "error";

type Blocker = "login_required" | "quota_exhausted" | "daily_cap" | "quota_unavailable" | null;

export function FileTranscribeTool({ strings }: { strings: FileTranscribeStrings }) {
  const [file, setFile] = useState<File | null>(null);
  const [retain, setRetain] = useState("7days");
  const [state, setState] = useState<State>("idle");
  const [blocker, setBlocker] = useState<Blocker>(null);
  const [transcript, setTranscript] = useState("");
  const [progress, setProgress] = useState(0);
  const [allowance, setAllowance] = useState<string | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const access = useRef<Access | null>(null);
  const started = useRef(false);

  const checkAccess = async (): Promise<Access> => {
    try {
      const res = await fetch("/api/auth/me", { headers: { accept: "application/json" } });
      if (res.status === 401) {
        access.current = { signedIn: false, minutes: 0 };
        return access.current;
      }
      if (!res.ok) return { signedIn: false, minutes: 0 };
      const data = (await res.json()) as { minutes?: number };
      const next = { signedIn: true, minutes: Number(data.minutes ?? 0) };
      access.current = next;
      return next;
    } catch {
      return { signedIn: false, minutes: 0 };
    }
  };

  const onFiles = async (files: FileList | null) => {
    const f = files && files.length > 0 ? files[0] : null;
    if (!f) return;
    setFile(f);
    started.current = false;
    setBlocker(null);
    const ok = await checkAccess();
    if (!ok.signedIn || ok.minutes <= 0) {
      setState("error");
      setBlocker(ok.signedIn ? "quota_exhausted" : "login_required");
    } else {
      setState("idle");
    }
  };

  const start = async () => {
    if (!file || started.current) return;
    const ok = await checkAccess();
    if (!ok.signedIn || ok.minutes <= 0) {
      setState("error");
      setBlocker(ok.signedIn ? "quota_exhausted" : "login_required");
      return;
    }
    started.current = true;
    setState("working");
    setProgress(5);
    const form = new FormData();
    form.append("file", file);
    form.append("retain", retain);
    try {
      const res = await fetch("/api/transcribe", { method: "POST", body: form });
      if (res.status === 401) {
        setState("error");
        setBlocker("login_required");
        return;
      }
      if (res.status === 402) {
        setState("error");
        setBlocker("quota_exhausted");
        return;
      }
      if (res.status === 429) {
        setState("error");
        setBlocker("daily_cap");
        return;
      }
      if (res.status === 503) {
        setState("error");
        setBlocker("quota_unavailable");
        return;
      }
      if (!res.ok) {
        setState("error");
        setBlocker("quota_unavailable");
        return;
      }
      const remaining = res.headers.get("X-Allowance-Remaining");
      const limit = res.headers.get("X-Allowance-Limit");
      if (remaining !== null && limit !== null) {
        setAllowance(strings.allowance.replace("{remaining}", remaining).replace("{limit}", limit));
      }
      const data = (await res.json()) as { jobId?: string };
      if (!data.jobId) {
        setState("error");
        setBlocker("quota_unavailable");
        return;
      }
      for (let i = 0; i < 160; i++) {
        await new Promise((r) => setTimeout(r, 1500));
        try {
          const jres = await fetch(`/api/transcribe/jobs/${data.jobId}`);
          if (!jres.ok) continue;
          const job = (await jres.json()) as { state?: string; result?: string };
          setProgress(Math.min(95, 10 + i * 2));
          if (job.state === "done") {
            setTranscript(job.result ?? "");
            setState("result");
            return;
          }
          if (job.state === "failed") {
            setState("error");
            setBlocker(null);
            return;
          }
        } catch {
          /* retry */
        }
      }
      setState("error");
      setBlocker(null);
    } catch {
      setState("error");
      setBlocker(null);
    }
  };

  const download = () => {
    if (!transcript) return;
    const blob = new Blob([transcript], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "transcript.txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const busy = state === "working";
  const ready = Boolean(file) && !busy;

  return (
    <div
      className="file-tool"
      data-capability="file-transcription"
      data-operation="tool-spec"
      data-state={state}
      data-tool-blocker={blocker ?? undefined}
      data-error={blocker === "quota_exhausted" ? strings.paidState : undefined}
    >
      <div className="capability-actions">
        <Dropzone over={dragOver}>
          <input
            ref={inputRef}
            type="file"
            data-tool-input="file"
            accept="audio/*,video/*"
            className="file-input"
            onChange={(e) => onFiles(e.target.files)}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              onFiles(e.dataTransfer.files);
            }}
          />
          <p className="file-drop-label">{strings.chooseFile}</p>
          <p className="file-drop-hint">{strings.dropHint}</p>
        </Dropzone>

        {file ? (
          <p className="file-row" data-file-row>
            <span className="file-row-label">{strings.fileRowLabel}:</span> {file.name}
          </p>
        ) : null}

        <details className="file-more">
          <summary>{strings.moreOptions}</summary>
          <Field label={strings.retainLabel} htmlFor="file-retain">
            <select
              id="file-retain"
              data-tool-input="retain"
              data-retain=""
              value={retain}
              onChange={(e) => setRetain(e.target.value)}
              className="file-retain"
            >
              <option value="7days">{strings.retain7days}</option>
              <option value="delete">{strings.retainDelete}</option>
            </select>
          </Field>
          <p className="file-retain-note" data-retain-note>
            {retain === "delete" ? strings.retainNoteDelete : strings.retainNote7days}
          </p>
        </details>

        <PrimaryAction
          className="primary"
          data-jtbd-action="transcribe"
          aria-disabled={!ready}
          hint={!ready ? strings.startNotReady : undefined}
          onClick={start}
        >
          {busy ? strings.working : strings.start}
        </PrimaryAction>

        {allowance ? <p className="file-allowance">{allowance}</p> : null}

        {busy ? (
          <div className="file-progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress} aria-label={strings.progressLabel}>
            <div className="file-progress-fill" style={{ width: `${progress}%` }} />
          </div>
        ) : null}

        {blocker === "login_required" ? (
          <div className="file-blocker" role="alert">
            <p>{strings.paidState}</p> <a href="/pricing/" className="file-paid-link">{strings.paidPlans}</a>.
          </div>
        ) : null}

        {blocker === "quota_exhausted" ? (
          <div className="file-blocker" role="alert">
            <p>{strings.paidState}</p>
            <a href="/pricing/" className="file-paid-link">{strings.paidPlans}</a>.
          </div>
        ) : null}

        {blocker === "daily_cap" ? (
          <div className="file-blocker" role="alert">
            <p>{strings.timeout}</p>
          </div>
        ) : null}

        {blocker === "quota_unavailable" ? (
          <div className="file-blocker" role="alert">
            <p>{strings.notConnected}</p>
          </div>
        ) : null}

        {state === "error" && !blocker ? (
          <p className="file-error" role="alert">
            {strings.jobFailed}
          </p>
        ) : null}

        {state === "result" ? (
          <div className="file-result" data-tool-output>
            <label className="file-result-label" htmlFor="file-transcript">{strings.resultLabel}</label>
            <textarea id="file-transcript" className="file-transcript" readOnly value={transcript} />
            <div className="file-result-actions">
              <button type="button" className="file-download" onClick={download}>
                {strings.downloadTxt}
              </button>
              <button type="button" className="file-again" onClick={() => { inputRef.current?.click(); }}>
                {strings.again}
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
