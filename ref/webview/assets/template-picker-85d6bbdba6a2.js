const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./hosted-template-picker.browser-d3cc9cd31295.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./hosted-template-catalog-f7b775a076c7.js",
      "./template-browser-view-ccc22f9fae02.js",
      "./base-carousel-b4b1c32fa90a.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  Oin as n,
  Qun as r,
  Rin as i,
  TE as a,
  XX as o,
  YH as s,
  bR as c,
  cfn as l,
  eln as u,
  f7t as d,
  m7t as f,
  oR as p,
  qX as m,
  sfn as h,
  wE as g,
  y7t as _,
} from "./app-shared-122c56612a72.js";
import {
  $In as v,
  CRt as y,
  Cbt as b,
  ERt as x,
  EYt as S,
  GRt as C,
  Ggn as w,
  HIn as T,
  Hz as E,
  Id as D,
  NYt as O,
  Pd as k,
  SRt as A,
  Sbt as j,
  Vz as M,
  WRt as N,
  e_n as P,
  hRt as F,
  kRt as I,
  qgn as L,
  vRt as R,
  wbt as z,
  xRt as B,
  yRt as V,
} from "./app-initial-69cd8dbddec5.js";
import { Ch as H, Sh as U } from "./app-primary-1a9a7a89414a.js";
import { n as W, t as G } from "./template-browser-view-ccc22f9fae02.js";
import { n as K, t as ee } from "./local-template-catalog-f1bbfe0b2603.js";
function te(e) {
  let t = (0, q.c)(37),
    {
      category: n,
      visible: r,
      canUseTemplateAttachments: a,
      onAddFileAssetAttachment: o,
      placement: s,
    } = e,
    c = a !== void 0 && a,
    l = s === void 0 ? `top` : s,
    u = f(T),
    d = b(),
    h = i(),
    g = _(P),
    v = _(L),
    [S, w] = (0, J.useState)(!1),
    E;
  t[0] !== d || t[1] !== u
    ? ((E = () => {
        (w(!1), R(u), d.focus());
      }),
      (t[0] = d),
      (t[1] = u),
      (t[2] = E))
    : (E = t[2]);
  let D = E,
    O;
  t[3] === n ? (O = t[4]) : ((O = [n]), (t[3] = n), (t[4] = O));
  let k = r || S,
    A;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = () => w(!1)), (t[5] = A))
    : (A = t[5]);
  let j;
  t[6] === u ? (j = t[7]) : ((j = (e) => x(u, e)), (t[6] = u), (t[7] = j));
  let M;
  t[8] !== D || t[9] !== d
    ? ((M = (e) => {
        (d.appendPromptText(e), D());
      }),
      (t[8] = D),
      (t[9] = d),
      (t[10] = M))
    : (M = t[10]);
  let N;
  t[11] !== D || t[12] !== d || t[13] !== h || t[14] !== u
    ? ((N = (e, t) => {
        let n = !1;
        (d.view.state.doc.descendants((t) => {
          t.type.name === `skillMention` && t.attrs.path === e.path && (n = !0);
        }),
          n || (C(d, p(e, m(t.type)), h), I(u, e)),
          D());
      }),
      (t[11] = D),
      (t[12] = d),
      (t[13] = h),
      (t[14] = u),
      (t[15] = N))
    : (N = t[15]);
  let z;
  t[16] !== c || t[17] !== D || t[18] !== o || t[19] !== u
    ? ((z =
        c && o
          ? async (e) => {
              let t = u.get(B),
                n = u.get(F).selection,
                r = await o({ assetUrl: e.assetUrl, label: e.filename });
              r != null &&
                (y(u, { attachmentPath: r.path, journey: t, templateId: e.id }),
                u.get(F).selection === n && D());
            }
          : void 0),
      (t[16] = c),
      (t[17] = D),
      (t[18] = o),
      (t[19] = u),
      (t[20] = z))
    : (z = t[20]);
  let V;
  t[21] !== n || t[22] !== D || t[23] !== S || t[24] !== l || t[25] !== r
    ? ((V = (e) =>
        (0, Y.jsx)(G, {
          ...e,
          category: n,
          visible: r,
          placement: l,
          galleryOpen: S,
          setGalleryOpen: w,
          closeBrowser: D,
        })),
      (t[21] = n),
      (t[22] = D),
      (t[23] = S),
      (t[24] = l),
      (t[25] = r),
      (t[26] = V))
    : (V = t[26]);
  let H;
  return (
    t[27] !== v ||
    t[28] !== g ||
    t[29] !== z ||
    t[30] !== V ||
    t[31] !== O ||
    t[32] !== k ||
    t[33] !== j ||
    t[34] !== M ||
    t[35] !== N
      ? ((H = (0, Y.jsx)(ee, {
          hostId: g,
          cwd: v,
          categories: O,
          enabled: k,
          onClose: A,
          onCreate: j,
          onPrompt: M,
          onUseSkill: N,
          onUseAsset: z,
          children: V,
        })),
        (t[27] = v),
        (t[28] = g),
        (t[29] = z),
        (t[30] = V),
        (t[31] = O),
        (t[32] = k),
        (t[33] = j),
        (t[34] = M),
        (t[35] = N),
        (t[36] = H))
      : (H = t[36]),
    H
  );
}
var q, J, Y;
function X() {
  return (X = e(() => {
    ((q = h()),
      o(),
      d(),
      (J = l()),
      n(),
      c(),
      j(),
      v(),
      w(),
      N(),
      A(),
      V(),
      K(),
      W(),
      (Y = u()));
  }))();
}
function ne(e) {
  let t = (0, Z.c)(12),
    n = f(T),
    r = _(F),
    i = b(),
    a = z(i, re),
    o;
  t[0] === n ? (o = t[1]) : ((o = (e) => n.set(F, e)), (t[0] = n), (t[1] = o));
  let s;
  t[2] !== a || t[3] !== r || t[4] !== o
    ? ((s = { state: r, onStateChange: o, temporarilyHidden: a }),
      (t[2] = a),
      (t[3] = r),
      (t[4] = o),
      (t[5] = s))
    : (s = t[5]);
  let { model: c } = H(s),
    l = _(P),
    u = _(L);
  if (c.category == null) return null;
  let d;
  return (
    t[6] !== u ||
    t[7] !== l ||
    t[8] !== c.category ||
    t[9] !== c.visible ||
    t[10] !== e
      ? ((d = (0, Q.jsx)(M, {
          children: (0, Q.jsx)(
            te,
            { ...e, category: c.category, visible: c.visible },
            `${l}:${u}`,
          ),
        })),
        (t[6] = u),
        (t[7] = l),
        (t[8] = c.category),
        (t[9] = c.visible),
        (t[10] = e),
        (t[11] = d))
      : (d = t[11]),
    d
  );
}
function re(e) {
  return D(e.view.state);
}
var Z, Q;
function $() {
  return ($ = e(() => {
    ((Z = h()),
      S(),
      U(),
      d(),
      E(),
      k(),
      j(),
      g(),
      s(),
      v(),
      w(),
      V(),
      X(),
      (Q = u()),
      t(),
      a(async () => {
        let [{ BrowserTemplatePicker: e }, t] = await Promise.all([
          r(
            () => import(`./hosted-template-picker.browser-d3cc9cd31295.js`),
            __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8]),
            import.meta.url,
          ),
          O(),
        ]);
        return (n) => (0, Q.jsx)(e, { ...n, skillData: t });
      }));
  }))();
}
$();
export { ne as ArtifactTemplatePicker };
//# sourceMappingURL=template-picker-85d6bbdba6a2.js.map
