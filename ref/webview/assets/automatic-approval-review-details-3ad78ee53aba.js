import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  DT as t,
  Hcn as n,
  IT as r,
  LE as i,
  ME as a,
  Nin as o,
  Oin as s,
  PE as c,
  RC as l,
  RE as u,
  Rin as d,
  Stn as f,
  Ucn as p,
  cfn as m,
  eln as h,
  fnt as g,
  pnt as _,
  sfn as v,
  xtn as y,
  zC as b,
} from "./app-shared-122c56612a72.js";
import { bC as x, vC as S } from "./app-initial-69cd8dbddec5.js";
import { cu as C, lu as w, uu as T } from "./app-primary-1a9a7a89414a.js";
function E(e) {
  let t = (0, N.c)(5),
    { className: r, tone: a } = e,
    o =
      (a === void 0 ? `default` : a) === `warning`
        ? `text-warning`
        : `text-tertiary`,
    s;
  t[0] !== r || t[1] !== o
    ? ((s = n(`shrink-0`, o, r)), (t[0] = r), (t[1] = o), (t[2] = s))
    : (s = t[2]);
  let c;
  return (
    t[3] === s
      ? (c = t[4])
      : ((c = (0, F.jsx)(i, { className: s, asset: _, "aria-hidden": !0 })),
        (t[3] = s),
        (t[4] = c)),
    c
  );
}
function D(e) {
  let r = (0, N.c)(43),
    { className: i, isExpandable: o, review: s } = e,
    c = o === void 0 || o,
    u = d(),
    [p, m] = (0, P.useState)(!1),
    h;
  r[0] !== u || r[1] !== s
    ? ((h = w(u, s)), (r[0] = u), (r[1] = s), (r[2] = h))
    : (h = r[2]);
  let g = h;
  if (!c) {
    let e;
    r[3] === i
      ? (e = r[4])
      : ((e = n(`min-w-0 truncate pt-1 text-codex-description/80`, i)),
        (r[3] = i),
        (r[4] = e));
    let t;
    return (
      r[5] !== e || r[6] !== g
        ? ((t = (0, F.jsx)(`div`, { className: e, children: g })),
          (r[5] = e),
          (r[6] = g),
          (r[7] = t))
        : (t = r[7]),
      t
    );
  }
  let _ = s.status === `denied` && s.riskLevel === `high`,
    v;
  r[8] !== u || r[9] !== s
    ? ((v = C(u, s)), (r[8] = u), (r[9] = s), (r[10] = v))
    : (v = r[10]);
  let y = v,
    b;
  r[11] === i
    ? (b = r[12])
    : ((b = n(`flex flex-col pt-1`, i)), (r[11] = i), (r[12] = b));
  let x;
  r[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = () => m(O)), (r[13] = x))
    : (x = r[13]);
  let T = s.status === `inProgress`,
    E = _
      ? `text-warning`
      : `text-codex-description/80 group-hover/automatic-approval-review:text-default`,
    D;
  r[14] === E
    ? (D = r[15])
    : ((D = n(`min-w-0 truncate`, E)), (r[14] = E), (r[15] = D));
  let k;
  r[16] !== T || r[17] !== D || r[18] !== g
    ? ((k = (0, F.jsx)(S, { active: T, className: D, children: g })),
      (r[16] = T),
      (r[17] = D),
      (r[18] = g),
      (r[19] = k))
    : (k = r[19]);
  let A = p && `rotate-90 opacity-100`,
    j;
  r[20] === A
    ? (j = r[21])
    : ((j = n(
        `icon-2xs shrink-0 text-tertiary transition-[opacity,transform] duration-basic opacity-0 group-hover/automatic-approval-review:opacity-100`,
        A,
      )),
      (r[20] = A),
      (r[21] = j));
  let M;
  r[22] === j
    ? (M = r[23])
    : ((M = (0, F.jsx)(l, { className: j })), (r[22] = j), (r[23] = M));
  let I;
  r[24] !== p || r[25] !== M || r[26] !== k
    ? ((I = (0, F.jsxs)(a, {
        className: `group/automatic-approval-review inline-flex w-fit max-w-full gap-1.5 text-start`,
        color: `ghostMuted`,
        focusRing: `inset`,
        size: `inline`,
        onClick: x,
        "aria-expanded": p,
        children: [k, M],
      })),
      (r[24] = p),
      (r[25] = M),
      (r[26] = k),
      (r[27] = I))
    : (I = r[27]);
  let L = p ? `auto` : 0,
    R = +!!p,
    z;
  r[28] !== L || r[29] !== R
    ? ((z = { height: L, opacity: R }), (r[28] = L), (r[29] = R), (r[30] = z))
    : (z = r[30]);
  let B = p ? `auto` : `none`,
    V;
  r[31] === B
    ? (V = r[32])
    : ((V = { overflow: `hidden`, pointerEvents: B }),
      (r[31] = B),
      (r[32] = V));
  let H;
  r[33] === y
    ? (H = r[34])
    : ((H = (0, F.jsx)(`p`, {
        className: `max-w-[80ch] pt-1 text-size-chat leading-relaxed whitespace-pre-wrap text-text/60`,
        children: y,
      })),
      (r[33] = y),
      (r[34] = H));
  let U;
  r[35] !== z || r[36] !== V || r[37] !== H
    ? ((U = (0, F.jsx)(f.div, {
        initial: !1,
        animate: z,
        transition: t,
        style: V,
        children: H,
      })),
      (r[35] = z),
      (r[36] = V),
      (r[37] = H),
      (r[38] = U))
    : (U = r[38]);
  let W;
  return (
    r[39] !== I || r[40] !== U || r[41] !== b
      ? ((W = (0, F.jsxs)(`div`, { className: b, children: [I, U] })),
        (r[39] = I),
        (r[40] = U),
        (r[41] = b),
        (r[42] = W))
      : (W = r[42]),
    W
  );
}
function O(e) {
  return !e;
}
function k(e) {
  let t = (0, N.c)(9),
    { className: n, isExpandable: r, reviews: i } = e,
    a;
  if (t[0] !== n || t[1] !== r || t[2] !== i) {
    let e;
    (t[4] !== n || t[5] !== r
      ? ((e = (e) =>
          (0, F.jsx)(D, { className: n, isExpandable: r, review: e }, e.id)),
        (t[4] = n),
        (t[5] = r),
        (t[6] = e))
      : (e = t[6]),
      (a = i.map(e)),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = a));
  } else a = t[3];
  let o;
  return (
    t[7] === a
      ? (o = t[8])
      : ((o = (0, F.jsx)(F.Fragment, { children: a })), (t[7] = a), (t[8] = o)),
    o
  );
}
function A(e) {
  let t = (0, N.c)(4),
    { isDeclined: n, reviews: r } = e;
  if (!n) {
    let e;
    return (
      t[0] === r
        ? (e = t[1])
        : ((e = (0, F.jsx)(k, { reviews: r })), (t[0] = r), (t[1] = e)),
      e
    );
  }
  let i;
  return (
    t[2] === r
      ? (i = t[3])
      : ((i = (0, F.jsx)(j, { reviews: r })), (t[2] = r), (t[3] = i)),
    i
  );
}
function j(e) {
  let t = (0, N.c)(4),
    { reviews: n } = e,
    r;
  t[0] === n ? (r = t[1]) : ((r = n.some(M)), (t[0] = n), (t[1] = r));
  let i = r,
    a;
  return (
    t[2] === i
      ? (a = t[3])
      : ((a = (0, F.jsx)(`p`, {
          className: `max-w-[80ch] pt-1 text-size-chat leading-relaxed text-text/60`,
          children: i
            ? (0, F.jsx)(o, {
                id: `localConversation.automaticApprovalReview.explicitAuthorizationHighRisk`,
                defaultMessage: `Requires explicit authorization because this action is considered high risk`,
                description: `Explanation shown for a tool call that automatic review declined because the action was considered high risk`,
              })
            : (0, F.jsx)(o, {
                id: `localConversation.automaticApprovalReview.explicitAuthorization`,
                defaultMessage: `Requires explicit authorization`,
                description: `Explanation shown for a tool call that automatic review declined`,
              }),
        })),
        (t[2] = i),
        (t[3] = a)),
    a
  );
}
function M(e) {
  return e.status === `denied` && e.riskLevel === `high`;
}
var N, P, F;
function I() {
  return (I = e(() => {
    ((N = v()),
      g(),
      p(),
      y(),
      (P = m()),
      s(),
      c(),
      u(),
      b(),
      r(),
      T(),
      x(),
      (F = h()));
  }))();
}
export { A as a, k as i, j as n, I as o, D as r, E as t };
//# sourceMappingURL=automatic-approval-review-details-3ad78ee53aba.js.map
