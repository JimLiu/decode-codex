import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cdn as t, ldn as n } from "./app-shared-122c56612a72.js";
function r() {
  return { type: `success`, lines: [] };
}
function i(e, t, n, { ignoreWhitespace: r = !1 } = {}) {
  let i = a(e, t, n, r);
  return i == null
    ? null
    : {
        ...e,
        ...i,
        isPartial: !1,
        deletionLines: t,
        additionLines: n,
        cacheKey: `${e.cacheKey ?? e.name}:full:${e.prevObjectId ?? `none`}:${e.newObjectId ?? `none`}`,
      };
}
function a(e, t, n, r) {
  let i = t.length,
    a = n.length,
    c = [],
    l = 0,
    u = 0,
    d = 0,
    f = 0;
  for (let p of e.hunks) {
    let m = Math.max(p.additionStart - 1, 0),
      h = Math.max(p.deletionStart - 1, 0),
      g = m - d,
      _ = h - f;
    if (
      g < 0 ||
      _ < 0 ||
      g !== _ ||
      m + p.additionCount > a ||
      h + p.deletionCount > i
    )
      return null;
    if (!s(t, n, f, d, g, r)) return (o(e, `collapsed_context_mismatch`), null);
    let v = m,
      y = h,
      b = [];
    for (let i of p.hunkContent) {
      let a = i.type === `context` ? i.lines : i.additions,
        o = i.type === `context` ? i.lines : i.deletions;
      if (
        !s(e.deletionLines, t, i.deletionLineIndex, y, o, r) ||
        !s(e.additionLines, n, i.additionLineIndex, v, a, r)
      )
        return null;
      (b.push({ ...i, additionLineIndex: v, deletionLineIndex: y }),
        (v += a),
        (y += o));
    }
    (c.push({
      ...p,
      collapsedBefore: g,
      additionLineIndex: m,
      deletionLineIndex: h,
      hunkContent: b,
      splitLineStart: l + g,
      unifiedLineStart: u + g,
    }),
      (l += g + p.splitLineCount),
      (u += g + p.unifiedLineCount),
      (d = m + p.additionCount),
      (f = h + p.deletionCount));
  }
  if (c.length > 0) {
    let c = a - d,
      p = i - f;
    if (c < 0 || p < 0) return (o(e, `negative_trailing_context`), null);
    if (c !== p) return (o(e, `trailing_context_line_count_mismatch`), null);
    if (!s(t, n, f, d, c, r)) return (o(e, `trailing_context_mismatch`), null);
    ((l += c), (u += c));
  }
  return { hunks: c, splitLineCount: l, unifiedLineCount: u };
}
function o(e, t) {
  n.warning(`code_diff_full_content_metadata_rejected`, {
    safe: { reason: t },
    sensitive: { fileName: e.name },
  });
}
function s(e, t, n, r, i, a) {
  for (let o = 0; o < i; o += 1) {
    let i = e[n + o],
      s = t[r + o];
    if (i == null || s == null || !c(i, s, a)) return !1;
  }
  return !0;
}
function c(e, t, n) {
  return n ? e.replace(l, ``) === t.replace(l, ``) : e === t;
}
var l;
function u() {
  return (u = e(() => {
    (t(), (l = /[ \t\r\n\f\v]/g));
  }))();
}
export { r as n, u as r, i as t };
//# sourceMappingURL=full-content-metadata-3a7ebc655ccd.js.map
