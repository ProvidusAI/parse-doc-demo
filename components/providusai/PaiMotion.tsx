"use client";

import { useEffect, useRef } from "react";
import type { PaiCopy } from "./copy";
import { initNav, initPai } from "./motion";

/** Starts the page's script on the server-rendered markup around it, and stops it when the page goes away.
 * Without `words` (a page that only borrows the nav) it starts the nav's menus only. */
export default function PaiMotion({ words }: { words?: PaiCopy["form"] }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const root = ref.current?.closest<HTMLElement>(".pai");
    if (!root) return;
    return words ? initPai(root, words) : initNav(root);
  }, [words]);
  return <span ref={ref} hidden />;
}
