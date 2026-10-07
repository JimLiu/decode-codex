import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  Fyt as n,
  GJt as r,
  GS as i,
  IKt as a,
  KF as o,
  KJt as s,
  KS as c,
  ME as l,
  NKt as u,
  Nin as d,
  Oin as f,
  PE as p,
  Q$ as m,
  US as ee,
  Uyt as h,
  WF as g,
  WS as _,
  Y5t as v,
  YS as y,
  ZS as te,
  a_t as b,
  e1 as x,
  eC as S,
  eln as C,
  f7t as w,
  i7t as T,
  ikt as E,
  l_t as D,
  lkt as O,
  m7t as k,
  mkt as A,
  rFt as j,
  sfn as M,
  t1 as N,
  tC as P,
  tFt as F,
  u_t as I,
} from "./app-shared-122c56612a72.js";
import {
  Fhn as L,
  GJ as R,
  Ihn as z,
  Onn as B,
  Tnn as V,
  cJt as H,
  fhn as U,
  phn as W,
  qJ as G,
  uJt as K,
} from "./app-initial-69cd8dbddec5.js";
import { i as q, t as J } from "./onboarding-session-6f085f8810d5.js";
function Y(e) {
  let t = (0, Z.c)(10),
    { orbitId: i, orbitName: a, thread: s, onClose: c } = e,
    l = k(r),
    d = T(),
    f;
  t[0] !== d || t[1] !== c || t[2] !== i || t[3] !== l || t[4] !== s
    ? ((f = () => {
        let e = l.get(I) && l.get(D) === s.threadId;
        (U(l, i, s, () => {
          let t = l.get(E),
            r = l.get(O);
          t != null && r != null && J(l, t, r);
          let { pathname: i } = l.get(F),
            a = l.get(n, s.threadId);
          (i === x(s.threadId) ||
            i === `/local/${s.threadId}` ||
            (a != null && i === `/local/${a}`)) &&
            (u(l),
            l.get(o) || e
              ? d(m, { replace: !0 })
              : l.get(K)
                ? G(l, { cloudOnly: !0, isFirstAeon: !l.get(B), replace: !0 })
                : d(`/`, { replace: !0 }));
        }),
          c());
      }),
      (t[0] = d),
      (t[1] = c),
      (t[2] = i),
      (t[3] = l),
      (t[4] = s),
      (t[5] = f))
    : (f = t[5]);
  let p;
  return (
    t[6] !== c || t[7] !== a || t[8] !== f
      ? ((p = (0, Q.jsx)(X, { orbitName: a, onConfirm: f, onClose: c })),
        (t[6] = c),
        (t[7] = a),
        (t[8] = f),
        (t[9] = p))
      : (p = t[9]),
    p
  );
}
function X(e) {
  let n = (0, Z.c)(25),
    { orbitName: r, onConfirm: a, onClose: o } = e,
    s;
  n[0] === o
    ? (s = n[1])
    : ((s = (e) => {
        e || o();
      }),
      (n[0] = o),
      (n[1] = s));
  let u;
  n[2] === a
    ? (u = n[3])
    : ((u = (e) => {
        (e.preventDefault(), a());
      }),
      (n[2] = a),
      (n[3] = u));
  let f;
  n[4] === r ? (f = n[5]) : ((f = z(r)), (n[4] = r), (n[5] = f));
  let p = !f,
    m;
  n[6] !== r || n[7] !== p
    ? ((m = (0, Q.jsx)(S, {
        className: `contents`,
        children: (0, Q.jsx)(d, {
          id: `restricted.aeon.resetOrbit.title.named.dot`,
          defaultMessage: `Delete {hasOrbitName, select, true {“{orbitName}”} other {your dot}}?`,
          description: `Title of the confirmation dialog for deleting the dot. Use its custom name when present; dot is the untranslated term for the user's agent.`,
          values: { orbitName: r, hasOrbitName: p },
        }),
      })),
      (n[6] = r),
      (n[7] = p),
      (n[8] = m))
    : (m = n[8]);
  let h;
  n[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, Q.jsx)(t, {
        className: `contents`,
        children: (0, Q.jsx)(d, {
          id: `restricted.aeon.resetOrbit.description`,
          defaultMessage: `This will archive your conversations with this dot and delete its memories and scheduled tasks. Chats it created will be kept. This can’t be undone.`,
          description: `Warning that deleting a dot archives conversations with the dot and deletes its memories and scheduled tasks, but keeps the separate chats it created. The action cannot be undone. Keep the singular term dot untranslated.`,
        }),
      })),
      (n[9] = h))
    : (h = n[9]);
  let g;
  n[10] === m
    ? (g = n[11])
    : ((g = (0, Q.jsx)(c, {
        children: (0, Q.jsx)(i, {
          titleClassName: `pe-8`,
          title: m,
          subtitle: h,
        }),
      })),
      (n[10] = m),
      (n[11] = g));
  let v;
  n[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, Q.jsx)(d, {
        id: `restricted.aeon.resetOrbit.cancel`,
        defaultMessage: `Cancel`,
        description: `Button that cancels deleting a cloud dot`,
      })),
      (n[12] = v))
    : (v = n[12]);
  let y;
  n[13] === o
    ? (y = n[14])
    : ((y = (0, Q.jsx)(l, {
        autoFocus: !0,
        color: `secondary`,
        type: `button`,
        onClick: o,
        children: v,
      })),
      (n[13] = o),
      (n[14] = y));
  let b;
  n[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, Q.jsx)(l, {
        color: `danger`,
        type: `submit`,
        children: (0, Q.jsx)(d, {
          id: `restricted.aeon.resetOrbit.confirm`,
          defaultMessage: `Delete`,
          description: `Button that confirms deleting the dot named in the dialog title`,
        }),
      })),
      (n[15] = b))
    : (b = n[15]);
  let x;
  n[16] === y
    ? (x = n[17])
    : ((x = (0, Q.jsx)(c, { children: (0, Q.jsxs)(_, { children: [y, b] }) })),
      (n[16] = y),
      (n[17] = x));
  let C;
  n[18] !== x || n[19] !== u || n[20] !== g
    ? ((C = (0, Q.jsxs)(ee, {
        as: `form`,
        className: `select-none`,
        onSubmit: u,
        children: [g, x],
      })),
      (n[18] = x),
      (n[19] = u),
      (n[20] = g),
      (n[21] = C))
    : (C = n[21]);
  let w;
  return (
    n[22] !== s || n[23] !== C
      ? ((w = (0, Q.jsx)(te, {
          open: !0,
          size: `compact`,
          dialogCloseClassName: `rtl:start-auto rtl:end-4`,
          onOpenChange: s,
          children: C,
        })),
        (n[22] = s),
        (n[23] = C),
        (n[24] = w))
      : (w = n[24]),
    w
  );
}
var Z, Q;
function $() {
  return ($ = e(() => {
    ((Z = M()),
      w(),
      f(),
      v(),
      j(),
      A(),
      p(),
      P(),
      y(),
      a(),
      V(),
      N(),
      s(),
      h(),
      g(),
      H(),
      q(),
      L(),
      W(),
      b(),
      R(),
      (Q = C()));
  }))();
}
$();
export { Y as DeleteOrbitDialog };
//# sourceMappingURL=delete-orbit-dialog-2137cc54985c.js.map
