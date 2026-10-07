import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  cfn as t,
  f7t as n,
  sfn as r,
  y7t as i,
} from "./app-shared-122c56612a72.js";
import {
  Ult as a,
  Vlt as o,
  _Cn as s,
  aut as c,
  dCn as l,
  fCn as u,
  hCn as d,
  iCn as f,
  lCn as p,
  mCn as m,
  sCn as h,
  uCn as g,
} from "./app-initial-69cd8dbddec5.js";
import { n as _, r as v } from "./highlight-selectors-8282d4c61f8a.js";
import { n as y, t as b } from "./scroll-to-match-f4e09d76da2c.js";
function x(e) {
  let t = (0, w.c)(5),
    { path: n, skipFindHighlight: r } = e,
    s = i(o),
    c = i(a)?.id ?? null,
    l = (0, T.useRef)(!1),
    u;
  return (
    t[0] !== s || t[1] !== c || t[2] !== n || t[3] !== r
      ? ((u = (e) => {
          let t = !r && s != null;
          (t || l.current) &&
            ((l.current = t),
            S({
              activeDiffResult: s,
              activeMatchId: c,
              fileDiffElement: e,
              path: n,
              skipFindHighlight: r,
            }));
        }),
        (t[0] = s),
        (t[1] = c),
        (t[2] = n),
        (t[3] = r),
        (t[4] = u))
      : (u = t[4]),
    u
  );
}
function S({
  activeDiffResult: e,
  activeMatchId: t,
  fileDiffElement: n,
  path: r,
  skipFindHighlight: i,
}) {
  if ((f(n, { includeShadowRoots: !0 }), i || e == null)) return;
  let a = _(e.matches).get(r);
  a != null &&
    a.length !== 0 &&
    (C({
      activeMatchId: t,
      fileDiffElement: n,
      query: e.query,
      sourceMatches: a,
    }) ||
      l({
        target: n,
        query: e.query,
        maxMatches: a.length,
        includeShadowRoots: !0,
      }).matches.forEach((e, n) => {
        let r = a[n];
        r != null && (d({ element: e, matchId: r.id }), r.id === t && m(e, !0));
      }));
}
function C({
  activeMatchId: e,
  fileDiffElement: t,
  query: n,
  sourceMatches: r,
}) {
  if (
    r.some((e) => e.location.domain === `diff` && e.location.hunkId === `path`)
  )
    return !1;
  let i = new Map();
  for (let e of r) {
    if (
      e.location.domain !== `diff` ||
      e.location.lineStart !== e.location.lineEnd
    )
      continue;
    let t = `${e.location.side ?? `unified`}:${e.location.lineStart}`,
      n = i.get(t) ?? {
        lineNumber: e.location.lineStart,
        side: e.location.side,
        matches: [],
      };
    (n.matches.push(e), i.set(t, n));
  }
  let a = !1,
    o = !1;
  for (let r of i.values()) {
    a = !0;
    let i = p({
      container: t,
      lineNumber: r.lineNumber,
      side: r.side,
      includeShadowRoots: !0,
    });
    i != null &&
      ((o = !0),
      l({
        target: i,
        query: n,
        maxMatches: r.matches.length,
        includeShadowRoots: !1,
      }).matches.forEach((t, n) => {
        let i = r.matches[n];
        i != null && (d({ element: t, matchId: i.id }), i.id === e && m(t, !0));
      }));
  }
  return (
    o ||
    (a && (t.matches(`[data-line]`) || t.querySelector(`[data-line]`) != null))
  );
}
var w, T;
function E() {
  return (E = e(() => {
    ((w = r()), n(), (T = t()), u(), v(), c());
  }))();
}
function D(e) {
  return {
    hunkLineCount: 32,
    lineHeight: (e * M) / 10,
    diffHeaderHeight: 0,
    hunkSeparatorHeight: 32,
    spacing: 0,
  };
}
function O(e) {
  let t = window.getComputedStyle(e);
  return {
    ...N,
    lineHeight: A(t.lineHeight, N.lineHeight),
    spacing: A(t.getPropertyValue(`--diffs-gap-block`), N.spacing),
  };
}
function k(e, t) {
  return (
    e.hunkLineCount === t.hunkLineCount &&
    e.lineHeight === t.lineHeight &&
    e.diffHeaderHeight === t.diffHeaderHeight &&
    e.hunkSeparatorHeight === t.hunkSeparatorHeight &&
    e.spacing === t.spacing &&
    e.paddingTop === t.paddingTop &&
    e.paddingBottom === t.paddingBottom
  );
}
function A(e, t) {
  let n = e.trim();
  if (n === `0`) return 0;
  if (!n.endsWith(`px`)) return t;
  let r = Number.parseFloat(n.slice(0, -2));
  return Number.isFinite(r) ? r : t;
}
var j, M, N;
function P() {
  return (P = e(() => {
    ((j = 12), (M = 18), (N = D(j)));
  }))();
}
function F({
  contextId: e,
  getFiles: t,
  preserveScrollBeforeResultClear: n,
  scrollAdapter: r,
}) {
  return {
    domain: `diff`,
    contextId: e,
    preserveScrollBeforeResultClear: n,
    async search(e) {
      return e.query.trim().length === 0 ? I(e, []) : I(e, t());
    },
    async ensureVisible(t, n) {
      if (t.domain !== `diff` || t.contextId !== e) return;
      let i = r.getFileContainer(t.path),
        a = h(t);
      if (
        (i == null
          ? null
          : g({ container: i, matchId: a, includeShadowRoots: !0 })) == null
      ) {
        if (
          n?.signal?.aborted ||
          (n?.signal == null
            ? await r.scrollToFile(t.path)
            : await r.scrollToFile(t.path, { signal: n.signal }),
          n?.signal?.aborted) ||
          (r.scrollToLocation != null &&
            (n?.signal == null
              ? await r.scrollToLocation(t)
              : await r.scrollToLocation(t, { signal: n.signal })),
          n?.signal?.aborted)
        )
          return;
        i = r.getFileContainer(t.path);
      }
      i != null &&
        (await y({
          container: i,
          matchId: a,
          includeShadowRoots: !0,
          scrollBehavior: `auto`,
          signal: n?.signal,
        }));
    },
  };
}
function I(e, t) {
  let n = e.query.trim();
  if (n.length === 0)
    return {
      domain: e.domain,
      contextId: e.contextId,
      query: n,
      matches: [],
      totalMatches: 0,
      isCapped: !1,
    };
  let r = [],
    i = 0,
    a = 0,
    o = !1;
  for (let c of t)
    for (let t of c.hunks) {
      let l = t.text;
      if (l.length === 0) continue;
      let u = B - r.length,
        { offsets: d, totalMatches: f, isCapped: p } = s(l, n, u);
      ((i += f), p && (o = !0));
      let m = { offset: 0, line: t.lineStart };
      for (let { start: n, end: i } of d) {
        let o = L(t, n, i, m);
        ((a += 1),
          r.push({
            id: `diff:${c.path}:${t.hunkId}:${n}`,
            ordinal: a,
            location: {
              domain: `diff`,
              contextId: e.contextId,
              path: c.path,
              hunkId: t.hunkId,
              side: o.side,
              lineStart: o.lineStart,
              lineEnd: o.lineEnd,
              start: n,
              end: i,
            },
          }));
      }
    }
  return {
    domain: e.domain,
    contextId: e.contextId,
    query: n,
    matches: r,
    totalMatches: i,
    isCapped: o,
  };
}
function L(e, t, n, r) {
  let i = R(e.lineSpans, t, n);
  if (i != null) return i;
  if (e.lineMapping !== `contiguous`)
    return { lineStart: e.lineStart, lineEnd: e.lineEnd };
  ((r.line += z(e.text.slice(r.offset, t))), (r.offset = t));
  let a = r.line;
  return { lineStart: a, lineEnd: a + z(e.text.slice(t, n)) };
}
function R(e, t, n) {
  if (e == null) return null;
  let r = e.find((e) => t >= e.start && t < e.end);
  if (r == null) return null;
  let i = Math.max(t, n - 1),
    a = e.find((e) => i >= e.start && i < e.end) ?? r;
  return {
    lineStart: r.lineStart,
    lineEnd: a.lineEnd,
    ...(r.side != null && r.side === a.side ? { side: r.side } : {}),
  };
}
function z(e) {
  let t = 0;
  for (let n of e)
    n ===
      `
` && (t += 1);
  return t;
}
var B;
function V() {
  return (V = e(() => {
    (u(), b(), (B = 250));
  }))();
}
export { D as a, x as c, O as i, V as n, P as o, k as r, E as s, F as t };
//# sourceMappingURL=diff-source-b412b1d28bba.js.map
