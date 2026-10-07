import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, t as s } from "./learning-block-time-loop-b6cb74cababb.js";
import { i as c, n as l } from "./visualization-animations-af8398eaaec2.js";
import { n as u, s as d } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as ee,
  n as te,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import { n as g, r as _, t as v } from "./button-a9047f567576.js";
var y,
  b,
  x,
  S,
  C,
  w,
  T,
  E,
  D,
  ne,
  re,
  O,
  ie,
  ae,
  oe,
  se,
  ce,
  le,
  k,
  A,
  ue,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  de,
  V,
  H,
  U;
function W() {
  return (W = e(() => {
    (d(),
      (y = i()),
      n(),
      _(),
      ee(),
      m(),
      o(),
      l(),
      (b = a()),
      (x = { width: 520, height: 256 }),
      (S = 144),
      (C = { minX: 32, maxX: 176, y: 120, width: 88, height: 48 }),
      (w = { nearX: 304, centerY: S, rx: 16, ry: 56, spacing: 12, turns: 6 }),
      (T = { cx: 456, cy: S, r: 40 }),
      (E = 24),
      (D = { defaultValue: 0.12, min: 0, max: 1 }),
      (ne = 0.018),
      (re = 120),
      (O = 4.4),
      (ie = `var(--learning-block-color-green)`),
      (ae = `var(--learning-block-color-purple)`),
      (oe = `var(--learning-block-color-blue)`),
      (se = `var(--learning-block-color-orange)`),
      (ce = `var(--red-500)`),
      (le = `var(--blue-500)`),
      (k = `var(--text-inverted-static)`),
      (A = 2.4),
      (ue = ({ children: e, isPlaying: t, onProgress: n, progress: r }) => (
        (0, y.useEffect)(() => n(r, t), [t, n, r]),
        e
      )),
      (j = (e, t, n) => Math.min(Math.max(e, t), n)),
      (M = ({
        centerX: e,
        top: t,
        width: n,
        height: r,
        color: i,
        className: a,
        children: o,
      }) =>
        (0, b.jsx)(`foreignObject`, {
          x: e - n / 2,
          y: t,
          width: n,
          height: r,
          pointerEvents: `none`,
          children: (0, b.jsx)(`div`, {
            dir: `auto`,
            className: a,
            style: {
              alignItems: `center`,
              color: i,
              display: `flex`,
              height: `100%`,
              justifyContent: `center`,
              overflowWrap: `anywhere`,
              textAlign: `center`,
              width: `100%`,
            },
            children: o,
          }),
        })),
      (N = (e) =>
        j(
          Number.isFinite(e) ? (e ?? D.defaultValue) : D.defaultValue,
          D.min,
          D.max,
        )),
      (P = (e) => (e === `automatic` ? `automatic` : `manual`)),
      (F = (e) => ({
        magnetPosition: N(e.magnetPosition),
        inductionDirection:
          e.inductionDirection === `approaching` ||
          e.inductionDirection === `withdrawing`
            ? e.inductionDirection
            : `atRest`,
        motionMode: P(e.motionMode),
      })),
      (I = (e) =>
        Math.abs(e) < ne ? `atRest` : e > 0 ? `approaching` : `withdrawing`),
      (L = (e) =>
        e === `approaching`
          ? {
              currentDirection: `counterclockwise`,
              inducedFieldDirection: `towardMagnet`,
              meterDeflection: 1,
            }
          : e === `withdrawing`
            ? {
                currentDirection: `clockwise`,
                inducedFieldDirection: `awayFromMagnet`,
                meterDeflection: -1,
              }
            : {
                currentDirection: `none`,
                inducedFieldDirection: `none`,
                meterDeflection: 0,
              }),
      (R = ({ values: e }) => {
        "use no forget";
        let n = e.inductionDirection ?? `atRest`;
        return (0, b.jsx)(p, {
          children: (0, b.jsx)(te, {
            children:
              n === `approaching`
                ? (0, b.jsx)(t, {
                    id: `learningBlock.magnetInducedCurrentDirection.approachingCaption`,
                    defaultMessage: `As the magnet approaches, the induced current is counterclockwise from the magnet side, opposing the increase in magnetic flux.`,
                  })
                : n === `withdrawing`
                  ? (0, b.jsx)(t, {
                      id: `learningBlock.magnetInducedCurrentDirection.withdrawingCaption`,
                      defaultMessage: `As the magnet withdraws, the induced current is clockwise from the magnet side, opposing the decrease in magnetic flux.`,
                    })
                  : (0, b.jsx)(t, {
                      id: `learningBlock.magnetInducedCurrentDirection.atRestCaption`,
                      defaultMessage: `The magnet is at rest, so no current is induced in the coil.`,
                    }),
          }),
        });
      }),
      (z = ({ values: e, setValues: n }) => {
        "use forget";
        let r = c(),
          i = P(e.motionMode),
          a = (0, y.useRef)(N(e.magnetPosition));
        return (0, b.jsx)(f, {
          screenReaderContent: (0, b.jsx)(t, {
            id: `learningBlock.magnetInducedCurrentDirection.controlsDescription`,
            defaultMessage: `Animate the magnet automatically, reset it, or drag it directly in the visualization.`,
          }),
          children: (0, b.jsxs)(g, {
            columns: 2,
            children: [
              (0, b.jsx)(v, {
                "aria-pressed": i === `automatic`,
                disabled: !r || i === `automatic`,
                onClick: () =>
                  n(
                    (e) => ({
                      ...F(e),
                      inductionDirection: `atRest`,
                      motionMode: `automatic`,
                    }),
                    u.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
                  ),
                children: (0, b.jsx)(t, {
                  id: `learningBlock.magnetInducedCurrentDirection.animate`,
                  defaultMessage: `Animate`,
                }),
              }),
              (0, b.jsx)(v, {
                disabled: i === `manual` && N(e.magnetPosition) === a.current,
                onClick: () =>
                  n(
                    (e) => ({
                      ...F(e),
                      magnetPosition: a.current,
                      inductionDirection: `atRest`,
                      motionMode: `manual`,
                    }),
                    u.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
                  ),
                children: (0, b.jsx)(t, {
                  id: `learningBlock.magnetInducedCurrentDirection.reset`,
                  defaultMessage: `Reset`,
                }),
              }),
            ],
          }),
        });
      }),
      (B = (e) => C.minX + e * (C.maxX - C.minX)),
      (de = (e) => j((e - C.minX) / (C.maxX - C.minX), D.min, D.max)),
      (V = () => T.cx - Math.sqrt(T.r ** 2 - E ** 2)),
      (H = (e, t) => {
        if (I(t) === `atRest`) return 0;
        let n = j(Math.abs(t) / 0.8, 0, 1),
          r = 0.35 + 0.65 * e ** 0.7;
        return j(n * r, 0, 1);
      }),
      (U = ({ values: e, setValues: t, presentationMode: n }) => {
        "use no forget";
        let i = r(),
          a = (0, y.useId)().replace(/:/g, ``),
          o = n === `thumbnail`,
          c = P(e.motionMode) === `automatic`,
          l = N(e.magnetPosition),
          [d, ee] = (0, y.useState)(l),
          [te, f] = (0, y.useState)(o ? 0.48 : 0),
          p = (0, y.useRef)(null),
          m = (0, y.useRef)(l),
          g = (0, y.useRef)(o ? 0.48 : 0),
          _ = (0, y.useRef)(o ? `approaching` : `atRest`),
          v = (0, y.useRef)(null),
          [ne, j] = (0, y.useState)(!1),
          R = (0, y.useRef)(null),
          z = (0, y.useRef)(null),
          U = (e, t) => {
            let n = N(e);
            ((m.current = n), (g.current = t), ee(n), f(t));
          },
          W = () => {
            z.current !== null && (clearTimeout(z.current), (z.current = null));
          },
          G = () => {
            (W(),
              (z.current = setTimeout(() => {
                ((z.current = null),
                  (g.current = 0),
                  f(0),
                  _.current !== `atRest` &&
                    ((_.current = `atRest`),
                    t(
                      (e) => ({
                        ...F(e),
                        magnetPosition: m.current,
                        inductionDirection: `atRest`,
                        motionMode: `manual`,
                      }),
                      u.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
                    )));
              }, re)));
          };
        ((0, y.useEffect)(() => {
          !c &&
            v.current === null &&
            z.current === null &&
            !o &&
            U(N(e.magnetPosition), 0);
        }, [e.magnetPosition, c, o]),
          (0, y.useEffect)(
            () => () => {
              W();
            },
            [],
          ));
        let fe = (0, y.useCallback)(
            (e, n) => {
              if (v.current !== null) return;
              let r = e * Math.PI * 2,
                i = 0.9199999999999999 / 2,
                a = 0.5 - i * Math.cos(r),
                o = n ? i * Math.sin(r) * ((Math.PI * 2) / O) : 0,
                s = I(o),
                c = s !== _.current,
                l = N(a);
              ((m.current = l),
                (g.current = o),
                (_.current = s),
                ee(l),
                f(o),
                c &&
                  t(
                    (e) => ({
                      ...F(e),
                      magnetPosition: l,
                      inductionDirection: s,
                      motionMode: `automatic`,
                    }),
                    u.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
                  ));
            },
            [t],
          ),
          pe = () => {
            ((g.current = 0),
              f(0),
              (_.current = `atRest`),
              t(
                (e) => ({
                  ...F(e),
                  magnetPosition: m.current,
                  inductionDirection: `atRest`,
                  motionMode: `manual`,
                }),
                u.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
              ));
          },
          me = (e) => {
            let t = p.current;
            if (!t) return null;
            let n = t.getBoundingClientRect();
            if (n.width === 0) return null;
            let r = ((e.clientX - n.left) / n.width) * x.width;
            return de(r - C.width / 2);
          },
          he = (e) => {
            o ||
              (W(),
              (v.current = e.pointerId),
              j(c),
              c && pe(),
              (R.current = { position: m.current, time: e.timeStamp }),
              p.current?.setPointerCapture(e.pointerId),
              e.preventDefault());
          },
          ge = (e) => {
            if (v.current !== e.pointerId) return;
            let n = me(e);
            if (n === null) return;
            let r = R.current,
              i = r ? Math.max((e.timeStamp - r.time) / 1e3, 1 / 120) : 1 / 60,
              a = r ? (n - r.position) / i : 0,
              o = I(a);
            ((R.current = { position: n, time: e.timeStamp }),
              (_.current = o),
              U(n, a),
              t(
                (e) => ({
                  ...F(e),
                  magnetPosition: n,
                  inductionDirection: o,
                  motionMode: `manual`,
                }),
                u.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
              ),
              G());
          },
          _e = (e) => {
            v.current === e.pointerId &&
              (p.current?.releasePointerCapture?.(e.pointerId),
              (v.current = null),
              j(!1),
              (R.current = null),
              G());
          },
          ve = (e) => {
            if (e.key !== `ArrowLeft` && e.key !== `ArrowRight`) return;
            (e.preventDefault(), c && pe(), W());
            let n = e.key === `ArrowRight` ? 0.08 : -0.08,
              r = N(m.current + n),
              i = Math.sign(r - m.current) * 0.58,
              a = I(i);
            ((_.current = a),
              U(r, i),
              t(
                (e) => ({
                  ...F(e),
                  magnetPosition: r,
                  inductionDirection: a,
                  motionMode: `manual`,
                }),
                u.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
              ),
              G());
          },
          ye = o ? 0.48 : te,
          K = I(ye),
          be = L(K),
          xe = H(d, ye),
          q = K !== `atRest`,
          J = be.currentDirection === `counterclockwise`,
          Y = B(d),
          X = Y + C.width / 2,
          Se = Y + C.width,
          Z = w.nearX + ((w.turns - 1) * w.spacing) / 2,
          Ce = V(),
          we = `var(--text-primary)`,
          Q = `var(--text-secondary)`,
          $ = Q,
          Te = (-90 + be.meterDeflection * 34 * xe) * (Math.PI / 180),
          Ee = T.cx + Math.cos(Te) * 29,
          De = T.cy + Math.sin(Te) * 29,
          Oe = J ? X - 30 : X + 30,
          ke = J ? X + 30 : X - 30,
          Ae = be.inducedFieldDirection === `towardMagnet`,
          je = Ae ? Z + 50 : Z - 50,
          Me = Ae ? Z - 50 : Z + 50,
          Ne = w.centerY - w.ry - 10,
          Pe = Z + (J ? -28 : 28),
          Fe = Z + (J ? 28 : -28),
          Ie = i.formatMessage({
            id: `learningBlock.magnetInducedCurrentDirection.atRest`,
            defaultMessage: `At rest`,
          }),
          Le = i.formatMessage({
            id: `learningBlock.magnetInducedCurrentDirection.noCurrent`,
            defaultMessage: `No induced current`,
          }),
          Re = i.formatMessage({
            id: `learningBlock.magnetInducedCurrentDirection.movingToward`,
            defaultMessage: `Moving toward the coil`,
          }),
          ze = i.formatMessage({
            id: `learningBlock.magnetInducedCurrentDirection.movingAway`,
            defaultMessage: `Moving away from the coil`,
          }),
          Be = i.formatMessage({
            id: `learningBlock.magnetInducedCurrentDirection.counterclockwise`,
            defaultMessage: `Counterclockwise current (viewed from the magnet side)`,
          }),
          Ve = i.formatMessage({
            id: `learningBlock.magnetInducedCurrentDirection.clockwise`,
            defaultMessage: `Clockwise current (viewed from the magnet side)`,
          }),
          He = K === `atRest` ? Ie : J ? Re : ze,
          Ue = K === `atRest` ? Le : J ? Be : Ve,
          We = i.formatMessage(
            {
              id: `learningBlock.magnetInducedCurrentDirection.visualizationLabel`,
              defaultMessage: `A bar magnet with its north pole facing a coil connected to a center-zero galvanometer. {status}. {outcome}.`,
            },
            { status: He, outcome: Ue },
          ),
          Ge = i.formatMessage({
            id: `learningBlock.magnetInducedCurrentDirection.magnetInstructions`,
            defaultMessage: `Draggable bar magnet. Drag horizontally or use the left and right arrow keys.`,
          }),
          Ke = o ? `16 64 488 184` : `0 0 ${x.width} ${x.height}`,
          qe = (0, b.jsx)(`div`, {
            className: `flex h-full w-full flex-col items-center justify-center gap-2 p-6`,
            children: (0, b.jsxs)(`svg`, {
              ref: p,
              width: `100%`,
              height: `100%`,
              viewBox: Ke,
              role: `img`,
              "aria-label": We,
              className: `mx-auto block h-auto max-h-[390px] w-full max-w-[720px]`,
              onPointerMove: ge,
              onPointerUp: _e,
              onPointerCancel: _e,
              children: [
                (0, b.jsx)(`defs`, {
                  children: (0, b.jsx)(`clipPath`, {
                    id: `${a}-magnet-clip`,
                    children: (0, b.jsx)(`rect`, {
                      x: Y,
                      y: C.y,
                      width: C.width,
                      height: C.height,
                      rx: 8,
                    }),
                  }),
                }),
                [0, 1, 2].map((e) => {
                  if (q && e === 1) return null;
                  let t = (e - 1) * 24,
                    n = S + t * 0.5,
                    r = w.centerY + t;
                  return (0, b.jsx)(
                    h,
                    {
                      from: { x: Se - 2, y: n },
                      to: { x: w.nearX - w.rx - 10, y: r },
                      variant: `roundedArrowAccent`,
                      color: oe,
                      strokeWidth: A,
                      opacity: 0.65,
                    },
                    e,
                  );
                }),
                q
                  ? (0, b.jsx)(h, {
                      from: { x: Oe, y: 88 },
                      to: { x: ke, y: 88 },
                      variant: `roundedArrowAccent`,
                      color: we,
                      strokeWidth: A,
                    })
                  : (0, b.jsx)(M, {
                      centerX: X,
                      top: 68,
                      width: 136,
                      height: 32,
                      color: Q,
                      className: `text-xs`,
                      children: i.formatMessage({
                        id: `learningBlock.magnetInducedCurrentDirection.dragMagnet`,
                        defaultMessage: `Drag the magnet`,
                      }),
                    }),
                (0, b.jsxs)(`g`, {
                  role: `slider`,
                  "aria-label": Ge,
                  "aria-valuemin": D.min,
                  "aria-valuemax": D.max,
                  "aria-valuenow": Number(d.toFixed(2)),
                  tabIndex: o ? -1 : 0,
                  onPointerDown: he,
                  onKeyDown: ve,
                  className: `focus-visible:outline-2 focus-visible:outline-offset-2`,
                  style: {
                    cursor: o ? `default` : `grab`,
                    outlineColor: `var(--text-primary)`,
                    touchAction: `none`,
                  },
                  children: [
                    (0, b.jsx)(`rect`, {
                      x: Y - 8,
                      y: C.y - 8,
                      width: C.width + 16,
                      height: C.height + 16,
                      fill: `transparent`,
                    }),
                    (0, b.jsxs)(`g`, {
                      clipPath: `url(#${a}-magnet-clip)`,
                      children: [
                        (0, b.jsx)(`rect`, {
                          x: Y,
                          y: C.y,
                          width: C.width / 2,
                          height: C.height,
                          fill: le,
                        }),
                        (0, b.jsx)(`rect`, {
                          x: Y + C.width / 2,
                          y: C.y,
                          width: C.width / 2,
                          height: C.height,
                          fill: ce,
                        }),
                      ],
                    }),
                    (0, b.jsx)(`text`, {
                      x: Y + C.width * 0.25,
                      y: C.y + 30,
                      textAnchor: `middle`,
                      fill: k,
                      className: `text-xs font-semibold`,
                      children: `S`,
                    }),
                    (0, b.jsx)(`text`, {
                      x: Y + C.width * 0.75,
                      y: C.y + 30,
                      textAnchor: `middle`,
                      fill: k,
                      className: `text-xs font-semibold`,
                      children: `N`,
                    }),
                  ],
                }),
                q
                  ? (0, b.jsx)(h, {
                      from: { x: je, y: w.centerY },
                      to: { x: Me, y: w.centerY },
                      variant: `roundedArrowAccent`,
                      color: ae,
                      strokeWidth: A,
                      opacity: 0.9,
                    })
                  : null,
                (0, b.jsx)(`path`, {
                  d: `M ${w.nearX + (w.turns - 1) * w.spacing} ${w.centerY - w.ry} L 392 ${w.centerY - w.ry} Q 408 ${w.centerY - w.ry} ${Ce} ${T.cy - E}`,
                  fill: `none`,
                  stroke: $,
                  strokeWidth: 2.2,
                  strokeLinecap: `round`,
                  strokeLinejoin: `round`,
                }),
                (0, b.jsx)(`path`, {
                  d: `M ${w.nearX + (w.turns - 1) * w.spacing} ${w.centerY + w.ry} L 392 ${w.centerY + w.ry} Q 408 ${w.centerY + w.ry} ${Ce} ${T.cy + E}`,
                  fill: `none`,
                  stroke: $,
                  strokeWidth: 2.2,
                  strokeLinecap: `round`,
                  strokeLinejoin: `round`,
                }),
                Array.from({ length: w.turns }, (e, t) =>
                  (0, b.jsx)(
                    `ellipse`,
                    {
                      cx: w.nearX + t * w.spacing,
                      cy: w.centerY,
                      rx: w.rx,
                      ry: w.ry,
                      fill: `none`,
                      stroke: se,
                      strokeWidth: 4.2,
                      opacity: 0.68 + t * 0.05,
                    },
                    t,
                  ),
                ),
                (0, b.jsx)(M, {
                  centerX: Z,
                  top: 212,
                  width: 108,
                  height: 32,
                  color: Q,
                  className: `text-xs font-semibold`,
                  children: i.formatMessage({
                    id: `learningBlock.magnetInducedCurrentDirection.coil`,
                    defaultMessage: `Coil`,
                  }),
                }),
                q
                  ? (0, b.jsx)(h, {
                      from: { x: Pe, y: Ne },
                      to: { x: Fe, y: Ne },
                      variant: `roundedArrowAccent`,
                      color: ie,
                      strokeWidth: A,
                    })
                  : null,
                (0, b.jsx)(`circle`, {
                  cx: T.cx,
                  cy: T.cy,
                  r: T.r,
                  fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                  stroke: $,
                  strokeWidth: 2.4,
                }),
                (0, b.jsx)(`path`, {
                  d: `M ${T.cx - 28} ${T.cy + 9} A 30 30 0 0 1 ${T.cx + 28} ${T.cy + 9}`,
                  fill: `none`,
                  stroke: Q,
                  strokeWidth: 1.5,
                  opacity: 0.7,
                }),
                [-30, -15, 0, 15, 30].map((e) => {
                  let t = (-90 + e) * (Math.PI / 180),
                    n = e === 0 ? 29 : 31;
                  return (0, b.jsx)(
                    h,
                    {
                      from: {
                        x: T.cx + Math.cos(t) * n,
                        y: T.cy + Math.sin(t) * n,
                      },
                      to: {
                        x: T.cx + Math.cos(t) * 35,
                        y: T.cy + Math.sin(t) * 35,
                      },
                      variant: `solidNeutral`,
                      color: Q,
                      strokeWidth: e === 0 ? 2 : 1.2,
                    },
                    e,
                  );
                }),
                (0, b.jsx)(`text`, {
                  x: T.cx,
                  y: T.cy - 23,
                  textAnchor: `middle`,
                  fill: Q,
                  className: `text-xs`,
                  children: `0`,
                }),
                (0, b.jsx)(h, {
                  from: { x: T.cx, y: T.cy + 15 },
                  to: { x: Ee, y: De },
                  variant: `solidAccent`,
                  color: q ? ie : Q,
                  strokeWidth: 2.8,
                }),
                (0, b.jsx)(`circle`, {
                  cx: T.cx,
                  cy: T.cy + 15,
                  r: 4,
                  fill: we,
                }),
                (0, b.jsx)(M, {
                  centerX: T.cx,
                  top: 212,
                  width: 112,
                  height: 32,
                  color: Q,
                  className: `text-xs font-semibold`,
                  children: i.formatMessage({
                    id: `learningBlock.magnetInducedCurrentDirection.galvanometer`,
                    defaultMessage: `Galvanometer`,
                  }),
                }),
              ],
            }),
          });
        return !(c || ne) || o
          ? qe
          : (0, b.jsx)(s, {
              durationSeconds: O,
              timeStepSeconds: O / 240,
              endPauseSeconds: 0.2,
              ariaLabel: i.formatMessage({
                id: `learningBlock.magnetInducedCurrentDirection.animationControls`,
                defaultMessage: `Magnet direction animation controls`,
              }),
              children: ({ isPlaying: e, progress: t }) =>
                (0, b.jsx)(ue, {
                  isPlaying: e,
                  progress: t,
                  onProgress: fe,
                  children: qe,
                }),
            });
      }));
  }))();
}
export {
  H as a,
  B as c,
  N as d,
  D as i,
  I as l,
  z as n,
  V as o,
  U as r,
  W as s,
  R as t,
  L as u,
};
//# sourceMappingURL=visualization-ebe56c16f75e.js.map
