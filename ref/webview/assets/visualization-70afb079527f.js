import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { i as f, r as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as v,
  c as y,
  d as b,
  f as x,
  i as S,
  l as ee,
  n as C,
  o as w,
  r as T,
  s as E,
  u as D,
} from "./model-dc171645f526.js";
var O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q;
function J() {
  return (J = e(() => {
    (s(),
      (O = i()),
      n(),
      c(),
      m(),
      g(),
      y(),
      f(),
      (k = a()),
      (A = { width: 384, height: 272 }),
      (j = { left: 52, right: 360, top: 72, bottom: 216 }),
      (M = j.right - j.left),
      (N = j.bottom - j.top),
      (P = `var(--learning-block-color-primary)`),
      (F = `var(--learning-block-color-secondary)`),
      (I = P),
      (L = (e, t, n) => Math.min(Math.max(e, t), n)),
      (R = (e, t) =>
        e.formatNumber(Math.round(t), { maximumFractionDigits: 0 })),
      (z = (e, t) => {
        let n = t * 100;
        return e.formatNumber(n, { maximumFractionDigits: n < 1 ? 2 : 1 });
      }),
      (B = (e, t, n) =>
        Array.from(e).length * t * 0.56 > n
          ? { lengthAdjust: `spacingAndGlyphs`, textLength: n }
          : {}),
      (V = (e, t) => {
        switch (t) {
          case `elastic`:
            return e.formatMessage({
              id: `learningBlock.stressStrainMaterialLimits.elasticRegion`,
              defaultMessage: `Elastic`,
            });
          case `plastic`:
            return e.formatMessage({
              id: `learningBlock.stressStrainMaterialLimits.plasticDeformationRegion`,
              defaultMessage: `Strain hardening`,
            });
          case `necking`:
            return e.formatMessage({
              id: `learningBlock.stressStrainMaterialLimits.neckingRegion`,
              defaultMessage: `Necking`,
            });
          case `fracture`:
            return e.formatMessage({
              id: `learningBlock.stressStrainMaterialLimits.fractureRegion`,
              defaultMessage: `Fracture`,
            });
        }
      }),
      (H = (e, t) => {
        switch (t.id) {
          case `steel`:
            return e.formatMessage({
              id: `learningBlock.stressStrainMaterialLimits.structuralSteel`,
              defaultMessage: `Structural steel`,
            });
          case `aluminum`:
            return e.formatMessage({
              id: `learningBlock.stressStrainMaterialLimits.aluminumAlloy`,
              defaultMessage: `Aluminum alloy`,
            });
          case `copper`:
            return e.formatMessage({
              id: `learningBlock.stressStrainMaterialLimits.annealedCopper`,
              defaultMessage: `Annealed copper`,
            });
        }
      }),
      (U = (e, t, n = w(e, t)) => ({
        x: j.left + x(e, t) * M,
        y: j.bottom - (L(n, 0, e.stressAxisMaxMPa) / e.stressAxisMaxMPa) * N,
      })),
      (W = (e, t = 96) => {
        let n = Array.from({ length: t + 1 }, (e, n) => n / t);
        return n
          .slice(1)
          .map((t, r) => ({ from: U(e, D(e, n[r])), to: U(e, D(e, t)) }));
      }),
      (G = ({ values: e, setValues: t }) => {
        "use forget";
        let n = r(),
          i = p(n),
          a = b(e),
          s = v(a.material),
          c = H(n, s),
          l = D(s, a.loadProgress),
          d = w(s, l),
          f = E(s, l),
          m = V(n, f),
          g = a.loadProgress * 100,
          _ = n.formatMessage({
            id: `learningBlock.stressStrainMaterialLimits.materialControl`,
            defaultMessage: `Material`,
          }),
          y = n.formatMessage({
            id: `learningBlock.stressStrainMaterialLimits.testProgressControl`,
            defaultMessage: `Test progress`,
          });
        return (0, k.jsx)(u, {
          children: (0, k.jsxs)(`div`, {
            className: `grid gap-2`,
            children: [
              (0, k.jsx)(h, {
                inputs: [
                  {
                    variable: _,
                    min: 0,
                    max: S.allowedValues.length - 1,
                    step: 1,
                    value: T.findIndex((e) => e.id === a.material),
                    options: T.map((e, t) => ({
                      value: t,
                      label:
                        e.id === `aluminum`
                          ? n.formatMessage({
                              id: `learningBlock.stressStrainMaterialLimits.aluminumTab`,
                              defaultMessage: `Al`,
                            })
                          : e.id === `copper`
                            ? n.formatMessage({
                                id: `learningBlock.stressStrainMaterialLimits.copperTab`,
                                defaultMessage: `Cu`,
                              })
                            : n.formatMessage({
                                id: `learningBlock.stressStrainMaterialLimits.steelTab`,
                                defaultMessage: `Steel`,
                              }),
                      ariaLabel: H(n, e),
                    })),
                    onChange: (e) => {
                      t(
                        { ...a, material: T[Math.round(e)]?.id ?? T[0].id },
                        o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      );
                    },
                  },
                ],
              }),
              (0, k.jsx)(h, {
                inputs: [
                  {
                    variable: y,
                    unit: `%`,
                    min: C.min * 100,
                    max: C.max * 100,
                    step: 1,
                    value: g,
                    ariaLabel: y,
                    ariaValueText: n.formatMessage(
                      {
                        id: `learningBlock.stressStrainMaterialLimits.controlValue`,
                        defaultMessage: `{material}, {region}, {stress} MPa at {strain}% strain`,
                      },
                      {
                        material: c,
                        region: m,
                        stress: R(n, d),
                        strain: z(n, l),
                      },
                    ),
                    onChange: (e) => {
                      t(
                        { ...a, loadProgress: e / 100 },
                        o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      );
                    },
                    ...i,
                  },
                ],
              }),
            ],
          }),
        });
      }),
      (K = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = b(e),
          a = v(i.material),
          o = D(a, i.loadProgress),
          s = w(a, o),
          c = E(a, o);
        return (0, k.jsx)(d, {
          children: (0, k.jsx)(l, {
            children: (0, k.jsx)(t, {
              id: `learningBlock.stressStrainMaterialLimits.stateCaption`,
              defaultMessage: `{region}: {stress} MPa at {strain}% strain.`,
              values: { region: V(n, c), stress: R(n, s), strain: z(n, o) },
            }),
          }),
        });
      }),
      (q = ({ values: e, setValues: t, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = (0, O.useRef)(null),
          [s, c] = (0, O.useState)(!1),
          l = b(e),
          u = v(l.material),
          d = n === `thumbnail`,
          f = D(u, l.loadProgress),
          p = w(u, f),
          m = E(u, f),
          h = V(i, m),
          g = H(i, u),
          y = U(u, f, p),
          x = U(u, u.yieldStrain, u.yieldStressMPa),
          S = U(u, u.ultimateStrain, u.tensileStrengthMPa),
          C = U(u, u.fractureStrain, u.fractureStressMPa),
          T = Math.hypot(y.x - x.x, y.y - x.y) < 1,
          G = (0, O.useMemo)(() => W(u), [u]),
          K = [0, 0.25, 0.5, 0.75, 1],
          q = i.formatMessage({
            id: `learningBlock.stressStrainMaterialLimits.yieldLabel`,
            defaultMessage: `Yield`,
          }),
          J = i.formatMessage({
            id: `learningBlock.stressStrainMaterialLimits.fractureLabel`,
            defaultMessage: `Fracture`,
          }),
          Y = i.formatMessage({
            id: `learningBlock.stressStrainMaterialLimits.youngsModulusLabel`,
            defaultMessage: `Young's modulus`,
          }),
          X = i.formatMessage({
            id: `learningBlock.stressStrainMaterialLimits.tensileStrengthLabel`,
            defaultMessage: `Tensile strength`,
          }),
          Z = i.formatMessage({
            id: `learningBlock.stressStrainMaterialLimits.ultimateTensileStrengthAbbreviation`,
            defaultMessage: `Peak`,
          }),
          Q = i.formatMessage({
            id: `learningBlock.stressStrainMaterialLimits.currentPointLabel`,
            defaultMessage: `Drag loading point`,
          }),
          $ = i.formatMessage(
            {
              id: `learningBlock.stressStrainMaterialLimits.modulusValue`,
              defaultMessage: `E = {modulus} GPa`,
            },
            { modulus: i.formatNumber(u.youngsModulusGPa) },
          ),
          te = i.formatMessage(
            {
              id: `learningBlock.stressStrainMaterialLimits.tensileStrengthValue`,
              defaultMessage: `{strength} MPa`,
            },
            { strength: i.formatNumber(u.tensileStrengthMPa) },
          ),
          ne = i.formatMessage({
            id: `learningBlock.stressStrainMaterialLimits.stressAxisLabel`,
            defaultMessage: `Stress (MPa)`,
          }),
          re = i.formatMessage({
            id: `learningBlock.stressStrainMaterialLimits.strainAxisLabel`,
            defaultMessage: `Engineering strain (%)`,
          }),
          ie = (e, n) => {
            t({ ...l, loadProgress: L(e, 0, 1) }, n);
          },
          ae = (e) => {
            if (!s || !a.current) return;
            let t = a.current.getBoundingClientRect();
            if (t.width <= 0) return;
            let n = (((e.clientX - t.left) / t.width) * A.width - j.left) / M;
            ie(ee(u, n), o.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT);
          },
          oe = (e) => {
            let t = e.shiftKey ? 0.05 : 0.01,
              n = null;
            (e.key === `ArrowRight` || e.key === `ArrowUp`
              ? (n = l.loadProgress + t)
              : e.key === `ArrowLeft` || e.key === `ArrowDown`
                ? (n = l.loadProgress - t)
                : e.key === `Home`
                  ? (n = 0)
                  : e.key === `End` && (n = 1),
              n !== null &&
                (e.preventDefault(),
                ie(n, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT)));
          },
          se = i.formatMessage(
            {
              id: `learningBlock.stressStrainMaterialLimits.visualizationDescription`,
              defaultMessage: `{material} engineering stress-strain curve. Young's modulus is {modulus} gigapascals. Ultimate tensile strength is {tensileStrength} megapascals. The loading point is in the {region} stage at {stress} megapascals and {strain} percent strain.`,
            },
            {
              material: g,
              modulus: u.youngsModulusGPa,
              tensileStrength: u.tensileStrengthMPa,
              region: h,
              stress: R(i, p),
              strain: z(i, f),
            },
          );
        return (0, k.jsx)(`div`, {
          className: d
            ? `flex h-full w-full items-center justify-center`
            : `flex h-full w-full items-center justify-center p-6`,
          children: (0, k.jsxs)(`svg`, {
            ref: a,
            "aria-label": se,
            className: d
              ? `h-full w-full overflow-visible`
              : `h-auto max-h-[272px] w-full overflow-visible`,
            preserveAspectRatio: `xMidYMid meet`,
            role: `group`,
            viewBox: d ? `32 64 336 160` : `0 0 ${A.width} ${A.height}`,
            onPointerMove: ae,
            onPointerUp: () => c(!1),
            onPointerCancel: () => c(!1),
            children: [
              d
                ? null
                : (0, k.jsx)(k.Fragment, {
                    children: (0, k.jsxs)(`g`, {
                      textAnchor: `middle`,
                      children: [
                        (0, k.jsx)(`text`, {
                          className: `text-xs`,
                          x: `56`,
                          y: `16`,
                          fill: `var(--text-secondary)`,
                          textAnchor: `start`,
                          ...B(Y, 12, 78),
                          children: Y,
                        }),
                        (0, k.jsx)(`text`, {
                          className: `text-xs font-semibold`,
                          x: `56`,
                          y: `32`,
                          fill: `var(--text-primary)`,
                          textAnchor: `start`,
                          ...B($, 12, 78),
                          children: $,
                        }),
                        (0, k.jsx)(`text`, {
                          className: `text-xs font-semibold`,
                          x: `200`,
                          y: `16`,
                          fill: `var(--text-secondary)`,
                          ...B(Q, 12, 86),
                          children: Q,
                        }),
                        (0, k.jsx)(`text`, {
                          className: `text-xs`,
                          x: `324`,
                          y: `16`,
                          fill: `var(--text-secondary)`,
                          textAnchor: `end`,
                          ...B(X, 12, 68),
                          children: X,
                        }),
                        (0, k.jsx)(`text`, {
                          className: `text-xs font-semibold`,
                          x: `324`,
                          y: `32`,
                          fill: `var(--text-primary)`,
                          textAnchor: `end`,
                          ...B(te, 12, 68),
                          children: te,
                        }),
                      ],
                    }),
                  }),
              K.map((e) => {
                let t = j.bottom - e * N;
                return d
                  ? null
                  : (0, k.jsx)(
                      `text`,
                      {
                        "aria-hidden": !0,
                        className: `text-xs`,
                        x: j.left - 8,
                        y: t + 3,
                        fill: `var(--text-secondary)`,
                        textAnchor: `end`,
                        children: i.formatNumber(
                          Math.round(u.stressAxisMaxMPa * e),
                        ),
                      },
                      e,
                    );
              }),
              (0, k.jsx)(_, {
                from: { x: j.left, y: j.top },
                to: { x: j.left, y: j.bottom },
                variant: `solidNeutral`,
                color: `var(--text-secondary)`,
                strokeWidth: 1.2,
              }),
              (0, k.jsx)(_, {
                from: { x: j.left, y: j.bottom },
                to: { x: j.right, y: j.bottom },
                variant: `solidNeutral`,
                color: `var(--text-secondary)`,
                strokeWidth: 1.2,
              }),
              d
                ? null
                : (0, k.jsxs)(k.Fragment, {
                    children: [
                      (0, k.jsx)(`text`, {
                        className: `text-xs`,
                        x: `12`,
                        y: (j.top + j.bottom) / 2,
                        fill: `var(--text-secondary)`,
                        textAnchor: `middle`,
                        transform: `rotate(-90 12 ${(j.top + j.bottom) / 2})`,
                        ...B(ne, 12, 128),
                        children: ne,
                      }),
                      (0, k.jsx)(`text`, {
                        className: `text-xs`,
                        x: (j.left + j.right) / 2,
                        y: `264`,
                        fill: `var(--text-secondary)`,
                        textAnchor: `middle`,
                        ...B(re, 12, 272),
                        children: re,
                      }),
                    ],
                  }),
              (0, k.jsx)(`g`, {
                "aria-hidden": !0,
                "data-stress-strain-element": `curve`,
                children: G.map((e, t) =>
                  (0, k.jsx)(
                    _,
                    {
                      from: e.from,
                      to: e.to,
                      variant: `solidAccent`,
                      color: P,
                      strokeWidth: d ? 3 : 2.4,
                    },
                    t,
                  ),
                ),
              }),
              !d && !T && y.y + 8 < j.bottom
                ? (0, k.jsx)(_, {
                    "aria-hidden": !0,
                    "data-stress-strain-element": `loading-point-guide`,
                    from: { x: y.x, y: y.y + 8 },
                    to: { x: y.x, y: j.bottom },
                    variant: `guideDashed`,
                    color: I,
                    dashArray: `2 4`,
                    opacity: 0.55,
                    strokeWidth: 0.8,
                  })
                : null,
              (0, k.jsx)(`circle`, {
                "aria-hidden": !0,
                "data-stress-strain-element": `loading-point-marker`,
                cx: y.x,
                cy: y.y,
                r: d ? 5 : 5.5,
                fill: I,
                pointerEvents: `none`,
              }),
              (0, k.jsx)(`circle`, {
                "data-stress-strain-element": `yield-marker`,
                cx: x.x,
                cy: x.y,
                r: `3.2`,
                fill: F,
              }),
              (0, k.jsx)(`circle`, {
                "data-stress-strain-element": `uts-marker`,
                cx: S.x,
                cy: S.y,
                r: d ? 4 : 4.6,
                fill: F,
              }),
              (0, k.jsxs)(`g`, {
                "aria-hidden": !0,
                "data-stress-strain-element": `fracture-marker`,
                children: [
                  (0, k.jsx)(_, {
                    from: { x: C.x - 4, y: C.y - 4 },
                    to: { x: C.x + 4, y: C.y + 4 },
                    variant: `solidAccent`,
                    color: F,
                  }),
                  (0, k.jsx)(_, {
                    from: { x: C.x + 4, y: C.y - 4 },
                    to: { x: C.x - 4, y: C.y + 4 },
                    variant: `solidAccent`,
                    color: F,
                  }),
                ],
              }),
              d
                ? null
                : (0, k.jsxs)(k.Fragment, {
                    children: [
                      (0, k.jsx)(_, {
                        "data-stress-strain-element": `yield-guide`,
                        from: { x: x.x, y: x.y + 10 },
                        to: { x: x.x, y: j.bottom },
                        variant: `guideDashed`,
                        color: `var(--text-primary)`,
                        dashArray: `2 3`,
                        opacity: 0.15,
                        strokeWidth: 0.8,
                      }),
                      (0, k.jsx)(`text`, {
                        className: `text-xs`,
                        "data-stress-strain-element": `yield-label`,
                        x: j.left + 12,
                        y: x.y - 12,
                        fill: `var(--text-secondary)`,
                        ...B(q, 12, 48),
                        children: q,
                      }),
                      (0, k.jsx)(`text`, {
                        className: `text-xs font-semibold`,
                        "data-stress-strain-element": `uts-label`,
                        x: S.x - 10,
                        y: S.y - 12,
                        fill: F,
                        textAnchor: `end`,
                        ...B(Z, 12, 48),
                        children: Z,
                      }),
                      m === `fracture`
                        ? null
                        : (0, k.jsx)(`text`, {
                            className: `text-xs`,
                            "data-stress-strain-element": `fracture-label`,
                            x: C.x - 8,
                            y: C.y + 16,
                            fill: `var(--text-secondary)`,
                            textAnchor: `end`,
                            ...B(J, 12, 56),
                            children: J,
                          }),
                      (0, k.jsx)(`text`, {
                        className: `text-xs`,
                        x: j.left,
                        y: `232`,
                        fill: `var(--text-secondary)`,
                        textAnchor: `middle`,
                        children: `0`,
                      }),
                      (0, k.jsx)(`text`, {
                        className: `text-xs`,
                        x: S.x,
                        y: `232`,
                        fill: `var(--text-secondary)`,
                        textAnchor: `middle`,
                        children: z(i, u.ultimateStrain),
                      }),
                      (0, k.jsx)(`text`, {
                        className: `text-xs`,
                        x: j.right,
                        y: `232`,
                        fill: `var(--text-secondary)`,
                        textAnchor: `middle`,
                        children: z(i, u.fractureStrain),
                      }),
                    ],
                  }),
              (0, k.jsx)(`circle`, {
                "aria-label": i.formatMessage(
                  {
                    id: `learningBlock.stressStrainMaterialLimits.loadingPointLabel`,
                    defaultMessage: `Loading point: {region}, {stress} megapascals at {strain} percent strain`,
                  },
                  { region: h, stress: R(i, p), strain: z(i, f) },
                ),
                "aria-valuemax": 100,
                "aria-valuemin": 0,
                "aria-valuenow": Math.round(l.loadProgress * 100),
                "aria-valuetext": i.formatMessage(
                  {
                    id: `learningBlock.stressStrainMaterialLimits.loadingPointValue`,
                    defaultMessage: `{region}, {stress} MPa at {strain}% engineering strain`,
                  },
                  { region: h, stress: R(i, p), strain: z(i, f) },
                ),
                cx: y.x,
                cy: y.y,
                r: `13`,
                fill: `transparent`,
                role: `slider`,
                style: { cursor: s ? `grabbing` : `grab`, touchAction: `none` },
                tabIndex: d ? -1 : 0,
                onKeyDown: d ? void 0 : oe,
                onPointerDown: d
                  ? void 0
                  : (e) => {
                      (e.currentTarget.setPointerCapture(e.pointerId), c(!0));
                    },
              }),
            ],
          }),
        });
      }));
  }))();
}
J();
export {
  K as StressStrainCaption,
  G as StressStrainControls,
  q as StressStrainVisualization,
};
//# sourceMappingURL=visualization-70afb079527f.js.map
