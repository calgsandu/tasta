"use client";

import { useEffect } from "react";

/** Marks the document so the fixed header switches to paper-on-ink colors. */
export function InkPage() {
  useEffect(() => {
    document.documentElement.dataset.inkPage = "1";
    return () => {
      delete document.documentElement.dataset.inkPage;
    };
  }, []);
  return null;
}
