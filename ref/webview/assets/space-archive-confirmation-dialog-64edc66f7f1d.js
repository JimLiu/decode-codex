import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  GJt as n,
  GS as r,
  KJt as i,
  KS as a,
  ME as o,
  Nin as s,
  Oin as c,
  PE as l,
  Rin as u,
  UPt as d,
  US as ee,
  WS as te,
  X5t as f,
  Y5t as p,
  YPt as ne,
  YS as m,
  ZS as re,
  _7t as h,
  cfn as g,
  eC as ie,
  eln as _,
  f7t as v,
  i7t as ae,
  m7t as oe,
  n7t as y,
  rFt as b,
  sfn as x,
  tC as S,
  tFt as se,
  y7t as ce,
} from "./app-shared-122c56612a72.js";
import {
  $H as C,
  D5t as w,
  Dz as T,
  Ez as le,
  Jen as E,
  Q5t as D,
  U5t as ue,
  XH as O,
  Yen as de,
  ZH as k,
  mln as A,
  s7t as fe,
  vln as j,
  z5t as M,
} from "./app-initial-69cd8dbddec5.js";
function N(e) {
  let i = (0, P.c)(45),
    { onClose: c, spaceId: l, spaceName: d, rootPageId: p } = e,
    m = oe(n),
    g = j(),
    _ = h(C, p),
    v;
  i[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = { enabled: !1 }), (i[0] = v))
    : (v = i[0]);
  let { data: b } = h(D, l, v),
    x;
  i[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = { enabled: !1 }), (i[1] = x))
    : (x = i[1]);
  let { data: S } = ce(fe, x),
    w = S?.archive_retention_days,
    T = u(),
    k = ae(),
    { state: A } = y(),
    N;
  i[2] === m ? (N = i[3]) : ((N = () => m.get(E)), (i[2] = m), (i[3] = N));
  let [L] = (0, F.useState)(N),
    R = (0, F.useRef)(!1),
    z;
  if (w != null && g) {
    let e;
    (i[4] === w
      ? (e = i[5])
      : ((e = (0, I.jsx)(s, {
          id: `codex.space.archive.descriptionWithRetention.space`,
          defaultMessage: `This space and its pages will move to Trash and be permanently deleted after {days, plural, one {# day} other {# days}}. You can restore them before then.`,
          description: `Explanation before deleting a shared Space when automatic deletion is enabled. Days is the number of days the newly deleted Space and its pages are retained before permanent deletion. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
          values: { days: w },
        })),
        (i[4] = w),
        (i[5] = e)),
      (z = e));
  } else if (w != null) {
    let e;
    (i[6] === w
      ? (e = i[7])
      : ((e = (0, I.jsx)(s, {
          id: `codex.space.archive.descriptionWithRetention`,
          defaultMessage: `This space and its pages will move to Trash and be permanently deleted after {days, plural, one {# day} other {# days}}. You can restore them from Library Trash before then.`,
          description: `Explanation before deleting a shared Space when automatic deletion is enabled. Days is the number of days the newly deleted Space and its pages are retained before permanent deletion. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
          values: { days: w },
        })),
        (i[6] = w),
        (i[7] = e)),
      (z = e));
  } else if (g) {
    let e;
    (i[8] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, I.jsx)(s, {
          id: `codex.space.archive.descriptionWithoutRestore.space`,
          defaultMessage: `This space will move to Trash. You can still restore it from Trash.`,
          description: `Explanation shown before deleting a shared Space. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
        })),
        (i[8] = e))
      : (e = i[8]),
      (z = e));
  } else {
    let e;
    (i[9] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, I.jsx)(s, {
          id: `codex.space.archive.descriptionWithoutRestore`,
          defaultMessage: `This space will move to Trash. You can restore it from Library Trash.`,
          description: `Explanation shown before deleting a shared Space. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
        })),
        (i[9] = e))
      : (e = i[9]),
      (z = e));
  }
  let B = b?.interaction_mode,
    V;
  i[10] !== _ || i[11] !== B
    ? ((V = O(_, B)), (i[10] = _), (i[11] = B), (i[12] = V))
    : (V = i[12]);
  let H = V !== `request_changes`,
    U;
  i[13] === c
    ? (U = i[14])
    : ((U = (e) => {
        e || c();
      }),
      (i[13] = c),
      (i[14] = U));
  let W;
  i[15] !== L ||
  i[16] !== T ||
  i[17] !== k ||
  i[18] !== c ||
  i[19] !== p ||
  i[20] !== m ||
  i[21] !== l ||
  i[22] !== A
    ? ((W = (e) => {
        if (
          (e.preventDefault(),
          R.current ||
            O(m.get(C, p), m.query.getData(D, l)?.interaction_mode) ===
              `request_changes` ||
            L == null ||
            m.get(E) !== L)
        )
          return;
        R.current = !0;
        let t = de(m, L),
          n = m.get(se),
          r = f(`/space/:pageId`, n.pathname ?? ``)?.params.pageId,
          i = r == null ? void 0 : m.get(ue, r),
          a =
            f(`/spaces/:spaceId`, n.pathname ?? ``)?.params.spaceId === l ||
            i === p ||
            (i != null && m.get(M, i).space?.id === l);
        (m
          .get(le)
          .mutateAsync({ kind: `space`, id: l })
          .catch(() => {
            t.signal.aborted ||
              m.get(ne).danger(
                T.formatMessage({
                  id: `codex.space.sidebar.archiveError`,
                  defaultMessage: `Could not delete space`,
                  description: `Notification shown when deleting a shared Space owned by the signed-in person fails. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                }),
                {
                  errorAnalytics: {
                    toastId: `codex.space.sidebar.archiveError`,
                  },
                },
              );
          })
          .finally(t.stop),
          c(),
          a &&
            k(`/space`, {
              state: A?.spaceSidebarRootPageId == null ? A : void 0,
            }));
      }),
      (i[15] = L),
      (i[16] = T),
      (i[17] = k),
      (i[18] = c),
      (i[19] = p),
      (i[20] = m),
      (i[21] = l),
      (i[22] = A),
      (i[23] = W))
    : (W = i[23]);
  let G;
  i[24] === d
    ? (G = i[25])
    : ((G = (0, I.jsx)(ie, {
        className: `contents`,
        children: (0, I.jsx)(s, {
          id: `codex.space.archive.title`,
          defaultMessage: `Delete {title}?`,
          description: `Title of the confirmation dialog for deleting a shared Space`,
          values: { title: d },
        }),
      })),
      (i[24] = d),
      (i[25] = G));
  let K;
  i[26] === z
    ? (K = i[27])
    : ((K = (0, I.jsx)(t, { className: `contents`, children: z })),
      (i[26] = z),
      (i[27] = K));
  let q;
  i[28] !== K || i[29] !== G
    ? ((q = (0, I.jsx)(a, {
        children: (0, I.jsx)(r, {
          titleClassName: `line-clamp-3 break-words pe-8`,
          title: G,
          subtitle: K,
        }),
      })),
      (i[28] = K),
      (i[29] = G),
      (i[30] = q))
    : (q = i[30]);
  let J;
  i[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((J = (0, I.jsx)(s, {
        id: `codex.space.archive.cancel`,
        defaultMessage: `Cancel`,
        description: `Button label to cancel deleting a shared Space`,
      })),
      (i[31] = J))
    : (J = i[31]);
  let Y;
  i[32] === c
    ? (Y = i[33])
    : ((Y = (0, I.jsx)(o, {
        color: `secondary`,
        type: `button`,
        onClick: c,
        children: J,
      })),
      (i[32] = c),
      (i[33] = Y));
  let X;
  i[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((X = (0, I.jsx)(o, {
        color: `danger`,
        type: `submit`,
        children: (0, I.jsx)(s, {
          id: `codex.space.archive.confirm`,
          defaultMessage: `Delete`,
          description: `Button label to confirm deleting a shared Space`,
        }),
      })),
      (i[34] = X))
    : (X = i[34]);
  let Z;
  i[35] === Y
    ? (Z = i[36])
    : ((Z = (0, I.jsx)(a, { children: (0, I.jsxs)(te, { children: [Y, X] }) })),
      (i[35] = Y),
      (i[36] = Z));
  let Q;
  i[37] !== q || i[38] !== Z || i[39] !== W
    ? ((Q = (0, I.jsxs)(ee, {
        className: `select-none`,
        as: `form`,
        onSubmit: W,
        children: [q, Z],
      })),
      (i[37] = q),
      (i[38] = Z),
      (i[39] = W),
      (i[40] = Q))
    : (Q = i[40]);
  let $;
  return (
    i[41] !== Q || i[42] !== H || i[43] !== U
      ? (($ = (0, I.jsx)(re, {
          open: H,
          dialogCloseClassName: `rtl:start-auto rtl:end-4`,
          size: `compact`,
          onOpenChange: U,
          children: Q,
        })),
        (i[41] = Q),
        (i[42] = H),
        (i[43] = U),
        (i[44] = $))
      : ($ = i[44]),
    $
  );
}
var P, F, I;
function L() {
  return (L = e(() => {
    ((P = x()),
      v(),
      (F = g()),
      c(),
      p(),
      b(),
      l(),
      S(),
      m(),
      d(),
      A(),
      T(),
      k(),
      w(),
      i(),
      (I = _()));
  }))();
}
L();
export { N as SpaceArchiveConfirmationDialog };
//# sourceMappingURL=space-archive-confirmation-dialog-64edc66f7f1d.js.map
