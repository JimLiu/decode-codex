import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
import {
  Kwn as a,
  Wwn as o,
  Ywn as s,
  qwn as c,
} from "./app-initial-69cd8dbddec5.js";
import { n as l, t as u } from "./card-846ea49c89d5.js";
function d(e) {
  let t = (0, m.c)(6),
    { reference: r } = e,
    i = n(),
    l;
  if (t[0] !== i || t[1] !== r.forecast) {
    let e = s(r.forecast),
      n = s(e?.location),
      d = s(e?.current),
      p = s(d?.temperature),
      m = s(d?.description),
      _ = Array.isArray(e?.daily) ? e.daily : [],
      v = c(p?.current),
      y = a(m?.description),
      b =
        a(n?.name) ??
        i.formatMessage({
          id: `chatgpt.contentReferences.forecast.title`,
          defaultMessage: `Weather`,
          description: `Fallback title for a weather forecast content reference card`,
        }),
      x =
        v == null
          ? null
          : (0, h.jsxs)(`div`, {
              className: `text-3xl font-semibold`,
              children: [o(v, { maximumFractionDigits: 0 }), g],
            }),
      S =
        y == null
          ? null
          : (0, h.jsx)(`div`, { className: `text-secondary`, children: y }),
      C;
    (t[3] !== x || t[4] !== S
      ? ((C = (0, h.jsxs)(`div`, {
          className: `flex flex-wrap items-baseline gap-x-3 gap-y-1`,
          children: [x, S],
        })),
        (t[3] = x),
        (t[4] = S),
        (t[5] = C))
      : (C = t[5]),
      (l = (0, h.jsxs)(u, {
        title: b,
        children: [
          C,
          _.length === 0
            ? null
            : (0, h.jsx)(`div`, {
                className: `mt-3 grid gap-2 sm:grid-cols-3`,
                children: _.slice(0, 3).map(f),
              }),
        ],
      })),
      (t[0] = i),
      (t[1] = r.forecast),
      (t[2] = l));
  } else l = t[2];
  return l;
}
function f(e, t) {
  return (0, h.jsx)(p, { day: e }, String(t));
}
function p(e) {
  let t = (0, m.c)(17),
    { day: n } = e,
    r,
    i,
    l,
    u,
    d,
    f;
  if (t[0] !== n) {
    f = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = s(n),
        t = s(e?.temperature),
        p = s(e?.description);
      if (
        ((u = c(t?.min)),
        (l = c(t?.max)),
        (i = a(p?.main)),
        u == null && l == null && i == null)
      ) {
        f = null;
        break bb0;
      }
      ((r = u == null ? null : `${o(u, { maximumFractionDigits: 0 })}${g}`),
        (d = l == null ? null : `${o(l, { maximumFractionDigits: 0 })}${g}`));
    }
    ((t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = l),
      (t[4] = u),
      (t[5] = d),
      (t[6] = f));
  } else
    ((r = t[1]), (i = t[2]), (l = t[3]), (u = t[4]), (d = t[5]), (f = t[6]));
  if (f !== Symbol.for(`react.early_return_sentinel`)) return f;
  let p = d,
    v;
  t[7] === i
    ? (v = t[8])
    : ((v =
        i == null
          ? null
          : (0, h.jsx)(`div`, { className: `font-medium`, children: i })),
      (t[7] = i),
      (t[8] = v));
  let y;
  t[9] !== p || t[10] !== r || t[11] !== l || t[12] !== u
    ? ((y =
        u == null && l == null
          ? null
          : (0, h.jsxs)(`div`, {
              className: `text-secondary`,
              children: [r, u != null && l != null ? _ : null, p],
            })),
      (t[9] = p),
      (t[10] = r),
      (t[11] = l),
      (t[12] = u),
      (t[13] = y))
    : (y = t[13]);
  let b;
  return (
    t[14] !== v || t[15] !== y
      ? ((b = (0, h.jsxs)(`div`, {
          className: `rounded-md border border-subtle p-2 text-sm`,
          children: [v, y],
        })),
        (t[14] = v),
        (t[15] = y),
        (t[16] = b))
      : (b = t[16]),
    b
  );
}
var m, h, g, _;
function v() {
  return (v = e(() => {
    ((m = i()), t(), l(), (h = r()), (g = `°`), (_ = ` / `));
  }))();
}
v();
export { d as ChatGptForecastReference };
//# sourceMappingURL=forecast-73a7bc91e9fa.js.map
