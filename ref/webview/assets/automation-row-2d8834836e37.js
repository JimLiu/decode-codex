import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $C as t,
  Am as n,
  Din as r,
  Dqt as i,
  FE as a,
  GO as o,
  Hcn as s,
  IE as c,
  Im as l,
  KNt as u,
  Lm as d,
  ME as f,
  MO as p,
  Nin as m,
  Oin as h,
  PE as g,
  QC as _,
  QT as v,
  Rin as y,
  Rm as b,
  Rtn as x,
  Ucn as S,
  XT as C,
  ZO as w,
  _7t as T,
  _D as E,
  bO as D,
  c7 as O,
  cC as k,
  cD as A,
  cfn as j,
  eln as M,
  f7t as N,
  gD as P,
  jm as F,
  lS as ee,
  l_ as te,
  mg as ne,
  oC as re,
  pC as I,
  pg as L,
  sfn as R,
  uD as ie,
  uS as z,
  u_ as B,
  vtt as V,
  z7 as H,
  zm as U,
  ztn as ae,
} from "./app-shared-122c56612a72.js";
import {
  $d as W,
  BJ as G,
  OLt as K,
  Q7 as oe,
  QJ as q,
  ZJ as se,
  _U as ce,
  bC as le,
  cX as ue,
  dX as de,
  ef as fe,
  fX as pe,
  kLt as me,
  lX as he,
  oP as ge,
  sP as _e,
  t9 as ve,
  vU as ye,
  yC as be,
  zJ as xe,
} from "./app-initial-69cd8dbddec5.js";
import {
  $m as Se,
  Qm as Ce,
  Zm as we,
  eh as Te,
} from "./app-primary-1a9a7a89414a.js";
import { n as Ee, t as De } from "./user-formatted-text-419e2c3bae0c.js";
import { n as Oe, t as ke } from "./document-search-ab5b27c6e9ec.js";
function Ae(e) {
  let t = (0, je.c)(31),
    {
      action: n,
      description: r,
      hostId: i,
      icon: o,
      iconClassName: c,
      isAddDisabled: l,
      isCreating: u,
      isSelected: d,
      name: p,
      scheduleLabel: m,
      onSelect: h,
    } = e,
    g = y(),
    _;
  t[0] !== n || t[1] !== g || t[2] !== p
    ? ((_ =
        n === `add`
          ? g.formatMessage(
              {
                id: `inbox.automations.emptySuggestion.add`,
                defaultMessage: `Add {name} scheduled task`,
                description: `Accessible label for immediately adding a suggested scheduled task`,
              },
              { name: p },
            )
          : g.formatMessage(
              {
                id: `inbox.automations.pluginTemplate.setUp`,
                defaultMessage: `Set up {name} scheduled task`,
                description: `Accessible label for opening a plugin scheduled task template in the setup panel`,
              },
              { name: p },
            )),
      (t[0] = n),
      (t[1] = g),
      (t[2] = p),
      (t[3] = _))
    : (_ = t[3]);
  let v = _,
    b;
  t[4] === c
    ? (b = t[5])
    : ((b = s(`relative inline-flex`, c)), (t[4] = c), (t[5] = b));
  let x;
  t[6] !== o || t[7] !== u
    ? ((x = u
        ? (0, J.jsx)(a, { className: `icon-sm` })
        : (0, J.jsxs)(J.Fragment, {
            children: [
              (0, J.jsx)(`span`, {
                className: `icon-sm group-focus-within:opacity-0 group-focus-within/add:opacity-0 group-hover:opacity-0 group-hover/add:opacity-0 [&>svg]:size-full`,
                children: o,
              }),
              (0, J.jsx)(se, {
                className: `icon-sm absolute inset-0 text-codex-description opacity-0 group-focus-within:opacity-100 group-focus-within/add:opacity-100 group-hover:opacity-100 group-hover/add:opacity-100`,
              }),
            ],
          })),
      (t[6] = o),
      (t[7] = u),
      (t[8] = x))
    : (x = t[8]);
  let S;
  t[9] !== b || t[10] !== x
    ? ((S = (0, J.jsx)(`span`, { className: b, children: x })),
      (t[9] = b),
      (t[10] = x),
      (t[11] = S))
    : (S = t[11]);
  let w;
  t[12] !== v || t[13] !== l || t[14] !== h || t[15] !== S
    ? ((w = (0, J.jsx)(`span`, {
        className: `pointer-events-auto inline-flex`,
        children: (0, J.jsx)(f, {
          "aria-label": v,
          className: `group/add`,
          color: `ghostTertiary`,
          disabled: l,
          size: `iconMd`,
          uniform: !0,
          onClick: h,
          children: S,
        }),
      })),
      (t[12] = v),
      (t[13] = l),
      (t[14] = h),
      (t[15] = S),
      (t[16] = w))
    : (w = t[16]);
  let T;
  t[17] !== v || t[18] !== w
    ? ((T = (0, J.jsx)(C, { tooltipContent: v, children: w })),
      (t[17] = v),
      (t[18] = w),
      (t[19] = T))
    : (T = t[19]);
  let E;
  t[20] !== r || t[21] !== i
    ? ((E = (0, J.jsx)(De, {
        className: `line-clamp-1`,
        cwd: null,
        hostId: i,
        pluginMentionPresentation: `text`,
        text: r,
        variant: `compact`,
      })),
      (t[20] = r),
      (t[21] = i),
      (t[22] = E))
    : (E = t[22]);
  let D;
  return (
    t[23] !== l ||
    t[24] !== d ||
    t[25] !== p ||
    t[26] !== h ||
    t[27] !== m ||
    t[28] !== T ||
    t[29] !== E
      ? ((D = (0, J.jsx)(oe, {
          ariaLabel: p,
          className: `@container`,
          compactSecondLine: !0,
          hasInteractiveContent: !0,
          icon: T,
          isDisabled: l,
          isSelected: d,
          secondaryTitle: m,
          secondLine: E,
          title: p,
          onSelect: h,
        })),
        (t[23] = l),
        (t[24] = d),
        (t[25] = p),
        (t[26] = h),
        (t[27] = m),
        (t[28] = T),
        (t[29] = E),
        (t[30] = D))
      : (D = t[30]),
    D
  );
}
var je, J;
function Me() {
  return (Me = e(() => {
    ((je = R()), S(), h(), g(), ve(), c(), v(), Ee(), q(), (J = M()));
  }))();
}
function Ne() {
  let e = (0, Y.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, X.jsx)(W, {
          className: `min-h-56 text-tertiary`,
          children: (0, X.jsx)(m, {
            id: `inbox.automations.search.emptyTitle`,
            defaultMessage: `No scheduled tasks found`,
            description: `Empty state title when no scheduled tasks match a search`,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function Pe(e) {
  let t = (0, Y.c)(32),
    {
      automations: n,
      canAdd: r,
      creatingAutomationId: i,
      dividerVariant: a,
      emptyState: c,
      pluginIconsById: l,
      pluginTemplateGroups: u,
      searchQuery: d,
      selectedPluginTemplateId: f,
      showDivider: p,
      onAdd: h,
      onSelectPluginTemplate: g,
    } = e,
    _ = a === void 0 ? `line` : a,
    v = y(),
    b,
    x;
  if (t[0] !== n || t[1] !== v || t[2] !== l || t[3] !== u || t[4] !== d) {
    let e = d.trim().toLocaleLowerCase(),
      r;
    t[7] === n
      ? (r = t[8])
      : ((r = (e) =>
          !n.some(
            (t) =>
              t.kind === `cron` && t.name === e.name && t.prompt === e.prompt,
          )),
        (t[7] = n),
        (t[8] = r));
    let i;
    (t[9] === v
      ? (i = t[10])
      : ((i = (e) => {
          let t = o(e.scheduleConfig, v) ?? ``;
          return {
            suggestion: e,
            scheduleLabel: t,
            searchTerms: [e.name, e.description, e.prompt, t],
          };
        }),
        (t[9] = v),
        (t[10] = i)),
      (x = Le(v)
        .filter(r)
        .map(i)
        .filter((t) => Ie(t.searchTerms, e))));
    let a;
    (t[11] !== v || t[12] !== l
      ? ((a = (e) =>
          e.templates.map((t) => {
            let n = D({ pluginId: e.plugin.id, template: t }),
              r = o(n.scheduleConfig, v) ?? ``,
              i = l.get(e.plugin.id);
            return {
              suggestion: {
                ...n,
                id: n.pluginTemplateId,
                description: t.prompt,
                icon: (0, X.jsx)(K, {
                  alt: ``,
                  className: `icon-sm`,
                  fallback: (0, X.jsx)(ee, {
                    className: `icon-sm text-secondary`,
                  }),
                  knownAppId: e.plugin.name,
                  logoDarkUrl: i?.logoDarkUrl,
                  logoUrl: i?.logoUrl,
                }),
                iconClassName: ``,
              },
              scheduleLabel: r,
              searchTerms: [
                e.plugin.displayName,
                e.plugin.name,
                t.name,
                t.prompt,
                r,
              ],
            };
          })),
        (t[11] = v),
        (t[12] = l),
        (t[13] = a))
      : (a = t[13]),
      (b = (u ?? []).flatMap(a).filter((t) => Ie(t.searchTerms, e))),
      (t[0] = n),
      (t[1] = v),
      (t[2] = l),
      (t[3] = u),
      (t[4] = d),
      (t[5] = b),
      (t[6] = x));
  } else ((b = t[5]), (x = t[6]));
  let S = b;
  if (x.length === 0 && S.length === 0) {
    let e;
    return (
      t[14] === c
        ? (e = t[15])
        : ((e = c == null ? null : (0, X.jsx)(X.Fragment, { children: c })),
          (t[14] = c),
          (t[15] = e)),
      e
    );
  }
  let C = p && `mt-3 pt-3`,
    w = p && _ === `line` && `border-t border-default`,
    T;
  t[16] !== C || t[17] !== w
    ? ((T = s(C, w)), (t[16] = C), (t[17] = w), (t[18] = T))
    : (T = t[18]);
  let E;
  t[19] !== r || t[20] !== i || t[21] !== h || t[22] !== x
    ? ((E =
        x.length > 0
          ? (0, X.jsx)(Fe, {
              action: `add`,
              canAdd: r,
              creatingAutomationId: i,
              selectedSuggestionId: null,
              suggestions: x,
              title: (0, X.jsx)(m, {
                id: `inbox.automations.suggestions`,
                defaultMessage: `Suggestions`,
                description: `Heading above suggested scheduled task templates`,
              }),
              onSelect: h,
            })
          : null),
      (t[19] = r),
      (t[20] = i),
      (t[21] = h),
      (t[22] = x),
      (t[23] = E))
    : (E = t[23]);
  let O;
  t[24] !== g || t[25] !== f || t[26] !== S
    ? ((O =
        S.length > 0
          ? (0, X.jsx)(Fe, {
              action: `set-up`,
              canAdd: !0,
              creatingAutomationId: null,
              selectedSuggestionId: f,
              suggestions: S,
              title: (0, X.jsx)(m, {
                id: `inbox.automations.fromPlugins`,
                defaultMessage: `From Plugins`,
                description: `Heading above scheduled task templates provided by plugins`,
              }),
              onSelect: g,
            })
          : null),
      (t[24] = g),
      (t[25] = f),
      (t[26] = S),
      (t[27] = O))
    : (O = t[27]);
  let k;
  return (
    t[28] !== T || t[29] !== E || t[30] !== O
      ? ((k = (0, X.jsxs)(`div`, { className: T, children: [E, O] })),
        (t[28] = T),
        (t[29] = E),
        (t[30] = O),
        (t[31] = k))
      : (k = t[31]),
    k
  );
}
function Fe(e) {
  let t = (0, Y.c)(20),
    {
      action: n,
      canAdd: r,
      creatingAutomationId: a,
      selectedSuggestionId: o,
      suggestions: s,
      title: c,
      onSelect: l,
    } = e,
    u;
  t[0] === c
    ? (u = t[1])
    : ((u = (0, X.jsx)(`h2`, {
        className: `px-2 pb-2 text-lg leading-6 text-secondary`,
        children: c,
      })),
      (t[0] = c),
      (t[1] = u));
  let d;
  if (
    t[2] !== n ||
    t[3] !== r ||
    t[4] !== a ||
    t[5] !== l ||
    t[6] !== o ||
    t[7] !== s
  ) {
    let e;
    (t[9] !== n || t[10] !== r || t[11] !== a || t[12] !== l || t[13] !== o
      ? ((e = (e) => {
          let { suggestion: t, scheduleLabel: s } = e;
          return (0, X.jsx)(
            `div`,
            {
              role: `listitem`,
              children: (0, X.jsx)(Ae, {
                action: n,
                description: t.description,
                hostId: i,
                icon: t.icon,
                iconClassName: t.iconClassName,
                isAddDisabled: !r || a != null,
                isCreating: a === t.id,
                isSelected: o === t.id,
                name: t.name,
                scheduleLabel: s,
                onSelect: () => {
                  l(t);
                },
              }),
            },
            t.id,
          );
        }),
        (t[9] = n),
        (t[10] = r),
        (t[11] = a),
        (t[12] = l),
        (t[13] = o),
        (t[14] = e))
      : (e = t[14]),
      (d = s.map(e)),
      (t[2] = n),
      (t[3] = r),
      (t[4] = a),
      (t[5] = l),
      (t[6] = o),
      (t[7] = s),
      (t[8] = d));
  } else d = t[8];
  let f;
  t[15] === d
    ? (f = t[16])
    : ((f = (0, X.jsx)(`div`, {
        className: `flex flex-col gap-1`,
        role: `list`,
        children: d,
      })),
      (t[15] = d),
      (t[16] = f));
  let p;
  return (
    t[17] !== u || t[18] !== f
      ? ((p = (0, X.jsxs)(`section`, {
          className: `pt-3 first:pt-0`,
          children: [u, f],
        })),
        (t[17] = u),
        (t[18] = f),
        (t[19] = p))
      : (p = t[19]),
    p
  );
}
function Ie(e, t) {
  return e.some((e) => e.toLocaleLowerCase().includes(t));
}
function Le(e) {
  return [
    {
      id: `daily-brief`,
      icon: (0, X.jsx)(ce, {}),
      iconClassName: `text-chart-blue`,
      name: e.formatMessage({
        id: `inbox.automations.emptySuggestion.dailyBrief`,
        defaultMessage: `Daily brief`,
        description: `Suggested automation button label`,
      }),
      description: e.formatMessage({
        id: `inbox.automations.emptySuggestion.dailyBrief.description`,
        defaultMessage: `Start each weekday with a summary of your calendar, unread email, and priorities`,
        description: `Description of the daily brief automation example`,
      }),
      prompt: e.formatMessage({
        id: `inbox.automations.emptySuggestion.dailyBrief.taskPrompt`,
        defaultMessage: `Give me a morning brief with what's on my calendar, important unread emails, and anything that needs my attention today.`,
        description: `Task prompt for the daily brief automation example`,
      }),
      scheduleConfig: {
        mode: `weekdays`,
        intervalHours: 24,
        intervalMinutes: null,
        weekdays: [`MO`, `TU`, `WE`, `TH`, `FR`],
        time: `08:00`,
        customRrule: ``,
      },
    },
    {
      id: `weekly-review`,
      icon: (0, X.jsx)(_, {}),
      iconClassName: `text-chart-purple`,
      name: e.formatMessage({
        id: `inbox.automations.emptySuggestion.weeklyReview`,
        defaultMessage: `Weekly review`,
        description: `Suggested automation button label`,
      }),
      description: e.formatMessage({
        id: `inbox.automations.emptySuggestion.weeklyReview.description`,
        defaultMessage: `Turn your recent work into a concise status update every Friday`,
        description: `Description of the weekly review automation example`,
      }),
      prompt: e.formatMessage({
        id: `inbox.automations.emptySuggestion.weeklyReview.taskPrompt`,
        defaultMessage: `Review what I worked on this week and draft a short status update.`,
        description: `Task prompt for the weekly review automation example`,
      }),
      scheduleConfig: {
        mode: `weekly`,
        intervalHours: 24,
        intervalMinutes: null,
        weekdays: [`FR`],
        time: `16:00`,
        customRrule: ``,
      },
    },
    {
      id: `follow-up-monitor`,
      icon: (0, X.jsx)(ke, {}),
      iconClassName: `text-chart-green`,
      name: e.formatMessage({
        id: `inbox.automations.emptySuggestion.followUpMonitor`,
        defaultMessage: `Follow-up monitor`,
        description: `Suggested automation button label`,
      }),
      description: e.formatMessage({
        id: `inbox.automations.emptySuggestion.followUpMonitor.description`,
        defaultMessage: `Review recent email and calendar activity and flag anything that needs your attention`,
        description: `Description of the follow-up monitor automation example`,
      }),
      prompt: e.formatMessage({
        id: `inbox.automations.emptySuggestion.followUpMonitor.taskPrompt`,
        defaultMessage: `Review recent email and calendar activity, highlight meaningful changes, and flag anything that needs my attention.`,
        description: `Task prompt for the follow-up monitor automation example`,
      }),
      scheduleConfig: {
        mode: `weekdays`,
        intervalHours: 24,
        intervalMinutes: null,
        weekdays: [`MO`, `TU`, `WE`, `TH`, `FR`],
        time: `09:00`,
        customRrule: ``,
      },
    },
  ];
}
var Y, X;
function Re() {
  return (Re = e(() => {
    ((Y = R()),
      S(),
      h(),
      w(),
      p(),
      me(),
      fe(),
      z(),
      ye(),
      Oe(),
      t(),
      u(),
      Me(),
      (X = M()));
  }))();
}
function ze(e) {
  let t = (0, Ve.c)(39),
    n,
    r,
    i,
    a,
    o,
    c,
    l,
    u;
  t[0] === e
    ? ((n = t[1]),
      (r = t[2]),
      (i = t[3]),
      (a = t[4]),
      (o = t[5]),
      (c = t[6]),
      (l = t[7]),
      (u = t[8]))
    : (({
        className: n,
        icon: r,
        rightText: i,
        scheduleLabel: o,
        secondLine: c,
        title: l,
        titleAdornment: u,
        ...a
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = c),
      (t[7] = l),
      (t[8] = u));
  let d;
  t[9] === n
    ? (d = t[10])
    : ((d = s(`select-none`, n)), (t[9] = n), (t[10] = d));
  let f;
  t[11] === r
    ? (f = t[12])
    : ((f = (0, Z.jsx)(`span`, {
        className: `flex size-7 shrink-0 items-center justify-center`,
        children: r,
      })),
      (t[11] = r),
      (t[12] = f));
  let p;
  t[13] === l
    ? (p = t[14])
    : ((p = (0, Z.jsx)(`span`, {
        className: `truncate text-default`,
        children: l,
      })),
      (t[13] = l),
      (t[14] = p));
  let m;
  t[15] === u
    ? (m = t[16])
    : ((m =
        u == null
          ? null
          : (0, Z.jsx)(`span`, {
              className: `min-w-0 truncate text-sm text-codex-description`,
              children: u,
            })),
      (t[15] = u),
      (t[16] = m));
  let h;
  t[17] !== p || t[18] !== m
    ? ((h = (0, Z.jsxs)(`span`, {
        className: `flex min-w-0 flex-1 items-baseline gap-1.5`,
        children: [p, m],
      })),
      (t[17] = p),
      (t[18] = m),
      (t[19] = h))
    : (h = t[19]);
  let g;
  t[20] === o
    ? (g = t[21])
    : ((g = (0, Z.jsx)(`span`, {
        className: `truncate text-sm text-codex-description @sm:max-w-1/2 @sm:shrink-0 @sm:text-end`,
        children: o,
      })),
      (t[20] = o),
      (t[21] = g));
  let _;
  t[22] !== h || t[23] !== g
    ? ((_ = (0, Z.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 flex-col gap-x-4 @sm:flex-row @sm:items-center`,
        children: [h, g],
      })),
      (t[22] = h),
      (t[23] = g),
      (t[24] = _))
    : (_ = t[24]);
  let v;
  t[25] === i
    ? (v = t[26])
    : ((v =
        i == null
          ? null
          : (0, Z.jsx)(`span`, {
              className: `flex min-h-7 shrink-0 items-center`,
              children: i,
            })),
      (t[25] = i),
      (t[26] = v));
  let y;
  t[27] !== f || t[28] !== _ || t[29] !== v
    ? ((y = (0, Z.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-3 leading-6`,
        children: [f, _, v],
      })),
      (t[27] = f),
      (t[28] = _),
      (t[29] = v),
      (t[30] = y))
    : (y = t[30]);
  let b;
  t[31] === c
    ? (b = t[32])
    : ((b = (0, Z.jsx)(`span`, { className: `sr-only`, children: c })),
      (t[31] = c),
      (t[32] = b));
  let x;
  return (
    t[33] !== a || t[34] !== d || t[35] !== b || t[36] !== y || t[37] !== l
      ? ((x = (0, Z.jsxs)(oe, {
          className: d,
          ...a,
          title: l,
          children: [y, b],
        })),
        (t[33] = a),
        (t[34] = d),
        (t[35] = b),
        (t[36] = y),
        (t[37] = l),
        (t[38] = x))
      : (x = t[38]),
    x
  );
}
function Be(e) {
  let t = (0, Ve.c)(17),
    { disabled: n, isPaused: r, loading: i, onToggle: a } = e,
    o = y(),
    s;
  t[0] === r
    ? (s = t[1])
    : ((s = r ? (0, Z.jsx)(O, {}) : (0, Z.jsx)(H, {})), (t[0] = r), (t[1] = s));
  let c = s;
  if (a == null) return c;
  let l;
  t[2] !== o || t[3] !== r
    ? ((l = r
        ? o.formatMessage({
            id: `inbox.automations.resumeTooltip`,
            defaultMessage: `Resume`,
            description: `Tooltip label for resuming an automation`,
          })
        : o.formatMessage({
            id: `inbox.automations.pauseTooltip`,
            defaultMessage: `Pause`,
            description: `Tooltip label for pausing an automation`,
          })),
      (t[2] = o),
      (t[3] = r),
      (t[4] = l))
    : (l = t[4]);
  let u = l,
    d = r ? P.paused : P.active,
    p;
  t[5] === d
    ? (p = t[6])
    : ((p = (0, Z.jsx)(m, { ...d })), (t[5] = d), (t[6] = p));
  let h = i || void 0,
    g = i ? null : c,
    _;
  t[7] !== n ||
  t[8] !== u ||
  t[9] !== i ||
  t[10] !== a ||
  t[11] !== h ||
  t[12] !== g
    ? ((_ = (0, Z.jsx)(f, {
        className: `pointer-events-auto`,
        "aria-busy": h,
        "aria-label": u,
        color: `ghostActive`,
        disabled: n,
        loading: i,
        size: `composer`,
        uniform: !0,
        onClick: a,
        children: g,
      })),
      (t[7] = n),
      (t[8] = u),
      (t[9] = i),
      (t[10] = a),
      (t[11] = h),
      (t[12] = g),
      (t[13] = _))
    : (_ = t[13]);
  let v;
  return (
    t[14] !== p || t[15] !== _
      ? ((v = (0, Z.jsx)(C, { tooltipContent: p, children: _ })),
        (t[14] = p),
        (t[15] = _),
        (t[16] = v))
      : (v = t[16]),
    v
  );
}
var Ve, Z;
function He() {
  return (He = e(() => {
    ((Ve = R()), S(), h(), E(), g(), V(), ve(), v(), (Z = M()));
  }))();
}
function Ue(e) {
  let t = (0, Ge.c)(82),
    {
      cloudAutomationId: r,
      displayName: i,
      managementActions: o,
      nextRunAt: c,
      scheduleLabel: u,
      secondLineAdornment: d,
      titleAdornment: f,
      hasUnreadRuns: p,
      inline: h,
      isCompleted: g,
      isInProgress: _,
      isPaused: v,
      isSelected: x,
      onSelect: S,
    } = e,
    C = h !== void 0 && h,
    w = g !== void 0 && g,
    E = y(),
    D = T(ie, r),
    O = (0, Ke.useId)(),
    A = C ? ze : oe,
    j = !w && !!u,
    M = w || _ || (v && o == null) || (!v && c != null),
    N;
  if (_) {
    let e;
    (t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(a, {
          className: `icon-sm shrink-0 text-codex-description`,
        })),
        (t[0] = e))
      : (e = t[0]),
      (N = e));
  } else if (w) {
    let e;
    (t[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(te, {
          "aria-hidden": !0,
          className: `icon-sm shrink-0 text-codex-description`,
        })),
        (t[1] = e))
      : (e = t[1]),
      (N = e));
  } else if (C) {
    let e = o?.isActionPending,
      n = v ? o?.onResume : o?.onPause,
      r;
    (t[2] !== v || t[3] !== D || t[4] !== e || t[5] !== n
      ? ((r = (0, Q.jsx)(Be, {
          disabled: e,
          isPaused: v,
          loading: D,
          onToggle: n,
        })),
        (t[2] = v),
        (t[3] = D),
        (t[4] = e),
        (t[5] = n),
        (t[6] = r))
      : (r = t[6]),
      (N = r));
  } else if (v && o != null) {
    let e;
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(we, { className: `icon-sm` })), (t[7] = e))
      : (e = t[7]);
    let n;
    (t[8] !== D || t[9] !== o.isActionPending || t[10] !== o.onResume
      ? ((n = (0, Q.jsx)(`span`, {
          className: `pointer-events-auto inline-flex`,
          children: (0, Q.jsx)(We, {
            disabled: o.isActionPending,
            label: $.resume,
            loading: D,
            onClick: o.onResume,
            tooltipLabel: P.paused,
            children: e,
          }),
        })),
        (t[8] = D),
        (t[9] = o.isActionPending),
        (t[10] = o.onResume),
        (t[11] = n))
      : (n = t[11]),
      (N = n));
  } else if (v) {
    let e;
    (t[12] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(Se, {
          className: `icon-sm shrink-0 text-codex-description`,
        })),
        (t[12] = e))
      : (e = t[12]),
      (N = e));
  } else if (o != null) {
    let e;
    t[13] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsxs)(`span`, {
          className: `relative inline-flex`,
          children: [
            (0, Q.jsx)(ge, {
              className: `icon-sm group-focus-within/status-toggle:opacity-0 group-hover/status-toggle:opacity-0`,
            }),
            (0, Q.jsx)(Se, {
              className: `icon-sm absolute inset-0 opacity-0 group-focus-within/status-toggle:opacity-100 group-hover/status-toggle:opacity-100`,
            }),
          ],
        })),
        (t[13] = e))
      : (e = t[13]);
    let n;
    (t[14] !== D || t[15] !== o.isActionPending || t[16] !== o.onPause
      ? ((n = (0, Q.jsx)(`span`, {
          className: `group/status-toggle pointer-events-auto inline-flex`,
          children: (0, Q.jsx)(We, {
            disabled: o.isActionPending,
            label: $.pause,
            loading: D,
            onClick: o.onPause,
            tooltipLabel: P.active,
            children: e,
          }),
        })),
        (t[14] = D),
        (t[15] = o.isActionPending),
        (t[16] = o.onPause),
        (t[17] = n))
      : (n = t[17]),
      (N = n));
  } else {
    let e;
    (t[18] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(ge, {
          className: `icon-sm shrink-0 text-codex-description`,
        })),
        (t[18] = e))
      : (e = t[18]),
      (N = e));
  }
  let F = u;
  if (w) {
    let e;
    (t[19] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(m, { ...P.completed })), (t[19] = e))
      : (e = t[19]),
      (F = e));
  } else if (C && v) {
    let e;
    t[20] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(m, { ...P.paused })), (t[20] = e))
      : (e = t[20]);
    let n;
    t[21] !== j || t[22] !== u
      ? ((n = j
          ? (0, Q.jsxs)(Q.Fragment, {
              children: [
                (0, Q.jsx)(ue, { className: `mx-1` }),
                (0, Q.jsx)(`span`, { children: u }),
              ],
            })
          : null),
        (t[21] = j),
        (t[22] = u),
        (t[23] = n))
      : (n = t[23]);
    let r;
    (t[24] === n
      ? (r = t[25])
      : ((r = (0, Q.jsxs)(Q.Fragment, { children: [e, n] })),
        (t[24] = n),
        (t[25] = r)),
      (F = r));
  }
  let ee =
      (v || w) &&
      !x &&
      (C
        ? `text-tertiary`
        : `opacity-60 hover:opacity-100 focus-within:opacity-100`),
    I;
  t[26] === ee
    ? (I = t[27])
    : ((I = s(`@container`, ee)), (t[26] = ee), (t[27] = I));
  let L;
  t[28] !== p ||
  t[29] !== C ||
  t[30] !== E ||
  t[31] !== w ||
  t[32] !== v ||
  t[33] !== o
    ? ((L =
        p || o != null
          ? (0, Q.jsxs)(`span`, {
              className: s(
                `relative inline-flex items-center justify-end`,
                C ? `w-7` : `min-w-16`,
              ),
              children: [
                p
                  ? (0, Q.jsx)(`span`, {
                      className: `flex group-focus-within:opacity-0 group-hover:opacity-0 group-has-[[data-state=open]]:opacity-0`,
                      children: (0, Q.jsx)(xe, {
                        statusState: { type: `idle`, unread: !0 },
                      }),
                    })
                  : null,
                o == null
                  ? null
                  : (0, Q.jsx)(`span`, {
                      className: `pointer-events-none absolute right-0 inline-flex items-center justify-end opacity-0 group-focus-within:pointer-events-auto group-focus-within:opacity-100 group-hover:pointer-events-auto group-hover:opacity-100 has-[[data-state=open]]:pointer-events-auto has-[[data-state=open]]:opacity-100`,
                      children: (0, Q.jsxs)(re, {
                        align: `end`,
                        contentWidth: `xs`,
                        triggerButton: (0, Q.jsx)(n, {
                          label: E.formatMessage($.moreActions),
                        }),
                        children: [
                          o.onRun == null
                            ? null
                            : (0, Q.jsx)(k.Item, {
                                disabled:
                                  o.isActionPending || o.isRunNowPending,
                                leftIconAsset: ne,
                                onSelect: o.onRun,
                                children: (0, Q.jsx)(m, { ...$.runNow }),
                              }),
                          w
                            ? null
                            : (0, Q.jsx)(k.Item, {
                                disabled: o.isActionPending,
                                leftIconAsset: v ? l : b,
                                onSelect: () => {
                                  v ? o.onResume() : o.onPause();
                                },
                                children: (0, Q.jsx)(m, {
                                  ...(v ? $.resume : $.pause),
                                }),
                              }),
                          o.onDelete == null
                            ? null
                            : (0, Q.jsx)(k.Item, {
                                className: `!text-danger`,
                                disabled: o.isActionPending,
                                leftIconAsset: ae,
                                onSelect: o.onDelete,
                                children: (0, Q.jsx)(m, { ...$.delete }),
                              }),
                        ],
                      }),
                    }),
              ],
            })
          : void 0),
      (t[28] = p),
      (t[29] = C),
      (t[30] = E),
      (t[31] = w),
      (t[32] = v),
      (t[33] = o),
      (t[34] = L))
    : (L = t[34]);
  let R;
  t[35] !== j || t[36] !== u
    ? ((R = j
        ? (0, Q.jsx)(`span`, { className: `min-w-0 truncate`, children: u })
        : null),
      (t[35] = j),
      (t[36] = u),
      (t[37] = R))
    : (R = t[37]);
  let z;
  t[38] !== j || t[39] !== M
    ? ((z = M && j ? (0, Q.jsx)(ue, {}) : null),
      (t[38] = j),
      (t[39] = M),
      (t[40] = z))
    : (z = t[40]);
  let B;
  t[41] === w
    ? (B = t[42])
    : ((B = w ? (0, Q.jsx)(m, { ...P.completed }) : null),
      (t[41] = w),
      (t[42] = B));
  let V;
  t[43] === _
    ? (V = t[44])
    : ((V = _
        ? (0, Q.jsx)(be, {
            className: `text-codex-description`,
            message: (0, Q.jsx)(m, {
              id: `inbox.automations.inProgress`,
              defaultMessage: `In progress`,
              description: `Label for an automation that is currently running`,
            }),
          })
        : null),
      (t[43] = _),
      (t[44] = V));
  let H;
  t[45] !== _ || t[46] !== v || t[47] !== c
    ? ((H =
        !_ && !v && c != null
          ? (0, Q.jsxs)(`span`, {
              className: `inline-flex shrink-0 gap-1`,
              children: [
                (0, Q.jsx)(m, {
                  id: `inbox.automations.nextRunRelative`,
                  defaultMessage: `Next run`,
                  description: `Label before the relative time until the next scheduled task run`,
                }),
                (0, Q.jsx)(`span`, {
                  className: `sr-only`,
                  children: (0, Q.jsx)(m, {
                    id: `inbox.automations.nextRunRelativeSeparator`,
                    defaultMessage: `, `,
                    description: `Accessible separator before a scheduled task's relative next run time`,
                  }),
                }),
                (0, Q.jsx)(de, { dateString: new Date(c).toISOString() }),
              ],
            })
          : null),
      (t[45] = _),
      (t[46] = v),
      (t[47] = c),
      (t[48] = H))
    : (H = t[48]);
  let U;
  t[49] !== v || t[50] !== o
    ? ((U =
        v && o == null
          ? (0, Q.jsx)(m, {
              id: `inbox.automations.pausedRowStatus`,
              defaultMessage: `Paused`,
              description: `Visible status for a paused scheduled task in a navigation-only row`,
            })
          : null),
      (t[49] = v),
      (t[50] = o),
      (t[51] = U))
    : (U = t[51]);
  let W;
  t[52] !== v || t[53] !== o
    ? ((W =
        v && o != null
          ? (0, Q.jsx)(`span`, {
              className: `sr-only`,
              children: (0, Q.jsx)(m, {
                id: `inbox.automations.pausedRowDescription`,
                defaultMessage: `, Paused`,
                description: `Accessible status appended to a paused scheduled task's schedule`,
              }),
            })
          : null),
      (t[52] = v),
      (t[53] = o),
      (t[54] = W))
    : (W = t[54]);
  let G;
  t[55] !== j || t[56] !== M || t[57] !== d
    ? ((G = d != null && (j || M) ? (0, Q.jsx)(ue, {}) : null),
      (t[55] = j),
      (t[56] = M),
      (t[57] = d),
      (t[58] = G))
    : (G = t[58]);
  let K;
  t[59] !== d ||
  t[60] !== O ||
  t[61] !== H ||
  t[62] !== U ||
  t[63] !== W ||
  t[64] !== G ||
  t[65] !== R ||
  t[66] !== z ||
  t[67] !== B ||
  t[68] !== V
    ? ((K = (0, Q.jsxs)(`span`, {
        id: O,
        className: `inline-flex max-w-full items-center gap-1.5 overflow-hidden whitespace-nowrap`,
        children: [R, z, B, V, H, U, W, G, d],
      })),
      (t[59] = d),
      (t[60] = O),
      (t[61] = H),
      (t[62] = U),
      (t[63] = W),
      (t[64] = G),
      (t[65] = R),
      (t[66] = z),
      (t[67] = B),
      (t[68] = V),
      (t[69] = K))
    : (K = t[69]);
  let q;
  return (
    t[70] !== A ||
    t[71] !== i ||
    t[72] !== F ||
    t[73] !== x ||
    t[74] !== N ||
    t[75] !== S ||
    t[76] !== O ||
    t[77] !== K ||
    t[78] !== I ||
    t[79] !== L ||
    t[80] !== f
      ? ((q = (0, Q.jsx)(A, {
          ariaDescribedBy: O,
          ariaLabel: i,
          className: I,
          compactSecondLine: !0,
          hasInteractiveContent: !0,
          icon: N,
          isSelected: x,
          onSelect: S,
          rightText: L,
          rightTextPosition: `center`,
          scheduleLabel: F,
          secondLine: K,
          title: i,
          titleAdornment: f,
        })),
        (t[70] = A),
        (t[71] = i),
        (t[72] = F),
        (t[73] = x),
        (t[74] = N),
        (t[75] = S),
        (t[76] = O),
        (t[77] = K),
        (t[78] = I),
        (t[79] = L),
        (t[80] = f),
        (t[81] = q))
      : (q = t[81]),
    q
  );
}
function We(e) {
  let t = (0, Ge.c)(18),
    {
      children: n,
      disabled: r,
      label: i,
      loading: a,
      onClick: o,
      tooltipLabel: s,
    } = e,
    c = y(),
    l;
  t[0] === s
    ? (l = t[1])
    : ((l = (0, Q.jsx)(m, { ...s })), (t[0] = s), (t[1] = l));
  let u = a || void 0,
    d;
  t[2] !== c || t[3] !== i
    ? ((d = c.formatMessage(i)), (t[2] = c), (t[3] = i), (t[4] = d))
    : (d = t[4]);
  let p;
  t[5] !== n || t[6] !== a
    ? ((p = a
        ? null
        : (0, Q.jsx)(`span`, { className: `inline-flex`, children: n })),
      (t[5] = n),
      (t[6] = a),
      (t[7] = p))
    : (p = t[7]);
  let h;
  t[8] !== r ||
  t[9] !== a ||
  t[10] !== o ||
  t[11] !== u ||
  t[12] !== d ||
  t[13] !== p
    ? ((h = (0, Q.jsx)(f, {
        "aria-busy": u,
        "aria-label": d,
        className: `text-codex-description hover:text-default`,
        color: `ghostTertiary`,
        disabled: r,
        loading: a,
        size: `iconMd`,
        uniform: !0,
        onClick: o,
        children: p,
      })),
      (t[8] = r),
      (t[9] = a),
      (t[10] = o),
      (t[11] = u),
      (t[12] = d),
      (t[13] = p),
      (t[14] = h))
    : (h = t[14]);
  let g;
  return (
    t[15] !== l || t[16] !== h
      ? ((g = (0, Q.jsx)(C, { tooltipContent: l, children: h })),
        (t[15] = l),
        (t[16] = h),
        (t[17] = g))
      : (g = t[17]),
    g
  );
}
var Ge, Ke, Q, $;
function qe() {
  return (qe = e(() => {
    ((Ge = R()),
      U(),
      d(),
      L(),
      x(),
      S(),
      N(),
      (Ke = j()),
      h(),
      he(),
      g(),
      I(),
      pe(),
      F(),
      ve(),
      c(),
      v(),
      B(),
      Te(),
      Ce(),
      _e(),
      le(),
      G(),
      He(),
      E(),
      A(),
      (Q = M()),
      ($ = r({
        runNow: {
          id: `settings.automations.runNow`,
          defaultMessage: `Run now`,
          description: `Button label for running an automation immediately`,
        },
        pause: {
          id: `inbox.automations.pauseTooltip`,
          defaultMessage: `Pause`,
          description: `Tooltip label for pausing an automation`,
        },
        resume: {
          id: `inbox.automations.resumeTooltip`,
          defaultMessage: `Resume`,
          description: `Tooltip label for resuming an automation`,
        },
        delete: {
          id: `inbox.automations.deleteTooltip`,
          defaultMessage: `Delete`,
          description: `Tooltip label for deleting an automation`,
        },
        moreActions: {
          id: `inbox.automations.moreActions`,
          defaultMessage: `Scheduled task actions`,
          description: `Accessible label for a scheduled task's actions menu`,
        },
      })));
  }))();
}
export { Re as a, Pe as i, qe as n, Ne as r, Ue as t };
//# sourceMappingURL=automation-row-2d8834836e37.js.map
