import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as n,
  Bvt as r,
  D7t as i,
  Din as a,
  Dqt as o,
  ED as s,
  Ejt as c,
  GJt as l,
  Gjt as u,
  Gvt as d,
  Hcn as f,
  I1t as p,
  J7 as m,
  KF as h,
  KJt as g,
  KNt as _,
  KO as v,
  ME as y,
  MNt as b,
  NNt as x,
  Nin as S,
  Oin as C,
  PD as w,
  PE as T,
  Q4 as E,
  QMt as D,
  R7t as O,
  Rin as ee,
  UJt as k,
  Ucn as A,
  W1t as j,
  WF as M,
  WJt as N,
  Wjt as P,
  Y5t as F,
  ZO as I,
  _7t as L,
  aB as R,
  cC as z,
  cD as B,
  cfn as V,
  dYt as H,
  eD as U,
  eln as W,
  f7t as G,
  h8 as te,
  i7t as ne,
  ikt as K,
  kAt as q,
  kjt as J,
  m7t as Y,
  m8 as re,
  mkt as X,
  oB as ie,
  oC as ae,
  pC as oe,
  q7 as se,
  sfn as ce,
  uYt as le,
  vD as ue,
  vtt as de,
  y7t as fe,
  yD as pe,
} from "./app-shared-122c56612a72.js";
import {
  BJ as me,
  CJ as he,
  E3 as ge,
  G2t as _e,
  H9 as ve,
  Ju as ye,
  T3 as be,
  U9 as xe,
  X7 as Se,
  Z7 as Ce,
  a2t as we,
  a9 as Te,
  bK as Ee,
  bX as De,
  cX as Oe,
  lX as ke,
  n8 as Ae,
  o2t as je,
  q2t as Me,
  qu as Ne,
  r8 as Pe,
  s9 as Fe,
  wJ as Ie,
  xK as Le,
  yX as Re,
  zJ as ze,
} from "./app-initial-69cd8dbddec5.js";
import { n as Be, t as Ve } from "./page-header-button-8eeebfda4589.js";
import { n as He } from "./automation-search-aa8a2f802e9c.js";
import { c as Ue, t as We } from "./list-state-329f6a18c9be.js";
var Ge;
function Ke() {
  return (Ke = e(() => {
    (G(),
      X(),
      Pe(),
      ve(),
      d(),
      g(),
      u(),
      (Ge = i(l, (e, { get: t }) => {
        let n = t(K);
        return {
          enabled: n != null && t(xe) && t(Ae).isCapable,
          initialPageParam: null,
          queryKey: [`cloud-automations`, `table`, n, e],
          queryFn: ({ pageParam: t, signal: n }) =>
            r.safePost(`/automations/query`, {
              requestBody: { ...e, cursor: t },
              signal: n,
              expectedErrorStatuses: [400, 403, 404, 409, 422, 503],
            }),
          getNextPageParam: (e) => e.cursor ?? void 0,
          refetchOnMount: !0,
          retry: !1,
          staleTime: P.ONE_MINUTE,
        };
      })));
  }))();
}
var qe;
function Je() {
  return (Je = e(() => {
    (G(),
      g(),
      D(),
      (qe = O(l, ({ get: e }) => e(n, `2220834113`) || e(n, `834565546`))));
  }))();
}
function Ye(e) {
  let t = (0, Qe.c)(5),
    { query: n, onChangeQuery: r } = e;
  if (fe(Ue) !== !0) return null;
  let i, a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, $e.jsx)(S, {
        id: `automations.scheduled.table.ownerFilter`,
        defaultMessage: `Owner`,
        description: `Opens the Scheduled task owner filter, which allows selecting Personal, Teams, or both`,
      })),
      (a = [`personal`, `team`]),
      (t[0] = i),
      (t[1] = a))
    : ((i = t[0]), (a = t[1]));
  let o;
  return (
    t[2] !== r || t[3] !== n
      ? ((o = (0, $e.jsx)(z.FlyoutSubmenuItem, {
          contentWidth: `menu`,
          label: i,
          children: a.map((e) =>
            (0, $e.jsx)(
              z.CheckboxItem,
              {
                checked: n.scope === `all` || n.scope === e,
                disabled: n.scope === e,
                onCheckedChange: (t) => {
                  let i = e === `personal` ? `team` : `personal`;
                  r({ ...n, scope: t ? `all` : i });
                },
                children: (0, $e.jsx)(S, {
                  id: `automations.scheduled.table.ownerOption`,
                  defaultMessage: `{owner, select, personal {Personal} other {Teams}}`,
                  description: `Owner filter choices: Personal includes the user's tasks; Teams includes tasks shared with their accessible Teams. At least one remains selected`,
                  values: { owner: e },
                }),
              },
              e,
            ),
          ),
        })),
        (t[2] = r),
        (t[3] = n),
        (t[4] = o))
      : (o = t[4]),
    o
  );
}
function Xe(e) {
  let t = (0, Qe.c)(11),
    { query: n, onChangeQuery: r } = e,
    i = ee();
  if (fe(Ue) !== !0) return null;
  let a;
  t[0] === i
    ? (a = t[1])
    : ((a = i.formatMessage({
        id: `automations.scheduled.table.scopeLabel`,
        defaultMessage: `Task ownership`,
        description: `Switches between all, personal, and Team scheduled tasks`,
      })),
      (t[0] = i),
      (t[1] = a));
  let o = n.scope ?? `all`,
    s;
  t[2] !== r || t[3] !== n
    ? ((s = (e) => r({ ...n, scope: e })), (t[2] = r), (t[3] = n), (t[4] = s))
    : (s = t[4]);
  let c;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = [`all`, `personal`, `team`]), (t[5] = c))
    : (c = t[5]);
  let l;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = c.map(Ze)), (t[6] = l))
    : (l = t[6]);
  let u;
  return (
    t[7] !== a || t[8] !== o || t[9] !== s
      ? ((u = (0, $e.jsx)(Ne, {
          ariaLabel: a,
          size: `toolbar`,
          selectedId: o,
          onSelect: s,
          options: l,
        })),
        (t[7] = a),
        (t[8] = o),
        (t[9] = s),
        (t[10] = u))
      : (u = t[10]),
    u
  );
}
function Ze(e) {
  return {
    id: e,
    label: (0, $e.jsx)(S, {
      id: `automations.scheduled.table.scopeOption`,
      defaultMessage: `{scope, select, all {All} personal {Personal} other {Team}}`,
      description: `Scheduled page tabs for all tasks, the user's tasks, or tasks shared with Teams`,
      values: { scope: e },
    }),
  };
}
var Qe, $e;
function et() {
  return (et = e(() => {
    ((Qe = ce()), G(), C(), oe(), ye(), We(), ($e = W()));
  }))();
}
var tt;
function nt() {
  return (nt = e(() => {
    (C(),
      (tt = a({
        owner: {
          id: `automations.scheduled.table.owner`,
          defaultMessage: `Owner`,
          description: `Column heading for the canonical owner of a Scheduled task`,
        },
        tooBroad: {
          id: `automations.scheduled.table.tooBroad`,
          defaultMessage: `Too many tasks to load. Try Personal; a specific status may also help there.`,
          description: `Scheduled query exceeded its discovery budget. Personal avoids Team discovery, and a status may reduce Personal discovery. Narrower search is not guaranteed to help`,
        },
      })));
  }))();
}
function rt(e) {
  let t = (0, it.c)(20),
    { automationId: n, name: r } = e,
    i = Y(l),
    a = ee(),
    s = ne(),
    c = fe(U),
    { data: u } = L(pe, c),
    d;
  t[0] !== c || t[1] !== n || t[2] !== u
    ? ((d =
        u?.accountId === c
          ? u.items.find((e) => e.automation.id === n)?.teamId
          : void 0),
      (t[0] = c),
      (t[1] = n),
      (t[2] = u),
      (t[3] = d))
    : (d = t[3]);
  let f = d;
  if (f == null) {
    let e;
    return (
      t[4] === r
        ? (e = t[5])
        : ((e = (0, at.jsx)(`span`, { className: `truncate`, children: r })),
          (t[4] = r),
          (t[5] = e)),
      e
    );
  }
  let p;
  t[6] !== a || t[7] !== r
    ? ((p = a.formatMessage(
        {
          id: `automations.scheduled.table.openNamedTeamSettings`,
          defaultMessage: `Open {teamName} Team settings`,
          description: `Accessible label for opening the named Team's settings from a scheduled task owner`,
        },
        { teamName: r },
      )),
      (t[6] = a),
      (t[7] = r),
      (t[8] = p))
    : (p = t[8]);
  let m;
  t[9] !== s || t[10] !== i || t[11] !== f
    ? ((m = () => {
        (ge(i, o), s(`/settings/teams/${encodeURIComponent(f)}`));
      }),
      (t[9] = s),
      (t[10] = i),
      (t[11] = f),
      (t[12] = m))
    : (m = t[12]);
  let h;
  t[13] === r
    ? (h = t[14])
    : ((h = (0, at.jsx)(`span`, { className: `truncate`, children: r })),
      (t[13] = r),
      (t[14] = h));
  let g;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, at.jsx)(E, {
        className: `group-hover:opacity-100 group-focus-visible:opacity-100 @2xl:opacity-0`,
      })),
      (t[15] = g))
    : (g = t[15]);
  let _;
  return (
    t[16] !== p || t[17] !== m || t[18] !== h
      ? ((_ = (0, at.jsxs)(y, {
          className: `group relative`,
          color: `ghostMuted`,
          size: `inline`,
          allowShrink: !0,
          "aria-label": p,
          onClick: m,
          children: [h, g],
        })),
        (t[16] = p),
        (t[17] = m),
        (t[18] = h),
        (t[19] = _))
      : (_ = t[19]),
    _
  );
}
var it, at;
function ot() {
  return (ot = e(() => {
    ((it = ce()),
      G(),
      C(),
      F(),
      B(),
      T(),
      de(),
      g(),
      be(),
      _(),
      ue(),
      (at = W()));
  }))();
}
function st(e) {
  let t = (0, lt.c)(15),
    { automationIds: i } = e,
    a = Y(l),
    o = fe(K),
    s = L(n, `1153277950`),
    c = L(w, o),
    { status: u } = L(b, p),
    d;
  t[0] === i ? (d = t[1]) : ((d = i.slice(0, 10)), (t[0] = i), (t[1] = d));
  let f = d,
    m = f.length > 0 && c && u === `ready`,
    h;
  t[2] !== o || t[3] !== s || t[4] !== f
    ? ((h = [`team-latest-run-history-prefetch`, o, f, s]),
      (t[2] = o),
      (t[3] = s),
      (t[4] = f),
      (t[5] = h))
    : (h = t[5]);
  let g;
  t[6] !== o || t[7] !== s || t[8] !== f || t[9] !== a
    ? ((g = async (e) => {
        let { signal: t } = e;
        return (
          await ie(
            f,
            async (e) => {
              if ((await ct(t), t.throwIfAborted(), a.get(K) !== o)) return;
              let n = await r.safeGet(
                `/automation/{automation_id}/runs/latest`,
                {
                  parameters: { path: { automation_id: e } },
                  signal: t,
                  expectedErrorStatuses: [403, 404, 503],
                },
              );
              t.throwIfAborted();
              let i = n.last_run?.chat_ref ?? n.latest_update?.run?.chat_ref;
              i?.type === `codex` &&
                (await ct(t),
                t.throwIfAborted(),
                a.get(K) === o &&
                  (await k(a, p).prefetchSharedThreadTurns(i.id, s)));
            },
            { concurrency: 2, signal: t, stopOnError: !1 },
          ),
          !0
        );
      }),
      (t[6] = o),
      (t[7] = s),
      (t[8] = f),
      (t[9] = a),
      (t[10] = g))
    : (g = t[10]);
  let _;
  return (
    t[11] !== m || t[12] !== h || t[13] !== g
      ? ((_ = {
          enabled: m,
          queryKey: h,
          queryFn: g,
          retry: !1,
          staleTime: P.ONE_MINUTE,
        }),
        (t[11] = m),
        (t[12] = h),
        (t[13] = g),
        (t[14] = _))
      : (_ = t[14]),
    H(_, a.queryClient),
    null
  );
}
function ct(e) {
  return (
    e.throwIfAborted(),
    new Promise((t, n) => {
      let r = () => {
          (window.cancelIdleCallback(i),
            n(new DOMException(`Aborted`, `AbortError`)));
        },
        i = window.requestIdleCallback(() => {
          (e.removeEventListener(`abort`, r), t());
        });
      e.addEventListener(`abort`, r, { once: !0 });
    })
  );
}
var lt;
function ut() {
  return (ut = e(() => {
    ((lt = ce()), le(), G(), R(), j(), N(), x(), X(), d(), g(), D(), s(), u());
  }))();
}
function dt(e) {
  let t = (0, ft.c)(36),
    {
      query: n,
      teamsEnabled: r,
      ownerFilter: i,
      onChangeQuery: a,
      triggerButton: o,
      align: s,
    } = e,
    c = s === void 0 ? `end` : s,
    l = ee(),
    u = n.q ?? ``,
    d;
  t[0] === u ? (d = t[1]) : ((d = u.trim()), (t[0] = u), (t[1] = d));
  let f = d.length > 0,
    p;
  t[2] !== l || t[3] !== o
    ? ((p =
        o ??
        (0, Z.jsx)(Ve, {
          color: `secondary`,
          variant: `ghost`,
          icon: { 16: re, 20: te },
          uniform: !0,
          "aria-label": l.formatMessage({
            id: `automations.scheduled.table.filters`,
            defaultMessage: `Filter and sort tasks`,
            description: `Opens the Scheduled table owner and status filters and ordering menu`,
          }),
        })),
      (t[2] = l),
      (t[3] = o),
      (t[4] = p))
    : (p = t[4]);
  let m;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, Z.jsx)(z.SectionLabel, {
        children: (0, Z.jsx)(S, {
          id: `automations.scheduled.table.filterBy`,
          defaultMessage: `Filter by`,
          description: `Heading above the Scheduled task filter submenus`,
        }),
      })),
      (t[5] = m))
    : (m = t[5]);
  let h;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, Z.jsx)(S, {
        id: `automations.scheduled.table.status`,
        defaultMessage: `Status`,
        description: `Opens the task status choices in the Scheduled filter menu`,
      })),
      (t[6] = h))
    : (h = t[6]);
  let g = n.status ?? `active`,
    _;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = [`all`, `active`, `paused`, `finished`]), (t[7] = _))
    : (_ = t[7]);
  let v;
  t[8] !== a || t[9] !== n
    ? ((v = _.map((e) =>
        (0, Z.jsx)(
          z.RadioItem,
          {
            value: e,
            onSelect: () => a({ ...n, status: e }),
            children: (0, Z.jsx)(S, {
              id: `automations.scheduled.table.statusOption`,
              defaultMessage: `{status, select, active {Active} paused {Paused} finished {Completed} other {All}}`,
              description: `Task status filter choice in Scheduled. Active excludes paused and completed tasks; All includes every status`,
              values: { status: e },
            }),
          },
          e,
        ),
      )),
      (t[8] = a),
      (t[9] = n),
      (t[10] = v))
    : (v = t[10]);
  let y;
  t[11] !== g || t[12] !== v
    ? ((y = (0, Z.jsx)(z.FlyoutSubmenuItem, {
        contentWidth: `menu`,
        label: h,
        children: (0, Z.jsx)(z.RadioGroup, { value: g, children: v }),
      })),
      (t[11] = g),
      (t[12] = v),
      (t[13] = y))
    : (y = t[13]);
  let b;
  t[14] !== a || t[15] !== i || t[16] !== n || t[17] !== r
    ? ((b = i ?? (r ? (0, Z.jsx)(Ye, { query: n, onChangeQuery: a }) : null)),
      (t[14] = a),
      (t[15] = i),
      (t[16] = n),
      (t[17] = r),
      (t[18] = b))
    : (b = t[18]);
  let x;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (0, Z.jsx)(z.Separator, {})), (t[19] = x))
    : (x = t[19]);
  let C;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (0, Z.jsx)(S, {
        id: `automations.scheduled.table.sort`,
        defaultMessage: `Sort by`,
        description: `Opens the ordering choices in the Scheduled table filter menu`,
      })),
      (t[20] = C))
    : (C = t[20]);
  let w = n.sort ?? `automatic`,
    T;
  t[21] === f
    ? (T = t[22])
    : ((T = [
        `automatic`,
        `next_run_asc`,
        `updated_at_desc`,
        `title_asc`,
        ...(f ? [`relevance`] : []),
      ]),
      (t[21] = f),
      (t[22] = T));
  let E = T,
    D;
  t[23] !== a || t[24] !== n || t[25] !== E
    ? ((D = E.map((e) =>
        (0, Z.jsx)(
          z.RadioItem,
          {
            value: e,
            onSelect: () => a({ ...n, sort: e === `automatic` ? void 0 : e }),
            children: (0, Z.jsx)(S, {
              id: `automations.scheduled.table.sortOption`,
              defaultMessage: `{sort, select, automatic {Default} next_run_asc {Next run} updated_at_desc {Recently updated} title_asc {Name} other {Relevance}}`,
              description: `Short ordering choice in the Scheduled table. Default lists active tasks before paused or completed tasks while browsing and uses relevance while searching; the other choices sort by next run, update time, or name`,
              values: { sort: e },
            }),
          },
          e,
        ),
      )),
      (t[23] = a),
      (t[24] = n),
      (t[25] = E),
      (t[26] = D))
    : (D = t[26]);
  let O;
  t[27] !== w || t[28] !== D
    ? ((O = (0, Z.jsx)(z.FlyoutSubmenuItem, {
        contentWidth: `menu`,
        label: C,
        children: (0, Z.jsx)(z.RadioGroup, { value: w, children: D }),
      })),
      (t[27] = w),
      (t[28] = D),
      (t[29] = O))
    : (O = t[29]);
  let k;
  return (
    t[30] !== c || t[31] !== y || t[32] !== b || t[33] !== O || t[34] !== p
      ? ((k = (0, Z.jsxs)(ae, {
          align: c,
          contentWidth: `menu`,
          triggerButton: p,
          children: [m, y, b, x, O],
        })),
        (t[30] = c),
        (t[31] = y),
        (t[32] = b),
        (t[33] = O),
        (t[34] = p),
        (t[35] = k))
      : (k = t[35]),
    k
  );
}
var ft, Z;
function pt() {
  return (pt = e(() => {
    ((ft = ce()), C(), et(), oe(), de(), Be(), (Z = W()));
  }))();
}
function mt(e) {
  let t = (0, Dt.c)(104),
    {
      query: n,
      items: r,
      selectedTask: i,
      localTasks: a,
      error: o,
      isLoading: s,
      isRefreshing: c,
      hasNextPage: l,
      isFetchingNextPage: u,
      isFetchNextPageError: d,
      teamsEnabled: p,
      headerPlacement: m,
      createAction: g,
      onChangeQuery: _,
      onOpen: b,
      onRetry: x,
      onLoadNextPage: C,
    } = e,
    w = ee(),
    T = fe(h),
    E = fe(qe),
    D = n.q ?? ``,
    O;
  t[0] === D ? (O = t[1]) : ((O = D.trim()), (t[0] = D), (t[1] = O));
  let k = O.length > 0,
    A = p && n.scope !== `personal`,
    j = m === `toolbar`,
    M;
  t[2] === a?.automations
    ? (M = t[3])
    : ((M = new Set(a?.automations.map(bt))),
      (t[2] = a?.automations),
      (t[3] = M));
  let N = M,
    P,
    F,
    I,
    L,
    R,
    z,
    B,
    V,
    H,
    U,
    W,
    G,
    te,
    ne,
    K,
    q,
    J,
    Y,
    re;
  if (
    t[4] !== g ||
    t[5] !== E ||
    t[6] !== o ||
    t[7] !== T ||
    t[8] !== k ||
    t[9] !== w ||
    t[10] !== j ||
    t[11] !== u ||
    t[12] !== s ||
    t[13] !== c ||
    t[14] !== r ||
    t[15] !== N ||
    t[16] !== a ||
    t[17] !== _ ||
    t[18] !== b ||
    t[19] !== x ||
    t[20] !== n ||
    t[21] !== i ||
    t[22] !== A ||
    t[23] !== p
  ) {
    let e;
    (t[43] === N
      ? (e = t[44])
      : ((e = (e) => !N.has(e.id)), (t[43] = N), (t[44] = e)),
      (F = [
        ...(r == null || a == null || n.scope === `team`
          ? []
          : a.automations
              .filter((e) => {
                if (e.status === `DELETED`) return !1;
                let t = e.status === `PAUSED` ? `paused` : `active`,
                  r = a.automationRowSummaries.get(e.id);
                return (
                  ((n.status ?? `active`) === `all` ||
                    (n.status ?? `active`) === t) &&
                  He(n.q ?? ``, [
                    e.name,
                    e.prompt,
                    a.sourcePluginsByAutomationId.get(e.id)?.displayName,
                    r?.workspaceLabel,
                    r?.scheduleLabel,
                  ])
                );
              })
              .sort((e, t) =>
                n.sort === `updated_at_desc`
                  ? t.updatedAt - e.updatedAt
                  : n.sort == null && !k
                    ? t.createdAt - e.createdAt
                    : 0,
              )
              .map((e) => ({
                source: `local`,
                automation: e,
                onOpen: () => a.onOpen(e),
              }))),
        ...(r ?? []).filter(e).map(yt),
      ]),
      n.sort == null && !k
        ? F.sort(vt)
        : a != null &&
          n.scope !== `team` &&
          (n.sort === `title_asc`
            ? F.sort(_t)
            : n.sort === `next_run_asc` && F.sort(gt)),
      (P = Te),
      (re = !1),
      (I = T),
      (L = T),
      (R = `sticky`),
      (z = T || j ? `compact` : `default`),
      (B = T ? `extraWide` : `wide`),
      t[45] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((V = (0, Q.jsx)(S, {
            id: `automations.scheduled.page.title`,
            defaultMessage: `Scheduled`,
            description: `Title of the page for viewing and managing scheduled tasks and monitors`,
          })),
          (t[45] = V))
        : (V = t[45]),
      t[46] === g
        ? (H = t[47])
        : ((H = (0, Q.jsx)(`div`, {
            className: `flex items-center gap-2`,
            children: g,
          })),
          (t[46] = g),
          (t[47] = H)),
      t[48] !== _ || t[49] !== n || t[50] !== p
        ? ((U = (0, Q.jsx)(dt, {
            query: n,
            teamsEnabled: p,
            onChangeQuery: _,
          })),
          (W = p ? (0, Q.jsx)(Xe, { query: n, onChangeQuery: _ }) : null),
          (t[48] = _),
          (t[49] = n),
          (t[50] = p),
          (t[51] = U),
          (t[52] = W))
        : ((U = t[51]), (W = t[52])));
    let l = T ? `ms-auto w-full` : `ms-auto w-full max-w-60`,
      d;
    t[53] === w
      ? (d = t[54])
      : ((d = w.formatMessage({
          id: `automations.scheduled.table.searchLabel`,
          defaultMessage: `Search scheduled tasks`,
          description: `Accessible label for searching task titles and instructions in the Scheduled table`,
        })),
        (t[53] = w),
        (t[54] = d));
    let m;
    t[55] === w
      ? (m = t[56])
      : ((m = w.formatMessage({
          id: `automations.scheduled.table.searchPlaceholder`,
          defaultMessage: `Search`,
          description: `Placeholder for searching task titles and instructions in the Scheduled table`,
        })),
        (t[55] = w),
        (t[56] = m));
    let h = n.q ?? ``,
      C;
    (t[57] !== _ || t[58] !== n
      ? ((C = (e) =>
          _({
            ...n,
            q: e,
            sort: e.trim() === `` && n.sort === `relevance` ? void 0 : n.sort,
          })),
        (t[57] = _),
        (t[58] = n),
        (t[59] = C))
      : (C = t[59]),
      t[60] !== l || t[61] !== d || t[62] !== m || t[63] !== h || t[64] !== C
        ? ((G = {
            className: l,
            variant: `toolbar-compact`,
            autoFocus: !1,
            id: `scheduled-table-search`,
            inputRole: `searchbox`,
            maxLength: 256,
            label: d,
            placeholder: m,
            searchQuery: h,
            onSearchQueryChange: C,
          }),
          (t[60] = l),
          (t[61] = d),
          (t[62] = m),
          (t[63] = h),
          (t[64] = C),
          (t[65] = G))
        : (G = t[65]),
      (te =
        p && r != null
          ? (0, Q.jsx)(st, { automationIds: F.flatMap(ht) })
          : null),
      (ne = `@container`),
      (K = c),
      t[66] !== o || t[67] !== u || t[68] !== x
        ? ((q =
            o == null
              ? null
              : (0, Q.jsxs)(`div`, {
                  className: `flex items-center justify-between gap-4 py-4`,
                  role: `alert`,
                  children: [
                    (0, Q.jsx)(Et, { error: o }),
                    (0, Q.jsx)(y, {
                      color: `outline`,
                      size: `toolbar`,
                      loading: u,
                      onClick: x,
                      children: (0, Q.jsx)(S, {
                        id: `automations.scheduled.retry`,
                        defaultMessage: `Retry`,
                        description: `Retries loading scheduled tasks after a request fails`,
                      }),
                    }),
                  ],
                })),
          (t[66] = o),
          (t[67] = u),
          (t[68] = x),
          (t[69] = q))
        : (q = t[69]),
      (J =
        s && r == null && F.length === 0
          ? (0, Q.jsx)(Se, {
              loadingLabel: (0, Q.jsx)(S, {
                id: `automations.scheduled.loading`,
                defaultMessage: `Loading tasks`,
                description: `Loading announcement for scheduled tasks`,
              }),
            })
          : null),
      (Y =
        r == null && F.length === 0
          ? null
          : (0, Q.jsxs)(`div`, {
              role: `table`,
              className: `select-none`,
              "aria-label": w.formatMessage({
                id: `automations.scheduled.table.label`,
                defaultMessage: `Scheduled tasks`,
                description: `Accessible name of the table of scheduled tasks and monitors`,
              }),
              children: [
                (0, Q.jsx)(`div`, {
                  className: `sr-only @2xl:not-sr-only`,
                  children: (0, Q.jsxs)(`div`, {
                    role: `row`,
                    className: f(
                      `grid min-h-11 items-center gap-3 px-3 py-3 text-sm text-secondary`,
                      A ? `grid-cols-5` : `grid-cols-4`,
                    ),
                    children: [
                      (0, Q.jsx)(`div`, {
                        role: `columnheader`,
                        className: `col-span-2`,
                        children: (0, Q.jsx)(`span`, {
                          className: `inline-flex w-8 justify-center`,
                          children: (0, Q.jsx)(S, {
                            id: `automations.scheduled.table.tasks`,
                            defaultMessage: `Task`,
                            description: `Column heading for Scheduled task names`,
                          }),
                        }),
                      }),
                      A
                        ? (0, Q.jsx)(`div`, {
                            role: `columnheader`,
                            children: (0, Q.jsx)(S, { ...tt.owner }),
                          })
                        : null,
                      (0, Q.jsx)(`div`, {
                        role: `columnheader`,
                        children: (0, Q.jsx)(S, {
                          id: `automations.scheduled.table.nextRun`,
                          defaultMessage: `Next run`,
                          description: `Column heading for the next planned Scheduled task occurrence`,
                        }),
                      }),
                      (0, Q.jsx)(`div`, {
                        role: `columnheader`,
                        children: (0, Q.jsx)(S, {
                          id: `automations.scheduled.table.schedule`,
                          defaultMessage: `Scheduled`,
                          description: `Column heading for a task cadence or event trigger`,
                        }),
                      }),
                    ],
                  }),
                }),
                F.map((e) => {
                  let t = e.source === i?.source && e.automation.id === i.id,
                    n = xt(e),
                    r = e.source === `cloud` ? e.automation.owner : null;
                  return (0, Q.jsx)(
                    `div`,
                    {
                      className: `grid min-h-15 border-b border-subtle py-1`,
                      children: (0, Q.jsxs)(`div`, {
                        className: f(
                          `relative grid min-w-0 grid-cols-1 items-center gap-1 rounded-xl px-3 py-2 text-sm text-secondary @2xl:gap-3`,
                          A ? `@2xl:grid-cols-5` : `@2xl:grid-cols-4`,
                          t
                            ? `bg-primary-soft-active`
                            : `hover:bg-primary-ghost-hover`,
                        ),
                        role: `row`,
                        children: [
                          (0, Q.jsxs)(`div`, {
                            role: `cell`,
                            className: `flex min-w-0 items-center gap-3 text-default @2xl:col-span-2`,
                            children: [
                              (0, Q.jsxs)(`span`, {
                                className: `flex min-w-0 items-center gap-4`,
                                children: [
                                  E &&
                                  e.source === `cloud` &&
                                  e.automation.display_emoji
                                    ? (0, Q.jsx)(`span`, {
                                        className: `inline-flex h-4.5 w-8 shrink-0 items-center justify-center text-lg leading-none`,
                                        "aria-hidden": !0,
                                        children: e.automation.display_emoji,
                                      })
                                    : null,
                                  (0, Q.jsx)(`span`, {
                                    className: `truncate`,
                                    children: n,
                                  }),
                                ],
                              }),
                              e.source === `local` &&
                              a?.unreadAutomationIds?.includes(e.automation.id)
                                ? (0, Q.jsx)(ze, {
                                    statusState: { type: `idle`, unread: !0 },
                                  })
                                : null,
                              (0, Q.jsx)(`button`, {
                                type: `button`,
                                className: `absolute inset-0 cursor-interaction rounded-xl bg-transparent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset`,
                                "aria-label": n,
                                "aria-current": t ? !0 : void 0,
                                onClick: () => {
                                  e.source === `cloud`
                                    ? b(e.automation.id)
                                    : e.onOpen();
                                },
                              }),
                            ],
                          }),
                          (0, Q.jsxs)(`div`, {
                            className: `flex min-w-0 items-center gap-2 text-xs @2xl:contents @2xl:text-sm`,
                            children: [
                              A
                                ? (0, Q.jsxs)(Q.Fragment, {
                                    children: [
                                      (0, Q.jsx)(`div`, {
                                        role: `cell`,
                                        className: f(
                                          `flex min-w-0 items-center gap-2`,
                                          (r == null || r.is_current_user) &&
                                            `shrink-0`,
                                        ),
                                        children:
                                          r == null || r.is_current_user
                                            ? (0, Q.jsx)(S, {
                                                id: `automations.scheduled.table.you`,
                                                defaultMessage: `Me`,
                                                description: `Owner label for the current user's personal or local scheduled task`,
                                              })
                                            : (0, Q.jsxs)(Q.Fragment, {
                                                children: [
                                                  (0, Q.jsx)(Re, {
                                                    alt: ``,
                                                    name: r.display_name,
                                                    src: r.avatar_url ?? null,
                                                    size: `xs`,
                                                  }),
                                                  r.display_name == null
                                                    ? (0, Q.jsx)(`span`, {
                                                        className: `truncate`,
                                                        children: (0, Q.jsx)(
                                                          S,
                                                          {
                                                            id: `automations.scheduled.table.ownerUnavailable`,
                                                            defaultMessage: `Owner unavailable`,
                                                            description: `Fallback when a task owner's permitted display metadata cannot be loaded`,
                                                          },
                                                        ),
                                                      })
                                                    : (0, Q.jsx)(rt, {
                                                        automationId:
                                                          e.automation.id,
                                                        name: r.display_name,
                                                      }),
                                                ],
                                              }),
                                      }),
                                      (0, Q.jsx)(Oe, {
                                        className: `shrink-0 @2xl:hidden`,
                                      }),
                                    ],
                                  })
                                : null,
                              (0, Q.jsx)(`div`, {
                                role: `cell`,
                                className: `min-w-0 shrink-0 truncate @2xl:shrink`,
                                children: (0, Q.jsx)(wt, { row: e }),
                              }),
                              (0, Q.jsx)(Oe, {
                                className: `shrink-0 @2xl:hidden`,
                              }),
                              (0, Q.jsx)(`div`, {
                                role: `cell`,
                                className: `min-w-0 truncate @sm:shrink-0 @2xl:shrink`,
                                children:
                                  e.source === `cloud`
                                    ? (0, Q.jsx)(Tt, {
                                        schedule: e.automation.schedule,
                                      })
                                    : v({
                                        rrule: e.automation.rrule,
                                        nextRunAt: e.automation.nextRunAt,
                                        intl: w,
                                        fallbackMessage: w.formatMessage({
                                          id: `settings.automations.rruleSummaryFallback`,
                                          defaultMessage: `Custom schedule`,
                                          description: `Fallback label when RRULE summary cannot be generated`,
                                        }),
                                      }),
                              }),
                            ],
                          }),
                        ],
                      }),
                    },
                    `${e.source}:${e.automation.id}`,
                  );
                }),
              ],
            })),
      (t[4] = g),
      (t[5] = E),
      (t[6] = o),
      (t[7] = T),
      (t[8] = k),
      (t[9] = w),
      (t[10] = j),
      (t[11] = u),
      (t[12] = s),
      (t[13] = c),
      (t[14] = r),
      (t[15] = N),
      (t[16] = a),
      (t[17] = _),
      (t[18] = b),
      (t[19] = x),
      (t[20] = n),
      (t[21] = i),
      (t[22] = A),
      (t[23] = p),
      (t[24] = P),
      (t[25] = F),
      (t[26] = I),
      (t[27] = L),
      (t[28] = R),
      (t[29] = z),
      (t[30] = B),
      (t[31] = V),
      (t[32] = H),
      (t[33] = U),
      (t[34] = W),
      (t[35] = G),
      (t[36] = te),
      (t[37] = ne),
      (t[38] = K),
      (t[39] = q),
      (t[40] = J),
      (t[41] = Y),
      (t[42] = re));
  } else
    ((P = t[24]),
      (F = t[25]),
      (I = t[26]),
      (L = t[27]),
      (R = t[28]),
      (z = t[29]),
      (B = t[30]),
      (V = t[31]),
      (H = t[32]),
      (U = t[33]),
      (W = t[34]),
      (G = t[35]),
      (te = t[36]),
      (ne = t[37]),
      (K = t[38]),
      (q = t[39]),
      (J = t[40]),
      (Y = t[41]),
      (re = t[42]));
  let X;
  t[70] !== o || t[71] !== l || t[72] !== r || t[73] !== F
    ? ((X =
        r != null && F.length === 0 && !l && o == null
          ? (0, Q.jsx)(`div`, {
              role: `status`,
              className: `py-6 text-sm text-secondary`,
              children: (0, Q.jsx)(S, {
                id: `automations.scheduled.table.empty`,
                defaultMessage: `No tasks match your filters`,
                description: `Empty Scheduled table after all pages have loaded for the chosen scope, status, and search`,
              }),
            })
          : null),
      (t[70] = o),
      (t[71] = l),
      (t[72] = r),
      (t[73] = F),
      (t[74] = X))
    : (X = t[74]);
  let ie;
  t[75] !== o || t[76] !== l || t[77] !== d || t[78] !== u || t[79] !== C
    ? ((ie =
        o == null && !d
          ? (0, Q.jsx)(he, {
              hasNextPage: l,
              isFetchingNextPage: u,
              onLoadNextPage: C,
            })
          : null),
      (t[75] = o),
      (t[76] = l),
      (t[77] = d),
      (t[78] = u),
      (t[79] = C),
      (t[80] = ie))
    : (ie = t[80]);
  let ae;
  t[81] !== X ||
  t[82] !== ie ||
  t[83] !== ne ||
  t[84] !== K ||
  t[85] !== q ||
  t[86] !== J ||
  t[87] !== Y
    ? ((ae = (0, Q.jsxs)(`div`, {
        className: ne,
        "aria-busy": K,
        children: [q, J, Y, X, ie],
      })),
      (t[81] = X),
      (t[82] = ie),
      (t[83] = ne),
      (t[84] = K),
      (t[85] = q),
      (t[86] = J),
      (t[87] = Y),
      (t[88] = ae))
    : (ae = t[88]);
  let oe;
  return (
    t[89] !== P ||
    t[90] !== I ||
    t[91] !== L ||
    t[92] !== R ||
    t[93] !== z ||
    t[94] !== B ||
    t[95] !== V ||
    t[96] !== H ||
    t[97] !== U ||
    t[98] !== W ||
    t[99] !== G ||
    t[100] !== te ||
    t[101] !== ae ||
    t[102] !== re
      ? ((oe = (0, Q.jsxs)(P, {
          animateContentLayout: re,
          collapseHeaderOnScroll: I,
          expandSearchWhenWrapped: L,
          headerPlacement: R,
          headerVariant: z,
          contentWidth: B,
          title: V,
          headerAction: H,
          searchToolbar: U,
          stickyControls: W,
          search: G,
          children: [te, ae],
        })),
        (t[89] = P),
        (t[90] = I),
        (t[91] = L),
        (t[92] = R),
        (t[93] = z),
        (t[94] = B),
        (t[95] = V),
        (t[96] = H),
        (t[97] = U),
        (t[98] = W),
        (t[99] = G),
        (t[100] = te),
        (t[101] = ae),
        (t[102] = re),
        (t[103] = oe))
      : (oe = t[103]),
    oe
  );
}
function ht(e) {
  return e.source === `cloud` && !e.automation.owner.is_current_user
    ? [e.automation.id]
    : [];
}
function gt(e, t) {
  return (Ct(e) ?? 1 / 0) - (Ct(t) ?? 1 / 0) || xt(e).localeCompare(xt(t));
}
function _t(e, t) {
  return xt(e).localeCompare(xt(t));
}
function vt(e, t) {
  return Number(St(e) !== `active`) - Number(St(t) !== `active`);
}
function yt(e) {
  return { source: `cloud`, automation: e };
}
function bt(e) {
  return e.id;
}
function xt(e) {
  return e.source === `local` ? e.automation.name : e.automation.title;
}
function St(e) {
  return e.source === `cloud`
    ? e.automation.status
    : e.automation.status === `PAUSED`
      ? `paused`
      : `active`;
}
function Ct(e) {
  if (e.source === `local`)
    return e.automation.status === `ACTIVE` ? Ee(e.automation) : null;
  let t = e.automation.schedule;
  return t.kind === `scheduled` && t.next_run_at != null
    ? Date.parse(t.next_run_at)
    : null;
}
function wt(e) {
  let t = (0, Dt.c)(10),
    { row: n } = e,
    r = ee(),
    i = Me(),
    a;
  t[0] === n ? (a = t[1]) : ((a = St(n)), (t[0] = n), (t[1] = a));
  let o = a;
  if (o !== `active`) {
    let e;
    return (
      t[2] === o
        ? (e = t[3])
        : ((e = (0, Q.jsx)(S, {
            id: `automations.scheduled.table.inactive`,
            defaultMessage: `{status, select, paused {Paused} other {Completed}}`,
            description: `Next run cell for a task that is paused or completed`,
            values: { status: o },
          })),
          (t[2] = o),
          (t[3] = e)),
      e
    );
  }
  if (n.source === `cloud` && n.automation.schedule.kind !== `scheduled`) {
    let e;
    return (
      t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(S, {
            id: `automations.scheduled.table.alwaysOn`,
            defaultMessage: `Always on`,
            description: `Next run label for an active event or condition monitor`,
          })),
          (t[4] = e))
        : (e = t[4]),
      e
    );
  }
  let s, c;
  if (t[5] !== r || t[6] !== i || t[7] !== n) {
    c = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = Ct(n);
      if (e == null) {
        c = `—`;
        break bb0;
      }
      let t = new Date(e),
        a = new Date(i);
      if ((a.setDate(a.getDate() + 1), t.toDateString() === i.toDateString())) {
        c = (0, Q.jsx)(S, {
          id: `automations.scheduled.table.today`,
          defaultMessage: `Today at {time, time, short}`,
          description: `Next Scheduled task run later today in the viewer's timezone`,
          values: { time: t },
        });
        break bb0;
      }
      if (t.toDateString() === a.toDateString()) {
        c = (0, Q.jsx)(S, {
          id: `automations.scheduled.table.tomorrow`,
          defaultMessage: `Tomorrow at {time, time, short}`,
          description: `Next Scheduled task run tomorrow in the viewer's timezone`,
          values: { time: t },
        });
        break bb0;
      }
      s = r.formatDate(t, {
        month: `short`,
        day: `numeric`,
        year: t.getFullYear() === i.getFullYear() ? void 0 : `numeric`,
        hour: `numeric`,
        minute: `2-digit`,
      });
    }
    ((t[5] = r), (t[6] = i), (t[7] = n), (t[8] = s), (t[9] = c));
  } else ((s = t[8]), (c = t[9]));
  return c === Symbol.for(`react.early_return_sentinel`) ? s : c;
}
function Tt(e) {
  let t = (0, Dt.c)(6),
    { schedule: n } = e;
  if (n.kind === `condition_watch`) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(S, {
            id: `automations.scheduled.table.monitoring`,
            defaultMessage: `Monitoring`,
            description: `Schedule label for a condition-monitoring task`,
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (n.kind === `webhook`) {
    let e = n.event_sources[0] ?? ``,
      r;
    return (
      t[1] !== n.event_sources.length || t[2] !== e
        ? ((r = (0, Q.jsx)(S, {
            id: `automations.scheduled.table.events`,
            defaultMessage: `{count, plural, =0 {On events} one {On {provider} events} other {On events from # apps}}`,
            description: `Task event trigger summary. provider is an untranslated app name such as Gmail; count is the number of event-source apps`,
            values: { count: n.event_sources.length, provider: e },
          })),
          (t[1] = n.event_sources.length),
          (t[2] = e),
          (t[3] = r))
        : (r = t[3]),
      r
    );
  }
  let r;
  return (
    t[4] === n.frequency
      ? (r = t[5])
      : ((r = (0, Q.jsx)(S, {
          id: `automations.scheduled.table.frequency`,
          defaultMessage: `{frequency, select, once {Once} hourly {Hourly} daily {Daily} weekly {Weekly} monthly {Monthly} yearly {Yearly} custom {Custom} other {—}}`,
          description: `Cadence of a scheduled task, or an em dash when no cadence is available`,
          values: { frequency: n.frequency },
        })),
        (t[4] = n.frequency),
        (t[5] = r)),
    r
  );
}
function Et(e) {
  let t = (0, Dt.c)(4),
    { error: n } = e;
  if (n instanceof J) {
    if (n.errorCode === `automation_table_query_too_broad`) {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(S, { ...tt.tooBroad })), (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    if (n.status === 400 || n.status === 409) {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(S, {
              id: `automations.scheduled.table.expired`,
              defaultMessage: `This list has changed or expired. Retry to load it again.`,
              description: `The Scheduled pagination cursor is invalid, expired, or based on changed access; retry starts from the first page`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    if (n.status === 403) {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(S, {
              id: `automations.scheduled.table.denied`,
              defaultMessage: `You no longer have access to this view`,
              description: `Scheduled table request was denied; cached rows are hidden`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
  }
  let r;
  return (
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, Q.jsx)(S, {
          id: `automations.scheduled.loadError`,
          defaultMessage: `Couldn’t load scheduled tasks`,
          description: `Error when the Scheduled page cannot retrieve tasks`,
        })),
        (t[3] = r))
      : (r = t[3]),
    r
  );
}
var Dt, Q;
function Ot() {
  return (Ot = e(() => {
    ((Dt = ce()),
      A(),
      G(),
      C(),
      I(),
      Le(),
      Je(),
      et(),
      nt(),
      ot(),
      De(),
      ke(),
      T(),
      Ie(),
      Fe(),
      Ce(),
      _e(),
      M(),
      me(),
      ut(),
      c(),
      pt(),
      (Q = W()));
  }))();
}
function kt(e) {
  let t = (0, jt.c)(48),
    {
      onOpen: n,
      onCreate: r,
      headerPlacement: i,
      localTasks: a,
      selectedTask: o,
      toolbarActions: s,
    } = e,
    c = Y(l),
    u = ee(),
    d = fe(K),
    f = fe(h),
    p = L(w, d),
    g;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = { scope: `all`, q: ``, status: `active`, limit: 25 }), (t[0] = g))
    : (g = t[0]);
  let [_, v] = (0, Nt.useState)(g),
    y = je(_.q ?? ``, 250),
    b = p ? _.scope : `personal`,
    x;
  t[1] !== y || t[2] !== _ || t[3] !== b
    ? ((x = { ..._, scope: b, q: y }),
      (t[1] = y),
      (t[2] = _),
      (t[3] = b),
      (t[4] = x))
    : (x = t[4]);
  let S = x,
    {
      data: C,
      error: T,
      isPending: E,
      isFetching: D,
      hasNextPage: O,
      isFetchingNextPage: k,
      isFetchNextPageError: A,
      fetchNextPage: j,
    } = L(Ge, S),
    M =
      T instanceof J &&
      (T.status === 400 ||
        T.status === 403 ||
        T.status === 404 ||
        T.status === 409),
    N;
  t[5] !== d || t[6] !== S || t[7] !== c.queryClient
    ? ((N = () => {
        c.queryClient.resetQueries({
          queryKey: [`cloud-automations`, `table`, d, S],
          exact: !0,
        });
      }),
      (t[5] = d),
      (t[6] = S),
      (t[7] = c.queryClient),
      (t[8] = N))
    : (N = t[8]);
  let P = N,
    F;
  t[9] === u
    ? (F = t[10])
    : ((F = u.formatMessage({
        id: `automations.scheduled.table.add`,
        defaultMessage: `Add`,
        description: `Opens the existing scheduled task creation flow`,
      })),
      (t[9] = u),
      (t[10] = F));
  let I = F,
    R;
  t[11] !== _ || t[12] !== p
    ? ((R = p || _.scope !== `team` ? _ : { ..._, scope: `all` }),
      (t[11] = _),
      (t[12] = p),
      (t[13] = R))
    : (R = t[13]);
  let z;
  t[14] !== C || t[15] !== M
    ? ((z =
        C == null || M ? void 0 : (0, Mt.default)(C.pages.flatMap(At), `id`)),
      (t[14] = C),
      (t[15] = M),
      (t[16] = z))
    : (z = t[16]);
  let B = D || _.q !== y,
    V;
  t[17] !== I || t[18] !== f || t[19] !== r
    ? ((V =
        r == null
          ? null
          : (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(`span`, {
                  className: f ? `browser:max-md:hidden` : void 0,
                  children: (0, $.jsx)(Ve, {
                    color: `primary`,
                    icon: { 16: se, 20: m },
                    onClick: r,
                    children: I,
                  }),
                }),
                f
                  ? (0, $.jsx)(`span`, {
                      className: `hidden browser:max-md:inline-flex`,
                      children: (0, $.jsx)(Ve, {
                        color: `primary`,
                        icon: { 16: se, 20: m },
                        uniform: !0,
                        "aria-label": I,
                        onClick: r,
                      }),
                    })
                  : null,
              ],
            })),
      (t[17] = I),
      (t[18] = f),
      (t[19] = r),
      (t[20] = V))
    : (V = t[20]);
  let H;
  t[21] !== V || t[22] !== s
    ? ((H = (0, $.jsxs)($.Fragment, { children: [s, V] })),
      (t[21] = V),
      (t[22] = s),
      (t[23] = H))
    : (H = t[23]);
  let U;
  t[24] !== j || t[25] !== A || t[26] !== M || t[27] !== P
    ? ((U = () => {
        A && !M ? j() : P();
      }),
      (t[24] = j),
      (t[25] = A),
      (t[26] = M),
      (t[27] = P),
      (t[28] = U))
    : (U = t[28]);
  let W;
  t[29] === j
    ? (W = t[30])
    : ((W = () => {
        j();
      }),
      (t[29] = j),
      (t[30] = W));
  let G;
  return (
    t[31] !== T ||
    t[32] !== O ||
    t[33] !== i ||
    t[34] !== A ||
    t[35] !== k ||
    t[36] !== E ||
    t[37] !== a ||
    t[38] !== n ||
    t[39] !== o ||
    t[40] !== H ||
    t[41] !== U ||
    t[42] !== W ||
    t[43] !== R ||
    t[44] !== z ||
    t[45] !== B ||
    t[46] !== p
      ? ((G = (0, $.jsx)(mt, {
          query: R,
          items: z,
          localTasks: a,
          selectedTask: o,
          error: T,
          isLoading: E,
          isRefreshing: B,
          hasNextPage: O,
          isFetchingNextPage: k,
          isFetchNextPageError: A,
          teamsEnabled: p,
          headerPlacement: i,
          createAction: H,
          onChangeQuery: v,
          onOpen: n,
          onRetry: U,
          onLoadNextPage: W,
        })),
        (t[31] = T),
        (t[32] = O),
        (t[33] = i),
        (t[34] = A),
        (t[35] = k),
        (t[36] = E),
        (t[37] = a),
        (t[38] = n),
        (t[39] = o),
        (t[40] = H),
        (t[41] = U),
        (t[42] = W),
        (t[43] = R),
        (t[44] = z),
        (t[45] = B),
        (t[46] = p),
        (t[47] = G))
      : (G = t[47]),
    G
  );
}
function At(e) {
  return e.items;
}
var jt, Mt, Nt, $;
function Pt() {
  return (Pt = e(() => {
    ((jt = ce()),
      (Mt = t(q(), 1)),
      G(),
      (Nt = V()),
      C(),
      X(),
      de(),
      Be(),
      g(),
      M(),
      s(),
      we(),
      c(),
      Ke(),
      Ot(),
      ($ = W()));
  }))();
}
export { qe as i, Pt as n, Je as r, kt as t };
//# sourceMappingURL=table-496b346d1e15.js.map
