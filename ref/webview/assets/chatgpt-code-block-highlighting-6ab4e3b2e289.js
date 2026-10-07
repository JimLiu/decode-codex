import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { o as t, r as n } from "./dist-c49309ceeb35.js";
import { T as r, t as i } from "./dist-83074df72a1b.js";
import { Ha as a, Ua as o } from "./app-initial-69cd8dbddec5.js";
var s;
function c() {
  return (c = e(() => {
    (r(),
      n(),
      o(),
      (s = i.define([
        { tag: t.comment, class: a.Comment },
        { tag: t.meta, class: `text-codex-syntax-name` },
        {
          tag: [t.keyword, t.definitionKeyword, t.modifier, t.operator],
          class: `text-codex-syntax-keyword`,
        },
        {
          tag: [t.heading, t.contentSeparator],
          class: `text-codex-syntax-attribute`,
        },
        { tag: t.deleted, class: `text-codex-syntax-error` },
        {
          tag: [t.bool, t.null, t.atom, t.self, t.number],
          class: `text-codex-syntax-literal`,
        },
        {
          tag: [t.string, t.regexp, t.special(t.string)],
          class: `text-codex-syntax-string`,
        },
        {
          tag: [
            t.standard(t.variableName),
            t.standard(t.propertyName),
            t.className,
          ],
          class: `text-codex-syntax-literal`,
        },
        {
          tag: [
            t.variableName,
            t.special(t.variableName),
            t.typeName,
            t.function(t.variableName),
            t.definition(t.variableName),
          ],
          class: `text-codex-syntax-variable`,
        },
        { tag: t.attributeName, class: `text-codex-syntax-attribute` },
        {
          tag: [
            t.labelName,
            t.tagName,
            t.definition(t.tagName),
            t.angleBracket,
          ],
          class: `text-codex-syntax-name`,
        },
        { tag: [t.link, t.url], class: `text-codex-syntax-name underline` },
        {
          tag: [t.invalid, t.escape],
          class: `text-codex-syntax-error underline`,
        },
      ])));
  }))();
}
export { c as n, s as t };
//# sourceMappingURL=chatgpt-code-block-highlighting-6ab4e3b2e289.js.map
