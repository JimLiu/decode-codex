import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  RC as n,
  Ucn as r,
  cfn as i,
  eln as a,
  sfn as o,
  zC as s,
} from "./app-shared-122c56612a72.js";
function c(e) {
  let n = (0, x.c)(9),
    { className: r, defaultExpanded: i, truncateStrings: a, value: o } = e,
    s = i === void 0 || i,
    c = a === void 0 || a,
    u;
  n[0] === r
    ? (u = n[1])
    : ((u = t(
        `overflow-x-hidden overflow-y-auto font-mono text-[11px] leading-5 text-default`,
        r,
      )),
      (n[0] = r),
      (n[1] = u));
  let d;
  n[2] !== s || n[3] !== c || n[4] !== o
    ? ((d = (0, C.jsx)(l, {
        defaultExpanded: s,
        truncateStrings: c,
        value: o,
      })),
      (n[2] = s),
      (n[3] = c),
      (n[4] = o),
      (n[5] = d))
    : (d = n[5]);
  let f;
  return (
    n[6] !== u || n[7] !== d
      ? ((f = (0, C.jsx)(`div`, { className: u, children: d })),
        (n[6] = u),
        (n[7] = d),
        (n[8] = f))
      : (f = n[8]),
    f
  );
}
function l(e) {
  let t = (0, x.c)(13),
    { defaultExpanded: n, name: r, truncateStrings: i, value: a } = e;
  if (m(a)) {
    let e;
    return (
      t[0] !== n || t[1] !== r || t[2] !== i || t[3] !== a
        ? ((e = (0, C.jsx)(u, {
            defaultExpanded: n,
            name: r,
            truncateStrings: i,
            value: a,
          })),
          (t[0] = n),
          (t[1] = r),
          (t[2] = i),
          (t[3] = a),
          (t[4] = e))
        : (e = t[4]),
      e
    );
  }
  let o;
  t[5] === r
    ? (o = t[6])
    : ((o = r == null ? null : (0, C.jsx)(f, { name: r })),
      (t[5] = r),
      (t[6] = o));
  let s;
  t[7] !== i || t[8] !== a
    ? ((s = (0, C.jsx)(p, { truncateStrings: i, value: a })),
      (t[7] = i),
      (t[8] = a),
      (t[9] = s))
    : (s = t[9]);
  let c;
  return (
    t[10] !== o || t[11] !== s
      ? ((c = (0, C.jsxs)(`div`, {
          className: `flex min-w-0 gap-1 rounded-sm px-1`,
          children: [o, s],
        })),
        (t[10] = o),
        (t[11] = s),
        (t[12] = c))
      : (c = t[12]),
    c
  );
}
function u(e) {
  let r = (0, x.c)(35),
    { defaultExpanded: i, name: a, truncateStrings: o, value: s } = e,
    [c, u] = (0, S.useState)(i),
    p,
    m;
  if (r[0] !== i || r[1] !== c || r[2] !== a || r[3] !== o || r[4] !== s) {
    m = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = h(s),
        g = Array.isArray(s),
        _ = g ? `[` : `{`,
        v = g ? `]` : `}`;
      if (e.length === 0) {
        let e;
        r[7] === a
          ? (e = r[8])
          : ((e = a == null ? null : (0, C.jsx)(f, { name: a })),
            (r[7] = a),
            (r[8] = e));
        let t;
        r[9] !== v || r[10] !== _
          ? ((t = (0, C.jsxs)(`span`, {
              className: `text-default`,
              children: [_, v],
            })),
            (r[9] = v),
            (r[10] = _),
            (r[11] = t))
          : (t = r[11]);
        let n;
        (r[12] !== e || r[13] !== t
          ? ((n = (0, C.jsxs)(`div`, {
              className: `flex min-w-0 gap-1 rounded-sm px-1`,
              dir: `ltr`,
              children: [e, t],
            })),
            (r[12] = e),
            (r[13] = t),
            (r[14] = n))
          : (n = r[14]),
          (m = n));
        break bb0;
      }
      let y = a != null && `-ms-[18px]`,
        b;
      r[15] === y
        ? (b = r[16])
        : ((b = t(`min-w-0`, y)), (r[15] = y), (r[16] = b));
      let x;
      r[17] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((x = () => {
            u(d);
          }),
          (r[17] = x))
        : (x = r[17]);
      let S = c && `rotate-90`,
        w;
      r[18] === S
        ? (w = r[19])
        : ((w = t(
            `mt-1 icon-2xs shrink-0 text-tertiary transition-transform`,
            S,
          )),
          (r[18] = S),
          (r[19] = w));
      let E;
      r[20] === w
        ? (E = r[21])
        : ((E = (0, C.jsx)(n, { "aria-hidden": !0, className: w })),
          (r[20] = w),
          (r[21] = E));
      let D;
      r[22] === a
        ? (D = r[23])
        : ((D = a == null ? null : (0, C.jsx)(f, { name: a })),
          (r[22] = a),
          (r[23] = D));
      let O;
      r[24] === _
        ? (O = r[25])
        : ((O = (0, C.jsx)(`span`, {
            className: `shrink-0 text-default`,
            children: _,
          })),
          (r[24] = _),
          (r[25] = O));
      let k;
      r[26] !== v || r[27] !== c
        ? ((k = c
            ? null
            : (0, C.jsxs)(C.Fragment, {
                children: [
                  (0, C.jsx)(`span`, {
                    className: `shrink-0 text-tertiary`,
                    children: T,
                  }),
                  (0, C.jsx)(`span`, {
                    className: `shrink-0 text-default`,
                    children: v,
                  }),
                ],
              })),
          (r[26] = v),
          (r[27] = c),
          (r[28] = k))
        : (k = r[28]);
      let A;
      (r[29] !== c || r[30] !== O || r[31] !== k || r[32] !== E || r[33] !== D
        ? ((A = (0, C.jsxs)(`button`, {
            "aria-expanded": c,
            className: `flex w-full min-w-0 cursor-interaction items-start gap-1 rounded-sm px-1 text-start hover:bg-text/5`,
            type: `button`,
            onClick: x,
            children: [E, D, O, k],
          })),
          (r[29] = c),
          (r[30] = O),
          (r[31] = k),
          (r[32] = E),
          (r[33] = D),
          (r[34] = A))
        : (A = r[34]),
        (p = (0, C.jsxs)(`div`, {
          className: b,
          dir: `ltr`,
          children: [
            A,
            c
              ? (0, C.jsxs)(`div`, {
                  className: `ms-2.5 min-w-0 border-s border-subtle ps-5`,
                  children: [
                    e.map((e) =>
                      (0, C.jsx)(
                        l,
                        {
                          defaultExpanded: i,
                          name: e.key,
                          truncateStrings: o,
                          value: e.value,
                        },
                        e.key,
                      ),
                    ),
                    (0, C.jsx)(`div`, {
                      className: `-ms-4 px-1 text-default`,
                      children: v,
                    }),
                  ],
                })
              : null,
          ],
        })));
    }
    ((r[0] = i),
      (r[1] = c),
      (r[2] = a),
      (r[3] = o),
      (r[4] = s),
      (r[5] = p),
      (r[6] = m));
  } else ((p = r[5]), (m = r[6]));
  return m === Symbol.for(`react.early_return_sentinel`) ? p : m;
}
function d(e) {
  return !e;
}
function f(e) {
  let t = (0, x.c)(4),
    { name: n } = e,
    r;
  t[0] === n ? (r = t[1]) : ((r = b(n)), (t[0] = n), (t[1] = r));
  let i;
  return (
    t[2] === r
      ? (i = t[3])
      : ((i = (0, C.jsx)(`span`, {
          className: `shrink-0 text-purple`,
          children: r,
        })),
        (t[2] = r),
        (t[3] = i)),
    i
  );
}
function p(e) {
  let n = (0, x.c)(8),
    { truncateStrings: r, value: i } = e,
    a;
  n[0] === i
    ? (a = n[1])
    : ((a = t(`min-w-0 break-all`, v(i))), (n[0] = i), (n[1] = a));
  let o;
  n[2] !== r || n[3] !== i
    ? ((o = g(i, r)), (n[2] = r), (n[3] = i), (n[4] = o))
    : (o = n[4]);
  let s;
  return (
    n[5] !== a || n[6] !== o
      ? ((s = (0, C.jsx)(`span`, { className: a, children: o })),
        (n[5] = a),
        (n[6] = o),
        (n[7] = s))
      : (s = n[7]),
    s
  );
}
function m(e) {
  return typeof e == `object` && !!e;
}
function h(e) {
  return Array.isArray(e)
    ? e.map((e, t) => ({ key: String(t), value: e }))
    : Object.entries(e).map(([e, t]) => ({ key: e, value: t }));
}
function g(e, t) {
  return typeof e == `string`
    ? JSON.stringify(t ? _(e) : e)
    : e === void 0
      ? `undefined`
      : typeof e == `bigint`
        ? `${e}n`
        : typeof e == `function`
          ? `[Function ${e.name || `anonymous`}]`
          : typeof e == `symbol`
            ? e.description == null
              ? `Symbol()`
              : `Symbol(${e.description})`
            : e == null
              ? `null`
              : typeof e == `number`
                ? Number.isFinite(e)
                  ? `${e}`
                  : `null`
                : typeof e == `boolean`
                  ? e
                    ? `true`
                    : `false`
                  : ``;
}
function _(e) {
  return e.length <= w ? e : `${e.slice(0, w)}…`;
}
function v(e) {
  return typeof e == `string`
    ? `text-default`
    : typeof e == `number` || typeof e == `bigint`
      ? `text-blue`
      : typeof e == `boolean`
        ? `text-red`
        : `text-tertiary`;
}
function y(e) {
  return /^[a-zA-Z_$][\w$]*$/.test(e) ? e : JSON.stringify(e);
}
function b(e) {
  return `${y(e)}:`;
}
var x, S, C, w, T;
function E() {
  return (E = e(() => {
    ((x = o()), r(), (S = i()), s(), (C = a()), (w = 120), (T = `…`));
  }))();
}
export { E as n, c as t };
//# sourceMappingURL=json-value-8be48317c8c0.js.map
