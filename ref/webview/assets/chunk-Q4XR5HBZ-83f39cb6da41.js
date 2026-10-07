import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Men as t, jen as n } from "./app-shared-122c56612a72.js";
import { t as r } from "./src-f675cd36b3cb.js";
import { n as i, o as a, t as o } from "./chunk-X3CZISLH-b6bb06b2b957.js";
import { a as s, d as c } from "./chunk-ICXQ74PX-2ec87746cbe8.js";
import { n as l, r as u } from "./chunk-Y2CYZVJY-24cce454fd91.js";
import {
  A as d,
  B as f,
  I as p,
  b as m,
  j as h,
  s as g,
} from "./chunk-WYO6CB5R-403bc397be3c.js";
import { n as _, r as v, t as y } from "./chunk-HOUHSVGY-299a8dc88297.js";
function b(e) {
  var t = [...arguments].slice(1),
    n = Array.from(typeof e == `string` ? [e] : e);
  n[n.length - 1] = n[n.length - 1].replace(/\r?\n([\t ]*)$/, ``);
  var r = n.reduce(function (e, t) {
    var n = t.match(/\n([\t ]+|(?!\s).)/g);
    return n
      ? e.concat(
          n.map(function (e) {
            return e.match(/[\t ]/g)?.length ?? 0;
          }),
        )
      : e;
  }, []);
  if (r.length) {
    var i = RegExp(
      `
[	 ]{${Math.min.apply(Math, r)}}`,
      `g`,
    );
    n = n.map(function (e) {
      return e.replace(
        i,
        `
`,
      );
    });
  }
  n[0] = n[0].replace(/^\r?\n/, ``);
  var a = n[0];
  return (
    t.forEach(function (e, t) {
      var r = a.match(/(?:^|\n)( *)$/),
        i = r ? r[1] : ``,
        o = e;
      (typeof e == `string` &&
        e.includes(`
`) &&
        (o = String(e)
          .split(
            `
`,
          )
          .map(function (e, t) {
            return t === 0 ? e : `${i}${e}`;
          }).join(`
`)),
        (a += o + n[t + 1]));
    }),
    a
  );
}
function x() {
  return (x = e(() => {}))();
}
function S(e, { markdownAutoWrap: t }) {
  return b(
    e
      .replace(
        /<br\/>/g,
        `
`,
      )
      .replace(
        /\n{2,}/g,
        `
`,
      ),
  );
}
function C(e) {
  return e.split(/\\n|\n|<br\s*\/?>/gi).map(
    (e) =>
      e
        .trim()
        .match(/<[^>]+>|[^\s<>]+/g)
        ?.map((e) => ({ content: e, type: `normal` })) ?? [],
  );
}
function w(e, n = {}) {
  let r = S(e, n),
    i = t.lexer(r),
    a = [[]],
    o = 0;
  function s(e, t = `normal`) {
    e.type === `text`
      ? e.text
          .split(
            `
`,
          )
          .forEach((e, n) => {
            (n !== 0 && (o++, a.push([])),
              e.split(` `).forEach((e) => {
                ((e = e.replace(/&#39;/g, `'`)),
                  e && a[o].push({ content: e, type: t }));
              }));
          })
      : e.type === `strong` || e.type === `em`
        ? e.tokens.forEach((t) => {
            s(t, e.type);
          })
        : e.type === `html` && a[o].push({ content: e.text, type: `normal` });
  }
  return (
    l(s, `processNode`),
    i.forEach((e) => {
      e.type === `paragraph`
        ? e.tokens?.forEach((e) => {
            s(e);
          })
        : e.type === `html`
          ? a[o].push({ content: e.text, type: `normal` })
          : a[o].push({ content: e.raw, type: `normal` });
    }),
    a
  );
}
function T(e) {
  return e ? `<p>${e.replace(/\\n|\n/g, `<br />`)}</p>` : ``;
}
function E(e, { markdownAutoWrap: n } = {}) {
  let r = t.lexer(e);
  function a(e) {
    return e.type === `text`
      ? n === !1
        ? e.text.replace(/\n */g, `<br/>`).replace(/ /g, `&nbsp;`)
        : e.text.replace(/\n */g, `<br/>`)
      : e.type === `strong`
        ? `<strong>${e.tokens?.map(a).join(``)}</strong>`
        : e.type === `em`
          ? `<em>${e.tokens?.map(a).join(``)}</em>`
          : e.type === `paragraph`
            ? `<p>${e.tokens?.map(a).join(``)}</p>`
            : e.type === `space`
              ? ``
              : e.type === `html`
                ? `${e.text}`
                : e.type === `escape`
                  ? e.text
                  : (i.warn(`Unsupported markdown: ${e.type}`), e.raw);
  }
  return (l(a, `output`), r.map(a).join(``));
}
function D(e) {
  return Intl.Segmenter
    ? [...new Intl.Segmenter().segment(e)].map((e) => e.segment)
    : [...e];
}
function O(e, t) {
  return k(e, [], D(t.content), t.type);
}
function k(e, t, n, r) {
  if (n.length === 0)
    return [
      { content: t.join(``), type: r },
      { content: ``, type: r },
    ];
  let [i, ...a] = n,
    o = [...t, i];
  return e([{ content: o.join(``), type: r }])
    ? k(e, o, a, r)
    : (t.length === 0 && i && (t.push(i), n.shift()),
      [
        { content: t.join(``), type: r },
        { content: n.join(``), type: r },
      ]);
}
function A(e, t) {
  if (
    e.some(({ content: e }) =>
      e.includes(`
`),
    )
  )
    throw Error(`splitLineToFitWidth does not support newlines in the line`);
  return j(e, t);
}
function j(e, t, n = [], r = []) {
  if (e.length === 0) return (r.length > 0 && n.push(r), n.length > 0 ? n : []);
  let i = ``;
  e[0].content === ` ` && ((i = ` `), e.shift());
  let a = e.shift() ?? { content: ` `, type: `normal` },
    o = [...r];
  if ((i !== `` && o.push({ content: i, type: `normal` }), o.push(a), t(o)))
    return j(e, t, n, o);
  if (r.length > 0) (n.push(r), e.unshift(a));
  else if (a.content) {
    let [r, i] = O(t, a);
    (n.push([r]), i.content && e.unshift(i));
  }
  return j(e, t, n);
}
function M(e, t) {
  t && e.attr(`style`, t);
}
async function N(e, t, n, r, i = !1, a = m()) {
  let o = e.append(`foreignObject`);
  (o.attr(`width`, `${Math.min(10 * n, V)}px`),
    o.attr(`height`, `${Math.min(10 * n, V)}px`));
  let s = o.append(`xhtml:div`),
    c = d(t.label)
      ? await p(
          t.label.replace(
            g.lineBreakRegex,
            `
`,
          ),
          a,
        )
      : f(t.label, a),
    l = t.isNode ? `nodeLabel` : `edgeLabel`,
    u = s.append(`span`);
  (u.html(c),
    M(u, t.labelStyle),
    u.attr(`class`, `${l} ${r}`),
    M(s, t.labelStyle),
    s.style(`display`, `table-cell`),
    s.style(`white-space`, `nowrap`),
    s.style(`line-height`, `1.5`),
    n !== 1 / 0 &&
      (s.style(`max-width`, n + `px`), s.style(`text-align`, `center`)),
    s.attr(`xmlns`, `http://www.w3.org/1999/xhtml`),
    i && s.attr(`class`, `labelBkg`));
  let h = s.node().getBoundingClientRect();
  return (
    h.width === n &&
      (s.style(`display`, `table`),
      s.style(`white-space`, `break-spaces`),
      s.style(`width`, n + `px`),
      (h = s.node().getBoundingClientRect())),
    o.node()
  );
}
function P(e, t, n, r = !1) {
  let i = e
    .append(`tspan`)
    .attr(`class`, `text-outer-tspan`)
    .attr(`x`, 0)
    .attr(`y`, t * n - 0.1 + `em`)
    .attr(`dy`, n + `em`);
  return (r && i.attr(`text-anchor`, `middle`), i);
}
function F(e, t, n) {
  let r = e.append(`text`),
    i = P(r, 1, t);
  z(i, n);
  let a = i.node().getComputedTextLength();
  return (r.remove(), a);
}
function I(e, t, n) {
  let r = e.append(`text`),
    i = P(r, 1, t);
  z(i, [{ content: n, type: `normal` }]);
  let a = i.node()?.getBoundingClientRect();
  return (a && r.remove(), a);
}
function L(e, t, n, r = !1, i = !1) {
  let a = 1.1,
    o = t.append(`g`),
    s = o
      .insert(`rect`)
      .attr(`class`, `background`)
      .attr(`style`, `stroke: none`),
    c = o.append(`text`).attr(`y`, `-10.1`);
  i && c.attr(`text-anchor`, `middle`);
  let u = 0;
  for (let t of n) {
    let n = l((t) => F(o, a, t) <= e, `checkWidth`),
      r = n(t) ? [t] : A(t, n);
    for (let e of r) (z(P(c, u, a, i), e), u++);
  }
  if (r) {
    let e = c.node().getBBox();
    return (
      s
        .attr(`x`, e.x - 2)
        .attr(`y`, e.y - 2)
        .attr(`width`, e.width + 4)
        .attr(`height`, e.height + 4),
      o.node()
    );
  }
  return c.node();
}
function R(e) {
  return e.replace(/&(amp|lt|gt);/g, (e, t) => {
    switch (t) {
      case `amp`:
        return `&`;
      case `lt`:
        return `<`;
      case `gt`:
        return `>`;
      default:
        return e;
    }
  });
}
function z(e, t) {
  (e.text(``),
    t.forEach((t, n) => {
      let r = e
        .append(`tspan`)
        .attr(`font-style`, t.type === `em` ? `italic` : `normal`)
        .attr(`class`, `text-inner-tspan`)
        .attr(`font-weight`, t.type === `strong` ? `bold` : `normal`);
      n === 0 ? r.text(R(t.content)) : r.text(` ` + R(t.content));
    }));
}
async function B(e, t = {}) {
  let n = [];
  e.replace(
    /(fa[bklrs]?):fa-([\w-]+)/g,
    (e, r, i) => (
      n.push(
        (async () => {
          let n = `${r}:${i}`;
          return (await v(n))
            ? await y(n, void 0, { class: `label-icon` })
            : `<i class='${f(e, t).replace(`:`, ` `)}'></i>`;
        })(),
      ),
      e
    ),
  );
  let r = await Promise.all(n);
  return e.replace(/(fa[bklrs]?):fa-([\w-]+)/g, () => r.shift() ?? ``);
}
var V, H;
function U() {
  return (U = e(() => {
    (_(),
      c(),
      h(),
      o(),
      u(),
      r(),
      n(),
      x(),
      l(S, `preprocessMarkdown`),
      l(C, `nonMarkdownToLines`),
      l(w, `markdownToLines`),
      l(T, `nonMarkdownToHTML`),
      l(E, `markdownToHTML`),
      l(D, `splitTextToChars`),
      l(O, `splitWordToFitWidth`),
      l(k, `splitWordToFitWidthRecursion`),
      l(A, `splitLineToFitWidth`),
      l(j, `splitLineToFitWidthRecursion`),
      l(M, `applyStyle`),
      (V = 16384),
      l(N, `addHtmlSpan`),
      l(P, `createTspan`),
      l(F, `computeWidthOfText`),
      l(I, `computeDimensionOfText`),
      l(L, `createFormattedText`),
      l(R, `decodeHTMLEntities`),
      l(z, `updateTextContentAndStyles`),
      l(B, `replaceIconSubstring`),
      (H = l(
        async (
          e,
          t = ``,
          {
            style: n = ``,
            isTitle: r = !1,
            classes: o = ``,
            useHtmlLabels: c = !0,
            markdown: l = !0,
            isNode: u = !0,
            width: f = 200,
            addSvgBackground: p = !1,
          } = {},
          m,
        ) => {
          if (
            (i.debug(
              `XYZ createText`,
              t,
              n,
              r,
              o,
              c,
              u,
              `addSvgBackground: `,
              p,
            ),
            c)
          ) {
            let r = l ? E(t, m) : T(t),
              i = await B(s(r), m),
              a = t.replace(/\\\\/g, `\\`);
            return await N(
              e,
              {
                isNode: u,
                label: d(t) ? a : i,
                labelStyle: n.replace(`fill:`, `color:`),
              },
              f,
              o,
              p,
              m,
            );
          }
          {
            let i = s(t.replace(/<br\s*\/?>/g, `<br/>`)),
              o = L(
                f,
                e,
                l ? w(i.replace(`<br>`, `<br/>`), m) : C(i),
                t ? p : !1,
                !u,
              );
            if (u) {
              /stroke:/.exec(n) && (n = n.replace(`stroke:`, `lineColor:`));
              let e = n
                .replace(/stroke:[^;]+;?/g, ``)
                .replace(/stroke-width:[^;]+;?/g, ``)
                .replace(/fill:[^;]+;?/g, ``)
                .replace(/color:/g, `fill:`);
              a(o).attr(`style`, e);
            } else {
              let e = n
                .replace(/stroke:[^;]+;?/g, ``)
                .replace(/stroke-width:[^;]+;?/g, ``)
                .replace(/fill:[^;]+;?/g, ``)
                .replace(/background:/g, `fill:`);
              a(o)
                .select(`rect`)
                .attr(`style`, e.replace(/background:/g, `fill:`));
              let t = n
                .replace(/stroke:[^;]+;?/g, ``)
                .replace(/stroke-width:[^;]+;?/g, ``)
                .replace(/fill:[^;]+;?/g, ``)
                .replace(/color:/g, `fill:`);
              a(o).select(`text`).attr(`style`, t);
            }
            return (
              r
                ? a(o)
                    .selectAll(`tspan.text-outer-tspan`)
                    .classed(`title-row`, !0)
                : a(o).selectAll(`tspan.text-outer-tspan`).classed(`row`, !0),
              o
            );
          }
        },
        `createText`,
      )));
  }))();
}
export { x as a, b as i, H as n, U as r, I as t };
//# sourceMappingURL=chunk-Q4XR5HBZ-83f39cb6da41.js.map
