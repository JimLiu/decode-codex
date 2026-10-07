import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  GS as n,
  KS as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  US as c,
  WS as l,
  YS as u,
  ZS as d,
  _7t as f,
  eC as p,
  eln as m,
  f7t as h,
  ikt as g,
  mkt as _,
  sfn as v,
  tC as y,
  y7t as b,
} from "./app-shared-122c56612a72.js";
import {
  Dpn as x,
  KSn as S,
  Opn as C,
  _Xt as w,
  gXt as T,
} from "./app-initial-69cd8dbddec5.js";
function E(e) {
  let o = (0, k.c)(34),
    {
      accountId: s,
      onClose: u,
      onDelete: m,
      projectId: h,
      sourceType: _,
      title: v,
    } = e,
    y = b(g),
    { data: C } = f(x, h),
    T = w(),
    E;
  o[0] !== s || o[1] !== T || o[2] !== y || o[3] !== C?.gizmo
    ? ((E =
        s != null &&
        y === s &&
        S(C?.gizmo.current_user_permission?.can_write, T)),
      (o[0] = s),
      (o[1] = T),
      (o[2] = y),
      (o[3] = C?.gizmo),
      (o[4] = E))
    : (E = o[4]);
  let j = E,
    M;
  o[5] === u
    ? (M = o[6])
    : ((M = (e) => {
        e || u();
      }),
      (o[5] = u),
      (o[6] = M));
  let N;
  o[7] !== j || o[8] !== u || o[9] !== m
    ? ((N = (e) => {
        (e.preventDefault(), j && (u(), m()));
      }),
      (o[7] = j),
      (o[8] = u),
      (o[9] = m),
      (o[10] = N))
    : (N = o[10]);
  let P;
  o[11] === v
    ? (P = o[12])
    : ((P = (0, A.jsx)(p, {
        children: (0, A.jsx)(a, {
          id: `chatgptProjectHome.connectorSources.removeTitle`,
          defaultMessage: `Remove "{title}"?`,
          description: `Title of the confirmation before removing a connected app source from a shared ChatGPT project; title is the displayed source name`,
          values: { title: v },
        }),
      })),
      (o[11] = v),
      (o[12] = P));
  let F;
  o[13] === _
    ? (F = o[14])
    : ((F = (0, A.jsx)(t, {
        children:
          _ === `url`
            ? (0, A.jsx)(a, {
                id: `chatgptProjectHome.connectorSources.removeUrlDescription`,
                defaultMessage: `<bold>This removes this URL from the project for everyone.</bold> It can be added to the project again later.`,
                description: `Warning before removing a saved URL from a shared ChatGPT project; the bold text emphasizes that all collaborators lose this project source`,
                values: { bold: O },
              })
            : (0, A.jsx)(a, {
                id: `chatgptProjectHome.connectorSources.removeDescription`,
                defaultMessage: `<bold>This removes this app from the project for everyone.</bold> It can be added to the project again later.`,
                description: `Warning before removing a connected source from a shared ChatGPT project; the bold text emphasizes that all collaborators lose this project source`,
                values: { bold: D },
              }),
      })),
      (o[13] = _),
      (o[14] = F));
  let I;
  o[15] !== P || o[16] !== F
    ? ((I = (0, A.jsx)(r, {
        children: (0, A.jsx)(n, { title: P, subtitle: F }),
      })),
      (o[15] = P),
      (o[16] = F),
      (o[17] = I))
    : (I = o[17]);
  let L;
  o[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, A.jsx)(a, {
        id: `chatgptProjectHome.connectorSources.removeCancel`,
        defaultMessage: `Cancel`,
        description: `Button that cancels removing a connected app source from a shared ChatGPT project`,
      })),
      (o[18] = L))
    : (L = o[18]);
  let R;
  o[19] === u
    ? (R = o[20])
    : ((R = (0, A.jsx)(i, {
        color: `outline`,
        type: `button`,
        onClick: u,
        children: L,
      })),
      (o[19] = u),
      (o[20] = R));
  let z = !j,
    B;
  o[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (0, A.jsx)(a, {
        id: `chatgptProjectHome.connectorSources.removeConfirm`,
        defaultMessage: `Remove`,
        description: `Button confirming removal of a connected app source from a shared ChatGPT project for all collaborators`,
      })),
      (o[21] = B))
    : (B = o[21]);
  let V;
  o[22] === z
    ? (V = o[23])
    : ((V = (0, A.jsx)(i, {
        color: `danger`,
        type: `submit`,
        disabled: z,
        children: B,
      })),
      (o[22] = z),
      (o[23] = V));
  let H;
  o[24] !== V || o[25] !== R
    ? ((H = (0, A.jsx)(r, { children: (0, A.jsxs)(l, { children: [R, V] }) })),
      (o[24] = V),
      (o[25] = R),
      (o[26] = H))
    : (H = o[26]);
  let U;
  o[27] !== H || o[28] !== N || o[29] !== I
    ? ((U = (0, A.jsxs)(c, {
        className: `select-none`,
        as: `form`,
        onSubmit: N,
        children: [I, H],
      })),
      (o[27] = H),
      (o[28] = N),
      (o[29] = I),
      (o[30] = U))
    : (U = o[30]);
  let W;
  return (
    o[31] !== U || o[32] !== M
      ? ((W = (0, A.jsx)(d, {
          open: !0,
          size: `compact`,
          onOpenChange: M,
          children: U,
        })),
        (o[31] = U),
        (o[32] = M),
        (o[33] = W))
      : (W = o[33]),
    W
  );
}
function D(e) {
  return (0, A.jsx)(`strong`, { children: e });
}
function O(e) {
  return (0, A.jsx)(`strong`, { children: e });
}
var k, A;
function j() {
  return (j = e(() => {
    ((k = v()), h(), o(), _(), s(), y(), u(), C(), T(), (A = m()));
  }))();
}
j();
export { E as ProjectConnectorSourceDeleteDialog };
//# sourceMappingURL=delete-dialog-2f5a8a81cc78.js.map
