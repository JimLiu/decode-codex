import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Hcn as n,
  Nin as r,
  Oin as i,
  Rin as a,
  Ucn as o,
  cfn as s,
  eln as c,
} from "./app-shared-122c56612a72.js";
import { n as l, t as u } from "./learning-block-time-loop-b6cb74cababb.js";
import { i as d, n as ee } from "./visualization-animations-af8398eaaec2.js";
import { n as f, s as p } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as te,
  n as m,
  r as h,
  t as ne,
} from "./control-panel-8a714d48e044.js";
import { i as re, r as g } from "./learning-block-stroke-9948196f3e51.js";
import { n as _, r as v, t as y } from "./button-a9047f567576.js";
import {
  a as b,
  i as ie,
  n as ae,
  o as x,
  r as S,
  s as oe,
  t as C,
} from "./model-bd1ef1923f57.js";
var w,
  T,
  E,
  D,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  se,
  ce,
  le,
  F,
  I,
  L,
  ue,
  de,
  R,
  z,
  fe,
  B,
  V,
  H,
  U,
  W,
  G,
  K,
  pe,
  q,
  J,
  Y;
function X() {
  return (X = e(() => {
    (p(),
      o(),
      (w = s()),
      i(),
      te(),
      v(),
      re(),
      l(),
      ee(),
      b(),
      (T = c()),
      (E = { width: 456, height: 224 }),
      (D = { minX: 64, maxX: 304, centerY: 96 }),
      (O = { width: 72, height: 40 }),
      (k = { centerX: 232, centerY: D.centerY, rx: 12, ry: 40 }),
      (A = [216, 224, 232, 240, 248]),
      (j = { rx: 18, ry: 36 }),
      (M = {
        cx: 400,
        cy: D.centerY,
        radius: 28,
        leadOffsetY: 8,
        pivotY: 104,
        needleLength: 24,
      }),
      (N = A.at(-1) ?? k.centerX),
      (P = M.cx - Math.sqrt(M.radius ** 2 - M.leadOffsetY ** 2)),
      (se = 4.8),
      (ce = 7),
      (le = 105),
      (F = `var(--learning-block-color-blue)`),
      (I = `var(--learning-block-color-green)`),
      (L = `var(--learning-block-color-orange)`),
      (ue = `var(--red-400)`),
      (de = `var(--blue-400)`),
      (R = `var(--red-400)`),
      (z = t({
        replay: {
          id: `learningBlock.magnetInducedCurrent.replay`,
          defaultMessage: `Replay`,
        },
        play: {
          id: `learningBlock.magnetInducedCurrent.play`,
          defaultMessage: `Play`,
        },
      })),
      (fe = ({ children: e, isPlaying: t, onProgress: n, progress: r }) => (
        (0, w.useEffect)(() => n(r, t), [t, n, r]),
        e
      )),
      (B = (e, t, n) => ({
        x: e.x + (t.x - e.x) * n,
        y: e.y + (t.y - e.y) * n,
      })),
      (V = (e, t, n, r, i = 0.9) => {
        let a = B(e, t, i),
          o = B(t, n, i),
          s = B(n, r, i),
          c = B(a, o, i),
          l = B(o, s, i),
          u = B(c, l, i);
        return {
          path: `M ${e.x} ${e.y} C ${a.x} ${a.y}, ${c.x} ${c.y}, ${u.x} ${u.y}`,
          arrowFrom: u,
          arrowTo: r,
        };
      }),
      (H = ({
        centerX: e,
        color: t = `var(--text-secondary)`,
        height: n,
        locale: r,
        text: i,
        width: a,
        y: o,
      }) =>
        (0, T.jsx)(`foreignObject`, {
          x: e - a / 2,
          y: o,
          width: a,
          height: n,
          style: { overflow: `visible` },
          children: (0, T.jsx)(`div`, {
            dir: `auto`,
            lang: r,
            className: `flex h-full min-w-0 items-start justify-center text-center text-xs font-semibold`,
            style: {
              color: t,
              hyphens: `auto`,
              maxWidth: `100%`,
              overflowWrap: `anywhere`,
              wordBreak: `normal`,
            },
            children: i,
          }),
        })),
      (U = (e, t) => {
        if (!t) return null;
        let n = t.createSVGPoint();
        ((n.x = e.clientX), (n.y = e.clientY));
        let r = t.getScreenCTM();
        return r ? n.matrixTransform(r.inverse()).x : null;
      }),
      (W = (e) => {
        let t = (e - C.min) / (C.max - C.min);
        return D.minX + t * (D.maxX - D.minX);
      }),
      (G = (e) => {
        let t = (e - D.minX) / (D.maxX - D.minX);
        return C.min + t * (C.max - C.min);
      }),
      (K = (e) => {
        let { centerX: t, centerY: n } = k,
          r = (e * Math.PI) / 180;
        return { x: t + Math.cos(r) * j.rx, y: n + Math.sin(r) * j.ry };
      }),
      (pe = (e) => {
        let t = +!!e;
        return (
          e
            ? [
                { startAngle: -90, pathEndAngle: 70, endAngle: 90 },
                { startAngle: 90, pathEndAngle: 250, endAngle: 270 },
              ]
            : [
                { startAngle: -90, pathEndAngle: -250, endAngle: -270 },
                { startAngle: 90, pathEndAngle: -70, endAngle: -90 },
              ]
        ).map(({ startAngle: e, pathEndAngle: n, endAngle: r }) => {
          let i = K(e),
            a = K(n);
          return {
            path: `M ${i.x} ${i.y} A ${j.rx} ${j.ry} 0 0 ${t} ${a.x} ${a.y}`,
            arrowFrom: a,
            arrowTo: K(r),
          };
        });
      }),
      (q = ({ values: e, setValues: t }) => {
        "use forget";
        let n = d(),
          i = x(e),
          a = i.motionMode,
          o = a === `automatic`,
          s = (0, w.useRef)(i.magnetPosition);
        return (0, T.jsx)(h, {
          screenReaderContent: (0, T.jsx)(r, {
            id: `learningBlock.magnetInducedCurrent.controlsDescription`,
            defaultMessage: `Drag the bar magnet or use Play, Pause, and Replay. The galvanometer responds only while the magnet is moving, and its needle changes direction when the current reverses.`,
          }),
          children: (0, T.jsxs)(_, {
            columns: 2,
            children: [
              (0, T.jsx)(y, {
                disabled: !n,
                onClick: () =>
                  t((e) => {
                    let t = x(e);
                    return {
                      ...t,
                      magnetPosition:
                        t.magnetPosition >= C.max - 1
                          ? C.min
                          : t.magnetPosition,
                      motionMode: `automatic`,
                      playbackRevision: (t.playbackRevision ?? 0) + 1,
                    };
                  }, f.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT),
                children: (0, T.jsx)(r, { ...z[o ? `replay` : `play`] }),
              }),
              (0, T.jsx)(y, {
                disabled: a === `manual` && x(e).magnetPosition === s.current,
                onClick: () =>
                  t(
                    (e) => ({
                      ...x(e),
                      magnetPosition: s.current,
                      motionMode: `manual`,
                    }),
                    f.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
                  ),
                children: (0, T.jsx)(r, {
                  id: `learningBlock.magnetInducedCurrent.reset`,
                  defaultMessage: `Reset`,
                }),
              }),
            ],
          }),
        });
      }),
      (J = () => {
        "use forget";
        return (0, T.jsx)(ne, {
          children: (0, T.jsx)(m, {
            children: (0, T.jsx)(r, {
              id: `learningBlock.magnetInducedCurrent.caption`,
              defaultMessage: `Changing magnetic flux across a wire loop causes current.`,
            }),
          }),
        });
      }),
      (Y = ({ values: e, setValues: t, presentationMode: r }) => {
        "use forget";
        let i = a(),
          o = (0, w.useId)().replace(/:/g, ``),
          s = (0, w.useRef)(null),
          c = (0, w.useRef)(null),
          l = (0, w.useRef)(!1),
          d = (0, w.useRef)(x(e).magnetPosition),
          [ee, p] = (0, w.useState)(d.current),
          [te, m] = (0, w.useState)(0),
          h = r === `thumbnail`,
          ne = oe(e.motionMode),
          re = x(e).playbackRevision ?? 0,
          _ = ne === `automatic`,
          v = x(e).magnetPosition,
          y = C.max - v,
          b = Math.max(0.8, se * (y / (C.max - C.min)));
        (0, w.useEffect)(() => {
          if (_ || c.current != null || l.current || h) return;
          let t = x(e).magnetPosition;
          ((d.current = t), p(t), m(0));
        }, [_, h, e]);
        let j = (0, w.useCallback)(
            (e, t) => {
              if (c.current != null || l.current) return;
              let n = Math.PI * 2 * e,
                r = 0.5 - Math.cos(n) / 2,
                i = v + y * r,
                a = t ? (y * Math.PI * Math.sin(n)) / (2 * b) : 0;
              ((d.current = i), p(i), m(a));
            },
            [y, b, v],
          ),
          z = h ? 188 : ee,
          B = h ? 84 : te,
          K = W(z),
          q = ae(z, B),
          J = Math.abs(q),
          Y = J > 0,
          X = ie(q),
          me = pe(X === `right`),
          Z = K - O.width / 2,
          Q = D.centerY - O.height / 2,
          $ = K + O.width / 2,
          he = B > 0.5 ? `right` : B < -0.5 ? `left` : `still`,
          ge = ((-90 + q * 50) * Math.PI) / 180,
          _e = {
            x: M.cx + Math.cos(ge) * M.needleLength,
            y: M.pivotY + Math.sin(ge) * M.needleLength,
          },
          ve = `${o}-magnet-clip`,
          ye = i.formatMessage({
            id: `learningBlock.magnetInducedCurrent.coilLabel`,
            defaultMessage: `Coil`,
          }),
          be = i.formatMessage({
            id: `learningBlock.magnetInducedCurrent.meterLabel`,
            defaultMessage: `Galvanometer`,
          }),
          xe = i.formatMessage(
            {
              id: `learningBlock.magnetInducedCurrent.visualizationDescription`,
              defaultMessage: `A bar magnet is {motion, select, right {moving right} left {moving left} other {stationary}} along the axis of a wire coil connected to a galvanometer; blue lines show the magnet's field, green arrows show current direction, and the meter is {meterState, select, deflected {deflected} other {at zero}}. Drag the magnet horizontally or use the playback buttons to see that current appears only during motion and changes direction as the magnet moves into or out of the coil.`,
            },
            { motion: he, meterState: Y ? `deflected` : `zero` },
          ),
          Se = () => {
            t(
              (e) => ({
                ...x(e),
                magnetPosition: d.current,
                motionMode: `manual`,
              }),
              f.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
            );
          },
          Ce = (e) => {
            if (h) return;
            let n = U(e, s.current);
            if (n != null) {
              ((c.current = {
                automaticStartPosition: v,
                keepTimeLoopMounted: _,
                pointerId: e.pointerId,
                pointerOffset: n - W(d.current),
                lastPosition: d.current,
                lastTime: e.timeStamp,
              }),
                t(
                  (e) => ({
                    ...x(e),
                    magnetPosition: d.current,
                    motionMode: `manual`,
                  }),
                  f.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
                ),
                m(0));
              try {
                s.current?.setPointerCapture(e.pointerId);
              } catch {}
              e.preventDefault();
            }
          },
          we = (e) => {
            let t = c.current;
            if (!t || t.pointerId !== e.pointerId) return;
            let n = U(e, s.current);
            if (n == null) return;
            let r = S(n - t.pointerOffset, D.minX, D.maxX),
              i = S(G(r), C.min, C.max),
              a = Math.max((e.timeStamp - t.lastTime) / 1e3, 0.01),
              o = (i - t.lastPosition) / a;
            ((d.current = i),
              p(i),
              m(o),
              (c.current = { ...t, lastPosition: i, lastTime: e.timeStamp }),
              e.preventDefault());
          },
          Te = (e) => {
            let t = c.current;
            if (t && t.pointerId === e.pointerId) {
              try {
                s.current?.releasePointerCapture(e.pointerId);
              } catch {}
              ((c.current = null), m(0), Se());
            }
          },
          Ee = (0, T.jsx)(`div`, {
            className: n(
              `flex h-full w-full flex-col items-center justify-center gap-2`,
              h ? `p-2` : `p-6 learning-block-wide-safe-spacing`,
            ),
            children: (0, T.jsxs)(`svg`, {
              ref: s,
              width: `100%`,
              height: `100%`,
              viewBox: `0 0 ${E.width} ${E.height}`,
              preserveAspectRatio: `xMidYMid meet`,
              role: `img`,
              "aria-label": xe,
              className: `min-h-0 w-full flex-1 touch-none select-none`,
              onPointerMove: we,
              onPointerUp: Te,
              onPointerCancel: Te,
              children: [
                (0, T.jsx)(`defs`, {
                  children: (0, T.jsx)(`clipPath`, {
                    id: ve,
                    children: (0, T.jsx)(`rect`, {
                      x: Z,
                      y: Q,
                      width: O.width,
                      height: O.height,
                      rx: `7`,
                    }),
                  }),
                }),
                (0, T.jsx)(`g`, {
                  "aria-hidden": `true`,
                  children: [
                    {
                      anchorOffset: 6,
                      height: 24,
                      extension: 16,
                      opacity: 0.5,
                    },
                    {
                      anchorOffset: 10,
                      height: 32,
                      extension: 20,
                      opacity: 0.36,
                    },
                    {
                      anchorOffset: 14,
                      height: 40,
                      extension: 24,
                      opacity: 0.24,
                    },
                  ].map(
                    (
                      { anchorOffset: e, height: t, extension: n, opacity: r },
                      i,
                    ) => {
                      let a = i === 0 ? 1.8 : 1.4,
                        o = V(
                          { x: $, y: D.centerY - e },
                          { x: $ + n, y: D.centerY - t },
                          { x: Z - n, y: D.centerY - t },
                          { x: Z, y: D.centerY - e },
                        ),
                        s = V(
                          { x: $, y: D.centerY + e },
                          { x: $ + n, y: D.centerY + t },
                          { x: Z - n, y: D.centerY + t },
                          { x: Z, y: D.centerY + e },
                        );
                      return (0, T.jsxs)(
                        `g`,
                        {
                          children: [
                            (0, T.jsx)(`path`, {
                              d: o.path,
                              fill: `none`,
                              stroke: F,
                              strokeWidth: a,
                              strokeLinecap: `round`,
                              opacity: r,
                            }),
                            (0, T.jsx)(g, {
                              from: o.arrowFrom,
                              to: o.arrowTo,
                              variant: `roundedArrowAccent`,
                              color: F,
                              strokeWidth: a,
                              opacity: r,
                              arrowHeadLength: 3.5,
                              arrowHeadHalfWidth: 3,
                            }),
                            (0, T.jsx)(`path`, {
                              d: s.path,
                              fill: `none`,
                              stroke: F,
                              strokeWidth: a,
                              strokeLinecap: `round`,
                              opacity: r,
                            }),
                            (0, T.jsx)(g, {
                              from: s.arrowFrom,
                              to: s.arrowTo,
                              variant: `roundedArrowAccent`,
                              color: F,
                              strokeWidth: a,
                              opacity: r,
                              arrowHeadLength: 3.5,
                              arrowHeadHalfWidth: 3,
                            }),
                          ],
                        },
                        `field-${t}`,
                      );
                    },
                  ),
                }),
                (0, T.jsx)(g, {
                  from: { x: N, y: k.centerY + k.ry },
                  to: { x: P, y: M.cy + M.leadOffsetY },
                  variant: `solidNeutral`,
                  color: `var(--text-secondary)`,
                  strokeWidth: 2,
                  opacity: 0.72,
                }),
                (0, T.jsx)(g, {
                  from: { x: N, y: k.centerY - k.ry },
                  to: { x: P, y: M.cy - M.leadOffsetY },
                  variant: `solidNeutral`,
                  color: `var(--text-secondary)`,
                  strokeWidth: 2,
                  opacity: 0.72,
                }),
                A.map((e) =>
                  (0, T.jsx)(
                    `path`,
                    {
                      d: `M ${e} ${k.centerY - k.ry} A ${k.rx} ${k.ry} 0 0 0 ${e} ${k.centerY + k.ry}`,
                      fill: `none`,
                      stroke: L,
                      strokeWidth: `3`,
                      strokeLinecap: `round`,
                      opacity: `0.6`,
                    },
                    `rear-coil-${e}`,
                  ),
                ),
                (0, T.jsxs)(`g`, {
                  role: h ? void 0 : `button`,
                  "aria-label": h
                    ? void 0
                    : i.formatMessage({
                        id: `learningBlock.magnetInducedCurrent.magnetAriaLabel`,
                        defaultMessage: `Draggable bar magnet. Use left and right arrow keys to move it.`,
                      }),
                  tabIndex: h ? void 0 : 0,
                  className: n(
                    !h && `cursor-grab focus:outline-none`,
                    c.current && `cursor-grabbing`,
                  ),
                  onPointerDown: Ce,
                  onKeyDown: (e) => {
                    if (e.key !== `ArrowLeft` && e.key !== `ArrowRight`) return;
                    (e.preventDefault(), (l.current = !0));
                    let t = e.key === `ArrowRight` ? 1 : -1,
                      n = S(d.current + t * ce, C.min, C.max);
                    ((d.current = n), p(n), m(t * le));
                  },
                  onKeyUp: (e) => {
                    (e.key === `ArrowLeft` || e.key === `ArrowRight`) &&
                      ((l.current = !1), m(0), Se());
                  },
                  children: [
                    (0, T.jsx)(`rect`, {
                      x: Z - 8,
                      y: Q - 8,
                      width: O.width + 16,
                      height: O.height + 16,
                      rx: `8`,
                      fill: `transparent`,
                    }),
                    (0, T.jsxs)(`g`, {
                      clipPath: `url(#${ve})`,
                      children: [
                        (0, T.jsx)(`rect`, {
                          x: Z,
                          y: Q,
                          width: O.width / 2,
                          height: O.height,
                          fill: de,
                        }),
                        (0, T.jsx)(`rect`, {
                          x: K,
                          y: Q,
                          width: O.width / 2,
                          height: O.height,
                          fill: ue,
                        }),
                      ],
                    }),
                    (0, T.jsx)(`text`, {
                      x: Z + O.width / 4,
                      y: D.centerY + 4,
                      textAnchor: `middle`,
                      fill: `#fff`,
                      className: `text-xs font-semibold`,
                      children: `S`,
                    }),
                    (0, T.jsx)(`text`, {
                      x: Z + (O.width * 3) / 4,
                      y: D.centerY + 4,
                      textAnchor: `middle`,
                      fill: `#fff`,
                      className: `text-xs font-semibold`,
                      children: `N`,
                    }),
                  ],
                }),
                A.map((e) =>
                  (0, T.jsx)(
                    `path`,
                    {
                      d: `M ${e} ${k.centerY - k.ry} A ${k.rx} ${k.ry} 0 0 1 ${e} ${k.centerY + k.ry}`,
                      fill: `none`,
                      stroke: L,
                      strokeWidth: `3.4`,
                      strokeLinecap: `round`,
                    },
                    `front-coil-${e}`,
                  ),
                ),
                Y
                  ? me.map(({ path: e, arrowFrom: t, arrowTo: n }, r) => {
                      let i = 2.5 + J * 1.5,
                        a = 0.48 + J * 0.52;
                      return (0, T.jsxs)(
                        `g`,
                        {
                          children: [
                            (0, T.jsx)(`path`, {
                              d: e,
                              fill: `none`,
                              stroke: I,
                              strokeWidth: i,
                              strokeLinecap: `round`,
                              opacity: a,
                            }),
                            (0, T.jsx)(g, {
                              from: t,
                              to: n,
                              variant: `roundedArrowAccent`,
                              color: I,
                              strokeWidth: i,
                              opacity: a,
                            }),
                          ],
                        },
                        `current-${r}`,
                      );
                    })
                  : null,
                h
                  ? null
                  : (0, T.jsx)(H, {
                      centerX: k.centerX,
                      y: 140,
                      width: 128,
                      height: 36,
                      locale: i.locale,
                      text: ye,
                    }),
                (0, T.jsxs)(`g`, {
                  "aria-hidden": `true`,
                  children: [
                    (0, T.jsx)(`circle`, {
                      cx: M.cx,
                      cy: M.cy,
                      r: M.radius,
                      fill: `var(--border-heavy)`,
                    }),
                    (0, T.jsx)(`circle`, {
                      cx: M.cx,
                      cy: M.cy,
                      r: M.radius - 2,
                      fill: `var(--bg-primary)`,
                    }),
                    [-42, -21, 0, 21, 42].map((e) => {
                      let t = ((e - 90) * Math.PI) / 180,
                        n = {
                          x: M.cx + Math.cos(t) * 23,
                          y: M.pivotY + Math.sin(t) * 23,
                        },
                        r = {
                          x: M.cx + Math.cos(t) * 27,
                          y: M.pivotY + Math.sin(t) * 27,
                        };
                      return (0, T.jsx)(
                        g,
                        {
                          from: n,
                          to: r,
                          variant: `solidNeutral`,
                          color: `var(--text-secondary)`,
                          strokeWidth: e === 0 ? 1.8 : 1.1,
                        },
                        `tick-${e}`,
                      );
                    }),
                    (0, T.jsx)(g, {
                      from: { x: M.cx, y: M.pivotY },
                      to: _e,
                      variant: `solidAccent`,
                      color: R,
                      strokeWidth: 2.2,
                    }),
                    (0, T.jsx)(`circle`, {
                      cx: M.cx,
                      cy: M.pivotY,
                      r: `3.4`,
                      fill: R,
                    }),
                    (0, T.jsx)(`text`, {
                      x: M.cx - 23,
                      y: M.cy + 17,
                      textAnchor: `middle`,
                      fill: `var(--text-secondary)`,
                      className: `text-xs`,
                      children: `−`,
                    }),
                    (0, T.jsx)(`text`, {
                      x: M.cx + 23,
                      y: M.cy + 17,
                      textAnchor: `middle`,
                      fill: `var(--text-secondary)`,
                      className: `text-xs`,
                      children: `+`,
                    }),
                  ],
                }),
                h
                  ? null
                  : (0, T.jsx)(H, {
                      centerX: M.cx - 8,
                      y: 140,
                      width: 128,
                      height: 36,
                      locale: i.locale,
                      text: be,
                    }),
              ],
            }),
          });
        return !(_ || c.current?.keepTimeLoopMounted === !0) || h
          ? Ee
          : (0, T.jsx)(
              u,
              {
                durationSeconds: b * 2,
                timeStepSeconds: b / 240,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.magnetInducedCurrent.animationControls`,
                  defaultMessage: `Magnet motion animation controls`,
                }),
                children: ({ isPlaying: e, progress: t }) =>
                  (0, T.jsx)(fe, {
                    isPlaying: e,
                    progress: t,
                    onProgress: j,
                    children: Ee,
                  }),
              },
              `${c.current?.automaticStartPosition ?? v}-${re}`,
            );
      }));
  }))();
}
X();
export {
  J as MagnetInducedCurrentCaption,
  q as MagnetInducedCurrentControls,
  Y as MagnetInducedCurrentVisualization,
};
//# sourceMappingURL=visualization-8f43cf350801.js.map
