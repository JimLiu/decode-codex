import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as n,
  IT as r,
  Mst as i,
  Nin as a,
  Nst as o,
  Oin as s,
  Rin as c,
  Ucn as l,
  cC as u,
  cfn as d,
  eln as f,
  oC as p,
  pC as m,
  sfn as h,
  win as g,
} from "./app-shared-122c56612a72.js";
import { GD as _, HD as v, oHt as y } from "./app-initial-69cd8dbddec5.js";
import {
  A as b,
  N as x,
  O as S,
  a as C,
  c as w,
  gn as T,
  gt as E,
  hn as D,
  ht as O,
  j as k,
  lt as A,
  n as ee,
  o as j,
  s as te,
  st as ne,
  t as M,
} from "./CartesianChart-d350b184fff1.js";
import { n as N, t as re } from "./Tooltip-406cb5a54924.js";
import {
  a as ie,
  c as ae,
  i as P,
  n as F,
  o as I,
  r as oe,
  s as se,
  t as ce,
} from "./BarChart-afdbf64c2349.js";
import { n as le, t as ue } from "./Line-df6d5b020ebc.js";
import { a as de, r as fe } from "./visualization-theme-5e6eb0bf8790.js";
import { n as pe } from "./queries-4aa8d8ccb785.js";
import { n as L, t as R } from "./animated-segmented-toggle-5dad722bb66d.js";
import {
  C as me,
  D as he,
  E as ge,
  F as _e,
  I as ve,
  L as ye,
  N as be,
  P as xe,
  T as Se,
  _ as z,
  a as Ce,
  b as we,
  c as Te,
  d as Ee,
  f as De,
  g as Oe,
  h as ke,
  i as Ae,
  l as je,
  m as Me,
  o as Ne,
  p as Pe,
  s as Fe,
  u as Ie,
  v as Le,
  w as B,
  x as Re,
  y as ze,
} from "./settings-analytics-telemetry-8d6060396cb5.js";
var Be, Ve, He, Ue;
function V() {
  return (V = e(() => {
    ((Be = t(d())),
      (Ve = d()),
      E(),
      ee(),
      (He = [`axis`]),
      (Ue = (0, Ve.forwardRef)((e, t) =>
        Be.createElement(M, {
          chartName: `AreaChart`,
          defaultTooltipEventType: `axis`,
          validateTooltipEventTypes: He,
          tooltipPayloadSearcher: O,
          categoricalChartProps: e,
          ref: t,
        }),
      )));
  }))();
}
function H(e) {
  let t = (0, G.c)(2),
    { breakdown: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, K.jsx)(a, {
          id: `settings.usage.billing.turns.breakdown`,
          defaultMessage: `{breakdown, select, model {By model} surface {By surface} other {By model}}`,
          description: `Label identifying whether a Codex usage chart groups activity by AI model or product surface`,
          values: { breakdown: n },
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function We(e) {
  let t = (0, G.c)(8),
    { ariaLabel: n, days: r, onChange: i } = e,
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = {
        id: `7`,
        label: (0, K.jsx)(a, {
          id: `settings.usage.billing.period.sevenDays`,
          defaultMessage: `7d`,
          description: `Seven-day usage and activity chart date range`,
        }),
      }),
      (t[0] = o))
    : (o = t[0]);
  let s;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = [
        o,
        {
          id: `30`,
          label: (0, K.jsx)(a, {
            id: `settings.usage.billing.period.thirtyDays`,
            defaultMessage: `30d`,
            description: `Thirty-day usage and activity chart date range`,
          }),
        },
      ]),
      (t[1] = s))
    : (s = t[1]);
  let c = r === 7 ? `7` : `30`,
    l;
  t[2] === i
    ? (l = t[3])
    : ((l = (e) => {
        i(e === `7` ? 7 : 30);
      }),
      (t[2] = i),
      (t[3] = l));
  let u;
  return (
    t[4] !== n || t[5] !== c || t[6] !== l
      ? ((u = (0, K.jsx)(R, {
          ariaLabel: n,
          options: s,
          selectedId: c,
          size: `compact`,
          onSelect: l,
        })),
        (t[4] = n),
        (t[5] = c),
        (t[6] = l),
        (t[7] = u))
      : (u = t[7]),
    u
  );
}
function Ge(e) {
  let t = (0, G.c)(20),
    { ariaLabel: n, breakdown: r, scope: a, onChange: o } = e,
    s = c(),
    l;
  t[0] !== n || t[1] !== s
    ? ((l =
        n ??
        s.formatMessage({
          id: `settings.usage.billing.credits.history.breakdownLabel`,
          defaultMessage: `Group credit usage history`,
          description: `Accessible label for the enterprise credit usage history grouping selector`,
        })),
      (t[0] = n),
      (t[1] = s),
      (t[2] = l))
    : (l = t[2]);
  let d;
  t[3] === r
    ? (d = t[4])
    : ((d = (0, K.jsx)(U, { breakdown: r })), (t[3] = r), (t[4] = d));
  let f;
  t[5] !== l || t[6] !== d
    ? ((f = (0, K.jsx)(v, { "aria-label": l, children: d })),
      (t[5] = l),
      (t[6] = d),
      (t[7] = f))
    : (f = t[7]);
  let m;
  if (t[8] !== r || t[9] !== o || t[10] !== a) {
    let e;
    t[12] === a
      ? (e = t[13])
      : ((e = (e) =>
          a === `workspace` ||
          e === `product` ||
          (a === `business` && e !== `reasoning`)),
        (t[12] = a),
        (t[13] = e));
    let n;
    (t[14] !== r || t[15] !== o
      ? ((n = (e) =>
          (0, K.jsx)(
            u.Item,
            {
              "aria-checked": r === e,
              rightIconAsset: r === e ? i : void 0,
              role: `menuitemradio`,
              onSelect: () => {
                o(e);
              },
              children: (0, K.jsx)(U, { breakdown: e }),
            },
            e,
          )),
        (t[14] = r),
        (t[15] = o),
        (t[16] = n))
      : (n = t[16]),
      (m = qe.filter(e).map(n)),
      (t[8] = r),
      (t[9] = o),
      (t[10] = a),
      (t[11] = m));
  } else m = t[11];
  let h;
  return (
    t[17] !== f || t[18] !== m
      ? ((h = (0, K.jsx)(p, {
          align: `end`,
          contentWidth: `menuNarrow`,
          side: `bottom`,
          triggerButton: f,
          children: m,
        })),
        (t[17] = f),
        (t[18] = m),
        (t[19] = h))
      : (h = t[19]),
    h
  );
}
function U(e) {
  let t = (0, G.c)(4),
    { breakdown: n } = e;
  switch (n) {
    case `product`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, K.jsx)(a, {
              id: `settings.usage.billing.credits.history.byProduct`,
              defaultMessage: `By product`,
              description: `Group credit usage history by product`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `model`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, K.jsx)(a, {
              id: `settings.usage.billing.credits.history.byModel`,
              defaultMessage: `By model`,
              description: `Group credit usage history by model`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `reasoning`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, K.jsx)(a, {
              id: `settings.usage.billing.credits.history.byReasoning`,
              defaultMessage: `By reasoning`,
              description: `Group credit usage history by reasoning effort`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case `speed`: {
      let e;
      return (
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, K.jsx)(a, {
              id: `settings.usage.billing.credits.history.bySpeed`,
              defaultMessage: `By speed`,
              description: `Group credit usage history by response speed`,
            })),
            (t[3] = e))
          : (e = t[3]),
        e
      );
    }
  }
}
function Ke(e) {
  let t = (0, G.c)(25),
    { models: n, onChange: r, selectedModel: a } = e,
    o = c(),
    s;
  t[0] === o
    ? (s = t[1])
    : ((s = o.formatMessage({
        id: `settings.usage.billing.tokens.history.modelFilterLabel`,
        defaultMessage: `Filter token usage history by model`,
        description: `Accessible label for the enterprise token usage history model filter`,
      })),
      (t[0] = o),
      (t[1] = s));
  let l;
  t[2] === a
    ? (l = t[3])
    : ((l = (0, K.jsx)(W, { model: a })), (t[2] = a), (t[3] = l));
  let d;
  t[4] !== s || t[5] !== l
    ? ((d = (0, K.jsx)(v, { "aria-label": s, children: l })),
      (t[4] = s),
      (t[5] = l),
      (t[6] = d))
    : (d = t[6]);
  let f = a == null,
    m = a == null ? i : void 0,
    h;
  t[7] === r
    ? (h = t[8])
    : ((h = () => {
        r(null);
      }),
      (t[7] = r),
      (t[8] = h));
  let g;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, K.jsx)(W, { model: null })), (t[9] = g))
    : (g = t[9]);
  let _;
  t[10] !== f || t[11] !== m || t[12] !== h
    ? ((_ = (0, K.jsx)(u.Item, {
        "aria-checked": f,
        rightIconAsset: m,
        role: `menuitemradio`,
        onSelect: h,
        children: g,
      })),
      (t[10] = f),
      (t[11] = m),
      (t[12] = h),
      (t[13] = _))
    : (_ = t[13]);
  let y;
  if (t[14] !== n || t[15] !== r || t[16] !== a) {
    let e;
    (t[18] !== r || t[19] !== a
      ? ((e = (e) => {
          let { key: t } = e;
          return (0, K.jsx)(
            u.Item,
            {
              "aria-checked": a === t,
              rightIconAsset: a === t ? i : void 0,
              role: `menuitemradio`,
              onSelect: () => {
                r(t);
              },
              children: (0, K.jsx)(W, { model: t }),
            },
            t,
          );
        }),
        (t[18] = r),
        (t[19] = a),
        (t[20] = e))
      : (e = t[20]),
      (y = n.map(e)),
      (t[14] = n),
      (t[15] = r),
      (t[16] = a),
      (t[17] = y));
  } else y = t[17];
  let b;
  return (
    t[21] !== d || t[22] !== _ || t[23] !== y
      ? ((b = (0, K.jsxs)(p, {
          align: `end`,
          contentWidth: `menuNarrow`,
          side: `bottom`,
          triggerButton: d,
          children: [_, y],
        })),
        (t[21] = d),
        (t[22] = _),
        (t[23] = y),
        (t[24] = b))
      : (b = t[24]),
    b
  );
}
function W(e) {
  let t = (0, G.c)(6),
    { model: n } = e;
  if (n == null) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, K.jsx)(a, {
            id: `settings.usage.billing.tokens.history.allModels`,
            defaultMessage: `All models`,
            description: `Token usage history model filter option for every model`,
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (n === `other`) {
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, K.jsx)(a, {
            id: `settings.usage.billing.tokens.history.otherModel`,
            defaultMessage: `Other`,
            description: `Token usage history model filter option for aggregated other models`,
          })),
          (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  let r;
  t[2] === n ? (r = t[3]) : ((r = y(n)), (t[2] = n), (t[3] = r));
  let i;
  return (
    t[4] === r
      ? (i = t[5])
      : ((i = (0, K.jsx)(K.Fragment, { children: r })), (t[4] = r), (t[5] = i)),
    i
  );
}
var G, K, qe;
function Je() {
  return (Je = e(() => {
    ((G = h()),
      o(),
      s(),
      L(),
      m(),
      _(),
      (K = f()),
      (qe = [`model`, `reasoning`, `speed`, `product`]));
  }))();
}
var Ye, Xe;
function q() {
  return (q = e(() => {
    ((Ye = `_grow_1gxfu_1`),
      (Xe = { grow: Ye, "usage-bar-grow": `_usage-bar-grow_1gxfu_14` }));
  }))();
}
function Ze(e) {
  let t = (0, Qe.c)(29),
    {
      bar: r,
      highlightHoveredDay: i,
      pinnedDayIndex: a,
      stackClipId: o,
      grow: s,
      onGrowEnd: c,
      radius: l,
    } = e,
    u = i !== void 0 && i,
    d = b(),
    f = k(),
    p = x(),
    m;
  t[0] !== d || t[1] !== p || t[2] !== u || t[3] !== f || t[4] !== a
    ? ((m = a ?? (u && f ? p?.findIndex((e) => e === d) : void 0)),
      (t[0] = d),
      (t[1] = p),
      (t[2] = u),
      (t[3] = f),
      (t[4] = a),
      (t[5] = m))
    : (m = t[5]);
  let h = m,
    g = o != null && l != null;
  if (r.width === 0 || (r.height === 0 && !g)) return null;
  let _;
  t[6] !== r.stackedBarStart ||
  t[7] !== r.width ||
  t[8] !== r.x ||
  t[9] !== r.y ||
  t[10] !== g ||
  t[11] !== l ||
  t[12] !== o
    ? ((_ = g
        ? (0, J.jsx)(`defs`, {
            children: (0, J.jsx)(`clipPath`, {
              id: o,
              clipPathUnits: `userSpaceOnUse`,
              children: (0, J.jsx)(D, {
                x: r.x,
                y: r.y,
                width: r.width,
                height: r.stackedBarStart - r.y,
                radius: l,
                isAnimationActive: !1,
                isUpdateAnimationActive: !1,
              }),
            }),
          })
        : null),
      (t[6] = r.stackedBarStart),
      (t[7] = r.width),
      (t[8] = r.x),
      (t[9] = r.y),
      (t[10] = g),
      (t[11] = l),
      (t[12] = o),
      (t[13] = _))
    : (_ = t[13]);
  let v = o == null ? void 0 : `url(#${o})`,
    y = o == null ? (l ?? r.radius) : 0,
    S = s && Xe.grow,
    C = h != null && h >= 0 && h !== r.originalDataIndex && `opacity-40`,
    w;
  t[14] !== S || t[15] !== C
    ? ((w = n(S, C, `motion-reduce:animate-none`)),
      (t[14] = S),
      (t[15] = C),
      (t[16] = w))
    : (w = t[16]);
  let T = `0px ${r.stackedBarStart}px`,
    E;
  t[17] === T
    ? (E = t[18])
    : ((E = { transformOrigin: T }), (t[17] = T), (t[18] = E));
  let O;
  t[19] !== r || t[20] !== E || t[21] !== v || t[22] !== y || t[23] !== w
    ? ((O = (0, J.jsx)(D, {
        ...r,
        clipPath: v,
        radius: y,
        className: w,
        isAnimationActive: !1,
        isUpdateAnimationActive: !1,
        style: E,
      })),
      (t[19] = r),
      (t[20] = E),
      (t[21] = v),
      (t[22] = y),
      (t[23] = w),
      (t[24] = O))
    : (O = t[24]);
  let A;
  return (
    t[25] !== c || t[26] !== O || t[27] !== _
      ? ((A = (0, J.jsxs)(`g`, { onAnimationEnd: c, children: [_, O] })),
        (t[25] = c),
        (t[26] = O),
        (t[27] = _),
        (t[28] = A))
      : (A = t[28]),
    A
  );
}
var Qe, J;
function Y() {
  return (Y = e(() => {
    ((Qe = h()), l(), T(), S(), q(), (J = f()));
  }))();
}
function $e(e) {
  let t = (0, et.c)(33),
    {
      seriesKey: n,
      name: r,
      color: i,
      dimmed: a,
      highlightHoveredDay: o,
      pinnedDayIndex: s,
      hidden: c,
      otherSeriesKeys: l,
      stackId: u,
      stackClipId: d,
      topSeriesKeys: f,
      stackRadius: p,
      grow: m,
      restack: h,
      onAnimationEnd: g,
      onClick: _,
      onGrowEnd: v,
      onHoverChange: y,
    } = e,
    b = a !== void 0 && a,
    x = o !== void 0 && o,
    S = b ? `opacity-40` : void 0,
    C;
  t[0] !== c || t[1] !== l || t[2] !== n
    ? ((C = (e) =>
        c
          ? null
          : l == null
            ? (e.values[n] ?? 0)
            : l.reduce((t, n) => t + (e.values[n] ?? 0), 0)),
      (t[0] = c),
      (t[1] = l),
      (t[2] = n),
      (t[3] = C))
    : (C = t[3]);
  let w = h ? g : void 0,
    T;
  t[4] !== y || t[5] !== n
    ? ((T = y == null ? void 0 : () => y(n)),
      (t[4] = y),
      (t[5] = n),
      (t[6] = T))
    : (T = t[6]);
  let E;
  t[7] === y
    ? (E = t[8])
    : ((E = y == null ? void 0 : () => y(null)), (t[7] = y), (t[8] = E));
  let D;
  t[9] === u
    ? (D = t[10])
    : ((D = u == null ? [8, 8, 0, 0] : 0), (t[9] = u), (t[10] = D));
  let O;
  t[11] !== m ||
  t[12] !== x ||
  t[13] !== v ||
  t[14] !== s ||
  t[15] !== n ||
  t[16] !== d ||
  t[17] !== p ||
  t[18] !== f
    ? ((O = (e) =>
        (0, X.jsx)(Ze, {
          bar: e,
          highlightHoveredDay: x,
          pinnedDayIndex: s,
          stackClipId: d == null ? void 0 : `${d}-${e.originalDataIndex}`,
          grow: m,
          onGrowEnd: v,
          radius: f?.[e.originalDataIndex] === n ? p : void 0,
        })),
      (t[11] = m),
      (t[12] = x),
      (t[13] = v),
      (t[14] = s),
      (t[15] = n),
      (t[16] = d),
      (t[17] = p),
      (t[18] = f),
      (t[19] = O))
    : (O = t[19]);
  let k;
  return (
    t[20] !== i ||
    t[21] !== r ||
    t[22] !== _ ||
    t[23] !== h ||
    t[24] !== u ||
    t[25] !== S ||
    t[26] !== C ||
    t[27] !== w ||
    t[28] !== T ||
    t[29] !== E ||
    t[30] !== D ||
    t[31] !== O
      ? ((k = (0, X.jsx)(oe, {
          className: S,
          animationDuration: 300,
          animationEasing: `ease`,
          animationInterpolateFn: Le,
          animationMatchBy: we,
          dataKey: C,
          fill: i,
          isAnimationActive: h,
          name: r,
          onAnimationEnd: w,
          onClick: _,
          onMouseEnter: T,
          onMouseLeave: E,
          radius: D,
          shape: O,
          stackId: u,
        })),
        (t[20] = i),
        (t[21] = r),
        (t[22] = _),
        (t[23] = h),
        (t[24] = u),
        (t[25] = S),
        (t[26] = C),
        (t[27] = w),
        (t[28] = T),
        (t[29] = E),
        (t[30] = D),
        (t[31] = O),
        (t[32] = k))
      : (k = t[32]),
    k
  );
}
var et, X;
function Z() {
  return (Z = e(() => {
    ((et = h()), P(), r(), Y(), z(), (X = f()));
  }))();
}
function tt(e, t) {
  return t.formatDate(new Date(`${e}T00:00:00Z`), {
    month: `short`,
    day: `numeric`,
    timeZone: `UTC`,
  });
}
function nt(e) {
  if (e == null || e.length === 0) return;
  let t = e[0]?.date,
    n = e[Math.floor(e.length / 2)]?.date,
    r = e.at(-1)?.date;
  if (t != null && n != null && r != null)
    return Array.from(new Set([t, n, r]));
}
function rt() {
  return (rt = e(() => {}))();
}
function it(e) {
  let t = (0, ut.c)(76),
    {
      active: r,
      activeSeriesKey: i,
      hiddenSeriesKeys: o,
      isRelativeUsage: s,
      label: l,
      payload: u,
      report: d,
      consumerAnalytics: f,
      scope: p,
      series: m,
      sortBySeriesOrder: h,
      unit: _,
      usdPerCredit: v,
    } = e,
    y = s !== void 0 && s,
    b = f !== void 0 && f,
    x = h !== void 0 && h,
    S = c();
  if (!r || u == null || u.length === 0) return null;
  let C, w, T, E, D;
  if (
    t[0] !== o ||
    t[1] !== y ||
    t[2] !== l ||
    t[3] !== u ||
    t[4] !== d ||
    t[5] !== m ||
    t[6] !== x ||
    t[7] !== _
  ) {
    let e = o?.size
      ? u.filter((e) => {
          let { name: t } = e;
          return !(typeof t == `string` && o.has(t));
        })
      : u;
    if (
      ((D = e.reduce(ot, 0)),
      (E = d == null ? (y ? D : 100) : (d.bucketTotals[String(l)] ?? 0)),
      (C = d != null),
      (w = C ? 2 : _ === `percent` ? 0 : 1),
      (T = e),
      C)
    )
      T = e
        .filter((e) => {
          let { value: t } = e;
          return typeof t == `number` && Math.round((t / E) * 1e4) > 0;
        })
        .toSorted(at);
    else if (x && m != null) {
      let n;
      if (t[13] !== m || t[14] !== e) {
        let r;
        (t[16] === m
          ? (r = t[17])
          : ((r = (e, t) =>
              m.findIndex((t) => t.key === e.name) -
              m.findIndex((e) => e.key === t.name)),
            (t[16] = m),
            (t[17] = r)),
          (n = e.toSorted(r)),
          (t[13] = m),
          (t[14] = e),
          (t[15] = n));
      } else n = t[15];
      T = n;
    }
    ((t[0] = o),
      (t[1] = y),
      (t[2] = l),
      (t[3] = u),
      (t[4] = d),
      (t[5] = m),
      (t[6] = x),
      (t[7] = _),
      (t[8] = C),
      (t[9] = w),
      (t[10] = T),
      (t[11] = E),
      (t[12] = D));
  } else ((C = t[8]), (w = t[9]), (T = t[10]), (E = t[11]), (D = t[12]));
  if (C && (E <= 0 || T.length === 0)) return null;
  let O;
  t[18] !== S || t[19] !== l
    ? ((O =
        l == null
          ? null
          : S.formatDate(new Date(`${l}T00:00:00Z`), {
              month: `short`,
              day: `numeric`,
              year: `numeric`,
              timeZone: `UTC`,
            })),
      (t[18] = S),
      (t[19] = l),
      (t[20] = O))
    : (O = t[20]);
  let k = O,
    A = !b && `z-50`,
    ee = dt[_],
    j;
  t[21] !== A || t[22] !== ee
    ? ((j = n(
        `bg-surface-elevated-secondary text-default ring-border flex flex-col gap-0.5 rounded-xl px-2.5 py-2 text-xs leading-4 break-words whitespace-normal shadow-xl-spread ring-[0.5px] select-none`,
        A,
        ee,
      )),
      (t[21] = A),
      (t[22] = ee),
      (t[23] = j))
    : (j = t[23]);
  let te;
  t[24] === d
    ? (te = t[25])
    : ((te =
        d == null
          ? null
          : (0, Q.jsx)(`span`, {
              className: `font-medium`,
              children: (0, Q.jsx)(a, {
                id: `settings.usage.billing.chart.tooltip.totalUsageShare`,
                defaultMessage: `Share of total usage`,
                description: `Usage chart tooltip header; each series is a share of all plan and purchased-credit usage in this bucket, including hidden series`,
              }),
            })),
      (t[24] = d),
      (t[25] = te));
  let ne;
  t[26] !== p || t[27] !== D || t[28] !== _
    ? ((ne =
        p !== `workspace` && _ === `percent` && D === 0
          ? (0, Q.jsx)(`span`, {
              className: `font-medium`,
              children: (0, Q.jsx)(g, { value: 0, style: `percent` }),
            })
          : null),
      (t[26] = p),
      (t[27] = D),
      (t[28] = _),
      (t[29] = ne))
    : (ne = t[29]);
  let M;
  t[30] !== b || t[31] !== p || t[32] !== D || t[33] !== _ || t[34] !== v
    ? ((M =
        _ === `percent`
          ? null
          : (0, Q.jsx)(`span`, {
              className: `font-medium`,
              children: (0, Q.jsx)(ct, {
                consumerAnalytics: b,
                estimatedSpendUsd: v == null ? null : D * v,
                scope: p,
                total: D,
                unit: _,
              }),
            })),
      (t[30] = b),
      (t[31] = p),
      (t[32] = D),
      (t[33] = _),
      (t[34] = v),
      (t[35] = M))
    : (M = t[35]);
  let N;
  t[36] === k
    ? (N = t[37])
    : ((N =
        k == null
          ? null
          : (0, Q.jsx)(`span`, {
              className: `text-codex-description`,
              children: k,
            })),
      (t[36] = k),
      (t[37] = N));
  let re;
  t[38] !== M || t[39] !== N || t[40] !== te || t[41] !== ne
    ? ((re = (0, Q.jsxs)(`div`, {
        className: `flex flex-col gap-0.5 border-b border-default pb-1`,
        children: [te, ne, M, N],
      })),
      (t[38] = M),
      (t[39] = N),
      (t[40] = te),
      (t[41] = ne),
      (t[42] = re))
    : (re = t[42]);
  let ie = b && `-mx-1.5 px-1.5`,
    ae =
      !b && p !== `workspace` && `max-h-40 overflow-x-hidden overflow-y-auto`,
    P;
  t[43] !== ie || t[44] !== ae
    ? ((P = n(`flex flex-col pt-0.5`, ie, ae)),
      (t[43] = ie),
      (t[44] = ae),
      (t[45] = P))
    : (P = t[45]);
  let F;
  if (
    t[46] !== i ||
    t[47] !== b ||
    t[48] !== S ||
    t[49] !== w ||
    t[50] !== T ||
    t[51] !== E ||
    t[52] !== p ||
    t[53] !== m ||
    t[54] !== x ||
    t[55] !== _ ||
    t[56] !== v
  ) {
    let e;
    (t[58] !== i ||
    t[59] !== b ||
    t[60] !== S ||
    t[61] !== w ||
    t[62] !== E ||
    t[63] !== p ||
    t[64] !== m ||
    t[65] !== x ||
    t[66] !== _ ||
    t[67] !== v
      ? ((e = (e, t) => {
          let r = typeof e.value == `number` ? e.value : 0;
          if ((p !== `workspace` || x || _ === `percent`) && r === 0)
            return null;
          let a = m?.findIndex((t) => t.key === e.name) ?? t,
            o = a < 0 ? t : a;
          return (0, Q.jsxs)(
            `span`,
            {
              className: n(
                `-mx-1.5 flex items-center justify-between gap-4 rounded-md px-1.5 py-0.5`,
                i != null && e.name === i && `bg-primary-ghost-hover`,
              ),
              children: [
                (0, Q.jsxs)(`span`, {
                  className: n(
                    `inline-flex items-center gap-1.5 text-codex-description`,
                    p !== `workspace` && `min-w-0`,
                  ),
                  children: [
                    (0, Q.jsx)(B, { color: m?.[o]?.color, index: o }),
                    p === `workspace`
                      ? lt(e.name, m)
                      : (0, Q.jsx)(`span`, {
                          className: `truncate`,
                          children: lt(e.name, m),
                        }),
                  ],
                }),
                (0, Q.jsxs)(`span`, {
                  className: n(
                    `flex flex-col items-end`,
                    p !== `workspace` && `shrink-0`,
                  ),
                  children: [
                    (0, Q.jsxs)(`span`, {
                      className: `font-medium`,
                      children: [
                        _ === `usd` ? ye(r, S) : null,
                        _ === `credits`
                          ? (0, Q.jsx)(st, {
                              consumerAnalytics: b,
                              value:
                                p === `workspace` ? r : Math.round(r * 10) / 10,
                            })
                          : null,
                        _ !== `credits` && _ !== `usd`
                          ? (0, Q.jsx)(g, {
                              value: _ === `percent` ? r / E : r,
                              style: _ === `percent` ? `percent` : void 0,
                              maximumFractionDigits: w,
                            })
                          : null,
                      ],
                    }),
                    _ === `credits` && v != null
                      ? (0, Q.jsx)(`span`, {
                          className: `text-codex-description`,
                          children: (0, Q.jsx)(ge, { usd: r * v }),
                        })
                      : null,
                  ],
                }),
              ],
            },
            e.name ?? t,
          );
        }),
        (t[58] = i),
        (t[59] = b),
        (t[60] = S),
        (t[61] = w),
        (t[62] = E),
        (t[63] = p),
        (t[64] = m),
        (t[65] = x),
        (t[66] = _),
        (t[67] = v),
        (t[68] = e))
      : (e = t[68]),
      (F = T.map(e)),
      (t[46] = i),
      (t[47] = b),
      (t[48] = S),
      (t[49] = w),
      (t[50] = T),
      (t[51] = E),
      (t[52] = p),
      (t[53] = m),
      (t[54] = x),
      (t[55] = _),
      (t[56] = v),
      (t[57] = F));
  } else F = t[57];
  let I;
  t[69] !== P || t[70] !== F
    ? ((I = (0, Q.jsx)(`div`, { className: P, children: F })),
      (t[69] = P),
      (t[70] = F),
      (t[71] = I))
    : (I = t[71]);
  let oe;
  return (
    t[72] !== re || t[73] !== I || t[74] !== j
      ? ((oe = (0, Q.jsxs)(`div`, {
          className: j,
          role: `status`,
          "aria-live": `assertive`,
          children: [re, I],
        })),
        (t[72] = re),
        (t[73] = I),
        (t[74] = j),
        (t[75] = oe))
      : (oe = t[75]),
    oe
  );
}
function at(e, t) {
  return Number(t.value) - Number(e.value);
}
function ot(e, t) {
  return e + (typeof t.value == `number` ? t.value : 0);
}
function st(e) {
  let t = (0, ut.c)(4),
    { consumerAnalytics: n, value: r } = e;
  if (n) {
    let e;
    return (
      t[0] === r
        ? (e = t[1])
        : ((e = (0, Q.jsx)(a, {
            id: `settings.usage.billing.chart.tooltip.creditAmount`,
            defaultMessage: `{value, plural, one {# credit} other {# credits}}`,
            description: `Credit amount for one series when a user hovers a usage chart. Value is a number of credits and may include a decimal fraction`,
            values: { value: r },
          })),
          (t[0] = r),
          (t[1] = e)),
      e
    );
  }
  let i;
  return (
    t[2] === r
      ? (i = t[3])
      : ((i = (0, Q.jsx)(a, {
          id: `settings.usage.billing.chart.tooltip.creditValue`,
          defaultMessage: `{value, number} credits`,
          description: `Credit amount shown for one series in a usage chart tooltip`,
          values: { value: r },
        })),
        (t[2] = r),
        (t[3] = i)),
    i
  );
}
function ct(e) {
  let t = (0, ut.c)(28),
    {
      estimatedSpendUsd: n,
      consumerAnalytics: r,
      scope: i,
      total: o,
      unit: s,
    } = e,
    l = r !== void 0 && r,
    u = c();
  switch (s) {
    case `usd`: {
      let e;
      t[0] !== u || t[1] !== o
        ? ((e = ye(o, u)), (t[0] = u), (t[1] = o), (t[2] = e))
        : (e = t[2]);
      let n;
      return (
        t[3] === e
          ? (n = t[4])
          : ((n = (0, Q.jsx)(Q.Fragment, { children: e })),
            (t[3] = e),
            (t[4] = n)),
        n
      );
    }
    case `credits`: {
      let e;
      t[5] !== l || t[6] !== i || t[7] !== o
        ? ((e = l
            ? (0, Q.jsx)(st, {
                consumerAnalytics: !0,
                value:
                  i === `workspace` ? Math.round(o) : Math.round(o * 10) / 10,
              })
            : (0, Q.jsx)(a, {
                id: `settings.usage.billing.chart.tooltip.credits`,
                defaultMessage: `{value, number} credits`,
                description: `Total credits shown in a usage chart tooltip`,
                values: {
                  value:
                    i === `workspace` ? Math.round(o) : Math.round(o * 10) / 10,
                },
              })),
          (t[5] = l),
          (t[6] = i),
          (t[7] = o),
          (t[8] = e))
        : (e = t[8]);
      let r;
      t[9] === n
        ? (r = t[10])
        : ((r =
            n == null
              ? null
              : (0, Q.jsx)(`span`, {
                  className: `font-normal text-codex-description`,
                  children: (0, Q.jsx)(ge, { usd: n }),
                })),
          (t[9] = n),
          (t[10] = r));
      let s;
      return (
        t[11] !== e || t[12] !== r
          ? ((s = (0, Q.jsxs)(`span`, {
              className: `inline-flex items-baseline gap-1`,
              children: [e, r],
            })),
            (t[11] = e),
            (t[12] = r),
            (t[13] = s))
          : (s = t[13]),
        s
      );
    }
    case `tokens`: {
      let e;
      return (
        t[14] === o
          ? (e = t[15])
          : ((e = (0, Q.jsx)(a, {
              id: `settings.usage.billing.chart.tooltip.tokens`,
              defaultMessage: `{value, number} tokens`,
              description: `Total tokens shown in a usage chart tooltip`,
              values: { value: o },
            })),
            (t[14] = o),
            (t[15] = e)),
        e
      );
    }
    case `calls`: {
      let e;
      return (
        t[16] === o
          ? (e = t[17])
          : ((e = (0, Q.jsx)(a, {
              id: `settings.usage.billing.chart.tooltip.calls`,
              defaultMessage: `{value, number} calls`,
              description: `Total plugin calls shown in a usage chart tooltip`,
              values: { value: o },
            })),
            (t[16] = o),
            (t[17] = e)),
        e
      );
    }
    case `uses`: {
      let e;
      return (
        t[18] === o
          ? (e = t[19])
          : ((e = (0, Q.jsx)(a, {
              id: `settings.usage.billing.chart.tooltip.uses`,
              defaultMessage: `{value, number} uses`,
              description: `Total skill uses shown in a usage chart tooltip`,
              values: { value: o },
            })),
            (t[18] = o),
            (t[19] = e)),
        e
      );
    }
    case `turns`: {
      let e;
      return (
        t[20] !== l || t[21] !== o
          ? ((e = l
              ? (0, Q.jsx)(a, {
                  id: `settings.usage.billing.chart.tooltip.messages`,
                  defaultMessage: `{value, plural, one {# message} other {# messages}}`,
                  description: `Total Consumer messages shown in a usage chart tooltip; the underlying conversation-turn count is unchanged`,
                  values: { value: o },
                })
              : (0, Q.jsx)(a, {
                  id: `settings.usage.billing.chart.tooltip.turns`,
                  defaultMessage: `{value, number} turns`,
                  description: `Total Codex conversation turns shown in a usage chart tooltip`,
                  values: { value: o },
                })),
            (t[20] = l),
            (t[21] = o),
            (t[22] = e))
          : (e = t[22]),
        e
      );
    }
    case `lines`: {
      let e;
      return (
        t[23] === o
          ? (e = t[24])
          : ((e = (0, Q.jsx)(a, {
              id: `settings.usage.billing.chart.tooltip.lines`,
              defaultMessage: `{value, number} lines`,
              description: `Total lines of code added through Codex shown in a usage chart tooltip`,
              values: { value: o },
            })),
            (t[23] = o),
            (t[24] = e)),
        e
      );
    }
    case `issues`:
    case `reviews`:
    case `reactions`: {
      let e;
      return (
        t[25] !== o || t[26] !== s
          ? ((e = (0, Q.jsx)(a, {
              id: `settings.usage.billing.codeReview.tooltip.total`,
              defaultMessage: `{unit, select, issues {{value, plural, one {# issue} other {# issues}}} reviews {{value, plural, one {# review} other {# reviews}}} reactions {{value, plural, one {# reaction} other {# reactions}}} other {{value, number}}}`,
              description: `Total number of discovered issues, completed pull-request reviews, or reactions shown for one day in a Codex code review analytics chart tooltip`,
              values: { unit: s, value: o },
            })),
            (t[25] = o),
            (t[26] = s),
            (t[27] = e))
          : (e = t[27]),
        e
      );
    }
  }
}
function lt(e, t) {
  return typeof e == `string`
    ? (t?.find(({ key: t }) => t === e)?.name ?? e)
    : e;
}
var ut, Q, dt;
function ft() {
  return (ft = e(() => {
    ((ut = h()),
      l(),
      s(),
      he(),
      Se(),
      (Q = f()),
      (dt = {
        calls: `w-64`,
        credits: `w-[260px]`,
        usd: `w-[260px]`,
        issues: `w-64`,
        lines: `w-64`,
        percent: `w-[260px]`,
        reactions: `w-64`,
        reviews: `w-64`,
        tokens: `w-[242px]`,
        turns: `w-64`,
        uses: `w-64`,
      }));
  }))();
}
function pt(e) {
  let t = (0, vt.c)(158),
    {
      actions: r,
      analyticsChart: i,
      ariaLabel: o,
      breakdown: s,
      data: l,
      emptyMessage: u,
      hideTotal: d,
      preservePopulatedCardLayout: f,
      consumerAnalytics: p,
      scope: m,
      status: h,
      title: g,
      totalLabel: _,
      unit: v,
      visualization: y,
    } = e,
    b = p !== void 0 && p,
    x = c(),
    S = y === `stacked-bar`,
    [w, T] = (0, yt.useState)(null),
    [E, D] = (0, yt.useState)(!1),
    [O, k] = (0, yt.useState)(null),
    [A, ee] = (0, yt.useState)(null),
    [j, M] = (0, yt.useState)(null),
    N = j != null && j === l,
    { onAnimationEnd: ae } = h,
    P;
  t[0] === ae
    ? (P = t[1])
    : ((P = () => {
        (M(null), ae?.());
      }),
      (t[0] = ae),
      (t[1] = P));
  let F = P,
    I,
    le,
    de,
    pe,
    L,
    R,
    me,
    he,
    ge,
    ve,
    ye,
    Se,
    z,
    Ee,
    Ae,
    je,
    Me,
    Fe,
    Le,
    B,
    Be,
    Ve,
    He,
    V,
    H,
    We,
    Ge,
    U,
    Ke,
    W,
    G,
    K,
    qe,
    Je,
    Ye,
    Xe,
    q,
    Ze,
    Qe,
    J,
    Y;
  if (
    t[2] !== r ||
    t[3] !== w ||
    t[4] !== i ||
    t[5] !== N ||
    t[6] !== o ||
    t[7] !== s ||
    t[8] !== b ||
    t[9] !== l ||
    t[10] !== u ||
    t[11] !== F ||
    t[12] !== d ||
    t[13] !== x ||
    t[14] !== S ||
    t[15] !== E ||
    t[16] !== f ||
    t[17] !== m ||
    t[18] !== O ||
    t[19] !== h ||
    t[20] !== A ||
    t[21] !== g ||
    t[22] !== _ ||
    t[23] !== v ||
    t[24] !== y
  ) {
    let { visibleSeries: e, groupedToolSeries: c } = ht(l, m, v, S, b),
      p;
    t[66] !== s || t[67] !== x || t[68] !== S || t[69] !== v
      ? ((p = (e) => ({
          color: e.color,
          key: e.key,
          name: gt(e, v, s, S, x),
          total: S ? e.total : void 0,
        })),
        (t[66] = s),
        (t[67] = x),
        (t[68] = S),
        (t[69] = v),
        (t[70] = p))
      : (p = t[70]);
    let j = (e ?? []).map(p),
      ae =
        A != null &&
        (S || (m !== `workspace` && (v === `calls` || v === `uses`))) &&
        !j.some((e) => !A.has(e.key) && (!S || (e.total ?? 0) > 0))
          ? null
          : A,
      P = b ? Ne(A, j) : ae,
      Pe = v === `lines` || y === `bar` || S,
      et = S ? bt : 44;
    Y = !Pe;
    let X = (e, t) =>
      t === `__other_usage_series__`
        ? c.reduce((t, n) => t + (e.values[n.key] ?? 0), 0)
        : (e.values[t] ?? 0);
    pe = j
      .map((e, t) => ({
        key: e.key,
        name: e.key,
        color: e.color ?? fe[t % fe.length],
        value: (t) => X(t, e.key),
      }))
      .filter((e) => {
        let { key: t } = e;
        return !P?.has(t);
      });
    let Z =
        l == null
          ? void 0
          : l.total -
            l.series.reduce(
              (e, t) =>
                P?.has(
                  c.some((e) => {
                    let { key: n } = e;
                    return n === t.key;
                  })
                    ? `__other_usage_series__`
                    : t.key,
                )
                  ? e + t.total
                  : e,
              0,
            ),
      rt = Pe ? ce : Ue;
    ((de = Re),
      (je = i),
      (Me = b),
      (Fe = r),
      (Le = w),
      t[71] !== u || t[72] !== m || t[73] !== v
        ? ((B =
            u ??
            (m !== `workspace` && (v === `calls` || v === `uses`)
              ? (0, $.jsx)(a, {
                  id: `settings.usage.billing.chart.empty`,
                  defaultMessage: `No usage recorded yet`,
                  description: `Empty state for enterprise billing and usage charts`,
                })
              : void 0)),
          (t[71] = u),
          (t[72] = m),
          (t[73] = v),
          (t[74] = B))
        : (B = t[74]),
      (Be = (l?.total ?? 0) > 0),
      (Ve = d),
      (He = f),
      (V =
        b && (Y || S)
          ? (e) => {
              (S && M(l ?? null), ee(e == null ? null : Te(e, j, A)));
            }
          : void 0),
      (We =
        Y || S
          ? (e) => {
              (b && S && M(l ?? null),
                ee((t) =>
                  S
                    ? (
                        b
                          ? !P?.has(e) &&
                            j.every((t) => t.key === e || P?.has(t.key))
                          : P?.size === j.length - 1 && !P.has(e)
                      )
                      ? null
                      : Te(e, j, b ? t : null)
                    : Ie(b ? P : t, e, j, t),
                ));
            }
          : void 0),
      (Ge = m),
      (U = P),
      (Ke = Pe && !S ? [] : j),
      (W = S),
      (G = h),
      (K = g),
      (qe = Z),
      (Je = _),
      (le = De),
      (ye = b),
      (Se = E),
      t[75] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((z = () => {
            (k(null), T(null));
          }),
          (t[75] = z))
        : (z = t[75]),
      (Ee = D),
      (Ae = m),
      (I = rt),
      t[76] !== o || t[77] !== b || t[78] !== x || t[79] !== m || t[80] !== v
        ? ((H = _t(o, v, m, x, b)),
          (t[76] = o),
          (t[77] = b),
          (t[78] = x),
          (t[79] = m),
          (t[80] = v),
          (t[81] = H))
        : (H = t[81]),
      (Ye = S ? `38%` : void 0),
      (Xe = l?.data));
    let at = S ? 20 : 4;
    (t[82] === at
      ? (q = t[83])
      : ((q = { top: at, right: 0, left: 0, bottom: 0 }),
        (t[82] = at),
        (t[83] = q)),
      (Ze = m === `workspace` || !Pe ? void 0 : et),
      (Qe = m === `workspace` ? void 0 : mt),
      t[84] !== b || t[85] !== m || t[86] !== Y
        ? ((J =
            Y || b
              ? () => {
                  (k(null), m !== `workspace` && T(null));
                }
              : void 0),
          (t[84] = b),
          (t[85] = m),
          (t[86] = Y),
          (t[87] = J))
        : (J = t[87]),
      t[88] !== b || t[89] !== m || t[90] !== Y
        ? ((L =
            Y || b
              ? (e, t) => {
                  k(ke(t, m === `workspace`, b));
                }
              : void 0),
          (t[88] = b),
          (t[89] = m),
          (t[90] = Y),
          (t[91] = L))
        : (L = t[91]),
      t[92] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((R = (0, $.jsx)(se, {
            stroke: `var(--color-border-subtle)`,
            vertical: !1,
          })),
          (t[92] = R))
        : (R = t[92]),
      t[93] !== S || t[94] !== v
        ? ((me = S ? (0, $.jsx)(C, { hide: !0 }) : (0, $.jsx)(_e, { unit: v })),
          (t[93] = S),
          (t[94] = v),
          (t[95] = me))
        : (me = t[95]));
    let ot;
    t[96] === x
      ? (ot = t[97])
      : ((ot = (e) => tt(e, x)), (t[96] = x), (t[97] = ot));
    let st = l?.data,
      ct;
    (t[98] === st ? (ct = t[99]) : ((ct = nt(st)), (t[98] = st), (t[99] = ct)),
      t[100] !== ot || t[101] !== ct
        ? ((he = (0, $.jsx)(te, {
            axisLine: !1,
            dataKey: `date`,
            height: 22,
            interval: 0,
            minTickGap: 32,
            tick: be,
            tickFormatter: ot,
            tickLine: !1,
            ticks: ct,
          })),
          (t[100] = ot),
          (t[101] = ct),
          (t[102] = he))
        : (he = t[102]));
    let lt;
    t[103] !== O || t[104] !== Y
      ? ((lt = Y && O != null ? !1 : (0, $.jsx)(xe, {})),
        (t[103] = O),
        (t[104] = Y),
        (t[105] = lt))
      : (lt = t[105]);
    let ut;
    (t[106] === O
      ? (ut = t[107])
      : ((ut = O == null ? void 0 : Oe(O)), (t[106] = O), (t[107] = ut)),
      (ge = (0, $.jsx)(re, {
        active: !E && void 0,
        filterNull: !0,
        isAnimationActive: !1,
        content: (0, $.jsx)(it, {
          consumerAnalytics: b,
          activeSeriesKey: w,
          hiddenSeriesKeys: P,
          scope: m,
          series: j,
          sortBySeriesOrder: S,
          unit: v,
        }),
        cursor: lt,
        position: ut,
      })),
      (ve = S
        ? (0, $.jsx)(ie, {
            radius: Ce,
            children: [...j].reverse().map((e) =>
              b
                ? (0, $.jsx)(
                    $e,
                    {
                      seriesKey: e.key,
                      name: e.key,
                      color: e.color,
                      hidden: !!P?.has(e.key),
                      otherSeriesKeys: void 0,
                      stackId: `priority`,
                      grow: !!h.animateDataChanges && !N && !h.reduceMotion,
                      restack: N && !h.reduceMotion,
                      onAnimationEnd: F,
                      onGrowEnd: F,
                      onHoverChange: void 0,
                    },
                    e.key,
                  )
                : (0, $.jsx)(
                    oe,
                    {
                      dataKey: (t) =>
                        P?.has(e.key) ? null : (t.values[e.key] ?? 0),
                      fill: e.color,
                      isAnimationActive: !1,
                      name: e.key,
                      radius: 0,
                      stackId: `priority`,
                      children: (0, $.jsx)(ne, {
                        className: `text-xs`,
                        dataKey: (t) => {
                          if (
                            j.find(
                              (e) =>
                                !P?.has(e.key) && (t.values[e.key] ?? 0) > 0,
                            )?.key === e.key
                          )
                            return j.reduce(
                              (e, n) =>
                                P?.has(n.key) ? e : e + (t.values[n.key] ?? 0),
                              0,
                            );
                        },
                        fill: `var(--color-text-secondary)`,
                        formatter: (e) =>
                          typeof e == `number` && e > 0
                            ? x.formatNumber(e)
                            : ``,
                        offset: 4,
                        position: `top`,
                      }),
                    },
                    e.key,
                  ),
            ),
          })
        : j.map((e, t) => {
            let r = e.color ?? fe[t % fe.length];
            return Pe
              ? b
                ? (0, $.jsx)(
                    $e,
                    {
                      seriesKey: e.key,
                      name: e.key,
                      color: r,
                      hidden: !1,
                      otherSeriesKeys: void 0,
                      stackId: void 0,
                      grow: !!h.animateDataChanges && !h.reduceMotion,
                      restack: !1,
                      onAnimationEnd: h.onAnimationEnd,
                      onGrowEnd: h.onAnimationEnd,
                      onHoverChange: void 0,
                    },
                    e.key,
                  )
                : (0, $.jsx)(
                    oe,
                    {
                      dataKey: `values[${JSON.stringify(e.key)}]`,
                      fill: r,
                      isAnimationActive: !1,
                      name: e.key,
                      radius: [8, 8, 0, 0],
                    },
                    e.key,
                  )
              : (0, $.jsx)(
                  ue,
                  {
                    className: n(
                      !h.reduceMotion &&
                        `transition-opacity duration-basic ease-basic motion-reduce:transition-none`,
                      P?.has(e.key) && `pointer-events-none opacity-0`,
                    ),
                    activeDot: !1,
                    animationDuration:
                      b && (v === `reactions` || v === `percent`) ? 300 : 200,
                    animationEasing: `ease-out`,
                    animationInterpolateFn: ze,
                    animationMatchBy: we,
                    dataKey: (t) => X(t, e.key),
                    dot: !1,
                    isAnimationActive:
                      !h.reduceMotion &&
                      !!h.animateDataChanges &&
                      (m === `workspace` || O == null),
                    name: e.key,
                    onAnimationEnd: h.onAnimationEnd,
                    onMouseEnter: () => {
                      T(e.key);
                    },
                    onMouseLeave: () => {
                      T(null);
                    },
                    shape: { visibleLength: null },
                    stroke: r,
                    strokeLinecap: `round`,
                    strokeLinejoin: `round`,
                    strokeWidth: 2,
                    type: `linear`,
                  },
                  v === `turns` ? t : e.key,
                );
          })),
      (t[2] = r),
      (t[3] = w),
      (t[4] = i),
      (t[5] = N),
      (t[6] = o),
      (t[7] = s),
      (t[8] = b),
      (t[9] = l),
      (t[10] = u),
      (t[11] = F),
      (t[12] = d),
      (t[13] = x),
      (t[14] = S),
      (t[15] = E),
      (t[16] = f),
      (t[17] = m),
      (t[18] = O),
      (t[19] = h),
      (t[20] = A),
      (t[21] = g),
      (t[22] = _),
      (t[23] = v),
      (t[24] = y),
      (t[25] = I),
      (t[26] = le),
      (t[27] = de),
      (t[28] = pe),
      (t[29] = L),
      (t[30] = R),
      (t[31] = me),
      (t[32] = he),
      (t[33] = ge),
      (t[34] = ve),
      (t[35] = ye),
      (t[36] = Se),
      (t[37] = z),
      (t[38] = Ee),
      (t[39] = Ae),
      (t[40] = je),
      (t[41] = Me),
      (t[42] = Fe),
      (t[43] = Le),
      (t[44] = B),
      (t[45] = Be),
      (t[46] = Ve),
      (t[47] = He),
      (t[48] = V),
      (t[49] = H),
      (t[50] = We),
      (t[51] = Ge),
      (t[52] = U),
      (t[53] = Ke),
      (t[54] = W),
      (t[55] = G),
      (t[56] = K),
      (t[57] = qe),
      (t[58] = Je),
      (t[59] = Ye),
      (t[60] = Xe),
      (t[61] = q),
      (t[62] = Ze),
      (t[63] = Qe),
      (t[64] = J),
      (t[65] = Y));
  } else
    ((I = t[25]),
      (le = t[26]),
      (de = t[27]),
      (pe = t[28]),
      (L = t[29]),
      (R = t[30]),
      (me = t[31]),
      (he = t[32]),
      (ge = t[33]),
      (ve = t[34]),
      (ye = t[35]),
      (Se = t[36]),
      (z = t[37]),
      (Ee = t[38]),
      (Ae = t[39]),
      (je = t[40]),
      (Me = t[41]),
      (Fe = t[42]),
      (Le = t[43]),
      (B = t[44]),
      (Be = t[45]),
      (Ve = t[46]),
      (He = t[47]),
      (V = t[48]),
      (H = t[49]),
      (We = t[50]),
      (Ge = t[51]),
      (U = t[52]),
      (Ke = t[53]),
      (W = t[54]),
      (G = t[55]),
      (K = t[56]),
      (qe = t[57]),
      (Je = t[58]),
      (Ye = t[59]),
      (Xe = t[60]),
      (q = t[61]),
      (Ze = t[62]),
      (Qe = t[63]),
      (J = t[64]),
      (Y = t[65]));
  let et;
  t[108] !== l?.data || t[109] !== pe || t[110] !== O || t[111] !== Y
    ? ((et = Y
        ? (0, $.jsx)(Pe, { data: l?.data, pointer: O, series: pe })
        : null),
      (t[108] = l?.data),
      (t[109] = pe),
      (t[110] = O),
      (t[111] = Y),
      (t[112] = et))
    : (et = t[112]);
  let X;
  t[113] !== I ||
  t[114] !== L ||
  t[115] !== R ||
  t[116] !== me ||
  t[117] !== he ||
  t[118] !== ge ||
  t[119] !== ve ||
  t[120] !== H ||
  t[121] !== et ||
  t[122] !== Ye ||
  t[123] !== Xe ||
  t[124] !== q ||
  t[125] !== Ze ||
  t[126] !== Qe ||
  t[127] !== J
    ? ((X = (0, $.jsxs)(I, {
        "aria-label": H,
        barCategoryGap: Ye,
        data: Xe,
        margin: q,
        maxBarSize: Ze,
        onMouseDown: Qe,
        onMouseLeave: J,
        onMouseMove: L,
        children: [R, me, he, ge, ve, et],
      })),
      (t[113] = I),
      (t[114] = L),
      (t[115] = R),
      (t[116] = me),
      (t[117] = he),
      (t[118] = ge),
      (t[119] = ve),
      (t[120] = H),
      (t[121] = et),
      (t[122] = Ye),
      (t[123] = Xe),
      (t[124] = q),
      (t[125] = Ze),
      (t[126] = Qe),
      (t[127] = J),
      (t[128] = X))
    : (X = t[128]);
  let Z;
  t[129] !== le ||
  t[130] !== ye ||
  t[131] !== Se ||
  t[132] !== z ||
  t[133] !== Ee ||
  t[134] !== Ae ||
  t[135] !== X
    ? ((Z = (0, $.jsx)(le, {
        consumerAnalytics: ye,
        isTooltipDismissed: Se,
        onResetHover: z,
        onTooltipDismissedChange: Ee,
        scope: Ae,
        children: X,
      })),
      (t[129] = le),
      (t[130] = ye),
      (t[131] = Se),
      (t[132] = z),
      (t[133] = Ee),
      (t[134] = Ae),
      (t[135] = X),
      (t[136] = Z))
    : (Z = t[136]);
  let rt;
  return (
    t[137] !== de ||
    t[138] !== je ||
    t[139] !== Me ||
    t[140] !== Fe ||
    t[141] !== Le ||
    t[142] !== B ||
    t[143] !== Be ||
    t[144] !== Ve ||
    t[145] !== He ||
    t[146] !== V ||
    t[147] !== We ||
    t[148] !== Ge ||
    t[149] !== U ||
    t[150] !== Ke ||
    t[151] !== W ||
    t[152] !== G ||
    t[153] !== K ||
    t[154] !== qe ||
    t[155] !== Je ||
    t[156] !== Z
      ? ((rt = (0, $.jsx)(de, {
          analyticsChart: je,
          consumerAnalytics: Me,
          actions: Fe,
          activeSeriesKey: Le,
          emptyMessage: B,
          hasData: Be,
          hideTotal: Ve,
          preservePopulatedCardLayout: He,
          onChangeSeriesIsolation: V,
          onToggleSeries: We,
          scope: Ge,
          hiddenSeriesKeys: U,
          series: Ke,
          singleSelection: W,
          status: G,
          title: K,
          total: qe,
          totalLabel: Je,
          children: Z,
        })),
        (t[137] = de),
        (t[138] = je),
        (t[139] = Me),
        (t[140] = Fe),
        (t[141] = Le),
        (t[142] = B),
        (t[143] = Be),
        (t[144] = Ve),
        (t[145] = He),
        (t[146] = V),
        (t[147] = We),
        (t[148] = Ge),
        (t[149] = U),
        (t[150] = Ke),
        (t[151] = W),
        (t[152] = G),
        (t[153] = K),
        (t[154] = qe),
        (t[155] = Je),
        (t[156] = Z),
        (t[157] = rt))
      : (rt = t[157]),
    rt
  );
}
function mt(e, t) {
  t.preventDefault();
}
function ht(e, t, n, r, i) {
  let a = e?.series
    .map((e, t) =>
      r
        ? { ...e, color: !i && t === 1 ? `var(--color-chart-orange)` : xt[t] }
        : { ...e, color: i ? fe[t % fe.length] : void 0 },
    )
    .filter(({ key: t }) => !i || e.data.some((e) => (e.values[t] ?? 0) !== 0));
  if (t === `workspace` && n === `uses`)
    return { visibleSeries: a?.slice(0, 6), groupedToolSeries: [] };
  if (t === `workspace` && n === `calls`)
    return { visibleSeries: a?.slice(0, 8), groupedToolSeries: [] };
  if (
    t !== `workspace` &&
    (n === `calls` || n === `uses`) &&
    a != null &&
    a.length > 3
  ) {
    let e = a
        .filter(({ key: e }) => e !== `other` && e !== `__other_usage_series__`)
        .slice(0, 3),
      t = a.filter(({ key: t }) => !e.some((e) => e.key === t));
    return {
      groupedToolSeries: t,
      visibleSeries: [
        ...e,
        {
          color: i ? Fe(e) : void 0,
          key: Ae,
          name: `Other`,
          total: t.reduce((e, t) => e + t.total, 0),
        },
      ],
    };
  }
  return { visibleSeries: a, groupedToolSeries: [] };
}
function gt(e, t, n, r, i) {
  return t === `turns` && n === `surface`
    ? i.formatMessage(
        {
          id: `settings.usage.billing.turns.surface`,
          defaultMessage: `{surface, select, desktop {Desktop} cli {CLI} vscode {Extension} web {Codex Cloud} workWeb {Work Web} mobile {Mobile} codeReview {Code review} other {Other}}`,
          description: `Short product surface label shown in a Consumer or Business user's Codex turns chart. Identifies Desktop, CLI, the IDE extension, Codex Cloud, ChatGPT Work Web, Mobile, Code review, or Other; Codex Cloud and Work Web are distinct web surfaces.`,
        },
        { surface: e.key },
      )
    : t === `lines`
      ? i.formatMessage({
          id: `settings.usage.billing.linesOfCode.series`,
          defaultMessage: `Lines of code`,
          description: `Legend or tooltip label for lines of code added through Codex`,
        })
      : (e.key === `other` || e.name === `Other`) && !r
        ? i.formatMessage({
            id: `settings.usage.billing.activity.other`,
            defaultMessage: `Other`,
            description: `Label for aggregated plugin or skill activity outside the most-used tools`,
          })
        : t === `uses`
          ? je(e.name)
          : e.name;
}
function _t(e, t, n, r, i) {
  return (
    e ??
    (t === `calls`
      ? n === `workspace` || i
        ? r.formatMessage({
            id: `settings.usage.billing.plugins.chartLabel`,
            defaultMessage: `Plugins called`,
            description: `Accessible label for the Consumer or enterprise plugin activity chart`,
          })
        : r.formatMessage({
            id: `settings.usage.billing.plugins.personalChartLabel`,
            defaultMessage: `Plugin calls`,
            description: `Accessible label for the Consumer or Business workspace member's plugin calls chart in Codex desktop analytics settings`,
          })
      : t === `uses`
        ? r.formatMessage({
            id: `settings.usage.billing.skills.chartLabel`,
            defaultMessage: `Skills used`,
            description: `Accessible label for the enterprise skill activity chart`,
          })
        : t === `turns` && i
          ? r.formatMessage({
              id: `settings.usage.billing.messages.chartLabel`,
              defaultMessage: `Messages`,
              description: `Accessible label for the Consumer message count chart`,
            })
          : r.formatMessage(
              {
                id: `settings.usage.billing.activity.chartLabel`,
                defaultMessage: `{unit, select, turns {Turns} lines {Lines of code} other {Usage}}`,
                description: `Accessible label for a chart showing conversation turns or lines of code added`,
              },
              { unit: t },
            ))
  );
}
var vt, yt, $, bt, xt;
function St() {
  return (St = e(() => {
    ((vt = h()),
      l(),
      (yt = d()),
      s(),
      V(),
      P(),
      F(),
      I(),
      ae(),
      A(),
      le(),
      N(),
      w(),
      j(),
      pe(),
      r(),
      de(),
      ve(),
      me(),
      Z(),
      Me(),
      z(),
      Ee(),
      ft(),
      ($ = f()),
      (bt = 31),
      (xt = [
        `var(--color-chart-red)`,
        `var(--color-chart-yellow)`,
        `var(--color-chart-blue)`,
        `var(--color-text-tertiary)`,
      ]));
  }))();
}
export {
  V as _,
  tt as a,
  $e as c,
  U as d,
  Ke as f,
  Ue as g,
  Je as h,
  ft as i,
  Z as l,
  We as m,
  St as n,
  nt as o,
  H as p,
  it as r,
  rt as s,
  pt as t,
  Ge as u,
};
//# sourceMappingURL=activity-chart-5732e61aa408.js.map
