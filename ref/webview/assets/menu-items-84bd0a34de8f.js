const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./share-dialog-e23328b6c6ac.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./share-analytics-f38cc72f09fc.js",
      "./chatgpt_tasks-da186264c842.js",
      "./run-history-dialog-804a05a3d884.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $un as n,
  Am as r,
  Dm as i,
  Em as a,
  FE as o,
  GJt as s,
  IE as c,
  IKt as l,
  KJt as u,
  LE as d,
  ME as f,
  Nin as p,
  Oin as m,
  Om as h,
  PE as g,
  QMt as _,
  Qun as v,
  R7 as ee,
  RE as y,
  RKt as b,
  Rin as te,
  Uz as x,
  _7t as S,
  cC as C,
  cD as w,
  cO as T,
  cfn as ne,
  eln as E,
  f7t as D,
  hD as re,
  iO as ie,
  jm as O,
  km as ae,
  lO as oe,
  m7t as k,
  njt as A,
  oC as se,
  pC as j,
  q4 as M,
  rtt as ce,
  sfn as N,
  vtt as le,
  y7t as ue,
} from "./app-shared-122c56612a72.js";
import { B0t as P, q0t as F } from "./app-initial-69cd8dbddec5.js";
import { n as I, t as de } from "./cloud-automation-actions-8aae5021e104.js";
import { n as fe, t as L } from "./run-now-7486b379a10d.js";
import { n as R, t as z } from "./share-analytics-f38cc72f09fc.js";
import { i as B, n as pe } from "./task-groups-bf062a978dca.js";
function V(e) {
  let t = (0, U.c)(42),
    {
      item: n,
      onDeleted: a,
      onPaused: s,
      onResumed: c,
      onRunNow: l,
      onRunNowAsync: u,
      runNowIcon: m,
      isRunNowPending: h,
      source: g,
      hasUnsavedChanges: _,
      disabled: v,
      showStatusButton: y,
      rowRef: b,
      runNowDisabled: x,
      additionalMenuItems: w,
      shareMenuItem: T,
      statusFirst: ne,
      menuProps: E,
      onMenuOpenChange: D,
    } = e,
    O = g === void 0 ? `scheduled_page` : g,
    k = _ !== void 0 && _,
    A = v !== void 0 && v,
    j = y !== void 0 && y,
    M = x !== void 0 && x,
    N = ne !== void 0 && ne,
    { isPending: le } = S(fe, n.automation.id),
    P = h || le,
    [F, I] = (0, W.useState)(!1),
    L;
  t[0] === D
    ? (L = t[1])
    : ((L = () => {
        (I(!1), D?.(!1));
      }),
      (t[0] = D),
      (t[1] = L));
  let R = L,
    z = ue(re),
    B = z.isPending && z.variables?.automationId === n.automation.id,
    V = (0, W.useRef)(null),
    H,
    K;
  (t[2] !== F || t[3] !== B || t[4] !== b
    ? ((H = () => {
        if (!F || B || b == null) return;
        let e,
          t = () => {
            (clearTimeout(e), (e = void 0));
          },
          n = (n) => {
            n.target instanceof Node &&
              (b.current?.contains(n.target) || V.current?.contains(n.target)
                ? t()
                : (e ??= setTimeout(() => I(!1), 150)));
          };
        return (
          document.addEventListener(`pointermove`, n, { passive: !0 }),
          () => {
            (document.removeEventListener(`pointermove`, n), t());
          }
        );
      }),
      (K = [F, B, b]),
      (t[2] = F),
      (t[3] = B),
      (t[4] = b),
      (t[5] = H),
      (t[6] = K))
    : ((H = t[5]), (K = t[6])),
    (0, W.useEffect)(H, K));
  let q = te(),
    J;
  t[7] !== n.automation || t[8] !== O
    ? ((J = O === `editor` ? ie(n.automation) : pe(n.automation)),
      (t[7] = n.automation),
      (t[8] = O),
      (t[9] = J))
    : (J = t[9]);
  let Y = J,
    X;
  t[10] === n.automation
    ? (X = t[11])
    : ((X = oe(n.automation)), (t[10] = n.automation), (t[11] = X));
  let Z = X,
    Q;
  t[12] !== w ||
  t[13] !== R ||
  t[14] !== A ||
  t[15] !== k ||
  t[16] !== q ||
  t[17] !== F ||
  t[18] !== P ||
  t[19] !== B ||
  t[20] !== Z ||
  t[21] !== n ||
  t[22] !== E ||
  t[23] !== D ||
  t[24] !== l ||
  t[25] !== u ||
  t[26] !== M ||
  t[27] !== m ||
  t[28] !== T ||
  t[29] !== j ||
  t[30] !== O ||
  t[31] !== Y ||
  t[32] !== N
    ? ((Q = (e) => {
        let { deleteAction: t, pauseAction: a, resumeAction: s } = e,
          c =
            !j && Y !== `completed`
              ? (0, G.jsx)(C.Item, {
                  "aria-busy": B || void 0,
                  disabled: A || (Y === `paused` ? s.disabled : a.disabled),
                  focusableWhenDisabled: B,
                  rightIcon: B
                    ? (0, G.jsx)(o, { className: `icon-xs` })
                    : void 0,
                  leftIcon:
                    Y === `paused`
                      ? (0, G.jsx)(d, { asset: i })
                      : (0, G.jsx)(d, { asset: ae }),
                  onSelect: (e) => {
                    (e.preventDefault(), (Y === `paused` ? s : a).onSelect());
                  },
                  children:
                    Y === `paused`
                      ? (0, G.jsx)(p, {
                          id: `inbox.automations.resumeTooltip`,
                          defaultMessage: `Resume`,
                          description: `Tooltip label for resuming an automation`,
                        })
                      : (0, G.jsx)(p, {
                          id: `inbox.automations.pauseTooltip`,
                          defaultMessage: `Pause`,
                          description: `Tooltip label for pausing an automation`,
                        }),
                })
              : null;
        return (0, G.jsxs)(G.Fragment, {
          children: [
            (0, G.jsxs)(se, {
              ...E,
              contentRef: V,
              open: F,
              onOpenChange: (e) => {
                (I(e), D?.(e));
              },
              align: `end`,
              contentWidth: E?.contentWidth ?? `xs`,
              triggerButton: (0, G.jsx)(r, {
                label: q.formatMessage({
                  id: `automations.tasks.row.moreActions`,
                  defaultMessage: `More task actions`,
                  description: `Accessible label for the menu of actions on a scheduled task`,
                }),
              }),
              children: [
                N ? c : null,
                (l != null || u != null) && Y !== `completed`
                  ? (0, G.jsx)(C.Item, {
                      disabled: A || P || B || M || Z,
                      "aria-busy": P || void 0,
                      focusableWhenDisabled: P || Z,
                      tooltipText: Z
                        ? (0, G.jsx)(`div`, {
                            className: `max-w-48 text-balance`,
                            children: (0, G.jsx)(p, {
                              id: `automations.actions.runNow.triggerBasedTooltip`,
                              defaultMessage: `Automations triggered by events can’t be run manually`,
                              description: `Tooltip on the disabled Run now menu action for automations that run only when an external event triggers them`,
                            }),
                          })
                        : void 0,
                      leftIcon: m ?? (0, G.jsx)(ee, {}),
                      rightIcon: P
                        ? (0, G.jsx)(o, { className: `icon-xs` })
                        : void 0,
                      onSelect: (e) => {
                        u == null
                          ? l?.()
                          : (e.preventDefault(), u().then(R, R));
                      },
                      children: k
                        ? (0, G.jsx)(p, {
                            id: `automations.editor.saveAndRunNow`,
                            defaultMessage: `Save and run now`,
                            description: `Saves the edited scheduled task before running it immediately`,
                          })
                        : (0, G.jsx)(p, {
                            id: `automations.actions.runNow`,
                            defaultMessage: `Run now`,
                            description: `Menu action on the Scheduled page that runs the selected task immediately`,
                          }),
                    })
                  : null,
                w,
                T ?? (0, G.jsx)(me, { item: n, source: O, disabled: k || A }),
                n.teamId == null && he != null
                  ? (0, G.jsx)(W.Suspense, {
                      fallback: null,
                      children: (0, G.jsx)(he, { automation: n.automation }),
                    })
                  : null,
                N ? null : c,
                t == null
                  ? null
                  : (0, G.jsx)(C.Group, {
                      children: (0, G.jsx)(C.Item, {
                        tone: `danger`,
                        disabled: t.disabled,
                        leftIcon: (0, G.jsx)(ce, {}),
                        onSelect: t.onSelect,
                        children: (0, G.jsx)(p, {
                          id: `settings.automations.delete`,
                          defaultMessage: `Delete`,
                          description: `Menu item for deleting a scheduled task`,
                        }),
                      }),
                    }),
              ],
            }),
            j && Y !== `completed`
              ? (0, G.jsx)(f, {
                  uniform: !0,
                  color: `ghost`,
                  size: `toolbar`,
                  loading: B,
                  disabled: A || (Y === `paused` ? s.disabled : a.disabled),
                  "aria-label":
                    Y === `paused`
                      ? q.formatMessage({
                          id: `inbox.automations.resumeTooltip`,
                          defaultMessage: `Resume`,
                          description: `Tooltip label for resuming an automation`,
                        })
                      : q.formatMessage({
                          id: `inbox.automations.pauseTooltip`,
                          defaultMessage: `Pause`,
                          description: `Tooltip label for pausing an automation`,
                        }),
                  onClick: Y === `paused` ? s.onSelect : a.onSelect,
                  children: (0, G.jsx)(d, { asset: Y === `paused` ? i : ae }),
                })
              : null,
          ],
        });
      }),
      (t[12] = w),
      (t[13] = R),
      (t[14] = A),
      (t[15] = k),
      (t[16] = q),
      (t[17] = F),
      (t[18] = P),
      (t[19] = B),
      (t[20] = Z),
      (t[21] = n),
      (t[22] = E),
      (t[23] = D),
      (t[24] = l),
      (t[25] = u),
      (t[26] = M),
      (t[27] = m),
      (t[28] = T),
      (t[29] = j),
      (t[30] = O),
      (t[31] = Y),
      (t[32] = N),
      (t[33] = Q))
    : (Q = t[33]);
  let $;
  return (
    t[34] !== R ||
    t[35] !== n ||
    t[36] !== a ||
    t[37] !== s ||
    t[38] !== c ||
    t[39] !== Y ||
    t[40] !== Q
      ? (($ = (0, G.jsx)(de, {
          item: n,
          onDeleted: a,
          onPaused: s,
          onResumed: c,
          onStatusChanged: R,
          status: Y,
          statusMutation: re,
          renderActions: Q,
        })),
        (t[34] = R),
        (t[35] = n),
        (t[36] = a),
        (t[37] = s),
        (t[38] = c),
        (t[39] = Y),
        (t[40] = Q),
        (t[41] = $))
      : ($ = t[41]),
    $
  );
}
function me(e) {
  let n = (0, U.c)(17),
    { item: r, source: i, disabled: a } = e,
    o = k(s),
    { data: c } = F(),
    l = S(t, `1431301099`),
    u = r.teamId == null && l && c?.structure === `workspace`,
    d;
  n[0] === u ? (d = n[1]) : ((d = { enabled: u }), (n[0] = u), (n[1] = d));
  let { data: f } = S(A, c?.id ?? null, d),
    m;
  n[2] !== r.automation || n[3] !== i
    ? ((m = i === `editor` ? ie(r.automation) : pe(r.automation)),
      (n[2] = r.automation),
      (n[3] = i),
      (n[4] = m))
    : (m = n[4]);
  let h = m,
    g;
  n[5] !== c ||
  n[6] !== f?.features ||
  n[7] !== r.teamId ||
  n[8] !== l ||
  n[9] !== h
    ? ((g =
        r.teamId == null &&
        l &&
        h !== `completed` &&
        c != null &&
        c.plan_type !== `quorum` &&
        (c.structure !== `workspace` ||
          f?.features?.includes(`workspace_share_links`))),
      (n[5] = c),
      (n[6] = f?.features),
      (n[7] = r.teamId),
      (n[8] = l),
      (n[9] = h),
      (n[10] = g))
    : (g = n[10]);
  let _ = g,
    v;
  return (
    n[11] !== _ || n[12] !== a || n[13] !== r || n[14] !== o || n[15] !== i
      ? ((v = _
          ? (0, G.jsx)(C.Item, {
              disabled: a,
              leftIcon: (0, G.jsx)(M, {}),
              onSelect: () => {
                H(o, r, i);
              },
              children: (0, G.jsx)(p, {
                id: `automations.tasks.row.action.share`,
                defaultMessage: `Share`,
                description: `Opens a dialog for sharing a copy of this task's instructions and schedule`,
              }),
            })
          : null),
        (n[11] = _),
        (n[12] = a),
        (n[13] = r),
        (n[14] = o),
        (n[15] = i),
        (n[16] = v))
      : (v = n[16]),
    v
  );
}
async function H(e, t, n) {
  let { ScheduledTaskShareDialog: r } = await v(
    async () => {
      let { ScheduledTaskShareDialog: e } = await import(
        `./share-dialog-e23328b6c6ac.js`
      );
      return { ScheduledTaskShareDialog: e };
    },
    __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7]),
    import.meta.url,
  );
  (R(e, `task_share_button_clicked`, t.automation.id, n),
    b(e, r, { automation: t.automation }));
}
var U, W, G, he;
function K() {
  return (K = e(() => {
    ((U = N()),
      h(),
      a(),
      D(),
      (W = ne()),
      m(),
      x(),
      P(),
      g(),
      j(),
      y(),
      le(),
      l(),
      O(),
      c(),
      u(),
      _(),
      I(),
      T(),
      w(),
      L(),
      z(),
      B(),
      (G = E()),
      n(),
      (he = (0, W.lazy)(() =>
        v(
          () =>
            import(`./run-history-dialog-804a05a3d884.js`).then((e) => ({
              default: e.ScheduledTaskRunHistoryMenuItem,
            })),
          __vite__mapDeps([8, 1, 2, 3, 4, 5]),
          import.meta.url,
        ),
      )));
  }))();
}
export { me as n, K as r, V as t };
//# sourceMappingURL=menu-items-84bd0a34de8f.js.map
