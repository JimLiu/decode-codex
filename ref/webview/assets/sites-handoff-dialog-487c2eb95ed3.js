const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./sites-handoff-c9a478bf592d.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./sites-target-dd66b5e41f46.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  $un as n,
  GJt as r,
  GS as i,
  KJt as a,
  KS as o,
  ME as s,
  Nin as c,
  Oin as l,
  PE as u,
  Qun as d,
  Rin as f,
  US as p,
  WS as m,
  Y5t as h,
  YS as g,
  ZS as _,
  cfn as v,
  dDt as y,
  eC as b,
  eln as x,
  f7t as S,
  i7t as C,
  m7t as w,
  n7t as T,
  pDt as E,
  sfn as D,
  tC as O,
} from "./app-shared-122c56612a72.js";
import { i as k, r as A, t as j } from "./sites-target-dd66b5e41f46.js";
function M(e) {
  let t = (0, F.c)(26),
    { target: n, entryPath: i, sourcePath: a, onClose: o } = e,
    s = w(r),
    c = f(),
    l = C(),
    { pathname: u } = T(),
    d = (0, I.useRef)(null),
    [p, m] = (0, I.useState)(!1),
    [h, g] = (0, I.useState)(null),
    _;
  t[0] === o
    ? (_ = t[1])
    : ((_ = () => {
        (d.current?.abort(), o());
      }),
      (t[0] = o),
      (t[1] = _));
  let v = _,
    b = (0, I.useEffectEvent)(v),
    x;
  t[2] !== b || t[3] !== i || t[4] !== u || t[5] !== a
    ? ((x = () => {
        u !== i && u !== a && b();
      }),
      (t[2] = b),
      (t[3] = i),
      (t[4] = u),
      (t[5] = a),
      (t[6] = x))
    : (x = t[6]);
  let S;
  (t[7] !== i || t[8] !== u || t[9] !== a
    ? ((S = [i, u, a]), (t[7] = i), (t[8] = u), (t[9] = a), (t[10] = S))
    : (S = t[10]),
    (0, I.useEffect)(x, S));
  let E, D;
  (t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = () => () => d.current?.abort()), (D = []), (t[11] = E), (t[12] = D))
    : ((E = t[11]), (D = t[12])),
    (0, I.useEffect)(E, D));
  let O;
  t[13] !== c || t[14] !== l || t[15] !== o || t[16] !== s || t[17] !== n
    ? ((O = async () => {
        if (d.current != null) return;
        let e = new AbortController();
        ((d.current = e), m(!0), g(null));
        try {
          let { submitSitesHandoff: t } = await N(),
            r = await t(s, { target: n, intl: c, signal: e.signal });
          e.signal.aborted || (l(`${y(r)}?surface=work`), o());
        } catch (t) {
          let n = t;
          e.signal.aborted ||
            g(c.formatMessage(k[n instanceof j ? n.reason : `failed`]));
        }
        ((d.current = null), e.signal.aborted || m(!1));
      }),
      (t[13] = c),
      (t[14] = l),
      (t[15] = o),
      (t[16] = s),
      (t[17] = n),
      (t[18] = O))
    : (O = t[18]);
  let A = O,
    M;
  return (
    t[19] !== p ||
    t[20] !== v ||
    t[21] !== h ||
    t[22] !== u ||
    t[23] !== a ||
    t[24] !== A
      ? ((M =
          u === a
            ? (0, L.jsx)(P, {
                busy: p,
                error: h,
                onContinue: () => void A(),
                onCancel: v,
              })
            : null),
        (t[19] = p),
        (t[20] = v),
        (t[21] = h),
        (t[22] = u),
        (t[23] = a),
        (t[24] = A),
        (t[25] = M))
      : (M = t[25]),
    M
  );
}
function N() {
  return d(
    () => import(`./sites-handoff-c9a478bf592d.js`),
    __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
    import.meta.url,
  );
}
function P(e) {
  let n = (0, F.c)(24),
    { busy: r, error: a, onContinue: l, onCancel: u } = e,
    d;
  n[0] === u
    ? (d = n[1])
    : ((d = (e) => {
        e || u();
      }),
      (n[0] = u),
      (n[1] = d));
  let f;
  n[2] === l
    ? (f = n[3])
    : ((f = (e) => {
        (e.preventDefault(), l());
      }),
      (n[2] = l),
      (n[3] = f));
  let h;
  n[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, L.jsx)(b, {
        children: (0, L.jsx)(c, {
          id: `sitesPreview.handoff.title`,
          defaultMessage: `Continue your website in Work`,
          description: `Title of the confirmation dialog after returning from a Sites preview upgrade. Work is the product mode name.`,
        }),
      })),
      (n[4] = h))
    : (h = n[4]);
  let g;
  n[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, L.jsx)(o, {
        children: (0, L.jsx)(i, {
          title: h,
          subtitle: (0, L.jsx)(t, {
            children: (0, L.jsx)(c, {
              id: `sitesPreview.handoff.description`,
              defaultMessage: `Work will start a new conversation and prepare your site for publishing`,
              description: `Explains what confirming the Sites checkout-return dialog will do. Work is the product mode name.`,
            }),
          }),
        }),
      })),
      (n[5] = g))
    : (g = n[5]);
  let v;
  n[6] === a
    ? (v = n[7])
    : ((v =
        a == null
          ? null
          : (0, L.jsx)(o, {
              children: (0, L.jsx)(`p`, {
                role: `alert`,
                className: `text-danger`,
                children: a,
              }),
            })),
      (n[6] = a),
      (n[7] = v));
  let y;
  n[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, L.jsx)(c, {
        id: `sitesPreview.handoff.cancel`,
        defaultMessage: `Cancel`,
        description: `Dismisses the Sites checkout-return dialog without starting a Work task.`,
      })),
      (n[8] = y))
    : (y = n[8]);
  let x;
  n[9] === u
    ? (x = n[10])
    : ((x = (0, L.jsx)(s, {
        type: `button`,
        color: `secondary`,
        onClick: u,
        children: y,
      })),
      (n[9] = u),
      (n[10] = x));
  let S;
  n[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, L.jsx)(c, {
        id: `sitesPreview.handoff.continue`,
        defaultMessage: `Continue in Work`,
        description: `Confirms starting a new Work task from the saved Sites preview. Short button label.`,
      })),
      (n[11] = S))
    : (S = n[11]);
  let C;
  n[12] === r
    ? (C = n[13])
    : ((C = (0, L.jsx)(s, {
        type: `submit`,
        color: `primary`,
        loading: r,
        children: S,
      })),
      (n[12] = r),
      (n[13] = C));
  let w;
  n[14] !== x || n[15] !== C
    ? ((w = (0, L.jsx)(o, { children: (0, L.jsxs)(m, { children: [x, C] }) })),
      (n[14] = x),
      (n[15] = C),
      (n[16] = w))
    : (w = n[16]);
  let T;
  n[17] !== w || n[18] !== f || n[19] !== v
    ? ((T = (0, L.jsxs)(p, {
        className: `select-none`,
        as: `form`,
        onSubmit: f,
        children: [g, v, w],
      })),
      (n[17] = w),
      (n[18] = f),
      (n[19] = v),
      (n[20] = T))
    : (T = n[20]);
  let E;
  return (
    n[21] !== d || n[22] !== T
      ? ((E = (0, L.jsx)(_, {
          open: !0,
          size: `compact`,
          onOpenChange: d,
          children: T,
        })),
        (n[21] = d),
        (n[22] = T),
        (n[23] = E))
      : (E = n[23]),
    E
  );
}
var F, I, L;
function R() {
  return (R = e(() => {
    ((F = D()),
      S(),
      (I = v()),
      l(),
      h(),
      u(),
      O(),
      g(),
      a(),
      E(),
      A(),
      (L = x()),
      n());
  }))();
}
R();
export { M as SitesHandoffDialog };
//# sourceMappingURL=sites-handoff-dialog-487c2eb95ed3.js.map
