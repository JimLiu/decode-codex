import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ayt as t,
  Oin as n,
  R7t as r,
  RL as i,
  Rin as a,
  SG as o,
  Uyt as s,
  VL as c,
  YH as l,
  _7t as u,
  eU as d,
  f7t as f,
  g7t as p,
  pz as m,
  rz as h,
  sfn as g,
  xG as _,
  xTt as v,
  y7t as y,
  yTt as b,
  zL as x,
} from "./app-shared-122c56612a72.js";
import {
  _nt as S,
  ak as C,
  ck as w,
  eMn as T,
  ik as E,
  ok as D,
  rMn as O,
  sk as k,
  wnt as A,
} from "./app-initial-69cd8dbddec5.js";
import {
  i as j,
  n as M,
} from "./local-conversation-webmcp-tools-model-fb67ed40a1ae.js";
import {
  a as N,
  i as P,
  n as F,
  r as I,
  t as L,
} from "./local-conversation-summary-panel-sources-model-4b35025d3eda.js";
function R(e, t, n) {
  let r = (0, V.c)(23),
    i = a(),
    s;
  r[0] !== e || r[1] !== t
    ? ((s = e == null ? null : { hostId: t, threadId: e }),
      (r[0] = e),
      (r[1] = t),
      (r[2] = s))
    : (s = r[2]);
  let c = p(C, s),
    l = y(m) === !0,
    f = u(k, e),
    h;
  r[3] !== f || r[4] !== t
    ? ((h = { enabled: f, hostId: t }), (r[3] = f), (r[4] = t), (r[5] = h))
    : (h = r[5]);
  let { data: g } = O(h),
    _ = u(D, e),
    b;
  r[6] !== _ || r[7] !== t
    ? ((b = { enabled: _, hostId: t }), (r[6] = _), (r[7] = t), (r[8] = b))
    : (b = r[8]);
  let x = o(b),
    S;
  r[9] !== t || r[10] !== x
    ? ((S = { enabled: x, hostId: t, roots: void 0, resolveActiveRoots: !0 }),
      (r[9] = t),
      (r[10] = x),
      (r[11] = S))
    : (S = r[11]);
  let { data: w } = d(S),
    T;
  r[12] === f ? (T = r[13]) : ((T = { enabled: f }), (r[12] = f), (r[13] = T));
  let { data: E } = u(v, t, T),
    A;
  return (
    r[14] !== g ||
    r[15] !== e ||
    r[16] !== c ||
    r[17] !== l ||
    r[18] !== w ||
    r[19] !== i ||
    r[20] !== E ||
    r[21] !== n
      ? ((A = z(e, g, i, E, l, w, c, n)),
        (r[14] = g),
        (r[15] = e),
        (r[16] = c),
        (r[17] = l),
        (r[18] = w),
        (r[19] = i),
        (r[20] = E),
        (r[21] = n),
        (r[22] = A))
      : (A = r[22]),
    y(A)
  );
}
function z(e, n, a, o, s, l, u, d) {
  return r(t, ({ get: t }) => {
    let r = n ?? [],
      f = t(E, e) ?? [],
      { externalSources: p, webSearchSource: m } = P(
        i(f, r, s, u).filter(c),
        I(f),
      ),
      h = F(
        f,
        r,
        a,
        t(A),
        o,
        new Set(p.flatMap((e) => (e.provider == null ? [] : [e.provider.id]))),
        s,
        l,
      ),
      g = {
        externalSources: p,
        fileSources: L(f),
        toolSources: h,
        webMcpCalls: M(f),
        webSearchSource: m,
      };
    return d == null ? g : d(g);
  });
}
function B(e) {
  return {
    externalSources: e.externalSources,
    fileSources: e.fileSources,
    toolSources: e.toolSources.map(
      ({
        id: e,
        name: t,
        pluginDisplayNames: n,
        logoUrl: r,
        logoUrlDark: i,
        mcpAppId: a,
      }) => ({
        id: e,
        name: t,
        pluginDisplayNames: n,
        logoUrl: r,
        logoUrlDark: i,
        mcpAppId: a,
      }),
    ),
    webMcpSourceHostnames: Array.from(
      new Set(
        e.webMcpCalls.flatMap((e) =>
          e.sourceHostname == null ? [] : [e.sourceHostname],
        ),
      ),
    ),
    hasWebSearch: e.webSearchSource != null,
  };
}
var V;
function H() {
  return (H = e(() => {
    ((V = g()),
      f(),
      n(),
      T(),
      _(),
      S(),
      h(),
      l(),
      b(),
      s(),
      x(),
      w(),
      N(),
      j());
  }))();
}
export { H as n, R as r, B as t };
//# sourceMappingURL=use-local-conversation-sources-e81002b5c2be.js.map
