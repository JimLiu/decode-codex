import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  Hcn as n,
  Nin as r,
  Oin as i,
  Rin as a,
  Ucn as o,
  ZS as s,
  cfn as c,
  eC as l,
  eln as u,
  sfn as d,
  tC as f,
} from "./app-shared-122c56612a72.js";
import {
  Ir as p,
  Uln as m,
  Vln as h,
  XFt as g,
  YFt as _,
  zr as v,
} from "./app-initial-69cd8dbddec5.js";
function y(e) {
  let t = (0, D.c)(9),
    { post: n } = e,
    r,
    i;
  if (
    (t[0] === n
      ? ((r = t[1]), (i = t[2]))
      : ((r = b(n)), (i = r.trim()), (t[0] = n), (t[1] = r), (t[2] = i)),
    i === ``)
  )
    return null;
  let a;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = { kind: `base` }), (t[3] = a))
    : (a = t[3]);
  let o;
  t[4] === r
    ? (o = t[5])
    : ((o = (0, k.jsx)(v, {
        allowBasicHtml: !0,
        className: `text-default`,
        components: M,
        extensions: j,
        externalResourcePolicy: `restricted`,
        textStyle: a,
        children: r,
      })),
      (t[4] = r),
      (t[5] = o));
  let s;
  return (
    t[6] !== n.url || t[7] !== o
      ? ((s = (0, k.jsx)(`div`, {
          className: `mt-7 border-t border-subtle pt-7`,
          children: (0, k.jsx)(A, { value: n.url, children: o }),
        })),
        (t[6] = n.url),
        (t[7] = o),
        (t[8] = s))
      : (s = t[8]),
    s
  );
}
function b(e) {
  let [t, ...n] = e.bodyMarkdown.split(`
`);
  if (t?.trim() !== `# ${e.title.trim()}`) return e.bodyMarkdown;
  let r = n
    .join(
      `
`,
    )
    .trimStart();
  if (e.summary == null) return r;
  let i = r.search(/\n\s*\n/);
  return (i === -1 ? r : r.slice(0, i)).replace(/\s+/g, ` `).trim() ===
    e.summary.replace(/\s+/g, ` `).trim()
    ? i === -1
      ? ``
      : r.slice(i).trimStart()
    : r;
}
function x(e) {
  let t = (0, D.c)(17),
    r,
    i,
    a,
    o;
  if (t[0] !== e) {
    let {
      children: n,
      className: s,
      href: c,
      onAuxClick: l,
      onClick: u,
      rel: d,
      target: f,
      ...p
    } = e;
    ((r = n),
      (i = s),
      (a = c),
      (o = p),
      (t[0] = e),
      (t[1] = r),
      (t[2] = i),
      (t[3] = a),
      (t[4] = o));
  } else ((r = t[1]), (i = t[2]), (a = t[3]), (o = t[4]));
  let s = (0, O.useContext)(A);
  if (a == null) {
    let e;
    return (
      t[5] === r
        ? (e = t[6])
        : ((e = (0, k.jsx)(k.Fragment, { children: r })),
          (t[5] = r),
          (t[6] = e)),
      e
    );
  }
  let c;
  t[7] === i
    ? (c = t[8])
    : ((c = n(`cursor-interaction text-info underline underline-offset-2`, i)),
      (t[7] = i),
      (t[8] = c));
  let l;
  t[9] !== a || t[10] !== s
    ? ((l = new URL(a, s).toString()), (t[9] = a), (t[10] = s), (t[11] = l))
    : (l = t[11]);
  let u;
  return (
    t[12] !== r || t[13] !== o || t[14] !== c || t[15] !== l
      ? ((u = (0, k.jsx)(h, {
          ...o,
          className: c,
          href: l,
          initiator: `markdown_link_click`,
          isBrowserEnabled: !1,
          openTarget: `external-browser`,
          requiresConfirmation: !0,
          children: r,
        })),
        (t[12] = r),
        (t[13] = o),
        (t[14] = c),
        (t[15] = l),
        (t[16] = u))
      : (u = t[16]),
    u
  );
}
function S(e) {
  let t = (0, D.c)(5),
    { children: r, className: i } = e,
    a;
  t[0] === i
    ? (a = t[1])
    : ((a = n(`mt-7 mb-1 text-lg leading-6 font-semibold first:mt-0`, i)),
      (t[0] = i),
      (t[1] = a));
  let o;
  return (
    t[2] !== r || t[3] !== a
      ? ((o = (0, k.jsx)(`h3`, { className: a, children: r })),
        (t[2] = r),
        (t[3] = a),
        (t[4] = o))
      : (o = t[4]),
    o
  );
}
function C(e) {
  let t = (0, D.c)(8),
    r,
    i;
  t[0] === e
    ? ((r = t[1]), (i = t[2]))
    : (({ className: r, ...i } = e), (t[0] = e), (t[1] = r), (t[2] = i));
  let a;
  t[3] === r
    ? (a = t[4])
    : ((a = n(`mb-4 text-lg leading-6 text-secondary last:mb-0`, r)),
      (t[3] = r),
      (t[4] = a));
  let o;
  return (
    t[5] !== i || t[6] !== a
      ? ((o = (0, k.jsx)(`p`, { ...i, className: a })),
        (t[5] = i),
        (t[6] = a),
        (t[7] = o))
      : (o = t[7]),
    o
  );
}
function w(e) {
  let t = (0, D.c)(8),
    r,
    i;
  t[0] === e
    ? ((r = t[1]), (i = t[2]))
    : (({ className: r, ...i } = e), (t[0] = e), (t[1] = r), (t[2] = i));
  let a;
  t[3] === r
    ? (a = t[4])
    : ((a = n(
        `mb-4 list-disc space-y-2 ps-5 text-lg leading-6 text-secondary last:mb-0`,
        r,
      )),
      (t[3] = r),
      (t[4] = a));
  let o;
  return (
    t[5] !== i || t[6] !== a
      ? ((o = (0, k.jsx)(`ul`, { ...i, className: a })),
        (t[5] = i),
        (t[6] = a),
        (t[7] = o))
      : (o = t[7]),
    o
  );
}
function T(e) {
  let t = (0, D.c)(8),
    r,
    i;
  t[0] === e
    ? ((r = t[1]), (i = t[2]))
    : (({ className: r, ...i } = e), (t[0] = e), (t[1] = r), (t[2] = i));
  let a;
  t[3] === r
    ? (a = t[4])
    : ((a = n(
        `mb-4 list-decimal space-y-2 ps-5 text-lg leading-6 text-secondary last:mb-0`,
        r,
      )),
      (t[3] = r),
      (t[4] = a));
  let o;
  return (
    t[5] !== i || t[6] !== a
      ? ((o = (0, k.jsx)(`ol`, { ...i, className: a })),
        (t[5] = i),
        (t[6] = a),
        (t[7] = o))
      : (o = t[7]),
    o
  );
}
function E(e) {
  let t = (0, D.c)(8),
    r,
    i;
  t[0] === e
    ? ((r = t[1]), (i = t[2]))
    : (({ className: r, ...i } = e), (t[0] = e), (t[1] = r), (t[2] = i));
  let a;
  t[3] === r ? (a = t[4]) : ((a = n(`ps-0.5`, r)), (t[3] = r), (t[4] = a));
  let o;
  return (
    t[5] !== i || t[6] !== a
      ? ((o = (0, k.jsx)(`li`, { ...i, className: a })),
        (t[5] = i),
        (t[6] = a),
        (t[7] = o))
      : (o = t[7]),
    o
  );
}
var D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    ((D = d()),
      o(),
      (O = c()),
      m(),
      p(),
      (k = u()),
      (A = (0, O.createContext)(
        `https://developers.openai.com/codex/changelog`,
      )),
      (j = [{ breaks: !1 }]),
      (M = {
        a: x,
        h1: S,
        h2: S,
        h3: S,
        h4: S,
        h5: S,
        h6: S,
        li: E,
        ol: T,
        p: C,
        ul: w,
      }));
  }))();
}
function P(e) {
  let i = (0, F.c)(45),
    { onClose: o, post: c } = e,
    u = a(),
    d = c.image,
    f = d != null,
    p;
  i[0] === u
    ? (p = i[1])
    : ((p = u.formatMessage({
        id: `changelogModal.close`,
        defaultMessage: `Close changelog`,
        description: `Accessible label for closing a changelog modal`,
      })),
      (i[0] = u),
      (i[1] = p));
  let m;
  i[2] === o
    ? (m = i[3])
    : ((m = (e) => {
        e || o();
      }),
      (i[2] = o),
      (i[3] = m));
  let h = f && `h-[720px]`,
    g;
  i[4] === h
    ? (g = i[5])
    : ((g = n(
        `min-h-0 max-h-[min(720px,calc((100dvh-2rem)/var(--codex-window-zoom)))] overflow-y-auto`,
        h,
      )),
      (i[4] = h),
      (i[5] = g));
  let v;
  i[6] === d
    ? (v = i[7])
    : ((v =
        d == null
          ? null
          : (0, I.jsx)(`div`, {
              className: `aspect-video w-full overflow-hidden`,
              children: (0, I.jsx)(`img`, {
                alt: ``,
                className: `h-full w-full object-cover`,
                decoding: `async`,
                referrerPolicy: `no-referrer`,
                src: d,
              }),
            })),
      (i[6] = d),
      (i[7] = v));
  let b = f ? `pt-6` : `pt-7`,
    x;
  i[8] === b
    ? (x = i[9])
    : ((x = n(`px-7 pb-8 select-text`, b)), (i[8] = b), (i[9] = x));
  let S = !f && `pe-10`,
    C;
  i[10] === S
    ? (C = i[11])
    : ((C = n(
        `flex items-center gap-2 text-sm leading-5 font-medium text-tertiary`,
        S,
      )),
      (i[10] = S),
      (i[11] = C));
  let w = c.date,
    T;
  i[12] !== u || i[13] !== c.date
    ? ((T = u.formatDate(new Date(`${c.date}T00:00:00Z`), {
        day: `numeric`,
        month: `long`,
        timeZone: `UTC`,
      })),
      (i[12] = u),
      (i[13] = c.date),
      (i[14] = T))
    : (T = i[14]);
  let E;
  i[15] !== c.date || i[16] !== T
    ? ((E = (0, I.jsx)(`time`, { dateTime: w, children: T })),
      (i[15] = c.date),
      (i[16] = T),
      (i[17] = E))
    : (E = i[17]);
  let D;
  i[18] === c.version
    ? (D = i[19])
    : ((D =
        c.version == null
          ? null
          : (0, I.jsx)(_, {
              className: `font-mono font-medium tabular-nums`,
              children: (0, I.jsx)(r, {
                id: `changelogModal.version`,
                defaultMessage: `v{version}`,
                description: `Version badge in a Codex changelog modal`,
                values: { version: c.version },
              }),
            })),
      (i[18] = c.version),
      (i[19] = D));
  let O;
  i[20] !== E || i[21] !== D || i[22] !== C
    ? ((O = (0, I.jsxs)(`div`, { className: C, children: [E, D] })),
      (i[20] = E),
      (i[21] = D),
      (i[22] = C),
      (i[23] = O))
    : (O = i[23]);
  let k;
  i[24] === c.title
    ? (k = i[25])
    : ((k = (0, I.jsx)(l, {
        asChild: !0,
        children: (0, I.jsx)(`h2`, {
          className: `heading-lg mt-2 font-semibold text-default`,
          children: c.title,
        }),
      })),
      (i[24] = c.title),
      (i[25] = k));
  let A;
  i[26] !== c.summary || i[27] !== c.title
    ? ((A =
        c.summary == null
          ? (0, I.jsx)(t, {
              className: `sr-only`,
              children: (0, I.jsx)(r, {
                id: `changelogModal.description`,
                defaultMessage: `Changelog entry: {title}`,
                description: `Accessible description for a changelog entry without a summary`,
                values: { title: c.title },
              }),
            })
          : (0, I.jsx)(t, {
              asChild: !0,
              children: (0, I.jsx)(`p`, {
                className: `mt-2 max-w-prose text-lg leading-6 text-secondary`,
                children: c.summary,
              }),
            })),
      (i[26] = c.summary),
      (i[27] = c.title),
      (i[28] = A))
    : (A = i[28]);
  let j;
  i[29] === c
    ? (j = i[30])
    : ((j = (0, I.jsx)(y, { post: c })), (i[29] = c), (i[30] = j));
  let M;
  i[31] !== O || i[32] !== k || i[33] !== A || i[34] !== j || i[35] !== x
    ? ((M = (0, I.jsxs)(`article`, { className: x, children: [O, k, A, j] })),
      (i[31] = O),
      (i[32] = k),
      (i[33] = A),
      (i[34] = j),
      (i[35] = x),
      (i[36] = M))
    : (M = i[36]);
  let N;
  i[37] !== M || i[38] !== g || i[39] !== v
    ? ((N = (0, I.jsxs)(`div`, { className: g, children: [v, M] })),
      (i[37] = M),
      (i[38] = g),
      (i[39] = v),
      (i[40] = N))
    : (N = i[40]);
  let P;
  return (
    i[41] !== p || i[42] !== N || i[43] !== m
      ? ((P = (0, I.jsx)(s, {
          autoFocusCloseButton: !0,
          contentPosition: `scrollable`,
          dialogCloseLabel: p,
          open: !0,
          onOpenChange: m,
          size: `wide`,
          children: N,
        })),
        (i[41] = p),
        (i[42] = N),
        (i[43] = m),
        (i[44] = P))
      : (P = i[44]),
    P
  );
}
var F, I;
function L() {
  return (L = e(() => {
    ((F = d()), o(), i(), g(), f(), N(), (I = u()));
  }))();
}
L();
export { P as ChangelogModal };
//# sourceMappingURL=changelog-modal-f54863371900.js.map
