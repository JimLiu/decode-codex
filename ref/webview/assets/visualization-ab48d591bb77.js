import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { n as v, t as y } from "./use-learning-block-drag-fe2770a378b9.js";
import { n as b, t as x } from "./learning-block-path-6cee608f096f.js";
import { n as ee, t as te } from "./math-block-drag-point-7840c60eb654.js";
var S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    ((S = { x: 24, y: 34, width: 312, height: 238 }),
      (C = {
        main: [
          { x: 83, y: 61 },
          { x: 100, y: 78 },
          { x: 117, y: 96 },
          { x: 137, y: 111 },
          { x: 151, y: 132 },
          { x: 161, y: 160 },
          { x: 178, y: 183 },
          { x: 189, y: 200 },
          { x: 193, y: 217 },
          { x: 198, y: 237 },
          { x: 208, y: 254 },
        ],
        right: [
          { x: 279, y: 61 },
          { x: 269, y: 80 },
          { x: 254, y: 97 },
          { x: 236, y: 111 },
          { x: 219, y: 124 },
          { x: 204, y: 142 },
          { x: 192, y: 162 },
          { x: 178, y: 183 },
        ],
        lower: [
          { x: 56, y: 172 },
          { x: 78, y: 183 },
          { x: 102, y: 191 },
          { x: 128, y: 201 },
          { x: 152, y: 208 },
          { x: 174, y: 213 },
          { x: 193, y: 217 },
        ],
      }),
      (w = {
        tributary: { x: 204, y: 142 },
        confluence: { x: 178, y: 183 },
        "downstream-main-channel": { x: 208, y: 254 },
      }),
      (T = {
        tributary: [
          { x: 204, y: 142 },
          { x: 188, y: 110 },
          { x: 204, y: 69 },
          { x: 238, y: 43 },
          { x: 296, y: 46 },
          { x: 313, y: 79 },
          { x: 290, y: 116 },
          { x: 242, y: 133 },
        ],
        confluence: [
          { x: 178, y: 183 },
          { x: 144, y: 174 },
          { x: 113, y: 150 },
          { x: 66, y: 122 },
          { x: 47, y: 85 },
          { x: 72, y: 45 },
          { x: 140, y: 41 },
          { x: 180, y: 64 },
          { x: 214, y: 42 },
          { x: 296, y: 46 },
          { x: 314, y: 84 },
          { x: 300, y: 131 },
          { x: 258, y: 163 },
          { x: 211, y: 176 },
        ],
        "downstream-main-channel": [
          { x: 208, y: 254 },
          { x: 177, y: 254 },
          { x: 143, y: 242 },
          { x: 91, y: 238 },
          { x: 44, y: 213 },
          { x: 34, y: 173 },
          { x: 55, y: 145 },
          { x: 47, y: 85 },
          { x: 72, y: 45 },
          { x: 140, y: 41 },
          { x: 180, y: 64 },
          { x: 214, y: 42 },
          { x: 296, y: 46 },
          { x: 314, y: 84 },
          { x: 302, y: 155 },
          { x: 272, y: 201 },
          { x: 244, y: 238 },
        ],
      }),
      (E = (e, t, n) => Math.min(n, Math.max(t, e))),
      (D = (e) => ({
        initial_outlet:
          e.initial_outlet === `tributary` ||
          e.initial_outlet === `confluence` ||
          e.initial_outlet === `downstream-main-channel`
            ? e.initial_outlet
            : `downstream-main-channel`,
        runoffX: E(Number.isFinite(e.runoffX) ? Number(e.runoffX) : 64, 0, 100),
        runoffY: E(Number.isFinite(e.runoffY) ? Number(e.runoffY) : 22, 0, 100),
      })),
      (O = (e) => ({
        x: S.x + 12 + (e.runoffX / 100) * (S.width - 24),
        y: S.y + 12 + (e.runoffY / 100) * (S.height - 24),
      })),
      (k = (e, t) => {
        let n = !1;
        for (let r = 0, i = t.length - 1; r < t.length; i = r++) {
          let a = t[r],
            o = t[i];
          a.y > e.y != o.y > e.y &&
            e.x < ((o.x - a.x) * (e.y - a.y)) / (o.y - a.y) + a.x &&
            (n = !n);
        }
        return n;
      }),
      (A = (e) => {
        let t = D(e),
          n = O(t),
          r = k(n, T[t.initial_outlet]),
          i = k(n, T[`downstream-main-channel`]);
        return {
          safe: t,
          point: n,
          reachesOutlet: r,
          inMainBasin: i,
          destination: r
            ? `selected-outlet`
            : i
              ? `below-outlet`
              : `neighboring-basin`,
        };
      }),
      (j = (e) =>
        Object.keys(w).reduce((t, n) => {
          let r = w[n],
            i = w[t];
          return Math.hypot(e.x - r.x, e.y - r.y) <
            Math.hypot(e.x - i.x, e.y - i.y)
            ? n
            : t;
        }, `downstream-main-channel`)),
      (M = (e, t, n) => {
        let r = Math.min(t.width / n.width, t.height / n.height),
          i = (t.width - n.width * r) / 2,
          a = (t.height - n.height * r) / 2;
        return {
          x: n.x + (e.x - t.left - i) / r,
          y: n.y + (e.y - t.top - a) / r,
        };
      }),
      (N = (e, t) => Math.hypot(e.x - t.x, e.y - t.y) < 0.01),
      (P = (e, t) => {
        (!e.length || !N(e[e.length - 1], t)) && e.push(t);
      }),
      (F = (e, t, n) => {
        let r = n.x - t.x,
          i = n.y - t.y,
          a = r * r + i * i,
          o = a === 0 ? 0 : E(((e.x - t.x) * r + (e.y - t.y) * i) / a, 0, 1);
        return { x: t.x + o * r, y: t.y + o * i };
      }),
      (I = (e, t) => {
        let n = { channel: t[0], index: 0, point: t[0][0], distance: 1 / 0 };
        for (let r of t)
          for (let t = 0; t < r.length - 1; t++) {
            let i = F(e, r[t], r[t + 1]),
              a = Math.hypot(i.x - e.x, i.y - e.y);
            a < n.distance &&
              (n = { channel: r, index: t, point: i, distance: a });
          }
        return n;
      }),
      (L = (e) => {
        let t = A(e),
          n = t.point;
        if (t.destination === `neighboring-basin`) {
          let e = n.x < S.x + S.width / 2 ? -1 : 1,
            t = n.y < S.y + S.height / 2 ? -1 : 1;
          return [
            n,
            {
              x: E(n.x + e * 18, S.x + 3, S.x + S.width - 3),
              y: E(n.y + t * 18, S.y + 3, S.y + S.height - 3),
            },
          ];
        }
        let r =
            t.safe.initial_outlet === `tributary` && t.reachesOutlet
              ? [C.right]
              : [C.main, C.right, C.lower],
          i = I(n, r),
          a = [n];
        P(a, i.point);
        let o = i.channel.slice(i.index + 1);
        for (let e of o) P(a, e);
        if (i.channel === C.right) for (let e of C.main.slice(7)) P(a, e);
        if (i.channel === C.lower) for (let e of C.main.slice(9)) P(a, e);
        let s =
            t.destination === `below-outlet`
              ? w[`downstream-main-channel`]
              : w[t.safe.initial_outlet],
          c = a.findIndex((e) => N(e, s));
        return c >= 0 ? a.slice(0, c + 1) : (P(a, s), a);
      }));
  }))();
}
var z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (c(),
      (z = a()),
      r(),
      l(),
      m(),
      ee(),
      y(),
      b(),
      g(),
      R(),
      (B = o()),
      (V = { x: 0, y: 22, width: 360, height: 260 }),
      (H = [`tributary`, `confluence`, `downstream-main-channel`]),
      (U = { min: 0, max: 2, step: 1 }),
      (W = { min: 0, max: 100, step: 1 }),
      (G = { "--learning-block-visualization-surface": `var(--bg-secondary)` }),
      (K = (e, t = !1) =>
        `${e.map((e, t) => `${t === 0 ? `M` : `L`} ${e.x} ${e.y}`).join(` `)}${t ? ` Z` : ``}`),
      (q = [
        `M 30 96 C 51 66 84 49 121 50 C 150 49 169 64 181 80 C 199 63 222 48 251 48 C 284 48 316 58 335 83`,
        `M 30 126 C 47 106 67 87 97 74 C 126 62 157 77 173 99 C 191 81 219 65 251 63 C 289 61 317 73 336 99`,
        `M 30 156 C 53 132 77 112 102 102 C 132 91 148 109 161 132 C 177 113 208 92 237 82 C 274 71 313 91 336 119`,
        `M 30 186 C 47 161 68 141 92 128 C 114 117 135 136 149 155 C 165 139 191 117 221 106 C 264 89 311 111 336 142`,
        `M 30 217 C 49 195 71 174 104 161 C 132 150 147 173 162 186 C 183 166 211 147 242 135 C 280 123 317 141 336 171`,
        `M 54 260 C 70 238 92 222 122 216 C 151 211 173 226 188 245 C 209 221 230 186 255 167 C 283 146 322 169 336 197`,
      ]),
      (J = [
        [
          { x: 84, y: 96 },
          { x: 105, y: 108 },
        ],
        [
          { x: 122, y: 64 },
          { x: 131, y: 91 },
        ],
        [
          { x: 238, y: 69 },
          { x: 249, y: 89 },
        ],
        [
          { x: 302, y: 96 },
          { x: 279, y: 109 },
        ],
        [
          { x: 74, y: 214 },
          { x: 96, y: 204 },
        ],
        [
          { x: 260, y: 219 },
          { x: 231, y: 218 },
        ],
        [
          { x: 54, y: 79 },
          { x: 39, y: 62 },
        ],
        [
          { x: 306, y: 226 },
          { x: 324, y: 243 },
        ],
      ]),
      (Y = (e, n) =>
        e.formatMessage(
          t(
            n === `tributary`
              ? {
                  id: `learningBlock.watershedMap.tributaryOutlet`,
                  defaultMessage: `Tributary`,
                }
              : n === `confluence`
                ? {
                    id: `learningBlock.watershedMap.confluenceOutlet`,
                    defaultMessage: `Confluence`,
                  }
                : {
                    id: `learningBlock.watershedMap.downstreamOutlet`,
                    defaultMessage: `Downstream`,
                  },
          ),
        )),
      (X = ({ values: e, setValues: t, presentationMode: r = `standard` }) => {
        "use forget";
        let a = i(),
          o = r === `thumbnail`,
          c = A(e),
          l = w[c.safe.initial_outlet],
          u = L(c.safe),
          d = (0, z.useRef)(null),
          f = te(t, (e, t, n) => (e) => {
            let t = D(e);
            return D({
              ...t,
              runoffX: ((n.x - S.x - 12) / (S.width - 24)) * 100,
              runoffY: ((n.y - S.y - 12) / (S.height - 24)) * 100,
            });
          }),
          {
            activeTarget: p,
            startDrag: m,
            handlePointerMove: h,
            handlePointerEnd: g,
          } = v({
            elementRef: d,
            disabled: o,
            shouldThrottle: () => !1,
            onDrag: ({ target: e, clientX: n, clientY: r, bounds: i }) => {
              let a = M({ x: n, y: r }, i, V);
              if (e === `runoff`) {
                f(0, { dx: 0, dy: 0 }, a);
                return;
              }
              t(
                (e) => ({ ...D(e), initial_outlet: j(a) }),
                s.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
              );
            },
          }),
          y = a.formatMessage(
            {
              id: `learningBlock.watershedMap.visualizationDescription`,
              defaultMessage: `Topographic watershed map with a {outlet} outlet, connected tributaries, and a highlighted drainage basin. The runoff point {destination}.`,
            },
            {
              outlet: Y(a, c.safe.initial_outlet),
              destination:
                c.destination === `selected-outlet`
                  ? a.formatMessage({
                      id: `learningBlock.watershedMap.reachesSelectedAria`,
                      defaultMessage: `flows downhill from land into the stream network and reaches the selected outlet`,
                    })
                  : c.destination === `below-outlet`
                    ? a.formatMessage({
                        id: `learningBlock.watershedMap.joinsBelowAria`,
                        defaultMessage: `joins the main channel below the selected outlet`,
                      })
                    : a.formatMessage({
                        id: `learningBlock.watershedMap.drainsAwayAria`,
                        defaultMessage: `lies on the far side of the drainage divide and flows into a neighboring basin`,
                      }),
            },
          );
        return (0, B.jsxs)(`div`, {
          className: o
            ? `text-token-text-primary w-full`
            : `text-token-text-primary flex w-full flex-col items-center px-6 pt-2 pb-4`,
          style: G,
          children: [
            o
              ? null
              : (0, B.jsx)(`div`, {
                  className: `text-token-text-secondary pointer-events-none w-full max-w-[480px] pb-2 text-xs`,
                  children: (0, B.jsx)(n, {
                    id: `learningBlock.watershedMap.dragInstruction`,
                    defaultMessage: `Drag the outlet or runoff point`,
                  }),
                }),
            (0, B.jsxs)(`svg`, {
              ref: d,
              viewBox: o
                ? `${S.x} ${S.y} ${S.width} ${S.height}`
                : `${V.x} ${V.y} ${V.width} ${V.height}`,
              role: `img`,
              "aria-label": y,
              className: o
                ? `block h-auto w-full touch-none`
                : `block h-auto max-h-[350px] w-full max-w-[480px] touch-none`,
              onPointerMove: h,
              onPointerUp: g,
              onPointerCancel: g,
              children: [
                (0, B.jsx)(`rect`, {
                  x: S.x,
                  y: S.y,
                  width: S.width,
                  height: S.height,
                  rx: 16,
                  fill: `var(--bg-secondary)`,
                }),
                (0, B.jsx)(`path`, {
                  d: K(T[c.safe.initial_outlet], !0),
                  fill: `var(--learning-block-accent-surface)`,
                  opacity: 0.86,
                }),
                q
                  .filter((e, t) => !o || t === 1 || t === 4)
                  .map((e, t) =>
                    (0, B.jsx)(
                      x,
                      {
                        path: e,
                        variant: `solidNeutral`,
                        color: `var(--text-tertiary)`,
                        strokeWidth: o ? 1.7 : t === 1 || t === 4 ? 1.3 : 0.85,
                        opacity: o ? 0.4 : 0.44,
                      },
                      e,
                    ),
                  ),
                o
                  ? null
                  : (0, B.jsxs)(B.Fragment, {
                      children: [
                        (0, B.jsx)(_, {
                          from: { x: 40, y: 117 },
                          to: { x: 61, y: 96 },
                          variant: `solidNeutral`,
                          color: `transparent`,
                          label: a.formatMessage({
                            id: `learningBlock.watershedMap.contour500`,
                            defaultMessage: `500 m`,
                          }),
                          labelPlacement: `above`,
                          labelColor: `var(--text-secondary)`,
                          labelClampBounds: {
                            left: 30,
                            right: 330,
                            top: 36,
                            bottom: 268,
                          },
                        }),
                        (0, B.jsx)(_, {
                          from: { x: 286, y: 158 },
                          to: { x: 319, y: 177 },
                          variant: `solidNeutral`,
                          color: `transparent`,
                          label: a.formatMessage({
                            id: `learningBlock.watershedMap.contour100`,
                            defaultMessage: `100 m`,
                          }),
                          labelPlacement: `above`,
                          labelColor: `var(--text-secondary)`,
                          labelClampBounds: {
                            left: 30,
                            right: 330,
                            top: 36,
                            bottom: 268,
                          },
                        }),
                        (0, B.jsx)(_, {
                          from: { x: 206, y: 57 },
                          to: { x: 238, y: 50 },
                          variant: `solidNeutral`,
                          color: `transparent`,
                          label: a.formatMessage({
                            id: `learningBlock.watershedMap.contour600`,
                            defaultMessage: `600 m`,
                          }),
                          labelPlacement: `above`,
                          labelColor: `var(--text-secondary)`,
                          labelClampBounds: {
                            left: 30,
                            right: 330,
                            top: 36,
                            bottom: 268,
                          },
                        }),
                      ],
                    }),
                (0, B.jsx)(x, {
                  path: `M 42 53 C 35 80 38 103 31 124 M 326 56 C 335 87 327 109 332 134`,
                  variant: `solidNeutral`,
                  color: `var(--learning-block-color-secondary)`,
                  strokeWidth: o ? 2.8 : 2.2,
                  opacity: 0.78,
                }),
                Object.values(C).map((e) =>
                  (0, B.jsx)(
                    x,
                    {
                      points: e,
                      variant: `solidNeutral`,
                      color: `var(--learning-block-color-primary)`,
                      strokeWidth: o ? 5.2 : 3.6,
                    },
                    `${e[0].x}-${e[0].y}`,
                  ),
                ),
                (0, B.jsx)(x, {
                  path: K(T[c.safe.initial_outlet], !0),
                  variant: `guideDashed`,
                  color: `var(--learning-block-accent)`,
                  dashArray: o ? `8 5` : `6 5`,
                  strokeWidth: o ? 3.2 : 2.3,
                  opacity: 0.95,
                }),
                J.filter((e, t) => !o || t === 6 || t === 7).map(([e, t], n) =>
                  (0, B.jsx)(
                    _,
                    {
                      from: e,
                      to: t,
                      variant: `roundedArrowAccent`,
                      color:
                        o || n > 5
                          ? `var(--learning-block-color-secondary)`
                          : `var(--text-secondary)`,
                      strokeWidth: o ? 2.1 : 1.6,
                      opacity: 0.92,
                    },
                    `${e.x}-${e.y}`,
                  ),
                ),
                (0, B.jsx)(x, {
                  points: u,
                  variant: `roundedArrowAccent`,
                  color:
                    c.destination === `neighboring-basin`
                      ? `var(--learning-block-color-secondary)`
                      : `var(--learning-block-accent)`,
                  strokeWidth: o ? 3.4 : 2.4,
                  dashArray: o ? `5 4` : `3 4`,
                }),
                (0, B.jsxs)(`g`, {
                  "aria-hidden": `true`,
                  onPointerDown: (e) => m(`outlet`, e),
                  style: {
                    cursor: o
                      ? `default`
                      : p === `outlet`
                        ? `grabbing`
                        : `grab`,
                  },
                  children: [
                    (0, B.jsx)(`circle`, {
                      cx: l.x,
                      cy: l.y,
                      r: o ? 20 : 18,
                      fill: `transparent`,
                    }),
                    (0, B.jsx)(`path`, {
                      d: `M ${l.x} ${l.y + (o ? 12 : 10)} l ${o ? -12 : -10} ${o ? -20 : -17} h ${o ? 24 : 20} Z`,
                      fill: `var(--learning-block-accent)`,
                      stroke: `var(--bg-primary)`,
                      strokeWidth: 1.5,
                    }),
                  ],
                }),
                (0, B.jsxs)(`g`, {
                  "aria-hidden": `true`,
                  onPointerDown: (e) => m(`runoff`, e),
                  style: {
                    cursor: o
                      ? `default`
                      : p === `runoff`
                        ? `grabbing`
                        : `grab`,
                  },
                  children: [
                    (0, B.jsx)(`circle`, {
                      cx: c.point.x,
                      cy: c.point.y,
                      r: o ? 20 : 18,
                      fill: `transparent`,
                    }),
                    (0, B.jsx)(`circle`, {
                      cx: c.point.x,
                      cy: c.point.y,
                      r: o ? 10 : 8,
                      fill: `var(--bg-primary)`,
                      stroke:
                        c.destination === `neighboring-basin`
                          ? `var(--learning-block-color-secondary)`
                          : `var(--learning-block-accent)`,
                      strokeWidth: o ? 3 : 2.3,
                    }),
                    (0, B.jsx)(`circle`, {
                      cx: c.point.x,
                      cy: c.point.y,
                      r: o ? 3.5 : 2.5,
                      fill:
                        c.destination === `neighboring-basin`
                          ? `var(--learning-block-color-secondary)`
                          : `var(--learning-block-accent)`,
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      }),
      (Z = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = D(e);
        return (0, B.jsx)(d, {
          screenReaderContent: (0, B.jsx)(n, {
            id: `learningBlock.watershedMap.controlsDescription`,
            defaultMessage: `Drag the outlet or runoff point on the map, or use the outlet selector and runoff-position sliders.`,
          }),
          children: (0, B.jsx)(h, {
            inputs: [
              p(`initial_outlet`, U, a, t, {
                value: H.indexOf(a.initial_outlet),
                mapValue: (e) => H[e],
                variable: r.formatMessage({
                  id: `learningBlock.watershedMap.outletControl`,
                  defaultMessage: `Outlet`,
                }),
                variableFormat: `text`,
                options: H.map((e, t) => ({ value: t, label: Y(r, e) })),
                ariaLabel: r.formatMessage({
                  id: `learningBlock.watershedMap.outletAria`,
                  defaultMessage: `Selected stream outlet`,
                }),
              }),
              p(`runoffX`, W, a, t, {
                variable: r.formatMessage({
                  id: `learningBlock.watershedMap.runoffHorizontal`,
                  defaultMessage: `Runoff left–right`,
                }),
                variableFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.watershedMap.runoffHorizontalAria`,
                  defaultMessage: `Runoff horizontal position`,
                }),
              }),
              p(`runoffY`, W, a, t, {
                variable: r.formatMessage({
                  id: `learningBlock.watershedMap.runoffVertical`,
                  defaultMessage: `Runoff up–down`,
                }),
                variableFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.watershedMap.runoffVerticalAria`,
                  defaultMessage: `Runoff vertical position`,
                }),
              }),
            ],
          }),
        });
      }),
      (Q = ({ values: e }) => {
        "use forget";
        let r = A(e);
        return (0, B.jsx)(f, {
          reserveLines: 2,
          children: (0, B.jsx)(u, {
            children: (0, B.jsx)(n, {
              ...(r.destination === `selected-outlet`
                ? t({
                    id: `learningBlock.watershedMap.captionReaches`,
                    defaultMessage: `Runoff flows from this land to the selected outlet`,
                  })
                : r.destination === `below-outlet`
                  ? t({
                      id: `learningBlock.watershedMap.captionBelow`,
                      defaultMessage: `Runoff joins below this outlet, outside its watershed`,
                    })
                  : t({
                      id: `learningBlock.watershedMap.captionNeighbor`,
                      defaultMessage: `Runoff on the far side of the divide drains elsewhere`,
                    })),
            }),
          }),
        });
      }));
  }))();
}
$();
export { Q as Caption, Z as Controls, X as Visualization };
//# sourceMappingURL=visualization-ab48d591bb77.js.map
