import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BT as t,
  IT as n,
  Nin as r,
  Oin as i,
  QT as a,
  Rin as o,
  Stn as s,
  XT as c,
  cfn as l,
  eln as u,
  jT as d,
  sfn as f,
  xtn as p,
  zT as m,
} from "./app-shared-122c56612a72.js";
function h(e) {
  let n = (0, v.c)(50),
    { interactive: i, people: a, front: l } = e,
    u = i === void 0 || i,
    f = l === void 0 ? `first` : l,
    p = o(),
    m = t(),
    h = a.length,
    x;
  n[0] === a ? (x = n[1]) : ((x = a.slice(0, 4)), (n[0] = a), (n[1] = x));
  let S = x,
    [C, w] = (0, y.useState)(S.length),
    [T, E] = (0, y.useState)(null),
    D = h - Math.min(C, S.length),
    O;
  n[2] !== S.length || n[3] !== h
    ? ((O = (e) => {
        let t = e?.firstElementChild,
          n = e?.lastElementChild;
        if (
          e == null ||
          !(t instanceof HTMLElement) ||
          !(n instanceof HTMLElement)
        )
          return;
        n.style.minWidth = ``;
        let r = 0,
          i = () => {
            ((r = Math.max(r, n.offsetWidth)), (n.style.minWidth = `${r}px`));
            let i = Number.parseFloat(getComputedStyle(n).paddingInlineStart),
              a = r - i;
            t.style.paddingInlineEnd = h > S.length ? `${a}px` : ``;
            let o = h === S.length && t.clientWidth <= e.clientWidth,
              s = o ? e.clientWidth : e.clientWidth - a,
              c = getComputedStyle(e).direction === `rtl`,
              l = 0,
              u = 0;
            for (let e of t.querySelectorAll(`[data-page-facepile-avatar]`)) {
              if (!(e instanceof HTMLElement)) continue;
              let n = c
                ? t.clientWidth - e.offsetLeft
                : e.offsetLeft + e.offsetWidth;
              (o || n <= s) && ((l += 1), (u = n));
            }
            ((n.style.insetInlineStart = `${Math.max(0, u - i)}px`), w(l));
          },
          a = new ResizeObserver(i);
        return (
          a.observe(e),
          a.observe(t),
          a.observe(n),
          i(),
          () => a.disconnect()
        );
      }),
      (n[2] = S.length),
      (n[3] = h),
      (n[4] = O))
    : (O = n[4]);
  let k = O,
    A;
  if (n[5] !== S || n[6] !== f || n[7] !== m || n[8] !== C) {
    let e;
    (n[10] !== S.length || n[11] !== f || n[12] !== m || n[13] !== C
      ? ((e = (e, t) =>
          (0, b.jsx)(
            s.span,
            {
              className: `pointer-events-auto relative inline-flex shrink-0`,
              "data-page-facepile-avatar": !0,
              initial: { opacity: m ? 1 : 0.9 },
              animate: t === 0 ? `first` : `rest`,
              variants: {
                first: { opacity: m ? 1 : [0.9, 1] },
                rest: { opacity: 1 },
              },
              transition: {
                type: `tween`,
                duration: m ? 0 : 150 / 1e3,
                ease: d,
              },
              style: {
                visibility: t < C ? void 0 : `hidden`,
                zIndex: f === `first` ? S.length - t : t,
              },
              "aria-hidden": t >= C || void 0,
              inert: t >= C,
              children: e.avatar,
            },
            e.id,
          )),
        (n[10] = S.length),
        (n[11] = f),
        (n[12] = m),
        (n[13] = C),
        (n[14] = e))
      : (e = n[14]),
      (A = S.map(e)),
      (n[5] = S),
      (n[6] = f),
      (n[7] = m),
      (n[8] = C),
      (n[9] = A));
  } else A = n[9];
  let j;
  n[15] === A
    ? (j = n[16])
    : ((j = (0, b.jsx)(`span`, {
        className: `pointer-events-none relative isolate z-10 flex shrink-0 items-center -space-x-2`,
        children: A,
      })),
      (n[15] = A),
      (n[16] = j));
  let M = !u,
    N = D > 0 && T != null,
    P;
  n[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (e) => E(e ? `hover` : null)), (n[17] = P))
    : (P = n[17]);
  let F;
  n[18] === u
    ? (F = n[19])
    : ((F = u
        ? (e) => {
            (e.stopPropagation(), E(_));
          }
        : void 0),
      (n[18] = u),
      (n[19] = F));
  let I;
  n[20] === u
    ? (I = n[21])
    : ((I = (e) => {
        u && (e.key === `Enter` || e.key === ` `) && e.stopPropagation();
      }),
      (n[20] = u),
      (n[21] = I));
  let L;
  n[22] !== D || n[23] !== p
    ? ((L = p.formatMessage(
        {
          id: `collaboratorFacepile.morePeople`,
          defaultMessage: `{count, plural, one {# more person} other {# more people}}`,
          description: `Accessible label for the collaborator facepile overflow button, which shows the remaining people's names`,
        },
        { count: D },
      )),
      (n[22] = D),
      (n[23] = p),
      (n[24] = L))
    : (L = n[24]);
  let R;
  n[25] !== a || n[26] !== C
    ? ((R = a.slice(C).map(g)), (n[25] = a), (n[26] = C), (n[27] = R))
    : (R = n[27]);
  let z;
  n[28] === R
    ? (z = n[29])
    : ((z = (0, b.jsx)(`div`, {
        className: `flex max-h-64 flex-col gap-2 overflow-y-auto p-2`,
        children: R,
      })),
      (n[28] = R),
      (n[29] = z));
  let B = D > 0 ? void 0 : `hidden`,
    V;
  n[30] === B
    ? (V = n[31])
    : ((V = { visibility: B }), (n[30] = B), (n[31] = V));
  let H = D === 0 || void 0,
    U = u && D > 0 ? 0 : -1,
    W = D || h,
    G;
  n[32] === W
    ? (G = n[33])
    : ((G = (0, b.jsx)(`span`, {
        children: (0, b.jsx)(r, {
          id: `collaboratorFacepile.overflow`,
          defaultMessage: `+{count}`,
          description: `Compact number of additional people with access beyond the visible avatars in a shared file header; count is the number of people not shown`,
          values: { count: W },
        }),
      })),
      (n[32] = W),
      (n[33] = G));
  let K;
  n[34] !== u ||
  n[35] !== F ||
  n[36] !== I ||
  n[37] !== L ||
  n[38] !== z ||
  n[39] !== V ||
  n[40] !== H ||
  n[41] !== U ||
  n[42] !== G ||
  n[43] !== M ||
  n[44] !== N
    ? ((K = (0, b.jsx)(c, {
        className: `pointer-events-auto absolute z-0 inline-flex h-7 min-w-7 cursor-interaction items-center justify-center rounded-full border border-default bg-surface ps-1.5 pe-1 text-xs text-secondary`,
        triggerAsChild: M,
        open: N,
        onOpenChange: P,
        onClick: F,
        onKeyDown: I,
        interactive: u,
        variant: `rich`,
        side: `bottom`,
        align: `end`,
        "aria-label": L,
        tooltipContent: z,
        style: V,
        "aria-hidden": H,
        tabIndex: U,
        children: G,
      })),
      (n[34] = u),
      (n[35] = F),
      (n[36] = I),
      (n[37] = L),
      (n[38] = z),
      (n[39] = V),
      (n[40] = H),
      (n[41] = U),
      (n[42] = G),
      (n[43] = M),
      (n[44] = N),
      (n[45] = K))
    : (K = n[45]);
  let q;
  return (
    n[46] !== k || n[47] !== K || n[48] !== j
      ? ((q = (0, b.jsxs)(`span`, {
          ref: k,
          className: `relative inline-flex max-w-32 min-w-0 items-center overflow-hidden select-none`,
          "data-page-facepile": !0,
          children: [j, K],
        })),
        (n[46] = k),
        (n[47] = K),
        (n[48] = j),
        (n[49] = q))
      : (q = n[49]),
    q
  );
}
function g(e) {
  return (0, b.jsxs)(
    `div`,
    {
      className: `flex items-center gap-2`,
      children: [
        e.avatar,
        (0, b.jsx)(`span`, {
          className: `text-sm text-default`,
          children: e.name,
        }),
      ],
    },
    e.id,
  );
}
function _(e) {
  return e === `click` ? null : `click`;
}
var v, y, b;
function x() {
  return (x = e(() => {
    ((v = f()), p(), (y = l()), i(), a(), m(), n(), (b = u()));
  }))();
}
export { x as n, h as t };
//# sourceMappingURL=facepile-1f8894c52ff1.js.map
