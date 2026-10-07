import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  DT as t,
  Gx as n,
  IT as r,
  Stn as i,
  Ux as a,
  cfn as o,
  eln as s,
  sfn as c,
  xtn as l,
} from "./app-shared-122c56612a72.js";
import { bC as u, vC as d } from "./app-initial-69cd8dbddec5.js";
import { Rh as f, zh as p } from "./app-primary-1a9a7a89414a.js";
import { n as m, t as h } from "./timeline-activity-body-b27b39133634.js";
function g() {
  let e = (0, v.c)(7),
    [t, r] = (0, y.useState)(0),
    i;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (e) => {
        r((t) => (t === e ? t : e));
      }),
      (e[0] = i))
    : (i = e[0]);
  let a = i,
    o;
  e[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (e) => {
        a(_(e));
      }),
      (e[1] = o))
    : (o = e[1]);
  let s = n(o),
    c;
  e[2] === s
    ? (c = e[3])
    : ((c = (e) => {
        (e != null && a(e.scrollHeight), s(e));
      }),
      (e[2] = s),
      (e[3] = c));
  let l = c,
    u;
  return (
    e[4] !== t || e[5] !== l
      ? ((u = { elementHeightPx: t, elementRef: l }),
        (e[4] = t),
        (e[5] = l),
        (e[6] = u))
      : (u = e[6]),
    u
  );
}
function _(e) {
  return e.borderBoxSize
    ? ((Array.isArray(e.borderBoxSize) ? e.borderBoxSize[0] : e.borderBoxSize)
        ?.blockSize ?? e.contentRect.height)
    : e.contentRect.height;
}
var v, y;
function b() {
  return (b = e(() => {
    ((v = c()), (y = o()), a());
  }))();
}
function x(e) {
  let n = (0, S.c)(25),
    {
      defaultExpanded: r,
      indentContent: a,
      icon: o,
      onExpand: s,
      summary: c,
      status: l,
      children: u,
    } = e,
    p = r !== void 0 && r,
    m = a === void 0 || a,
    [_, v] = (0, C.useState)(!1),
    [y, b] = (0, C.useState)(p),
    { elementHeightPx: x, elementRef: T } = g(),
    E = l === `running`,
    D = u != null,
    O = D && (E ? !_ : y),
    k;
  n[0] !== _ || n[1] !== y || n[2] !== O || n[3] !== E || n[4] !== s
    ? ((k = () => {
        (O || s?.(), E ? v(!_) : b(!y));
      }),
      (n[0] = _),
      (n[1] = y),
      (n[2] = O),
      (n[3] = E),
      (n[4] = s),
      (n[5] = k))
    : (k = n[5]);
  let A = k,
    j;
  n[6] !== E || n[7] !== c
    ? ((j = (0, w.jsx)(d, {
        active: E,
        className: `min-w-0 truncate text-size-chat text-text-tertiary/90 group-hover/activity-header:text-default`,
        children: c,
      })),
      (n[6] = E),
      (n[7] = c),
      (n[8] = j))
    : (j = n[8]);
  let M = j,
    N;
  n[9] !== A || n[10] !== D || n[11] !== O
    ? ((N = D ? { expanded: O, onToggle: A } : void 0),
      (n[9] = A),
      (n[10] = D),
      (n[11] = O),
      (n[12] = N))
    : (N = n[12]);
  let P = N,
    F;
  n[13] !== u ||
  n[14] !== x ||
  n[15] !== T ||
  n[16] !== m ||
  n[17] !== D ||
  n[18] !== O
    ? ((F = D
        ? (0, w.jsx)(i.div, {
            initial: !1,
            animate: { height: O ? x : 0, opacity: +!!O },
            "aria-hidden": !O,
            inert: !O,
            className: O ? `overflow-visible` : `overflow-hidden`,
            style: { pointerEvents: O ? `auto` : `none` },
            transition: t,
            children: (0, w.jsx)(h, { ref: T, indent: m, children: u }),
          })
        : null),
      (n[13] = u),
      (n[14] = x),
      (n[15] = T),
      (n[16] = m),
      (n[17] = D),
      (n[18] = O),
      (n[19] = F))
    : (F = n[19]);
  let I = F,
    L;
  return (
    n[20] !== I || n[21] !== P || n[22] !== o || n[23] !== M
      ? ((L = (0, w.jsx)(f, { body: I, disclosure: P, icon: o, summary: M })),
        (n[20] = I),
        (n[21] = P),
        (n[22] = o),
        (n[23] = M),
        (n[24] = L))
      : (L = n[24]),
    L
  );
}
var S, C, w;
function T() {
  return (T = e(() => {
    ((S = c()), l(), (C = o()), r(), b(), p(), u(), m(), (w = s()));
  }))();
}
export { g as i, T as n, b as r, x as t };
//# sourceMappingURL=tool-activity-disclosure-4fcbce75f8b3.js.map
