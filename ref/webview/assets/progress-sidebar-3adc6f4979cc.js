import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FG as t,
  GJt as n,
  KJt as r,
  LE as i,
  Lo as a,
  Nin as o,
  Oin as s,
  Ott as c,
  PG as l,
  QT as u,
  RE as d,
  Rin as f,
  Ro as p,
  XT as m,
  Xrt as h,
  Zrt as g,
  _7t as _,
  cS as v,
  cfn as y,
  cr as b,
  dr as ee,
  eln as x,
  f7t as S,
  fr as C,
  ktt as te,
  lr as ne,
  m7t as w,
  mr as T,
  nm as E,
  oct as D,
  pr as O,
  rm as k,
  sS as re,
  sct as A,
  sfn as j,
  sr as M,
  ur as N,
  y7t as P,
} from "./app-shared-122c56612a72.js";
import {
  _5 as ie,
  d5 as F,
  f5 as ae,
  g5 as oe,
  h5 as se,
  m5 as ce,
  p5 as le,
  u5 as I,
  y5 as L,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as R,
  c as ue,
  d as z,
  i as B,
  l as de,
  n as V,
  o as H,
  r as U,
  s as W,
  t as G,
  u as K,
} from "./progress-state-a59905a04dfa.js";
function fe(e) {
  let t = (0, q.c)(62),
    {
      progress: n,
      statusUnavailable: r,
      initiallyExpanded: a,
      onDismiss: s,
      visualProgress: c,
    } = e,
    l = r !== void 0 && r,
    u = a !== void 0 && a,
    d = c === void 0 ? 3 : c,
    m = f(),
    h;
  t[0] === u
    ? (h = t[1])
    : ((h = { active: u, terminal: !0 }), (t[0] = u), (t[1] = h));
  let [g, _] = (0, J.useState)(h),
    v = n != null && !W(n.status) ? `terminal` : `active`,
    y = g[v],
    b = (0, J.useId)(),
    x = (0, J.useId)(),
    S = l ? `unknown` : (n?.status ?? `pending`),
    C;
  t[2] !== S || t[3] !== l
    ? ((C = !l && W(S)), (t[2] = S), (t[3] = l), (t[4] = C))
    : (C = t[4]);
  let w = C,
    T = !y,
    E;
  t[5] !== y || t[6] !== g || t[7] !== v
    ? ((E = () => _({ ...g, [v]: !y })),
      (t[5] = y),
      (t[6] = g),
      (t[7] = v),
      (t[8] = E))
    : (E = t[8]);
  let D;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, Y.jsx)(o, {
        id: `personalMigration.progress.title`,
        defaultMessage: `Data transfer`,
        description: `Expandable heading of the sidebar card tracking transfer of personal ChatGPT data into a business workspace`,
      })),
      (t[9] = D))
    : (D = t[9]);
  let O;
  t[10] === x
    ? (O = t[11])
    : ((O = (0, Y.jsx)(`span`, { id: x, children: D })),
      (t[10] = x),
      (t[11] = O));
  let k;
  t[12] !== b || t[13] !== y || t[14] !== E || t[15] !== O
    ? ((k = (0, Y.jsx)(`button`, {
        className: `min-w-0 flex-1 cursor-interaction text-start text-sm`,
        type: `button`,
        "aria-expanded": y,
        "aria-controls": b,
        onClick: E,
        children: O,
      })),
      (t[12] = b),
      (t[13] = y),
      (t[14] = E),
      (t[15] = O),
      (t[16] = k))
    : (k = t[16]);
  let A;
  t[17] === S
    ? (A = t[18])
    : ((A =
        S === `succeeded` &&
        (0, Y.jsx)(`span`, {
          className: `text-xs text-secondary`,
          children: (0, Y.jsx)(o, {
            id: `personalMigration.progress.complete.label`,
            defaultMessage: `Transfer complete`,
            description: `Short label beside Data transfer in the sidebar, shown to the user only after the backend confirms the entire personal-to-business transfer succeeded. This is the final completion state, not an estimated percentage.`,
          }),
        })),
      (t[17] = S),
      (t[18] = A));
  let j;
  t[19] === m
    ? (j = t[20])
    : ((j = m.formatMessage({
        id: `personalMigration.progress.dismiss`,
        defaultMessage: `Dismiss transfer status`,
        description: `Accessible label for the close button on the migration progress card. Hides the status card without stopping the transfer.`,
      })),
      (t[19] = m),
      (t[20] = j));
  let M;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, Y.jsx)(i, { asset: te, "data-no-autosize": !0 })), (t[21] = M))
    : (M = t[21]);
  let N;
  t[22] !== s || t[23] !== j
    ? ((N = (0, Y.jsx)(ce, { onDismiss: s, ariaLabel: j, children: M })),
      (t[22] = s),
      (t[23] = j),
      (t[24] = N))
    : (N = t[24]);
  let P;
  t[25] !== A || t[26] !== N
    ? ((P = (0, Y.jsxs)(`div`, {
        className: `flex min-h-5 items-center gap-2`,
        children: [A, N],
      })),
      (t[25] = A),
      (t[26] = N),
      (t[27] = P))
    : (P = t[27]);
  let F;
  t[28] !== k || t[29] !== P
    ? ((F = (0, Y.jsxs)(se, { children: [k, P] })),
      (t[28] = k),
      (t[29] = P),
      (t[30] = F))
    : (F = t[30]);
  let I;
  t[31] !== w || t[32] !== S || t[33] !== x || t[34] !== d
    ? ((I =
        (w || S === `succeeded`) &&
        (0, Y.jsx)(ie, {
          complete: S === `succeeded`,
          value: d,
          labelledBy: x,
        })),
      (t[31] = w),
      (t[32] = S),
      (t[33] = x),
      (t[34] = d),
      (t[35] = I))
    : (I = t[35]);
  let L;
  t[36] !== F || t[37] !== I
    ? ((L = (0, Y.jsxs)(`div`, {
        className: `flex flex-col gap-2`,
        children: [F, I],
      })),
      (t[36] = F),
      (t[37] = I),
      (t[38] = L))
    : (L = t[38]);
  let R = w || S === `succeeded` ? `sr-only` : void 0,
    z;
  t[39] !== S || t[40] !== l
    ? ((z = (0, Y.jsx)(le, {
        children: l
          ? (0, Y.jsx)(o, {
              id: `personalMigration.progress.unavailable`,
              defaultMessage: `Couldn’t load transfer status`,
              description: `Sidebar message when checking migration status fails. It does not mean the data transfer failed.`,
            })
          : (0, Y.jsx)(he, { status: S }),
      })),
      (t[39] = S),
      (t[40] = l),
      (t[41] = z))
    : (z = t[41]);
  let B;
  t[42] !== R || t[43] !== z
    ? ((B = (0, Y.jsx)(`div`, { className: R, role: `status`, children: z })),
      (t[42] = R),
      (t[43] = z),
      (t[44] = B))
    : (B = t[44]);
  let V = !y,
    H;
  t[45] !== w || t[46] !== b || t[47] !== n || t[48] !== l
    ? ((H =
        n != null &&
        (0, Y.jsx)(`ul`, {
          className: `flex flex-col gap-2`,
          children: ge.map((e) => {
            let t = de(n.resources, e);
            if (t == null) return null;
            let r = !w && W(t) ? `unknown` : t,
              a = l ? void 0 : ue(n, e),
              s = (0, Y.jsx)(`span`, {
                id: `${b}-${e}-label`,
                children:
                  a == null
                    ? (0, Y.jsx)(o, {
                        id: `personalMigration.progress.category`,
                        defaultMessage: `{category, select, chats {Chats} files {Files} memory {Memory} automations {Automations} plugins {Plugins} other {Data}}`,
                        description: `Data category in the migration sidebar. category selects chat history, files, saved memory, scheduled automations, or installed plugins. Short row label.`,
                        values: { category: e },
                      })
                    : (0, Y.jsx)(o, {
                        id: `personalMigration.progress.categoryWithCount`,
                        defaultMessage: `{category, select, chats {Chats} files {Files} memory {Memory} automations {Automations} plugins {Plugins} other {Data}} <total>{count, number}</total>`,
                        description: `Migration sidebar category followed by the final number of successfully copied items. Files counts Library files only, excluding chat and custom GPT attachments. The total tag styles the number; translators may reorder the label and number.`,
                        values: { category: e, count: a, total: pe },
                      }),
              });
            return (0, Y.jsxs)(
              `li`,
              {
                className: `flex items-center gap-2 text-sm`,
                children: [
                  (0, Y.jsx)(i, { asset: _e[e] }),
                  (0, Y.jsx)(`span`, {
                    className: `flex-1`,
                    children:
                      e === `files` && a != null
                        ? (0, Y.jsx)(me, {
                            content: (0, Y.jsx)(o, {
                              id: `personalMigration.progress.filesCountScope`,
                              defaultMessage: `Count includes Library files only. Files attached to chats and custom GPTs aren’t included.`,
                              description: `Explains the scope of the Files count in the migration sidebar. Chat and custom GPT attachments may transfer, but are not included in this number.`,
                            }),
                            children: s,
                          })
                        : s,
                  }),
                  (0, Y.jsx)(`span`, {
                    id: `${b}-${e}`,
                    className: `sr-only`,
                    children: (0, Y.jsx)(he, { status: r }),
                  }),
                  r === `succeeded` && (0, Y.jsx)(i, { asset: ee }),
                  W(r) &&
                    (0, Y.jsx)(i, {
                      asset: p,
                      className: `motion-safe:animate-spin`,
                    }),
                  r !== `succeeded` &&
                    !W(r) &&
                    (r === `failed` || r === `succeeded_with_errors`
                      ? (0, Y.jsx)(me, {
                          disabled: l,
                          labelledBy: `${b}-${e}-label ${b}-${e}`,
                          content: (0, Y.jsx)(o, {
                            id: `personalMigration.progress.failure.tooltip`,
                            defaultMessage: `Some data couldn’t transfer. We’re investigating and will transfer the remaining data automatically. You can keep using your workspace.`,
                            description: `Tooltip on a failed or partially failed personal-data transfer category. Reassures the user that remaining data will transfer automatically and their workspace remains usable. Not shown when fetching transfer status fails.`,
                          }),
                          children: (0, Y.jsx)(i, {
                            asset: ne,
                            className: `text-danger`,
                          }),
                        })
                      : (0, Y.jsx)(i, { asset: re })),
                ],
              },
              e,
            );
          }),
        })),
      (t[45] = w),
      (t[46] = b),
      (t[47] = n),
      (t[48] = l),
      (t[49] = H))
    : (H = t[49]);
  let U;
  t[50] !== b || t[51] !== V || t[52] !== H
    ? ((U = (0, Y.jsx)(`div`, { id: b, hidden: V, children: H })),
      (t[50] = b),
      (t[51] = V),
      (t[52] = H),
      (t[53] = U))
    : (U = t[53]);
  let G;
  t[54] !== L || t[55] !== B || t[56] !== U || t[57] !== T
    ? ((G = (0, Y.jsxs)(oe, {
        className: `flex flex-col gap-3 select-none`,
        relaxedBottom: T,
        children: [L, B, U],
      })),
      (t[54] = L),
      (t[55] = B),
      (t[56] = U),
      (t[57] = T),
      (t[58] = G))
    : (G = t[58]);
  let K;
  return (
    t[59] !== G || t[60] !== x
      ? ((K = (0, Y.jsx)(ae, {
          "aria-labelledby": x,
          tone: `subtle`,
          children: G,
        })),
        (t[59] = G),
        (t[60] = x),
        (t[61] = K))
      : (K = t[61]),
    K
  );
}
function pe(e) {
  return (0, Y.jsx)(`span`, { className: `text-secondary`, children: e });
}
function me(e) {
  let t = (0, q.c)(10),
    { children: n, content: r, disabled: i, labelledBy: a } = e,
    o = i !== void 0 && i,
    [s, c] = (0, J.useState)(!1),
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = () => c(!0)), (t[0] = l))
    : (l = t[0]);
  let u;
  t[1] !== n || t[2] !== o || t[3] !== a
    ? ((u = (0, Y.jsx)(`button`, {
        className: `cursor-interaction text-start`,
        type: `button`,
        disabled: o,
        "aria-labelledby": a,
        onClick: l,
        children: n,
      })),
      (t[1] = n),
      (t[2] = o),
      (t[3] = a),
      (t[4] = u))
    : (u = t[4]);
  let d;
  return (
    t[5] !== r || t[6] !== o || t[7] !== s || t[8] !== u
      ? ((d = (0, Y.jsx)(m, {
          disabled: o,
          open: s,
          onOpenChange: c,
          closeOnTriggerClick: !1,
          tooltipContent: r,
          children: u,
        })),
        (t[5] = r),
        (t[6] = o),
        (t[7] = s),
        (t[8] = u),
        (t[9] = d))
      : (d = t[9]),
    d
  );
}
function he(e) {
  let t = (0, q.c)(2),
    { status: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, Y.jsx)(o, {
          id: `personalMigration.progress.status`,
          defaultMessage: `{status, select, pending {Waiting to transfer} running {Transferring} succeeded {Transfer complete} succeeded_with_errors {Some data couldn’t transfer} failed {Transfer failed} skipped {Transfer skipped} other {Transfer status unavailable}}`,
          description: `Status of the overall personal-data migration or an individual category, shown in the sidebar or read by a screen reader. A complete status means all selected data in that row transferred. Other means the server cannot determine status.`,
          values: { status: n },
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var q, J, Y, ge, _e;
function ve() {
  return (ve = e(() => {
    ((q = j()),
      A(),
      T(),
      C(),
      v(),
      N(),
      k(),
      b(),
      h(),
      a(),
      c(),
      (J = y()),
      s(),
      d(),
      u(),
      L(),
      H(),
      (Y = x()),
      (ge = [`chats`, `files`, `memory`, `automations`, `plugins`]),
      (_e = { chats: O, files: M, memory: D, automations: E, plugins: g }));
  }))();
}
function ye() {
  let e = (0, X.c)(7),
    r = w(n),
    { authMethod: i, userId: a, accountId: o } = t(),
    s = P(U),
    c,
    l;
  if (
    (e[0] === r
      ? ((c = e[1]), (l = e[2]))
      : ((c = () => R(r)), (l = [r]), (e[0] = r), (e[1] = c), (e[2] = l)),
    (0, Z.useEffect)(c, l),
    i !== `chatgpt` || a == null || o == null || s !== `${a}:${o}`)
  )
    return null;
  let u;
  return (
    e[3] !== o || e[4] !== s || e[5] !== a
      ? ((u = (0, Q.jsx)(be, { userId: a, accountId: o }, s)),
        (e[3] = o),
        (e[4] = s),
        (e[5] = a),
        (e[6] = u))
      : (u = e[6]),
    u
  );
}
function be(e) {
  let t = (0, X.c)(17),
    { userId: r, accountId: i } = e,
    a = w(n),
    o;
  t[0] !== i || t[1] !== r
    ? ((o = { userId: r, accountId: i }), (t[0] = i), (t[1] = r), (t[2] = o))
    : (o = t[2]);
  let { data: s, isError: c, isPending: l } = _(V, o),
    u;
  t[3] !== s || t[4] !== c || t[5] !== l
    ? ((u = !c && (s == null ? l : W(s.status))),
      (t[3] = s),
      (t[4] = c),
      (t[5] = l),
      (t[6] = u))
    : (u = t[6]);
  let d = u,
    [f, p] = (0, Z.useState)(3),
    m,
    h;
  if (
    (t[7] === d
      ? ((m = t[8]), (h = t[9]))
      : ((m = () => {
          if (!d) return;
          let e = window.setInterval(() => {
            p(xe);
          }, 1e3);
          return () => window.clearInterval(e);
        }),
        (h = [d]),
        (t[7] = d),
        (t[8] = m),
        (t[9] = h)),
    (0, Z.useEffect)(m, h),
    s == null && !l && !c)
  )
    return null;
  let g = s ?? void 0,
    v;
  t[10] === a
    ? (v = t[11])
    : ((v = () => {
        (z(null), a.set(U, null));
      }),
      (t[10] = a),
      (t[11] = v));
  let y;
  return (
    t[12] !== c || t[13] !== g || t[14] !== v || t[15] !== f
      ? ((y = (0, Q.jsx)(I, {
          children: (0, Q.jsx)(fe, {
            progress: g,
            visualProgress: f,
            statusUnavailable: c,
            onDismiss: v,
          }),
        })),
        (t[12] = c),
        (t[13] = g),
        (t[14] = v),
        (t[15] = f),
        (t[16] = y))
      : (y = t[16]),
    y
  );
}
function xe(e) {
  return e + (90 - e) * 0.02;
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = j()),
      S(),
      (Z = y()),
      l(),
      r(),
      F(),
      ve(),
      H(),
      K(),
      G(),
      B(),
      (Q = x()));
  }))();
}
$();
export { ye as MigrationProgressSidebar };
//# sourceMappingURL=progress-sidebar-3adc6f4979cc.js.map
