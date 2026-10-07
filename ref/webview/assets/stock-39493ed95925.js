import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
import {
  Ckn as a,
  Gwn as o,
  Kwn as s,
  Wwn as c,
  Ywn as l,
  ckn as u,
  qwn as d,
} from "./app-initial-69cd8dbddec5.js";
import { n as f, t as p } from "./card-846ea49c89d5.js";
import { n as m, r as h } from "./linked-reference-f733e8253aae.js";
function g(e) {
  let t = (0, v.c)(15),
    { reference: r } = e,
    i = n(),
    a;
  if (t[0] !== i || t[1] !== r) {
    let e = l(r.stock),
      n = l(e?.asset),
      f = l(e?.price),
      h = s(r.ticker) ?? s(n?.ticker),
      g = s(n?.name),
      v = d(f?.price),
      x = d(f?.change),
      S = d(f?.change_percent),
      C = u(r),
      w =
        g == null && h == null
          ? i.formatMessage({
              id: `chatgpt.contentReferences.stock.title`,
              defaultMessage: `Stock`,
              description: `Fallback title for a stock content reference card`,
            })
          : [g, h == null ? null : `(${h})`].filter(Boolean).join(` `),
      T =
        v == null
          ? null
          : c(v, { maximumFractionDigits: 2, minimumFractionDigits: 2 }),
      E = x == null ? null : _(x),
      D;
    t[3] === S
      ? (D = t[4])
      : ((D = S == null ? null : `(${_(S * 100)}%)`), (t[3] = S), (t[4] = D));
    let O = D,
      k;
    t[5] === T
      ? (k = t[6])
      : ((k =
          T == null
            ? null
            : (0, y.jsx)(`div`, {
                className: `text-2xl font-semibold`,
                children: T,
              })),
        (t[5] = T),
        (t[6] = k));
    let A;
    t[7] !== x || t[8] !== S || t[9] !== E || t[10] !== O
      ? ((A =
          x == null && S == null
            ? null
            : (0, y.jsxs)(`div`, {
                className:
                  (x ?? S ?? 0) < 0
                    ? `text-red-500`
                    : `text-green-600 dark:text-green-400`,
                children: [E, x != null && S != null ? b : null, O],
              })),
        (t[7] = x),
        (t[8] = S),
        (t[9] = E),
        (t[10] = O),
        (t[11] = A))
      : (A = t[11]);
    let j;
    (t[12] !== k || t[13] !== A
      ? ((j = (0, y.jsxs)(`div`, {
          className: `flex flex-wrap items-baseline gap-x-3 gap-y-1`,
          children: [k, A],
        })),
        (t[12] = k),
        (t[13] = A),
        (t[14] = j))
      : (j = t[14]),
      (a = (0, y.jsxs)(p, {
        title: w,
        children: [
          j,
          C == null
            ? null
            : (0, y.jsx)(`div`, {
                className: `mt-2`,
                children: (0, y.jsx)(m, { href: C, children: o(C) }),
              }),
        ],
      })),
      (t[0] = i),
      (t[1] = r),
      (t[2] = a));
  } else a = t[2];
  return a;
}
function _(e) {
  let t = c(Math.abs(e), {
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  });
  return `${e < 0 ? `-` : `+`}${t}`;
}
var v, y, b;
function x() {
  return (x = e(() => {
    ((v = i()), a(), t(), f(), h(), (y = r()), (b = ` `));
  }))();
}
x();
export { g as ChatGptStockReference };
//# sourceMappingURL=stock-39493ed95925.js.map
