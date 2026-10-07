import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  EJt as n,
  Qht as r,
  UZt as i,
  Zht as a,
  eA as o,
  v4t as s,
  vYt as c,
  yJt as l,
} from "./app-shared-122c56612a72.js";
import { DUn as u, OUn as d, jUn as f } from "./app-initial-69cd8dbddec5.js";
function p(e, t = e.length) {
  let n =
      /%|\\verb\*?(?=[^a-zA-Z])|\\(?:begin|end)\s*\{([\w*@-]+)\}|\\(?:[a-zA-Z@]+|[^\r\n])|\$\$?|[{}]/g,
    r = null,
    i = [],
    a = 0;
  for (let o = n.exec(e); o != null && o.index < t; o = n.exec(e)) {
    let s = o[0];
    if (s === `%`) {
      let o = e.indexOf(
        `
`,
        n.lastIndex,
      );
      if (o === -1 || o >= t)
        return {
          comment: !0,
          verbatim: !1,
          math: r != null || i.length > 0,
          depth: a,
        };
      n.lastIndex = o + 1;
    } else if (s === `\\verb` || s === `\\verb*`) {
      let o = e[n.lastIndex];
      if (o == null || /\s/.test(o)) continue;
      let s = e.indexOf(
          `
`,
          n.lastIndex,
        ),
        c = e.indexOf(o, n.lastIndex + 1),
        l = c !== -1 && (s === -1 || c < s) ? c + 1 : s;
      if (l === -1 || l > t)
        return {
          comment: !1,
          verbatim: !0,
          math: r != null || i.length > 0,
          depth: a,
        };
      n.lastIndex = l;
    } else if (o[1] != null) {
      if (n.lastIndex > t) break;
      let r = o[1],
        c = s.startsWith(`\\begin`);
      if (c && h.has(r)) {
        let i = `\\end{${r}}`,
          o = e.indexOf(i, n.lastIndex);
        if (o === -1 || o >= t)
          return { comment: !1, verbatim: !0, math: !1, depth: a };
        n.lastIndex = o + i.length;
      } else
        ((a = Math.max(0, a + (c ? 1 : -1))),
          g.has(r) && (c ? i.push(r) : i.at(-1) === r && i.pop()));
    } else
      s === `$` || s === `$$`
        ? r === s
          ? (r = null)
          : (r ??= s)
        : s === `\\(` || s === `\\[`
          ? ((r = s === `\\(` ? `\\)` : `\\]`), s === `\\[` && a++)
          : s === r
            ? (s === `\\]` && (a = Math.max(0, a - 1)), (r = null))
            : (s === `{` || s === `}`) &&
              (a = Math.max(0, a + (s === `{` ? 1 : -1)));
  }
  return {
    comment: !1,
    verbatim: !1,
    math: r != null || i.length > 0,
    depth: a,
  };
}
function m(e, t) {
  let n = 0;
  for (let r = t - 1; r >= 0 && e[r] === `\\`; r--) n++;
  return n % 2 == 1;
}
var h, g;
function _() {
  return (_ = e(() => {
    ((h = new Set([
      `verbatim`,
      `verbatim*`,
      `Verbatim`,
      `BVerbatim`,
      `LVerbatim`,
      `lstlisting`,
      `minted`,
    ])),
      (g = new Set([
        `math`,
        `displaymath`,
        `equation`,
        `equation*`,
        `align`,
        `align*`,
        `alignat`,
        `alignat*`,
        `flalign`,
        `flalign*`,
        `gather`,
        `gather*`,
        `multline`,
        `multline*`,
        `eqnarray`,
        `eqnarray*`,
      ])));
  }))();
}
function v(e) {
  let t = new Set();
  for (let n of e.matchAll(
    /\\includegraphics\*?\s*(?:\[[^\]]*\]\s*)?\{\s*(images\/codex-[a-f0-9]{64}\.(?:png|jpg))\s*\}/g,
  )) {
    let r = p(e, n.index);
    !r.comment && !r.verbatim && !m(e, n.index) && t.add(n[1]);
  }
  return [...t];
}
async function y(e) {
  let t = await crypto.subtle.digest(
    `SHA-256`,
    typeof e == `string` ? new TextEncoder().encode(e) : e,
  );
  return `images/codex-${Array.from(new Uint8Array(t), (e) => e.toString(16).padStart(2, `0`)).join(``)}`;
}
async function b(e, t) {
  if (t.size === 0 || t.size > 20971520) throw Error(`Image exceeds 20 MB`);
  let n = new Uint8Array(await t.arrayBuffer()),
    r = `png`,
    i = await createImageBitmap(t);
  try {
    if (i.width * i.height > 4e7)
      throw Error(`Image dimensions exceed the preview limit`);
    if (n[0] === 255 && n[1] === 216 && n[2] === 255) r = `jpg`;
    else if (n[0] !== 137 || n[1] !== 80 || n[2] !== 78 || n[3] !== 71) {
      let e = document.createElement(`canvas`);
      ((e.width = i.width), (e.height = i.height));
      let t = e.getContext(`2d`);
      if (t == null) throw Error(`Image conversion is unavailable`);
      t.drawImage(i, 0, 0);
      let r = await new Promise((t) => e.toBlob(t, `image/png`));
      if (r == null) throw Error(`Image conversion failed`);
      n = new Uint8Array(await r.arrayBuffer());
    }
  } finally {
    i.close();
  }
  if (n.byteLength > 20971520) throw Error(`Image exceeds 20 MB`);
  return { path: `${await y(e ?? n)}.${r}`, bytes: n };
}
function x(e) {
  if (
    e.length > 64 ||
    e.some(
      (e) =>
        !O.test(e.path) ||
        e.bytes.byteLength === 0 ||
        e.bytes.byteLength > 20971520,
    ) ||
    new Set(e.map((e) => e.path.toLowerCase())).size !== e.length ||
    e.reduce((e, t) => e + t.bytes.byteLength, 0) > 104857600
  )
    throw Error(`Images exceed the document preview limit`);
}
function S(e, t, n, r, i) {
  if (!O.test(r)) throw Error(`Invalid document image path`);
  let a = i
      .replace(/\s+/g, ` `)
      .replace(/[\\{}%$&#_^~]/g, (e) =>
        e === `\\`
          ? `\\textbackslash{}`
          : e === `^`
            ? `\\textasciicircum{}`
            : e === `~`
              ? `\\textasciitilde{}`
              : `\\${e}`,
      ),
    o = `\n\\begin{figure}[htbp]\n  \\centering\n  \\includegraphics[width=0.8\\linewidth]{${r}}\n${a.trim() ? `  \\caption{${a}}\n` : ``}\\end{figure}\n`,
    s = [...e.matchAll(/\\begin\s*\{document\}/g)].find((t) =>
      E(e, t.index, 0),
    ),
    c = [...e.matchAll(/\\end\s*\{document\}/g)].find((t) => E(e, t.index, 1)),
    l =
      s != null &&
      t >= s.index + s[0].length &&
      t <= n &&
      n <= (c?.index ?? e.length) &&
      E(e, t, 1) &&
      E(e, n, 1) &&
      !/[\\{}%$[\]]/.test(e.slice(t, n)) &&
      ![
        ...e.matchAll(
          /\\(?:begin|end)\s*\{[^}]*\}|\\(?:[a-zA-Z@]+|[^\r\n])(?:\s*\[[^\]]*\])?\s*/g,
        ),
      ].some(
        (n) =>
          (t > n.index && t < n.index + n[0].length) ||
          (t === n.index + n[0].length && e[t] === `{`),
      ),
    u = l ? t : (c?.index ?? e.length);
  if (s == null || !E(e, u, 1))
    throw Error(`Insert images inside a complete document environment`);
  let d = e.slice(0, u) + o + e.slice(l ? n : u),
    f = u + o.length;
  if (
    ![
      ...e
        .slice(0, s.index)
        .matchAll(
          /\\(?:usepackage|RequirePackage)\s*(?:\[[^\]]*\]\s*)?\{[^}]*\bgraphicx\b[^}]*\}/g,
        ),
    ].some((t) => E(e, t.index, 0))
  ) {
    let e = s.index;
    ((d =
      d.slice(0, e) +
      `\\usepackage{graphicx}
` +
      d.slice(e)),
      e <= f && (f += 22));
  }
  return { code: d, cursor: f };
}
async function C(e, n, r) {
  let i = v(r);
  return i.length === 0
    ? []
    : w(
        e,
        (
          await t.workspaceFiles.getMetadata?.({
            hostId: e,
            path: n,
            includeCanonicalPath: !0,
          })
        )?.canonicalPath ?? n,
        i,
      );
}
async function w(e, n, a) {
  if (a.length > 64 || a.some((e) => !O.test(e)))
    throw Error(`Invalid document image paths`);
  let o = l(n);
  if (o == null) throw Error(`Document directory is unavailable`);
  let c = [];
  for (let n of a) {
    let a = await t.workspaceFiles.read({
      hostId: e,
      path: s(o, n),
      representation: `blob`,
      maxBytes: i,
    });
    if (!(`blob` in a)) throw Error(`Image bytes are unavailable`);
    (c.push({ path: n, bytes: r(a.blob) }), x(c));
  }
  return c;
}
async function T(e, n, a) {
  x([a]);
  let o = l(n),
    c = t.workspaceFiles;
  if (o == null || c.write == null || c.createDirectory == null)
    throw Error(`Image saving is unavailable on this host`);
  await c.createDirectory({ hostId: e, path: s(o, `images`) });
  let u = s(o, a.path),
    d = await c.write({
      hostId: e,
      path: u,
      bytes: a.bytes,
      ifMatch: `missing`,
    });
  if (d.outcome === `too-large`)
    throw Error(`Image exceeds the file size limit`);
  if (d.outcome === `conflict`) {
    let t = await c.read({
        hostId: e,
        path: u,
        representation: `blob`,
        maxBytes: i,
      }),
      n = `blob` in t ? r(t.blob) : null;
    if (
      n == null ||
      n.length !== a.bytes.length ||
      !n.every((e, t) => e === a.bytes[t])
    )
      throw Error(
        `An image with this filename already exists and has different contents`,
      );
  }
}
function E(e, t, n) {
  let r = p(e, t);
  return !r.comment && !r.verbatim && !r.math && r.depth === n && !m(e, t);
}
async function D(e, t) {
  x(t);
  let n = { "document.tex": d(e) };
  for (let e of t) n[e.path] = e.bytes;
  return new Promise((e, t) =>
    f(n, { level: 0 }, (n, r) => {
      n == null
        ? e(new Blob([new Uint8Array(r)], { type: `application/zip` }))
        : t(n);
    }),
  );
}
var O;
function k() {
  return (k = e(() => {
    (u(),
      c(),
      _(),
      o(),
      a(),
      n(),
      (O = /^images\/codex-[a-f0-9]{64}\.(?:png|jpg)$/));
  }))();
}
export {
  k as a,
  b as c,
  y as i,
  w as l,
  D as n,
  S as o,
  v as r,
  C as s,
  x as t,
  T as u,
};
//# sourceMappingURL=images-7a0982f81c29.js.map
