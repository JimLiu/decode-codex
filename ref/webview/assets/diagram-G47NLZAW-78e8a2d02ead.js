import { Ct as e, Gt as t, wt as n } from "./presentation-2d2953ab876c.js";
import { n as r } from "./mermaid-parser.core-9ffe5a9fb28c.js";
import { t as i } from "./ordinal-9b87408e3342.js";
import { n as a, t as o } from "./src-379c362fdf1f.js";
import { i as s } from "./chunk-ICXQ74PX-d4af8e94a853.js";
import { n as c } from "./chunk-Y2CYZVJY-ec17b93e265e.js";
import {
  D as l,
  H as u,
  K as d,
  U as f,
  a as p,
  b as m,
  c as h,
  f as g,
  v as _,
  w as v,
  y,
} from "./chunk-WYO6CB5R-99d91bb87f54.js";
import { t as b } from "./chunk-JWPE2WC7-b64131fd37b9.js";
import { t as x } from "./chunk-VR4S4FIN-dc97f9fe2589.js";
import { i as S, n as C } from "./chunk-C7G6YPKG-4b48abf2410c.js";
import { a as w } from "./mermaid.core-2bb0614a5c95.js";
var T = class {
  constructor() {
    ((this.nodes = []),
      (this.levels = new Map()),
      (this.outerNodes = []),
      (this.classes = new Map()),
      (this.setAccTitle = f),
      (this.getAccTitle = y),
      (this.setDiagramTitle = d),
      (this.getDiagramTitle = v),
      (this.getAccDescription = _),
      (this.setAccDescription = u));
  }
  static {
    c(this, `TreeMapDB`);
  }
  getNodes() {
    return this.nodes;
  }
  getConfig() {
    let e = g,
      t = m();
    return s({ ...e.treemap, ...(t.treemap ?? {}) });
  }
  addNode(e, t) {
    (this.nodes.push(e),
      this.levels.set(e, t),
      t === 0 && (this.outerNodes.push(e), (this.root ??= e)));
  }
  getRoot() {
    return { name: ``, children: this.outerNodes };
  }
  addClass(e, t) {
    let n = this.classes.get(e) ?? { id: e, styles: [], textStyles: [] },
      r = t
        .replace(/\\,/g, `§§§`)
        .replace(/,/g, `;`)
        .replace(/§§§/g, `,`)
        .split(`;`);
    (r &&
      r.forEach((e) => {
        (C(e) && (n?.textStyles ? n.textStyles.push(e) : (n.textStyles = [e])),
          n?.styles ? n.styles.push(e) : (n.styles = [e]));
      }),
      this.classes.set(e, n));
  }
  getClasses() {
    return this.classes;
  }
  getStylesForClass(e) {
    return this.classes.get(e)?.styles ?? [];
  }
  clear() {
    (p(),
      (this.nodes = []),
      (this.levels = new Map()),
      (this.outerNodes = []),
      (this.classes = new Map()),
      (this.root = void 0));
  }
};
function E(e) {
  if (!e.length) return [];
  let t = [],
    n = [];
  return (
    e.forEach((e) => {
      let r = { name: e.name, children: e.type === `Leaf` ? void 0 : [] };
      for (
        r.classSelector = e?.classSelector,
          e?.cssCompiledStyles && (r.cssCompiledStyles = e.cssCompiledStyles),
          e.type === `Leaf` && e.value !== void 0 && (r.value = e.value);
        n.length > 0 && n[n.length - 1].level >= e.level;

      )
        n.pop();
      if (n.length === 0) t.push(r);
      else {
        let e = n[n.length - 1].node;
        e.children ? e.children.push(r) : (e.children = [r]);
      }
      e.type !== `Leaf` && n.push({ node: r, level: e.level });
    }),
    t
  );
}
c(E, `buildHierarchy`);
var D = c((e, t) => {
    b(e, t);
    let n = [];
    for (let n of e.TreemapRows ?? [])
      n.$type === `ClassDefStatement` &&
        t.addClass(n.className ?? ``, n.styleText ?? ``);
    for (let r of e.TreemapRows ?? []) {
      let e = r.item;
      if (!e) continue;
      let i = r.indent ? parseInt(r.indent) : 0,
        a = O(e),
        o = e.classSelector ? t.getStylesForClass(e.classSelector) : [],
        s = o.length > 0 ? o : void 0,
        c = {
          level: i,
          name: a,
          type: e.$type,
          value: e.value,
          classSelector: e.classSelector,
          cssCompiledStyles: s,
        };
      n.push(c);
    }
    let r = E(n),
      i = c((e, n) => {
        for (let r of e)
          (t.addNode(r, n),
            r.children && r.children.length > 0 && i(r.children, n + 1));
      }, `addNodesRecursively`);
    i(r, 0);
  }, `populate`),
  O = c((e) => (e.name ? String(e.name) : ``), `getItemName`),
  k = {
    parser: { yy: void 0 },
    parse: c(async (e) => {
      try {
        let t = await r(`treemap`, e);
        a.debug(`Treemap AST:`, t);
        let n = k.parser?.yy;
        if (!(n instanceof T))
          throw Error(
            `parser.parser?.yy was not a TreemapDB. This is due to a bug within Mermaid, please report this issue at https://github.com/mermaid-js/mermaid/issues.`,
          );
        D(t, n);
      } catch (e) {
        throw (a.error(`Error parsing treemap:`, e), e);
      }
    }, `parse`),
  },
  A = 10,
  j = 10,
  M = 25,
  N = {
    draw: c((r, s, l, u) => {
      let d = u.db,
        f = d.getConfig(),
        p = f.padding ?? A,
        g = d.getDiagramTitle(),
        _ = d.getRoot(),
        { themeVariables: v } = m();
      if (!_) return;
      let y = g ? 30 : 0,
        b = w(s),
        C = f.nodeWidth ? f.nodeWidth * j : 960,
        T = f.nodeHeight ? f.nodeHeight * j : 500,
        E = C,
        D = T + y;
      (b.attr(`viewBox`, `0 0 ${E} ${D}`), h(b, D, E, f.useMaxWidth));
      let O;
      try {
        let e = f.valueFormat || `,`;
        if (e === `$0,0`) O = c((e) => `$` + t(`,`)(e), `valueFormat`);
        else if (e.startsWith(`$`) && e.includes(`,`)) {
          let n = /\.\d+/.exec(e),
            r = n ? n[0] : ``;
          O = c((e) => `$` + t(`,` + r)(e), `valueFormat`);
        } else if (e.startsWith(`$`)) {
          let n = e.substring(1);
          O = c((e) => `$` + t(n || ``)(e), `valueFormat`);
        } else O = t(e);
      } catch (e) {
        (a.error(`Error creating format function:`, e), (O = t(`,`)));
      }
      let k = i().range([
          `transparent`,
          v.cScale0,
          v.cScale1,
          v.cScale2,
          v.cScale3,
          v.cScale4,
          v.cScale5,
          v.cScale6,
          v.cScale7,
          v.cScale8,
          v.cScale9,
          v.cScale10,
          v.cScale11,
        ]),
        N = i().range([
          `transparent`,
          v.cScalePeer0,
          v.cScalePeer1,
          v.cScalePeer2,
          v.cScalePeer3,
          v.cScalePeer4,
          v.cScalePeer5,
          v.cScalePeer6,
          v.cScalePeer7,
          v.cScalePeer8,
          v.cScalePeer9,
          v.cScalePeer10,
          v.cScalePeer11,
        ]),
        P = i().range([
          v.cScaleLabel0,
          v.cScaleLabel1,
          v.cScaleLabel2,
          v.cScaleLabel3,
          v.cScaleLabel4,
          v.cScaleLabel5,
          v.cScaleLabel6,
          v.cScaleLabel7,
          v.cScaleLabel8,
          v.cScaleLabel9,
          v.cScaleLabel10,
          v.cScaleLabel11,
        ]);
      g &&
        b
          .append(`text`)
          .attr(`x`, E / 2)
          .attr(`y`, y / 2)
          .attr(`class`, `treemapTitle`)
          .attr(`text-anchor`, `middle`)
          .attr(`dominant-baseline`, `middle`)
          .text(g);
      let F = b
          .append(`g`)
          .attr(`transform`, `translate(0, ${y})`)
          .attr(`class`, `treemapContainer`),
        I = n(_)
          .sum((e) => e.value ?? 0)
          .sort((e, t) => (t.value ?? 0) - (e.value ?? 0)),
        L = e()
          .size([C, T])
          .paddingTop((e) => (e.children && e.children.length > 0 ? M + j : 0))
          .paddingInner(p)
          .paddingLeft((e) => (e.children && e.children.length > 0 ? j : 0))
          .paddingRight((e) => (e.children && e.children.length > 0 ? j : 0))
          .paddingBottom((e) => (e.children && e.children.length > 0 ? j : 0))
          .round(!0)(I),
        R = L.descendants().filter((e) => e.children && e.children.length > 0),
        z = F.selectAll(`.treemapSection`)
          .data(R)
          .enter()
          .append(`g`)
          .attr(`class`, `treemapSection`)
          .attr(`transform`, (e) => `translate(${e.x0},${e.y0})`);
      (z
        .append(`rect`)
        .attr(`width`, (e) => e.x1 - e.x0)
        .attr(`height`, M)
        .attr(`class`, `treemapSectionHeader`)
        .attr(`fill`, `none`)
        .attr(`fill-opacity`, 0.6)
        .attr(`stroke-width`, 0.6)
        .attr(`style`, (e) => (e.depth === 0 ? `display: none;` : ``)),
        z
          .append(`clipPath`)
          .attr(`id`, (e, t) => `clip-section-${s}-${t}`)
          .append(`rect`)
          .attr(`width`, (e) => Math.max(0, e.x1 - e.x0 - 12))
          .attr(`height`, M),
        z
          .append(`rect`)
          .attr(`width`, (e) => e.x1 - e.x0)
          .attr(`height`, (e) => e.y1 - e.y0)
          .attr(`class`, (e, t) => `treemapSection section${t}`)
          .attr(`fill`, (e) => k(e.data.name))
          .attr(`fill-opacity`, 0.6)
          .attr(`stroke`, (e) => N(e.data.name))
          .attr(`stroke-width`, 2)
          .attr(`stroke-opacity`, 0.4)
          .attr(`style`, (e) => {
            if (e.depth === 0) return `display: none;`;
            let t = S({ cssCompiledStyles: e.data.cssCompiledStyles });
            return t.nodeStyles + `;` + t.borderStyles.join(`;`);
          }),
        z
          .append(`text`)
          .attr(`class`, `treemapSectionLabel`)
          .attr(`x`, 6)
          .attr(`y`, M / 2)
          .attr(`dominant-baseline`, `middle`)
          .text((e) => (e.depth === 0 ? `` : e.data.name))
          .attr(`font-weight`, `bold`)
          .attr(`clip-path`, (e, t) => `url(#clip-section-${s}-${t})`)
          .attr(`style`, (e) =>
            e.depth === 0
              ? `display: none;`
              : `dominant-baseline: middle; font-size: 12px; fill:` +
                P(e.data.name) +
                `; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;` +
                S({
                  cssCompiledStyles: e.data.cssCompiledStyles,
                }).labelStyles.replace(`color:`, `fill:`),
          )
          .each(function (e) {
            if (e.depth === 0) return;
            let t = o(this),
              n = e.data.name;
            t.text(n);
            let r = e.x1 - e.x0,
              i;
            i =
              f.showValues !== !1 && e.value ? r - 10 - 30 - 10 - 6 : r - 6 - 6;
            let a = Math.max(15, i),
              s = t.node();
            if (s.getComputedTextLength() > a) {
              let e = n;
              for (; e.length > 0; ) {
                if (((e = n.substring(0, e.length - 1)), e.length === 0)) {
                  (t.text(`...`), s.getComputedTextLength() > a && t.text(``));
                  break;
                }
                if ((t.text(e + `...`), s.getComputedTextLength() <= a)) break;
              }
            }
          }),
        f.showValues !== !1 &&
          z
            .append(`text`)
            .attr(`class`, `treemapSectionValue`)
            .attr(`x`, (e) => e.x1 - e.x0 - 10)
            .attr(`y`, M / 2)
            .attr(`text-anchor`, `end`)
            .attr(`dominant-baseline`, `middle`)
            .text((e) => (e.value ? O(e.value) : ``))
            .attr(`font-style`, `italic`)
            .attr(`style`, (e) =>
              e.depth === 0
                ? `display: none;`
                : `text-anchor: end; dominant-baseline: middle; font-size: 10px; fill:` +
                  P(e.data.name) +
                  `; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;` +
                  S({
                    cssCompiledStyles: e.data.cssCompiledStyles,
                  }).labelStyles.replace(`color:`, `fill:`),
            ));
      let B = L.leaves(),
        V = B.length > 20,
        H = V ? 16 : 38,
        U = V ? 14 : 28,
        W = V ? 4 : 8,
        G = V ? 4 : 6,
        K = V ? 2 : 4,
        q = V ? 8 : 10,
        J = V ? 1 : 2,
        Y = F.selectAll(`.treemapLeafGroup`)
          .data(B)
          .enter()
          .append(`g`)
          .attr(
            `class`,
            (e, t) =>
              `treemapNode treemapLeafGroup leaf${t}${e.data.classSelector ? ` ${e.data.classSelector}` : ``}x`,
          )
          .attr(`transform`, (e) => `translate(${e.x0},${e.y0})`);
      (Y.append(`rect`)
        .attr(`width`, (e) => e.x1 - e.x0)
        .attr(`height`, (e) => e.y1 - e.y0)
        .attr(`class`, `treemapLeaf`)
        .attr(`fill`, (e) =>
          e.parent ? k(e.parent.data.name) : k(e.data.name),
        )
        .attr(
          `style`,
          (e) => S({ cssCompiledStyles: e.data.cssCompiledStyles }).nodeStyles,
        )
        .attr(`fill-opacity`, 0.3)
        .attr(`stroke`, (e) =>
          e.parent ? k(e.parent.data.name) : k(e.data.name),
        )
        .attr(`stroke-width`, 3),
        Y.append(`clipPath`)
          .attr(`id`, (e, t) => `clip-${s}-${t}`)
          .append(`rect`)
          .attr(`width`, (e) => Math.max(0, e.x1 - e.x0 - 4))
          .attr(`height`, (e) => Math.max(0, e.y1 - e.y0 - 4)),
        Y.append(`text`)
          .attr(`class`, `treemapLabel`)
          .attr(`x`, (e) => (e.x1 - e.x0) / 2)
          .attr(`y`, (e) => (e.y1 - e.y0) / 2)
          .attr(
            `style`,
            (e) =>
              `text-anchor: middle; dominant-baseline: middle; font-size: ${H}px;fill:` +
              P(e.data.name) +
              `;` +
              S({
                cssCompiledStyles: e.data.cssCompiledStyles,
              }).labelStyles.replace(`color:`, `fill:`),
          )
          .attr(`clip-path`, (e, t) => `url(#clip-${s}-${t})`)
          .text((e) => e.data.name)
          .each(function (e) {
            let t = o(this),
              n = e.x1 - e.x0,
              r = e.y1 - e.y0,
              i = t.node(),
              a = n - 2 * K,
              s = r - 2 * K;
            if (a < q || s < q) {
              t.style(`display`, `none`);
              return;
            }
            let c = parseInt(t.style(`font-size`), 10),
              l = 0.6;
            for (; i.getComputedTextLength() > a && c > W; )
              (c--, t.style(`font-size`, `${c}px`));
            let u = Math.max(G, Math.min(U, Math.round(c * l))),
              d = c + J + u;
            for (
              ;
              d > s &&
              c > W &&
              (c--,
              (u = Math.max(G, Math.min(U, Math.round(c * l)))),
              !(u < G && c === W));

            )
              (t.style(`font-size`, `${c}px`), (d = c + J + u));
            (t.style(`font-size`, `${c}px`),
              V
                ? (c < W || s < W) && t.style(`display`, `none`)
                : (i.getComputedTextLength() > a || c < W || s < c) &&
                  t.style(`display`, `none`));
          }),
        f.showValues !== !1 &&
          Y.append(`text`)
            .attr(`class`, `treemapValue`)
            .attr(`x`, (e) => (e.x1 - e.x0) / 2)
            .attr(`y`, function (e) {
              return (e.y1 - e.y0) / 2;
            })
            .attr(
              `style`,
              (e) =>
                `text-anchor: middle; dominant-baseline: hanging; font-size: ${U}px;fill:` +
                P(e.data.name) +
                `;` +
                S({
                  cssCompiledStyles: e.data.cssCompiledStyles,
                }).labelStyles.replace(`color:`, `fill:`),
            )
            .attr(`clip-path`, (e, t) => `url(#clip-${s}-${t})`)
            .text((e) => (e.value ? O(e.value) : ``))
            .each(function (e) {
              let t = o(this),
                n = this.parentNode;
              if (!n) {
                t.style(`display`, `none`);
                return;
              }
              let r = o(n).select(`.treemapLabel`);
              if (r.empty() || r.style(`display`) === `none`) {
                t.style(`display`, `none`);
                return;
              }
              let i = parseFloat(r.style(`font-size`)),
                a = Math.max(G, Math.min(U, Math.round(i * 0.6)));
              t.style(`font-size`, `${a}px`);
              let s = (e.y1 - e.y0) / 2 + i / 2 + J;
              t.attr(`y`, s);
              let c = e.x1 - e.x0,
                l = e.y1 - e.y0 - 4,
                u = c - 2 * K;
              t.node().getComputedTextLength() > u || s + a > l || a < G
                ? t.style(`display`, `none`)
                : t.style(`display`, null);
            }));
      let X = f.diagramPadding ?? 8;
      x(b, X, `flowchart`, f?.useMaxWidth || !1);
    }, `draw`),
    getClasses: c(function (e, t) {
      return t.db.getClasses();
    }, `getClasses`),
  },
  P = {
    sectionStrokeColor: `black`,
    sectionStrokeWidth: `1`,
    sectionFillColor: `#efefef`,
    leafStrokeColor: `black`,
    leafStrokeWidth: `1`,
    leafFillColor: `#efefef`,
    labelFontSize: `12px`,
    valueFontSize: `10px`,
    titleFontSize: `14px`,
  },
  F = {
    parser: k,
    get db() {
      return new T();
    },
    renderer: N,
    styles: c(({ treemap: e } = {}) => {
      let t = l(),
        n = m(),
        r = s(t, n.themeVariables),
        i = s(P, e),
        a = i.titleColor ?? r.titleColor,
        o = i.labelColor ?? r.textColor,
        c = i.valueColor ?? r.textColor;
      return `
  .treemapNode.section {
    stroke: ${i.sectionStrokeColor};
    stroke-width: ${i.sectionStrokeWidth};
    fill: ${i.sectionFillColor};
  }
  .treemapNode.leaf {
    stroke: ${i.leafStrokeColor};
    stroke-width: ${i.leafStrokeWidth};
    fill: ${i.leafFillColor};
  }
  .treemapLabel {
    fill: ${o};
    font-size: ${i.labelFontSize};
  }
  .treemapValue {
    fill: ${c};
    font-size: ${i.valueFontSize};
  }
  .treemapTitle {
    fill: ${a};
    font-size: ${i.titleFontSize};
  }
  `;
    }, `getStyles`),
  };
export { F as diagram };
//# sourceMappingURL=diagram-G47NLZAW-78e8a2d02ead.js.map
