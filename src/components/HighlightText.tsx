import { Fragment } from 'react';
import { splitTextWithHighlights } from '../utils/searchHighlight';

interface HighlightTextProps {
  text: string;
  query: string;
  /** Optional class for highlighted matches */
  markClassName?: string;
}

/**
 * Safely highlights every accent- and case-insensitive occurrence of `query`
 * inside `text` using semantic `<mark>` tags without raw HTML injection.
 */
export default function HighlightText({
  text,
  query,
  markClassName = 'reader-search-mark',
}: HighlightTextProps) {
  const trimmed = query.trim();
  if (!trimmed) return <>{text}</>;

  const segments = splitTextWithHighlights(text, trimmed);
  if (segments.length === 1 && !segments[0].match) {
    return <>{text}</>;
  }

  return (
    <>
      {segments.map((seg, idx) =>
        seg.match ? (
          <mark
            key={idx}
            data-search-hit="true"
            className={markClassName}
          >
            {seg.text}
          </mark>
        ) : (
          <Fragment key={idx}>{seg.text}</Fragment>
        )
      )}
    </>
  );
}
