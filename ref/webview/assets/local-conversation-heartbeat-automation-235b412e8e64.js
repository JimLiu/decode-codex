import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  EOt as n,
  Ein as r,
  KO as ee,
  MO as i,
  Nin as a,
  OOt as o,
  Oin as s,
  P$ as c,
  QT as l,
  Rin as te,
  UPt as u,
  XT as d,
  YPt as f,
  ZO as p,
  aC as m,
  cfn as h,
  eln as g,
  f7t as _,
  iC as v,
  m7t as ne,
  sfn as y,
  xO as b,
} from "./app-shared-122c56612a72.js";
import {
  JY as x,
  YY as S,
  bK as re,
  i6 as C,
  lgn as w,
  r6 as T,
  ugn as E,
  xK as D,
  yK as O,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as k,
  t as A,
} from "./open-automation-side-panel-tab-a06c533d3304.js";
import {
  n as j,
  t as M,
} from "./automation-delete-confirmation-dialog-5d587f3c39c0.js";
function N(e) {
  let n = (0, P.c)(64),
    { automation: i } = e,
    s = ne(t),
    c = te(),
    [l, u] = (0, F.useState)(!1),
    p;
  n[0] === s
    ? (p = n[1])
    : ((p = (e) => {
        let { item: t } = e;
        (s.query.setData(E, (e) =>
          e == null
            ? e
            : { ...e, items: e.items.map((e) => (e.id === t.id ? t : e)) },
        ),
          s.query.invalidate(E));
      }),
      (n[0] = s),
      (n[1] = p));
  let m;
  n[2] !== c || n[3] !== s
    ? ((m = (e) => {
        s.get(f).danger(
          c.formatMessage({
            id: `inbox.automations.updateError`,
            defaultMessage: `Could not update scheduled task`,
            description: `Toast title when updating a scheduled task fails`,
          }),
          {
            errorAnalytics: { toastId: `inbox.automations.updateError` },
            description: e.message,
          },
        );
      }),
      (n[2] = c),
      (n[3] = s),
      (n[4] = m))
    : (m = n[4]);
  let h;
  n[5] !== p || n[6] !== m
    ? ((h = { onSuccess: p, onError: m }), (n[5] = p), (n[6] = m), (n[7] = h))
    : (h = n[7]);
  let g = o(`automation-update`, h),
    _;
  n[8] !== c || n[9] !== s
    ? ((_ = {
        onSuccess: (e, t) => {
          let { id: n } = t;
          if ((u(!1), !e.success)) {
            (s.get(f).danger(
              c.formatMessage({
                id: `inbox.automations.deleteError`,
                defaultMessage: `Could not delete scheduled task`,
                description: `Toast title when deleting a scheduled task fails`,
              }),
              {
                errorAnalytics: { toastId: `inbox.automations.deleteError` },
              },
            ),
              s.query.invalidate(E));
            return;
          }
          (s.query.setData(E, (e) =>
            e == null ? e : { ...e, items: e.items.filter((e) => e.id !== n) },
          ),
            s.query.invalidate(E));
        },
        onError: (e) => {
          (u(!1),
            s.get(f).danger(
              c.formatMessage({
                id: `inbox.automations.deleteError`,
                defaultMessage: `Could not delete scheduled task`,
                description: `Toast title when deleting a scheduled task fails`,
              }),
              {
                errorAnalytics: { toastId: `inbox.automations.deleteError` },
                description: e.message,
              },
            ));
        },
      }),
      (n[8] = c),
      (n[9] = s),
      (n[10] = _))
    : (_ = n[10]);
  let y = o(`automation-delete`, _),
    S;
  n[11] !== i || n[12] !== c
    ? ((S = O({ intl: c, nextRunAt: re(i), status: i.status })),
      (n[11] = i),
      (n[12] = c),
      (n[13] = S))
    : (S = n[13]);
  let C = S,
    w;
  n[14] !== i.rrule || n[15] !== c
    ? ((w = ee({
        rrule: i.rrule,
        intl: c,
        fallbackMessage: c.formatMessage({
          id: `settings.automations.rruleSummaryFallback`,
          defaultMessage: `Custom schedule`,
          description: `Fallback label when RRULE summary cannot be generated`,
        }),
      })),
      (n[14] = i.rrule),
      (n[15] = c),
      (n[16] = w))
    : (w = n[16]);
  let D = w,
    A = g.isPending || y.isPending,
    j;
  n[17] !== i || n[18] !== A || n[19] !== g
    ? ((j =
        i.status === `PAUSED`
          ? {
              id: `resume-automation`,
              enabled: !A,
              message: r({
                id: `inbox.automations.resumeTooltip`,
                defaultMessage: `Resume`,
                description: `Tooltip label for resuming an automation`,
              }),
              onSelect: () => {
                g.mutate(b(i, `ACTIVE`));
              },
            }
          : {
              id: `pause-automation`,
              enabled: !A,
              message: r({
                id: `inbox.automations.pauseTooltip`,
                defaultMessage: `Pause`,
                description: `Tooltip label for pausing an automation`,
              }),
              onSelect: () => {
                g.mutate(b(i, `PAUSED`));
              },
            }),
      (n[17] = i),
      (n[18] = A),
      (n[19] = g),
      (n[20] = j))
    : (j = n[20]);
  let N = !A,
    L,
    R;
  n[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = r({
        id: `settings.automations.delete`,
        defaultMessage: `Delete`,
        description: `Menu item for deleting a scheduled task`,
      })),
      (L = () => {
        u(!0);
      }),
      (n[21] = L),
      (n[22] = R))
    : ((L = n[21]), (R = n[22]));
  let z;
  n[23] === N
    ? (z = n[24])
    : ((z = {
        id: `delete-automation`,
        enabled: N,
        message: R,
        onSelect: L,
        tone: `danger`,
      }),
      (n[23] = N),
      (n[24] = z));
  let B;
  n[25] !== z || n[26] !== j
    ? ((B = [j, z]), (n[25] = z), (n[26] = j), (n[27] = B))
    : (B = n[27]);
  let V;
  n[28] === C
    ? (V = n[29])
    : ((V = (0, I.jsx)(a, {
        id: `codex.localConversation.heartbeatAutomation.nextRun`,
        defaultMessage: `Next run: {nextRunLabel}`,
        description: `Tooltip shown on the heartbeat automation row in the thread summary panel`,
        values: { nextRunLabel: C },
      })),
      (n[28] = C),
      (n[29] = V));
  let H;
  n[30] === c
    ? (H = n[31])
    : ((H = c.formatMessage({
        id: `codex.localConversation.heartbeatAutomation.open`,
        defaultMessage: `Open scheduled task`,
        description: `Accessible label for opening the active scheduled task from the thread summary panel`,
      })),
      (n[30] = c),
      (n[31] = H));
  let U;
  n[32] !== i.id || n[33] !== i.name || n[34] !== s
    ? ((U = () => {
        k({ scope: s, automationId: i.id, title: i.name });
      }),
      (n[32] = i.id),
      (n[33] = i.name),
      (n[34] = s),
      (n[35] = U))
    : (U = n[35]);
  let W;
  n[36] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = (0, I.jsx)(x.ItemLeading, { children: (0, I.jsx)(T, {}) })),
      (n[36] = W))
    : (W = n[36]);
  let G;
  n[37] === i.name
    ? (G = n[38])
    : ((G = (0, I.jsx)(x.ItemLabel, { children: i.name })),
      (n[37] = i.name),
      (n[38] = G));
  let K;
  n[39] === D
    ? (K = n[40])
    : ((K =
        D == null
          ? null
          : (0, I.jsx)(x.ItemMeta, { truncate: !0, children: D })),
      (n[39] = D),
      (n[40] = K));
  let q;
  n[41] !== H || n[42] !== U || n[43] !== G || n[44] !== K
    ? ((q = (0, I.jsxs)(x.ItemButton, {
        "aria-label": H,
        onClick: U,
        children: [W, G, K],
      })),
      (n[41] = H),
      (n[42] = U),
      (n[43] = G),
      (n[44] = K),
      (n[45] = q))
    : (q = n[45]);
  let J;
  n[46] !== V || n[47] !== q
    ? ((J = (0, I.jsx)(d, {
        cloneCustomTrigger: !0,
        tooltipContent: V,
        children: q,
      })),
      (n[46] = V),
      (n[47] = q),
      (n[48] = J))
    : (J = n[48]);
  let Y;
  n[49] !== B || n[50] !== J
    ? ((Y = (0, I.jsx)(v, { items: B, children: J })),
      (n[49] = B),
      (n[50] = J),
      (n[51] = Y))
    : (Y = n[51]);
  let X;
  n[52] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((X = () => {
        u(!1);
      }),
      (n[52] = X))
    : (X = n[52]);
  let Z;
  n[53] !== i.id || n[54] !== y
    ? ((Z = () => {
        y.mutate({ id: i.id });
      }),
      (n[53] = i.id),
      (n[54] = y),
      (n[55] = Z))
    : (Z = n[55]);
  let Q;
  n[56] !== i.name || n[57] !== y.isPending || n[58] !== l || n[59] !== Z
    ? ((Q = (0, I.jsx)(M, {
        isPending: y.isPending,
        name: i.name,
        open: l,
        onCancel: X,
        onConfirm: Z,
      })),
      (n[56] = i.name),
      (n[57] = y.isPending),
      (n[58] = l),
      (n[59] = Z),
      (n[60] = Q))
    : (Q = n[60]);
  let $;
  return (
    n[61] !== Y || n[62] !== Q
      ? (($ = (0, I.jsxs)(I.Fragment, { children: [Y, Q] })),
        (n[61] = Y),
        (n[62] = Q),
        (n[63] = $))
      : ($ = n[63]),
    $
  );
}
var P, F, I;
function L() {
  return (L = e(() => {
    ((P = y()),
      _(),
      (F = h()),
      s(),
      j(),
      w(),
      p(),
      i(),
      D(),
      A(),
      m(),
      u(),
      l(),
      C(),
      c(),
      n(),
      S(),
      (I = g()));
  }))();
}
export { L as n, N as t };
//# sourceMappingURL=local-conversation-heartbeat-automation-235b412e8e64.js.map
