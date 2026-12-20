export function interval(start, end) {
  return { start, end };
}

export function isEmpty(span) {
  return !(span.end > span.start);
}

export function overlaps(a, b) {
  return a.start < b.end && b.start < a.end;
}

export function covers(outer, inner) {
  return outer.start <= inner.start && inner.end <= outer.end;
}

export function clip(span, window) {
  const clipped = interval(Math.max(span.start, window.start), Math.min(span.end, window.end));
  return isEmpty(clipped) ? null : clipped;
}

export function normalize(spans) {
  const sorted = spans.filter((span) => !isEmpty(span)).sort((a, b) => a.start - b.start || a.end - b.end);
  const merged = [];
  for (const span of sorted) {
    const last = merged.at(-1);
    if (last && span.start <= last.end) last.end = Math.max(last.end, span.end);
    else merged.push(interval(span.start, span.end));
  }
  return merged;
}

export function union(spans, added) {
  return normalize([...spans, ...added]);
}

export function subtract(spans, cuts) {
  const removed = normalize(cuts);
  const kept = [];
  for (const span of normalize(spans)) {
    let cursor = span.start;
    for (const cut of removed) {
      if (cut.end <= cursor) continue;
      if (cut.start >= span.end) break;
      if (cut.start > cursor) kept.push(interval(cursor, cut.start));
      cursor = Math.max(cursor, cut.end);
    }
    if (cursor < span.end) kept.push(interval(cursor, span.end));
  }
  return kept;
}

export function totalLength(spans) {
  return normalize(spans).reduce((sum, span) => sum + span.end - span.start, 0);
}
