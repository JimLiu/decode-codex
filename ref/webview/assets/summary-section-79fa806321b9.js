import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  C3t as t,
  D$ as n,
  Ejt as r,
  FE as i,
  IE as a,
  KO as o,
  Nin as s,
  Oin as c,
  P$ as l,
  Rin as u,
  ZD as d,
  ZO as f,
  cD as p,
  cO as m,
  eD as h,
  eln as g,
  f7t as _,
  fYt as v,
  kjt as y,
  m7t as b,
  oD as x,
  pYt as S,
  sfn as C,
  vYt as w,
  vtt as T,
  x6 as E,
  y7t as D,
} from "./app-shared-122c56612a72.js";
import { JY as O, YY as k } from "./app-initial-69cd8dbddec5.js";
import {
  n as A,
  t as j,
} from "./open-automation-side-panel-tab-a06c533d3304.js";
import { n as M, r as N } from "./appgen-automation-site-links-d894db2adf9d.js";
import { n as P, t as F } from "./compact-cadence-bd86f0334247.js";
import {
  n as I,
  t as L,
} from "./local-conversation-heartbeat-automation-235b412e8e64.js";
function R(e) {
  let t = (0, z.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, B.jsx)(O.Content, {
          className: `text-default select-none`,
          variant: `dynamic-isle`,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var z, B;
function V() {
  return (V = e(() => {
    ((z = C()), k(), (B = g()));
  }))();
}
function H(e) {
  let r = (0, J.c)(40),
    {
      List: a,
      automationIds: c,
      localAutomations: l,
      isUpdating: f,
      showCollapsedCount: p,
    } = e,
    m = a === void 0 ? O.List : a,
    g = p === void 0 || p,
    _ = b(n),
    v = u(),
    y = D(h),
    C;
  if (r[0] !== y || r[1] !== c || r[2] !== f) {
    let e;
    (r[4] !== y || r[5] !== f
      ? ((e = (e) => ({
          ...x(e, y),
          refetchInterval: f ? 2e3 : !1,
          refetchOnMount: `always`,
        })),
        (r[4] = y),
        (r[5] = f),
        (r[6] = e))
      : (e = r[6]),
      (C = c.map(e)),
      (r[0] = y),
      (r[1] = c),
      (r[2] = f),
      (r[3] = C));
  } else C = r[3];
  let w;
  r[7] === C ? (w = r[8]) : ((w = { queries: C }), (r[7] = C), (r[8] = w));
  let T = S(w),
    k;
  r[9] === T ? (k = r[10]) : ((k = T.flatMap(q)), (r[9] = T), (r[10] = k));
  let j = k,
    N;
  r[11] === T ? (N = r[12]) : ((N = T.some(K)), (r[11] = T), (r[12] = N));
  let P = N,
    I;
  r[13] === T ? (I = r[14]) : ((I = T.filter(G)), (r[13] = T), (r[14] = I));
  let R = I;
  if (j.length === 0 && !l?.length && !P && R.length === 0) return null;
  let z;
  r[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, Y.jsx)(s, {
        id: `automations.scheduled.destination.label`,
        defaultMessage: `Scheduled`,
        description: `Title of the Scheduled destination and the compact scheduled-task list in a conversation`,
      })),
      (r[15] = z))
    : (z = r[15]);
  let B;
  r[16] !== j.length || r[17] !== l?.length || r[18] !== g
    ? ((B = g
        ? (0, Y.jsx)(O.SectionCount, { count: j.length + (l?.length ?? 0) })
        : void 0),
      (r[16] = j.length),
      (r[17] = l?.length),
      (r[18] = g),
      (r[19] = B))
    : (B = r[19]);
  let V;
  r[20] !== v || r[21] !== l || r[22] !== _
    ? ((V = l?.map((e) =>
        t(e)
          ? (0, Y.jsx)(L, { automation: e }, e.id)
          : (0, Y.jsxs)(
              O.ItemButton,
              {
                onClick: () =>
                  A({ scope: _, automationId: e.id, title: e.name }),
                children: [
                  (0, Y.jsx)(O.ItemLeading, { children: (0, Y.jsx)(E, {}) }),
                  (0, Y.jsx)(O.ItemLabel, { children: e.name }),
                  (0, Y.jsx)(O.ItemMeta, {
                    truncate: !0,
                    children: o({
                      rrule: e.rrule,
                      nextRunAt: e.nextRunAt,
                      intl: v,
                      fallbackMessage: v.formatMessage({
                        id: `settings.automations.rruleSummaryFallback`,
                        defaultMessage: `Custom schedule`,
                        description: `Fallback label when RRULE summary cannot be generated`,
                      }),
                    }),
                  }),
                ],
              },
              e.id,
            ),
      )),
      (r[20] = v),
      (r[21] = l),
      (r[22] = _),
      (r[23] = V))
    : (V = r[23]);
  let H;
  r[24] === _
    ? (H = r[25])
    : ((H = (e) =>
        (0, Y.jsxs)(Y.Fragment, {
          children: [
            (0, Y.jsxs)(O.ItemButton, {
              onClick: () => {
                A({
                  scope: _,
                  automationId: e.automation.id,
                  title: d(e),
                  navigationSource: `conversation`,
                });
              },
              children: [
                (0, Y.jsx)(O.ItemLeading, { children: (0, Y.jsx)(E, {}) }),
                (0, Y.jsx)(O.ItemLabel, { children: d(e) }),
                (0, Y.jsx)(O.ItemMeta, {
                  children: (0, Y.jsx)(F, {
                    automation: e.automation,
                    teamId: e.teamId,
                    variant: `summary`,
                  }),
                }),
              ],
            }),
            (0, Y.jsx)(M, {
              automationId: e.automation.id,
              presentation: `summary`,
            }),
          ],
        })),
      (r[24] = _),
      (r[25] = H));
  let X;
  r[26] !== m || r[27] !== j || r[28] !== H
    ? ((X = (0, Y.jsx)(m, { items: j, getKey: W, children: H })),
      (r[26] = m),
      (r[27] = j),
      (r[28] = H),
      (r[29] = X))
    : (X = r[29]);
  let Z;
  r[30] === P
    ? (Z = r[31])
    : ((Z = P ? (0, Y.jsx)(i, {}) : null), (r[30] = P), (r[31] = Z));
  let Q;
  r[32] === R
    ? (Q = r[33])
    : ((Q =
        R.length > 0
          ? (0, Y.jsx)(O.ItemButton, {
              onClick: () => {
                Promise.all(R.map(U));
              },
              children: (0, Y.jsx)(O.ItemLabel, {
                children: (0, Y.jsx)(s, {
                  id: `chatgptConversations.summaryPanel.scheduled.retry`,
                  defaultMessage: `Retry loading scheduled tasks`,
                  description: `Action to retry loading scheduled tasks shown in the conversation summary panel`,
                }),
              }),
            })
          : null),
      (r[32] = R),
      (r[33] = Q));
  let $;
  return (
    r[34] !== V || r[35] !== X || r[36] !== Z || r[37] !== Q || r[38] !== B
      ? (($ = (0, Y.jsxs)(O.Section, {
          sectionKey: `automation`,
          title: z,
          titleSuffix: B,
          children: [V, X, Z, Q],
        })),
        (r[34] = V),
        (r[35] = X),
        (r[36] = Z),
        (r[37] = Q),
        (r[38] = B),
        (r[39] = $))
      : ($ = r[39]),
    $
  );
}
function U(e) {
  return e.refetch();
}
function W(e) {
  let { automation: t } = e;
  return t.id;
}
function G(e) {
  let { error: t, isError: n } = e;
  return n && !(t instanceof y && t.status === 404);
}
function K(e) {
  return e.isLoading;
}
function q(e) {
  let { data: t, isError: n } = e;
  return t == null || n ? [] : [t];
}
var J, Y;
function X() {
  return (X = e(() => {
    ((J = C()),
      v(),
      _(),
      w(),
      c(),
      N(),
      f(),
      m(),
      p(),
      j(),
      P(),
      T(),
      a(),
      l(),
      I(),
      k(),
      r(),
      (Y = g()));
  }))();
}
export { V as i, X as n, R as r, H as t };
//# sourceMappingURL=summary-section-79fa806321b9.js.map
