import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as n,
  BE as r,
  Ey as i,
  FG as a,
  GJt as o,
  Gx as s,
  Hcn as c,
  KJt as l,
  ME as u,
  Nin as d,
  Oin as f,
  PE as p,
  PG as m,
  QT as h,
  Rin as g,
  Ty as _,
  Ucn as v,
  Ux as y,
  XT as b,
  ZRt as x,
  cfn as S,
  eln as C,
  f7t as w,
  m7t as T,
  mkt as ee,
  sfn as E,
  tkt as te,
  win as ne,
  y7t as D,
  zE as re,
} from "./app-shared-122c56612a72.js";
import {
  $d as ie,
  B0t as O,
  EPt as ae,
  GPt as k,
  TPt as A,
  a3t as j,
  d3t as oe,
  ef as se,
  f3t as M,
  l3t as N,
  o3t as ce,
  p8t as le,
  pin as P,
  q0t as F,
  u3t as I,
} from "./app-initial-69cd8dbddec5.js";
import { m as ue, p as L } from "./chartLayoutContext-85a04a96d3ad.js";
import {
  F as de,
  I as fe,
  M as pe,
  O as me,
  P as he,
  Y as ge,
  a as _e,
  bt as ve,
  cn as ye,
  en as be,
  o as R,
  q as xe,
  r as Se,
  sn as Ce,
  tn as we,
  yt as Te,
} from "./CartesianChart-d350b184fff1.js";
import { a as Ee, r as z } from "./visualization-theme-5e6eb0bf8790.js";
function De(e, t, n = !1) {
  let r = Math.abs(e);
  return t.formatNumber(e, {
    style: `currency`,
    currency: `USD`,
    notation: n ? `compact` : `standard`,
    minimumFractionDigits: n && r >= 1e3 ? 0 : 2,
    maximumFractionDigits: 2,
    maximumSignificantDigits: r > 0 && r < 0.01 ? 3 : void 0,
  });
}
function Oe() {
  return (Oe = e(() => {}))();
}
function ke(e) {
  let t = (0, H.c)(29),
    {
      hideValues: n,
      orientation: r,
      ticks: i,
      maximumValue: a,
      minimumValue: o,
      showPercentageUnit: s,
      unit: c,
    } = e,
    l = n !== void 0 && n,
    u = r === void 0 ? `left` : r,
    d = o === void 0 ? 0 : o,
    f = s === void 0 || s,
    p = g(),
    m = d,
    h = a;
  if (f && c === `percent`) h = 100;
  else if (a != null && (d !== 0 || a !== 0)) {
    let e;
    if (t[0] !== l || t[1] !== a || t[2] !== d || t[3] !== c) {
      let n = Ce([d, a], 4, c === `credits` || c === `usd` || l);
      ((m = n[0] ?? d),
        (e = n.at(-1) ?? a),
        (t[0] = l),
        (t[1] = a),
        (t[2] = d),
        (t[3] = c),
        (t[4] = e),
        (t[5] = m));
    } else ((e = t[4]), (m = t[5]));
    h = e;
  }
  let _ = c === `credits` || c === `usd` || l,
    v;
  t[6] !== h || t[7] !== m
    ? ((v = h == null ? void 0 : [m, h]), (t[6] = h), (t[7] = m), (t[8] = v))
    : (v = t[8]);
  let y;
  t[9] === u
    ? (y = t[10])
    : ((y = {
        className: `text-xs`,
        fill: `var(--color-text-secondary)`,
        textAnchor: `start`,
        ...(u === `left` ? { x: 0 } : {}),
      }),
      (t[9] = u),
      (t[10] = y));
  let b;
  t[11] !== f || t[12] !== i || t[13] !== c
    ? ((b =
        i ??
        (f && c === `percent`
          ? [0, 33.333333333333336, 66.66666666666667, 100]
          : void 0)),
      (t[11] = f),
      (t[12] = i),
      (t[13] = c),
      (t[14] = b))
    : (b = t[14]);
  let x;
  t[15] !== l || t[16] !== p || t[17] !== f || t[18] !== c
    ? ((x = (e) =>
        l
          ? ``
          : f && c === `percent`
            ? p.formatNumber(e / 100, {
                maximumFractionDigits: 0,
                style: `percent`,
              })
            : c === `usd`
              ? De(e, p, !0)
              : p.formatNumber(e, {
                  maximumFractionDigits: e < 1 ? 2 : 1,
                  notation: `compact`,
                })),
      (t[15] = l),
      (t[16] = p),
      (t[17] = f),
      (t[18] = c),
      (t[19] = x))
    : (x = t[19]);
  let S = l ? 0 : 56,
    C;
  return (
    t[20] !== l ||
    t[21] !== u ||
    t[22] !== S ||
    t[23] !== _ ||
    t[24] !== v ||
    t[25] !== y ||
    t[26] !== b ||
    t[27] !== x
      ? ((C = (0, U.jsx)(_e, {
          orientation: u,
          allowDecimals: _,
          axisLine: !1,
          hide: l,
          domain: v,
          interval: 0,
          tick: y,
          tickCount: 4,
          ticks: b,
          tickFormatter: x,
          tickLine: !1,
          width: S,
        })),
        (t[20] = l),
        (t[21] = u),
        (t[22] = S),
        (t[23] = _),
        (t[24] = v),
        (t[25] = y),
        (t[26] = b),
        (t[27] = x),
        (t[28] = C))
      : (C = t[28]),
    C
  );
}
function B(e) {
  let t = (0, H.c)(9),
    {
      centerLabels: n,
      index: r,
      payload: i,
      tickFormatter: a,
      visibleTicksCount: o,
      x: s,
      y: c,
    } = e,
    l = n !== void 0 && n,
    u = `middle`;
  !l && r === 0 ? (u = `start`) : !l && r === o - 1 && (u = `end`);
  let d;
  t[0] !== r || t[1] !== i.value || t[2] !== a
    ? ((d = a == null ? i.value : a(i.value, r)),
      (t[0] = r),
      (t[1] = i.value),
      (t[2] = a),
      (t[3] = d))
    : (d = t[3]);
  let f;
  return (
    t[4] !== d || t[5] !== u || t[6] !== s || t[7] !== c
      ? ((f = (0, U.jsx)(`text`, {
          className: `text-xs`,
          dy: 12,
          fill: `var(--color-text-secondary)`,
          textAnchor: u,
          x: s,
          y: c,
          children: d,
        })),
        (t[4] = d),
        (t[5] = u),
        (t[6] = s),
        (t[7] = c),
        (t[8] = f))
      : (f = t[8]),
    f
  );
}
function V(e) {
  let t = (0, H.c)(6),
    { height: n, points: r, width: i, x: a, y: o } = e,
    s = r?.[0],
    c;
  t[0] === r ? (c = t[1]) : ((c = r?.at(-1)), (t[0] = r), (t[1] = c));
  let l = c,
    u,
    d,
    f;
  if (s != null && l != null) ((u = s.x), (d = s.y), (f = l.y));
  else if (a != null && o != null && i != null && n != null)
    ((u = a + i / 2), (d = o), (f = o + n));
  else return null;
  let p;
  return (
    t[2] !== f || t[3] !== d || t[4] !== u
      ? ((p = (0, U.jsx)(`line`, {
          x1: u,
          x2: u,
          y1: d,
          y2: f,
          pointerEvents: `none`,
          stroke: `var(--color-border-strong)`,
        })),
        (t[2] = f),
        (t[3] = d),
        (t[4] = u),
        (t[5] = p))
      : (p = t[5]),
    p
  );
}
var H, U;
function W() {
  return (W = e(() => {
    ((H = E()), f(), ye(), R(), (U = C()));
  }))();
}
function Ae(e, t, n) {
  G(
    e,
    t,
    N.CHATGPT_CODEX_USAGE_ANALYTICS_ACTION_DATE_RANGE_CHANGED,
    n === 7
      ? M.CHATGPT_CODEX_USAGE_ANALYTICS_SELECTION_SEVEN_DAYS
      : M.CHATGPT_CODEX_USAGE_ANALYTICS_SELECTION_THIRTY_DAYS,
  );
}
function je(e, t, n) {
  G(
    e,
    t,
    N.CHATGPT_CODEX_USAGE_ANALYTICS_ACTION_BREAKDOWN_CHANGED,
    {
      model: M.CHATGPT_CODEX_USAGE_ANALYTICS_SELECTION_BY_MODEL,
      product: M.CHATGPT_CODEX_USAGE_ANALYTICS_SELECTION_BY_PRODUCT,
      surface: M.CHATGPT_CODEX_USAGE_ANALYTICS_SELECTION_BY_SURFACE,
    }[n],
  );
}
function Me(e, t, n) {
  G(
    e,
    t,
    N.CHATGPT_CODEX_USAGE_ANALYTICS_ACTION_SERIES_FILTER_CHANGED,
    n == null
      ? M.CHATGPT_CODEX_USAGE_ANALYTICS_SELECTION_SERIES_CLEARED
      : M.CHATGPT_CODEX_USAGE_ANALYTICS_SELECTION_SERIES_SELECTED,
  );
}
function G(e, t, r, i) {
  e != null && n(e, oe, { chart: q[t], action: r, selection: i });
}
var K, q, Ne;
function J() {
  return (J = e(() => {
    (le(),
      (K = S()),
      x(),
      (q = {
        usage_history: I.CHATGPT_CODEX_USAGE_ANALYTICS_CHART_USAGE_HISTORY,
        tokens: I.CHATGPT_CODEX_USAGE_ANALYTICS_CHART_TOKENS,
        product_activity:
          I.CHATGPT_CODEX_USAGE_ANALYTICS_CHART_PRODUCT_ACTIVITY,
        tool_activity: I.CHATGPT_CODEX_USAGE_ANALYTICS_CHART_TOOL_ACTIVITY,
        code_review_priority:
          I.CHATGPT_CODEX_USAGE_ANALYTICS_CHART_CODE_REVIEW_PRIORITY,
        code_review_reactions:
          I.CHATGPT_CODEX_USAGE_ANALYTICS_CHART_CODE_REVIEW_REACTIONS,
        code_review: I.CHATGPT_CODEX_USAGE_ANALYTICS_CHART_CODE_REVIEW,
      }),
      (Ne = (0, K.createContext)(null)));
  }))();
}
function Pe(e) {
  let t = (0, Y.c)(3),
    { usd: n } = e,
    r = n > 0 && n < 0.01 ? 6 : 2,
    i;
  return (
    t[0] !== r || t[1] !== n
      ? ((i = (0, X.jsx)(d, {
          id: `settings.usage.billing.estimatedSpend`,
          defaultMessage: `Est. {value}`,
          description: `Estimated US dollar cost for a credit usage amount`,
          values: {
            value: (0, X.jsx)(ne, {
              value: n,
              style: `currency`,
              currency: `USD`,
              minimumFractionDigits: 2,
              maximumFractionDigits: r,
            }),
          },
        })),
        (t[0] = r),
        (t[1] = n),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
var Y, X;
function Fe() {
  return (Fe = e(() => {
    ((Y = E()), f(), (X = C()));
  }))();
}
function Ie(e) {
  let t = (0, Le.c)(4),
    { color: n, index: r, variant: i } = e,
    a = i === void 0 ? `dot` : i,
    o = n ?? z[r % z.length];
  if (a === `bar`) {
    let e;
    return (
      t[0] === o
        ? (e = t[1])
        : ((e = (0, Re.jsx)(`svg`, {
            "aria-hidden": `true`,
            className: `h-10 w-1 shrink-0`,
            viewBox: `0 0 4 40`,
            children: (0, Re.jsx)(`rect`, {
              width: 4,
              height: 40,
              rx: 2,
              fill: o,
            }),
          })),
          (t[0] = o),
          (t[1] = e)),
      e
    );
  }
  let s;
  return (
    t[2] === o
      ? (s = t[3])
      : ((s = (0, Re.jsx)(`svg`, {
          "aria-hidden": `true`,
          className: `size-2.5 shrink-0`,
          viewBox: `0 0 10 10`,
          children: (0, Re.jsx)(`circle`, { cx: 5, cy: 5, fill: o, r: 5 }),
        })),
        (t[2] = o),
        (t[3] = s)),
    s
  );
}
var Le, Re;
function ze() {
  return (ze = e(() => {
    ((Le = E()), Ee(), (Re = C()));
  }))();
}
function Be(e) {
  let t = (0, Z.c)(73),
    {
      actions: n,
      analyticsChart: r,
      balanceHistory: i,
      totalDescription: a,
      activeSeriesKey: o,
      children: s,
      emptyMessage: l,
      dailyLegend: u,
      estimatedSpendUsd: f,
      fillChartHeight: p,
      hasData: m,
      hideTotal: h,
      onChangeSeriesIsolation: g,
      onHoverSeriesChange: v,
      onToggleSeries: y,
      preservePopulatedCardLayout: x,
      consumerAnalytics: S,
      scope: C,
      hiddenSeriesKeys: w,
      series: T,
      singleSelection: ee,
      status: E,
      title: te,
      total: D,
      totalLabel: re,
    } = e,
    O = i !== void 0 && i,
    ae = p !== void 0 && p,
    k = h !== void 0 && h,
    A = x !== void 0 && x,
    j = S !== void 0 && S,
    oe = ee !== void 0 && ee,
    se = (0, Xe.use)(Ne)?.scope ?? null,
    M = (0, Xe.useRef)(null),
    N = (0, Xe.useRef)(null),
    ce = (0, Xe.useRef)(null),
    le = () => {
      ((N.current = null), v?.(ce.current));
    },
    P = j && ae,
    F = P && k && te == null,
    I = E.isLoading && !m,
    ue = !!E.isUpdating,
    L = I || ue,
    de = T.length > 0 || y != null,
    fe = u != null && !m && !E.isLoading;
  if (
    (D != null || (E.isLoading && E.preserveEmptyLayout)) &&
    !m &&
    !E.isError &&
    l != null &&
    !A &&
    (!E.isLoading || E.preserveEmptyLayout)
  ) {
    let e =
        !E.reduceMotion &&
        `transition-all duration-relaxed ease-basic motion-reduce:transition-none`,
      n;
    t[0] === e
      ? (n = t[1])
      : ((n = c(`flex min-h-16 flex-col justify-center`, e)),
        (t[0] = e),
        (t[1] = n));
    let r;
    t[2] !== l || t[3] !== E.isLoading || t[4] !== E.reduceMotion
      ? ((r = E.isLoading
          ? (0, Q.jsx)(Ue, { compact: !0, reduceMotion: E.reduceMotion })
          : l),
        (t[2] = l),
        (t[3] = E.isLoading),
        (t[4] = E.reduceMotion),
        (t[5] = r))
      : (r = t[5]);
    let i;
    t[6] === r
      ? (i = t[7])
      : ((i = (0, Q.jsx)(ie, { layout: `settings-row`, children: r })),
        (t[6] = r),
        (t[7] = i));
    let a;
    return (
      t[8] !== i || t[9] !== n
        ? ((a = (0, Q.jsx)(_, {
            children: (0, Q.jsx)(`div`, { className: n, children: i }),
          })),
          (t[8] = i),
          (t[9] = n),
          (t[10] = a))
        : (a = t[10]),
      a
    );
  }
  let pe = y == null ? `span` : `button`,
    me = T.map(He),
    he = u == null ? me : (0, Ye.default)(me, Ve, `desc`),
    ge =
      u == null
        ? `flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs leading-4 text-secondary`
        : `-mx-2 grid h-25 grid-cols-2 content-start gap-x-6 gap-y-1 overflow-y-auto px-2 @lg:grid-cols-3`,
    _e = !j && `mt-2`,
    ve = !m && `min-h-4`,
    ye =
      !E.reduceMotion &&
      `transition-opacity duration-relaxed ease-basic motion-reduce:transition-none`,
    be = ue && `opacity-60`,
    R;
  t[11] !== ye || t[12] !== be || t[13] !== ge || t[14] !== _e || t[15] !== ve
    ? ((R = c(ge, _e, ve, ye, be)),
      (t[11] = ye),
      (t[12] = be),
      (t[13] = ge),
      (t[14] = _e),
      (t[15] = ve),
      (t[16] = R))
    : (R = t[16]);
  let xe = u == null ? void 0 : le,
    Se = he.map((e) => {
      let { entry: t, index: n } = e,
        i =
          T.length > 1 &&
          !w?.has(t.key) &&
          T.every((e) => e.key === t.key || w?.has(e.key)),
        a = u?.shares?.get(t.key),
        s;
      s =
        a == null
          ? (0, Q.jsx)(d, {
              id: `consumerUsage.legend.unavailableShare`,
              defaultMessage: `-`,
              description: `Placeholder when the selected day has no available usage share`,
            })
          : a > 0 && a < 0.001
            ? (0, Q.jsx)(d, {
                id: `consumerUsage.legend.belowPrecision`,
                defaultMessage: `<{threshold}`,
                description: `A positive share of usage smaller than 0.1 percent, displayed as less than the smallest shown percentage rather than zero`,
                values: {
                  threshold: (0, Q.jsx)(ne, {
                    value: 0.001,
                    style: `percent`,
                    maximumFractionDigits: 1,
                  }),
                },
              })
            : (0, Q.jsx)(ne, {
                value: a,
                style: `percent`,
                maximumFractionDigits: 1,
              });
      let l = (0, Q.jsxs)(
        pe,
        {
          className: c(
            u == null
              ? `inline-flex items-center gap-1`
              : `-mx-2 flex h-12 min-w-0 items-center gap-2.5 rounded-md px-2 text-start hover:bg-primary-ghost-hover focus-visible:bg-primary-ghost-hover`,
            y != null && `cursor-interaction`,
            o != null && o !== t.key && `opacity-40`,
            w?.has(t.key) && `opacity-50`,
          ),
          "aria-pressed":
            y == null ? void 0 : !w?.has(t.key) && (!oe || !!w?.size),
          onClick:
            y == null
              ? void 0
              : (e) => {
                  (g == null || e.detail === 0 || e.detail % 2 == 1) &&
                    ((M.current = i ? t.key : null),
                    y(t.key),
                    oe &&
                      r != null &&
                      T.length > 1 &&
                      Me(se, r, i ? null : t.key));
                },
          onDoubleClick:
            g == null
              ? void 0
              : () => {
                  let e = M.current === t.key ? null : t.key;
                  (g(e), !oe && r != null && T.length > 1 && Me(se, r, e));
                },
          onPointerEnter:
            u == null
              ? void 0
              : (e) => {
                  e.pointerType !== `touch` &&
                    ((N.current = t.key), v?.(t.key));
                },
          onPointerLeave: u == null ? void 0 : le,
          onPointerCancel: u == null ? void 0 : le,
          onFocus:
            u == null
              ? void 0
              : (e) => {
                  e.currentTarget.matches(`:focus-visible`) &&
                    ((ce.current = t.key), v?.(t.key));
                },
          onBlur:
            u == null
              ? void 0
              : () => {
                  ((ce.current = null), v?.(N.current));
                },
          type: y == null ? void 0 : `button`,
          children: [
            (0, Q.jsx)(Ie, {
              color: t.color,
              index: n,
              variant: u == null ? `dot` : `bar`,
            }),
            u == null
              ? t.name
              : (0, Q.jsxs)(`span`, {
                  className: `flex min-w-0 flex-col`,
                  children: [
                    (0, Q.jsx)(`span`, {
                      className: `truncate text-xs leading-normal font-normal text-default`,
                      children: t.name,
                    }),
                    (0, Q.jsx)(`span`, {
                      className: `text-lg leading-snug font-medium text-default tabular-nums`,
                      children: s,
                    }),
                  ],
                }),
            !j && oe && t.total != null
              ? (0, Q.jsx)(`span`, {
                  children: (0, Q.jsx)(ne, { value: t.total }),
                })
              : null,
          ],
        },
        t.key,
      );
      return u != null || (t.tooltip == null && g == null)
        ? l
        : (0, Q.jsx)(
            b,
            {
              tooltipContent: (0, Q.jsxs)(Q.Fragment, {
                children: [
                  t.tooltip,
                  g == null
                    ? null
                    : (0, Q.jsx)(`div`, {
                        children: i
                          ? (0, Q.jsx)(d, {
                              id: `settings.usage.billing.chart.legend.showAll`,
                              defaultMessage: `Double-click to show all`,
                              description: `Chart legend tooltip explaining how to restore every series after isolating one`,
                            })
                          : (0, Q.jsx)(d, {
                              id: `settings.usage.billing.chart.legend.isolate`,
                              defaultMessage: `Double-click to isolate`,
                              description: `Chart legend tooltip explaining how to show only this series`,
                            }),
                      }),
                ],
              }),
              children: l,
            },
            t.key,
          );
    }),
    Ce;
  t[17] !== R || t[18] !== xe || t[19] !== Se
    ? ((Ce = (0, Q.jsx)(`div`, { className: R, onScroll: xe, children: Se })),
      (t[17] = R),
      (t[18] = xe),
      (t[19] = Se),
      (t[20] = Ce))
    : (Ce = t[20]);
  let we = Ce,
    Te;
  t[21] !== j || t[22] !== we || t[23] !== E.reduceMotion
    ? ((Te = j
        ? (0, Q.jsx)(Je, { reduceMotion: E.reduceMotion, children: we })
        : we),
      (t[21] = j),
      (t[22] = we),
      (t[23] = E.reduceMotion),
      (t[24] = Te))
    : (Te = t[24]);
  let Ee = Te,
    z = O ? `gap-3` : `gap-2`,
    De = F ? `pt-6` : `pt-3.5`,
    Oe = !P && (!j || de ? `min-h-64` : `min-h-60`),
    ke =
      !E.reduceMotion &&
      `transition-all duration-relaxed ease-basic motion-reduce:transition-none`,
    B;
  t[25] !== z || t[26] !== De || t[27] !== Oe || t[28] !== ke
    ? ((B = c(`@container flex flex-col px-4 pb-3 select-none`, z, De, Oe, ke)),
      (t[25] = z),
      (t[26] = De),
      (t[27] = Oe),
      (t[28] = ke),
      (t[29] = B))
    : (B = t[29]);
  let V;
  t[30] !== n ||
  t[31] !== O ||
  t[32] !== f ||
  t[33] !== k ||
  t[34] !== I ||
  t[35] !== L ||
  t[36] !== C ||
  t[37] !== E.reduceMotion ||
  t[38] !== te ||
  t[39] !== D ||
  t[40] !== a ||
  t[41] !== re
    ? ((V =
        te != null || n != null || !k || re != null || L
          ? (0, Q.jsxs)(`div`, {
              className: c(`flex flex-col gap-0`, !O && `mb-2`),
              children: [
                (0, Q.jsxs)(`div`, {
                  className: `flex flex-wrap items-center justify-between gap-2`,
                  children: [
                    (0, Q.jsxs)(`span`, {
                      className: c(
                        `text-xs leading-4 text-default`,
                        L && `inline-flex items-center gap-2`,
                      ),
                      children: [
                        (0, Q.jsx)(`span`, {
                          className: c(
                            !E.reduceMotion &&
                              `transition-opacity duration-relaxed ease-basic motion-reduce:transition-none`,
                            L && `opacity-60`,
                          ),
                          children: te,
                        }),
                        L
                          ? (0, Q.jsx)(Ge, { reduceMotion: E.reduceMotion })
                          : null,
                      ],
                    }),
                    n,
                  ],
                }),
                !k || re != null
                  ? (0, Q.jsxs)(`div`, {
                      className: c(
                        `flex items-baseline gap-1`,
                        !E.reduceMotion &&
                          `transition-opacity duration-relaxed ease-basic motion-reduce:transition-none`,
                        L && `opacity-60`,
                      ),
                      children: [
                        I
                          ? (0, Q.jsx)(`div`, {
                              "aria-hidden": !0,
                              className: `h-8`,
                            })
                          : (0, Q.jsx)(`span`, {
                              className: `heading-lg font-medium text-default`,
                              children:
                                re ??
                                (D == null
                                  ? null
                                  : (0, Q.jsx)(ne, {
                                      value: D,
                                      notation:
                                        C === `workspace`
                                          ? `compact`
                                          : `standard`,
                                      maximumFractionDigits:
                                        C === `workspace` && D < 1e3 ? 0 : 1,
                                    })),
                            }),
                        f == null
                          ? null
                          : (0, Q.jsx)(`span`, {
                              className: `text-xs leading-4 text-secondary`,
                              children: (0, Q.jsx)(Pe, { usd: f }),
                            }),
                      ],
                    })
                  : null,
                a == null
                  ? null
                  : (0, Q.jsx)(`div`, {
                      className: `text-xs leading-4 text-secondary`,
                      children: a,
                    }),
              ],
            })
          : null),
      (t[30] = n),
      (t[31] = O),
      (t[32] = f),
      (t[33] = k),
      (t[34] = I),
      (t[35] = L),
      (t[36] = C),
      (t[37] = E.reduceMotion),
      (t[38] = te),
      (t[39] = D),
      (t[40] = a),
      (t[41] = re),
      (t[42] = V))
    : (V = t[42]);
  let H = u == null ? `contents` : `relative flex flex-col gap-2`,
    U = j && !fe && `relative z-10`,
    W;
  t[43] !== O ||
  t[44] !== P ||
  t[45] !== L ||
  t[46] !== F ||
  t[47] !== y ||
  t[48] !== A ||
  t[49] !== E.reduceMotion ||
  t[50] !== U
    ? ((W = c(
        U,
        P
          ? c(`shrink-0`, { "h-48": O, "h-44": !O && F, "h-36": !O && !F })
          : `flex-1`,
        A && y != null ? `min-h-36` : `min-h-24`,
        !E.reduceMotion &&
          `transition-opacity duration-relaxed ease-basic motion-reduce:transition-none`,
        L && `opacity-60`,
      )),
      (t[43] = O),
      (t[44] = P),
      (t[45] = L),
      (t[46] = F),
      (t[47] = y),
      (t[48] = A),
      (t[49] = E.reduceMotion),
      (t[50] = U),
      (t[51] = W))
    : (W = t[51]);
  let Ae = ue || void 0,
    je = fe ? `absolute inset-0` : `contents`,
    G;
  t[52] !== s || t[53] !== l || t[54] !== ae || t[55] !== m || t[56] !== E
    ? ((G = (0, Q.jsx)(qe, {
        emptyMessage: l,
        fillChartHeight: ae,
        hasData: m,
        status: E,
        children: s,
      })),
      (t[52] = s),
      (t[53] = l),
      (t[54] = ae),
      (t[55] = m),
      (t[56] = E),
      (t[57] = G))
    : (G = t[57]);
  let K;
  t[58] !== je || t[59] !== G
    ? ((K = (0, Q.jsx)(`div`, { className: je, children: G })),
      (t[58] = je),
      (t[59] = G),
      (t[60] = K))
    : (K = t[60]);
  let q;
  t[61] !== W || t[62] !== Ae || t[63] !== K
    ? ((q = (0, Q.jsx)(`div`, { className: W, "aria-busy": Ae, children: K })),
      (t[61] = W),
      (t[62] = Ae),
      (t[63] = K),
      (t[64] = q))
    : (q = t[64]);
  let J = (m && (!j || T.length > 0)) || (A && y != null) ? Ee : null,
    Y;
  t[65] !== H || t[66] !== q || t[67] !== J
    ? ((Y = (0, Q.jsxs)(`div`, { className: H, children: [q, J] })),
      (t[65] = H),
      (t[66] = q),
      (t[67] = J),
      (t[68] = Y))
    : (Y = t[68]);
  let X;
  return (
    t[69] !== B || t[70] !== V || t[71] !== Y
      ? ((X = (0, Q.jsx)(_, {
          contentOverflow: `visible`,
          children: (0, Q.jsxs)(`div`, { className: B, children: [V, Y] }),
        })),
        (t[69] = B),
        (t[70] = V),
        (t[71] = Y),
        (t[72] = X))
      : (X = t[72]),
    X
  );
}
function Ve(e) {
  let { entry: t } = e;
  return t.total ?? -1 / 0;
}
function He(e, t) {
  return { entry: e, index: t };
}
function Ue(e) {
  let t = (0, Z.c)(4),
    { compact: n, reduceMotion: r } = e,
    i = n !== void 0 && n,
    a = r !== void 0 && r;
  if (i) {
    let e;
    return (
      t[0] === a
        ? (e = t[1])
        : ((e = (0, Q.jsx)(Ge, { reduceMotion: a })), (t[0] = a), (t[1] = e)),
      e
    );
  }
  let o;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, Q.jsx)(`div`, { className: `w-11 shrink-0` })), (t[2] = o))
    : (o = t[2]);
  let s;
  return (
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((s = (0, Q.jsxs)(`div`, {
          "aria-hidden": !0,
          className: `flex h-36 gap-3`,
          children: [
            o,
            (0, Q.jsx)(`svg`, {
              className: `min-w-0 flex-1`,
              preserveAspectRatio: `none`,
              viewBox: `0 0 100 144`,
              children: [4, 43, 83, 122].map(We),
            }),
          ],
        })),
        (t[3] = s))
      : (s = t[3]),
    s
  );
}
function We(e) {
  return (0, Q.jsx)(
    `line`,
    {
      stroke: `var(--color-border-subtle)`,
      vectorEffect: `non-scaling-stroke`,
      x1: 0,
      x2: 100,
      y1: e,
      y2: e,
    },
    e,
  );
}
function Ge(e) {
  let t = (0, Z.c)(7),
    { reduceMotion: n } = e,
    r = !(n !== void 0 && n) && `motion-safe:animate-spin`,
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = c(`icon-xs text-secondary`, r)), (t[0] = r), (t[1] = i));
  let a;
  t[2] === i
    ? (a = t[3])
    : ((a = (0, Q.jsx)(re, { "aria-hidden": `true`, className: i })),
      (t[2] = i),
      (t[3] = a));
  let o;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, Q.jsx)(`span`, {
        className: `sr-only`,
        children: (0, Q.jsx)(d, {
          id: `settings.usage.billing.chart.loading`,
          defaultMessage: `Loading usage data…`,
          description: `Loading state for enterprise billing and usage charts`,
        }),
      })),
      (t[4] = o))
    : (o = t[4]);
  let s;
  return (
    t[5] === a
      ? (s = t[6])
      : ((s = (0, Q.jsxs)(`span`, {
          className: `inline-flex items-center`,
          role: `status`,
          children: [a, o],
        })),
        (t[5] = a),
        (t[6] = s)),
    s
  );
}
function Ke(e) {
  let t = (0, Z.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, Q.jsx)(`div`, {
          className: `flex h-full items-center justify-center gap-3 text-sm text-tertiary`,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function qe(e) {
  let t = (0, Z.c)(13),
    {
      children: n,
      emptyMessage: r,
      fillChartHeight: i,
      hasData: a,
      status: o,
    } = e;
  if (a) {
    let e;
    return (
      t[0] !== n || t[1] !== i
        ? ((e = i
            ? (0, Q.jsx)(`div`, { className: `absolute inset-0`, children: n })
            : n),
          (t[0] = n),
          (t[1] = i),
          (t[2] = e))
        : (e = t[2]),
      e
    );
  }
  if (o.isLoading) {
    let e;
    return (
      t[3] === o.reduceMotion
        ? (e = t[4])
        : ((e = (0, Q.jsx)(Ue, { reduceMotion: o.reduceMotion })),
          (t[3] = o.reduceMotion),
          (t[4] = e)),
      e
    );
  }
  if (o.isError) {
    let e;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(`span`, {
          children: (0, Q.jsx)(d, {
            id: `settings.usage.billing.chart.error`,
            defaultMessage: `Could not load usage data`,
            description: `Error state for enterprise billing and usage charts`,
          }),
        })),
        (t[5] = e))
      : (e = t[5]);
    let n;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, Q.jsx)(d, {
          id: `settings.usage.billing.chart.retry`,
          defaultMessage: `Retry`,
          description: `Retry button for enterprise billing and usage charts`,
        })),
        (t[6] = n))
      : (n = t[6]);
    let r;
    return (
      t[7] === o.onRetry
        ? (r = t[8])
        : ((r = (0, Q.jsxs)(Ke, {
            children: [
              e,
              (0, Q.jsx)(u, {
                color: `secondary`,
                size: `toolbar`,
                onClick: o.onRetry,
                children: n,
              }),
            ],
          })),
          (t[7] = o.onRetry),
          (t[8] = r)),
      r
    );
  }
  let s;
  t[9] === r
    ? (s = t[10])
    : ((s =
        r ??
        (0, Q.jsx)(d, {
          id: `settings.usage.billing.chart.empty`,
          defaultMessage: `No usage recorded yet`,
          description: `Empty state for enterprise billing and usage charts`,
        })),
      (t[9] = r),
      (t[10] = s));
  let c;
  return (
    t[11] === s
      ? (c = t[12])
      : ((c = (0, Q.jsx)(Ke, { children: s })), (t[11] = s), (t[12] = c)),
    c
  );
}
function Je(e) {
  let t = (0, Z.c)(12),
    { children: n, reduceMotion: r } = e,
    [i, a] = (0, Xe.useState)(null),
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (e) => {
        a(e.contentRect.height);
      }),
      (t[0] = o))
    : (o = t[0]);
  let l = s(o),
    u =
      !r &&
      `transition-all duration-relaxed ease-basic motion-reduce:transition-none`,
    d;
  t[1] === u
    ? (d = t[2])
    : ((d = c(
        `-mx-2 -mb-1 mt-1 box-content shrink-0 overflow-hidden px-2 py-1`,
        u,
      )),
      (t[1] = u),
      (t[2] = d));
  let f;
  t[3] === i
    ? (f = t[4])
    : ((f = i == null ? void 0 : { height: i }), (t[3] = i), (t[4] = f));
  let p;
  t[5] !== n || t[6] !== l
    ? ((p = (0, Q.jsx)(`div`, { ref: l, children: n })),
      (t[5] = n),
      (t[6] = l),
      (t[7] = p))
    : (p = t[7]);
  let m;
  return (
    t[8] !== d || t[9] !== f || t[10] !== p
      ? ((m = (0, Q.jsx)(`div`, { className: d, style: f, children: p })),
        (t[8] = d),
        (t[9] = f),
        (t[10] = p),
        (t[11] = m))
      : (m = t[11]),
    m
  );
}
var Z, Ye, Xe, Q;
function Ze() {
  return (Ze = e(() => {
    ((Z = E()),
      v(),
      (Ye = t(P(), 1)),
      (Xe = S()),
      f(),
      p(),
      se(),
      h(),
      r(),
      y(),
      i(),
      J(),
      Fe(),
      ze(),
      (Q = C()));
  }))();
}
function Qe(e, t, n = !1) {
  let { relativeX: r, relativeY: i } = Se(e),
    a = e.currentTarget.querySelector(`.recharts-tooltip-wrapper`),
    o = e.currentTarget.clientWidth,
    s = e.currentTarget.clientHeight,
    c = t || n ? e.currentTarget.getBoundingClientRect() : void 0,
    l = c == null || o === 0 ? 1 : c.width / o || 1,
    u = c == null || s === 0 ? l : c.height / s || 1,
    d = t ? a?.getBoundingClientRect() : void 0,
    f;
  if (n && c != null) {
    let t = 0,
      n = window.innerHeight;
    for (let r = e.currentTarget.parentElement; r != null; r = r.parentElement)
      if (getComputedStyle(r).overflowY !== `visible`) {
        let e = r.getBoundingClientRect();
        ((t = Math.max(t, e.top)), (n = Math.min(n, e.bottom)));
      }
    f = { top: (t - c.top) / u, bottom: (n - c.top) / u };
  }
  return {
    x: r,
    y: i,
    chartWidth: o,
    chartHeight: s,
    tooltipWidth: d == null ? (a?.offsetWidth ?? 0) : d.width / l,
    tooltipHeight: d == null ? (a?.offsetHeight ?? 0) : d.height / u,
    tooltipVerticalBounds: f,
    curveYBySeries: t
      ? Array.from(
          e.currentTarget.querySelectorAll(
            `.recharts-line:not(.opacity-0) .recharts-line-curve`,
          ),
          (e) => tt(e, r),
        )
      : void 0,
  };
}
function $e(e) {
  let t = e.tooltipWidth || 260,
    n = e.tooltipHeight,
    r = e.tooltipVerticalBounds?.top ?? 0,
    i =
      e.tooltipVerticalBounds?.bottom ??
      (e.chartHeight === 0 ? 1 / 0 : e.chartHeight),
    a = e.y + 12,
    o = n === 0 || a + n <= i ? a : e.y - n - 12,
    s = Math.max(r, i - n);
  return {
    x: Math.max(0, Math.min(e.x + 12, e.chartWidth - t)),
    y: Math.max(r, Math.min(o, s)),
  };
}
function et({
  data: e,
  pointer: t,
  series: n,
  xScale: r,
  yScale: i,
  yInverseScale: a,
}) {
  if (e == null || e.length === 0) return [];
  let o = e.findIndex((e) => {
    let n = r(e.date, { position: `middle` });
    return n != null && n >= t.x;
  });
  o < 0 && (o = e.length - 1);
  let s = e[Math.max(0, o - 1)],
    c = e[o];
  if (s == null || c == null) return [];
  let l = r(s.date, { position: `middle` }),
    u = r(c.date, { position: `middle` });
  if (l == null || u == null) return [];
  let d = l === u ? 0 : Math.max(0, Math.min(1, (t.x - l) / (u - l)));
  return n.flatMap((e, n) => {
    let r = e.value(s),
      o = e.value(c);
    if (!Number.isFinite(r) || !Number.isFinite(o)) return [];
    let l = r + (o - r) * d,
      u = t.curveYBySeries?.[n] ?? i(l);
    if (u == null || !Number.isFinite(u)) return [];
    let f = t.curveYBySeries == null ? void 0 : a?.(u),
      p = typeof f == `number` && Number.isFinite(f) ? f : l;
    return [{ key: e.key, name: e.name, color: e.color, value: p, y: u }];
  });
}
function tt(e, t) {
  if (
    typeof e.getTotalLength != `function` ||
    typeof e.getPointAtLength != `function`
  )
    return null;
  try {
    let n = 0,
      r = e.getTotalLength();
    if (!Number.isFinite(r) || r === 0) return null;
    let i = e.getPointAtLength(n),
      a = e.getPointAtLength(r);
    if (t <= i.x) return i.y;
    if (t >= a.x) return a.y;
    for (let i = 0; i < 11; i += 1) {
      let i = (n + r) / 2;
      e.getPointAtLength(i).x < t ? (n = i) : (r = i);
    }
    return e.getPointAtLength((n + r) / 2).y;
  } catch {
    return null;
  }
}
var nt, rt, it;
function at() {
  return (at = e(() => {
    (xe(),
      (nt = ge(`date`)),
      (rt = (e, t) => {
        let n = e?.some(
          (e) =>
            e.status !== `matched` ||
            e.prev.x !== e.next.x ||
            e.prev.width !== e.next.width,
        );
        return (
          e?.flatMap((e) => {
            if (e.status === `removed`) return [];
            let r = e.next,
              i = e.status === `added` || n ? null : e.prev,
              a = i?.y ?? r.stackedBarStart,
              o = i?.height ?? 0;
            return [
              { ...r, y: a + (r.y - a) * t, height: o + (r.height - o) * t },
            ];
          }) ?? []
        );
      }),
      (it = (e, t) => {
        let n = e?.flatMap((e) => (e.status === `added` ? [] : [e.prev])) ?? [];
        return (
          e?.flatMap((e) => {
            if (e.status === `removed`) return [];
            let r = e.next,
              i = r.x;
            if (i == null || r.y == null || n.length === 0) return [r];
            let a = n.findIndex((e) => e.x != null && e.x >= i),
              o = a === -1 ? n.length - 1 : a,
              s = n[Math.max(0, o - 1)],
              c = n[o];
            if (s.x == null || s.y == null || c.x == null || c.y == null)
              return [r];
            let l =
              c.x === s.x ? c.y : s.y + ((c.y - s.y) * (i - s.x)) / (c.x - s.x);
            return [{ ...r, y: l + (r.y - l) * t }];
          }) ?? []
        );
      }));
  }))();
}
function ot(e) {
  let t = (0, ct.c)(17),
    {
      children: n,
      isTooltipDismissed: r,
      onResetHover: i,
      onTooltipDismissedChange: a,
      consumerAnalytics: o,
      scope: s,
    } = e,
    c = o !== void 0 && o,
    l;
  t[0] !== r || t[1] !== a
    ? ((l = r ? () => a(!1) : void 0), (t[0] = r), (t[1] = a), (t[2] = l))
    : (l = t[2]);
  let u = l,
    d;
  t[3] !== i || t[4] !== a || t[5] !== s
    ? ((d =
        s === `workspace`
          ? void 0
          : () => {
              (a(!0), i());
            }),
      (t[3] = i),
      (t[4] = a),
      (t[5] = s),
      (t[6] = d))
    : (d = t[6]);
  let f = d,
    p;
  t[7] !== c || t[8] !== i || t[9] !== a || t[10] !== u
    ? ((p = c
        ? (e) => {
            if (e.key === `Escape`) {
              let t = e.currentTarget.querySelector(
                `.recharts-tooltip-wrapper`,
              );
              t?.querySelector(`[role="status"]`) != null &&
                getComputedStyle(t).visibility === `visible` &&
                (e.stopPropagation(), a(!0), i());
            } else u?.();
          }
        : u),
      (t[7] = c),
      (t[8] = i),
      (t[9] = a),
      (t[10] = u),
      (t[11] = p))
    : (p = t[11]);
  let m;
  return (
    t[12] !== n || t[13] !== f || t[14] !== u || t[15] !== p
      ? ((m = (0, lt.jsx)(L, {
          width: `100%`,
          height: `100%`,
          minHeight: 144,
          onFocusCapture: u,
          onKeyDownCapture: p,
          onMouseLeave: f,
          onMouseMoveCapture: u,
          onWheelCapture: f,
          children: n,
        })),
        (t[12] = n),
        (t[13] = f),
        (t[14] = u),
        (t[15] = p),
        (t[16] = m))
      : (m = t[16]),
    m
  );
}
function st(e) {
  let t = (0, ct.c)(29),
    { data: n, pointer: r, series: i } = e,
    a = pe(),
    o = he(),
    s = fe(),
    c = de();
  if (
    r == null ||
    a == null ||
    o == null ||
    s == null ||
    r.x < a.x ||
    r.x > a.x + a.width ||
    r.y < a.y ||
    r.y > a.y + a.height
  )
    return null;
  let l, u, d, f, p, m;
  if (
    t[0] !== n ||
    t[1] !== a.height ||
    t[2] !== a.y ||
    t[3] !== r ||
    t[4] !== i ||
    t[5] !== o ||
    t[6] !== c ||
    t[7] !== s
  ) {
    let e = et({
      data: n,
      pointer: r,
      series: i,
      xScale: o,
      yScale: s,
      yInverseScale: c,
    });
    ((l = Te), (m = be.activeDot), (u = `true`), (d = `none`));
    let h = a.y + a.height;
    t[14] !== a.y || t[15] !== r.x || t[16] !== h
      ? ((f = (0, lt.jsx)(`line`, {
          x1: r.x,
          x2: r.x,
          y1: a.y,
          y2: h,
          stroke: `var(--color-border-strong)`,
        })),
        (t[14] = a.y),
        (t[15] = r.x),
        (t[16] = h),
        (t[17] = f))
      : (f = t[17]);
    let g;
    (t[18] === r.x
      ? (g = t[19])
      : ((g = (e) =>
          (0, lt.jsx)(
            `circle`,
            {
              cx: r.x,
              cy: e.y,
              fill: e.color,
              r: 4,
              stroke: `var(--color-surface)`,
              strokeWidth: 2,
            },
            e.key,
          )),
        (t[18] = r.x),
        (t[19] = g)),
      (p = e.map(g)),
      (t[0] = n),
      (t[1] = a.height),
      (t[2] = a.y),
      (t[3] = r),
      (t[4] = i),
      (t[5] = o),
      (t[6] = c),
      (t[7] = s),
      (t[8] = l),
      (t[9] = u),
      (t[10] = d),
      (t[11] = f),
      (t[12] = p),
      (t[13] = m));
  } else
    ((l = t[8]),
      (u = t[9]),
      (d = t[10]),
      (f = t[11]),
      (p = t[12]),
      (m = t[13]));
  let h;
  t[20] !== u || t[21] !== d || t[22] !== f || t[23] !== p
    ? ((h = (0, lt.jsxs)(`g`, {
        "aria-hidden": u,
        pointerEvents: d,
        children: [f, p],
      })),
      (t[20] = u),
      (t[21] = d),
      (t[22] = f),
      (t[23] = p),
      (t[24] = h))
    : (h = t[24]);
  let g;
  return (
    t[25] !== l || t[26] !== m || t[27] !== h
      ? ((g = (0, lt.jsx)(l, { zIndex: m, children: h })),
        (t[25] = l),
        (t[26] = m),
        (t[27] = h),
        (t[28] = g))
      : (g = t[28]),
    g
  );
}
var ct, lt;
function ut() {
  return (ut = e(() => {
    ((ct = E()), we(), ue(), me(), ve(), at(), (lt = C()));
  }))();
}
function dt(e) {
  let t = e.indexOf(`: `);
  if (t === -1) return e;
  let n = e.slice(0, t),
    r = e.slice(t + 2),
    i = `${n} `;
  return (r.startsWith(i) && r.slice(i.length)) || r;
}
function ft(e) {
  return (
    [...z.slice(3), ...z.slice(0, 3)].find(
      (t) => !e.some((e) => e.color === t),
    ) ?? z[3]
  );
}
function pt(e, t) {
  return e != null &&
    t.some(({ key: t }) => e.has(t)) &&
    t.some(({ key: t }) => !e.has(t))
    ? e
    : null;
}
function mt(e, t, n, r) {
  let i = new Set([
    ...(e ?? []),
    ...[...(r ?? [])].filter((e) => !n.some((t) => t.key === e)),
  ]);
  return i.has(t)
    ? (i.delete(t), i)
    : n.some((e) => e.key !== t && !i.has(e.key))
      ? (i.add(t), i)
      : (e ?? i);
}
function ht(e, t, n) {
  let r = new Set([...(n ?? []), ...t.map((e) => e.key)]);
  return (r.delete(e), r);
}
var gt, _t;
function vt() {
  return (vt = e(() => {
    (Ee(), (gt = `__other_usage_series__`), (_t = [4, 4, 0, 0]));
  }))();
}
function yt(e) {
  let t = (0, Tt.c)(20),
    { section: n, isSelected: r, children: i } = e,
    s = T(o),
    { accountId: c, userId: l, authMethod: u, isLoading: d } = a(),
    { data: f } = F(),
    p = D(te),
    m;
  t[0] !== c ||
  t[1] !== u ||
  t[2] !== f?.id ||
  t[3] !== f?.plan_type ||
  t[4] !== p ||
  t[5] !== d ||
  t[6] !== r ||
  t[7] !== n ||
  t[8] !== l
    ? ((m = null),
      (t[0] = c),
      (t[1] = u),
      (t[2] = f?.id),
      (t[3] = f?.plan_type),
      (t[4] = p),
      (t[5] = d),
      (t[6] = r),
      (t[7] = n),
      (t[8] = l),
      (t[9] = m))
    : (m = t[9]);
  let h = m,
    g;
  t[10] !== h || t[11] !== s
    ? ((g = h == null ? null : { scope: s, identity: h }),
      (t[10] = h),
      (t[11] = s),
      (t[12] = g))
    : (g = t[12]);
  let _;
  t[13] !== h || t[14] !== n
    ? ((_ = (0, Et.jsx)(bt, { identity: h, section: n })),
      (t[13] = h),
      (t[14] = n),
      (t[15] = _))
    : (_ = t[15]);
  let v;
  return (
    t[16] !== i || t[17] !== g || t[18] !== _
      ? ((v = (0, Et.jsxs)(Ne, { value: g, children: [_, i] })),
        (t[16] = i),
        (t[17] = g),
        (t[18] = _),
        (t[19] = v))
      : (v = t[19]),
    v
  );
}
function bt(e) {
  let t = (0, Tt.c)(9),
    { identity: r, section: i } = e,
    a = T(o),
    s = (0, $.useRef)(null),
    c;
  t[0] === a
    ? (c = t[1])
    : ((c = (e) => {
        n(a, ae, { tab: e });
      }),
      (t[0] = a),
      (t[1] = c));
  let l = (0, $.useEffectEvent)(c),
    u;
  t[2] !== r || t[3] !== l || t[4] !== i
    ? ((u = () => {
        if (r == null) {
          s.current = null;
          return;
        }
        let e = JSON.stringify([r, i]);
        e !== s.current &&
          ((s.current = e),
          (i === `usage` || i === `analytics`) &&
            l(
              i === `usage`
                ? A.CHATGPT_WEB_SETTINGS_TAB_USAGE
                : A.CHATGPT_WEB_SETTINGS_TAB_ANALYTICS,
            ));
      }),
      (t[2] = r),
      (t[3] = l),
      (t[4] = i),
      (t[5] = u))
    : (u = t[5]);
  let d;
  return (
    t[6] !== r || t[7] !== i
      ? ((d = [r, i]), (t[6] = r), (t[7] = i), (t[8] = d))
      : (d = t[8]),
    (0, $.useEffect)(u, d),
    null
  );
}
function xt(e) {
  let t = (0, Tt.c)(20),
    { chart: r, queries: i } = e,
    a = (0, $.use)(Ne),
    o = a?.identity ?? null,
    s = (0, $.useRef)(null),
    c;
  t[0] === i
    ? (c = t[1])
    : ((c = i.length > 0 && i.every(wt)), (t[0] = i), (t[1] = c));
  let l = c,
    u = i.some(Ct)
      ? j.CHATGPT_CODEX_ANALYTICS_CHART_LOAD_OUTCOME_ERROR
      : j.CHATGPT_CODEX_ANALYTICS_CHART_LOAD_OUTCOME_SUCCESS,
    d;
  t[2] !== r || t[3] !== o || t[4] !== u || t[5] !== i
    ? ((d = JSON.stringify([o, r, u, i.map(St)])),
      (t[2] = r),
      (t[3] = o),
      (t[4] = u),
      (t[5] = i),
      (t[6] = d))
    : (d = t[6]);
  let f = d,
    p;
  t[7] !== a || t[8] !== r || t[9] !== u
    ? ((p = () => {
        a != null && n(a.scope, ce, { chart: q[r], outcome: u });
      }),
      (t[7] = a),
      (t[8] = r),
      (t[9] = u),
      (t[10] = p))
    : (p = t[10]);
  let m = (0, $.useEffectEvent)(p),
    h;
  t[11] !== o || t[12] !== m || t[13] !== f || t[14] !== l
    ? ((h = () => {
        o != null && l && s.current !== f && ((s.current = f), m());
      }),
      (t[11] = o),
      (t[12] = m),
      (t[13] = f),
      (t[14] = l),
      (t[15] = h))
    : (h = t[15]);
  let g;
  return (
    t[16] !== o || t[17] !== f || t[18] !== l
      ? ((g = [o, f, l]), (t[16] = o), (t[17] = f), (t[18] = l), (t[19] = g))
      : (g = t[19]),
    (0, $.useEffect)(h, g),
    null
  );
}
function St(e) {
  return [e.dataUpdatedAt, e.errorUpdatedAt];
}
function Ct(e) {
  return e.status === `error`;
}
function wt(e) {
  return e.status !== `pending` && e.fetchStatus === `idle`;
}
var Tt, $, Et;
function Dt() {
  return (Dt = e(() => {
    ((Tt = E()),
      le(),
      k(),
      w(),
      ($ = S()),
      ee(),
      m(),
      O(),
      x(),
      l(),
      J(),
      (Et = C()));
  }))();
}
export {
  je as A,
  Ze as C,
  Fe as D,
  Pe as E,
  ke as F,
  W as I,
  De as L,
  Me as M,
  B as N,
  Ne as O,
  V as P,
  Oe as R,
  Ue as S,
  ze as T,
  at as _,
  _t as a,
  nt as b,
  ht as c,
  vt as d,
  ot as f,
  $e as g,
  Qe as h,
  gt as i,
  Ae as j,
  J as k,
  dt as l,
  ut as m,
  yt as n,
  pt as o,
  st as p,
  Dt as r,
  ft as s,
  xt as t,
  mt as u,
  rt as v,
  Ie as w,
  Be as x,
  it as y,
};
//# sourceMappingURL=settings-analytics-telemetry-8d6060396cb5.js.map
