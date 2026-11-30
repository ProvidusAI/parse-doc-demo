"use client";

import { useId, useMemo, useState } from "react";

export interface SearchEntry {
  label: string;
  /** "Industry", "Use case" or "Document", in the page's language */
  kind: string;
  /** where it sits, e.g. the industry a use case belongs to */
  hint: string;
  href: string;
  /** extra words it should match (document types, page types) */
  keys: string;
}

// Arabic matches with or without vowel marks and whichever alef / taa marbuta / yaa form was typed
const norm = (s: string) =>
  s.toLowerCase().replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").trim();

/** Best matches first: the name starting with the query, then the name containing it, then its other words. */
export function suggest(entries: SearchEntry[], query: string, max = 8): SearchEntry[] {
  const q = norm(query);
  if (!q) return [];
  return entries
    .map((e) => {
      const l = norm(e.label);
      const score = l.startsWith(q) ? 0 : l.includes(q) ? 1 : norm(e.keys).includes(q) ? 2 : -1;
      return { e, score };
    })
    .filter((x) => x.score >= 0)
    .sort((a, b) => a.score - b.score)
    .slice(0, max)
    .map((x) => x.e);
}

/** Search across industries, use cases and document types, with suggestions as you type (WAI-ARIA combobox). */
export default function IndustrySearch({ entries, label, placeholder, none }: { entries: SearchEntry[]; label: string; placeholder: string; none: string }) {
  const id = useId();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const hits = useMemo(() => suggest(entries, q), [entries, q]);
  const go = (e?: SearchEntry) => {
    if (e) window.location.assign(e.href);
  };

  return (
    <div className="wf-search" role="search">
      <label className="wf-search__label" htmlFor={`${id}-q`}>{label}</label>
      <div className="wf-search__box">
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><circle cx="7" cy="7" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.5"/><path d="m11 11 4 4" stroke="currentColor" strokeWidth="1.5"/></svg>
        <input
          id={`${id}-q`}
          type="search"
          role="combobox"
          aria-expanded={open && q !== ""}
          aria-controls={`${id}-list`}
          aria-autocomplete="list"
          aria-activedescendant={open && hits[active] ? `${id}-o${active}` : undefined}
          autoComplete="off"
          placeholder={placeholder}
          value={q}
          onChange={(e) => { setQ(e.target.value); setActive(0); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 120)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setOpen(true); setActive((a) => Math.min(a + 1, hits.length - 1)); }
            else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
            else if (e.key === "Enter") { e.preventDefault(); go(hits[active]); }
            else if (e.key === "Escape") setOpen(false);
          }}
        />
      </div>
      {open && q !== "" && (
        <ul className="wf-search__list" id={`${id}-list`} role="listbox" aria-label={label}>
          {hits.length === 0 && <li className="wf-search__none" role="presentation">{none}</li>}
          {hits.map((h, i) => (
            <li
              key={h.href + h.label}
              id={`${id}-o${i}`}
              role="option"
              aria-selected={i === active}
              onMouseEnter={() => setActive(i)}
              onMouseDown={(e) => { e.preventDefault(); go(h); }}
            >
              <span className="wf-search__kind">{h.kind}</span>
              <span className="wf-search__name">{h.label}</span>
              <span className="wf-search__hint">{h.hint}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
