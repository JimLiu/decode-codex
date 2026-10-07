import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { o as t, r as n } from "./dist-c49309ceeb35.js";
import { B as r, N as i, T as a, k as o, t as s } from "./dist-83074df72a1b.js";
import {
  n as c,
  t as l,
} from "./chatgpt-code-block-highlighting-6ab4e3b2e289.js";
var u, d, f;
function p() {
  return (p = e(() => {
    (a(),
      r(),
      n(),
      c(),
      (u = i.theme({
        "&": { fontSize: `var(--codex-chat-code-font-size)` },
        ".cm-scroller": {
          fontFamily: `var(--font-code-family, var(--font-mono-default))`,
          lineHeight: `max(1.5em, calc(var(--spacing) * 5))`,
        },
        ".cm-line": { padding: `0` },
        ".cm-gutters": {
          backgroundColor: `transparent`,
          color: `var(--color-text-secondary)`,
          borderColor: `var(--color-border)`,
        },
        ".cm-activeLineGutter, .cm-matchingBracket": {
          backgroundColor: `var(--color-codex-editor-line-highlight)`,
          color: `var(--color-text)`,
        },
      })),
      (d = o(
        s.define([
          { tag: [t.keyword, t.tagName], color: `var(--color-text-info)` },
          {
            tag: [t.atom, t.number, t.special(t.variableName)],
            color: `var(--color-chart-purple)`,
          },
          {
            tag: [t.string, t.link, t.url],
            color: `var(--color-text-success)`,
          },
          { tag: [t.comment, t.bracket], color: `var(--color-text-secondary)` },
          { tag: t.invalid, color: `var(--color-text-danger)` },
        ]),
      )),
      (f = [
        i.theme({
          "&": {
            backgroundColor: `transparent`,
            color: `var(--color-text)`,
            fontSize: `inherit`,
            minWidth: `0`,
          },
          "&.cm-focused": { outline: `none` },
          ".cm-scroller": {
            fontFamily: `var(--font-code-family)`,
            overflowX: `auto`,
            overscrollBehaviorX: `contain`,
          },
          ".cm-content": {
            caretColor: `var(--color-codex-editor-cursor)`,
            lineHeight: `max(1.5em, calc(var(--spacing) * 5))`,
            padding: `calc(var(--spacing) * 3) calc(var(--spacing) * 5)`,
          },
          ".cm-line": { padding: `0` },
          ".cm-cursor, .cm-dropCursor": {
            borderLeftColor: `var(--color-codex-editor-cursor)`,
          },
          ".cm-selectionBackground, .cm-content ::selection": {
            backgroundColor: `var(--color-background-text-selection)`,
          },
          ".cm-activeLine, .cm-activeLineGutter": {
            backgroundColor: `var(--color-codex-editor-line-highlight)`,
          },
          ".cm-gutters": {
            backgroundColor: `transparent`,
            color: `var(--color-text-secondary)`,
          },
          ".cm-matchingBracket": {
            outline: `1px solid var(--color-codex-syntax-name)`,
            color: `inherit`,
          },
          ".cm-nonmatchingBracket": {
            outline: `1px solid var(--color-codex-syntax-error)`,
            color: `inherit`,
          },
        }),
        o(l),
      ]));
  }))();
}
export { u as i, p as n, d as r, f as t };
//# sourceMappingURL=chatgpt-code-block-editor-theme-33d09d3241db.js.map
