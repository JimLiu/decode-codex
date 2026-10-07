import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  GS as n,
  IKt as r,
  KS as i,
  LKt as a,
  ME as o,
  Nin as s,
  Oin as c,
  PE as l,
  PKt as u,
  QT as d,
  RKt as f,
  Rin as ee,
  US as te,
  V0t as p,
  WS as ne,
  XT as re,
  YS as m,
  ZS as ie,
  cfn as h,
  eC as ae,
  eln as g,
  i3 as oe,
  sfn as _,
  tC as v,
  vYt as y,
  vtt as b,
} from "./app-shared-122c56612a72.js";
import { GR as x, WR as se } from "./app-initial-69cd8dbddec5.js";
import { a as ce, r as S } from "./use-workspace-users-ee9dc4da333e.js";
function C(e) {
  let r = (0, w.c)(65),
    { emails: a, onConfirm: c, onClose: l } = e,
    u = ee(),
    [d, f] = (0, T.useState)(``),
    p;
  r[0] === a ? (p = r[1]) : ((p = new Set(a.map(fe))), (r[0] = a), (r[1] = p));
  let m;
  r[2] === p ? (m = r[3]) : ((m = [...p].map(de)), (r[2] = p), (r[3] = m));
  let [h, g] = (0, T.useState)(m),
    [_, v] = (0, T.useState)(null),
    { data: y, isPending: b, isFetching: x, isError: S, refetch: C } = ce(d),
    D;
  r[4] === h ? (D = r[5]) : ((D = new Set(h.map(ue))), (r[4] = h), (r[5] = D));
  let O = D,
    k;
  r[6] !== O || r[7] !== y
    ? ((k = y?.flatMap((e) => {
        let t = e.email?.trim().toLowerCase();
        return t && !O.has(t)
          ? [{ id: t, label: e.name || t, secondaryLabel: t, chipLabel: t }]
          : [];
      })),
      (r[6] = O),
      (r[7] = y),
      (r[8] = k))
    : (k = r[8]);
  let A = k,
    j;
  r[9] === u
    ? (j = r[10])
    : ((j = u.formatMessage({
        id: `defenseFactory.editors.search.label`,
        defaultMessage: `Search workspace members`,
        description: `Placeholder and accessible label in the host-owned people picker for repository monitoring editors; search by name or email`,
      })),
      (r[9] = u),
      (r[10] = j));
  let M = j,
    N;
  r[11] === u
    ? (N = r[12])
    : ((N = u.formatMessage({
        id: `defenseFactory.editors.search.retry`,
        defaultMessage: `Retry search`,
        description: `Accessible label and tooltip for retrying a failed workspace member search in the host-owned monitoring editor picker`,
      })),
      (r[11] = u),
      (r[12] = N));
  let P = N,
    F;
  r[13] === l
    ? (F = r[14])
    : ((F = (e) => !e && l()), (r[13] = l), (r[14] = F));
  let I;
  r[15] !== c || r[16] !== h
    ? ((I = (e) => {
        (e.preventDefault(), c(h.map(le)));
      }),
      (r[15] = c),
      (r[16] = h),
      (r[17] = I))
    : (I = r[17]);
  let L;
  r[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, E.jsx)(ae, {
        children: (0, E.jsx)(s, {
          id: `defenseFactory.editors.title`,
          defaultMessage: `Choose editors`,
          description: `Title of the host-owned dialog for choosing workspace members who may edit repository monitoring`,
        }),
      })),
      (r[18] = L))
    : (L = r[18]);
  let R;
  r[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, E.jsx)(n, {
        title: L,
        subtitle: (0, E.jsx)(t, {
          className: `contents`,
          children: (0, E.jsx)(s, {
            id: `defenseFactory.editors.description`,
            defaultMessage: `Only the people you choose are shared with Codex Security. Save monitoring settings to apply access changes.`,
            description: `Privacy and save behavior of the host-owned editor picker: search results remain in the host, and the selected people are returned to the Codex Security plugin only after confirmation`,
          }),
        }),
      })),
      (r[19] = R))
    : (R = r[19]);
  let z;
  r[20] !== x || r[21] !== b || r[22] !== d
    ? ((z = d.trim() !== `` && (b || x)),
      (r[20] = x),
      (r[21] = b),
      (r[22] = d),
      (r[23] = z))
    : (z = r[23]);
  let B;
  r[24] === u
    ? (B = r[25])
    : ((B = u.formatMessage({
        id: `defenseFactory.editors.search.loading`,
        defaultMessage: `Searching…`,
        description: `Loading status while searching workspace members in the monitoring editor picker`,
      })),
      (r[24] = u),
      (r[25] = B));
  let V;
  r[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, E.jsx)(s, {
        id: `defenseFactory.editors.search.empty`,
        defaultMessage: `No workspace members found`,
        description: `Empty search result in the monitoring editor picker`,
      })),
      (r[26] = V))
    : (V = r[26]);
  let H;
  r[27] === u
    ? (H = r[28])
    : ((H = (e) =>
        u.formatMessage(
          {
            id: `defenseFactory.editors.remove`,
            defaultMessage: `Remove {email}`,
            description: `Accessible label on a selected editor chip's remove button; email identifies the workspace member`,
          },
          { email: e.id },
        )),
      (r[27] = u),
      (r[28] = H));
  let U, W;
  r[29] === h
    ? ((U = r[30]), (W = r[31]))
    : ((U = (e) => g(h.filter((t) => t.id !== e.id))),
      (W = (e) => {
        (g([...h, e]), f(``));
      }),
      (r[29] = h),
      (r[30] = U),
      (r[31] = W));
  let G;
  r[32] !== _ ||
  r[33] !== S ||
  r[34] !== A ||
  r[35] !== d ||
  r[36] !== M ||
  r[37] !== h ||
  r[38] !== O ||
  r[39] !== z ||
  r[40] !== B ||
  r[41] !== H ||
  r[42] !== U ||
  r[43] !== W
    ? ((G = (0, E.jsx)(se, {
        ariaLabel: M,
        placeholder: M,
        portalContainer: _,
        query: d,
        onQueryChange: f,
        selectedOptions: h,
        selectedOptionIds: O,
        options: A,
        searchFailed: S,
        showLoadingDropdown: z,
        loadingLabel: B,
        emptyMessage: V,
        getRemoveLabel: H,
        onRemoveOption: U,
        onSelectOption: W,
      })),
      (r[32] = _),
      (r[33] = S),
      (r[34] = A),
      (r[35] = d),
      (r[36] = M),
      (r[37] = h),
      (r[38] = O),
      (r[39] = z),
      (r[40] = B),
      (r[41] = H),
      (r[42] = U),
      (r[43] = W),
      (r[44] = G))
    : (G = r[44]);
  let K;
  r[45] !== S || r[46] !== C || r[47] !== P
    ? ((K =
        S &&
        (0, E.jsx)(re, {
          tooltipContent: P,
          children: (0, E.jsx)(o, {
            className: `self-end`,
            type: `button`,
            color: `ghost`,
            size: `icon`,
            "aria-label": P,
            onClick: () => void C(),
            children: (0, E.jsx)(oe, {}),
          }),
        })),
      (r[45] = S),
      (r[46] = C),
      (r[47] = P),
      (r[48] = K))
    : (K = r[48]);
  let q;
  r[49] !== G || r[50] !== K
    ? ((q = (0, E.jsx)(i, {
        children: (0, E.jsxs)(`div`, {
          ref: v,
          className: `flex min-w-0 flex-col gap-2`,
          children: [G, K],
        }),
      })),
      (r[49] = G),
      (r[50] = K),
      (r[51] = q))
    : (q = r[51]);
  let J;
  r[52] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((J = (0, E.jsx)(s, {
        id: `defenseFactory.editors.cancel`,
        defaultMessage: `Cancel`,
        description: `Close the editor picker without returning any changes to Codex Security`,
      })),
      (r[52] = J))
    : (J = r[52]);
  let Y;
  r[53] === l
    ? (Y = r[54])
    : ((Y = (0, E.jsx)(o, {
        type: `button`,
        color: `secondary`,
        onClick: l,
        children: J,
      })),
      (r[53] = l),
      (r[54] = Y));
  let X;
  r[55] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((X = (0, E.jsx)(o, {
        type: `submit`,
        color: `primary`,
        children: (0, E.jsx)(s, {
          id: `defenseFactory.editors.confirm`,
          defaultMessage: `Use selected editors`,
          description: `Confirm the chosen people and return only their email addresses to the Codex Security monitoring form; the parent form must still be saved`,
        }),
      })),
      (r[55] = X))
    : (X = r[55]);
  let Z;
  r[56] === Y
    ? (Z = r[57])
    : ((Z = (0, E.jsxs)(ne, { children: [Y, X] })), (r[56] = Y), (r[57] = Z));
  let Q;
  r[58] !== q || r[59] !== Z || r[60] !== I
    ? ((Q = (0, E.jsxs)(te, { as: `form`, onSubmit: I, children: [R, q, Z] })),
      (r[58] = q),
      (r[59] = Z),
      (r[60] = I),
      (r[61] = Q))
    : (Q = r[61]);
  let $;
  return (
    r[62] !== Q || r[63] !== F
      ? (($ = (0, E.jsx)(ie, { open: !0, onOpenChange: F, children: Q })),
        (r[62] = Q),
        (r[63] = F),
        (r[64] = $))
      : ($ = r[64]),
    $
  );
}
function le(e) {
  return e.id;
}
function ue(e) {
  return e.id;
}
function de(e) {
  return { id: e, label: e };
}
function fe(e) {
  return e.trim().toLowerCase();
}
var w, T, E;
function D() {
  return (D = e(() => {
    ((w = _()), (T = h()), c(), l(), v(), m(), b(), d(), S(), x(), (E = g()));
  }))();
}
async function O(e, t, n) {
  if ((n.throwIfAborted(), a(e, C))) return { emails: null };
  let { promise: r, resolve: i } = p(),
    o = () => i({ emails: null });
  (f(e, C, { emails: t, onConfirm: (e) => i({ emails: e }), onClose: o }),
    n.addEventListener(`abort`, o, { once: !0 }));
  let s = e.watch((e) => {
    a(e, C) || o();
  });
  try {
    return await r;
  } finally {
    (s(), n.removeEventListener(`abort`, o), u(e, C));
  }
}
function k() {
  return (k = e(() => {
    (y(), r(), D());
  }))();
}
k();
export { O as chooseMonitoringEditors };
//# sourceMappingURL=open-editors-7cb14a54b578.js.map
