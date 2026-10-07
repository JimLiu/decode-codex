import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  HMt as t,
  LE as n,
  Lbt as r,
  ME as i,
  N9 as a,
  Nin as o,
  Oin as s,
  PE as c,
  QT as l,
  RE as u,
  Rin as d,
  WMt as f,
  XT as p,
  Y5t as m,
  _7t as h,
  bw as g,
  eln as _,
  f7t as v,
  i7t as y,
  jbt as b,
  sfn as x,
  vtt as S,
  xw as C,
} from "./app-shared-122c56612a72.js";
import { JY as w, YY as T } from "./app-initial-69cd8dbddec5.js";
import { n as E, r as D } from "./appgen-automations-state-ff9ef18eefe9.js";
function O(e) {
  let t = (0, A.c)(7),
    { automationId: r } = e,
    i = d(),
    a = f(`282477705`),
    { data: o } = h(E, r);
  if (!a || !o?.length) return null;
  let s;
  t[0] === i
    ? (s = t[1])
    : ((s = i.formatMessage({
        id: `appgenAutomations.linkedSiteIndicator`,
        defaultMessage: `Linked to a Site`,
        description: `Accessible label and tooltip for the Sites icon beside a scheduled task linked to a Site`,
      })),
      (t[0] = i),
      (t[1] = s));
  let c = s,
    l;
  t[2] === c
    ? (l = t[3])
    : ((l = (0, j.jsx)(`span`, {
        className: `inline-flex shrink-0`,
        children: (0, j.jsx)(n, { asset: C, "aria-label": c }),
      })),
      (t[2] = c),
      (t[3] = l));
  let u;
  return (
    t[4] !== c || t[5] !== l
      ? ((u = (0, j.jsx)(p, { tooltipContent: c, children: l })),
        (t[4] = c),
        (t[5] = l),
        (t[6] = u))
      : (u = t[6]),
    u
  );
}
function k(e) {
  let t = (0, A.c)(16),
    { automationId: n, children: r, presentation: s } = e,
    c = s === void 0 ? `inline` : s,
    l = f(`282477705`),
    { data: u } = h(E, n),
    d = y();
  if (!l || u == null || u.length === 0) {
    let e;
    return (
      t[0] === r
        ? (e = t[1])
        : ((e = r ? r(null) : null), (t[0] = r), (t[1] = e)),
      e
    );
  }
  let p;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = {
        inline: void 0,
        "editor-footer": `auth`,
        "detail-footer": `panelAction`,
        "run-result": `inline`,
      }),
      (t[2] = p))
    : (p = t[2]);
  let m = p,
    g;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = {
        inline: `outlineSurface`,
        "editor-footer": `primary`,
        "detail-footer": `outlineSurface`,
        "run-result": `ghostTertiary`,
      }),
      (t[3] = g))
    : (g = t[3]);
  let _ = g,
    v;
  if (t[4] !== d || t[5] !== c || t[6] !== u) {
    let e;
    (t[8] !== d || t[9] !== c
      ? ((e = (e) => {
          let t = e.title.trim()
              ? e.title
              : (0, j.jsx)(o, {
                  id: `appgenAutomations.openAutomations`,
                  defaultMessage: `Scheduled tasks`,
                  description: `Button in a scheduled task footer that opens the linked Site's Scheduled tab`,
                }),
            n = () => {
              d(b(e.project_id));
            };
          return c === `summary`
            ? (0, j.jsxs)(
                w.ItemButton,
                {
                  onClick: n,
                  children: [
                    (0, j.jsx)(w.ItemLeading, { children: (0, j.jsx)(a, {}) }),
                    (0, j.jsx)(w.ItemLabel, { children: t }),
                  ],
                },
                e.project_id,
              )
            : (0, j.jsx)(
                i,
                {
                  className:
                    c === `inline` ? void 0 : `w-fit max-w-full justify-center`,
                  color: _[c],
                  radius:
                    c === `inline` || c === `run-result` ? void 0 : `full`,
                  size: m[c],
                  onClick: n,
                  children: (0, j.jsx)(`span`, {
                    className: `truncate`,
                    children: t,
                  }),
                },
                e.project_id,
              );
        }),
        (t[8] = d),
        (t[9] = c),
        (t[10] = e))
      : (e = t[10]),
      (v = u.map(e)),
      (t[4] = d),
      (t[5] = c),
      (t[6] = u),
      (t[7] = v));
  } else v = t[7];
  let x;
  t[11] === v
    ? (x = t[12])
    : ((x = (0, j.jsx)(j.Fragment, { children: v })), (t[11] = v), (t[12] = x));
  let S = x,
    C;
  return (
    t[13] !== r || t[14] !== S
      ? ((C = r ? r(S) : S), (t[13] = r), (t[14] = S), (t[15] = C))
      : (C = t[15]),
    C
  );
}
var A, j;
function M() {
  return (M = e(() => {
    ((A = x()),
      g(),
      v(),
      s(),
      m(),
      c(),
      u(),
      S(),
      l(),
      t(),
      T(),
      D(),
      r(),
      (j = _()));
  }))();
}
export { k as n, M as r, O as t };
//# sourceMappingURL=appgen-automation-site-links-d894db2adf9d.js.map
