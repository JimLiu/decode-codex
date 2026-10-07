import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  C5 as t,
  KS as n,
  Nin as r,
  Oin as i,
  Rin as a,
  YS as o,
  cfn as s,
  eln as c,
  gsn as l,
  qin as u,
  sfn as d,
  vtt as f,
} from "./app-shared-122c56612a72.js";
import {
  $R as p,
  Sz as m,
  ZR as h,
  az as g,
  bz as _,
  ez as v,
  gz as y,
  hz as b,
  iz as x,
  vz as S,
  xz as C,
  yz as w,
} from "./app-initial-69cd8dbddec5.js";
import { n as T, t as E } from "./dialog-shell-a08fd04a0163.js";
function D(e) {
  let i = (0, O.c)(35),
    o,
    s,
    c,
    u,
    d,
    f;
  i[0] === e
    ? ((o = i[1]), (s = i[2]), (c = i[3]), (u = i[4]), (d = i[5]), (f = i[6]))
    : (({
        children: o,
        footer: s,
        headerContent: c,
        isLoading: f,
        onClose: u,
        ...d
      } = e),
      (i[0] = e),
      (i[1] = o),
      (i[2] = s),
      (i[3] = c),
      (i[4] = u),
      (i[5] = d),
      (i[6] = f));
  let p = f !== void 0 && f,
    g = a(),
    [_, b] = (0, k.useState)(),
    C;
  i[7] === g
    ? (C = i[8])
    : ((C = g.formatMessage({
        id: `shareDialog.addPeople`,
        defaultMessage: `Add people or teams`,
        description: `Label of the disabled sharing recipient input while permissions load`,
      })),
      (i[7] = g),
      (i[8] = C));
  let T = C,
    D;
  i[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, A.jsx)(w, {})), (i[9] = D))
    : (D = i[9]);
  let j;
  i[10] !== c || i[11] !== p || i[12] !== T
    ? ((j = p
        ? (0, A.jsx)(n, {
            children: (0, A.jsx)(m, {
              "aria-label": T,
              disabled: !0,
              size: `xl`,
              placeholder: T,
            }),
          })
        : c),
      (i[10] = c),
      (i[11] = p),
      (i[12] = T),
      (i[13] = j))
    : (j = i[13]);
  let M;
  i[14] === p
    ? (M = i[15])
    : ((M = (0, A.jsx)(S, { isLoading: p })), (i[14] = p), (i[15] = M));
  let N;
  i[16] !== j || i[17] !== M
    ? ((N = (0, A.jsxs)(A.Fragment, { children: [j, M] })),
      (i[16] = j),
      (i[17] = M),
      (i[18] = N))
    : (N = i[18]);
  let P;
  i[19] !== s || i[20] !== p || i[21] !== u
    ? ((P =
        p && s == null
          ? (0, A.jsxs)(A.Fragment, {
              children: [
                (0, A.jsx)(`div`, {
                  className: `me-auto`,
                  children: (0, A.jsxs)(l, {
                    color: `primary`,
                    variant: `outline`,
                    size: `xl`,
                    disabled: !0,
                    children: [
                      (0, A.jsx)(t, {}),
                      (0, A.jsx)(r, {
                        id: `shareDialog.copyLink`,
                        defaultMessage: `Copy link`,
                        description: `Button copying a sharing link, disabled while the sharing dialog code loads`,
                      }),
                    ],
                  }),
                }),
                (0, A.jsx)(l, {
                  color: `primary`,
                  size: `xl`,
                  type: `button`,
                  onClick: u,
                  children: (0, A.jsx)(r, {
                    id: `shareDialog.done`,
                    defaultMessage: `Done`,
                    description: `Button closing the sharing dialog when there are no unsaved changes`,
                  }),
                }),
              ],
            })
          : s),
      (i[19] = s),
      (i[20] = p),
      (i[21] = u),
      (i[22] = P))
    : (P = i[22]);
  let F;
  i[23] !== o || i[24] !== p
    ? ((F = p
        ? (0, A.jsxs)(A.Fragment, {
            children: [
              (0, A.jsx)(x, { kind: `link`, children: (0, A.jsx)(h, {}) }),
              (0, A.jsx)(x, { children: (0, A.jsx)(v, {}) }),
            ],
          })
        : o),
      (i[23] = o),
      (i[24] = p),
      (i[25] = F))
    : (F = i[25]);
  let I;
  i[26] !== u || i[27] !== d || i[28] !== N || i[29] !== P || i[30] !== F
    ? ((I = (0, A.jsx)(E, {
        onPortalContainerChange: b,
        ...d,
        headerActions: D,
        onClose: u,
        headerContent: N,
        footer: P,
        children: F,
      })),
      (i[26] = u),
      (i[27] = d),
      (i[28] = N),
      (i[29] = P),
      (i[30] = F),
      (i[31] = I))
    : (I = i[31]);
  let L;
  return (
    i[32] !== _ || i[33] !== I
      ? ((L = (0, A.jsx)(y, { radixPortalContainer: _, children: I })),
        (i[32] = _),
        (i[33] = I),
        (i[34] = L))
      : (L = i[34]),
    L
  );
}
var O, k, A;
function j() {
  return (j = e(() => {
    ((O = d()),
      u(),
      b(),
      C(),
      (k = s()),
      i(),
      o(),
      f(),
      _(),
      T(),
      g(),
      p(),
      (A = c()));
  }))();
}
export { j as n, D as t };
//# sourceMappingURL=dialog-shell-ad3fd12a25bd.js.map
