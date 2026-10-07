const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./site-automation-create-panel-4a6956f5526a.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./site-automation-create-panel-d8596f6986ae.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./appgen-access-e71011dbf77a.js",
      "./appgen-automations-state-ff9ef18eefe9.js",
      "./site-automation-setup-state-39372f78d74f.js",
      "./automation-detail-panel-1f14031f0700.js",
      "./automation-destination-dropdowns-b656cea4c259.js",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./automation-dialog-a1fe1c940cf2.js",
      "./model-and-reasoning-effort-translations-a7cd15d79855.js",
      "./automation-team-row-9114c97ee3c8.js",
      "./team-avatar-fef5b0ac6318.js",
      "./automation-frequency-section-5fa30e5f7829.js",
      "./DatePicker-8cabde08f47b.js",
      "./helpers-ee511de65035.js",
      "./PlatformUIKitContext-bcfa568f1b5b.js",
      "./ChevronRight-9285a7eb380e.js",
      "./DatePicker-c4bc775bfdef.css",
      "./site-automation-create-dialog-b2c07bfbd1dc.js",
      "./configuration-schedule-d30cfac74968.js",
      "./schedule-draft-7ab5d6eee4c0.js",
      "./PlatformUIKitProvider-640386cd109b.js",
      "./plugins-state-909dd7d227cb.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $D as t,
  $un as n,
  Am as r,
  D$ as i,
  Din as a,
  Ey as o,
  Fct as s,
  Gct as c,
  HE as l,
  Htn as u,
  Im as d,
  LE as f,
  Lm as p,
  ME as m,
  MO as h,
  Mct as g,
  Nct as _,
  Nin as v,
  Oin as y,
  P$ as b,
  PE as x,
  Pct as S,
  Qun as C,
  RE as w,
  Rin as T,
  Rm as E,
  Rtn as D,
  TE as O,
  Ty as k,
  Utn as A,
  VE as j,
  Wct as M,
  Xst as N,
  Y5t as P,
  ZD as F,
  ZO as I,
  Zst as L,
  _7t as R,
  _D as z,
  bnt as B,
  cC as V,
  cD as ee,
  cO as H,
  cfn as te,
  eln as U,
  f7t as ne,
  gD as re,
  i7t as ie,
  iD as ae,
  iO as W,
  jm as oe,
  lO as G,
  m7t as se,
  oC as K,
  pC as q,
  rO as ce,
  s7t as le,
  sfn as J,
  tk as ue,
  uO as de,
  wE as fe,
  xnt as pe,
  y7t as me,
  zm as he,
  ztn as ge,
} from "./app-shared-122c56612a72.js";
import {
  G2t as _e,
  IPn as ve,
  LPn as ye,
  Q7 as be,
  XS as xe,
  ZS as Se,
  cX as Ce,
  lX as we,
  nZt as Te,
  q2t as Ee,
  t9 as De,
  tZt as Oe,
  xK as ke,
  yK as Ae,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as je,
  c as Me,
  i as Ne,
  l as Pe,
  n as Fe,
  s as Ie,
  t as Le,
  u as Re,
} from "./appgen-site-detail-layout-6fb37ad74e4a.js";
import { r as ze, t as Be } from "./appgen-automations-state-ff9ef18eefe9.js";
import {
  a as Ve,
  t as He,
} from "./open-automation-side-panel-tab-a06c533d3304.js";
import { n as Ue, t as We } from "./cloud-automation-actions-8aae5021e104.js";
import { n as Ge, r as Ke } from "./menu-items-84bd0a34de8f.js";
function qe(e) {
  let n = (0, Je.c)(65),
    { item: i, showDivider: a } = e,
    o = T(),
    s = ie(),
    c = Ee(),
    l;
  n[0] === i ? (l = n[1]) : ((l = F(i)), (n[0] = i), (n[1] = l));
  let u = l,
    f;
  n[2] === i.automation
    ? (f = n[3])
    : ((f = W(i.automation)), (n[2] = i.automation), (n[3] = f));
  let p = f,
    m,
    h,
    g,
    _,
    y,
    b,
    x,
    C,
    w,
    D,
    O,
    k,
    A,
    j;
  if (
    n[4] !== o ||
    n[5] !== i ||
    n[6] !== s ||
    n[7] !== c ||
    n[8] !== a ||
    n[9] !== p ||
    n[10] !== u
  ) {
    let e = t(i),
      r;
    (n[25] !== i.automation.id || n[26] !== s
      ? ((r = () => {
          s(
            `${ve()}?automationId=${encodeURIComponent(i.automation.id)}&automationSource=cloud`,
          );
        }),
        (n[25] = i.automation.id),
        (n[26] = s),
        (n[27] = r))
      : (r = n[27]),
      (h = r),
      (m = be),
      (j = u),
      (g = !0),
      (_ = !1),
      (y = a),
      (b = u),
      (x = h),
      (A = `flex min-w-0 items-center justify-between gap-3`),
      (O = `flex min-w-0 flex-col gap-0.5`),
      n[28] === u
        ? (k = n[29])
        : ((k = (0, Y.jsx)(`div`, {
            className: `truncate text-sm font-medium text-default`,
            children: u,
          })),
          (n[28] = u),
          (n[29] = k)),
      (C = `flex items-center gap-1 truncate text-xs leading-4 text-secondary`),
      n[30] === p
        ? (w = n[31])
        : ((w = p === `active` ? null : (0, Y.jsx)(v, { ...re[p] })),
          (n[30] = p),
          (n[31] = w)),
      (D =
        p === `active` && e != null
          ? (0, Y.jsxs)(Y.Fragment, {
              children: [
                (0, Y.jsx)(`span`, {
                  className: `shrink-0`,
                  children: Ae({
                    intl: o,
                    nextRunAt: Date.parse(e),
                    status: `ACTIVE`,
                    now: c,
                  }),
                }),
                (0, Y.jsx)(Ce, {}),
              ],
            })
          : null),
      (n[4] = o),
      (n[5] = i),
      (n[6] = s),
      (n[7] = c),
      (n[8] = a),
      (n[9] = p),
      (n[10] = u),
      (n[11] = m),
      (n[12] = h),
      (n[13] = g),
      (n[14] = _),
      (n[15] = y),
      (n[16] = b),
      (n[17] = x),
      (n[18] = C),
      (n[19] = w),
      (n[20] = D),
      (n[21] = O),
      (n[22] = k),
      (n[23] = A),
      (n[24] = j));
  } else
    ((m = n[11]),
      (h = n[12]),
      (g = n[13]),
      (_ = n[14]),
      (y = n[15]),
      (b = n[16]),
      (x = n[17]),
      (C = n[18]),
      (w = n[19]),
      (D = n[20]),
      (O = n[21]),
      (k = n[22]),
      (A = n[23]),
      (j = n[24]));
  let N;
  n[32] !== o || n[33] !== i || n[34] !== p
    ? ((N =
        p === `active`
          ? (0, Y.jsx)(`span`, { className: `truncate`, children: ce(i, o) })
          : null),
      (n[32] = o),
      (n[33] = i),
      (n[34] = p),
      (n[35] = N))
    : (N = n[35]);
  let P;
  n[36] !== N || n[37] !== C || n[38] !== w || n[39] !== D
    ? ((P = (0, Y.jsxs)(`div`, { className: C, children: [w, D, N] })),
      (n[36] = N),
      (n[37] = C),
      (n[38] = w),
      (n[39] = D),
      (n[40] = P))
    : (P = n[40]);
  let I;
  n[41] !== P || n[42] !== O || n[43] !== k
    ? ((I = (0, Y.jsxs)(`div`, { className: O, children: [k, P] })),
      (n[41] = P),
      (n[42] = O),
      (n[43] = k),
      (n[44] = I))
    : (I = n[44]);
  let L;
  n[45] !== o || n[46] !== i || n[47] !== h
    ? ((L = (e) => {
        let {
          deleteAction: t,
          isCompleted: n,
          isPaused: a,
          pauseAction: s,
          resumeAction: c,
          runNowAction: l,
        } = e;
        return (0, Y.jsxs)(K, {
          align: `end`,
          contentWidth: `xs`,
          triggerButton: (0, Y.jsx)(r, {
            label: o.formatMessage({
              id: `automations.tasks.row.moreActions`,
              defaultMessage: `More task actions`,
              description: `Accessible label for the menu of actions on a scheduled task`,
            }),
          }),
          children: [
            (0, Y.jsx)(V.Item, {
              leftIconAsset: M,
              onSelect: h,
              children: (0, Y.jsx)(v, {
                id: `appgenAutomations.openTask`,
                defaultMessage: `Open`,
                description: `Open this Site's task in the Scheduled page`,
              }),
            }),
            n
              ? null
              : (0, Y.jsx)(V.Item, {
                  disabled: a ? c.disabled : s.disabled,
                  leftIconAsset: a ? d : E,
                  onSelect: a ? c.onSelect : s.onSelect,
                  children: a
                    ? (0, Y.jsx)(v, {
                        id: `inbox.automations.resumeTooltip`,
                        defaultMessage: `Resume`,
                        description: `Tooltip label for resuming an automation`,
                      })
                    : (0, Y.jsx)(v, {
                        id: `inbox.automations.pauseTooltip`,
                        defaultMessage: `Pause`,
                        description: `Tooltip label for pausing an automation`,
                      }),
                }),
            !n && l != null
              ? (0, Y.jsx)(V.Item, {
                  disabled: l.disabled || G(i.automation),
                  leftIconAsset: S,
                  tooltipText: G(i.automation)
                    ? (0, Y.jsx)(v, {
                        id: `automations.actions.runNow.triggerBasedTooltip`,
                        defaultMessage: `Automations triggered by events can’t be run manually`,
                        description: `Tooltip on the disabled Run now menu action for automations that run only when an external event triggers them`,
                      })
                    : l.tooltipText,
                  onSelect: l.onSelect,
                  children: (0, Y.jsx)(v, {
                    id: `automations.actions.runNow`,
                    defaultMessage: `Run now`,
                    description: `Menu action on the Scheduled page that runs the selected task immediately`,
                  }),
                })
              : null,
            (0, Y.jsx)(Ge, {
              item: i,
              source: `site_scheduled_tab`,
              disabled: !1,
            }),
            t == null
              ? null
              : (0, Y.jsx)(V.Item, {
                  tone: `danger`,
                  disabled: t.disabled,
                  leftIconAsset: ge,
                  onSelect: t.onSelect,
                  children: (0, Y.jsx)(v, {
                    id: `settings.automations.delete`,
                    defaultMessage: `Delete`,
                    description: `Menu item for deleting a scheduled task`,
                  }),
                }),
          ],
        });
      }),
      (n[45] = o),
      (n[46] = i),
      (n[47] = h),
      (n[48] = L))
    : (L = n[48]);
  let R;
  n[49] !== i || n[50] !== L
    ? ((R = (0, Y.jsx)(`div`, {
        className: `pointer-events-auto shrink-0 opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 has-[[data-state=open]]:opacity-100 pointer-coarse:opacity-100`,
        children: (0, Y.jsx)(We, { item: i, renderActions: L }),
      })),
      (n[49] = i),
      (n[50] = L),
      (n[51] = R))
    : (R = n[51]);
  let z;
  n[52] !== I || n[53] !== R || n[54] !== A
    ? ((z = (0, Y.jsxs)(`div`, { className: A, children: [I, R] })),
      (n[52] = I),
      (n[53] = R),
      (n[54] = A),
      (n[55] = z))
    : (z = n[55]);
  let B;
  return (
    n[56] !== m ||
    n[57] !== g ||
    n[58] !== _ ||
    n[59] !== y ||
    n[60] !== b ||
    n[61] !== x ||
    n[62] !== z ||
    n[63] !== j
      ? ((B = (0, Y.jsx)(m, {
          ariaLabel: j,
          hasInteractiveContent: g,
          isSelected: _,
          showDivider: y,
          title: b,
          onSelect: x,
          children: z,
        })),
        (n[56] = m),
        (n[57] = g),
        (n[58] = _),
        (n[59] = y),
        (n[60] = b),
        (n[61] = x),
        (n[62] = z),
        (n[63] = j),
        (n[64] = B))
      : (B = n[64]),
    B
  );
}
var Je, Y;
function Ye() {
  return (Ye = e(() => {
    ((Je = J()),
      c(),
      s(),
      he(),
      p(),
      D(),
      y(),
      P(),
      ye(),
      z(),
      Ue(),
      H(),
      ke(),
      Ke(),
      we(),
      q(),
      oe(),
      De(),
      _e(),
      (Y = U()));
  }))();
}
function Xe(e) {
  let t = (0, X.c)(5),
    { navigation: n } = e,
    r = le(),
    i = n?.projectId ?? r.projectId;
  if (i == null) {
    let e;
    return (
      t[0] === n
        ? (e = t[1])
        : ((e = (0, Q.jsx)(Pe, { navigation: n, to: `/sites` })),
          (t[0] = n),
          (t[1] = e)),
      e
    );
  }
  let a;
  return (
    t[2] !== n || t[3] !== i
      ? ((a = (0, Q.jsx)(Le, {
          navigation: n,
          projectId: i,
          selectedTab: `automations`,
          children: Ze,
        })),
        (t[2] = n),
        (t[3] = i),
        (t[4] = a))
      : (a = t[4]),
    a
  );
}
function Ze(e) {
  return (0, Q.jsx)(Qe, { site: e }, e.id);
}
function Qe(e) {
  let t = (0, X.c)(54),
    { site: n } = e,
    r = se(i),
    a = T(),
    [o, s] = (0, Z.useState)(!1),
    [c, l] = (0, Z.useState)(`all`),
    d;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = { name: `automations.cloud` }), (t[0] = d))
    : (d = t[0]);
  let { isCapable: p } = R(j, d),
    h;
  t[1] === n.id ? (h = t[2]) : ((h = [n.id]), (t[1] = n.id), (t[2] = h));
  let { data: g, isLoading: _, isError: y, refetch: b } = R(Be, h),
    { data: x, isLoading: S, isError: C, refetch: w } = me(ae),
    E = g?.[0]?.automation_ids,
    D,
    O,
    A,
    M;
  if (
    t[3] !== c ||
    t[4] !== E ||
    t[5] !== p ||
    t[6] !== y ||
    t[7] !== _ ||
    t[8] !== b ||
    t[9] !== w ||
    t[10] !== r ||
    t[11] !== n.id ||
    t[12] !== n.status ||
    t[13] !== x?.isAvailable ||
    t[14] !== x?.items ||
    t[15] !== C ||
    t[16] !== S
  ) {
    A = x?.items.filter((e) => {
      let { automation: t } = e;
      return E?.includes(t.id);
    });
    let e = A?.filter((e) => {
      let { automation: t } = e;
      return c === `all` || W(t) === c;
    });
    O = !p || n.status !== `active`;
    let i;
    if (
      (t[21] !== r || t[22] !== n.id
        ? ((i = (e, t) => {
            let i = e === void 0 ? `` : e,
              a = t === void 0 ? `` : t;
            (l(`all`),
              Ve(r, n.id, {
                ...de,
                kind: `cron`,
                name: i,
                prompt: a,
                scheduleConfig: ue(null),
              }),
              s(!0));
          }),
          (t[21] = r),
          (t[22] = n.id),
          (t[23] = i))
        : (i = t[23]),
      (M = i),
      _ || S)
    ) {
      let e;
      (t[24] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(Ne, {})), (t[24] = e))
        : (e = t[24]),
        (D = e));
    } else if (y || C || x?.isAvailable === !1) {
      let e;
      t[25] !== b || t[26] !== w
        ? ((e = () => {
            Promise.all([b(), w()]);
          }),
          (t[25] = b),
          (t[26] = w),
          (t[27] = e))
        : (e = t[27]);
      let n, r;
      t[28] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, Q.jsx)(v, {
            id: `appgenAutomations.retry`,
            defaultMessage: `Try again`,
            description: `Reload the Site schedules after a loading error`,
          })),
          (r = (0, Q.jsx)(v, {
            id: `appgenAutomations.loadError`,
            defaultMessage: `Couldn’t load scheduled tasks. Try again.`,
            description: `Error when the Site's scheduled tasks cannot be loaded`,
          })),
          (t[28] = n),
          (t[29] = r))
        : ((n = t[28]), (r = t[29]));
      let i;
      (t[30] === e
        ? (i = t[31])
        : ((i = (0, Q.jsx)(Oe, {
            type: `error`,
            onPrimaryCtaClick: e,
            primaryCtaText: n,
            content: r,
          })),
          (t[30] = e),
          (t[31] = i)),
        (D = i));
    } else {
      let n =
          A?.length === 0 ? (0, Q.jsx)($e, { disabled: O, onCreate: M }) : null,
        r =
          A != null && A.length > 0 && e?.length === 0
            ? (0, Q.jsx)(`div`, {
                className: `px-4 py-8 text-center text-sm text-secondary`,
                children: (0, Q.jsx)(v, {
                  id: `appgenAutomations.emptyFilter`,
                  defaultMessage: `{status, select, active {No active tasks} paused {No paused tasks} completed {No completed tasks} other {No tasks}}`,
                  description: `Empty state when none of this Site's tasks match the selected status filter`,
                  values: { status: c },
                }),
              })
            : null,
        i =
          e != null && e.length > 0
            ? (0, Q.jsx)(`div`, {
                className: `p-3`,
                children: e.map((t, n) =>
                  (0, Q.jsx)(
                    qe,
                    { item: t, showDivider: n < e.length - 1 },
                    t.automation.id,
                  ),
                ),
              })
            : null,
        a;
      (t[32] !== n || t[33] !== r || t[34] !== i
        ? ((a = (0, Q.jsxs)(k, { dividers: !1, children: [n, r, i] })),
          (t[32] = n),
          (t[33] = r),
          (t[34] = i),
          (t[35] = a))
        : (a = t[35]),
        (D = a));
    }
    ((t[3] = c),
      (t[4] = E),
      (t[5] = p),
      (t[6] = y),
      (t[7] = _),
      (t[8] = b),
      (t[9] = w),
      (t[10] = r),
      (t[11] = n.id),
      (t[12] = n.status),
      (t[13] = x?.isAvailable),
      (t[14] = x?.items),
      (t[15] = C),
      (t[16] = S),
      (t[17] = D),
      (t[18] = O),
      (t[19] = A),
      (t[20] = M));
  } else ((D = t[17]), (O = t[18]), (A = t[19]), (M = t[20]));
  let N;
  t[36] !== c || t[37] !== a || t[38] !== A
    ? ((N =
        A != null && A.length > 0
          ? (0, Q.jsxs)(K, {
              align: `end`,
              contentWidth: `xs`,
              triggerButton: (0, Q.jsx)(m, {
                uniform: !0,
                color: `ghost`,
                radius: `small`,
                size: `composerSmLabel`,
                "aria-label": a.formatMessage({
                  id: `automations.scheduled.filter.label`,
                  defaultMessage: `Filter tasks`,
                  description: `Accessible label for the task status filter`,
                }),
                children: (0, Q.jsx)(f, { asset: u }),
              }),
              children: [
                (0, Q.jsx)(V.SectionLabel, {
                  children: (0, Q.jsx)(v, {
                    id: `appgenAutomations.showTasks`,
                    defaultMessage: `Show tasks`,
                    description: `Heading above the Site task status filter options`,
                  }),
                }),
                (0, Q.jsx)(V.RadioGroup, {
                  value: c,
                  children: [`all`, `active`, `paused`, `completed`].map((e) =>
                    (0, Q.jsx)(
                      V.RadioItem,
                      {
                        value: e,
                        onSelect: () => l(e),
                        children: (0, Q.jsx)(v, {
                          id: `appgenAutomations.filterOption`,
                          defaultMessage: `{status, select, active {Active} paused {Paused} completed {Completed} other {All}}`,
                          description: `Status filter for scheduled tasks attached to a Site`,
                          values: { status: e },
                        }),
                      },
                      e,
                    ),
                  ),
                }),
              ],
            })
          : null),
      (t[36] = c),
      (t[37] = a),
      (t[38] = A),
      (t[39] = N))
    : (N = t[39]);
  let P;
  t[40] === M ? (P = t[41]) : ((P = () => M()), (t[40] = M), (t[41] = P));
  let F;
  t[42] !== O || t[43] !== N || t[44] !== P
    ? ((F = (0, Q.jsx)(Ie, { disabled: O, filter: N, onCreate: P })),
      (t[42] = O),
      (t[43] = N),
      (t[44] = P),
      (t[45] = F))
    : (F = t[45]);
  let I;
  t[46] !== o || t[47] !== n.id || t[48] !== n.title
    ? ((I = o
        ? (0, Q.jsx)(et, {
            presentation: `dialog`,
            proposal: {
              projectId: n.id,
              title: n.title,
              prompt: ``,
              closeOnSave: !0,
            },
            onClose: () => s(!1),
          })
        : null),
      (t[46] = o),
      (t[47] = n.id),
      (t[48] = n.title),
      (t[49] = I))
    : (I = t[49]);
  let L;
  return (
    t[50] !== D || t[51] !== F || t[52] !== I
      ? ((L = (0, Q.jsxs)(xe, { children: [F, D, I] })),
        (t[50] = D),
        (t[51] = F),
        (t[52] = I),
        (t[53] = L))
      : (L = t[53]),
    L
  );
}
function $e(e) {
  let t = (0, X.c)(14),
    { disabled: n, onCreate: r } = e,
    i = T(),
    a;
  t[0] === r ? (a = t[1]) : ((a = () => r()), (t[0] = r), (t[1] = a));
  let o;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, Q.jsx)(v, {
        id: `appgenAutomations.tryTask`,
        defaultMessage: `Try a scheduled task`,
        description: `Button to open a blank scheduled-task form on an empty Site Scheduled tab`,
      })),
      (t[2] = o))
    : (o = t[2]);
  let s;
  t[3] !== n || t[4] !== a
    ? ((s = (0, Q.jsx)(m, {
        className: `text-sm font-medium underline-offset-2 hover:underline focus-visible:underline disabled:hover:no-underline`,
        color: `ghostMuted`,
        size: `inline`,
        disabled: n,
        onClick: a,
        children: o,
      })),
      (t[3] = n),
      (t[4] = a),
      (t[5] = s))
    : (s = t[5]);
  let c;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = [
        { icon: N, name: $.eventsTitle, prompt: $.events },
        { icon: g, name: $.dashboardTitle, prompt: $.dashboard },
        { icon: pe, name: $.promotionTitle, prompt: $.promotion },
      ]),
      (t[6] = c))
    : (c = t[6]);
  let l;
  t[7] !== n || t[8] !== i || t[9] !== r
    ? ((l = (0, Q.jsx)(`ul`, {
        className: `flex flex-col items-center gap-4 text-sm text-secondary`,
        children: c.map((e) => {
          let { icon: t, name: a, prompt: o } = e;
          return (0, Q.jsx)(
            `li`,
            {
              children: (0, Q.jsx)(m, {
                className: `underline-offset-2 hover:underline focus-visible:underline disabled:hover:no-underline`,
                color: n ? `ghostSecondary` : `ghostMuted`,
                size: `inline`,
                disabled: n,
                onClick: () => r(i.formatMessage(a), i.formatMessage(o)),
                children: (0, Q.jsxs)(`span`, {
                  className: `flex items-center gap-2.5`,
                  children: [
                    (0, Q.jsx)(f, { asset: t }),
                    (0, Q.jsx)(v, { ...o }),
                  ],
                }),
              }),
            },
            o.id,
          );
        }),
      })),
      (t[7] = n),
      (t[8] = i),
      (t[9] = r),
      (t[10] = l))
    : (l = t[10]);
  let u;
  return (
    t[11] !== s || t[12] !== l
      ? ((u = (0, Q.jsxs)(`div`, {
          className: `flex flex-col items-center gap-4 px-4 py-12 select-none`,
          children: [s, l],
        })),
        (t[11] = s),
        (t[12] = l),
        (t[13] = u))
      : (u = t[13]),
    u
  );
}
var X, Z, Q, et, $;
function tt() {
  return (tt = e(() => {
    ((X = J()),
      _(),
      L(),
      A(),
      B(),
      ne(),
      (Z = te()),
      y(),
      P(),
      l(),
      I(),
      h(),
      H(),
      ee(),
      He(),
      Te(),
      x(),
      q(),
      w(),
      fe(),
      b(),
      Se(),
      o(),
      ze(),
      Ye(),
      Fe(),
      Re(),
      Me(),
      je(),
      (Q = U()),
      n(),
      (et = O(async () => {
        let [{ SiteAutomationCreatePanel: e }] = await Promise.all([
          C(
            () => import(`./site-automation-create-panel-4a6956f5526a.js`),
            __vite__mapDeps([
              0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
              19, 20, 21, 22, 23,
            ]),
            import.meta.url,
          ),
          C(
            () => import(`./site-automation-create-dialog-b2c07bfbd1dc.js`),
            __vite__mapDeps([
              24, 2, 1, 3, 25, 5, 6, 12, 13, 26, 11, 14, 15, 18, 19, 20, 21, 22,
              23, 27, 28,
            ]),
            import.meta.url,
          ),
        ]);
        return e;
      })),
      ($ = a({
        eventsTitle: {
          id: `appgenAutomations.example.eventsTitle`,
          defaultMessage: `Update events`,
          description: `Initial task name when choosing the suggestion to keep a Site's events current`,
        },
        events: {
          id: `appgenAutomations.example.events`,
          defaultMessage: `Keep events current`,
          description: `Example use of a Site scheduled task: keeping event information up to date`,
        },
        dashboardTitle: {
          id: `appgenAutomations.example.dashboardTitle`,
          defaultMessage: `Refresh dashboard`,
          description: `Initial task name when choosing the suggestion to refresh a Site's dashboard`,
        },
        dashboard: {
          id: `appgenAutomations.example.dashboard`,
          defaultMessage: `Refresh a dashboard`,
          description: `Example use of a Site scheduled task: refreshing a dashboard's data`,
        },
        promotionTitle: {
          id: `appgenAutomations.example.promotionTitle`,
          defaultMessage: `Run promotion`,
          description: `Initial task name when choosing the suggestion to run a promotion on a Site`,
        },
        promotion: {
          id: `appgenAutomations.example.promotion`,
          defaultMessage: `Run a promotion`,
          description: `Example use of a Site scheduled task: running a promotion on the Site`,
        },
      })));
  }))();
}
tt();
export { Xe as AppgenAutomationsPage };
//# sourceMappingURL=appgen-automations-page-7c3cb09af0a4.js.map
