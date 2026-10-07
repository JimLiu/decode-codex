import { m as e, t } from "./mermaid-parser.core-9ffe5a9fb28c.js";
import { n } from "./src-379c362fdf1f.js";
import { n as r } from "./chunk-Y2CYZVJY-ec17b93e265e.js";
import "./chunk-WYO6CB5R-99d91bb87f54.js";
import { n as i, r as a, t as o } from "./chunk-MOJQB5TN-1e152c4f55f7.js";
import { t as s } from "./chunk-JWPE2WC7-b64131fd37b9.js";
import "./mermaid.core-2bb0614a5c95.js";
var c = e().RailroadAbnf.parser.LangiumParser,
  l = r((e) => {
    let t = e.alternatives.map(u);
    return t.length === 1 ? t[0] : { type: `choice`, alternatives: t };
  }, `transformAlternation`),
  u = r((e) => {
    let t = e.elements.map(f);
    return t.length === 1 ? t[0] : { type: `sequence`, elements: t };
  }, `transformConcatenation`),
  d = r((e) => {
    if (e.includes(`*`)) {
      let [t, n] = e.split(`*`);
      return { min: t ? parseInt(t, 10) : 0, max: n ? parseInt(n, 10) : 1 / 0 };
    }
    let t = parseInt(e, 10);
    return { min: t, max: t };
  }, `parseRepeat`),
  f = r((e) => {
    let t = p(e.primary);
    if (!e.repeat) return t;
    let { min: n, max: r } = d(e.repeat);
    return n === 0 && r === 1
      ? { type: `optional`, element: t }
      : { type: `repetition`, element: t, min: n, max: r };
  }, `transformElement`),
  p = r((e) => {
    switch (e.$type) {
      case `AbnfStringLiteral`:
        return { type: `terminal`, value: e.value };
      case `AbnfNumVal`:
        return { type: `terminal`, value: e.value };
      case `AbnfRuleName`:
        return { type: `nonterminal`, name: e.name };
      case `AbnfGroup`:
        return l(e.element);
      case `AbnfOptionalGroup`:
        return { type: `optional`, element: l(e.element) };
      default:
        throw Error(`Unsupported ABNF primary node: ${e.$type}`);
    }
  }, `transformPrimary`),
  m = r(
    (e) => ({ name: e.name, definition: l(e.definition) }),
    `transformRule`,
  ),
  h = r((e) => {
    (s(e, o),
      e.title && o.setTitle(e.title),
      e.rules.map((e) => o.addRule(m(e))));
  }, `populateDb`),
  g = {
    parser: {
      parse: r((e) => {
        (o.clear(), n.debug(`[ABNF Parser] Starting Langium parse`));
        let r = c.parse(e);
        if (r.lexerErrors.length > 0 || r.parserErrors.length > 0)
          throw new t(r);
        let i = r.value;
        (n.debug(`[ABNF Parser] Parsed rules:`, i.rules.length),
          h(i),
          n.debug(`[ABNF Parser] Parse complete`));
      }, `parse`),
      parser: { yy: o },
    },
    db: o,
    renderer: a,
    styles: i,
  };
export { g as diagram };
//# sourceMappingURL=abnfDiagram-VRR7QNED-ab0ff78b3b5c.js.map
