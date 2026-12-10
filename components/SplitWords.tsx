import type { CSSProperties } from "react";

/**
 * Wraps each word in a masked span so it can rise into view.
 * Splits on spaces only: Persian letters must stay joined inside a word.
 * Pass several lines to keep a line break (shown from `breakFrom` up).
 */
export default function SplitWords({
  text,
  wordClassName = "",
  breakClassName = "hidden md:block",
  offset = 0,
}: {
  text: string | string[];
  wordClassName?: string;
  breakClassName?: string;
  offset?: number;
}) {
  const lines = Array.isArray(text) ? text : [text];
  let index = offset;
  return (
    <>
      {lines.map((line, li) => (
        <span key={li}>
          {li > 0 ? <br className={breakClassName} /> : null}
          {li > 0 ? " " : null}
          {line
            .split(/\s+/)
            .filter(Boolean)
            .map((word, wi) => (
              <span key={wi}>
                {wi > 0 ? " " : null}
                <span className="w">
                  <span className={wordClassName} style={{ "--w": index++ } as CSSProperties}>
                    {word}
                  </span>
                </span>
              </span>
            ))}
        </span>
      ))}
    </>
  );
}
