/** The report's inline marks: `code` and **bold**. Code (file names, ids, glyphs) reads left to right. */
export default function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`|\*\*[^*]+\*\*)/).map((p, i) =>
        p.startsWith("`") ? <code key={i} dir="ltr">{p.slice(1, -1)}</code>
          : p.startsWith("**") ? <b key={i}>{p.slice(2, -2)}</b>
            : p,
      )}
    </>
  );
}
