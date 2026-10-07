import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Ucn as n,
  eln as r,
  xmt as i,
} from "./app-shared-122c56612a72.js";
import {
  Ss as a,
  aa as o,
  ia as s,
  in as c,
  nn as l,
  rn as u,
  tn as d,
  xs as f,
} from "./app-initial-69cd8dbddec5.js";
function p(e, n, r, i = null) {
  let o = [];
  for (let t of e.flatMap(m)) {
    if (t.type === `space` || t.type === `hr`) continue;
    let e =
        t.type === `code` ||
        t.type === `table` ||
        (t.type === `paragraph` && t.tokens?.some(h)) ||
        (t.type === `codexDirective` && t.name === `writing`),
      n = o.at(-1);
    !e && n != null && !n.standalone
      ? n.tokens.push(t)
      : o.push({ standalone: e, tokens: [t] });
  }
  return (
    r != null &&
      (o.at(-1)?.standalone ?? !0) &&
      o.push({ standalone: !1, tokens: [] }),
    o.map((e, s) => {
      let c = n(e.tokens),
        l = r != null && s === o.length - 1,
        f = e.standalone
          ? (0, g.jsx)(
              d,
              {
                children: (0, g.jsx)(`div`, {
                  className: `[&>*:first-child]:mt-0 [&>*:last-child]:mb-0`,
                  "data-markdown-copy": `contents`,
                  children: c,
                }),
              },
              s,
            )
          : (0, g.jsxs)(
              `div`,
              {
                className: t(
                  `min-w-0`,
                  u.compactMessageBubble,
                  l && u.compactMessageBubbleWithAttachment,
                ),
                "data-markdown-copy": `contents`,
                children: [
                  e.tokens.length > 0
                    ? (0, g.jsx)(`div`, {
                        className: t(
                          a.MarkdownRoot,
                          `[&>*:first-child]:mt-0 [&>*:last-child]:mb-0 [&>p:last-child]:inline`,
                          l && u.compactMessageBody,
                        ),
                        "data-markdown-copy": `contents`,
                        "data-markdown-text-style": `assistant-message`,
                        children: c,
                      })
                    : null,
                  l
                    ? (0, g.jsx)(`div`, {
                        className: t(
                          e.tokens.length > 0 && `border-t-2 border-surface`,
                        ),
                        "data-markdown-copy": `contents`,
                        children: r,
                      })
                    : null,
                ],
              },
              s,
            );
      return i != null && s === o.length - 1
        ? (0, g.jsxs)(
            `div`,
            {
              className: t(
                `flex max-w-full items-center gap-2`,
                e.standalone && `w-full`,
              ),
              children: [f, i],
            },
            s,
          )
        : f;
    })
  );
}
function m(e) {
  let t = e.type === `paragraph` ? e.tokens : void 0;
  if (!t?.some(h)) return [e];
  let n = [],
    r = null,
    i = !1;
  for (let e of t) {
    let t = e.type === `br` || e.raw.trim().length === 0;
    if (t && r == null) continue;
    let a = h(e);
    ((r == null || (!t && a !== i)) &&
      ((r = { type: `paragraph`, raw: ``, text: ``, tokens: [] }),
      (i = a),
      n.push(r)),
      (r.raw += e.raw),
      (r.text += e.raw),
      r.tokens.push(e));
  }
  return n;
}
function h(e) {
  return (
    e.type === `image` ||
    (e.type === `link` &&
      e.tokens?.length === 1 &&
      e.tokens[0]?.type === `image`)
  );
}
var g, _, v;
function y() {
  return (y = e(() => {
    (n(),
      i(),
      o(),
      l(),
      c(),
      f(),
      (g = r()),
      ({ p: _ } = s({ allowWideBlocks: !1, mediaComponent: void 0 })),
      (v = { h1: _, h2: _, h3: _, hr: () => null }));
  }))();
}
export { y as n, p as r, v as t };
//# sourceMappingURL=aeon-message-parts-1824484ed7d6.js.map
