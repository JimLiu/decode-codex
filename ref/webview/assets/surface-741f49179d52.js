import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Kmt as n,
  MS as r,
  NS as i,
  Nin as a,
  Oin as o,
  Ucn as s,
  cfn as c,
  eln as l,
  sfn as u,
} from "./app-shared-122c56612a72.js";
import { Ir as d, Lr as f } from "./app-initial-69cd8dbddec5.js";
function p(e) {
  let n = (0, x.c)(7),
    { background: r, className: i, children: a, overflow: o } = e,
    s = r === void 0 ? `subtle` : r,
    c = o === void 0 ? `clip` : o,
    l = s === `normal` ? `bg-surface` : `bg-text/5`,
    u = c === `auto` ? `overflow-auto` : `overflow-clip`,
    d;
  n[0] !== i || n[1] !== l || n[2] !== u
    ? ((d = t(`relative rounded-lg`, l, u, i)),
      (n[0] = i),
      (n[1] = l),
      (n[2] = u),
      (n[3] = d))
    : (d = n[3]);
  let f;
  return (
    n[4] !== a || n[5] !== d
      ? ((f = (0, C.jsx)(`div`, { className: d, children: a })),
        (n[4] = a),
        (n[5] = d),
        (n[6] = f))
      : (f = n[6]),
    f
  );
}
function m(e) {
  let t = (0, x.c)(15),
    {
      enableMetadataPreview: r,
      markdown: i,
      conversationId: a,
      cwd: o,
      hideCodeBlocks: s,
      hostId: c,
      isStreaming: l,
    } = e,
    u = r !== void 0 && r,
    d = a === void 0 ? null : a,
    p = o === void 0 ? null : o,
    m = l !== void 0 && l,
    g;
  t[0] !== u || t[1] !== i
    ? ((g = u ? n(i) : null), (t[0] = u), (t[1] = i), (t[2] = g))
    : (g = t[2]);
  let _ = g,
    v = _?.body ?? i,
    y;
  t[3] === _
    ? (y = t[4])
    : ((y =
        _ != null && _.entries.length > 0
          ? (0, C.jsx)(h, { entries: _.entries })
          : null),
      (t[3] = _),
      (t[4] = y));
  let b;
  t[5] !== d ||
  t[6] !== p ||
  t[7] !== s ||
  t[8] !== c ||
  t[9] !== m ||
  t[10] !== v
    ? ((b = (0, C.jsx)(f, {
        className: `text-size-chat`,
        conversationId: d,
        hideCodeBlocks: s,
        hostId: c,
        isStreaming: m,
        cwd: p,
        children: v,
      })),
      (t[5] = d),
      (t[6] = p),
      (t[7] = s),
      (t[8] = c),
      (t[9] = m),
      (t[10] = v),
      (t[11] = b))
    : (b = t[11]);
  let S;
  return (
    t[12] !== y || t[13] !== b
      ? ((S = (0, C.jsxs)(`div`, { className: `px-4 py-3`, children: [y, b] })),
        (t[12] = y),
        (t[13] = b),
        (t[14] = S))
      : (S = t[14]),
    S
  );
}
function h(e) {
  let n = (0, x.c)(13),
    { entries: i } = e,
    [o, s] = (0, S.useState)(!1),
    c = i.length > T,
    l;
  n[0] !== i || n[1] !== o || n[2] !== c
    ? ((l = c && !o ? i.slice(0, T) : i),
      (n[0] = i),
      (n[1] = o),
      (n[2] = c),
      (n[3] = l))
    : (l = n[3]);
  let u = l,
    d;
  n[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, C.jsx)(`div`, {
        className: `mb-2 font-medium text-secondary`,
        children: (0, C.jsx)(a, {
          id: `markdown.metadata.title`,
          defaultMessage: `Metadata`,
          description: `Title for rendered Markdown file metadata`,
        }),
      })),
      (n[4] = d))
    : (d = n[4]);
  let f;
  n[5] === u
    ? (f = n[6])
    : ((f = (0, C.jsx)(_, { entries: u })), (n[5] = u), (n[6] = f));
  let p;
  n[7] !== o || n[8] !== c
    ? ((p = c
        ? (0, C.jsxs)(`button`, {
            type: `button`,
            "aria-expanded": o,
            className: `mt-1.5 inline-flex cursor-interaction items-center gap-1 text-secondary hover:text-default`,
            onClick: () => {
              s(g);
            },
            children: [
              (0, C.jsx)(`span`, {
                children: o
                  ? (0, C.jsx)(a, {
                      id: `markdown.metadata.showLess`,
                      defaultMessage: `Show less`,
                      description: `Disclosure control shown when a Markdown metadata preview can collapse additional fields`,
                    })
                  : (0, C.jsx)(a, {
                      id: `markdown.metadata.showMore`,
                      defaultMessage: `Show more`,
                      description: `Disclosure control shown when a Markdown metadata preview hides additional fields`,
                    }),
              }),
              (0, C.jsx)(r, {
                className: t(
                  `icon-2xs transition-transform`,
                  o ? `rotate-180` : `rotate-0`,
                ),
              }),
            ],
          })
        : null),
      (n[7] = o),
      (n[8] = c),
      (n[9] = p))
    : (p = n[9]);
  let m;
  return (
    n[10] !== f || n[11] !== p
      ? ((m = (0, C.jsxs)(`div`, {
          className: `mb-3 rounded-md border border-border/60 bg-text/5 px-3 py-2 text-xs`,
          children: [d, f, p],
        })),
        (n[10] = f),
        (n[11] = p),
        (n[12] = m))
      : (m = n[12]),
    m
  );
}
function g(e) {
  return !e;
}
function _(e) {
  let n = (0, x.c)(7),
    { className: r, entries: i } = e,
    a;
  n[0] === r
    ? (a = n[1])
    : ((a = t(
        `grid grid-cols-[minmax(0,8rem)_minmax(0,1fr)] gap-x-3 gap-y-1.5`,
        r,
      )),
      (n[0] = r),
      (n[1] = a));
  let o;
  n[2] === i ? (o = n[3]) : ((o = i.map(v)), (n[2] = i), (n[3] = o));
  let s;
  return (
    n[4] !== a || n[5] !== o
      ? ((s = (0, C.jsx)(`dl`, { className: a, children: o })),
        (n[4] = a),
        (n[5] = o),
        (n[6] = s))
      : (s = n[6]),
    s
  );
}
function v(e, t) {
  return (0, C.jsxs)(
    `div`,
    {
      className: `contents`,
      children: [
        (0, C.jsx)(`dt`, {
          className: `truncate font-mono text-secondary`,
          title: e.key,
          children: e.key,
        }),
        (0, C.jsx)(`dd`, {
          className: `min-w-0 text-default`,
          children: (0, C.jsx)(y, { value: e.value }),
        }),
      ],
    },
    `${e.key}-${t}`,
  );
}
function y(e) {
  let t = (0, x.c)(6),
    { value: n } = e;
  if (Array.isArray(n)) {
    let e;
    t[0] === n ? (e = t[1]) : ((e = n.map(b)), (t[0] = n), (t[1] = e));
    let r;
    return (
      t[2] === e
        ? (r = t[3])
        : ((r = (0, C.jsx)(`span`, {
            className: `flex min-w-0 flex-wrap gap-1`,
            children: e,
          })),
          (t[2] = e),
          (t[3] = r)),
      r
    );
  }
  let r = n.length === 0 ? w : n,
    i;
  return (
    t[4] === r
      ? (i = t[5])
      : ((i = (0, C.jsx)(`span`, {
          className: `font-mono break-words`,
          children: r,
        })),
        (t[4] = r),
        (t[5] = i)),
    i
  );
}
function b(e, t) {
  return (0, C.jsx)(
    `span`,
    {
      className: `max-w-full rounded-sm bg-text/10 px-1.5 py-0.5 font-mono break-words`,
      children: e.length === 0 ? w : e,
    },
    `${e}-${t}`,
  );
}
var x, S, C, w, T;
function E() {
  return (E = e(() => {
    ((x = u()), s(), (S = c()), o(), i(), d(), (C = l()), (w = `""`), (T = 8));
  }))();
}
export { E as i, p as n, m as r, h as t };
//# sourceMappingURL=surface-741f49179d52.js.map
