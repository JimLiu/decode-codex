import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $Rt as n,
  GJt as r,
  H7t as i,
  HE as a,
  Hcn as o,
  KJt as s,
  ME as c,
  Oin as l,
  Opt as u,
  PE as d,
  QJt as f,
  QMt as p,
  R7t as m,
  Rin as ee,
  Tft as h,
  US as te,
  Ucn as g,
  VE as _,
  Y5t as v,
  YS as y,
  ZJt as b,
  ZRt as x,
  ZS as ne,
  Zft as S,
  bE as C,
  cfn as w,
  cft as T,
  cpt as E,
  eC as re,
  eln as D,
  f7t as O,
  lkt as k,
  lpt as A,
  m7t as ie,
  mkt as j,
  n7t as M,
  oft as N,
  rNt as ae,
  sfn as oe,
  tC as se,
  tNt as P,
  wft as F,
  xE as ce,
  y7t as I,
} from "./app-shared-122c56612a72.js";
import {
  a as le,
  d as ue,
  i as L,
  n as R,
  o as z,
  s as B,
  u as V,
} from "./control-dialog-e570c5e51b56.js";
import { a as H, i as de } from "./state-6720cb6ec36d.js";
var U;
function W() {
  return (W = e(() => {
    U =
      `` +
      new URL(`consent-modal-restaurant-2888e7130740.png`, import.meta.url)
        .href;
  }))();
}
var G;
function K() {
  return (K = e(() => {
    G =
      `` +
      new URL(`consent-modal-villa-8440051c898b.png`, import.meta.url).href;
  }))();
}
function fe(e, t) {
  let r = e.get(J);
  r.status === `required` &&
    r.accountId === t &&
    n(e, E, {
      action: A.CHATGPT_ADS_CONSENT_MODAL_ACTION_TYPE_MODAL_SHOWN,
      consentRequired: !0,
      selectionPreselected: !1,
    });
}
async function pe(e, t, r) {
  let i = e.get(J);
  if (i.status !== `required` || i.accountId !== t) return !1;
  let a = r === `personalized`;
  return (await H(
    e,
    t,
    { feature: `bazaar_personalization_enabled`, value: a },
    `consent`,
  ))
    ? (n(e, E, {
        action: a
          ? A.CHATGPT_ADS_CONSENT_MODAL_ACTION_TYPE_SAVE_PERSONALIZATION_ENABLED
          : A.CHATGPT_ADS_CONSENT_MODAL_ACTION_TYPE_SAVE_PERSONALIZATION_DISABLED,
        consentRequired: !0,
        personalizationEnabled: a,
        selectionPreselected: !1,
      }),
      !0)
    : !1;
}
var q, J;
function Y() {
  return (Y = e(() => {
    (u(),
      O(),
      a(),
      h(),
      T(),
      x(),
      s(),
      de(),
      p(),
      (q = i(
        r,
        ({ get: e }) => {
          let t = e(P);
          return t == null ? null : F(t);
        },
        ({ get: e, set: t }) => {
          let n = e(P);
          if (n == null) return;
          let r = () => t(F(n));
          return (n.on(`values_updated`, r), () => n.off(`values_updated`, r));
        },
      )),
      (J = m(r, ({ get: e }) => {
        let n = e(_, { name: `chatgpt.ads` }),
          r = e(S);
        if (n.isLoading) return { status: `loading` };
        if (!n.isCapable || r == null) return { status: `inactive` };
        let i = e(N),
          a = e(q),
          o = e(t, `3274900344`);
        return i.isLoading || a == null || e(ae)
          ? { status: `loading` }
          : a.variant == null ||
              (!o &&
                (!a.enabled ||
                  i.data?.bazaarConsentRequired !== !0 ||
                  i.data.bazaarPersonalizationUnavailable))
            ? { status: `inactive` }
            : {
                status: `required`,
                accountId: r,
                variant: a.variant,
                isTwoStep: a.isTwoStep,
              };
      })));
  }))();
}
function me(e) {
  let t = (0, X.c)(6),
    { children: n } = e,
    r = I(J),
    i = I(k),
    { pathname: a } = M();
  if (r.status === `inactive`) {
    let e;
    return (
      t[0] === n
        ? (e = t[1])
        : ((e = (0, Q.jsx)(Q.Fragment, { children: n })),
          (t[0] = n),
          (t[1] = e)),
      e
    );
  }
  if (r.status === `loading` || a.startsWith(`/settings`)) return null;
  let o = `${r.accountId}:${i}`,
    s;
  return (
    t[2] !== n || t[3] !== r || t[4] !== o
      ? ((s = (0, Q.jsx)(he, { state: r, children: n }, o)),
        (t[2] = n),
        (t[3] = r),
        (t[4] = o),
        (t[5] = s))
      : (s = t[5]),
    s
  );
}
function he(e) {
  let t = (0, X.c)(4),
    { state: n, children: r } = e,
    [i, a] = (0, Z.useState)(!1),
    o;
  return (
    t[0] !== r || t[1] !== i || t[2] !== n
      ? ((o = i
          ? (0, Q.jsx)(Q.Fragment, { children: r })
          : (0, Q.jsx)(ge, {
              accountId: n.accountId,
              variant: n.variant,
              isTwoStep: n.isTwoStep,
              onSaved: () => a(!0),
            })),
        (t[0] = r),
        (t[1] = i),
        (t[2] = n),
        (t[3] = o))
      : (o = t[3]),
    o
  );
}
function ge(e) {
  let t = (0, X.c)(43),
    { accountId: n, variant: i, isTwoStep: a, onSaved: s } = e,
    c = ie(r),
    l = ee(),
    u = ce(),
    [d, p] = (0, Z.useState)(null),
    m = (0, Z.useRef)(!1),
    h;
  t[0] !== n || t[1] !== c
    ? ((h = (e) => pe(c, n, e)), (t[0] = n), (t[1] = c), (t[2] = h))
    : (h = t[2]);
  let g;
  t[3] === s
    ? (g = t[4])
    : ((g = (e) => {
        e && s();
      }),
      (t[3] = s),
      (t[4] = g));
  let _;
  t[5] !== h || t[6] !== g
    ? ((_ = { mutationFn: h, onSuccess: g }),
      (t[5] = h),
      (t[6] = g),
      (t[7] = _))
    : (_ = t[7]);
  let { mutate: v, isPending: y, data: b } = f(_),
    x = u && `dark`,
    S;
  t[8] === x ? (S = t[9]) : ((S = o(z.scope, x)), (t[8] = x), (t[9] = S));
  let C;
  t[10] !== n || t[11] !== c
    ? ((C = {
        "aria-describedby": void 0,
        onEscapeKeyDown: _e,
        onOpenAutoFocus: () => {
          m.current || ((m.current = !0), fe(c, n));
        },
      }),
      (t[10] = n),
      (t[11] = c),
      (t[12] = C))
    : (C = t[12]);
  let w;
  t[13] !== y || t[14] !== a || t[15] !== v || t[16] !== d
    ? ((w = (e) => {
        (e.preventDefault(), a && d != null && !y && v(d));
      }),
      (t[13] = y),
      (t[14] = a),
      (t[15] = v),
      (t[16] = d),
      (t[17] = w))
    : (w = t[17]);
  let T;
  t[18] !== l || t[19] !== i
    ? ((T = ue(l, i)), (t[18] = l), (t[19] = i), (t[20] = T))
    : (T = t[20]);
  let E;
  t[21] === T
    ? (E = t[22])
    : ((E = (0, Q.jsx)(re, { className: `sr-only`, children: T })),
      (t[21] = T),
      (t[22] = E));
  let D;
  t[23] !== y || t[24] !== v
    ? ((D = (e) => {
        y || v(e);
      }),
      (t[23] = y),
      (t[24] = v),
      (t[25] = D))
    : (D = t[25]);
  let O;
  t[26] !== y || t[27] !== a || t[28] !== d || t[29] !== D || t[30] !== i
    ? ((O = (0, Q.jsx)(V, {
        consentModalVariant: i,
        isTwoStepModal: a,
        isSaving: y,
        selection: d,
        onSelectionChange: p,
        onSave: D,
        firstAdImage: G,
        secondAdImage: U,
        Button: ve,
      })),
      (t[26] = y),
      (t[27] = a),
      (t[28] = d),
      (t[29] = D),
      (t[30] = i),
      (t[31] = O))
    : (O = t[31]);
  let k;
  t[32] === b
    ? (k = t[33])
    : ((k = b === !1 ? (0, Q.jsx)(R, {}) : null), (t[32] = b), (t[33] = k));
  let A;
  t[34] !== O || t[35] !== k || t[36] !== w || t[37] !== E
    ? ((A = (0, Q.jsxs)(te, {
        as: `form`,
        variant: `chatgpt`,
        onSubmit: w,
        children: [E, O, k],
      })),
      (t[34] = O),
      (t[35] = k),
      (t[36] = w),
      (t[37] = E),
      (t[38] = A))
    : (A = t[38]);
  let j;
  return (
    t[39] !== A || t[40] !== S || t[41] !== C
      ? ((j = (0, Q.jsx)(ne, {
          open: !0,
          variant: `chatgpt`,
          size: `compact`,
          showDialogClose: !1,
          shouldIgnoreClickOutside: !0,
          contentClassName: S,
          contentProps: C,
          children: A,
        })),
        (t[39] = A),
        (t[40] = S),
        (t[41] = C),
        (t[42] = j))
      : (j = t[42]),
    j
  );
}
function _e(e) {
  return e.preventDefault();
}
function ve(e) {
  let t = (0, X.c)(15),
    n,
    r,
    i,
    a;
  if (t[0] !== e) {
    let { as: o, fullWidth: s, visuallyDisabled: c, className: l, ...u } = e;
    ((r = s),
      (a = c),
      (n = l),
      (i = u),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a));
  } else ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]));
  let s = r && `w-full`,
    l;
  t[5] !== n || t[6] !== s
    ? ((l = o(n, s)), (t[5] = n), (t[6] = s), (t[7] = l))
    : (l = t[7]);
  let u = i.color === `primary` ? `submit` : `button`,
    d = i.color === `primary` ? void 0 : i.onClick,
    f = i.size ?? `dialogAction`,
    p = i.disabled || a,
    m;
  return (
    t[8] !== i ||
    t[9] !== l ||
    t[10] !== u ||
    t[11] !== d ||
    t[12] !== f ||
    t[13] !== p
      ? ((m = (0, Q.jsx)(c, {
          ...i,
          className: l,
          type: u,
          onClick: d,
          size: f,
          disabled: p,
        })),
        (t[8] = i),
        (t[9] = l),
        (t[10] = u),
        (t[11] = d),
        (t[12] = f),
        (t[13] = p),
        (t[14] = m))
      : (m = t[14]),
    m
  );
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = oe()),
      B(),
      b(),
      g(),
      O(),
      (Z = w()),
      l(),
      v(),
      j(),
      d(),
      se(),
      y(),
      s(),
      C(),
      W(),
      K(),
      Y(),
      L(),
      le(),
      (Q = D()));
  }))();
}
$();
export { me as ChatGptAdsConsentBoundary };
//# sourceMappingURL=consent-9667911ae704.js.map
