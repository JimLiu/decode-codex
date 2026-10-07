import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ME as t,
  PE as n,
  W4 as r,
  eln as i,
  sfn as a,
  vtt as o,
} from "./app-shared-122c56612a72.js";
import { n as s, r as c } from "./diff-comment-card-a726a989d0e5.js";
function l(e) {
  let n = (0, u.c)(18),
    {
      authorAvatar: i,
      children: a,
      disabled: o,
      loading: c,
      layout: l,
      showSubmit: f,
      submitLabel: p,
      submitType: m,
      onSubmit: h,
    } = e,
    g = c !== void 0 && c,
    _ = l === void 0 ? `inline` : l,
    v = f === void 0 || f,
    y;
  n[0] !== o ||
  n[1] !== g ||
  n[2] !== h ||
  n[3] !== v ||
  n[4] !== p ||
  n[5] !== m
    ? ((y = v
        ? (0, d.jsx)(t, {
            className: `self-end`,
            "aria-label": p,
            color: `primary`,
            disabled: o,
            loading: g,
            size: `composerSm`,
            type: m,
            uniform: !0,
            onClick: h,
            children: g ? null : (0, d.jsx)(r, {}),
          })
        : (0, d.jsx)(`span`, {
            "aria-hidden": `true`,
            className: `size-token-button-composer-sm shrink-0 self-end`,
          })),
      (n[0] = o),
      (n[1] = g),
      (n[2] = h),
      (n[3] = v),
      (n[4] = p),
      (n[5] = m),
      (n[6] = y))
    : (y = n[6]);
  let b = y;
  if (_ === `card`) {
    let e;
    return (
      n[7] !== b || n[8] !== a
        ? ((e = (0, d.jsx)(s, { action: b, children: a })),
          (n[7] = b),
          (n[8] = a),
          (n[9] = e))
        : (e = n[9]),
      e
    );
  }
  let x;
  n[10] === i
    ? (x = n[11])
    : ((x =
        i == null
          ? null
          : (0, d.jsx)(`div`, {
              className: `flex h-7 shrink-0 items-center`,
              children: i,
            })),
      (n[10] = i),
      (n[11] = x));
  let S;
  n[12] === a
    ? (S = n[13])
    : ((S = (0, d.jsx)(`div`, {
        className: `min-w-0 flex-1 self-center`,
        children: a,
      })),
      (n[12] = a),
      (n[13] = S));
  let C;
  return (
    n[14] !== b || n[15] !== x || n[16] !== S
      ? ((C = (0, d.jsxs)(`div`, {
          className: `flex min-w-0 items-start gap-2.5 px-3 pt-2 pb-3`,
          children: [x, S, b],
        })),
        (n[14] = b),
        (n[15] = x),
        (n[16] = S),
        (n[17] = C))
      : (C = n[17]),
    C
  );
}
var u, d;
function f() {
  return (f = e(() => {
    ((u = a()), n(), o(), c(), (d = i()));
  }))();
}
export { f as n, l as t };
//# sourceMappingURL=row-62ae68b0e58e.js.map
