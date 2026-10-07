import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t, t as n } from "./chunk-X3CZISLH-b6bb06b2b957.js";
import { n as r } from "./chunk-5HE753X5-e62fd240b775.js";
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
var g, _, v, y, b, x, S, C, w;
function T() {
  return (T = e(() => {
    (u(),
      p(),
      s(),
      o(),
      n(),
      a(),
      m(),
      (g = r().RailroadAbnf.parser.LangiumParser),
      (_ = i((e) => {
        let t = e.alternatives.map(v);
        return t.length === 1 ? t[0] : { type: `choice`, alternatives: t };
      }, `transformAlternation`)),
      (v = i((e) => {
        let t = e.elements.map(b);
        return t.length === 1 ? t[0] : { type: `sequence`, elements: t };
      }, `transformConcatenation`)),
      (y = i((e) => {
        if (e.includes(`*`)) {
          let [t, n] = e.split(`*`);
          return {
            min: t ? parseInt(t, 10) : 0,
            max: n ? parseInt(n, 10) : 1 / 0,
          };
        }
        let t = parseInt(e, 10);
        return { min: t, max: t };
      }, `parseRepeat`)),
      (b = i((e) => {
        let t = x(e.primary);
        if (!e.repeat) return t;
        let { min: n, max: r } = y(e.repeat);
        return n === 0 && r === 1
          ? { type: `optional`, element: t }
          : { type: `repetition`, element: t, min: n, max: r };
      }, `transformElement`)),
      (x = i((e) => {
        switch (e.$type) {
          case `AbnfStringLiteral`:
            return { type: `terminal`, value: e.value };
          case `AbnfNumVal`:
            return { type: `terminal`, value: e.value };
          case `AbnfRuleName`:
            return { type: `nonterminal`, name: e.name };
          case `AbnfGroup`:
            return _(e.element);
          case `AbnfOptionalGroup`:
            return { type: `optional`, element: _(e.element) };
          default:
            throw Error(`Unsupported ABNF primary node: ${e.$type}`);
        }
      }, `transformPrimary`)),
      (S = i(
        (e) => ({ name: e.name, definition: _(e.definition) }),
        `transformRule`,
      )),
      (C = i((e) => {
        (f(e, d),
          e.title && d.setTitle(e.title),
          e.rules.map((e) => d.addRule(S(e))));
      }, `populateDb`)),
      (w = {
        parser: {
          parse: i((e) => {
            (d.clear(), t.debug(`[ABNF Parser] Starting Langium parse`));
            let n = g.parse(e);
            if (n.lexerErrors.length > 0 || n.parserErrors.length > 0)
              throw new h(n);
            let r = n.value;
            (t.debug(`[ABNF Parser] Parsed rules:`, r.rules.length),
              C(r),
              t.debug(`[ABNF Parser] Parse complete`));
          }, `parse`),
          parser: { yy: d },
        },
        db: d,
        renderer: c,
        styles: l,
      }));
  }))();
}
T();
export { w as diagram };
//# sourceMappingURL=abnfDiagram-VRR7QNED-c911d9ebc843.js.map
