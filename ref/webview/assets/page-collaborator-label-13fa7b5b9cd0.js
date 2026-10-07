import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Ucn as n,
  eln as r,
  sfn as i,
} from "./app-shared-122c56612a72.js";
var a, o;
function s() {
  return (s = e(() => {
    ((a = `_caret_1lti0_2`), (o = { caret: a }));
  }))();
}
function c(e) {
  let n = (0, l.c)(31),
    r,
    i,
    a,
    s,
    c,
    d,
    f,
    p,
    m,
    h;
  n[0] === e
    ? ((r = n[1]),
      (i = n[2]),
      (a = n[3]),
      (s = n[4]),
      (c = n[5]),
      (d = n[6]),
      (f = n[7]),
      (p = n[8]),
      (m = n[9]),
      (h = n[10]))
    : (({
        ref: c,
        className: i,
        wide: d,
        variant: f,
        neutral: p,
        foreground: m,
        name: a,
        namePosition: h,
        children: r,
        ...s
      } = e),
      (n[0] = e),
      (n[1] = r),
      (n[2] = i),
      (n[3] = a),
      (n[4] = s),
      (n[5] = c),
      (n[6] = d),
      (n[7] = f),
      (n[8] = p),
      (n[9] = m),
      (n[10] = h));
  let g = d !== void 0 && d,
    _ = f === void 0 ? `default` : f,
    v = p !== void 0 && p,
    y = m === void 0 ? `white` : m,
    b = h === void 0 ? `above` : h,
    x = v && `bg-primary-soft text-default`,
    S = !v && y === `white` && `text-avatar-foreground`,
    C = !v && y === `info` && `text-info-solid`,
    w = v && _ === `cursor` && `ring-border shadow-xl-spread ring-[0.5px]`,
    T =
      _ === `cursor`
        ? `w-fit rounded-2xl rounded-tl-none px-3 py-2 text-start text-sm font-normal whitespace-normal`
        : `px-1.5 py-0.5 text-xs font-medium whitespace-nowrap`,
    E = _ === `caret` && o.caret,
    D = _ === "default" && `rounded`,
    O = g ? `max-w-sm` : `max-w-64`,
    k;
  n[11] !== i ||
  n[12] !== T ||
  n[13] !== E ||
  n[14] !== D ||
  n[15] !== O ||
  n[16] !== x ||
  n[17] !== S ||
  n[18] !== C ||
  n[19] !== w
    ? ((k = t(
        `relative block overflow-hidden leading-tight text-ellipsis select-none`,
        x,
        S,
        C,
        w,
        T,
        E,
        D,
        O,
        i,
      )),
      (n[11] = i),
      (n[12] = T),
      (n[13] = E),
      (n[14] = D),
      (n[15] = O),
      (n[16] = x),
      (n[17] = S),
      (n[18] = C),
      (n[19] = w),
      (n[20] = k))
    : (k = n[20]);
  let A;
  n[21] !== r || n[22] !== a || n[23] !== b || n[24] !== _
    ? ((A =
        _ === `cursor`
          ? (0, u.jsxs)(`span`, {
              className:
                b === `inline` ? `flex min-w-0 items-center gap-1.5` : `block`,
              children: [
                a != null &&
                  (0, u.jsx)(`span`, {
                    className: t(
                      `block truncate text-2xs font-normal select-none`,
                      b === `inline` ? `max-w-28 shrink-0` : `max-w-full`,
                    ),
                    children: a,
                  }),
                r,
              ],
            })
          : r),
      (n[21] = r),
      (n[22] = a),
      (n[23] = b),
      (n[24] = _),
      (n[25] = A))
    : (A = n[25]);
  let j;
  return (
    n[26] !== s || n[27] !== c || n[28] !== k || n[29] !== A
      ? ((j = (0, u.jsx)(`span`, { ref: c, className: k, ...s, children: A })),
        (n[26] = s),
        (n[27] = c),
        (n[28] = k),
        (n[29] = A),
        (n[30] = j))
      : (j = n[30]),
    j
  );
}
var l, u;
function d() {
  return (d = e(() => {
    ((l = i()), n(), s(), (u = r()));
  }))();
}
export { d as n, c as t };
//# sourceMappingURL=page-collaborator-label-13fa7b5b9cd0.js.map
