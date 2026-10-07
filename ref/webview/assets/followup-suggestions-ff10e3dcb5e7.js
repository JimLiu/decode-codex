import { n as e, o as t, t as n } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as r,
  $t as i,
  Bvt as a,
  Gvt as o,
  I9 as s,
  Jt as c,
  Kin as l,
  LE as u,
  Qt as d,
  R7t as f,
  RE as p,
  S9 as m,
  Tit as h,
  Usn as g,
  Wun as ee,
  Xt as _,
  Yt as v,
  ZRt as y,
  Zt as b,
  dYt as x,
  eln as te,
  en as ne,
  f7t as re,
  in as ie,
  jQt as ae,
  m7t as oe,
  mun as se,
  n7 as S,
  nMt as ce,
  nn as le,
  oMt as C,
  qt as w,
  r7 as T,
  rn as E,
  sfn as D,
  tn as O,
  uYt as k,
  vtt as A,
  wit as j,
  y7t as M,
} from "./app-shared-122c56612a72.js";
import {
  $In as N,
  CIt as P,
  Cbt as F,
  HIn as I,
  Ncn as L,
  SIt as R,
  Sbt as z,
  Ucn as B,
  VIt as V,
  bcn as H,
  vcn as U,
  wIt as W,
  wbt as ue,
  zIt as de,
} from "./app-initial-69cd8dbddec5.js";
import { Mn as fe, Nn as pe } from "./app-primary-1a9a7a89414a.js";
import { n as me, t as he } from "./home-suggestion-surface-3c469c773f21.js";
import { n as G, t as ge } from "./values-913179d780bd.js";
var _e = n((e, t) => {
    var n = l(),
      r = se(),
      i = G();
    function a(e, t) {
      return i(r(e), n(t, 0, e.length));
    }
    t.exports = a;
  }),
  ve = n((e, t) => {
    var n = l(),
      r = G(),
      i = ge();
    function a(e, t) {
      var a = i(e);
      return r(a, n(t, 0, a.length));
    }
    t.exports = a;
  }),
  ye = n((e, t) => {
    var n = _e(),
      r = ve(),
      i = ee(),
      a = g(),
      o = ae();
    function s(e, t, s) {
      return (
        (t = (s ? a(e, t, s) : t === void 0) ? 1 : o(t)),
        (i(e) ? n : r)(e, t)
      );
    }
    t.exports = s;
  });
