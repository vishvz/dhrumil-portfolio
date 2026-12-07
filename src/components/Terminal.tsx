"use client";

import { useEffect, useRef, useState } from "react";
import { EMAIL_PARTS, LINKEDIN, RESUME_PDF, certs, experience, person, projects, skills } from "@/content/resume";

type Line = { kind: "in" | "out" | "err"; text: string };

const FILES = ["experience", "projects", "skills", "certs"] as const;

const HELP = `Commands:
  whoami            who this is
  ls                list files
  cat <file>        read a file (experience, projects, skills, certs)
  contact           how to reach me
  resume            download the PDF resume
  clear             clear the screen
  exit              close the terminal`;

// Pure function: command string in, text out. No eval, no HTML: output renders as text nodes.
export function run(raw: string): Line[] | "clear" | "exit" {
  const [cmd = "", ...args] = raw.trim().split(/\s+/);
  const arg = args.join(" ");
  const out = (text: string): Line[] => [{ kind: "out", text }];
  switch (cmd.toLowerCase()) {
    case "":
      return [];
    case "help":
    case "?":
      return out(HELP);
    case "whoami":
      return out(`${person.name}\n${person.role}, ${person.location}\n\n${person.summary}`);
    case "ls":
      return out(FILES.map((f) => `${f}.txt`).join("  "));
    case "cat": {
      const f = arg.replace(/\.txt$/, "");
      if (f === "experience")
        return out(experience.map((j) => `${j.start} to ${j.end}  ${j.title}, ${j.org}\n  - ${j.points.join("\n  - ")}`).join("\n\n"));
      if (f === "projects") return out(projects.map((p) => `${p.name} (${p.when})\n  ${p.body}`).join("\n\n"));
      if (f === "skills") return out(skills.map((s) => `${s.group}: ${s.items.join(", ")}`).join("\n"));
      if (f === "certs") return out(certs.map((c) => `${c.short.padEnd(5)} ${c.name}, ${c.issuer}`).join("\n"));
      return [{ kind: "err", text: f ? `cat: ${arg}: No such file` : "usage: cat <file>" }];
    }
    case "contact":
      return out(`email     ${EMAIL_PARTS.join("@")}\nlinkedin  ${LINKEDIN}`);
    case "resume":
      if (typeof window !== "undefined") window.open(RESUME_PDF, "_blank", "noopener,noreferrer");
      return out("Opening resume PDF in a new tab.");
    case "sudo":
      return [{ kind: "err", text: "Nice try. This incident will be reported." }];
    case "clear":
      return "clear";
    case "exit":
    case "quit":
      return "exit";
    default:
      return [{ kind: "err", text: `${cmd}: command not found. Type help.` }];
  }
}

const BANNER: Line[] = [{ kind: "out", text: `Connected as guest. Type help to list commands.` }];

export function Terminal() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const [lines, setLines] = useState<Line[]>(BANNER);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [hIdx, setHIdx] = useState(-1);

  const open = () => {
    dialog.current?.showModal();
    input.current?.focus();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && e.target.closest("input, textarea, [contenteditable]");
      if ((e.key === "`" && !typing) || (e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey))) {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else open();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Block body: scrollIntoView may return a Promise in newer browsers, and React would call it as a cleanup.
  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [lines]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = value;
    setValue("");
    setHIdx(-1);
    if (cmd.trim()) setHistory((h) => [cmd, ...h].slice(0, 50));
    const res = run(cmd);
    if (res === "clear") return setLines([]);
    if (res === "exit") return dialog.current?.close();
    setLines((l) => [...l, { kind: "in", text: cmd }, ...res]);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      const i = Math.min(hIdx + 1, history.length - 1);
      setHIdx(i);
      setValue(history[i]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const i = hIdx - 1;
      setHIdx(Math.max(i, -1));
      setValue(i >= 0 ? history[i] : "");
    } else if (e.key === "Tab") {
      const m = ["help", "whoami", "ls", "cat ", "contact", "resume", "clear", "exit", ...FILES.map((f) => `cat ${f}`)].find(
        (c) => value && c.startsWith(value) && c !== value,
      );
      if (m) {
        e.preventDefault();
        setValue(m);
      }
    }
  };

  return (
    <>
      <button type="button" onClick={open} className="font-mono text-sm text-dim transition-colors hover:text-amber">
        <span aria-hidden="true">&gt;_ </span>Open terminal
        <kbd className="ml-2 hidden border border-line px-1.5 text-xs sm:inline">`</kbd>
      </button>

      <dialog
        ref={dialog}
        aria-label="Interactive terminal"
        className="term m-auto w-[min(48rem,calc(100vw-2rem))] border border-line bg-panel p-0 text-bone shadow-2xl"
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
      >
        <div className="flex items-center justify-between border-b border-line px-4 py-2 font-mono text-xs text-dim">
          <span>guest@dhrumil: ~</span>
          <button type="button" onClick={() => dialog.current?.close()} className="hover:text-bone" aria-label="Close terminal">
            esc
          </button>
        </div>
        <div className="h-[min(60vh,28rem)] overflow-y-auto px-4 py-3 font-mono text-sm leading-relaxed" onClick={() => input.current?.focus()}>
          <div role="log" aria-live="polite">
            {lines.map((l, i) => (
              <pre key={i} className={`whitespace-pre-wrap break-words ${l.kind === "err" ? "text-crit" : l.kind === "in" ? "text-bone" : "text-dim"}`}>
                {l.kind === "in" ? <><span className="text-amber">$ </span>{l.text}</> : l.text}
              </pre>
            ))}
          </div>
          <form onSubmit={submit} className="flex gap-2">
            <label htmlFor="term-in" className="text-amber">$</label>
            <input
              id="term-in"
              ref={input}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              maxLength={120}
              aria-label="Terminal command"
              className="flex-1 bg-transparent text-bone caret-amber outline-none"
            />
          </form>
          <div ref={end} />
        </div>
      </dialog>
    </>
  );
}
