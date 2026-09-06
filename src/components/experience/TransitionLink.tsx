"use client";

import Link from "next/link";
import type { ComponentProps, MouseEvent } from "react";
import { go } from "@/components/experience/PageCurtain";

type Props = ComponentProps<typeof Link> & { href: string };

/** next/link with the curtain transition (and Lenis for same-page hashes). */
export function TransitionLink({ href, onClick, ...rest }: Props) {
  return (
    <Link
      href={href}
      {...rest}
      onClick={(e: MouseEvent<HTMLAnchorElement>) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        if (/^https?:/.test(href) || rest.target === "_blank") return;
        e.preventDefault();
        go(href);
      }}
    />
  );
}
