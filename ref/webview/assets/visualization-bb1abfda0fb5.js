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
import { i as p, r as m } from "./learning-block-stroke-9948196f3e51.js";
import { n as h, t as g } from "./learning-block-path-6cee608f096f.js";
var _;
function v() {
  return (v = e(() => {
    _ = (e) => ({
      stepIndex:
        typeof e.stepIndex == `number` && Number.isFinite(e.stepIndex)
          ? Math.min(Math.max(Math.round(e.stepIndex), 0), 6)
          : 0,
    });
  }))();
}
var y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    (o(),
      (y = r()),
      t(),
      d(),
      s(),
      h(),
      p(),
      v(),
      (b = i()),
      (x = { min: 0, max: 6, defaultValue: 0 }),
      (S = x.max - x.min + 1),
      (C = x.min + 1),
      (w = x.max + 1),
      (T = `var(--learning-block-color-primary)`),
      (E = `var(--orange-400)`),
      (D = `var(--learning-block-color-companion)`),
      (O = `var(--yellow-500)`),
      (k = `var(--border-heavy)`),
      (A = `var(--text-primary)`),
      (j = `var(--text-secondary)`),
      (M = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (N = {
        brain: { left: 118, right: 266, top: 126, bottom: 224 },
        eyes: { left: { x: 58, y: 40 }, right: { x: 326, y: 40 } },
        ciliaryGanglia: { left: { x: 112, y: 100 }, right: { x: 272, y: 100 } },
        edingerWestphalNuclei: {
          left: { x: 166, y: 196 },
          right: { x: 218, y: 196 },
        },
        routes: {
          leftCnIII: { from: { x: 166, y: 196 }, to: { x: 112, y: 100 } },
          rightCnIII: { from: { x: 218, y: 196 }, to: { x: 272, y: 100 } },
          leftShortCiliary: { from: { x: 112, y: 100 }, to: { x: 70, y: 46 } },
          rightShortCiliary: {
            from: { x: 272, y: 100 },
            to: { x: 314, y: 46 },
          },
        },
      }),
      (P = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.title.retina`,
              defaultMessage: `Retinal activation`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.title.opticNerve`,
              defaultMessage: `Optic nerve`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.title.opticChiasm`,
              defaultMessage: `Optic chiasm`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.title.pretectal`,
              defaultMessage: `Pretectal synapse`,
            });
          case 4:
            return e.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.title.bilateral`,
              defaultMessage: `Edinger–Westphal synapse`,
            });
          case 5:
            return e.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.title.motor`,
              defaultMessage: `Ciliary ganglion synapse`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.title.constriction`,
              defaultMessage: `Pupil constriction`,
            });
        }
      }),
      (F = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.subtitle.retina`,
              defaultMessage: `Light entering the left eye activates its retina.`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.subtitle.opticNerve`,
              defaultMessage: `The activated retina sends a signal through the optic nerve toward the midbrain.`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.subtitle.opticChiasm`,
              defaultMessage: `Retinal fibers pass through the optic chiasm before entering the optic tracts.`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.subtitle.pretectal`,
              defaultMessage: `Optic tract fibers synapse in the pretectal nuclei on both sides.`,
            });
          case 4:
            return e.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.subtitle.bilateral`,
              defaultMessage: `Pretectal fibers synapse in both Edinger–Westphal nuclei.`,
            });
          case 5:
            return e.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.subtitle.motor`,
              defaultMessage: `Parasympathetic fibers travel with CN III and synapse in each ciliary ganglion.`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.subtitle.constriction`,
              defaultMessage: `Short ciliary nerves activate both sphincter pupillae muscles, constricting both pupils.`,
            });
        }
      }),
      (I = ({ values: e }) => {
        "use forget";
        let t = n(),
          { stepIndex: r } = _(e);
        return (0, b.jsxs)(u, {
          children: [
            (0, b.jsx)(c, { content: P(t, r), variant: `title` }),
            (0, b.jsx)(c, { content: F(t, r) }),
          ],
        });
      }),
      (L = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          i = _(e),
          o = i.stepIndex + 1,
          s = r.formatMessage({
            id: `learningBlock.pupillaryLightReflexV2.control.label`,
            defaultMessage: `Reflex step`,
          }),
          c = r.formatMessage(
            {
              id: `learningBlock.pupillaryLightReflexV2.control.valueText`,
              defaultMessage: `Step {step} of {total}: {title}`,
            },
            { step: o, total: S, title: P(r, i.stepIndex) },
          );
        return (0, b.jsx)(l, {
          children: (0, b.jsx)(f, {
            inputs: [
              {
                ariaLabel: s,
                ariaValueText: c,
                min: C,
                max: w,
                step: 1,
                sliderStyle: `stepped`,
                value: o,
                formatValueForInput: () => ``,
                onChange: (e) => {
                  (0, y.startTransition)(() => {
                    t(
                      _({ stepIndex: e - 1 }),
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (R = ({
        path: e,
        segment: t,
        from: n,
        to: r,
        endTangentFrom: i,
        active: a,
        complete: o,
        color: s,
      }) =>
        (0, b.jsx)(g, {
          path: e,
          variant: a ? `roundedArrowAccent` : `solidAccent`,
          color: a ? s : k,
          strokeWidth: a ? 4 : 2.2,
          endTangent: a ? { from: i, to: r } : void 0,
          "data-active": a ? `true` : `false`,
          "data-complete": o ? `true` : `false`,
          "data-pathway-segment": t,
          "data-route-start": `${n.x},${n.y}`,
          "data-route-end": `${r.x},${r.y}`,
          style: {
            opacity: a ? 1 : o ? 0.32 : 0.18,
            transition: `stroke 180ms ease, opacity 180ms ease`,
          },
        })),
      (z = ({
        x: e,
        y: t,
        width: n,
        height: r,
        text: i,
        color: a = A,
        supporting: o = !1,
      }) =>
        (0, b.jsx)(`foreignObject`, {
          x: e,
          y: t,
          width: n,
          height: r,
          style: { overflow: `visible` },
          "aria-hidden": `true`,
          children: (0, b.jsx)(`div`, {
            dir: `auto`,
            className: `flex h-full w-full items-center justify-center text-center`,
            style: { color: a, overflowWrap: `anywhere`, hyphens: `auto` },
            children: (0, b.jsx)(`span`, {
              className: o ? `text-xs` : `text-xs font-semibold`,
              children: i,
            }),
          }),
        })),
      (B = ({
        cx: e,
        cy: t,
        pupilRadius: n,
        illuminated: r,
        label: i,
        responseLabel: a,
        responseX: o = e,
        showLabels: s,
      }) =>
        (0, b.jsxs)(`g`, {
          "data-anatomical-structure": `eye`,
          "data-x": e,
          "data-y": t,
          children: [
            (0, b.jsx)(`path`, {
              d: `M ${e - 40} ${t} Q ${e} ${t - 28} ${e + 40} ${t} Q ${e} ${t + 28} ${e - 40} ${t} Z`,
              fill: M,
              stroke: A,
              strokeOpacity: 0.72,
              strokeWidth: 1.8,
            }),
            (0, b.jsx)(`circle`, {
              cx: e,
              cy: t,
              r: 16,
              fill: `var(--blue-100)`,
              stroke: `var(--blue-500)`,
              strokeWidth: 1.8,
            }),
            (0, b.jsx)(`circle`, {
              cx: e,
              cy: t,
              r: n,
              fill: `var(--gray-900)`,
              style: { transition: `r 220ms ease` },
            }),
            r
              ? (0, b.jsx)(`circle`, {
                  cx: e - 5,
                  cy: t - 6,
                  r: 3,
                  fill: `var(--white)`,
                  fillOpacity: 0.82,
                })
              : null,
            s
              ? (0, b.jsx)(z, {
                  x: e - 58,
                  y: t + 28,
                  width: 116,
                  height: 24,
                  text: i,
                })
              : null,
            s && a
              ? (0, b.jsx)(z, {
                  x: o - 68,
                  y: 0,
                  width: 136,
                  height: 32,
                  text: a,
                  color: D,
                })
              : null,
          ],
        })),
      (V = ({ x: e, y: t, active: n, complete: r, color: i, structure: a }) =>
        (0, b.jsxs)(`g`, {
          "data-active": n ? `true` : `false`,
          "data-anatomical-structure": a,
          "data-pathway-marker": `synapse`,
          "data-x": e,
          "data-y": t,
          children: [
            n
              ? (0, b.jsx)(`circle`, {
                  cx: e,
                  cy: t,
                  r: 10,
                  fill: `none`,
                  stroke: i,
                  strokeOpacity: 0.24,
                  strokeWidth: 3,
                })
              : null,
            (0, b.jsx)(`circle`, {
              cx: e,
              cy: t,
              r: n ? 5.2 : 4,
              fill: n ? i : k,
              stroke: n ? i : k,
              strokeWidth: 2,
              "data-solid-dot": `synapse`,
            }),
          ],
        })),
      (H = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = _((0, y.useDeferredValue)(e)).stepIndex,
          a = t === `thumbnail`,
          o = i === x.max,
          s = o ? 6 : 11,
          c = P(r, i),
          l = F(r, i),
          u = r.formatMessage(
            {
              id: `learningBlock.pupillaryLightReflexV2.visualization.ariaLabel`,
              defaultMessage: `Pupillary light reflex, step {step} of {total}: {title}. {description}`,
            },
            { step: i + 1, total: S, title: c, description: l },
          ),
          d = (e) => i === e,
          f = (e) => i > e,
          p = {
            illuminatedEye: r.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.label.illuminatedEye`,
              defaultMessage: `Illuminated eye`,
            }),
            otherEye: r.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.label.otherEye`,
              defaultMessage: `Opposite eye`,
            }),
            direct: r.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.label.direct`,
              defaultMessage: `Direct response`,
            }),
            consensual: r.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.label.consensual`,
              defaultMessage: `Consensual response`,
            }),
            retina: r.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.label.retina`,
              defaultMessage: `Retina`,
            }),
            opticNerve: r.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.label.opticNerve`,
              defaultMessage: `Optic nerve`,
            }),
            chiasm: r.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.label.chiasm`,
              defaultMessage: `Optic chiasm`,
            }),
            pretectal: r.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.label.pretectal`,
              defaultMessage: `Pretectal nuclei`,
            }),
            ewNuclei: r.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.label.ewNuclei`,
              defaultMessage: `Edinger–Westphal nuclei`,
            }),
            ciliaryGanglia: r.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.label.ciliaryGanglia`,
              defaultMessage: `Ciliary ganglia`,
            }),
            cnIII: r.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.label.cnIII`,
              defaultMessage: `CN III`,
            }),
            shortCiliaryNerves: r.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.label.shortCiliaryNerves`,
              defaultMessage: `Short ciliary nerves`,
            }),
            sensory: r.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.legend.sensory`,
              defaultMessage: `Light signal`,
            }),
            central: r.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.legend.central`,
              defaultMessage: `Brain relay`,
            }),
            motor: r.formatMessage({
              id: `learningBlock.pupillaryLightReflexV2.legend.motor`,
              defaultMessage: `Return signal`,
            }),
          };
        return (0, b.jsx)(`div`, {
          className: `text-token-text-primary flex h-full w-full items-center justify-center overflow-hidden ${a ? `p-6` : `learning-block-wide-safe-spacing p-6`}`,
          children: (0, b.jsxs)(`svg`, {
            viewBox: a ? `0 4 384 232` : `0 0 384 272`,
            className: `h-full w-full`,
            role: `img`,
            "aria-label": u,
            preserveAspectRatio: `xMidYMid meet`,
            children: [
              (0, b.jsx)(m, {
                from: { x: 30, y: 40 },
                to: { x: 4, y: 28 },
                color: O,
                strokeWidth: 3,
                opacity: d(0) ? 1 : 0.22,
              }),
              (0, b.jsx)(m, {
                from: { x: 30, y: 44 },
                to: { x: 4, y: 44 },
                color: O,
                strokeWidth: 3,
                opacity: d(0) ? 1 : 0.22,
              }),
              (0, b.jsx)(m, {
                from: { x: 32, y: 32 },
                to: { x: 16, y: 18 },
                color: O,
                strokeWidth: 3,
                opacity: d(0) ? 1 : 0.22,
              }),
              (0, b.jsx)(`path`, {
                d: `M 8 28 L 34 36 L 20 22 Z`,
                fill: O,
                opacity: d(0) ? 1 : 0.22,
              }),
              (0, b.jsx)(B, {
                cx: N.eyes.left.x,
                cy: N.eyes.left.y,
                pupilRadius: s,
                illuminated: !0,
                label: p.illuminatedEye,
                responseLabel: o && !a ? p.direct : void 0,
                responseX: 82,
                showLabels: !a,
              }),
              (0, b.jsx)(B, {
                cx: N.eyes.right.x,
                cy: N.eyes.right.y,
                pupilRadius: s,
                label: p.otherEye,
                responseLabel: o && !a ? p.consensual : void 0,
                responseX: 302,
                showLabels: !a,
              }),
              (0, b.jsx)(`path`, {
                d: `M 118 130 C 142 112 174 114 192 126 C 210 114 242 112 266 130 C 258 178 232 216 192 224 C 152 216 126 178 118 130 Z`,
                fill: `var(--bg-secondary)`,
                fillOpacity: 0.5,
                stroke: j,
                strokeOpacity: 0.4,
                strokeWidth: 1.4,
                "data-anatomical-structure": `midbrain`,
                "data-left": N.brain.left,
                "data-right": N.brain.right,
                "data-top": N.brain.top,
              }),
              (0, b.jsx)(R, {
                path: `M 58 48 C 66 70 78 94 96 112`,
                segment: `retina-to-optic-nerve`,
                from: { x: 58, y: 48 },
                to: { x: 96, y: 112 },
                endTangentFrom: { x: 84, y: 100 },
                active: d(1),
                complete: f(1),
                color: T,
              }),
              (0, b.jsx)(R, {
                path: `M 96 112 C 122 122 150 130 186 136`,
                segment: `optic-nerve-to-chiasm`,
                from: { x: 96, y: 112 },
                to: { x: 186, y: 136 },
                endTangentFrom: { x: 168, y: 133 },
                active: d(1),
                complete: f(1),
                color: T,
              }),
              (0, b.jsx)(R, {
                path: `M 186 136 C 188 136 190 138 192 140`,
                segment: `optic-chiasm`,
                from: { x: 186, y: 136 },
                to: { x: 192, y: 140 },
                endTangentFrom: { x: 190, y: 138 },
                active: d(2),
                complete: f(2),
                color: T,
              }),
              (0, b.jsx)(R, {
                path: `M 192 140 C 184 146 174 152 166 160`,
                segment: `left-optic-tract-to-pretectal`,
                from: { x: 192, y: 140 },
                to: { x: 166, y: 160 },
                endTangentFrom: { x: 176, y: 152 },
                active: d(3),
                complete: f(3),
                color: T,
              }),
              (0, b.jsx)(R, {
                path: `M 192 140 C 200 146 210 152 218 160`,
                segment: `right-optic-tract-to-pretectal`,
                from: { x: 192, y: 140 },
                to: { x: 218, y: 160 },
                endTangentFrom: { x: 208, y: 152 },
                active: d(3),
                complete: f(3),
                color: T,
              }),
              (0, b.jsx)(R, {
                path: `M 166 160 C 166 174 166 184 166 196`,
                segment: `left-pretectal-to-left-edinger-westphal`,
                from: { x: 166, y: 160 },
                to: { x: 166, y: 196 },
                endTangentFrom: { x: 166, y: 184 },
                active: d(4),
                complete: f(4),
                color: E,
              }),
              (0, b.jsx)(R, {
                path: `M 166 160 C 180 170 204 182 218 196`,
                segment: `left-pretectal-to-right-edinger-westphal`,
                from: { x: 166, y: 160 },
                to: { x: 218, y: 196 },
                endTangentFrom: { x: 204, y: 182 },
                active: d(4),
                complete: f(4),
                color: E,
              }),
              (0, b.jsx)(R, {
                path: `M 218 160 C 204 170 180 182 166 196`,
                segment: `right-pretectal-to-left-edinger-westphal`,
                from: { x: 218, y: 160 },
                to: { x: 166, y: 196 },
                endTangentFrom: { x: 180, y: 182 },
                active: d(4),
                complete: f(4),
                color: E,
              }),
              (0, b.jsx)(R, {
                path: `M 218 160 C 218 174 218 184 218 196`,
                segment: `right-pretectal-to-right-edinger-westphal`,
                from: { x: 218, y: 160 },
                to: { x: 218, y: 196 },
                endTangentFrom: { x: 218, y: 184 },
                active: d(4),
                complete: f(4),
                color: E,
              }),
              (0, b.jsx)(R, {
                path: `M 166 196 C 146 180 130 150 120 124 C 116 114 114 106 112 100`,
                segment: `left-cn-iii-to-ciliary-ganglion`,
                from: N.routes.leftCnIII.from,
                to: N.routes.leftCnIII.to,
                endTangentFrom: { x: 116, y: 112 },
                active: d(5),
                complete: f(5),
                color: D,
              }),
              (0, b.jsx)(R, {
                path: `M 218 196 C 238 180 254 150 264 124 C 268 114 270 106 272 100`,
                segment: `right-cn-iii-to-ciliary-ganglion`,
                from: N.routes.rightCnIII.from,
                to: N.routes.rightCnIII.to,
                endTangentFrom: { x: 268, y: 112 },
                active: d(5),
                complete: f(5),
                color: D,
              }),
              (0, b.jsx)(R, {
                path: `M 112 100 C 100 82 86 60 70 46`,
                segment: `left-short-ciliary-nerve`,
                from: N.routes.leftShortCiliary.from,
                to: N.routes.leftShortCiliary.to,
                endTangentFrom: { x: 84, y: 60 },
                active: d(6),
                complete: !1,
                color: D,
              }),
              (0, b.jsx)(R, {
                path: `M 272 100 C 284 82 298 60 314 46`,
                segment: `right-short-ciliary-nerve`,
                from: N.routes.rightShortCiliary.from,
                to: N.routes.rightShortCiliary.to,
                endTangentFrom: { x: 300, y: 60 },
                active: d(6),
                complete: !1,
                color: D,
              }),
              (0, b.jsx)(V, {
                x: 166,
                y: 160,
                active: d(3),
                complete: f(3),
                color: T,
                structure: `left-pretectal-nucleus`,
              }),
              (0, b.jsx)(V, {
                x: 218,
                y: 160,
                active: d(3),
                complete: f(3),
                color: T,
                structure: `right-pretectal-nucleus`,
              }),
              (0, b.jsx)(V, {
                x: 166,
                y: 196,
                active: d(4),
                complete: f(4),
                color: E,
                structure: `left-edinger-westphal-nucleus`,
              }),
              (0, b.jsx)(V, {
                x: 218,
                y: 196,
                active: d(4),
                complete: f(4),
                color: E,
                structure: `right-edinger-westphal-nucleus`,
              }),
              (0, b.jsx)(V, {
                x: 112,
                y: 100,
                active: d(5),
                complete: f(5),
                color: D,
                structure: `left-ciliary-ganglion`,
              }),
              (0, b.jsx)(V, {
                x: 272,
                y: 100,
                active: d(5),
                complete: f(5),
                color: D,
                structure: `right-ciliary-ganglion`,
              }),
              a
                ? null
                : (0, b.jsxs)(b.Fragment, {
                    children: [
                      i === 0
                        ? (0, b.jsx)(z, {
                            x: 20,
                            y: 92,
                            width: 76,
                            height: 20,
                            text: p.retina,
                          })
                        : null,
                      i === 1
                        ? (0, b.jsx)(z, {
                            x: 8,
                            y: 116,
                            width: 86,
                            height: 28,
                            text: p.opticNerve,
                          })
                        : null,
                      i === 2
                        ? (0, b.jsx)(z, {
                            x: 202,
                            y: 118,
                            width: 116,
                            height: 24,
                            text: p.chiasm,
                          })
                        : null,
                      i === 3
                        ? (0, b.jsx)(z, {
                            x: 250,
                            y: 144,
                            width: 120,
                            height: 36,
                            text: p.pretectal,
                          })
                        : null,
                      i === 4
                        ? (0, b.jsx)(z, {
                            x: 116,
                            y: 204,
                            width: 144,
                            height: 36,
                            text: p.ewNuclei,
                          })
                        : null,
                      i === 5
                        ? (0, b.jsxs)(b.Fragment, {
                            children: [
                              (0, b.jsx)(z, {
                                x: 130,
                                y: 90,
                                width: 124,
                                height: 24,
                                text: p.ciliaryGanglia,
                              }),
                              (0, b.jsx)(z, {
                                x: 164,
                                y: 116,
                                width: 56,
                                height: 22,
                                text: p.cnIII,
                              }),
                            ],
                          })
                        : null,
                      i === 6
                        ? (0, b.jsx)(z, {
                            x: 126,
                            y: 90,
                            width: 132,
                            height: 24,
                            text: p.shortCiliaryNerves,
                          })
                        : null,
                      (0, b.jsxs)(`g`, {
                        children: [
                          (0, b.jsx)(m, {
                            from: { x: 54, y: 244 },
                            to: { x: 74, y: 244 },
                            color: T,
                            strokeWidth: 3,
                          }),
                          (0, b.jsx)(z, {
                            x: 4,
                            y: 248,
                            width: 120,
                            height: 22,
                            text: p.sensory,
                            color: j,
                            supporting: !0,
                          }),
                        ],
                      }),
                      (0, b.jsxs)(`g`, {
                        children: [
                          (0, b.jsx)(m, {
                            from: { x: 182, y: 244 },
                            to: { x: 202, y: 244 },
                            color: E,
                            strokeWidth: 3,
                          }),
                          (0, b.jsx)(z, {
                            x: 132,
                            y: 248,
                            width: 120,
                            height: 22,
                            text: p.central,
                            color: j,
                            supporting: !0,
                          }),
                        ],
                      }),
                      (0, b.jsxs)(`g`, {
                        children: [
                          (0, b.jsx)(m, {
                            from: { x: 310, y: 244 },
                            to: { x: 330, y: 244 },
                            color: D,
                            strokeWidth: 3,
                          }),
                          (0, b.jsx)(z, {
                            x: 260,
                            y: 248,
                            width: 120,
                            height: 22,
                            text: p.motor,
                            color: j,
                            supporting: !0,
                          }),
                        ],
                      }),
                    ],
                  }),
            ],
          }),
        });
      }));
  }))();
}
U();
export {
  I as PupillaryLightReflexCaption,
  L as PupillaryLightReflexControls,
  H as PupillaryLightReflexVisualization,
};
//# sourceMappingURL=visualization-bb1abfda0fb5.js.map
