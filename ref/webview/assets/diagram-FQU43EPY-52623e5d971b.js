import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { t } from "./src-f675cd36b3cb.js";
import { n, o as r, t as i } from "./chunk-X3CZISLH-b6bb06b2b957.js";
import {
  d as a,
  i as o,
  t as s,
  v as c,
} from "./chunk-ICXQ74PX-2ec87746cbe8.js";
import { E as l } from "./chunk-KEIR6QF5-95b0e7b7ebae.js";
import { n as u, r as d } from "./chunk-Y2CYZVJY-24cce454fd91.js";
import {
  B as f,
  U as p,
  W as m,
  X as h,
  a as g,
  b as _,
  f as ee,
  j as te,
  q as ne,
  v as re,
  w as ie,
  x as v,
  y as ae,
} from "./chunk-WYO6CB5R-403bc397be3c.js";
import { n as oe, t as se } from "./chunk-JWPE2WC7-dd581fb60828.js";
import { n as ce, r as le } from "./mermaid-parser.core-c50210ff603d.js";
function y() {
  Z = {};
}
function b() {
  let e = ge,
    { ast: t } = Z,
    r = S();
  if (!t) throw Error(`No data for EventModel`);
  return (
    t.frames.forEach((i, a) => {
      let o = k(i, t.dataEntities, r);
      e = H(e, { $kind: q, index: a, frame: i, textProps: o });
      let s;
      I(i)
        ? (n.debug(`source frame`, i.sourceFrames),
          (s = t.frames.filter((e) =>
            i.sourceFrames.some((t) => t.$refText === e.name),
          )),
          s.forEach((t) => {
            e = H(e, { $kind: Y, index: a, frame: i, sourceFrame: t });
          }))
        : (e = H(e, { $kind: Y, index: a, frame: i }));
    }),
    (e = { ...e, sortedSwimlanesArray: N(e.swimlanes) }),
    e
  );
}
function x(e) {
  Z.ast = e;
}
function S() {
  return Q;
}
function C(e) {
  let t = e.split(`.`);
  if (t.length === 2) return t[0];
}
function w(e) {
  let t = e.split(`.`);
  return t.length === 2 ? t[1] : e;
}
function T(e, t) {
  if (t && t.length !== 0)
    return Object.values(e).find((e) => e.namespace === t);
}
function E(e, t, n) {
  return (
    Math.max(
      t,
      ...Object.keys(e)
        .filter((e) => {
          let r = Number.parseInt(e);
          return r > t && r < n;
        })
        .map((e) => Number.parseInt(e)),
    ) + 1
  );
}
function D(e, t) {
  let n = C(e.entityIdentifier),
    r = T(t, n);
  switch (e.modelEntityType) {
    case `ui`:
    case `pcr`:
    case `processor`:
      return r
        ? { index: r.index, label: r.namespace || Q.labelUiAutomation }
        : n
          ? { index: E(t, 0, 100), label: Q.labelUiAutomationPrefix + n }
          : { index: 0, label: Q.labelUiAutomation };
    case `rmo`:
    case `readmodel`:
    case `cmd`:
    case `command`:
      return r
        ? { index: r.index, label: r.namespace || Q.labelCommandReadModel }
        : n
          ? { index: E(t, 100, 200), label: Q.labelCommandReadModelPrefix + n }
          : { index: 100, label: Q.labelCommandReadModel };
    default:
      return r
        ? { index: r.index, label: r.namespace || Q.labelEvents }
        : n
          ? { index: E(t, 200, 300), label: Q.labelEventsPrefix + n }
          : { index: 200, label: Q.labelEvents };
  }
}
function O(e) {
  let { themeVariables: t } = _();
  switch (e.modelEntityType) {
    case `ui`:
      return { fill: t.emUiFill ?? `white`, stroke: t.emUiStroke ?? `#dbdada` };
    case `pcr`:
    case `processor`:
      return {
        fill: t.emProcessorFill ?? `#edb3f6`,
        stroke: t.emProcessorStroke ?? `#b88cbf`,
      };
    case `rmo`:
    case `readmodel`:
      return {
        fill: t.emReadModelFill ?? `#d3f1a2`,
        stroke: t.emReadModelStroke ?? `#a3b732`,
      };
    case `cmd`:
    case `command`:
      return {
        fill: t.emCommandFill ?? `#bcd6fe`,
        stroke: t.emCommandStroke ?? `#679ac3`,
      };
    case `evt`:
    case `event`:
      return {
        fill: t.emEventFill ?? `#ffb778`,
        stroke: t.emEventStroke ?? `#c19a0f`,
      };
    default:
      return { fill: `red`, stroke: `black` };
  }
}
function k(e, t, r) {
  let i = _(),
    a = f(w(e.entityIdentifier) ?? ``, i),
    o,
    l = {
      fontSize: 16,
      fontWeight: 700,
      fontFamily: `"trebuchet ms", verdana, arial, sans-serif`,
      joinWith: `<br/>`,
    },
    u = `<b>${c(a, r.textMaxWidth, l)}</b>`;
  if (
    (e.dataInlineValue &&
      ((o = e.dataInlineValue),
      (o = o.substring(o.indexOf(`{`) + 1)),
      (o = o.substring(0, o.lastIndexOf(`}`) - 1)),
      (o = f(o, i)),
      (o = c(o, r.textMaxWidth, l)),
      (o = o.replaceAll(` `, `&nbsp;`))),
    e.dataReference)
  ) {
    let n = t.find((t) => t.name === e.dataReference?.$refText);
    n &&
      ((o = n.dataBlockValue),
      (o = o.substring(
        o.indexOf(`{
`) + 2,
      )),
      (o = o.substring(0, o.lastIndexOf(`}`) - 1)),
      (o = f(o, i)),
      (o = c(o, r.textMaxWidth, l)),
      (o = o.replaceAll(` `, `&nbsp;`)),
      (o += `<br/>`));
  }
  let d = o !== void 0;
  d &&
    (u += `<br/><br/><code style="text-align: left; display: block;max-width:${r.textMaxWidth}px">${o}</code>`);
  let p = {
      fontSize: l.fontSize,
      fontWeight: l.fontWeight,
      fontFamily: l.fontFamily,
    },
    m = s(u, p),
    h = d ? m.width / 3 : m.width,
    g = { content: u, width: h, height: m.height };
  return (n.debug(`[${e.name}] ${e.entityIdentifier} text`, g), g);
}
function A(e, t) {
  let n = t,
    r = O(n.frame),
    i = {
      width: n.textProps.width + 2 * Q.boxTextPadding,
      height: n.textProps.height + 2 * Q.boxTextPadding,
    };
  return [
    {
      $kind: J,
      frame: n.frame,
      index: n.index,
      visual: r,
      dimension: i,
      textProps: n.textProps,
    },
  ];
}
function j(e, t, n) {
  return t === void 0
    ? Q.contentStartX
    : t.index === e.index && e.r
      ? e.r + Q.boxPadding
      : n === void 0
        ? Q.contentStartX
        : n.r - Q.boxOverlap + Q.boxPadding;
}
function M(e, t) {
  let n = [...e.map((e) => e.r), t];
  return Math.max(...n);
}
function N(e) {
  return Object.values(e).sort((e, t) => e.index - t.index);
}
function P(e, t) {
  let n = t,
    r = D(n.frame, e.swimlanes),
    i;
  i =
    r.index in e.swimlanes
      ? e.swimlanes[r.index]
      : {
          index: r.index,
          label: r.label,
          r: 0,
          y: r.index * Q.swimlaneMinHeight + Q.swimlaneGap,
          height: Q.swimlaneMinHeight,
          maxHeight: Q.swimlaneMinHeight,
        };
  let a = e.boxes.length > 0 ? e.boxes[e.boxes.length - 1] : void 0,
    o =
      e.previousSwimlaneNumber === void 0
        ? void 0
        : e.swimlanes[e.previousSwimlaneNumber],
    s = {
      width:
        Math.max(Q.boxMinWidth, Math.min(Q.boxMaxWidth, n.dimension.width)) +
        2 * Q.boxPadding,
      height:
        Math.max(Q.boxMinHeight, Math.min(Q.boxMaxHeight, n.dimension.height)) +
        2 * Q.boxPadding,
    },
    c = j(i, o, a),
    l = c + s.width + Q.boxPadding,
    u = M(Object.values(e.swimlanes), l);
  ((i.r = c + s.width),
    (i.maxHeight = Math.max(i.maxHeight, s.height)),
    (i.height =
      Math.max(Q.swimlaneMinHeight, i.maxHeight) + 2 * Q.swimlanePadding));
  let d = {
      x: c,
      y: Q.swimlanePadding + i.y,
      r: l,
      dimension: s,
      leftSibling: !1,
      swimlane: i,
      visual: n.visual,
      text: n.textProps.content,
      frame: n.frame,
      index: n.index,
    },
    f = {
      ...e,
      boxes: [...e.boxes, d],
      swimlanes: { ...e.swimlanes, [`${i.index}`]: i },
      previousSwimlaneNumber: r.index,
      previousFrame: n.frame,
      maxR: u,
    },
    p = N(f.swimlanes);
  p.length > 0 && (p[0].y = 0);
  for (let e = 1; e < p.length; e++) {
    let t = p[e],
      n = p[e - 1];
    t.y = n.y + n.height + Q.swimlaneGap;
  }
  return f;
}
function F(e, t) {
  return e === 0 && t.sourceFrames.length === 0;
}
function I(e) {
  return (
    e.sourceFrames !== void 0 &&
    e.sourceFrames !== null &&
    e.sourceFrames.length > 0
  );
}
function L(e, t) {
  if (t != null) return e.find((e) => e.frame.name === t.name);
}
function R(e, t, n) {
  if (!(n < 0))
    for (let r = n; r >= 0; r--) {
      let n = e[r];
      if (n.swimlane.index !== t) return n;
    }
}
function z(e, t) {
  let n = t;
  if (l(n.frame) || F(n.index, n.frame)) return [];
  let r = L(e.boxes, n.frame);
  if (r === void 0)
    throw Error(`Target box not found for frame ${n.frame.name}`);
  let i;
  return (
    (i = n.sourceFrame
      ? L(e.boxes, n.sourceFrame)
      : R(e.boxes, r.swimlane.index, n.index - 1)),
    i === void 0
      ? []
      : [
          {
            $kind: X,
            frame: n.frame,
            index: n.index,
            sourceBox: i,
            targetBox: r,
          },
        ]
  );
}
function ue(e, t) {
  let n = t,
    r = {
      visual: { fill: `none`, stroke: `#000` },
      source: { x: n.sourceBox.x, y: n.sourceBox.y },
      target: { x: n.targetBox.x, y: n.targetBox.y },
      sourceBox: n.sourceBox,
      targetBox: n.targetBox,
    };
  return { ...e, relations: [...e.relations, r] };
}
function B(e, t) {
  let r = _e[t.$kind];
  if (r == null) return [];
  let i = r(e, t);
  return (n.debug(`decided events`, i), i);
}
function V(e, t) {
  let r = t.reduce((e, t) => {
    let n = ve[t.$kind];
    return n == null ? e : n(e, t);
  }, e);
  return (n.debug(`evolve events`, { state: e, newState: r, events: t }), r);
}
function H(e, t) {
  return V(e, B(e, t));
}
function U(e, t) {
  return (n) => {
    let r = n.swimlane.y + t.swimlanePadding,
      i = e.append(`g`).attr(`class`, `em-box`);
    (i
      .append(`rect`)
      .attr(`x`, n.x)
      .attr(`y`, r)
      .attr(`rx`, `3`)
      .attr(`width`, n.dimension.width)
      .attr(`height`, n.dimension.height)
      .attr(`stroke`, n.visual.stroke)
      .attr(`fill`, n.visual.fill),
      i
        .append(`foreignObject`)
        .attr(`x`, n.x + t.boxPadding)
        .attr(`y`, r + 10)
        .attr(`width`, n.dimension.width - 2 * t.boxPadding)
        .attr(`height`, n.dimension.height - 2 * t.boxPadding)
        .append(`xhtml:div`)
        .style(`display`, `table`)
        .style(`height`, `100%`)
        .style(`width`, `100%`)
        .append(`span`)
        .style(`display`, `table-cell`)
        .style(`text-align`, `center`)
        .style(`vertical-align`, `middle`)
        .html(n.text));
  };
}
function W(e, t) {
  return e > t;
}
function G(e, t, r, i) {
  return (a) => {
    let o = a.sourceBox.swimlane.y + t.swimlanePadding,
      s = a.targetBox.swimlane.y + t.swimlanePadding,
      c = W(o, s),
      l = a.sourceBox.x + (a.sourceBox.dimension.width * 2) / 3,
      u = a.targetBox.x + a.targetBox.dimension.width / 3,
      d,
      f;
    (n.debug(`rendering relation up=${c} for `, {
      sourceBox: a.sourceBox,
      targetBox: a.targetBox,
    }),
      c
        ? ((d = o), (f = s + a.targetBox.dimension.height))
        : ((d = o + a.sourceBox.dimension.height), (f = s)));
    let p = i.emRelationStroke ?? a.visual.stroke;
    e.append(`path`)
      .attr(`class`, `em-relation`)
      .attr(`fill`, a.visual.fill)
      .attr(`stroke`, p)
      .attr(`stroke-width`, `1`)
      .attr(`marker-end`, `url(#${r})`)
      .attr(`d`, `M${l} ${d} L${u} ${f}`);
  };
}
function K(e, t, n, r) {
  return (i) => {
    let a = e.append(`g`).attr(`class`, `em-swimlane`),
      o = r.emSwimlaneBackgroundOdd ?? `rgb(250,250,250)`,
      s = r.emSwimlaneBackgroundStroke ?? `rgb(240,240,240)`;
    (a
      .append(`rect`)
      .attr(`x`, 0)
      .attr(`y`, i.y)
      .attr(`rx`, `3`)
      .attr(`width`, t + n.swimlanePadding)
      .attr(`height`, i.height)
      .attr(`fill`, o)
      .attr(`stroke`, s),
      a
        .append(`text`)
        .attr(`font-weight`, n.swimlaneTextFontWeight)
        .attr(`x`, 30)
        .attr(`y`, i.y + 30)
        .text(i.label));
  };
}
var q, J, Y, X, de, fe, pe, me, he, Z, Q, ge, _e, ve, $, ye, be, xe;
function Se() {
  return (Se = e(() => {
    (se(),
      a(),
      te(),
      i(),
      d(),
      ce(),
      t(),
      (q = `position frame`),
      (J = `frame positioned`),
      (Y = `position relation`),
      (X = `relation positioned`),
      (de = u(function (e) {
        n.debug(`options str`, e);
      }, `setOptions`)),
      (fe = u(function () {
        return {};
      }, `getOptions`)),
      (pe = u(function () {
        (y(), g());
      }, `clear`)),
      u(y, `reset`),
      (me = ee.eventmodeling),
      (he = u(() => o({ ...me, ..._().eventmodeling }), `getConfig`)),
      (Z = {}),
      u(b, `getState`),
      u(x, `setAst`),
      (Q = {
        swimlaneMinHeight: 70,
        swimlanePadding: 15,
        swimlaneGap: 10,
        boxPadding: 10,
        boxOverlap: 90,
        boxDefaultY: 0,
        boxMinWidth: 80,
        boxMaxWidth: 450,
        boxMinHeight: 80,
        boxMaxHeight: 750,
        contentStartX: 250,
        textMaxWidth: 430,
        boxTextFontWeight: `bold`,
        boxTextPadding: 10,
        swimlaneTextFontWeight: `bold`,
        labelUiAutomation: `UI/Automation`,
        labelUiAutomationPrefix: `UI/A: `,
        labelCommandReadModel: `Command/Read Model`,
        labelCommandReadModelPrefix: `C/RM: `,
        labelEvents: `Events`,
        labelEventsPrefix: `Stream: `,
      }),
      u(S, `getDiagramProps`),
      (ge = {
        boxes: [],
        swimlanes: {},
        relations: [],
        maxR: 0,
        sortedSwimlanesArray: [],
      }),
      u(C, `extractNamespace`),
      u(w, `extractName`),
      u(T, `findSwimlaneByNamespace`),
      u(E, `findNextAvailableIndex`),
      u(D, `calculateSwimlaneProps`),
      u(O, `calculateEntityVisualProps`),
      u(k, `calculateTextProps`),
      u(A, `decidePositionFrame`),
      u(j, `calculateX`),
      u(M, `calculateMaxRight`),
      u(N, `sortedSwimlanesArray`),
      u(P, `evolveFramePositioned`),
      u(F, `isFirstFrame`),
      u(I, `hasSourceFrame`),
      u(L, `findBoxByFrame`),
      u(R, `findBoxByLineIndex`),
      u(z, `decidePositionRelation`),
      u(ue, `evolveRelationPositioned`),
      (_e = { [q]: A, [Y]: z }),
      (ve = { [J]: P, [X]: ue }),
      u(B, `decide`),
      u(V, `evolve`),
      u(H, `dispatch`),
      ($ = {
        getConfig: he,
        setOptions: de,
        getOptions: fe,
        clear: pe,
        setAccTitle: m,
        getAccTitle: ae,
        getAccDescription: re,
        setAccDescription: p,
        setDiagramTitle: ne,
        getDiagramTitle: ie,
        setAst: x,
        getDiagramProps: S,
        getState: b,
      }),
      (ye = {
        parse: u(async (e) => {
          let t = await le(`eventmodeling`, e);
          (n.debug(t), $.setAst(t), oe(t, $));
        }, `parse`),
      }),
      (be = v()?.eventmodeling),
      u(U, `renderD3Box`),
      u(W, `dirUpwards`),
      u(G, `renderD3Relation`),
      u(K, `renderD3Swimlane`),
      (xe = {
        parser: ye,
        db: $,
        renderer: {
          draw: u(function (e, t, i, a) {
            if (
              (n.debug(
                `in eventmodeling renderer`,
                e +
                  `
`,
                `id:`,
                t,
                i,
              ),
              !be)
            )
              throw Error(`EventModeling config not found`);
            let o = a.db,
              { themeVariables: s, eventmodeling: c } = v(),
              l = r(`[id="${t}"]`),
              u = o.getDiagramProps(),
              d = o.getState(),
              f = `em-arrowhead-${t}`,
              p = s.emArrowhead ?? `#000000`;
            (d.sortedSwimlanesArray.forEach(K(l, d.maxR, u, s)),
              d.boxes.forEach(U(l, u)),
              d.relations.forEach(G(l, u, f, s)),
              l
                .append(`defs`)
                .append(`marker`)
                .attr(`id`, f)
                .attr(`markerWidth`, `10`)
                .attr(`markerHeight`, `7`)
                .attr(`refX`, `10`)
                .attr(`refY`, `3.5`)
                .attr(`orient`, `auto`)
                .append(`polygon`)
                .attr(`points`, `0 0, 10 3.5, 0 7`)
                .attr(`fill`, p),
              h(void 0, l, c?.padding ?? 30, c?.useMaxWidth));
          }, `draw`),
        },
        styles: u((e) => ``, `getStyles`),
      }));
  }))();
}
Se();
export { xe as diagram };
//# sourceMappingURL=diagram-FQU43EPY-52623e5d971b.js.map
