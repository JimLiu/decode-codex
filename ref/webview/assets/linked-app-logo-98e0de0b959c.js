import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Hi as n,
  LE as r,
  RE as i,
  Ucn as a,
  Ui as o,
  Vi as s,
  Wi as c,
  _w as l,
  cfn as u,
  eln as d,
  gw as f,
  m4 as p,
  nrt as m,
  rrt as h,
  s9 as g,
  sfn as _,
  vtt as v,
} from "./app-shared-122c56612a72.js";
import { b$t as y, y$t as b } from "./app-initial-69cd8dbddec5.js";
function x(e) {
  let i = (0, T.c)(23),
    { app: a, size: o, borderless: s } = e,
    u = o === void 0 ? `list` : o,
    d = s !== void 0 && s,
    f = a.client_app_type === `codex_generated_site`,
    p = a.client_app_type === `ads`,
    m;
  i[0] === a.logo_uri
    ? (m = i[1])
    : ((m = w(a.logo_uri)), (i[0] = a.logo_uri), (i[1] = m));
  let g = m,
    [_, v] = (0, E.useState)(null),
    [y, b] = (0, E.useState)(null),
    x = g != null && y === g,
    S = g != null && _ === g && !x,
    O;
  if (f) {
    let e = u === `detail` ? l : h,
      t;
    (i[2] === e
      ? (t = i[3])
      : ((t = (0, D.jsx)(r, {
          className: `shrink-0`,
          asset: e,
          focusable: `false`,
        })),
        (i[2] = e),
        (i[3] = t)),
      (O = t));
  } else if (p) {
    let e = u === `detail` ? n : c,
      t;
    (i[4] === e
      ? (t = i[5])
      : ((t = (0, D.jsx)(r, {
          className: `shrink-0`,
          asset: e,
          focusable: `false`,
        })),
        (i[4] = e),
        (i[5] = t)),
      (O = t));
  } else {
    let e = u === `detail` ? `text-xl` : `text-sm`,
      n;
    i[6] === e
      ? (n = i[7])
      : ((n = t(`font-medium text-secondary`, e)), (i[6] = e), (i[7] = n));
    let r;
    i[8] === a.name
      ? (r = i[9])
      : ((r = Array.from(a.name.trim())[0]?.toUpperCase()),
        (i[8] = a.name),
        (i[9] = r));
    let o;
    (i[10] !== n || i[11] !== r
      ? ((o = (0, D.jsx)(`span`, { className: n, children: r })),
        (i[10] = n),
        (i[11] = r),
        (i[12] = o))
      : (o = i[12]),
      (O = o));
  }
  let k = !S && O,
    A;
  i[13] !== x || i[14] !== S || i[15] !== g || i[16] !== u
    ? ((A =
        g != null && !x
          ? (0, D.jsx)(
              `img`,
              {
                className: t(
                  u === `detail` ? `size-10` : `size-6`,
                  `object-contain`,
                  !S && `hidden`,
                ),
                alt: ``,
                src: g,
                referrerPolicy: `no-referrer`,
                onLoad: () => {
                  (v(g), b(null));
                },
                onError: () => b(g),
              },
              g,
            )
          : null),
      (i[13] = x),
      (i[14] = S),
      (i[15] = g),
      (i[16] = u),
      (i[17] = A))
    : (A = i[17]);
  let j;
  return (
    i[18] !== d || i[19] !== u || i[20] !== k || i[21] !== A
      ? ((j = (0, D.jsxs)(C, { size: u, borderless: d, children: [k, A] })),
        (i[18] = d),
        (i[19] = u),
        (i[20] = k),
        (i[21] = A),
        (i[22] = j))
      : (j = i[22]),
    j
  );
}
function S(e) {
  let t = (0, T.c)(10),
    { app: n, borderless: r } = e,
    i = r !== void 0 && r,
    a;
  bb0: switch (n.type) {
    case `apple`: {
      let e;
      (t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, D.jsx)(p, {})), (t[0] = e))
        : (e = t[0]),
        (a = e));
      break bb0;
    }
    case `codex_cli`: {
      let e;
      (t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, D.jsx)(b, { className: `size-5`, "aria-hidden": !0 })),
          (t[1] = e))
        : (e = t[1]),
        (a = e));
      break bb0;
    }
    case `oai_apps`: {
      let e;
      (t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, D.jsx)(g, {})), (t[2] = e))
        : (e = t[2]),
        (a = e));
      break bb0;
    }
    case `kakao_talk`:
    case `viber`: {
      let e;
      t[3] === n.name
        ? (e = t[4])
        : ((e = Array.from(n.name.trim())[0]?.toUpperCase()),
          (t[3] = n.name),
          (t[4] = e));
      let r;
      (t[5] === e
        ? (r = t[6])
        : ((r = (0, D.jsx)(`span`, {
            className: `text-sm font-medium text-secondary`,
            children: e,
          })),
          (t[5] = e),
          (t[6] = r)),
        (a = r));
    }
  }
  let o;
  return (
    t[7] !== i || t[8] !== a
      ? ((o = (0, D.jsx)(C, { borderless: i, children: a })),
        (t[7] = i),
        (t[8] = a),
        (t[9] = o))
      : (o = t[9]),
    o
  );
}
function C(e) {
  let n = (0, T.c)(6),
    { children: r, size: i, borderless: a } = e,
    o = i === void 0 ? `list` : i,
    s = !(a !== void 0 && a) && `border border-default`,
    c = o === `detail` ? `size-12 rounded-xl` : `size-8 rounded-lg`,
    l;
  n[0] !== s || n[1] !== c
    ? ((l = t(`flex shrink-0 items-center justify-center select-none`, s, c)),
      (n[0] = s),
      (n[1] = c),
      (n[2] = l))
    : (l = n[2]);
  let u;
  return (
    n[3] !== r || n[4] !== l
      ? ((u = (0, D.jsx)(`span`, {
          className: l,
          "aria-hidden": !0,
          children: r,
        })),
        (n[3] = r),
        (n[4] = l),
        (n[5] = u))
      : (u = n[5]),
    u
  );
}
function w(e) {
  if (e == null || e.trim() === ``) return null;
  try {
    let t = new URL(e.trim());
    return t.protocol === `https:` && O.has(t.hostname) ? t.href : null;
  } catch {
    return null;
  }
}
var T, E, D, O;
function k() {
  return (k = e(() => {
    ((T = _()),
      o(),
      s(),
      m(),
      f(),
      a(),
      (E = u()),
      i(),
      v(),
      y(),
      (D = d()),
      (O = new Set([
        `assets.chatgpt.site`,
        `auth-cdn.oaistatic.com`,
        `cdn.openai.com`,
        `cdn.oaistatic.com`,
        `files.openai.com`,
        `persistent.oaistatic.com`,
      ])));
  }))();
}
export { x as n, k as r, S as t };
//# sourceMappingURL=linked-app-logo-98e0de0b959c.js.map
