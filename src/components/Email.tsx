"use client";

import { useEffect, useState } from "react";
import { EMAIL_PARTS } from "@/content/resume";

// Address is assembled in the browser, so it never appears in server HTML for scrapers.
export function Email({ className, label }: { className?: string; label?: string }) {
  const [addr, setAddr] = useState<string | null>(null);
  useEffect(() => {
    setAddr(EMAIL_PARTS.join("@"));
  }, []);

  if (!addr) return <span className={className}>{label ?? "email (enable JavaScript)"}</span>;
  return (
    <a className={className} href={`mailto:${addr}`}>
      {label ?? addr}
    </a>
  );
}
