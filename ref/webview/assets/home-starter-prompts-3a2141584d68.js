import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ds as t,
  HE as n,
  Hcn as r,
  LE as i,
  Nin as a,
  Oin as o,
  Os as s,
  RE as c,
  UE as l,
  Ucn as u,
  VE as d,
  WE as f,
  Y5t as p,
  _7t as m,
  act as h,
  cfn as g,
  eln as _,
  f7t as v,
  ict as y,
  m7t as b,
  mDt as x,
  n7t as S,
  pDt as C,
  sfn as w,
  vct as T,
  y7t as E,
  yct as D,
} from "./app-shared-122c56612a72.js";
import {
  $In as O,
  CIt as k,
  Cbt as A,
  HIn as j,
  Kkt as M,
  SIt as N,
  SLt as P,
  Sbt as F,
  qkt as I,
  wbt as L,
  xLt as R,
} from "./app-initial-69cd8dbddec5.js";
import { n as z, t as B } from "./state-384e2f0835a1.js";
function V(e) {
  let t = (0, H.c)(16),
    { prompts: n, disabled: r, onSelect: o } = e,
    s = (0, U.useId)();
  if (n.length === 0) return null;
  let c;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, W.jsx)(a, {
        id: `clinicalStarterPrompts.trySomethingNew`,
        defaultMessage: `Try something new`,
        description: `Heading above three suggested clinical questions below the new-chat composer in ChatGPT clinician and healthcare workspaces. Invites healthcare professionals to try a sample clinical task; keep the heading short.`,
      })),
      (t[0] = c))
    : (c = t[0]);
  let l;
  t[1] === s
    ? (l = t[2])
    : ((l = (0, W.jsx)(`h2`, {
        id: s,
        className: `px-1 text-base leading-7 text-secondary @xl:text-sm`,
        children: c,
      })),
      (t[1] = s),
      (t[2] = l));
  let u;
  if (t[3] !== r || t[4] !== o || t[5] !== n) {
    let e;
    (t[7] !== r || t[8] !== o
      ? ((e = (e) =>
          (0, W.jsxs)(
            `button`,
            {
              className: `flex min-h-28 w-41 flex-none cursor-interaction flex-col items-start gap-2 overflow-hidden rounded-2xl border border-default p-4 text-start text-secondary shadow-card outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset enabled:hover:bg-primary-ghost-hover disabled:cursor-default disabled:opacity-60 @xl:min-w-0 @xl:flex-1`,
              type: `button`,
              "aria-label": e.prompt,
              disabled: r,
              onClick: () => o(e),
              children: [
                (0, W.jsx)(`span`, {
                  className: `flex size-6 items-center justify-center`,
                  children: (0, W.jsx)(i, { asset: G[e.kind] }),
                }),
                (0, W.jsx)(`span`, {
                  className: `line-clamp-3 text-base leading-6.5 tracking-tight`,
                  children: e.prompt,
                }),
              ],
            },
            e.id,
          )),
        (t[7] = r),
        (t[8] = o),
        (t[9] = e))
      : (e = t[9]),
      (u = n.map(e)),
      (t[3] = r),
      (t[4] = o),
      (t[5] = n),
      (t[6] = u));
  } else u = t[6];
  let d;
  t[10] === u
    ? (d = t[11])
    : ((d = (0, W.jsx)(`div`, {
        className: `flex items-stretch gap-3 overflow-x-auto pb-4 @xl:gap-4`,
        children: u,
      })),
      (t[10] = u),
      (t[11] = d));
  let f;
  return (
    t[12] !== s || t[13] !== l || t[14] !== d
      ? ((f = (0, W.jsxs)(`section`, {
          className: `@container flex w-full min-w-0 flex-col gap-2 select-none`,
          "aria-labelledby": s,
          children: [l, d],
        })),
        (t[12] = s),
        (t[13] = l),
        (t[14] = d),
        (t[15] = f))
      : (f = t[15]),
    f
  );
}
var H, U, W, G;
function K() {
  return (K = e(() => {
    ((H = w()),
      D(),
      h(),
      t(),
      (U = g()),
      o(),
      c(),
      (W = _()),
      (G = {
        clinical_decision_support: y,
        documentation_query: s,
        latest_guidelines: T,
      }));
  }))();
}
function q() {
  let e = (0, Y.c)(13),
    t = b(j),
    n = A(),
    i = E(N),
    a = E(R),
    { search: o } = S(),
    s = x(o),
    c;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = { name: `chatgpt.clinical-starter-prompts` }), (e[0] = c))
    : (c = e[0]);
  let { isCapable: u } = m(d, c),
    f = m(B, { conversationId: i, isTemporaryChat: s }),
    p = L(n, J, `document`);
  if (!u || !p || f == null || f.prompts.length === 0) return null;
  let h;
  e[1] !== n || e[2] !== f.accountId || e[3] !== f.userId || e[4] !== t
    ? ((h = (e) => {
        let r = t.get(l);
        !n.hasText() &&
          t.get(d, { name: `chatgpt.clinical-starter-prompts` }).isCapable &&
          r.accountId === f.accountId &&
          r.userId === f.userId &&
          (n.setPromptText(e.prompt), !I(t) && n.focus());
      }),
      (e[1] = n),
      (e[2] = f.accountId),
      (e[3] = f.userId),
      (e[4] = t),
      (e[5] = h))
    : (h = e[5]);
  let g = h,
    _ = r(`mt-6`, s && `max-sm:hidden`, a && `pointer-events-none`),
    v;
  e[6] !== f.prompts || e[7] !== g
    ? ((v = (0, X.jsx)(V, { prompts: f.prompts, disabled: !1, onSelect: g })),
      (e[6] = f.prompts),
      (e[7] = g),
      (e[8] = v))
    : (v = e[8]);
  let y;
  return (
    e[9] !== a || e[10] !== _ || e[11] !== v
      ? ((y = (0, X.jsx)(`div`, { className: _, inert: a, children: v })),
        (e[9] = a),
        (e[10] = _),
        (e[11] = v),
        (e[12] = y))
      : (y = e[12]),
    y
  );
}
function J(e) {
  return !e.hasText();
}
var Y, X;
function Z() {
  return (Z = e(() => {
    ((Y = w()),
      u(),
      v(),
      p(),
      n(),
      k(),
      P(),
      C(),
      F(),
      M(),
      O(),
      K(),
      f(),
      z(),
      (X = _()));
  }))();
}
Z();
export { q as ClinicalStarterPrompts };
//# sourceMappingURL=home-starter-prompts-3a2141584d68.js.map