function be(e) {
  let t = e.filter((e) => e.title.trim() && e.prompt_text.trim()),
    n =
      t.find((e) =>
        [`make_art`, `make-it-art`].includes(e.id.replace(/,$/, ``)),
      ) ?? t[0],
    r = t.find((e) => e.id === `animate_drawing`);
  return n == null
    ? []
    : [
        n,
        ...(0, K.default)(
          t.filter((e) => e !== n && e !== r),
          2,
        ),
        ...(r != null && r !== n ? [r] : []),
      ];
}
var K;
function q() {
  return (q = e(() => {
    K = t(ye(), 1);
  }))();
}
function xe(e) {
  let t = (0, Y.c)(14),
    { mode: n } = e,
    i = oe(I),
    a = M(R),
    o = M(Q),
    s = F(),
    c = ue(s, Ce, `document`),
    l;
  t[0] !== a || t[1] !== o
    ? ((l = [`sketch-followups`, a, o]), (t[0] = a), (t[1] = o), (t[2] = l))
    : (l = t[2]);
  let u = o != null && c,
    d;
  t[3] !== l || t[4] !== u
    ? ((d = {
        queryKey: l,
        enabled: u,
        queryFn: Se,
        staleTime: 1 / 0,
        retry: 2,
      }),
      (t[3] = l),
      (t[4] = u),
      (t[5] = d))
    : (d = t[5]);
  let { data: f } = x(d),
    p;
  return (
    t[6] !== s ||
    t[7] !== a ||
    t[8] !== f ||
    t[9] !== c ||
    t[10] !== n ||
    t[11] !== i ||
    t[12] !== o
      ? ((p =
          o == null || !c || f == null || f.length === 0
            ? null
            : (0, X.jsx)(
                we,
                {
                  items: f,
                  mode: n,
                  onSelect: (e, t) => {
                    s.hasText() ||
                      i.get(Q) == null ||
                      (de(i, a),
                      s.setPromptText(e.prompt_text),
                      W(i, a, e.system_hints ?? []),
                      s.focus(),
                      i.get(U, a).filter(J).length === 1 &&
                        r(i, fe, { suggestionId: e.id, position: ce(t) }));
                  },
                },
                o,
              )),
        (t[6] = s),
        (t[7] = a),
        (t[8] = f),
        (t[9] = c),
        (t[10] = n),
        (t[11] = i),
        (t[12] = o),
        (t[13] = p))
      : (p = t[13]),
    p
  );
}
function J(e) {
  return !e.isBigPaste;
}
async function Se(e) {
  let { signal: t } = e,
    { items: n } = await a.safeGet(`/images/prompt-items`, {
      parameters: { query: { surface: `sketch_followups` } },
      signal: t,
    });
  return be(n ?? []);
}
function Ce(e) {
  return !e.hasText();
}
function we(e) {
  let t = (0, Y.c)(8),
    { items: n, mode: r, onSelect: i } = e,
    a = r === void 0 ? `chat` : r,
    o;
  if (t[0] !== n || t[1] !== i) {
    let e;
    (t[3] === i
      ? (e = t[4])
      : ((e = (e, t) => ({
          id: e.id,
          label: e.title,
          icon: Z[e.id.replace(/,$/, ``)] ?? (0, X.jsx)(s, {}),
          disabled: !1,
          onClick: () => i(e, t),
        })),
        (t[3] = i),
        (t[4] = e)),
      (o = n.map(e)),
      (t[0] = n),
      (t[1] = i),
      (t[2] = o));
  } else o = t[2];
  let c;
  return (
    t[5] !== a || t[6] !== o
      ? ((c = (0, X.jsx)(he, {
          composerMode: a,
          layout: `list`,
          showCloseAction: !1,
          items: o,
        })),
        (t[5] = a),
        (t[6] = o),
        (t[7] = c))
      : (c = t[7]),
    c
  );
}
var Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((Y = D()),
      pe(),
      C(),
      ie(),
      le(),
      ne(),
      b(),
      v(),
      j(),
      w(),
      k(),
      re(),
      me(),
      B(),
      P(),
      V(),
      o(),
      z(),
      p(),
      A(),
      y(),
      N(),
      q(),
      (X = te()),
      (Z = {
        make_art: (0, X.jsx)(S, {}),
        "make-it-art": (0, X.jsx)(S, {}),
        solve_problem: (0, X.jsx)(u, { asset: O, "aria-hidden": !0 }),
        "solve-this-problem": (0, X.jsx)(u, { asset: O, "aria-hidden": !0 }),
        roast_drawing: (0, X.jsx)(u, { asset: _, "aria-hidden": !0 }),
        "critique-my-drawing": (0, X.jsx)(u, { asset: _, "aria-hidden": !0 }),
        explore_logos: (0, X.jsx)(m, {}),
        "turn-it-into-a-logo": (0, X.jsx)(m, {}),
        make_it_realistic: (0, X.jsx)(T, {}),
        "make-it-realistic": (0, X.jsx)(T, {}),
        finish_drawing: (0, X.jsx)(u, { asset: h, "aria-hidden": !0 }),
        "finish-the-drawing": (0, X.jsx)(u, { asset: h, "aria-hidden": !0 }),
        bring_to_life: (0, X.jsx)(u, { asset: d, "aria-hidden": !0 }),
        "bring-it-to-life": (0, X.jsx)(u, { asset: d, "aria-hidden": !0 }),
        make_stickers: (0, X.jsx)(u, { asset: i, "aria-hidden": !0 }),
        make_storybook: (0, X.jsx)(u, { asset: E, "aria-hidden": !0 }),
        animate_drawing: (0, X.jsx)(u, { asset: c, "aria-hidden": !0 }),
      }),
      (Q = f(I, ({ get: e }) => {
        let t = e(R),
          n = e(U, t).filter((e) => !e.isBigPaste);
        return n.every((e) => e.sketchId != null && e.status !== `error`) &&
          !e(H, t) &&
          e(L, t).length === 0
          ? (n.at(-1)?.uploadId ?? null)
          : null;
      })));
  }))();
}
$();
export { xe as SketchHomeSuggestions };
//# sourceMappingURL=followup-suggestions-ff10e3dcb5e7.js.map
