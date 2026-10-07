import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Gxt as t,
  Kxt as n,
  Pen as r,
  Uq as i,
  iIt as a,
  jen as o,
  qq as s,
  qxt as c,
  sIt as l,
} from "./app-shared-122c56612a72.js";
function u(e, t) {
  return {
    type: `text`,
    raw: e.raw,
    text: `!${e.text}`,
    tokens: [
      { type: `text`, raw: `!`, text: `!` },
      {
        type: `link`,
        raw: e.raw.slice(1),
        href: e.href,
        title: e.title,
        text: e.text,
        tokens: t,
      },
    ],
  };
}
function d(e, t) {
  let n = e.state.inLink;
  e.state.inLink = !0;
  try {
    return e.inlineTokens(t);
  } finally {
    e.state.inLink = n;
  }
}
var f;
function p() {
  return (p = e(() => {
    (o(),
      i(),
      c(),
      (f = [
        {
          extensions: [
            {
              name: `sitesPluginMention`,
              level: `inline`,
              start(e) {
                return e.search(n);
              },
              tokenizer(e) {
                if (!(this.lexer.state.inLink || e.search(n) !== 0))
                  return {
                    type: `link`,
                    raw: `$sites`,
                    href: t,
                    title: null,
                    text: `Sites`,
                    tokens: [{ type: `text`, raw: `Sites`, text: `Sites` }],
                  };
              },
            },
            {
              name: `userMessageImage`,
              level: `inline`,
              start(e) {
                return e.indexOf(`![`);
              },
              tokenizer(e) {
                if (!e.startsWith(`![`)) return;
                let t = this.lexer.options.tokenizer;
                if (t == null) return;
                let n =
                  r.prototype.link.call(t, e) ??
                  r.prototype.reflink.call(t, e, this.lexer.tokens.links);
                return n?.type === `image`
                  ? u(n, d(this.lexer, n.text))
                  : void 0;
              },
            },
            {
              name: `composerLink`,
              level: `inline`,
              start(e) {
                let t = e.indexOf(`[`);
                if (t === -1) return;
                let n = e[t - 1];
                return n === `:` || n === `!` ? t - 1 : t;
              },
              tokenizer(e) {
                if (this.lexer.state.inLink)
                  return this.lexer.options.tokenizer?.escape(e);
                if (e.startsWith(`:[`) && a(e, 1)?.start === 1) {
                  let t = e[0];
                  return { type: `text`, raw: t, text: t };
                }
                if (!e.startsWith(`[`)) return;
                let t = this.lexer.options.tokenizer,
                  n = t == null ? void 0 : r.prototype.link.call(t, e);
                if (n?.type === `link` && n.title != null) return n;
                let i = a(e, 0);
                if (i?.start === 0) {
                  let t = s(i.label);
                  return {
                    type: `link`,
                    raw: e.slice(0, i.end),
                    href: l(i.path),
                    title: null,
                    text: t,
                    tokens: d(this.lexer, i.label),
                  };
                }
                let o = e.split(
                  `
`,
                  1,
                )[0];
                if (o.includes(`](`)) return { type: `text`, raw: o, text: o };
              },
            },
          ],
        },
      ]));
  }))();
}
export { p as n, f as t };
//# sourceMappingURL=user-message-markdown-12a9ab000df6.js.map
