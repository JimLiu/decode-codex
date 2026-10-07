import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BT as t,
  Dtn as n,
  Jr as r,
  Kat as i,
  LE as a,
  Oin as o,
  Otn as s,
  QT as c,
  RE as l,
  Rin as u,
  Stn as d,
  XT as f,
  eln as p,
  gsn as m,
  qat as h,
  qin as g,
  qr as _,
  sfn as v,
  xtn as y,
  zT as b,
} from "./app-shared-122c56612a72.js";
import { bHt as x, xHt as S } from "./app-initial-69cd8dbddec5.js";
function C(e) {
  let o = (0, w.c)(29),
    { contentId: s, isOpen: c, onToggle: l } = e,
    p = u(),
    h = t(),
    g = h ? 0 : 0.2,
    _;
  o[0] === c
    ? (_ = o[1])
    : ((_ = c
        ? { enter: { opacity: 0, y: `50%` }, exit: { opacity: 0, y: `50%` } }
        : {
            enter: { opacity: 0, x: `-100%`, y: `100%` },
            exit: { opacity: 0, x: `100%`, y: `-100%` },
          }),
      (o[0] = c),
      (o[1] = _));
  let v = _,
    y;
  o[2] !== p || o[3] !== c
    ? ((y = c
        ? p.formatMessage({
            id: `lighthouseHome.backToWorkHome`,
            defaultMessage: `Back to Work home`,
            description: `Tooltip and accessible name of the home icon shown while the work catch-up view is open. It returns to the standard Work home without clearing the draft.`,
          })
        : p.formatMessage({
            id: `lighthouseHome.toggle`,
            defaultMessage: `Catch up on work`,
            description: `Tooltip and accessible name of the rocket button in the Work home header. It opens a view of work that needs attention and suggested tasks.`,
          })),
      (o[2] = p),
      (o[3] = c),
      (o[4] = y))
    : (y = o[4]);
  let b = y,
    S = c || void 0,
    C = c ? `home` : `rocket`,
    E;
  o[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = { opacity: 1, x: 0, y: 0 }), (o[5] = E))
    : (E = o[5]);
  let D;
  o[6] !== v || o[7] !== h
    ? ((D = h ? { opacity: 0 } : v.exit), (o[6] = v), (o[7] = h), (o[8] = D))
    : (D = o[8]);
  let O = !h && v.enter,
    k;
  o[9] === g
    ? (k = o[10])
    : ((k = { duration: g, ease: `easeInOut` }), (o[9] = g), (o[10] = k));
  let A = c ? i : r,
    j;
  o[11] === A
    ? (j = o[12])
    : ((j = (0, T.jsx)(a, { asset: A, "data-no-autosize": !0 })),
      (o[11] = A),
      (o[12] = j));
  let M;
  o[13] !== j || o[14] !== C || o[15] !== D || o[16] !== O || o[17] !== k
    ? ((M = (0, T.jsx)(`span`, {
        "aria-hidden": !0,
        className: `grid size-full place-items-center overflow-hidden rounded-md`,
        children: (0, T.jsx)(n, {
          initial: !1,
          children: (0, T.jsx)(
            d.span,
            {
              animate: E,
              className: `flex [grid-area:1/1]`,
              exit: D,
              initial: O,
              transition: k,
              children: j,
            },
            C,
          ),
        }),
      })),
      (o[13] = j),
      (o[14] = C),
      (o[15] = D),
      (o[16] = O),
      (o[17] = k),
      (o[18] = M))
    : (M = o[18]);
  let N;
  o[19] !== s ||
  o[20] !== c ||
  o[21] !== b ||
  o[22] !== l ||
  o[23] !== M ||
  o[24] !== S
    ? ((N = (0, T.jsx)(m, {
        "aria-controls": s,
        "aria-label": b,
        "aria-expanded": c,
        color: `secondary`,
        "data-codex-character-input-boundary": S,
        "data-lighthouse-toggle": !0,
        iconSize: `lg`,
        pill: !1,
        selected: !1,
        size: `md`,
        uniform: !0,
        variant: `ghost`,
        onClick: l,
        children: M,
      })),
      (o[19] = s),
      (o[20] = c),
      (o[21] = b),
      (o[22] = l),
      (o[23] = M),
      (o[24] = S),
      (o[25] = N))
    : (N = o[25]);
  let P;
  return (
    o[26] !== b || o[27] !== N
      ? ((P = (0, T.jsx)(x.HeaderAction, {
          actionId: `lighthouse-home`,
          align: `end`,
          order: 95,
          children: (0, T.jsx)(f, {
            cloneCustomTrigger: !0,
            tooltipContent: b,
            children: N,
          }),
        })),
        (o[26] = b),
        (o[27] = N),
        (o[28] = P))
      : (P = o[28]),
    P
  );
}
var w, T;
function E() {
  return (E = e(() => {
    ((w = v()), g(), h(), _(), s(), y(), o(), S(), l(), c(), b(), (T = p()));
  }))();
}
E();
export { C as LighthouseHomeToggle };
//# sourceMappingURL=home-toggle-8f73dde13ce2.js.map
