const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./dist-e185f75a4ca6.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./chart-5885cd134f19.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./i18n-8bcaa0f4a22a.js",
      "./with-selector-f51d80b6561f.js",
      "./react-redux-8835673e9568.js",
      "./helpers-ee511de65035.js",
      "./useStableCallback-882e2fbd4289.js",
      "./i18n-445539349f40.css",
      "./chart-stores-81adc4efef1b.js",
      "./bar-sizing-68556055c004.js",
      "./chart-colors-7214911051c2.js",
      "./PieChart-a3f77e92ea10.js",
      "./PieChart-42f742eeab3c.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  BS as n,
  Cet as r,
  FE as i,
  GJt as a,
  Hcn as o,
  IE as s,
  KJt as c,
  ME as l,
  Nin as u,
  Oin as d,
  PE as f,
  QT as p,
  Qun as m,
  Rin as h,
  TE as g,
  UPt as _,
  Ucn as v,
  VS as y,
  XT as b,
  YPt as x,
  _E as S,
  b6 as C,
  cC as ee,
  cfn as w,
  e8 as te,
  eln as T,
  f7t as E,
  hE as D,
  lA as O,
  m7t as ne,
  oC as k,
  pC as A,
  sA as j,
  sfn as M,
  t8 as N,
  u3 as P,
  vlt as F,
  vtt as I,
  wE as L,
  ylt as re,
} from "./app-shared-122c56612a72.js";
import {
  $o as ie,
  Fqt as R,
  Nqt as ae,
  Qo as z,
  Ss as B,
  Xo as V,
  Xwn as H,
  Zo as U,
  ca as W,
  e1t as G,
  es as K,
  la as q,
  mo as J,
  n1t as oe,
  po as Y,
  t1t as se,
  ts as ce,
  xs as le,
} from "./app-initial-69cd8dbddec5.js";
import {
  C as ue,
  F as de,
  L as fe,
  S as pe,
} from "./chatgpt-markdown-view-fb5dea5e8060.js";
import { a as me, r as he } from "./fallback-2805016279aa.js";
import { a as ge, i as _e } from "./visualization-theme-5e6eb0bf8790.js";
import {
  c as ve,
  i as ye,
  l as be,
  n as xe,
  o as Se,
  r as Ce,
  s as we,
  u as Te,
} from "./table-utils-c930678ca505.js";
import { n as Ee, t as De } from "./widget-share-button-b195d8baedae.js";
import { a as Oe, n as ke } from "./bar-sizing-68556055c004.js";
function Ae(e) {
  let t = (0, Le.c)(8),
    { chart: n, intl: r } = e,
    i,
    a,
    o;
  if (t[0] !== n || t[1] !== r) {
    o = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = Me(n, r);
      if (e.length === 0) {
        o = null;
        break bb0;
      }
      ((i = `sr-only`), (a = e.map(je)));
    }
    ((t[0] = n), (t[1] = r), (t[2] = i), (t[3] = a), (t[4] = o));
  } else ((i = t[2]), (a = t[3]), (o = t[4]));
  if (o !== Symbol.for(`react.early_return_sentinel`)) return o;
  let s;
  return (
    t[5] !== i || t[6] !== a
      ? ((s = (0, Re.jsx)(`ul`, { className: i, children: a })),
        (t[5] = i),
        (t[6] = a),
        (t[7] = s))
      : (s = t[7]),
    s
  );
}
function je(e) {
  return (0, Re.jsx)(`li`, { children: e }, e);
}
function Me(e, t) {
  return e.chartType === `pie`
    ? e.data
        .map((n) => {
          let r = Fe(n[e.valueKey]),
            i = Ie(n, e.nameKey);
          return r == null || i == null
            ? null
            : `${i}: ${Ne(r, e.series[0], t)}`;
        })
        .filter((e) => e != null)
    : e.data
        .map((n) => {
          let r = Ie(n, e.xKey);
          if (r == null) return null;
          let i = e.series
            .map((e) => {
              let r = Fe(n[e.dataKey]);
              return r == null ? null : `${e.label} ${Ne(r, e, t)}`;
            })
            .filter((e) => e != null);
          return i.length > 0 ? `${r}: ${i.join(`, `)}` : null;
        })
        .filter((e) => e != null);
}
function Ne(e, t, n) {
  let r = Pe(e, t?.valueFormat, n);
  return `${t?.valuePrefix ?? ``}${r}${t?.valueSuffix ?? ``}`;
}
function Pe(e, t, n) {
  switch (t) {
    case `integer`:
      return n.formatNumber(e, { maximumFractionDigits: 0 });
    case `raw`:
      return String(e);
    case `compact`:
    case void 0:
      return n.formatNumber(e, {
        compactDisplay: `short`,
        maximumFractionDigits: 1,
        notation: `compact`,
      });
  }
}
function Fe(e) {
  return typeof e == `number` && Number.isFinite(e) ? e : null;
}
function Ie(e, t) {
  let n = e[t];
  if (typeof n == `string`) {
    let e = n.trim();
    return e.length > 0 ? e : null;
  }
  return typeof n == `number` || typeof n == `boolean` ? String(n) : null;
}
var Le, Re;
function ze() {
  return (ze = e(() => {
    ((Le = M()), (Re = T()));
  }))();
}
function Be(e) {
  let t = (0, Ve.c)(28),
    {
      canChangeView: n,
      isReady: a,
      isDownloading: o,
      onCopyTable: s,
      onDownload: c,
      onViewChange: d,
      shareButton: f,
      view: p,
    } = e,
    m = h(),
    g;
  t[0] === m
    ? (g = t[1])
    : ((g = m.formatMessage({
        id: `chatgpt.contentReferences.chart.options`,
        defaultMessage: `Chart options`,
        description: `Accessible label and tooltip for the menu of chart, table, copy, and download actions on a ChatGPT chart`,
      })),
      (t[0] = m),
      (t[1] = g));
  let _ = g,
    v = a ? f : null,
    y;
  t[2] === o
    ? (y = t[3])
    : ((y = o
        ? (0, X.jsx)(i, { className: `icon-xs` })
        : (0, X.jsx)(D, { icon: { 16: te, 20: N } })),
      (t[2] = o),
      (t[3] = y));
  let x;
  t[4] !== _ || t[5] !== y
    ? ((x = (0, X.jsx)(l, {
        "aria-label": _,
        color: `blockAction`,
        radius: `full`,
        size: `inputIcon`,
        children: y,
      })),
      (t[4] = _),
      (t[5] = y),
      (t[6] = x))
    : (x = t[6]);
  let S;
  t[7] !== _ || t[8] !== x
    ? ((S = (0, X.jsx)(b, { side: `bottom`, tooltipContent: _, children: x })),
      (t[7] = _),
      (t[8] = x),
      (t[9] = S))
    : (S = t[9]);
  let w;
  t[10] !== n || t[11] !== o || t[12] !== d || t[13] !== p
    ? ((w = n
        ? (0, X.jsx)(ee.Item, {
            LeftIcon: p === `table` ? P : r,
            disabled: o,
            onClick: (e) => d(p === `table` ? `chart` : `table`, e.nativeEvent),
            children:
              p === `table`
                ? (0, X.jsx)(u, {
                    id: `chatgpt.contentReferences.chart.viewChart`,
                    defaultMessage: `View as chart`,
                    description: `Menu action to switch from the data table back to the visualization in a ChatGPT chart`,
                  })
                : (0, X.jsx)(u, {
                    id: `chatgpt.contentReferences.chart.viewTable`,
                    defaultMessage: `View as table`,
                    description: `Menu action to show the underlying data in a table in a ChatGPT chart`,
                  }),
          })
        : null),
      (t[10] = n),
      (t[11] = o),
      (t[12] = d),
      (t[13] = p),
      (t[14] = w))
    : (w = t[14]);
  let T;
  t[15] !== o || t[16] !== a || t[17] !== s || t[18] !== c || t[19] !== p
    ? ((T =
        p === `table`
          ? (0, X.jsx)(ee.Item, {
              LeftIcon: C,
              onClick: (e) => s(e.nativeEvent),
              children: (0, X.jsx)(u, {
                id: `chatgpt.contentReferences.chart.copyTable`,
                defaultMessage: `Copy table`,
                description: `Menu action to copy the chart's data table as tab-separated text for pasting into a spreadsheet`,
              }),
            })
          : (0, X.jsx)(ee.Item, {
              leftIconAsset: F,
              disabled: !a || o,
              onClick: (e) => c(e.nativeEvent),
              children: (0, X.jsx)(u, {
                id: `chatgpt.contentReferences.chart.download`,
                defaultMessage: `Download as image`,
                description: `Menu action to download the displayed ChatGPT chart with its title, legend, and footer as a PNG image`,
              }),
            })),
      (t[15] = o),
      (t[16] = a),
      (t[17] = s),
      (t[18] = c),
      (t[19] = p),
      (t[20] = T))
    : (T = t[20]);
  let E;
  t[21] !== S || t[22] !== w || t[23] !== T
    ? ((E = (0, X.jsxs)(k, {
        align: `end`,
        contentWidth: `xs`,
        triggerButton: S,
        children: [w, T],
      })),
      (t[21] = S),
      (t[22] = w),
      (t[23] = T),
      (t[24] = E))
    : (E = t[24]);
  let O;
  return (
    t[25] !== v || t[26] !== E
      ? ((O = (0, X.jsxs)(W, {
          "data-chart-widget-download-exclude": !0,
          children: [v, E],
        })),
        (t[25] = v),
        (t[26] = E),
        (t[27] = O))
      : (O = t[27]),
    O
  );
}
var Ve, X;
function He() {
  return (He = e(() => {
    ((Ve = M()), re(), d(), f(), A(), I(), s(), S(), p(), q(), (X = T()));
  }))();
}
async function Ue(e, t) {
  let { domToBlob: n } = await m(
    async () => {
      let { domToBlob: e } = await import(`./dist-e185f75a4ca6.js`);
      return { domToBlob: e };
    },
    __vite__mapDeps([0, 1]),
    import.meta.url,
  );
  await document.fonts.ready;
  let r = {
      backgroundColor: _e()[`--background`],
      scale: Math.min(window.devicePixelRatio || 1, 2),
      filter: (e) =>
        !(e instanceof Element) ||
        e.closest(
          `[data-chart-widget-download-exclude], .recharts-tooltip-wrapper, .recharts-tooltip-cursor, .recharts-active-dot`,
        ) == null,
    },
    i = e.getAttribute(`data-chart-widget-downloading`);
  e.setAttribute(`data-chart-widget-downloading`, `true`);
  try {
    await new Promise((e) => requestAnimationFrame(() => e()));
    let i = await n(e, r);
    H(i, We(t));
  } finally {
    i == null
      ? e.removeAttribute(`data-chart-widget-downloading`)
      : e.setAttribute(`data-chart-widget-downloading`, i);
  }
}
function We(e) {
  return `${
    (e.meta?.title?.trim() || `chart-${e.chartType}`)
      .replace(/[\\/:*?"<>|]+/g, `-`)
      .replace(/\s+/g, ` `)
      .replace(/^\.+/, ``)
      .slice(0, 80)
      .trim() || `visualization`
  }.png`;
}
function Ge() {
  return (Ge = e(() => {
    (ge(), t());
  }))();
}
function Ke(e, t, n, r) {
  let i = {
    renderer: `recharts`,
    source_format: `json_spec`,
    chart_type: t,
    action: n,
  };
  O(e).count(`web_sandbox`, `visualization.interaction.count`, i);
  let a = Je(e, i, `interaction`, r);
  window.setTimeout(() => a.finish(`success`), 1e3);
}
function qe(e, t) {
  return Je(
    e,
    { renderer: `recharts`, source_format: `json_spec`, chart_type: t },
    `render`,
  );
}
function Je(e, t, n, r) {
  let i = O(e),
    a = performance.now(),
    o = Ye(r, a),
    s = n === `interaction` ? 100 : 0,
    c = null,
    l = null,
    u = null,
    d = !1,
    f = (e) => {
      for (let t of e)
        t.entryType === `event` &&
          ((o == null && t.startTime < a - s) ||
            (o != null &&
              (Math.abs(t.startTime - o) > 50 || t.name !== r?.type)) ||
            (`interactionId` in t &&
              typeof t.interactionId == `number` &&
              t.interactionId !== 0 &&
              ((n === `interaction` &&
                ((c ??= t.interactionId), c !== t.interactionId)) ||
                ((l == null || t.duration > l.duration) && (l = t)))));
    };
  if (
    (n === `render` && i.count(`web_sandbox`, `visualization.render.start`, t),
    typeof PerformanceObserver > `u` ||
      !PerformanceObserver.supportedEntryTypes.includes(`event`))
  )
    i.count(`web_sandbox`, `visualization.${n}.inp_unavailable`, {
      ...t,
      reason: `unsupported`,
    });
  else
    try {
      ((u = new PerformanceObserver((e) => f(e.getEntries()))),
        u.observe({ type: `event`, buffered: !0, durationThreshold: 0 }));
    } catch (e) {
      u != null && (u.disconnect(), (u = null));
      let r = `unknown`;
      (e instanceof Error && (r = e.name),
        i.count(`web_sandbox`, `visualization.${n}.inp_unavailable`, {
          ...t,
          reason: r,
        }));
    }
  return {
    cancel: () => {
      ((d = !0), u?.disconnect());
    },
    finish: (e) => {
      d ||
        ((d = !0),
        u != null && (f(u.takeRecords()), u.disconnect()),
        l != null &&
          i.hist(
            `web_sandbox`,
            `visualization.${n}.inp_ms`,
            { ...t, interaction_name: l.name, outcome: e },
            Math.max(1, l.duration),
          ));
    },
  };
}
function Ye(e, t) {
  if (e == null || !Number.isFinite(e.timeStamp)) return null;
  let n =
    e.timeStamp > t + 6e4 && Number.isFinite(performance.timeOrigin)
      ? e.timeStamp - performance.timeOrigin
      : e.timeStamp;
  return n < 0 || n > t + 6e4 ? null : n;
}
function Xe() {
  return (Xe = e(() => {
    j();
  }))();
}
function Ze(e, t) {
  let n = O(e),
    r = performance.now(),
    i = { renderer: `recharts`, source_format: `json_spec` },
    a = !1,
    o = !1,
    s = null,
    c = null;
  function l() {
    (s != null && (cancelAnimationFrame(s), (s = null)),
      c?.cancel(),
      (c = null));
  }
  function u(t) {
    !a && c == null && (c = qe(e, t));
  }
  function d(e, t) {
    if (o || e == null) return;
    o = !0;
    let r = { ...i };
    (t != null && (r.chart_type = t),
      n.hist(
        `web_sandbox`,
        `visualization.payload_size_kb`,
        r,
        new TextEncoder().encode(e).byteLength / 1024,
      ));
  }
  function f(e, t) {
    a ||
      ((a = !0),
      d(t),
      n.count(`web_sandbox`, `visualization.load.failure`, {
        ...i,
        error_source: `parse`,
        error_type: e,
      }),
      n.count(`web_sandbox`, `visualization.empty_or_invalid`, {
        ...i,
        reason: e,
      }),
      n.count(`web_sandbox`, `visualization.render.outcome`, {
        ...i,
        outcome: `failure`,
      }),
      c?.finish(`failure`),
      l());
  }
  function p(e, t, r) {
    if (a) return;
    (u(t.chartType), (a = !0));
    let o = { ...i, chart_type: t.chartType };
    (d(r, t.chartType),
      n.count(`web_sandbox`, `visualization.load.failure`, {
        ...o,
        error_source: `render`,
        error_type: e.name,
      }),
      n.count(`web_sandbox`, `visualization.render.outcome`, {
        ...o,
        outcome: `failure`,
      }),
      c?.finish(`failure`),
      l());
  }
  function m(e, o) {
    if (a || s != null) return;
    u(e.chartType);
    let l = performance.now();
    s = requestAnimationFrame(() => {
      if (((s = null), a)) return;
      a = !0;
      let u = performance.now(),
        f = { ...i, chart_type: e.chartType };
      (d(o, e.chartType),
        n.hist(`web_sandbox`, `visualization.first_render_time_ms`, f, u - r),
        t != null &&
          n.hist(
            `web_sandbox`,
            `visualization.widget_ref_to_first_paint_ms`,
            f,
            u - t,
          ),
        n.hist(
          `web_sandbox`,
          `visualization.render_complete_to_first_paint_ms`,
          f,
          u - l,
        ),
        n.hist(
          `web_sandbox`,
          `visualization.dataset.row_count`,
          f,
          e.data.length,
        ),
        n.hist(`web_sandbox`, `visualization.view_count`, f, 1),
        n.count(`web_sandbox`, `visualization.render.outcome`, {
          ...f,
          outcome: `success`,
        }),
        c?.finish(`success`),
        (c = null));
    });
  }
  return {
    start: u,
    cancel: l,
    parseFailed: f,
    renderFailed: p,
    renderComplete: m,
  };
}
function Qe() {
  return (Qe = e(() => {
    (j(), Xe());
  }))();
}
function $e(e) {
  let t = (0, tt.c)(16),
    { data: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = o(B.MarkdownRoot, `box-border h-full pt-4 select-text`)),
      (t[0] = r))
    : (r = t[0]);
  let i;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, Z.jsx)(`caption`, {
        className: `sr-only`,
        children: (0, Z.jsx)(u, {
          id: `chatgpt.contentReferences.chart.tableLabel`,
          defaultMessage: `Chart data table`,
          description: `Accessible caption for the table of underlying data shown after selecting View as table in a ChatGPT chart`,
        }),
      })),
      (t[1] = i))
    : (i = t[1]);
  let a;
  t[2] === n.columns
    ? (a = t[3])
    : ((a = n.columns.map(et)), (t[2] = n.columns), (t[3] = a));
  let s;
  t[4] === a
    ? (s = t[5])
    : ((s = (0, Z.jsx)(`thead`, { children: (0, Z.jsx)(K, { children: a }) })),
      (t[4] = a),
      (t[5] = s));
  let c;
  if (t[6] !== n.columns || t[7] !== n.rows) {
    let e;
    (t[9] === n.columns
      ? (e = t[10])
      : ((e = (e, t) =>
          (0, Z.jsx)(
            K,
            {
              children: e.map((e, t) =>
                (0, Z.jsx)(U, { children: Se(e) }, n.columns[t]),
              ),
            },
            t,
          )),
        (t[9] = n.columns),
        (t[10] = e)),
      (c = n.rows.map(e)),
      (t[6] = n.columns),
      (t[7] = n.rows),
      (t[8] = c));
  } else c = t[8];
  let l;
  t[11] === c
    ? (l = t[12])
    : ((l = (0, Z.jsx)(V, { children: c })), (t[11] = c), (t[12] = l));
  let d;
  return (
    t[13] !== s || t[14] !== l
      ? ((d = (0, Z.jsx)(`div`, {
          className: r,
          children: (0, Z.jsx)(`div`, {
            className: `h-full overflow-auto`,
            children: (0, Z.jsxs)(z, { stickyHeader: !0, children: [i, s, l] }),
          }),
        })),
        (t[13] = s),
        (t[14] = l),
        (t[15] = d))
      : (d = t[15]),
    d
  );
}
function et(e) {
  return (0, Z.jsx)(ie, { scope: `col`, children: xe(e) }, e);
}
var tt, Z;
function nt() {
  return (nt = e(() => {
    ((tt = M()), v(), d(), ce(), le(), (Z = T()));
  }))();
}
var rt, it;
function at() {
  return (at = e(() => {
    ((rt = `_Root_4xkz5_2`), (it = { Root: rt }));
  }))();
}
function ot(e) {
  let t = (0, ft.c)(28),
    {
      contentReferenceIndex: n,
      initialView: r,
      isStreaming: i,
      reference: a,
      widgetRefSeenAtMs: o,
    } = e,
    s = r === void 0 ? `chart` : r,
    c = J(),
    l,
    u,
    d,
    f,
    p,
    m,
    h,
    g;
  if (
    t[0] !== n ||
    t[1] !== s ||
    t[2] !== i ||
    t[3] !== a ||
    t[4] !== c?.contentReferenceMessageStatuses ||
    t[5] !== c?.isStreaming ||
    t[6] !== o
  ) {
    g = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = de.safeParse(a);
      if (!e.success) {
        let e;
        (t[15] === a
          ? (e = t[16])
          : ((e = (0, $.jsx)(he, { reference: a })), (t[15] = a), (t[16] = e)),
          (g = e));
        break bb0;
      }
      let r = a.matched_text,
        _ = c?.contentReferenceMessageStatuses?.[n],
        v = i;
      if (v == null) {
        if (
          ((v = c?.isStreaming === !0),
          typeof r == `string` && r.startsWith(``))
        ) {
          let e;
          (t[17] !== v || t[18] !== r
            ? ((e = v && !r.endsWith(``)),
              (t[17] = v),
              (t[18] = r),
              (t[19] = e))
            : (e = t[19]),
            (v = e));
        }
        _ === `finished_successfully` && (v = !1);
      }
      ((l = lt),
        (u = e.data.data.content),
        (d = n),
        (f = s),
        (p = v === !0),
        (m = o),
        (h =
          [
            a.name,
            a.widget_name,
            a.tool,
            e.data.data.widget_type,
            e.data.data.widgetType,
          ]
            .map(ct)
            .find(st) ?? `visualization`));
    }
    ((t[0] = n),
      (t[1] = s),
      (t[2] = i),
      (t[3] = a),
      (t[4] = c?.contentReferenceMessageStatuses),
      (t[5] = c?.isStreaming),
      (t[6] = o),
      (t[7] = l),
      (t[8] = u),
      (t[9] = d),
      (t[10] = f),
      (t[11] = p),
      (t[12] = m),
      (t[13] = h),
      (t[14] = g));
  } else
    ((l = t[7]),
      (u = t[8]),
      (d = t[9]),
      (f = t[10]),
      (p = t[11]),
      (m = t[12]),
      (h = t[13]),
      (g = t[14]));
  if (g !== Symbol.for(`react.early_return_sentinel`)) return g;
  let _;
  return (
    t[20] !== l ||
    t[21] !== u ||
    t[22] !== d ||
    t[23] !== f ||
    t[24] !== p ||
    t[25] !== m ||
    t[26] !== h
      ? ((_ = (0, $.jsx)(l, {
          content: u,
          contentReferenceIndex: d,
          initialView: f,
          isStreaming: p,
          widgetRefSeenAtMs: m,
          widgetName: h,
        })),
        (t[20] = l),
        (t[21] = u),
        (t[22] = d),
        (t[23] = f),
        (t[24] = p),
        (t[25] = m),
        (t[26] = h),
        (t[27] = _))
      : (_ = t[27]),
    _
  );
}
function st(e) {
  return e != null;
}
function ct(e) {
  return Te(e)?.trim();
}
function lt(e) {
  let t = (0, ft.c)(40),
    {
      content: n,
      contentReferenceIndex: r,
      initialView: i,
      isStreaming: o,
      widgetRefSeenAtMs: s,
      widgetName: c,
    } = e,
    l = ne(a),
    u;
  t[0] !== l || t[1] !== s
    ? ((u = () => Ze(l, s)), (t[0] = l), (t[1] = s), (t[2] = u))
    : (u = t[2]);
  let [d] = (0, Q.useState)(u),
    f,
    p;
  if (t[3] !== n || t[4] !== o) {
    f = o ? null : we(n);
    let e = f?.spec;
    ((p = e == null ? null : ve(e)),
      (t[3] = n),
      (t[4] = o),
      (t[5] = f),
      (t[6] = p));
  } else ((f = t[5]), (p = t[6]));
  let m = p,
    h = f?.invalidReason,
    g;
  t[7] === n
    ? (g = t[8])
    : ((g = null),
      typeof n == `string` ? (g = n) : n != null && (g = JSON.stringify(n)),
      (t[7] = n),
      (t[8] = g));
  let _;
  t[9] !== m || t[10] !== g || t[11] !== h || t[12] !== d
    ? ((_ = () => (
        m == null ? h != null && d.parseFailed(h, g) : d.start(m.chartType),
        d.cancel
      )),
      (t[9] = m),
      (t[10] = g),
      (t[11] = h),
      (t[12] = d),
      (t[13] = _))
    : (_ = t[13]);
  let v;
  if (
    (t[14] !== m || t[15] !== g || t[16] !== h || t[17] !== d
      ? ((v = [m, g, h, d]),
        (t[14] = m),
        (t[15] = g),
        (t[16] = h),
        (t[17] = d),
        (t[18] = v))
      : (v = t[18]),
    (0, Q.useLayoutEffect)(_, v),
    o)
  ) {
    let e;
    return (
      t[19] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(pe, {})), (t[19] = e))
        : (e = t[19]),
      e
    );
  }
  if (m == null) return null;
  let y;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, $.jsx)($.Fragment, {})), (t[20] = y))
    : (y = t[20]);
  let b;
  t[21] !== m || t[22] !== g || t[23] !== d
    ? ((b = (e) => d.renderFailed(e, m, g)),
      (t[21] = m),
      (t[22] = g),
      (t[23] = d),
      (t[24] = b))
    : (b = t[24]);
  let x;
  t[25] !== m || t[26] !== g || t[27] !== d
    ? ((x = () => d.renderComplete(m, g)),
      (t[25] = m),
      (t[26] = g),
      (t[27] = d),
      (t[28] = x))
    : (x = t[28]);
  let S;
  t[29] !== m ||
  t[30] !== g ||
  t[31] !== r ||
  t[32] !== i ||
  t[33] !== x ||
  t[34] !== c
    ? ((S = (0, $.jsx)(
        ut,
        {
          chart: m,
          contentReferenceIndex: r,
          initialView: i,
          widgetName: c,
          onRenderComplete: x,
        },
        g,
      )),
      (t[29] = m),
      (t[30] = g),
      (t[31] = r),
      (t[32] = i),
      (t[33] = x),
      (t[34] = c),
      (t[35] = S))
    : (S = t[35]);
  let C;
  return (
    t[36] !== g || t[37] !== b || t[38] !== S
      ? ((C = (0, $.jsx)(ae, {
          name: `chart_widget_container`,
          fallback: y,
          resetKey: g,
          onError: b,
          children: S,
        })),
        (t[36] = g),
        (t[37] = b),
        (t[38] = S),
        (t[39] = C))
      : (C = t[39]),
    C
  );
}
function ut(e) {
  let t = (0, ft.c)(77),
    {
      chart: r,
      contentReferenceIndex: i,
      initialView: s,
      isSharePreview: c,
      onRenderComplete: l,
      widgetName: d,
    } = e,
    f = c !== void 0 && c,
    p = ne(a),
    m = h(),
    g = (0, Q.useId)(),
    _ = se(),
    v = oe(_),
    y = (0, Q.useRef)(null),
    [b, S] = (0, Q.useState)(s),
    [C, ee] = (0, Q.useState)(!1),
    [w, te] = (0, Q.useState)(!1),
    T;
  t[0] === r.data
    ? (T = t[1])
    : ((T = r.data.some(dt)), (t[0] = r.data), (t[1] = T));
  let E = T,
    D = E ? b : `chart`,
    O;
  t[2] !== r || t[3] !== D
    ? ((O = D === `table` ? Ce(r) : null), (t[2] = r), (t[3] = D), (t[4] = O))
    : (O = t[4]);
  let k = O,
    A,
    j,
    M,
    N,
    P;
  if (
    t[5] !== r.chartType ||
    t[6] !== r.layout ||
    t[7] !== r.meta?.description ||
    t[8] !== r.meta?.footer ||
    t[9] !== r.meta?.title ||
    t[10] !== m ||
    t[11] !== D
  ) {
    P = Te(r.meta?.title);
    let e = r.meta?.description,
      n;
    (t[17] === e ? (n = t[18]) : ((n = Te(e)), (t[17] = e), (t[18] = n)),
      (A = n));
    let i = r.meta?.footer,
      a;
    (t[19] === i ? (a = t[20]) : ((a = Te(i)), (t[19] = i), (t[20] = a)),
      (j = a),
      (M = `mt-2.5`),
      D === `table`
        ? (M = `mt-1`)
        : r.chartType === `pie`
          ? (M = `mt-4`)
          : r.chartType === `bar` && r.layout === `vertical` && (M = `mt-6`));
    let o = m.formatMessage({
      id: `chatgpt.contentReferences.chart.title`,
      defaultMessage: `Chart`,
      description: `Fallback title for a ChatGPT chart content reference`,
    });
    ((N = m.formatMessage(
      {
        id: `chatgpt.contentReferences.chart.ariaLabel`,
        defaultMessage: `{title} chart`,
        description: `ARIA label for a ChatGPT chart content reference`,
      },
      { title: P ?? o },
    )),
      (t[5] = r.chartType),
      (t[6] = r.layout),
      (t[7] = r.meta?.description),
      (t[8] = r.meta?.footer),
      (t[9] = r.meta?.title),
      (t[10] = m),
      (t[11] = D),
      (t[12] = A),
      (t[13] = j),
      (t[14] = M),
      (t[15] = N),
      (t[16] = P));
  } else ((A = t[12]), (j = t[13]), (M = t[14]), (N = t[15]), (P = t[16]));
  let F = N,
    I;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = o(
        it.Root,
        `group/app-widget relative my-2 h-[27rem] w-full overflow-visible text-default`,
      )),
      (t[21] = I))
    : (I = t[21]);
  let L;
  t[22] === r ? (L = t[23]) : ((L = ke(r)), (t[22] = r), (t[23] = L));
  let re = P == null ? F : void 0,
    ie = P == null ? void 0 : g,
    R;
  t[24] !== r.chartType ||
  t[25] !== A ||
  t[26] !== f ||
  t[27] !== P ||
  t[28] !== g ||
  t[29] !== D
    ? ((R =
        P != null || A != null
          ? (0, $.jsxs)(`div`, {
              className: o(
                `min-h-[4.5rem] pt-5`,
                !f &&
                  `pe-12 group-has-[[data-widget-share-button]]/app-widget:pe-24`,
                D === `chart` && (r.chartType === `pie` ? `mb-3` : `mb-5`),
              ),
              children: [
                P == null
                  ? null
                  : (0, $.jsx)(`div`, {
                      id: g,
                      className: `line-clamp-2 text-base font-semibold text-default`,
                      children: P,
                    }),
                A == null
                  ? null
                  : (0, $.jsx)(`p`, {
                      className: `mt-1 line-clamp-2 text-sm text-secondary`,
                      children: A,
                    }),
              ],
            })
          : null),
      (t[24] = r.chartType),
      (t[25] = A),
      (t[26] = f),
      (t[27] = P),
      (t[28] = g),
      (t[29] = D),
      (t[30] = R))
    : (R = t[30]);
  let ae = D === `chart` ? `visible` : `hidden`,
    z;
  t[31] === l
    ? (z = t[32])
    : ((z = () => {
        (ee(!0), l?.());
      }),
      (t[31] = l),
      (t[32] = z));
  let B;
  t[33] !== F || t[34] !== r || t[35] !== z || t[36] !== v
    ? ((B = (0, $.jsx)(pt, { ariaLabel: F, chart: r, theme: v, onReady: z })),
      (t[33] = F),
      (t[34] = r),
      (t[35] = z),
      (t[36] = v),
      (t[37] = B))
    : (B = t[37]);
  let V;
  t[38] !== r || t[39] !== m
    ? ((V = (0, $.jsx)(Ae, { chart: r, intl: m })),
      (t[38] = r),
      (t[39] = m),
      (t[40] = V))
    : (V = t[40]);
  let H;
  t[41] !== ae || t[42] !== B || t[43] !== V
    ? ((H = (0, $.jsxs)(Q.Activity, { mode: ae, children: [B, V] })),
      (t[41] = ae),
      (t[42] = B),
      (t[43] = V),
      (t[44] = H))
    : (H = t[44]);
  let U;
  t[45] === k
    ? (U = t[46])
    : ((U = k == null ? null : (0, $.jsx)($e, { data: k })),
      (t[45] = k),
      (t[46] = U));
  let W;
  t[47] !== H || t[48] !== U
    ? ((W = (0, $.jsxs)(`div`, {
        className: `min-h-0 flex-1`,
        children: [H, U],
      })),
      (t[47] = H),
      (t[48] = U),
      (t[49] = W))
    : (W = t[49]);
  let G;
  t[50] !== j || t[51] !== M
    ? ((G =
        j == null
          ? null
          : (0, $.jsx)(`p`, {
              className: o(`line-clamp-2 text-xs text-tertiary`, M),
              children: j,
            })),
      (t[50] = j),
      (t[51] = M),
      (t[52] = G))
    : (G = t[52]);
  let K;
  t[53] !== W || t[54] !== G
    ? ((K = (0, $.jsxs)(`div`, {
        className: `relative flex h-full min-h-0 w-full flex-1 flex-col`,
        children: [W, G],
      })),
      (t[53] = W),
      (t[54] = G),
      (t[55] = K))
    : (K = t[55]);
  let q;
  t[56] !== K || t[57] !== re || t[58] !== ie || t[59] !== R
    ? ((q = (0, $.jsxs)(`section`, {
        "aria-label": re,
        "aria-labelledby": ie,
        className: `group/app-block group/keyboard-or-hover flex h-full w-full flex-col overflow-visible text-default`,
        children: [R, K],
      })),
      (t[56] = K),
      (t[57] = re),
      (t[58] = ie),
      (t[59] = R),
      (t[60] = q))
    : (q = t[60]);
  let J;
  t[61] !== E ||
  t[62] !== r ||
  t[63] !== i ||
  t[64] !== w ||
  t[65] !== C ||
  t[66] !== f ||
  t[67] !== p ||
  t[68] !== k ||
  t[69] !== P ||
  t[70] !== D ||
  t[71] !== d
    ? ((J =
        !f &&
        (0, $.jsx)(Be, {
          canChangeView: E,
          isReady: C,
          isDownloading: w,
          shareButton: (0, $.jsx)(De, {
            category: `visualization`,
            contentReferenceIndex: i,
            preview: (0, $.jsx)(ut, {
              chart: r,
              contentReferenceIndex: i,
              initialView: `chart`,
              isSharePreview: !0,
              widgetName: d,
            }),
            title: P ?? null,
            widgetName: d,
          }),
          view: D,
          onViewChange: (e, t) => {
            w || (Ke(p, r.chartType, `view_change`, t), S(e));
          },
          onCopyTable: (e) => {
            k != null && (Ke(p, r.chartType, `copy`, e), n(ye(k)));
          },
          onDownload: (e) => {
            let t = y.current;
            t == null ||
              w ||
              D !== `chart` ||
              (Ke(p, r.chartType, `download`, e),
              te(!0),
              Ue(t, r)
                .catch(() => {
                  p.get(x).danger(
                    (0, $.jsx)(u, {
                      id: `chatgpt.contentReferences.chart.downloadFailed`,
                      defaultMessage: `Couldn’t download chart`,
                      description: `Error toast when exporting a ChatGPT chart to a PNG image fails; the user can try again`,
                    }),
                    {
                      errorAnalytics: {
                        toastId: `chatgpt.contentReferences.chart.downloadFailed`,
                      },
                    },
                  );
                })
                .finally(() => te(!1)));
          },
        })),
      (t[61] = E),
      (t[62] = r),
      (t[63] = i),
      (t[64] = w),
      (t[65] = C),
      (t[66] = f),
      (t[67] = p),
      (t[68] = k),
      (t[69] = P),
      (t[70] = D),
      (t[71] = d),
      (t[72] = J))
    : (J = t[72]);
  let Y;
  return (
    t[73] !== q || t[74] !== J || t[75] !== L
      ? ((Y = (0, $.jsxs)(`div`, {
          ref: y,
          className: I,
          "data-testid": `chatgpt-chart-content-reference`,
          style: L,
          children: [q, J],
        })),
        (t[73] = q),
        (t[74] = J),
        (t[75] = L),
        (t[76] = Y))
      : (Y = t[76]),
    Y
  );
}
function dt(e) {
  return Object.keys(e).length > 0;
}
var ft, Q, $, pt;
function mt() {
  return (mt = e(() => {
    ((ft = M()),
      v(),
      E(),
      (Q = w()),
      d(),
      Y(),
      Ee(),
      R(),
      L(),
      _(),
      c(),
      G(),
      y(),
      me(),
      ze(),
      He(),
      Oe(),
      Ge(),
      ue(),
      Xe(),
      be(),
      Qe(),
      fe(),
      nt(),
      at(),
      ($ = T()),
      t(),
      (pt = g(
        async () =>
          (
            await m(
              async () => {
                let { ChartWidget: e } = await import(
                  `./chart-5885cd134f19.js`
                );
                return { ChartWidget: e };
              },
              __vite__mapDeps([
                2, 1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
              ]),
              import.meta.url,
            )
          ).ChartWidget,
        { propagateLoadError: !0 },
      )));
  }))();
}
mt();
export { ot as ChatGptChartContentReference };
//# sourceMappingURL=chart-content-reference-e8ef0cd0e8ac.js.map
