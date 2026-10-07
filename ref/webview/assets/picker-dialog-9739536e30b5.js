import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as n,
  $S as r,
  Bg as i,
  C_t as a,
  E_t as o,
  GJt as s,
  GS as c,
  IKt as l,
  Igt as u,
  JCt as d,
  KI as f,
  KJt as p,
  KS as m,
  LKt as h,
  Lun as g,
  ME as _,
  Nin as v,
  O5t as y,
  Oin as b,
  PE as x,
  Q3 as S,
  QMt as C,
  R7t as w,
  RKt as T,
  Rin as E,
  T_t as D,
  US as O,
  VI as k,
  WS as A,
  YS as j,
  ZCt as M,
  ZS as N,
  _7t as P,
  aC as F,
  a_t as I,
  c_t as L,
  e1 as ee,
  eB as R,
  eC as te,
  eln as z,
  f7t as B,
  g_t as V,
  iB as ne,
  iC as H,
  i_t as re,
  ikt as ie,
  l_t as ae,
  lkt as oe,
  m7t as se,
  mkt as U,
  o_t as W,
  p_t as G,
  q7 as ce,
  rB as K,
  rFt as le,
  sfn as ue,
  t1 as de,
  tB as q,
  tC as fe,
  tFt as pe,
  vYt as me,
  vtt as he,
  y7t as J,
  zg as ge,
  zgt as Y,
} from "./app-shared-122c56612a72.js";
import {
  $qt as _e,
  D2 as ve,
  Drt as ye,
  Fhn as be,
  GJ as xe,
  Ihn as Se,
  Jmt as Ce,
  Jq as we,
  Kmt as Te,
  Lhn as Ee,
  Lmn as De,
  Mrt as Oe,
  Nrt as ke,
  O2 as Ae,
  Pmn as je,
  Qqt as Me,
  RU as Ne,
  Rhn as Pe,
  Trt as Fe,
  UJ as Ie,
  XU as Le,
  Xon as Re,
  Xq as ze,
  YU as Be,
  Yq as Ve,
  Zon as He,
  bq as Ue,
  mhn as We,
  nZt as Ge,
  phn as Ke,
  pin as qe,
  qJ as X,
  tZt as Je,
  vhn as Ye,
  wrt as Xe,
  yq as Ze,
  zU as Qe,
} from "./app-initial-69cd8dbddec5.js";
var $e, et, tt;
function nt() {
  return (nt = e(() => {
    (($e = t(g(), 1)),
      (et = t(qe(), 1)),
      B(),
      me(),
      o(),
      p(),
      C(),
      K(),
      Y(),
      Ke(),
      V(),
      (tt = w(
        s,
        ({ get: e }) => {
          let { data: t } = e(q);
          if (t === void 0) return;
          let r = e(R),
            i = [];
          for (let o of t) {
            if (r.has(o.thread_id)) continue;
            let t = y(o.thread_id);
            if (e(a, { hostId: D(), threadId: t })) continue;
            let { data: s } = e(u, t);
            if (s === void 0) return;
            s != null &&
              s.status !== `deleting` &&
              (s.aeon_kind === `orbit` || (s.aeon_kind == null && e(n, G))) &&
              i.push({ threadId: t, profile: s });
          }
          return (0, et.default)(
            i,
            ({ profile: e }) => Date.parse(e.created_at),
            `desc`,
          ).map(({ threadId: e }) => e);
        },
        { isEqual: $e.default },
      )));
  }))();
}
function rt(e) {
  let t = (0, Z.c)(46),
    { onClose: n } = e,
    a = se(s),
    { isError: o } = J(q),
    l = J(tt),
    u = P(Ie, !0),
    d = J(W),
    f = J(ae),
    p = J(Ye),
    g = i(),
    y;
  t[0] !== g || t[1] !== n || t[2] !== a
    ? ((y = (e) => {
        let t = a.get(ie),
          r = a.get(oe);
        if (t == null || r == null || a.get(W)) return;
        let i =
          e.threadId == null ? void 0 : a.get(He, void 0).start(a, e.threadId);
        a.get(re).mutate({
          accountId: t,
          userId: r,
          ...e,
          onSaved: (o) => {
            g() &&
              h(a, rt) &&
              a.get(ie) === t &&
              a.get(oe) === r &&
              (e.threadId == null || o.selection?.available) &&
              (n(),
              o.selection?.available
                ? a.get(pe).navigate(ee(o.selection.thread_id), {
                    state: { orbitPrewarmId: i },
                  })
                : X(a, { cloudOnly: !0, isFirstAeon: !0 }));
          },
        });
      }),
      (t[0] = g),
      (t[1] = n),
      (t[2] = a),
      (t[3] = y))
    : (y = t[3]);
  let b = y,
    x;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (0, Q.jsx)(te, {
        className: `contents`,
        children: (0, Q.jsx)(v, {
          id: `orbit.primary.pickerTitle.productName`,
          defaultMessage: `Choose your primary {dot} [internal only]`,
          description: `Title of the primary agent picker, noting that selection is for internal users only. dot is a common noun for the user's agent and must remain untranslated.`,
          values: { dot: `dot` },
        }),
      })),
      (t[4] = x))
    : (x = t[4]);
  let S;
  t[5] === p
    ? (S = t[6])
    : ((S = (0, Q.jsx)(m, {
        className: `shrink-0`,
        children: (0, Q.jsx)(c, {
          title: x,
          subtitle: (0, Q.jsx)(r, {
            className: `contents`,
            children: p
              ? (0, Q.jsx)(v, {
                  id: `orbit.primary.pickerDescription.productName`,
                  defaultMessage: `Your primary {dot} opens from the sidebar and receives your texts`,
                  description: `Explains the effect of choosing the primary agent. dot is a common noun for the user's agent and must remain untranslated.`,
                  values: { dot: `dot` },
                })
              : (0, Q.jsx)(v, {
                  id: `orbit.primary.pickerDescriptionWithoutTexting.productName`,
                  defaultMessage: `Your primary {dot} opens from the sidebar`,
                  description: `Explains the effect of choosing the primary agent when texting is unavailable. dot is a common noun for the user's agent and must remain untranslated.`,
                  values: { dot: `dot` },
                }),
          }),
        }),
      })),
      (t[5] = p),
      (t[6] = S));
  let C;
  t[7] !== o || t[8] !== a
    ? ((C = o
        ? (0, Q.jsx)(m, {
            className: `shrink-0`,
            children: (0, Q.jsx)(Je, {
              variant: `callout`,
              layout: `inline`,
              type: `error`,
              role: `alert`,
              content: (0, Q.jsx)(v, {
                id: `orbit.primary.pickerError.dot`,
                defaultMessage: `Couldn’t load dots`,
                description: `Error loading the primary dot picker`,
              }),
              primaryCtaText: (0, Q.jsx)(v, {
                id: `orbit.primary.pickerRetry`,
                defaultMessage: `Retry`,
                description: `Retry loading the primary dot picker`,
              }),
              primaryCtaColor: `ghost`,
              onPrimaryCtaClick: () => {
                ne(a);
              },
            }),
          })
        : null),
      (t[7] = o),
      (t[8] = a),
      (t[9] = C))
    : (C = t[9]);
  let w;
  t[10] !== o || t[11] !== l
    ? ((w =
        l === void 0 && !o
          ? (0, Q.jsx)(Me, { debugName: `PrimaryOrbitPicker` })
          : null),
      (t[10] = o),
      (t[11] = l),
      (t[12] = w))
    : (w = t[12]);
  let T;
  t[13] !== b || t[14] !== l
    ? ((T =
        l === void 0
          ? null
          : (0, Q.jsxs)(`div`, {
              className: `flex flex-col gap-2`,
              children: [
                l.map((e) =>
                  (0, Q.jsx)(
                    it,
                    { threadId: e, onSelect: (e) => b({ threadId: e }) },
                    e,
                  ),
                ),
                l.length === 0
                  ? (0, Q.jsx)(v, {
                      id: `orbit.primary.noResults.dot`,
                      defaultMessage: `No dots found`,
                      description: `Empty result in the primary dot picker`,
                    })
                  : null,
              ],
            })),
      (t[13] = b),
      (t[14] = l),
      (t[15] = T))
    : (T = t[15]);
  let E;
  t[16] !== w || t[17] !== T
    ? ((E = (0, Q.jsxs)(m, {
        className: `min-h-0 overflow-y-auto`,
        children: [w, T],
      })),
      (t[16] = w),
      (t[17] = T),
      (t[18] = E))
    : (E = t[18]);
  let D = !u || f == null || d,
    k = d && f == null,
    j;
  t[19] !== b || t[20] !== a
    ? ((j = () => {
        let e = a.get(L).data?.selection;
        e != null && b({ threadId: null, generation: e.generation });
      }),
      (t[19] = b),
      (t[20] = a),
      (t[21] = j))
    : (j = t[21]);
  let M;
  t[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, Q.jsx)(v, {
        id: `orbit.primary.reset.productName`,
        defaultMessage: `Reset primary {dot}`,
        description: `Clear the primary agent selection and open onboarding, without deleting any agents. dot is a common noun for the user's agent and must remain untranslated.`,
        values: { dot: `dot` },
      })),
      (t[22] = M))
    : (M = t[22]);
  let F;
  t[23] !== j || t[24] !== D || t[25] !== k
    ? ((F = (0, Q.jsx)(_, {
        color: `secondary`,
        disabled: D,
        loading: k,
        onClick: j,
        children: M,
      })),
      (t[23] = j),
      (t[24] = D),
      (t[25] = k),
      (t[26] = F))
    : (F = t[26]);
  let I = !u || d,
    R;
  t[27] !== n || t[28] !== a
    ? ((R = () => {
        (n(), X(a, { cloudOnly: !0 }));
      }),
      (t[27] = n),
      (t[28] = a),
      (t[29] = R))
    : (R = t[29]);
  let z;
  t[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, Q.jsx)(ce, {})), (t[30] = z))
    : (z = t[30]);
  let B;
  t[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (0, Q.jsx)(v, {
        id: `orbit.primary.create.productName`,
        defaultMessage: `New {dot}`,
        description: `Close the primary agent picker and start creating a new cloud agent. dot is a common noun for the user's agent and must remain untranslated.`,
        values: { dot: `dot` },
      })),
      (t[31] = B))
    : (B = t[31]);
  let V;
  t[32] !== I || t[33] !== R
    ? ((V = (0, Q.jsxs)(_, {
        color: `secondary`,
        disabled: I,
        onClick: R,
        children: [z, B],
      })),
      (t[32] = I),
      (t[33] = R),
      (t[34] = V))
    : (V = t[34]);
  let H;
  t[35] !== F || t[36] !== V
    ? ((H = (0, Q.jsx)(m, {
        className: `shrink-0`,
        children: (0, Q.jsxs)(A, { children: [F, V] }),
      })),
      (t[35] = F),
      (t[36] = V),
      (t[37] = H))
    : (H = t[37]);
  let U;
  t[38] !== H || t[39] !== S || t[40] !== C || t[41] !== E
    ? ((U = (0, Q.jsxs)(O, {
        className: `max-h-[calc(100dvh/var(--codex-window-zoom)-2rem)] select-none`,
        children: [S, C, E, H],
      })),
      (t[38] = H),
      (t[39] = S),
      (t[40] = C),
      (t[41] = E),
      (t[42] = U))
    : (U = t[42]);
  let G;
  return (
    t[43] !== n || t[44] !== U
      ? ((G = (0, Q.jsx)(N, {
          open: !0,
          onOpenChange: n,
          size: `compact`,
          children: U,
        })),
        (t[43] = n),
        (t[44] = U),
        (t[45] = G))
      : (G = t[45]),
    G
  );
}
function it(e) {
  let t = (0, Z.c)(42),
    { threadId: n, onSelect: r } = e,
    i = se(s),
    a = E(),
    { markThreadAsRead: o, markThreadAsUnread: c } = ye(),
    { data: l } = P(u, n),
    f = P(d, n),
    p = J(ae),
    m = J(W),
    h;
  t[0] === n ? (h = t[1]) : ((h = k(n)), (t[0] = n), (t[1] = h));
  let g = P(De, h);
  if (l == null) return null;
  let y;
  t[2] !== g ||
  t[3] !== o ||
  t[4] !== c ||
  t[5] !== m ||
  t[6] !== l.display_name ||
  t[7] !== i ||
  t[8] !== n
    ? ((y = () => {
        let e = D();
        return we({
          rename: {
            id: `rename-thread`,
            enabled: !m,
            selectAfterClose: !0,
            onSelect: () => {
              T(i, Ze, {
                messages: Ne,
                initialValue: l.display_name,
                maxLength: 24,
                pattern: Te,
                requireNonEmpty: !0,
                trimOnSave: !0,
                onSave: (t) =>
                  ke(i, {
                    conversationId: n,
                    hostId: e,
                    title: t,
                    undoLabel: Fe.renameThreadUndone,
                  }),
              });
            },
          },
          readState: Ve({
            isUnread: g,
            onSelect: () => (g ? o : c)({ conversationId: n, hostId: e }),
          }),
          archive: { ...Be(i, n, e), enabled: !m },
        });
      }),
      (t[2] = g),
      (t[3] = o),
      (t[4] = c),
      (t[5] = m),
      (t[6] = l.display_name),
      (t[7] = i),
      (t[8] = n),
      (t[9] = y))
    : (y = t[9]);
  let b = l.status !== `active` || m,
    x = p === n && m,
    C;
  t[10] !== r || t[11] !== l.status || t[12] !== n
    ? ((C = () => {
        l.status === `active` && r(n);
      }),
      (t[10] = r),
      (t[11] = l.status),
      (t[12] = n),
      (t[13] = C))
    : (C = t[13]);
  let w = f?.avatar ?? null,
    O;
  t[14] !== w || t[15] !== n
    ? ((O = (0, Q.jsx)(ve, { className: `size-6`, avatar: w, identity: n })),
      (t[14] = w),
      (t[15] = n),
      (t[16] = O))
    : (O = t[16]);
  let A;
  t[17] !== a || t[18] !== l.display_name
    ? ((A = Se(l.display_name) ? a.formatMessage(Ee) : l.display_name),
      (t[17] = a),
      (t[18] = l.display_name),
      (t[19] = A))
    : (A = t[19]);
  let j;
  t[20] === A
    ? (j = t[21])
    : ((j = (0, Q.jsx)(`span`, { className: `truncate`, children: A })),
      (t[20] = A),
      (t[21] = j));
  let M;
  t[22] !== O || t[23] !== j
    ? ((M = (0, Q.jsxs)(`span`, {
        className: `flex min-w-0 flex-1 items-center gap-2`,
        children: [O, j],
      })),
      (t[22] = O),
      (t[23] = j),
      (t[24] = M))
    : (M = t[24]);
  let N;
  t[25] === g
    ? (N = t[26])
    : ((N = g
        ? (0, Q.jsx)(`span`, {
            className: `ms-2 text-secondary`,
            children: (0, Q.jsx)(v, {
              id: `orbit.primary.unread`,
              defaultMessage: `Unread`,
              description: `A dot with unread activity in the picker`,
            }),
          })
        : null),
      (t[25] = g),
      (t[26] = N));
  let F;
  t[27] !== a || t[28] !== p || t[29] !== n
    ? ((F =
        p === n
          ? (0, Q.jsx)(S, {
              "aria-label": a.formatMessage(
                {
                  id: `orbit.primary.selected.productName`,
                  defaultMessage: `Primary {dot}`,
                  description: `Marks the selected primary agent. dot is a common noun for the user's agent and must remain untranslated.`,
                },
                { dot: `dot` },
              ),
            })
          : null),
      (t[27] = a),
      (t[28] = p),
      (t[29] = n),
      (t[30] = F))
    : (F = t[30]);
  let I;
  t[31] !== m ||
  t[32] !== M ||
  t[33] !== N ||
  t[34] !== F ||
  t[35] !== b ||
  t[36] !== x ||
  t[37] !== C
    ? ((I = (0, Q.jsxs)(_, {
        color: `ghost`,
        disabled: m,
        "aria-disabled": b,
        loading: x,
        onClick: C,
        children: [M, N, F],
      })),
      (t[31] = m),
      (t[32] = M),
      (t[33] = N),
      (t[34] = F),
      (t[35] = b),
      (t[36] = x),
      (t[37] = C),
      (t[38] = I))
    : (I = t[38]);
  let L;
  return (
    t[39] !== I || t[40] !== y
      ? ((L = (0, Q.jsx)(H, { getItems: y, children: I })),
        (t[39] = I),
        (t[40] = y),
        (t[41] = L))
      : (L = t[41]),
    L
  );
}
var Z, Q;
function $() {
  return ($ = e(() => {
    ((Z = ue()),
      B(),
      b(),
      le(),
      U(),
      Ge(),
      x(),
      F(),
      fe(),
      j(),
      he(),
      l(),
      o(),
      _e(),
      Xe(),
      be(),
      de(),
      p(),
      Pe(),
      Ue(),
      je(),
      ze(),
      f(),
      ge(),
      M(),
      Ae(),
      Ce(),
      Qe(),
      Oe(),
      K(),
      Y(),
      We(),
      Re(),
      Le(),
      xe(),
      nt(),
      I(),
      (Q = z()));
  }))();
}
$();
export { rt as PrimaryOrbitPickerDialog };
//# sourceMappingURL=picker-dialog-9739536e30b5.js.map
