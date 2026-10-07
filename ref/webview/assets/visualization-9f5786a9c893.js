import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { i as ee, r as p } from "./learning-block-stroke-9948196f3e51.js";
import { n as m, t as te } from "./type-6ec40c0e5685.js";
var h, g, _, v, y, b, ne, re, x, S, C;
function w() {
  return (w = e(() => {
    (te(),
      (h = [
        { key: `prepare` },
        { key: `crystal-violet` },
        { key: `iodine` },
        { key: `decolorize` },
        { key: `safranin` },
        { key: `observe` },
      ]),
      (g = m.parameters.bacteriaType),
      (_ = { min: 0, max: 5, defaultValue: 0 }),
      (v = g.allowedValues),
      (y = g.defaultValue),
      (b = new Set(v)),
      (ne = (e, t, n) => Math.min(Math.max(e, t), n)),
      (re = (e) => {
        let t =
          typeof e == `number` && Number.isFinite(e)
            ? Math.round(e)
            : _.defaultValue;
        return ne(t, _.min, _.max);
      }),
      (x = (e) => ({
        bacteriaType:
          e.bacteriaType && b.has(e.bacteriaType) ? e.bacteriaType : y,
        stepIndex: re(e.stepIndex),
      })),
      (S = (e) => {
        let t = x(e);
        return h[t.stepIndex];
      }),
      (C = (e) => {
        let t = x(e);
        return t.stepIndex === 0
          ? `unstained`
          : t.stepIndex <= 2 || t.bacteriaType === `positive`
            ? `purple`
            : t.stepIndex === 3
              ? `colorless`
              : `pink`;
      }));
  }))();
}
var T,
  E,
  D,
  O,
  k,
  ie,
  ae,
  oe,
  A,
  se,
  ce,
  le,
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
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  ue,
  de,
  Y,
  X,
  Z,
  fe,
  pe,
  me,
  he,
  ge,
  _e,
  Q,
  $,
  ve,
  ye,
  be,
  xe;
