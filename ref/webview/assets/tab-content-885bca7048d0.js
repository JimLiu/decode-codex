import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $D as t,
  D$ as n,
  Nin as r,
  Oin as i,
  P$ as a,
  Rin as o,
  ZD as s,
  _7t as c,
  cO as l,
  cfn as u,
  eln as d,
  f7t as f,
  m7t as p,
  rO as m,
  sfn as h,
} from "./app-shared-122c56612a72.js";
import {
  X7 as g,
  Z7 as _,
  a9 as v,
  nZt as y,
  s9 as b,
  tZt as x,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as S,
  t as C,
} from "./open-automation-side-panel-tab-a06c533d3304.js";
import { n as w } from "./automation-search-aa8a2f802e9c.js";
import {
  a as T,
  n as E,
  r as D,
  t as O,
} from "./automation-row-2d8834836e37.js";
import { n as k, t as A } from "./state-4af60a0c0ba0.js";
function j(e) {
  let i = (0, M.c)(27),
    { conversationId: a } = e,
    l = p(n),
    u = o(),
    d = (0, N.useId)(),
    [f, h] = (0, N.useState)(``),
    { items: _, isLoading: y, error: b } = c(A, a),
    C,
    T;
  if (
    i[0] !== b ||
    i[1] !== u ||
    i[2] !== y ||
    i[3] !== _ ||
    i[4] !== l ||
    i[5] !== f
  ) {
    let e = _?.filter((e) => w(f, [s(e), e.automation.prompt, m(e, u)])),
      n;
    if (
      (i[8] === u
        ? (n = i[9])
        : ((n = u.formatMessage({
            id: `inbox.automations.search`,
            defaultMessage: `Search scheduled tasks`,
            description: `Accessible label and placeholder for searching scheduled tasks`,
          })),
          (i[8] = u),
          (i[9] = n)),
      (T = n),
      b != null)
    ) {
      let e, t;
      i[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, P.jsx)(r, {
            id: `inbox.automations.cloud.loadError`,
            defaultMessage: `Cloud scheduled tasks could not be loaded`,
            description: `Error shown when cloud scheduled tasks fail to load`,
          })),
          (t = (0, P.jsx)(r, {
            id: `inbox.automations.cloud.loadError.retry`,
            defaultMessage: `Try again`,
            description: `Button to retry loading cloud scheduled tasks`,
          })),
          (i[10] = e),
          (i[11] = t))
        : ((e = i[10]), (t = i[11]));
      let n;
      (i[12] === l.queryClient
        ? (n = i[13])
        : ((n = (0, P.jsx)(x, {
            type: `error`,
            content: e,
            primaryCtaText: t,
            onPrimaryCtaClick: () => {
              l.queryClient.invalidateQueries({
                queryKey: [`cloud-automations`],
              });
            },
          })),
          (i[12] = l.queryClient),
          (i[13] = n)),
        (C = n));
    } else if (y) {
      let e;
      (i[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, P.jsx)(g, {
            loadingLabel: (0, P.jsx)(r, {
              id: `restricted.aeon.scheduled.loading`,
              defaultMessage: `Loading scheduled tasks`,
              description: `Accessible loading announcement while fetching this dot's scheduled automations`,
            }),
          })),
          (i[14] = e))
        : (e = i[14]),
        (C = e));
    } else if (e != null && e.length > 0) {
      let n;
      (i[15] !== u || i[16] !== l
        ? ((n = (e) =>
            (0, P.jsx)(
              `div`,
              {
                className: `relative`,
                role: `listitem`,
                children: (0, P.jsx)(O, {
                  displayName: s(e),
                  nextRunAt: t(e),
                  scheduleLabel: m(e, u),
                  hasUnreadRuns: !1,
                  isInProgress: !1,
                  isPaused: !e.automation.is_enabled,
                  isSelected: !1,
                  onSelect: () =>
                    S({ scope: l, automationId: e.automation.id, title: s(e) }),
                }),
              },
              e.automation.id,
            )),
          (i[15] = u),
          (i[16] = l),
          (i[17] = n))
        : (n = i[17]),
        (C = (0, P.jsx)(`div`, {
          className: `flex flex-col gap-0.5 select-none`,
          role: `list`,
          children: e.map(n),
        })));
    } else {
      let e;
      (i[18] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, P.jsx)(D, {})), (i[18] = e))
        : (e = i[18]),
        (C = e));
    }
    ((i[0] = b),
      (i[1] = u),
      (i[2] = y),
      (i[3] = _),
      (i[4] = l),
      (i[5] = f),
      (i[6] = C),
      (i[7] = T));
  } else ((C = i[6]), (T = i[7]));
  let E;
  i[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, P.jsx)(r, {
        id: `restricted.aeon.scheduled.tabTitle`,
        defaultMessage: `Scheduled`,
        description: `Title of the tab listing scheduled automations attached to the current dot`,
      })),
      (i[19] = E))
    : (E = i[19]);
  let k;
  i[20] !== d || i[21] !== T || i[22] !== f
    ? ((k = {
        id: d,
        label: T,
        placeholder: T,
        searchQuery: f,
        onSearchQueryChange: h,
      }),
      (i[20] = d),
      (i[21] = T),
      (i[22] = f),
      (i[23] = k))
    : (k = i[23]);
  let j;
  return (
    i[24] !== C || i[25] !== k
      ? ((j = (0, P.jsx)(`div`, {
          className: `flex h-full min-h-0 flex-col bg-surface`,
          children: (0, P.jsx)(v, {
            headerPlacement: `toolbar`,
            title: E,
            search: k,
            children: C,
          }),
        })),
        (i[24] = C),
        (i[25] = k),
        (i[26] = j))
      : (j = i[26]),
    j
  );
}
var M, N, P;
function F() {
  return (F = e(() => {
    ((M = h()),
      f(),
      (N = u()),
      i(),
      E(),
      T(),
      l(),
      C(),
      y(),
      b(),
      _(),
      a(),
      k(),
      (P = d()));
  }))();
}
F();
export { j as AeonScheduledTabContent };
//# sourceMappingURL=tab-content-885bca7048d0.js.map
