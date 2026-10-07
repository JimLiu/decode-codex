const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./render-X3XFXER2-d36e860456d2.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./chunk-ZW26E7AF-c8fea83f7f61.js",
      "./src-f675cd36b3cb.js",
      "./linear-679e303fb101.js",
      "./string-963febbec52f.js",
      "./defaultLocale-1a6eeada7f42.js",
      "./init-cd6c1f803e47.js",
      "./ordinal-654830f58ee1.js",
      "./band-7f9eb19564f9.js",
      "./chunk-X3CZISLH-b6bb06b2b957.js",
      "./chunk-Y2CYZVJY-24cce454fd91.js",
      "./treemap-4d58692b5de2.js",
      "./time-547e86fe1bbc.js",
      "./nice-2b3cc20611af.js",
      "./Tableau10-232fa539940a.js",
      "./arc-a62fdff23ebe.js",
      "./path-3b8129ebc7ff.js",
      "./constant-363a14bf6d8f.js",
      "./math-de3a0e0db4e2.js",
      "./linear-51abf1a86c3b.js",
      "./line-5171f1d885cc.js",
      "./array-15adaa1bc228.js",
      "./pie-f34043ff89c8.js",
      "./step-cc59eba019a7.js",
      "./chunk-ICXQ74PX-2ec87746cbe8.js",
      "./catmullRom-b244076d0269.js",
      "./monotone-68fb4f84bd88.js",
      "./chunk-WYO6CB5R-403bc397be3c.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./dist-7639783f6492.js",
      "./noop-4d1a48b9db0c.js",
      "./ganttDiagram-NO4QXBWP-2de73b15f61b.js",
      "./mermaid.core-2c7c4719e8bc.js",
      "./chunk-VAUOI2AC-7dddaeaa53fd.js",
      "./chunk-HOUHSVGY-299a8dc88297.js",
      "./chunk-Q4XR5HBZ-83f39cb6da41.js",
      "./chunk-7BUUIJ7U-e96b99f62157.js",
      "./chunk-OGEWGWER-f5d2871a29ec.js",
      "./chunk-C7G6YPKG-7a25e25c572e.js",
      "./chunk-ZGVPDNZ5-e86d85444116.js",
      "./rough.esm-dc8b11ccd8a8.js",
      "./chunk-52WLFC77-7a6e21d81a94.js",
      "./chunk-FWX5IMBZ-af4a7bd5fb20.js",
      "./chunk-ZIRB5QZD-2e8b5796aa29.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  CEt as n,
  Cg as r,
  GJt as i,
  Hcn as a,
  Hdn as o,
  KJt as s,
  Ndn as c,
  Nin as l,
  O2 as u,
  Oin as d,
  P7t as f,
  Qun as p,
  Rdn as m,
  Rin as h,
  Ucn as g,
  _7t as ee,
  bE as _,
  cfn as te,
  eln as v,
  f7t as y,
  sfn as b,
  udn as x,
  vYt as S,
  wg as C,
  xE as ne,
  xEt as w,
  yZt as re,
} from "./app-shared-122c56612a72.js";
import { n as ie, t as ae } from "./chunk-ZW26E7AF-c8fea83f7f61.js";
import {
  BHt as oe,
  Df as se,
  Hft as ce,
  Of as le,
  Uft as ue,
  abt as de,
  rbt as fe,
  zHt as pe,
} from "./app-initial-69cd8dbddec5.js";
import { a as T, i as me } from "./visualization-theme-5e6eb0bf8790.js";
import { n as he, t as ge } from "./chart-colors-7214911051c2.js";
var E, D;
function O() {
  return (O = e(() => {
    (ie(),
      t(),
      (E = ae(
        async () =>
          await p(
            () => import(`./render-X3XFXER2-d36e860456d2.js`),
            __vite__mapDeps([
              0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
              19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33,
            ]),
            import.meta.url,
          ),
        `loader`,
      )),
      (D = [
        { name: `elk`, loader: E, algorithm: `elk.layered` },
        ...[`elk.stress`, `elk.force`, `elk.mrtree`, `elk.sporeOverlap`].map(
          (e) => ({ name: e, loader: E, algorithm: e }),
        ),
      ]));
  }))();
}
function _e(e) {
  let t = k.then(e);
  return (
    (k = t.then(
      () => void 0,
      () => void 0,
    )),
    t
  );
}
var k;
function ve() {
  return (ve = e(() => {
    k = Promise.resolve();
  }))();
}
var A;
function ye() {
  return (ye = e(() => {
    (O(),
      (A = {
        ...D[0],
        name: `chatgpt-flowchart`,
        loader: async () => {
          let e = await D[0].loader();
          return {
            async render(t, n, r, i, a) {
              for (let e of t.nodes)
                e.isGroup ||
                  ((e.shape === `diamond` ||
                    e.shape === `diam` ||
                    e.shape === `decision` ||
                    e.shape === `question`) &&
                    ((e.shape = `rect`),
                    (e.cssClasses = `${e.cssClasses ?? ``} mermaid-decision`)),
                  (e.shape === `rect` ||
                    e.shape === `squareRect` ||
                    e.shape === `proc` ||
                    e.shape === `process` ||
                    e.shape === `rectangle` ||
                    e.shape === `rounded` ||
                    e.shape === `roundedRect` ||
                    e.shape === `event`) &&
                    ((e.shape = `rect`),
                    (e.padding = 16),
                    (e.labelPaddingX = 36),
                    (e.height = Math.max(e.height ?? 0, 60))));
              await e.render(
                t,
                n,
                {
                  ...r,
                  insertEdge(e, t, ...n) {
                    let i = t.points ?? [],
                      a = i.map((e) => ({ ...e }));
                    for (let [e, n, r] of [
                      [0, 1, t.arrowTypeStart],
                      [i.length - 1, i.length - 2, t.arrowTypeEnd],
                    ]) {
                      let t = i[e],
                        o = i[n];
                      if (r !== `arrow_point` || t == null || o == null)
                        continue;
                      let s = o.x - t.x,
                        c = o.y - t.y,
                        l = Math.hypot(s, c);
                      if (l === 0) continue;
                      let u = Math.min(8, Math.max(0, l / 2 - 4));
                      a[e] = { x: t.x + (s / l) * u, y: t.y + (c / l) * u };
                    }
                    return r.insertEdge(e, { ...t, points: a }, ...n);
                  },
                  async insertEdgeLabel(e, t) {
                    let n = await r.insertEdgeLabel(e, t),
                      i = n.querySelector(`rect.background`),
                      a = n.querySelector(`text`);
                    if (t.label && i != null && a != null) {
                      let e = a.getBBox(),
                        r = Math.max(26, e.height + 8),
                        o = (r - e.height) / 2;
                      (i.setAttribute(`x`, String(e.x - 12)),
                        i.setAttribute(`y`, String(e.y - o)),
                        i.setAttribute(`width`, String(e.width + 24)),
                        i.setAttribute(`height`, String(r)),
                        i.style.removeProperty(`stroke`));
                      let s = n.getBBox();
                      ((t.width = s.width),
                        (t.height = s.height),
                        n.parentElement?.setAttribute(
                          `transform`,
                          `translate(${-s.x - s.width / 2},${-s.y - s.height / 2})`,
                        ));
                    }
                    return n;
                  },
                },
                i,
                a,
              );
              let o = 4.5 / Math.SQRT2,
                s = 4 - o;
              (n
                .selectAll(
                  `marker[id$="-pointEnd"], marker[id*="-pointEnd_"], marker[id$="-pointStart"], marker[id*="-pointStart_"]`,
                )
                .attr(`viewBox`, `-5 -5 10 10`)
                .attr(`markerWidth`, 10)
                .attr(`markerHeight`, 10)
                .attr(`refX`, 0)
                .attr(`refY`, 0)
                .selectAll(`path`)
                .style(`fill`, `none`)
                .style(`stroke-width`, `1`)
                .style(`stroke-dasharray`, `none`)
                .style(`stroke-linecap`, `round`)
                .style(`stroke-linejoin`, `round`),
                n
                  .selectAll(
                    `marker[id$="-pointEnd"] path, marker[id*="-pointEnd_"] path`,
                  )
                  .attr(`d`, `M 0 0 L 4 0 M ${s} ${-o} L 4 0 L ${s} ${o}`),
                n
                  .selectAll(
                    `marker[id$="-pointStart"] path, marker[id*="-pointStart_"] path`,
                  )
                  .attr(`d`, `M 0 0 L -4 0 M ${-s} ${-o} L -4 0 L ${-s} ${o}`));
            },
          };
        },
      }));
  }))();
}
function be(e) {
  return `
.node text {
  font-size: 14px;
  font-weight: 600;
  letter-spacing: normal;
  fill: ${e.flowchartTextColor ?? e.nodeTextColor ?? `currentColor`};
}
.edgeLabels text {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: -0.08px;
  fill: ${e.flowchartTextColor ?? e.nodeTextColor ?? `currentColor`};
}
.node tspan[font-weight="normal"],
.edgeLabels tspan[font-weight="normal"] {
  font-weight: 600;
}
.edgeLabel .label rect {
  opacity: 1;
  rx: 13px;
  ry: 13px;
  fill: ${e.flowchartEdgeLabelColor ?? e.edgeLabelBackground ?? `transparent`};
  stroke: ${e.flowchartEdgeLabelBorderColor ?? e.nodeBorder ?? `currentColor`};
  stroke-width: 1px;
}
.node rect,
.node circle,
.node ellipse,
.node polygon,
.node path {
  fill: ${e.flowchartNodeColor ?? e.mainBkg ?? `transparent`};
  stroke: ${e.flowchartNodeBorderColor ?? e.nodeBorder ?? `currentColor`};
  stroke-width: 1px;
}
.node rect {
  rx: 16px;
  ry: 16px;
}
.node.mermaid-decision .label-container {
  fill: ${e.flowchartDecisionColor ?? e.edgeLabelBackground ?? `transparent`};
  stroke: ${e.flowchartLineColor ?? e.nodeBorder ?? `currentColor`};
  stroke-dasharray: 2 2;
}
.edgePaths .flowchart-link {
  stroke: ${e.lineColor ?? e.flowchartLineColor ?? `currentColor`};
  stroke-width: 1px;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.marker {
  fill: ${e.lineColor ?? e.flowchartLineColor ?? `currentColor`};
  stroke: ${e.lineColor ?? e.flowchartLineColor ?? `currentColor`};
}
`;
}
function xe(e) {
  return !De.test(e) || !Ce(e) ? e : Ee(Te(e));
}
function Se(e) {
  return e.includes(`(`) || e.includes(`)`) || e.includes(`|`);
}
function Ce(e) {
  return e.includes(`(`) || e.includes(`)`) || e.includes(`|`);
}
function we({ match: e, nodeId: t, rawLabel: n, open: r, close: i }) {
  if (!Se(n)) return e;
  let a = n.match(/^\s*/)?.[0] ?? ``,
    o = n.match(/\s*$/)?.[0] ?? ``,
    s = n.slice(a.length, n.length - o.length);
  return !s || (s.startsWith(`"`) && s.endsWith(`"`))
    ? e
    : `${t}${r}${a}"${s.replace(/"/g, `\\"`)}"${o}${i}`;
}
function Te(e) {
  return e.replace(j, (e, t, n) =>
    we({ match: e, nodeId: t, rawLabel: n, open: `[`, close: `]` }),
  );
}
function Ee(e) {
  return e.replace(M, (e, t, n) =>
    we({ match: e, nodeId: t, rawLabel: n, open: `{`, close: `}` }),
  );
}
var De, j, M;
function N() {
  return (N = e(() => {
    ((De = /^\s*(?:flowchart|graph)\b/im),
      (j = /(\b[A-Za-z0-9_][A-Za-z0-9_.:-]*)\[([^\]\n]*)\]/g),
      (M = /(\b[A-Za-z0-9_][A-Za-z0-9_.:-]*)\{([^}\n]*)\}/g));
  }))();
}
function Oe(e, t) {
  let n = document.defaultView?.CSS;
  if (n == null) return e;
  let r = document.createElement(`template`);
  r.innerHTML = e;
  let i = r.content.querySelectorAll(
    `.node > .label-container[style*="fill"], .node > .label-container.outer-path > path[style*="fill"]`,
  );
  if (i.length === 0) return e;
  for (let e of i) {
    let r = e.style.getPropertyValue(`fill`);
    n.supports(`color`, r) &&
      (r.trim().toLowerCase() !== `transparent` &&
        e.style.setProperty(
          `fill`,
          `color-mix(in oklab, ${r} ${P}%, ${t.surfaceColor})`,
          `important`,
        ),
      e
        .closest(`.node`)
        ?.querySelectorAll(`text, tspan`)
        .forEach((e) => {
          e.style.setProperty(`fill`, t.textColor, `important`);
        }));
  }
  return r.innerHTML;
}
var P;
function F() {
  return (F = e(() => {
    P = 22;
  }))();
}
function I({ source: e, themeVariables: t, isDarkMode: n, diagramId: r }) {
  let i = ke(e);
  if (i == null) return Ve;
  let a = `${r}:${JSON.stringify(t)}:${n ? `dark` : `light`}:${i}`,
    o = z.get(a);
  if (o) return o;
  let s = _e(() =>
    Ne({ sanitizedSource: i, themeVariables: t, isDarkMode: n, diagramId: r }),
  ).catch(() => null);
  return (z.set(a, s), Me(), s);
}
function ke(e) {
  let t = !1,
    n = e.replace(Pe, (e) => {
      if (Ie.test(e)) return ((t = !0), ``);
      let n = e.match(Fe);
      if (n != null)
        try {
          let e = Re.safeParse(JSON.parse((n[1] ?? ``).replaceAll(`'`, `"`))),
            t = e.success ? e.data.themeVariables?.sequenceNumberColor : void 0;
          if (t != null)
            return `%%{init: ${JSON.stringify({ theme: `base`, themeVariables: { sequenceNumberColor: t } })}}%%`;
        } catch {}
      return ``;
    });
  return t ? null : n.replace(Le, ``).trim() || null;
}
function Ae(e) {
  for (let t of e.split(/\r?\n/)) {
    let e = t.trim();
    if (e && !e.startsWith(`%%`)) return ze.test(t);
  }
  return !1;
}
async function je({
  themeVariables: e,
  isDarkMode: t,
  hasImprovedFlowchartTheme: n,
}) {
  let r = await R();
  return (
    r.initialize({
      startOnLoad: !1,
      securityLevel: `strict`,
      suppressErrorRendering: !0,
      theme: `base`,
      themeVariables: e,
      layout: n ? A.name : `elk`,
      ...(n ? { themeCSS: be(e) } : {}),
      darkMode: t,
      fontFamily: e.fontFamily,
      htmlLabels: !1,
      flowchart: { useMaxWidth: !1 },
      sequence: { useMaxWidth: !1 },
      gantt: { useMaxWidth: !1 },
      journey: { useMaxWidth: !1 },
      class: { useMaxWidth: !1 },
      state: { useMaxWidth: !1 },
      er: { useMaxWidth: !1 },
      pie: { useMaxWidth: !1 },
      quadrantChart: { useMaxWidth: !1 },
      xyChart: { useMaxWidth: !1 },
      requirement: { useMaxWidth: !1 },
      mindmap: { useMaxWidth: !1 },
      kanban: { useMaxWidth: !1 },
      timeline: { useMaxWidth: !1 },
      gitGraph: { useMaxWidth: !1 },
      c4: { useMaxWidth: !1 },
      sankey: { useMaxWidth: !1 },
      block: { useMaxWidth: !1 },
      packet: { useMaxWidth: !1 },
      architecture: { useMaxWidth: !1 },
      radar: { useMaxWidth: !1 },
    }),
    r
  );
}
function Me() {
  for (; z.size > Be; ) {
    let e = z.keys().next().value;
    if (!e) return;
    z.delete(e);
  }
}
async function L({ mermaid: e, diagramId: t, source: n }) {
  let r = document.createElement(`div`);
  ((r.inert = !0),
    r.setAttribute(`aria-hidden`, `true`),
    (r.style.position = `fixed`),
    (r.style.inset = `0`),
    (r.style.visibility = `hidden`),
    document.body.append(r));
  try {
    await new Promise((e) => {
      let t = requestAnimationFrame(() => {
          (clearTimeout(n), setTimeout(e, 0));
        }),
        n = setTimeout(() => {
          (cancelAnimationFrame(t), e());
        }, 50);
    });
    let i =
        document.getElementById(t) == null ? t : `${t}-${crypto.randomUUID()}`,
      { svg: a } = await e.render(i, n, r);
    if (!a) throw Error(`Invalid Mermaid SVG output`);
    return a;
  } finally {
    r.remove();
  }
}
async function Ne({
  sanitizedSource: e,
  themeVariables: t,
  isDarkMode: n,
  diagramId: r,
}) {
  let i = await je({
      themeVariables: t,
      isDarkMode: n,
      hasImprovedFlowchartTheme: Ae(e),
    }),
    a;
  try {
    a = await L({ mermaid: i, diagramId: r, source: e });
  } catch (t) {
    let n = xe(e);
    if (n === e) throw t;
    try {
      a = await L({ mermaid: i, diagramId: `${r}-healed`, source: n });
    } catch {
      throw t;
    }
  }
  return n ? Oe(a, t) : a;
}
var R, Pe, Fe, Ie, Le, Re, ze, Be, z, Ve;
function B() {
  return (B = e(() => {
    (O(),
      r(),
      x(),
      ve(),
      ye(),
      N(),
      F(),
      t(),
      (R = C(async () => {
        let { default: e } = await p(
          async () => {
            let { default: e } = await import(`./mermaid.core-2c7c4719e8bc.js`);
            return { default: e };
          },
          __vite__mapDeps([
            34, 1, 29, 30, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
            18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 31, 32, 33, 35, 36, 37,
            38, 39, 40, 41, 42, 43, 44, 45,
          ]),
          import.meta.url,
        );
        return (
          e.registerLayoutLoaders(
            [...D, A].map((e) => ({
              ...e,
              loader: async () => {
                let t = await e.loader();
                return {
                  render: async (e, n, r, i, a) => {
                    let o = n.node();
                    if (o?.parentElement == null)
                      throw Error(`Missing Mermaid render container`);
                    let s = o.ownerDocument.createElement(`div`);
                    o.parentElement.append(s);
                    let c = s.attachShadow({ mode: `open` });
                    c.append(o);
                    try {
                      await t.render(
                        e,
                        n.selectAll(function () {
                          return [this];
                        }),
                        {
                          ...r,
                          insertMarkers(...e) {
                            r.insertMarkers(...e);
                            for (let e of o.querySelectorAll(`marker`))
                              s.append(e.cloneNode(!0));
                          },
                          insertEdge(...e) {
                            let t = r.insertEdge(...e);
                            for (let e of s.querySelectorAll(`marker`))
                              c.getElementById(e.id) ??
                                o.append(e.cloneNode(!0));
                            return t;
                          },
                        },
                        i,
                        a,
                      );
                    } finally {
                      (s.before(o), s.remove());
                    }
                  },
                };
              },
            })),
          ),
          e
        );
      })),
      (Pe = /%%\{[\s\S]*?\}%%/g),
      (Fe = /^%%\{\s*(?:init|initialize)\s*:\s*(\{[\s\S]*\})\s*\}%%$/i),
      (Ie = /["']?securityLevel["']?\s*:/i),
      (Le = /^\s*click\s+.*$/gim),
      (Re = m({
        theme: c(`base`).optional(),
        themeVariables: m({
          sequenceNumberColor: o().regex(
            /^#(?:[a-f0-9]{3}|(?:[a-f0-9]{2}){2,4})$/i,
          ),
        })
          .strict()
          .optional(),
      }).strict()),
      (ze = /^[\t ]*(?:flowchart|graph)\b/i),
      (Be = 50),
      (z = new Map()),
      (Ve = Promise.resolve(null)));
  }))();
}
var He;
function Ue() {
  return (Ue = e(() => {
    He = {
      blue: {
        light: {
          node: `#e5f3ff`,
          decision: `#f5faff`,
          text: `#004f99`,
          line: `#cedbe5`,
        },
        dark: {
          node: `#00284d`,
          decision: `#000e1a`,
          text: `#99ceff`,
          line: `#1a3e5f`,
        },
      },
      green: {
        light: {
          node: `#d9f4e4`,
          decision: `#edfaf2`,
          text: `#00692a`,
          line: `#c3dccd`,
          labelBorder: `#a6d3b8`,
        },
        dark: {
          node: `#003716`,
          decision: `#021c0c`,
          text: `#8cdfad`,
          line: `#1a4b2d`,
        },
      },
      yellow: {
        light: {
          node: `#fff6d9`,
          decision: `#fffbed`,
          text: `#6e5400`,
          line: `#e5ddc3`,
        },
        dark: {
          node: `#4d3b00`,
          decision: `#271d00`,
          text: `#ffe48c`,
          line: `#5f4f1a`,
        },
      },
      pink: {
        light: {
          node: `#ffe8f3`,
          decision: `#fff4f9`,
          text: `#963c67`,
          line: `#e5d1db`,
        },
        dark: {
          node: `#4d1f34`,
          decision: `#29101c`,
          text: `#ffbada`,
          line: `#5f3548`,
        },
      },
      orange: {
        light: {
          node: `#ffe7d9`,
          decision: `#fff5f0`,
          text: `#6d2e0f`,
          line: `#e5d0c3`,
        },
        dark: {
          node: `#4a2206`,
          decision: `#281105`,
          text: `#ffb790`,
          line: `#5c381f`,
        },
      },
      purple: {
        light: {
          node: `#efe5fe`,
          decision: `#f9f5fe`,
          text: `#6b3ab4`,
          line: `#d7cee5`,
        },
        dark: {
          node: `#2c184a`,
          decision: `#170c26`,
          text: `#ceb0fb`,
          line: `#412f5c`,
        },
      },
      black: {
        light: {
          node: `#f3f3f3`,
          decision: `#f9f9f9`,
          text: `#414141`,
          line: `#dbdbdb`,
          label: `#fcfcfc`,
        },
        dark: {
          node: `#181818`,
          decision: `#131313`,
          text: `#e8e8e8`,
          line: `#2f2f2f`,
        },
      },
    };
  }))();
}
function V({ chatTheme: e, isDarkMode: t }) {
  let n = me(),
    r = document.createElement(`span`);
  ((r.style.display = `none`), document.body.append(r));
  try {
    let i = [
        n[`--viz-series-1`],
        n[`--viz-series-2`],
        n[`--viz-series-3`],
        n[`--viz-series-4`],
        n[`--viz-series-5`],
        n[`--viz-series-6`],
      ],
      a = (
        e == null
          ? Array.from(
              { length: W },
              (e, t) => i[t % i.length] ?? n[`--accent-foreground`],
            )
          : ge({ chatTheme: e, isDarkMode: t, colorCount: W })
      ).map((e, t) => H(r, We(t), e)),
      o = U(r, n[`--background`]),
      s = U(r, n[`--secondary`]),
      c = U(r, n[`--foreground`]),
      l = U(r, n[`--muted-foreground`]),
      u = U(r, n[`--border`]),
      d = a[0] ?? l,
      f = a[1] ?? d,
      p = H(r, G, e == null ? n[`--accent`] : Ge(d, o, t ? 0.3 : 0.18)),
      m = H(r, K, d),
      h =
        e == null
          ? {
              node: p,
              decision: o,
              text: U(r, n[`--accent-foreground`]),
              line: m,
            }
          : He[e === "default" ? `blue` : e][t ? `dark` : `light`];
    return {
      fontFamily: n[`--font-sans`],
      fontSize: n[`--font-size-base`],
      background: `transparent`,
      surfaceColor: o,
      primaryColor: p,
      primaryTextColor: c,
      primaryBorderColor: m,
      secondaryColor: s,
      secondaryTextColor: c,
      secondaryBorderColor: f,
      tertiaryColor: s,
      tertiaryTextColor: c,
      tertiaryBorderColor: u,
      textColor: c,
      titleColor: c,
      lineColor: l,
      arrowheadColor: l,
      mainBkg: p,
      nodeBkg: p,
      nodeBorder: m,
      nodeTextColor: c,
      clusterBkg: s,
      clusterBorder: u,
      edgeLabelBackground: o,
      flowchartNodeColor: H(r, G, h.node),
      flowchartNodeBorderColor: H(
        r,
        K,
        t ? `rgba(255, 255, 255, 0.1)` : `rgba(0, 0, 0, 0.1)`,
      ),
      flowchartTextColor: h.text,
      flowchartDecisionColor: h.decision,
      flowchartLineColor: H(r, K, h.line),
      flowchartEdgeLabelColor: h.label ?? h.decision,
      flowchartEdgeLabelBorderColor: H(r, K, h.labelBorder ?? h.line),
      actorBkg: p,
      actorBorder: m,
      actorTextColor: c,
      actorLineColor: l,
      signalColor: l,
      signalTextColor: c,
      labelBoxBkgColor: o,
      labelBoxBorderColor: u,
      labelTextColor: c,
      loopTextColor: c,
      noteBkgColor: s,
      noteBorderColor: f,
      noteTextColor: c,
      sectionBkgColor: s,
      sectionBkgColor2: p,
      taskBkgColor: p,
      taskBorderColor: m,
      activeTaskBkgColor: p,
      activeTaskBorderColor: m,
      doneTaskBkgColor: s,
      doneTaskBorderColor: u,
      critBkgColor: s,
      critBorderColor: f,
      taskTextColor: c,
      taskTextOutsideColor: c,
      pieTitleTextColor: c,
      pieSectionTextColor: c,
      pieLegendTextColor: c,
      pieStrokeColor: o,
      pieStrokeWidth: `2px`,
      pieOuterStrokeColor: o,
      pieOuterStrokeWidth: `2px`,
      quadrant1TextFill: c,
      quadrant2TextFill: c,
      quadrant3TextFill: c,
      quadrant4TextFill: c,
      quadrantPointTextFill: c,
      quadrantXAxisTextFill: c,
      quadrantYAxisTextFill: c,
      quadrantTitleFill: c,
      ...Object.fromEntries(a.map((e, t) => [`cScale${t}`, e])),
      ...Object.fromEntries(a.slice(0, 8).map((e, t) => [`fillType${t}`, e])),
      ...Object.fromEntries(a.map((e, t) => [`pie${t + 1}`, e])),
      ...Object.fromEntries(a.slice(0, 8).map((e, t) => [`git${t}`, e])),
    };
  } finally {
    r.remove();
  }
}
function We(e) {
  return Ke[e] ?? `--mermaid-chart-color-${e + 1}`;
}
function H(e, t, n) {
  return U(e, `var(${t}, ${n})`, n);
}
function Ge(e, t, n) {
  let r = (e) => {
      let t = e
        .match(/[\d.]+/g)
        ?.slice(0, 3)
        .map(Number);
      return t?.length === 3 ? t : null;
    },
    i = r(e),
    a = r(t);
  if (i == null || a == null) return e;
  let o = 1 - n;
  return `rgb(${i.map((e, t) => Math.round(e * n + a[t] * o)).join(`, `)})`;
}
function U(e, t, n = t) {
  ((e.style.color = ``), (e.style.color = t));
  let r = getComputedStyle(e).color || n;
  return se(r);
}
var W, G, K, Ke;
function q() {
  return (q = e(() => {
    (le(),
      he(),
      T(),
      Ue(),
      (W = 12),
      (G = `--mermaid-node-color`),
      (K = `--mermaid-node-border-color`),
      (Ke = Array.from(
        { length: W },
        (e, t) => `--mermaid-chart-color-${t + 1}`,
      )));
  }))();
}
var J;
function Y() {
  return (Y = e(() => {
    (y(),
      S(),
      oe(),
      s(),
      n(),
      ue(),
      de(),
      q(),
      (J = f(i, ({ chatTheme: e, isDarkMode: t }, { get: n }) => {
        if (t == null) return null;
        n(pe);
        let r = ce(
          w(n, t ? re.darkChromeTheme : re.lightChromeTheme),
          t ? `dark` : `light`,
        );
        return V({
          chatTheme:
            e ?? (r.accentSource === `chatgpt` ? n(fe)?.chatTheme : void 0),
          isDarkMode: t,
        });
      })));
  }))();
}
function qe(e) {
  let t = (0, X.c)(2),
    n;
  return (
    t[0] === e
      ? (n = t[1])
      : ((n = (0, Q.jsx)(Z.Suspense, {
          fallback: null,
          children: (0, Q.jsx)(Je, { ...e }),
        })),
        (t[0] = e),
        (t[1] = n)),
    n
  );
}
function Je(e) {
  let t = (0, X.c)(28),
    {
      chatTheme: n,
      code: r,
      diagramId: i,
      errorFallback: o,
      onError: s,
      renderTheme: c,
      sizing: u,
      svgRef: d,
    } = e,
    f = u === void 0 ? `inline` : u,
    p = h(),
    m = ne(),
    g = c?.isDarkMode ?? m,
    _;
  t[0] !== n || t[1] !== g || t[2] !== c?.themeVariables
    ? ((_ =
        c?.themeVariables ??
        (n != null && g != null ? V({ chatTheme: n, isDarkMode: g }) : null)),
      (t[0] = n),
      (t[1] = g),
      (t[2] = c?.themeVariables),
      (t[3] = _))
    : (_ = t[3]);
  let te = _,
    v;
  t[4] !== n || t[5] !== g
    ? ((v = { chatTheme: n, isDarkMode: g }),
      (t[4] = n),
      (t[5] = g),
      (t[6] = v))
    : (v = t[6]);
  let y = ee(n == null && c == null ? J : te, v);
  if (g == null || y == null) return null;
  let b;
  if (t[7] !== i) {
    let e;
    (t[9] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = /[^a-zA-Z0-9_-]/g), (t[9] = e))
      : (e = t[9]),
      (b = i.replace(e, ``)),
      (t[7] = i),
      (t[8] = b));
  } else b = t[8];
  let x = `chatgpt-mermaid-${b}`,
    S;
  t[10] !== r || t[11] !== g || t[12] !== x || t[13] !== y
    ? ((S = I({ source: r, themeVariables: y, isDarkMode: g, diagramId: x })),
      (t[10] = r),
      (t[11] = g),
      (t[12] = x),
      (t[13] = y),
      (t[14] = S))
    : (S = t[14]);
  let C = (0, Z.use)(S);
  if (C == null) {
    let e;
    t[15] === s
      ? (e = t[16])
      : ((e = (e) => {
          e != null && s();
        }),
        (t[15] = s),
        (t[16] = e));
    let n =
        o == null ? `font-sans text-sm text-secondary select-none` : `w-full`,
      r;
    t[17] === o
      ? (r = t[18])
      : ((r =
          o ??
          (0, Q.jsx)(l, {
            id: `mermaidDiagram.invalidOrUnsupported`,
            defaultMessage: `Invalid or unsupported diagram`,
            description: `Error shown when generated Mermaid code cannot be parsed or its diagram type is unsupported`,
          })),
        (t[17] = o),
        (t[18] = r));
    let i;
    return (
      t[19] !== e || t[20] !== n || t[21] !== r
        ? ((i = (0, Q.jsx)(`div`, {
            ref: e,
            className: n,
            "data-mermaid-render-status": `error`,
            children: r,
          })),
          (t[19] = e),
          (t[20] = n),
          (t[21] = r),
          (t[22] = i))
        : (i = t[22]),
      i
    );
  }
  let w;
  return (
    t[23] !== p || t[24] !== f || t[25] !== C || t[26] !== d
      ? ((w = (0, Q.jsx)(`div`, {
          ref: (e) => {
            if (e == null) return;
            let t = e.ownerDocument.createElement(`template`);
            t.innerHTML = C;
            let n = t.content.querySelector(`svg`);
            if (n != null) {
              if (
                (n.setAttribute(
                  `class`,
                  a(
                    n.getAttribute(`class`),
                    `inline-block select-text`,
                    f === `fill`
                      ? `h-full w-full max-w-none`
                      : `h-auto w-auto max-w-full`,
                  ),
                ),
                f === `fill`)
              )
                ((n.style.width = ``), (n.style.maxWidth = ``));
              else {
                let e = n.viewBox.baseVal.width;
                n.style.width = e > 0 ? `${e}px` : `auto`;
              }
              return (
                n.setAttribute(`role`, `img`),
                n.setAttribute(
                  `aria-label`,
                  p.formatMessage({
                    id: `mermaidDiagram.ariaLabel`,
                    defaultMessage: `Mermaid diagram`,
                    description: `Accessible description of a Mermaid diagram generated in a ChatGPT message`,
                  }),
                ),
                e.replaceChildren(n),
                d?.(n),
                () => d?.(null)
              );
            }
          },
          className: `contents`,
          "data-mermaid-render-status": `ready`,
          dir: `ltr`,
        })),
        (t[23] = p),
        (t[24] = f),
        (t[25] = C),
        (t[26] = d),
        (t[27] = w))
      : (w = t[27]),
    w
  );
}
var X, Z, Q;
function Ye() {
  return (Ye = e(() => {
    ((X = b()), g(), y(), (Z = te()), d(), _(), B(), q(), Y(), (Q = v()));
  }))();
}
function Xe(e) {
  if (e == null) return null;
  let t = e.cloneNode(!0);
  if (!(t instanceof SVGSVGElement)) return null;
  let { width: n, height: r } = e.viewBox.baseVal;
  return (
    t.setAttribute(`xmlns`, `http://www.w3.org/2000/svg`),
    t.setAttribute(`width`, `${n}`),
    t.setAttribute(`height`, `${r}`),
    (t.style.width = `${n}px`),
    (t.style.height = `${r}px`),
    (t.style.maxWidth = `none`),
    (t.style.maxHeight = `none`),
    { src: u(new XMLSerializer().serializeToString(t)), width: n, height: r }
  );
}
async function Ze(e) {
  try {
    await document.fonts.ready;
    let t = new Image();
    ((t.src = e), await t.decode());
    let n = document.createElement(`canvas`);
    ((n.width = Math.max(1, Math.ceil(t.naturalWidth * 2))),
      (n.height = Math.max(1, Math.ceil(t.naturalHeight * 2))));
    let r = n.getContext(`2d`);
    return r == null
      ? null
      : ((r.fillStyle = me()[`--background`]),
        r.fillRect(0, 0, n.width, n.height),
        r.drawImage(t, 0, 0, n.width, n.height),
        n.toDataURL(`image/png`));
  } catch {
    return null;
  }
}
function $() {
  return ($ = e(() => {
    T();
  }))();
}
export {
  Ye as a,
  V as c,
  B as d,
  qe as i,
  q as l,
  Xe as n,
  Y as o,
  $ as r,
  J as s,
  Ze as t,
  I as u,
};
//# sourceMappingURL=image-2e0d9ab34797.js.map
