import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t, t as n } from "./chunk-X3CZISLH-b6bb06b2b957.js";
import { n as r } from "./chunk-JG7HCLWE-a27dc6b4472c.js";
import { n as i, r as a } from "./chunk-Y2CYZVJY-24cce454fd91.js";
import { j as o } from "./chunk-WYO6CB5R-403bc397be3c.js";
import { t as s } from "./chunk-VAUOI2AC-7dddaeaa53fd.js";
import {
  i as c,
  n as l,
  r as u,
  t as d,
} from "./chunk-MOJQB5TN-b2a1efcb5fb0.js";
import { n as f, t as p } from "./chunk-JWPE2WC7-dd581fb60828.js";
import { n as m, t as h } from "./mermaid-parser.core-c50210ff603d.js";
var g, _, v, y, b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    (u(),
      p(),
      s(),
      o(),
      n(),
      a(),
      m(),
      (g = r().RailroadPeg.parser.LangiumParser),
      (_ = i((e) => {
        let t = e.alternatives.map(v);
        return t.length === 1 ? t[0] : { type: `choice`, alternatives: t };
      }, `transformOrderedChoice`)),
      (v = i((e) => {
        let t = e.elements.map(y);
        return t.length === 1 ? t[0] : { type: `sequence`, elements: t };
      }, `transformSequence`)),
      (y = i((e) => {
        let t = x(e.suffix);
        return e.operator
          ? {
              type: `special`,
              text: e.operator === `&` ? `&${b(t)}` : `!${b(t)}`,
            }
          : t;
      }, `transformPrefix`)),
      (b = i((e) => {
        switch (e.type) {
          case `terminal`:
            return `"${e.value}"`;
          case `nonterminal`:
            return e.name;
          case `special`:
            return e.text;
          default:
            return `(...)`;
        }
      }, `nodeToLabel`)),
      (x = i((e) => {
        let t = S(e.primary);
        if (!e.operator) return t;
        switch (e.operator) {
          case `?`:
            return { type: `optional`, element: t };
          case `*`:
            return { type: `repetition`, element: t, min: 0, max: 1 / 0 };
          case `+`:
            return { type: `repetition`, element: t, min: 1, max: 1 / 0 };
          default:
            throw Error(`Unsupported PEG suffix operator: ${e.operator}`);
        }
      }, `transformSuffix`)),
      (S = i((e) => {
        switch (e.$type) {
          case `PegLiteral`:
            return { type: `terminal`, value: e.value };
          case `PegIdentifier`:
            return { type: `nonterminal`, name: e.name };
          case `PegGroup`:
            return _(e.element);
          case `PegAny`:
            return { type: `special`, text: e.dot };
          default:
            throw Error(`Unsupported PEG primary node: ${e.$type}`);
        }
      }, `transformPrimary`)),
      (C = i(
        (e) => ({ name: e.name, definition: _(e.definition) }),
        `transformRule`,
      )),
      (w = i((e) => {
        (f(e, d),
          e.title && d.setTitle(e.title),
          e.rules.map((e) => d.addRule(C(e))));
      }, `populateDb`)),
      (T = {
        parser: {
          parse: i((e) => {
            (d.clear(), t.debug(`[PEG Parser] Starting Langium parse`));
            let n = g.parse(e);
            if (n.lexerErrors.length > 0 || n.parserErrors.length > 0)
              throw new h(n);
            let r = n.value;
            (t.debug(`[PEG Parser] Parsed rules:`, r.rules.length),
              w(r),
              t.debug(`[PEG Parser] Parse complete`));
          }, `parse`),
          parser: { yy: d },
        },
        db: d,
        renderer: c,
        styles: l,
      }));
  }))();
}
E();
export { T as diagram };
//# sourceMappingURL=pegDiagram-2B236MQR-911241ab419f.js.map
