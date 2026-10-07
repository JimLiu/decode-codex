import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { o as g, u as _ } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as v, t as y } from "./learning-block-path-6cee608f096f.js";
var b, x, S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    ((b = [`magma`, `igneous`, `sediment`, `sedimentary`, `metamorphic`]),
      (x = [
        {
          key: `magma-cooling-igneous`,
          from: `magma`,
          process: `cooling`,
          to: `igneous`,
        },
        {
          key: `igneous-weathering-sediment`,
          from: `igneous`,
          process: `weathering`,
          to: `sediment`,
        },
        {
          key: `igneous-heat-pressure-metamorphic`,
          from: `igneous`,
          process: `heat-pressure`,
          to: `metamorphic`,
        },
        {
          key: `igneous-melting-magma`,
          from: `igneous`,
          process: `melting`,
          to: `magma`,
        },
        {
          key: `sediment-compaction-sedimentary`,
          from: `sediment`,
          process: `compaction`,
          to: `sedimentary`,
        },
        {
          key: `sedimentary-weathering-sediment`,
          from: `sedimentary`,
          process: `weathering`,
          to: `sediment`,
        },
        {
          key: `sedimentary-heat-pressure-metamorphic`,
          from: `sedimentary`,
          process: `heat-pressure`,
          to: `metamorphic`,
        },
        {
          key: `sedimentary-melting-magma`,
          from: `sedimentary`,
          process: `melting`,
          to: `magma`,
        },
        {
          key: `metamorphic-weathering-sediment`,
          from: `metamorphic`,
          process: `weathering`,
          to: `sediment`,
        },
        {
          key: `metamorphic-melting-magma`,
          from: `metamorphic`,
          process: `melting`,
          to: `magma`,
        },
      ]),
      (S = (e) => x.filter((t) => t.from === e)),
      (C = (e) => {
        let t = b.includes(e.material) ? e.material : `igneous`,
          n = S(t);
        return {
          material: t,
          process: n.some((t) => t.process === e.process)
            ? e.process
            : n[0].process,
        };
      }),
      (w = (e) => {
        let t = C(e);
        return (
          x.find((e) => e.from === t.material && e.process === t.process) ??
          S(t.material)[0]
        );
      }),
      (T = (e, t) => {
        let n = S(e);
        return (
          n[
            Number.isFinite(t)
              ? Math.min(Math.max(Math.round(t), 0), n.length - 1)
              : 0
          ] ?? n[0]
        );
      }),
      (E = (e) =>
        b[Math.min(Math.max(Math.round(e), 0), b.length - 1)] ?? `igneous`),
      (D = (e) => b.indexOf(e)));
  }))();
}
var k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X;
function Z() {
  return (Z = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      _(),
      v(),
      O(),
      (k = a()),
      (A = 600),
      (j = 300),
      (M = `var(--learning-block-accent)`),
      (N = `var(--text-tertiary)`),
      (P = `var(--learning-block-accent-surface)`),
      (F = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (I = {
        magma: { x: 100, y: 222 },
        igneous: { x: 112, y: 104 },
        sediment: { x: 300, y: 58 },
        sedimentary: { x: 488, y: 104 },
        metamorphic: { x: 500, y: 222 },
      }),
      (L = {
        "magma-cooling-igneous": {
          path: `M 92 192 C 74 169, 77 139, 96 125`,
          tangent: { from: { x: 77, y: 139 }, to: { x: 96, y: 125 } },
        },
        "igneous-weathering-sediment": {
          path: `M 140 92 C 185 68, 232 57, 270 58`,
          tangent: { from: { x: 232, y: 57 }, to: { x: 270, y: 58 } },
        },
        "sediment-compaction-sedimentary": {
          path: `M 330 58 C 368 57, 415 68, 460 92`,
          tangent: { from: { x: 415, y: 68 }, to: { x: 460, y: 92 } },
        },
        "sedimentary-heat-pressure-metamorphic": {
          path: `M 504 125 C 523 139, 526 169, 508 192`,
          tangent: { from: { x: 526, y: 169 }, to: { x: 508, y: 192 } },
        },
        "metamorphic-melting-magma": {
          path: `M 471 233 C 381 278, 219 278, 129 233`,
          tangent: { from: { x: 219, y: 278 }, to: { x: 129, y: 233 } },
        },
        "igneous-heat-pressure-metamorphic": {
          path: `M 136 121 C 220 174, 385 174, 476 210`,
          tangent: { from: { x: 385, y: 174 }, to: { x: 476, y: 210 } },
        },
        "igneous-melting-magma": {
          path: `M 119 133 C 139 153, 137 178, 113 196`,
          tangent: { from: { x: 137, y: 178 }, to: { x: 113, y: 196 } },
        },
        "sedimentary-weathering-sediment": {
          path: `M 460 111 C 420 148, 353 131, 310 86`,
          tangent: { from: { x: 353, y: 131 }, to: { x: 310, y: 86 } },
        },
        "sedimentary-melting-magma": {
          path: `M 466 127 C 407 209, 218 235, 132 219`,
          tangent: { from: { x: 218, y: 235 }, to: { x: 132, y: 219 } },
        },
        "metamorphic-weathering-sediment": {
          path: `M 482 196 C 438 148, 361 143, 307 88`,
          tangent: { from: { x: 361, y: 143 }, to: { x: 307, y: 88 } },
        },
      }),
      (R = {
        magma: { x: 19, y: 73 },
        igneous: { x: 20, y: 33 },
        sediment: { x: 50, y: 17 },
        sedimentary: { x: 80, y: 33 },
        metamorphic: { x: 81, y: 73 },
      }),
      (z = {
        "magma-cooling-igneous": `M 18 63 C 12 53, 13 44, 18 40`,
        "igneous-weathering-sediment": `M 28 29 C 34 23, 40 20, 43 20`,
        "sediment-compaction-sedimentary": `M 57 20 C 63 20, 69 23, 74 29`,
        "sedimentary-heat-pressure-metamorphic": `M 82 40 C 87 44, 88 53, 82 63`,
        "metamorphic-melting-magma": `M 73 78 C 60 91, 40 91, 27 78`,
        "igneous-heat-pressure-metamorphic": `M 27 37 C 43 51, 65 54, 74 68`,
        "igneous-melting-magma": `M 23 41 C 28 49, 28 56, 23 65`,
        "sedimentary-weathering-sediment": `M 74 37 C 67 46, 59 39, 53 25`,
        "sedimentary-melting-magma": `M 75 41 C 61 71, 44 71, 28 71`,
        "metamorphic-weathering-sediment": `M 76 65 C 68 48, 58 45, 52 25`,
      }),
      (B = {
        "magma-cooling-igneous": {
          from: { x: 13, y: 44 },
          to: { x: 18, y: 40 },
        },
        "igneous-weathering-sediment": {
          from: { x: 40, y: 20 },
          to: { x: 43, y: 20 },
        },
        "sediment-compaction-sedimentary": {
          from: { x: 69, y: 23 },
          to: { x: 74, y: 29 },
        },
        "sedimentary-heat-pressure-metamorphic": {
          from: { x: 88, y: 53 },
          to: { x: 82, y: 63 },
        },
        "metamorphic-melting-magma": {
          from: { x: 40, y: 91 },
          to: { x: 27, y: 78 },
        },
        "igneous-heat-pressure-metamorphic": {
          from: { x: 65, y: 54 },
          to: { x: 74, y: 68 },
        },
        "igneous-melting-magma": {
          from: { x: 28, y: 56 },
          to: { x: 23, y: 65 },
        },
        "sedimentary-weathering-sediment": {
          from: { x: 59, y: 39 },
          to: { x: 53, y: 25 },
        },
        "sedimentary-melting-magma": {
          from: { x: 44, y: 71 },
          to: { x: 28, y: 71 },
        },
        "metamorphic-weathering-sediment": {
          from: { x: 58, y: 45 },
          to: { x: 52, y: 25 },
        },
      }),
      (V = new Set([
        `magma-cooling-igneous`,
        `igneous-weathering-sediment`,
        `sediment-compaction-sedimentary`,
        `sedimentary-heat-pressure-metamorphic`,
        `metamorphic-melting-magma`,
      ])),
      (H = t({
        igneousCompact: {
          id: `learningBlock.rockCycle.material.igneous.compact`,
          defaultMessage: `Igneous`,
        },
        igneous: {
          id: `learningBlock.rockCycle.material.igneous`,
          defaultMessage: `Igneous rock`,
        },
        sedimentaryCompact: {
          id: `learningBlock.rockCycle.material.sedimentary.compact`,
          defaultMessage: `Sedimentary`,
        },
        sedimentary: {
          id: `learningBlock.rockCycle.material.sedimentary`,
          defaultMessage: `Sedimentary rock`,
        },
        metamorphicCompact: {
          id: `learningBlock.rockCycle.material.metamorphic.compact`,
          defaultMessage: `Metamorphic`,
        },
        metamorphic: {
          id: `learningBlock.rockCycle.material.metamorphic`,
          defaultMessage: `Metamorphic rock`,
        },
        coolingCompact: {
          id: `learningBlock.rockCycle.process.cooling.compact`,
          defaultMessage: `Cooling`,
        },
        cooling: {
          id: `learningBlock.rockCycle.process.cooling`,
          defaultMessage: `Cooling and crystallization`,
        },
        weatheringCompact: {
          id: `learningBlock.rockCycle.process.weathering.compact`,
          defaultMessage: `Weathering`,
        },
        weathering: {
          id: `learningBlock.rockCycle.process.weathering`,
          defaultMessage: `Weathering, erosion, transport, and deposition`,
        },
        compactionCompact: {
          id: `learningBlock.rockCycle.process.compaction.compact`,
          defaultMessage: `Compaction`,
        },
        compaction: {
          id: `learningBlock.rockCycle.process.compaction`,
          defaultMessage: `Compaction and cementation`,
        },
        heatPressureCompact: {
          id: `learningBlock.rockCycle.process.heatPressure.compact`,
          defaultMessage: `Heat and pressure`,
        },
        heatPressure: {
          id: `learningBlock.rockCycle.process.heatPressure`,
          defaultMessage: `Heat and pressure`,
        },
      })),
      (U = (e, t, n = !1) => {
        switch (t) {
          case `magma`:
            return e.formatMessage({
              id: `learningBlock.rockCycle.material.magma`,
              defaultMessage: `Magma`,
            });
          case `igneous`:
            return e.formatMessage(n ? H.igneousCompact : H.igneous);
          case `sediment`:
            return e.formatMessage({
              id: `learningBlock.rockCycle.material.sediment`,
              defaultMessage: `Sediment`,
            });
          case `sedimentary`:
            return e.formatMessage(n ? H.sedimentaryCompact : H.sedimentary);
          case `metamorphic`:
            return e.formatMessage(n ? H.metamorphicCompact : H.metamorphic);
        }
      }),
      (W = (e, t, n = !1) => {
        switch (t) {
          case `cooling`:
            return e.formatMessage(n ? H.coolingCompact : H.cooling);
          case `weathering`:
            return e.formatMessage(n ? H.weatheringCompact : H.weathering);
          case `compaction`:
            return e.formatMessage(n ? H.compactionCompact : H.compaction);
          case `heat-pressure`:
            return e.formatMessage(n ? H.heatPressureCompact : H.heatPressure);
          case `melting`:
            return e.formatMessage({
              id: `learningBlock.rockCycle.process.melting`,
              defaultMessage: `Melting`,
            });
        }
      }),
      (G = ({ material: e, active: t }) => {
        let n = t ? M : N;
        return e === `magma`
          ? (0, k.jsxs)(`g`, {
              fill: `none`,
              stroke: n,
              strokeLinecap: `round`,
              strokeWidth: `2.2`,
              children: [
                (0, k.jsx)(`path`, {
                  d: `M -12 7 C -8 1, -3 11, 1 5 S 9 10, 13 3`,
                }),
                (0, k.jsx)(`path`, {
                  d: `M -8 -1 C -5 -5, -2 -5, 0 -10 M 6 -1 C 8 -4, 8 -6, 7 -9`,
                }),
              ],
            })
          : e === `sediment`
            ? (0, k.jsxs)(`g`, {
                fill: n,
                children: [
                  (0, k.jsx)(`circle`, { cx: `-10`, cy: `5`, r: `3` }),
                  (0, k.jsx)(`circle`, { cx: `0`, cy: `7`, r: `2.4` }),
                  (0, k.jsx)(`circle`, { cx: `10`, cy: `4`, r: `3.3` }),
                  (0, k.jsx)(`circle`, { cx: `-5`, cy: `-4`, r: `2.5` }),
                  (0, k.jsx)(`circle`, { cx: `6`, cy: `-6`, r: `2` }),
                ],
              })
            : e === `sedimentary`
              ? (0, k.jsx)(`g`, {
                  fill: `none`,
                  stroke: n,
                  strokeLinecap: `round`,
                  strokeWidth: `2.4`,
                  children: (0, k.jsx)(`path`, {
                    d: `M -13 -7 H 11 M -10 0 H 14 M -13 7 H 10`,
                  }),
                })
              : e === `metamorphic`
                ? (0, k.jsxs)(`g`, {
                    fill: `none`,
                    stroke: n,
                    strokeLinecap: `round`,
                    strokeWidth: `2.2`,
                    children: [
                      (0, k.jsx)(`path`, {
                        d: `M -13 -7 C -7 -11, -2 -3, 4 -6 S 11 -9, 14 -6`,
                      }),
                      (0, k.jsx)(`path`, {
                        d: `M -14 1 C -8 -3, -2 5, 4 2 S 10 -1, 13 2`,
                      }),
                      (0, k.jsx)(`path`, {
                        d: `M -12 9 C -7 5, -1 12, 5 8 S 10 6, 12 8`,
                      }),
                    ],
                  })
                : (0, k.jsxs)(`g`, {
                    fill: `none`,
                    stroke: n,
                    strokeLinejoin: `round`,
                    strokeWidth: `2.2`,
                    children: [
                      (0, k.jsx)(`path`, {
                        d: `M -12 8 L -15 -2 L -7 -11 L 5 -12 L 15 -3 L 12 9 Z`,
                      }),
                      (0, k.jsx)(`path`, {
                        d: `M -7 -11 L -3 -2 L -12 8 M -3 -2 L 8 -5 L 12 9`,
                      }),
                    ],
                  });
      }),
      (K = ({ material: e, active: t }) => {
        let n = i(),
          r = I[e],
          a = e === `sediment`;
        return (0, k.jsx)(g, {
          "aria-hidden": !0,
          className: `pointer-events-none absolute`,
          pointerSide: a ? `bottom` : `top`,
          fill: F,
          stroke: t ? M : `var(--border-light)`,
          strokeWidth: t ? 1.4 : 1,
          contentClassName: t
            ? `text-xs font-semibold`
            : `text-token-text-secondary text-xs`,
          style: {
            color: t ? M : `var(--text-primary)`,
            left: `clamp(68px, ${(r.x / A) * 100}%, calc(100% - 84px))`,
            top: `${((r.y + (a ? -28 : 30)) / j) * 100}%`,
            transform: `translate(-50%, -50%)`,
          },
          children: U(n, e, !0),
        });
      }),
      (q = ({ transition: e }) => {
        let t = i();
        return (0, k.jsx)(g, {
          "aria-hidden": !0,
          className: `pointer-events-none absolute`,
          pointerSide: `bottom`,
          fill: F,
          stroke: M,
          strokeWidth: 1.4,
          contentClassName: `text-xs font-semibold`,
          style: {
            color: M,
            left: `50%`,
            top: `-11%`,
            transform: `translate(-50%, -50%)`,
          },
          children: W(t, e.process, !0),
        });
      }),
      (J = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = i(),
          r = w(e),
          a = t === `thumbnail`,
          o = n.formatMessage(
            {
              id: `learningBlock.rockCycle.visualizationAria`,
              defaultMessage: `Rock-cycle diagram. {from} changes by {process} into {to}. Other valid pathways remain visible.`,
            },
            { from: U(n, r.from), process: W(n, r.process), to: U(n, r.to) },
          );
        return a
          ? (0, k.jsx)(`div`, {
              role: `img`,
              "aria-label": o,
              className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
              children: (0, k.jsxs)(`svg`, {
                "aria-hidden": `true`,
                viewBox: `0 0 100 100`,
                className: `h-full w-full`,
                children: [
                  x
                    .filter((e) => V.has(e.key) || e.key === r.key)
                    .map((e) => {
                      let t = e.key === r.key;
                      return (0, k.jsx)(
                        y,
                        {
                          path: z[e.key],
                          endTangent: B[e.key],
                          variant: `roundedArrowAccent`,
                          color: t ? M : N,
                          strokeWidth: t ? 4.2 : 2.4,
                          opacity: t ? 1 : 0.78,
                        },
                        e.key,
                      );
                    }),
                  b.map((e) => {
                    let t = R[e],
                      n = e === r.from || e === r.to;
                    return (0, k.jsxs)(
                      `g`,
                      {
                        transform: `translate(${t.x} ${t.y})`,
                        children: [
                          (0, k.jsx)(`circle`, {
                            r: 10,
                            fill: n ? P : F,
                            stroke: n ? M : `var(--border-heavy)`,
                            strokeWidth: n ? 2.5 : 1.7,
                          }),
                          (0, k.jsx)(`g`, {
                            transform: `scale(0.58)`,
                            children: (0, k.jsx)(G, { material: e, active: n }),
                          }),
                        ],
                      },
                      e,
                    );
                  }),
                ],
              }),
            })
          : (0, k.jsx)(`div`, {
              role: `img`,
              "aria-label": o,
              className: `text-token-text-primary flex h-[232px] w-full items-end justify-center px-6 pb-6 sm:h-[256px]`,
              children: (0, k.jsxs)(`div`, {
                className: `relative aspect-[2/1] w-full max-w-[610px]`,
                children: [
                  (0, k.jsxs)(`svg`, {
                    "aria-hidden": `true`,
                    viewBox: `0 0 ${A} ${j}`,
                    className: `absolute inset-0 h-full w-full`,
                    children: [
                      x.map((e) => {
                        let t = L[e.key],
                          n = e.key === r.key;
                        return (0, k.jsx)(
                          y,
                          {
                            path: t.path,
                            endTangent: t.tangent,
                            variant: `roundedArrowAccent`,
                            color: n ? M : N,
                            strokeWidth: n ? 4.6 : 2.6,
                            opacity: n ? 1 : 0.76,
                          },
                          e.key,
                        );
                      }),
                      b.map((e) => {
                        let t = I[e],
                          n = e === r.from || e === r.to;
                        return (0, k.jsxs)(
                          `g`,
                          {
                            transform: `translate(${t.x} ${t.y})`,
                            children: [
                              (0, k.jsx)(`circle`, {
                                r: 27,
                                fill: n ? P : `var(--bg-primary)`,
                                stroke: n ? M : `var(--border-heavy)`,
                                strokeWidth: n ? 2.8 : 1.5,
                              }),
                              (0, k.jsx)(G, { material: e, active: n }),
                            ],
                          },
                          e,
                        );
                      }),
                    ],
                  }),
                  b.map((e) =>
                    (0, k.jsx)(
                      K,
                      { material: e, active: e === r.from || e === r.to },
                      e,
                    ),
                  ),
                  (0, k.jsx)(q, { transition: r }),
                ],
              }),
            });
      }),
      (Y = ({ values: e }) => {
        "use forget";
        let t = i(),
          n = w(e),
          r =
            n.process === `heat-pressure`
              ? t.formatMessage(
                  {
                    id: `learningBlock.rockCycle.caption.metamorphism`,
                    defaultMessage: `{from} → {to}: heat and pressure without melting`,
                  },
                  { from: U(t, n.from), to: U(t, n.to) },
                )
              : t.formatMessage(
                  {
                    id: `learningBlock.rockCycle.caption.transition`,
                    defaultMessage: `{from} → {to}: {process}`,
                  },
                  {
                    process: W(t, n.process),
                    from: U(t, n.from),
                    to: U(t, n.to),
                  },
                );
        return (0, k.jsx)(d, {
          reserveLines: 3,
          children: (0, k.jsx)(l, { children: r }),
        });
      }),
      (X = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = C(e),
          s = S(a.material),
          c = p(
            b.map((e, t) => ({
              value: t,
              label: U(r, e, !0),
              ariaLabel: U(r, e),
            })),
          ),
          l = p(
            s.map((e, t) => ({
              value: t,
              label: W(r, e.process, !0),
              ariaLabel: W(r, e.process),
            })),
          );
        return (0, k.jsx)(u, {
          screenReaderContent: (0, k.jsx)(n, {
            id: `learningBlock.rockCycle.controlsDescription`,
            defaultMessage: `Choose a starting material, then choose an available transformation to trace its result.`,
          }),
          children: (0, k.jsx)(h, {
            inputs: [
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.rockCycle.control.materialAria`,
                  defaultMessage: `Starting material`,
                }),
                min: 0,
                max: b.length - 1,
                step: 1,
                value: D(a.material),
                options: c,
                onChange: (e) => {
                  t(
                    C({ material: E(e), process: a.process }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              ...(s.length > 1
                ? [
                    {
                      ariaLabel: r.formatMessage({
                        id: `learningBlock.rockCycle.control.processAria`,
                        defaultMessage: `Next transformation`,
                      }),
                      min: 0,
                      max: s.length - 1,
                      step: 1,
                      value: s.findIndex((e) => e.process === a.process),
                      options: l,
                      onChange: (e) => {
                        let n = T(a.material, e);
                        t(
                          { material: a.material, process: n.process },
                          o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                        );
                      },
                    },
                  ]
                : []),
            ],
          }),
        });
      }));
  }))();
}
Z();
export {
  Y as RockCycleCaption,
  X as RockCycleControls,
  J as RockCycleVisualization,
};
//# sourceMappingURL=visualization-ed6d0c93d40a.js.map
