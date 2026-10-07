import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Ucn as i,
  eln as a,
  sfn as o,
} from "./app-shared-122c56612a72.js";
import { ih as s, rh as c } from "./app-primary-1a9a7a89414a.js";
import { B as l, z as u } from "./sites-end-resource-19298e0c00d7.js";
function d(e) {
  let r = (0, f.c)(33),
    {
      expanded: i,
      headerLabel: a,
      isTurnInProgress: o,
      latestTurnContentRef: s,
      onExpandedChange: l,
      presentation: d,
      threadPreview: h,
    } = e,
    g = d === void 0 ? `inline` : d,
    _ = g === `inline`,
    v;
  r[0] !== i || r[1] !== l || r[2] !== g
    ? ((v = (e) => {
        if (
          g === `floating-visible` &&
          Math.abs(e.deltaY) > Math.abs(e.deltaX)
        ) {
          e.stopPropagation();
          let t = e.deltaY > 0;
          i !== t && l(t);
        }
      }),
      (r[0] = i),
      (r[1] = l),
      (r[2] = g),
      (r[3] = v))
    : (v = r[3]);
  let y;
  r[4] !== a || r[5] !== o
    ? ((y =
        a ??
        (o
          ? (0, p.jsx)(n, {
              id: `composer.latestTurn.working`,
              defaultMessage: `Working`,
              description: `Heading shown above the composer when the latest thread turn is still in progress`,
            })
          : (0, p.jsx)(n, {
              id: `composer.latestTurn`,
              defaultMessage: `Latest turn`,
              description: `Heading shown above the latest thread turn preview above the composer`,
            }))),
      (r[4] = a),
      (r[5] = o),
      (r[6] = y))
    : (y = r[6]);
  let b;
  r[7] !== i || r[8] !== l || r[9] !== v || r[10] !== y
    ? ((b = (0, p.jsx)(c.DisclosureRow, {
        "data-right-panel-composer-overlay-safe-area-header": `true`,
        expanded: i,
        onExpandedChange: l,
        onWheel: v,
        titleClassName: `truncate`,
        title: y,
      })),
      (r[7] = i),
      (r[8] = l),
      (r[9] = v),
      (r[10] = y),
      (r[11] = b))
    : (b = r[11]);
  let x;
  r[12] === h
    ? (x = r[13])
    : ((x = [{ key: `latest-turn-preview`, node: h }]),
      (r[12] = h),
      (r[13] = x));
  let S;
  r[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = { preview: m, expanded: m, collapsed: `0px` }), (r[14] = S))
    : (S = r[14]);
  let C;
  r[15] === x
    ? (C = r[16])
    : ((C = (0, p.jsx)(c.Body, {
        children: (0, p.jsx)(u, {
          items: x,
          allowHorizontalScroll: !0,
          className: `@container/latest-turn-preview [--edge-fade-distance:1rem] [animation-direction:reverse]`,
          contentClassName: `gap-0 [&_[data-virtualized-turn-content]]:-ms-2.5 [&_[data-virtualized-turn-content]]:pb-1.5 [&_[data-virtualized-turn-content]]:ps-2.5`,
          maxHeightByState: S,
          viewState: `expanded`,
        }),
      })),
      (r[15] = x),
      (r[16] = C));
  let w;
  r[17] !== i || r[18] !== s || r[19] !== C
    ? ((w = (0, p.jsx)(c.DisclosureBody, {
        ref: s,
        expanded: i,
        maxHeight: m,
        tabIndex: -1,
        children: C,
      })),
      (r[17] = i),
      (r[18] = s),
      (r[19] = C),
      (r[20] = w))
    : (w = r[20]);
  let T;
  r[21] !== _ || r[22] !== b || r[23] !== w
    ? ((T = (0, p.jsxs)(c.Item, { overlap: _, children: [b, w] })),
      (r[21] = _),
      (r[22] = b),
      (r[23] = w),
      (r[24] = T))
    : (T = r[24]);
  let E = T;
  if (g === `inline`) return E;
  let D = g !== `floating-hidden`,
    O = !D,
    k = g === `floating-hidden` && `delay-75`,
    A = D
      ? `translate-y-0 opacity-100`
      : `pointer-events-none translate-y-full opacity-0`,
    j;
  r[25] !== k || r[26] !== A
    ? ((j = t(
        `absolute inset-x-10 bottom-0 z-0 transition-[opacity,translate] duration-basic ease-enter-snappy motion-reduce:transition-none`,
        k,
        A,
      )),
      (r[25] = k),
      (r[26] = A),
      (r[27] = j))
    : (j = r[27]);
  let M = !D,
    N;
  return (
    r[28] !== E || r[29] !== O || r[30] !== j || r[31] !== M
      ? ((N = (0, p.jsx)(`div`, {
          "aria-hidden": O,
          className: j,
          inert: M,
          children: E,
        })),
        (r[28] = E),
        (r[29] = O),
        (r[30] = j),
        (r[31] = M),
        (r[32] = N))
      : (N = r[32]),
    N
  );
}
var f, p, m;
function h() {
  return (h = e(() => {
    ((f = o()), i(), r(), l(), s(), (p = a()), (m = `22.5rem`));
  }))();
}
export { h as n, d as t };
//# sourceMappingURL=latest-turn-preview-84dbbec48b0f.js.map