function Se() {
  return (Se = e(() => {
    (o(),
      (T = r()),
      t(),
      s(),
      d(),
      ee(),
      w(),
      (E = i()),
      (D = `var(--text-primary, #171717)`),
      (O = `var(--text-secondary, #666666)`),
      (k = `var(--border-heavy, #c7c7c7)`),
      (ie = `var(--learning-block-visualization-surface, var(--bg-primary, #ffffff))`),
      (ae = `var(--bg-secondary, #f5f5f5)`),
      (oe = `var(--blue-75, #d9efff)`),
      (A = `var(--purple-400, #924ff7)`),
      (se = `var(--pink-500, #e04c91)`),
      (ce = `var(--gray-400, #94a3b8)`),
      (le = `var(--orange-500, #e25507)`),
      (j = `var(--blue-300, #339cff)`),
      (M = `var(--pink-500, #e04c91)`),
      (N = `var(--orange-400, #fb6a22)`),
      (P = `var(--yellow-300, #ffd240)`),
      (F = 360),
      (I = 320),
      (L = { x: 48, y: 80, width: 264, height: 224, padding: 52 }),
      (R = F / 2),
      (z = 24),
      (B = 64),
      (V = 296),
      (H = 88),
      (U = 112),
      (W = 216),
      (G = 76),
      (K = 72),
      (q = 160),
      (J = 208),
      (ue = () => {
        let e = Math.sqrt(G ** 2 - 3136);
        return {
          left: { start: { x: 156, y: U }, end: { x: R - e, y: q } },
          right: { start: { x: 204, y: U }, end: { x: R + e, y: q } },
        };
      }),
      (de = (e) =>
        Array.from(e).reduce(
          (e, t) =>
            /\s/u.test(t)
              ? e + 3.6
              : /[\u2E80-\u9FFF\uAC00-\uD7AF]/u.test(t)
                ? e + 12
                : /[A-Z0-9]/u.test(t)
                  ? e + 7.8
                  : /[.,:;'"!?()[\]-]/u.test(t)
                    ? e + 4.8
                    : e + 6.6,
          0,
        )),
      (Y = (e) => (!Number.isFinite(e) || e <= J ? {} : { textLength: J })),
      (X = (e, t) =>
        t === `positive`
          ? e.formatMessage({
              id: `learningBlock.gramStain.bacteriaType.positive`,
              defaultMessage: `Gram-positive`,
            })
          : e.formatMessage({
              id: `learningBlock.gramStain.bacteriaType.negative`,
              defaultMessage: `Gram-negative`,
            })),
      (Z = (e, t, n) => {
        switch (t) {
          case `prepare`:
            return {
              title: e.formatMessage({
                id: `learningBlock.gramStain.step.prepare.title`,
                defaultMessage: `Prepare and heat-fix the smear`,
              }),
              reagentLabel: e.formatMessage({
                id: `learningBlock.gramStain.step.prepare.reagent`,
                defaultMessage: `Heat-fix`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.gramStain.step.prepare.subtitle`,
                defaultMessage: `Heat-fixing keeps cells on the slide.`,
              }),
            };
          case `crystal-violet`:
            return {
              title: e.formatMessage({
                id: `learningBlock.gramStain.step.crystalViolet.title`,
                defaultMessage: `Add crystal violet`,
              }),
              reagentLabel: e.formatMessage({
                id: `learningBlock.gramStain.step.crystalViolet.reagent`,
                defaultMessage: `Crystal violet`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.gramStain.step.crystalViolet.subtitle`,
                defaultMessage: `Crystal violet stains both types purple.`,
              }),
            };
          case `iodine`:
            return {
              title: e.formatMessage({
                id: `learningBlock.gramStain.step.iodine.title`,
                defaultMessage: `Add Gram's iodine`,
              }),
              reagentLabel: e.formatMessage({
                id: `learningBlock.gramStain.step.iodine.reagent`,
                defaultMessage: `Gram's iodine`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.gramStain.step.iodine.subtitle`,
                defaultMessage: `Iodine helps both types retain purple stain.`,
              }),
            };
          case `decolorize`:
            return n === `positive`
              ? {
                  title: e.formatMessage({
                    id: `learningBlock.gramStain.step.decolorize.title`,
                    defaultMessage: `Decolorize briefly`,
                  }),
                  reagentLabel: e.formatMessage({
                    id: `learningBlock.gramStain.step.decolorize.reagent`,
                    defaultMessage: `Decolorizer`,
                  }),
                  subtitle: e.formatMessage({
                    id: `learningBlock.gramStain.step.decolorize.positiveSubtitle`,
                    defaultMessage: `Thick walls keep Gram-positive cells purple.`,
                  }),
                }
              : {
                  title: e.formatMessage({
                    id: `learningBlock.gramStain.step.decolorize.title`,
                    defaultMessage: `Decolorize briefly`,
                  }),
                  reagentLabel: e.formatMessage({
                    id: `learningBlock.gramStain.step.decolorize.reagent`,
                    defaultMessage: `Decolorizer`,
                  }),
                  subtitle: e.formatMessage({
                    id: `learningBlock.gramStain.step.decolorize.negativeSubtitle`,
                    defaultMessage: `Gram-negative cells turn colorless.`,
                  }),
                };
          case `safranin`:
            return n === `positive`
              ? {
                  title: e.formatMessage({
                    id: `learningBlock.gramStain.step.safranin.title`,
                    defaultMessage: `Counterstain with safranin`,
                  }),
                  reagentLabel: e.formatMessage({
                    id: `learningBlock.gramStain.step.safranin.reagent`,
                    defaultMessage: `Safranin`,
                  }),
                  subtitle: e.formatMessage({
                    id: `learningBlock.gramStain.step.safranin.positiveSubtitle`,
                    defaultMessage: `Gram-positive cells remain purple.`,
                  }),
                }
              : {
                  title: e.formatMessage({
                    id: `learningBlock.gramStain.step.safranin.title`,
                    defaultMessage: `Counterstain with safranin`,
                  }),
                  reagentLabel: e.formatMessage({
                    id: `learningBlock.gramStain.step.safranin.reagent`,
                    defaultMessage: `Safranin`,
                  }),
                  subtitle: e.formatMessage({
                    id: `learningBlock.gramStain.step.safranin.negativeSubtitle`,
                    defaultMessage: `Gram-negative cells turn pink.`,
                  }),
                };
          case `observe`:
            return n === `positive`
              ? {
                  title: e.formatMessage({
                    id: `learningBlock.gramStain.step.observe.positiveTitle`,
                    defaultMessage: `Observe under a microscope`,
                  }),
                  reagentLabel: e.formatMessage({
                    id: `learningBlock.gramStain.step.observe.reagent`,
                    defaultMessage: `Microscope`,
                  }),
                  subtitle: e.formatMessage({
                    id: `learningBlock.gramStain.step.observe.positiveSubtitle`,
                    defaultMessage: `Purple cells indicate Gram-positive bacteria.`,
                  }),
                }
              : {
                  title: e.formatMessage({
                    id: `learningBlock.gramStain.step.observe.negativeTitle`,
                    defaultMessage: `Observe under a microscope`,
                  }),
                  reagentLabel: e.formatMessage({
                    id: `learningBlock.gramStain.step.observe.reagent`,
                    defaultMessage: `Microscope`,
                  }),
                  subtitle: e.formatMessage({
                    id: `learningBlock.gramStain.step.observe.negativeSubtitle`,
                    defaultMessage: `Pink cells indicate Gram-negative bacteria.`,
                  }),
                };
        }
      }),
      (fe = (e, t) => {
        switch (t) {
          case `unstained`:
            return e.formatMessage({
              id: `learningBlock.gramStain.color.unstained`,
              defaultMessage: `mostly colorless`,
            });
          case `purple`:
            return e.formatMessage({
              id: `learningBlock.gramStain.color.purple`,
              defaultMessage: `purple`,
            });
          case `colorless`:
            return e.formatMessage({
              id: `learningBlock.gramStain.color.colorless`,
              defaultMessage: `nearly colorless`,
            });
          case `pink`:
            return e.formatMessage({
              id: `learningBlock.gramStain.color.pink`,
              defaultMessage: `pink`,
            });
        }
      }),
      (pe = (e, t) => {
        let n = x(t),
          r = S(n),
          i = Z(e, r.key, n.bacteriaType);
        return { descriptor: i.title, sentence: i.subtitle };
      }),
      (me = (e, t) => {
        let n = S(t),
          r = Z(e, n.key, t.bacteriaType),
          i = fe(e, C(t));
        return e.formatMessage(
          {
            id: `learningBlock.gramStain.visualizationAlt`,
            defaultMessage: `{bacteriaType}, step {stepNumber} of {stepCount}: {stepTitle}. The cells appear {cellColor}. {explanation}`,
          },
          {
            bacteriaType: X(e, t.bacteriaType),
            stepNumber: t.stepIndex + 1,
            stepCount: h.length,
            stepTitle: r.title,
            cellColor: i,
            explanation: r.subtitle,
          },
        );
      }),
      (he = [
        { x: 136, y: 176, rotation: -16 },
        { x: 184, y: 168, rotation: 20 },
        { x: 224, y: 192, rotation: -32 },
        { x: 144, y: 216, rotation: 32 },
        { x: 192, y: 224, rotation: -8 },
        { x: 232, y: 240, rotation: 24 },
        { x: 168, y: 264, rotation: -28 },
      ]),
      (ge = (e) => {
        switch (e) {
          case `unstained`:
            return { fill: `var(--gray-200, #d4d4d4)` };
          case `purple`:
            return { fill: A };
          case `colorless`:
            return { fill: `var(--gray-100, #e5e7eb)` };
          case `pink`:
            return { fill: se };
        }
      }),
      (_e = (e) => {
        switch (e) {
          case `crystal-violet`:
            return A;
          case `iodine`:
            return le;
          case `decolorize`:
            return j;
          case `safranin`:
            return M;
          default:
            return O;
        }
      }),
      (Q = ({ x: e, y: t, rotation: n, palette: r, opacity: i = 1 }) =>
        (0, E.jsx)(`g`, {
          transform: `translate(${e} ${t}) rotate(${n})`,
          opacity: i,
          children: (0, E.jsx)(`rect`, {
            x: -15,
            y: -6,
            width: 30,
            height: 12,
            rx: 6,
            fill: r.fill,
          }),
        })),
      ($ = ({ label: e }) => {
        let t = (0, T.useRef)(null),
          [n, r] = (0, T.useState)(() => Y(de(e)));
        return (
          (0, T.useLayoutEffect)(() => {
            let e = t.current;
            if (!e) return;
            let n = () => {
              let t = e.getAttribute(`textLength`),
                n = e.getAttribute(`lengthAdjust`);
              (e.removeAttribute(`textLength`),
                e.removeAttribute(`lengthAdjust`));
              let i = e.getComputedTextLength();
              (t && e.setAttribute(`textLength`, t),
                n && e.setAttribute(`lengthAdjust`, n));
              let a = Y(i);
              r((e) => (e.textLength === a.textLength ? e : a));
            };
            (n(), document.fonts?.ready.then(n));
          }, [e]),
          (0, E.jsx)(`text`, {
            ref: t,
            "data-gram-stain-tool-label": !0,
            x: 0,
            y: z,
            textAnchor: `middle`,
            fill: O,
            className: `text-xs font-semibold`,
            lengthAdjust: n.textLength ? `spacingAndGlyphs` : void 0,
            textLength: n.textLength,
            children: e,
          })
        );
      }),
      (ve = ({ stepKey: e, color: t, label: n }) =>
        e === `prepare`
          ? (0, E.jsxs)(`g`, {
              "data-gram-stain-tool": e,
              transform: `translate(${R} 0)`,
              children: [
                (0, E.jsx)($, { label: n }),
                (0, E.jsx)(`path`, {
                  d: `M -4 68 C -16 56, -8 44, 0 32 C 4 44, 16 48, 8 64 C 6 68, 0 72, -4 68 Z`,
                  fill: N,
                }),
                (0, E.jsx)(`path`, {
                  d: `M -1 64 C -6 58, -2 52, 1 47 C 5 54, 7 60, 3 65 Z`,
                  fill: P,
                }),
                (0, E.jsx)(`rect`, {
                  x: -16,
                  y: 72,
                  width: 32,
                  height: 4,
                  rx: 2,
                  fill: D,
                }),
              ],
            })
          : e === `observe`
            ? (0, E.jsxs)(`g`, {
                "data-gram-stain-tool": e,
                transform: `translate(${R} 0)`,
                children: [
                  (0, E.jsx)($, { label: n }),
                  (0, E.jsxs)(`g`, {
                    transform: `translate(-16 40)`,
                    children: [
                      (0, E.jsx)(p, {
                        from: { x: 5, y: 5 },
                        to: { x: 20, y: 20 },
                        variant: `solidNeutral`,
                        color: D,
                        strokeWidth: 5,
                      }),
                      (0, E.jsx)(p, {
                        from: { x: 20, y: 20 },
                        to: { x: 26, y: 34 },
                        variant: `solidNeutral`,
                        color: D,
                        strokeWidth: 5,
                      }),
                      (0, E.jsx)(p, {
                        from: { x: 26, y: 34 },
                        to: { x: 11, y: 39 },
                        variant: `solidNeutral`,
                        color: D,
                        strokeWidth: 5,
                      }),
                      (0, E.jsx)(`rect`, {
                        x: 0,
                        y: 0,
                        width: 13,
                        height: 8,
                        rx: 3,
                        transform: `rotate(45 0 0)`,
                        fill: O,
                      }),
                      (0, E.jsx)(`rect`, {
                        x: 2,
                        y: 40,
                        width: 30,
                        height: 5,
                        rx: 2.5,
                        fill: D,
                      }),
                    ],
                  }),
                ],
              })
            : (0, E.jsxs)(`g`, {
                "data-gram-stain-tool": e,
                transform: `translate(${R} 0)`,
                children: [
                  (0, E.jsx)($, { label: n }),
                  (0, E.jsxs)(`g`, {
                    transform: `translate(-28 40) rotate(24)`,
                    children: [
                      (0, E.jsx)(`rect`, {
                        x: 0,
                        y: 0,
                        width: 48,
                        height: 16,
                        rx: 8,
                        fill: t,
                        opacity: 0.28,
                      }),
                      (0, E.jsx)(`rect`, {
                        x: 8,
                        y: 4,
                        width: 32,
                        height: 8,
                        rx: 4,
                        fill: t,
                      }),
                      (0, E.jsx)(`path`, {
                        d: `M 48 5 L 64 8 L 48 11 Z`,
                        fill: O,
                      }),
                      (0, E.jsx)(`path`, {
                        d: `M 65 8 C 73 12, 73 20, 67 24 C 61 20, 61 13, 65 8 Z`,
                        fill: t,
                      }),
                    ],
                  }),
                ],
              })),
      (ye = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          i = x(e),
          o = S(i),
          s = Z(r, o.key, i.bacteriaType),
          c = r.formatMessage({
            id: `learningBlock.gramStain.control.positive`,
            defaultMessage: `Positive`,
          }),
          u = r.formatMessage({
            id: `learningBlock.gramStain.control.negative`,
            defaultMessage: `Negative`,
          }),
          d = r.formatMessage({
            id: `learningBlock.gramStain.control.bacteriaType`,
            defaultMessage: `Gram reaction`,
          }),
          ee = r.formatMessage({
            id: `learningBlock.gramStain.control.procedureStep`,
            defaultMessage: `Procedure step`,
          }),
          p = r.formatMessage(
            {
              id: `learningBlock.gramStain.control.stepValueText`,
              defaultMessage: `Step {stepNumber} of {stepCount}: {stepLabel}`,
            },
            {
              stepNumber: i.stepIndex + 1,
              stepCount: h.length,
              stepLabel: s.title,
            },
          ),
          m = r.formatMessage({
            id: `learningBlock.gramStain.controlsDescription`,
            defaultMessage: `Choose a Gram reaction, then move the procedure slider to inspect each stage of the staining process.`,
          });
        return (0, E.jsx)(l, {
          screenReaderContent: m,
          children: (0, E.jsx)(`div`, {
            className: `overflow-visible pb-1`,
            children: (0, E.jsx)(f, {
              inputs: [
                {
                  variable: r.formatMessage({
                    id: `learningBlock.gramStain.control.bacteriaVariable`,
                    defaultMessage: `Gram`,
                  }),
                  variableFormat: `text`,
                  min: 0,
                  max: v.length - 1,
                  step: 1,
                  value: i.bacteriaType === `positive` ? 0 : 1,
                  options: [
                    { value: 0, label: c, ariaLabel: X(r, `positive`) },
                    { value: 1, label: u, ariaLabel: X(r, `negative`) },
                  ],
                  ariaLabel: d,
                  onChange: (e) =>
                    t(
                      x({
                        ...i,
                        bacteriaType: e === 1 ? `negative` : `positive`,
                      }),
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
                {
                  min: _.min + 1,
                  max: _.max + 1,
                  step: 1,
                  sliderStyle: `stepped`,
                  value: i.stepIndex + 1,
                  ariaLabel: ee,
                  ariaValueText: p,
                  onChange: (e) =>
                    t(
                      x({ ...i, stepIndex: Math.round(e) - 1 }),
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
          }),
        });
      }),
      (be = ({ values: e }) => {
        "use forget";
        let t = n(),
          { descriptor: r, sentence: i } = pe(t, e);
        return (0, E.jsxs)(u, {
          children: [
            (0, E.jsx)(c, { content: r, variant: `title` }),
            (0, E.jsx)(c, { content: i }),
          ],
        });
      }),
      (xe = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let r = n(),
          i = x(e),
          a = S(i),
          o = Z(r, a.key, i.bacteriaType),
          s = C(i),
          c = ge(s),
          l = _e(a.key),
          u = `gram-field-${(0, T.useId)().replace(/:/g, ``)}`,
          d = t === `thumbnail`,
          f = ue();
        return (0, E.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${d ? `` : `learning-block-wide-safe-bottom`}`,
          children: (0, E.jsxs)(`svg`, {
            "data-gram-stain-visualization": !0,
            width: d ? void 0 : I,
            height: d ? void 0 : I,
            viewBox: d
              ? `${L.x - L.padding} ${L.y - L.padding} ${L.width + L.padding * 2} ${L.height + L.padding * 2}`
              : `-32 -32 424 384`,
            className: d
              ? `block h-full w-full`
              : `block max-h-full max-w-full`,
            style: d
              ? void 0
              : { width: I, height: I, maxWidth: `100%`, maxHeight: `100%` },
            role: `img`,
            "aria-label": me(r, i),
            preserveAspectRatio: `xMidYMid meet`,
            children: [
              (0, E.jsx)(`defs`, {
                children: (0, E.jsx)(`clipPath`, {
                  id: u,
                  children: (0, E.jsx)(`circle`, { cx: R, cy: W, r: K }),
                }),
              }),
              (0, E.jsxs)(`g`, {
                children: [
                  d
                    ? null
                    : (0, E.jsx)(ve, {
                        stepKey: a.key,
                        color: l,
                        label: o.reagentLabel,
                      }),
                  (0, E.jsxs)(`g`, {
                    children: [
                      (0, E.jsx)(`path`, {
                        "data-gram-stain-slide": !0,
                        d: `M 80 ${H} H ${V} L 280 ${U} H ${B} Z`,
                        fill: oe,
                        fillOpacity: 0.78,
                      }),
                      (0, E.jsx)(`ellipse`, {
                        cx: R,
                        cy: 100,
                        rx: 48,
                        ry: 8,
                        fill: s === `unstained` ? ce : c.fill,
                        opacity: s === `colorless` ? 0.18 : 0.38,
                      }),
                    ],
                  }),
                  (0, E.jsxs)(`g`, {
                    "data-gram-stain-guide": !0,
                    children: [
                      (0, E.jsx)(p, {
                        from: f.left.start,
                        to: f.left.end,
                        variant: `guideDashed`,
                        color: k,
                      }),
                      (0, E.jsx)(p, {
                        from: f.right.start,
                        to: f.right.end,
                        variant: `guideDashed`,
                        color: k,
                      }),
                    ],
                  }),
                  (0, E.jsx)(`circle`, {
                    "data-gram-stain-field": !0,
                    cx: R,
                    cy: W,
                    r: G,
                    fill: ae,
                  }),
                  (0, E.jsx)(`circle`, { cx: R, cy: W, r: K, fill: ie }),
                  (0, E.jsx)(`g`, {
                    clipPath: `url(#${u})`,
                    children: he.map((e, t) =>
                      (0, E.jsx)(
                        Q,
                        {
                          ...e,
                          palette: c,
                          opacity: s === `colorless` ? 0.72 : 1,
                        },
                        t,
                      ),
                    ),
                  }),
                ],
              }),
            ],
          }),
        });
      }));
  }))();
}
Se();
export {
  be as GramStainCaption,
  ye as GramStainControls,
  xe as GramStainVisualization,
};
//# sourceMappingURL=visualization-9f5786a9c893.js.map
