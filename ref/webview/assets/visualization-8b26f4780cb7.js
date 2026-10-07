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
  r as ee,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { i as p, r as m } from "./learning-block-stroke-9948196f3e51.js";
var h, g, _, v;
function y() {
  return (y = e(() => {
    ((h = { min: 0, max: 5, step: 1 }),
      (g = { hemifield: `left`, stage: h.min }),
      (_ = (e, t, n) => Math.min(Math.max(e, t), n)),
      (v = (e) => {
        let t = e.stage,
          n = Number.isFinite(t) ? Math.round(t ?? g.stage) : g.stage;
        return {
          hemifield: e.hemifield === `right` ? `right` : g.hemifield,
          stage: _(n, h.min, h.max),
        };
      }));
  }))();
}
var b,
  x,
  S,
  C,
  w,
  T,
  E,
  D,
  O,
  te,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  ne,
  re,
  ie,
  ae,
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
  Y,
  oe,
  X,
  se,
  Z,
  Q;
function $() {
  return ($ = e(() => {
    (s(),
      (b = i()),
      n(),
      c(),
      d(),
      p(),
      y(),
      (x = a()),
      (S = [`left`, `right`]),
      (C = 384),
      (w = 360),
      (T = `var(--learning-block-color-primary)`),
      (E = `var(--learning-block-color-secondary)`),
      (D = `var(--text-primary, #0d0d0d)`),
      (O = `var(--border-heavy, #d9d9d9)`),
      (te = [
        { key: `left`, x: 112 },
        { key: `right`, x: 272 },
      ]),
      (k = 96),
      (A = 20),
      (j = { x: 192, y: 186 }),
      (M = { x: 144, y: 238 }),
      (N = { x: 240, y: 238 }),
      (P = 6),
      (F = { x: 112, y: 288 }),
      (I = { x: 272, y: 288 }),
      (L = { x: F.x, y: 272 }),
      (R = { x: I.x, y: 272 }),
      (ne = [
        `M 112 116 C 120 138, 144 158, 168 170 C 176 176, 184 182, ${j.x} ${j.y} C 204 194, 214 202, 224 206 C 232 216, 238 230, ${N.x} ${N.y}`,
        `M 272 116 C 264 138, 240 158, 216 170 C 218 182, 220 196, 224 206 C 232 216, 238 230, ${N.x} ${N.y}`,
      ]),
      (re = [
        `M 112 116 C 120 138, 144 158, 168 170 C 166 182, 164 196, 160 206 C 152 216, 146 230, ${M.x} ${M.y}`,
        `M 272 116 C 264 138, 240 158, 216 170 C 208 176, 200 182, ${j.x} ${j.y} C 180 194, 170 202, 160 206 C 152 216, 146 230, ${M.x} ${M.y}`,
      ]),
      (ie = [
        [
          `M 112 116 C 120 138, 144 158, 168 170`,
          `M 272 116 C 264 138, 240 158, 216 170`,
        ],
        [
          `M 168 170 C 176 176, 184 182, ${j.x} ${j.y} C 204 194, 214 202, 224 206`,
          `M 216 170 C 218 182, 220 196, 224 206`,
        ],
        [
          `M 224 206 C 232 216, 238 230, ${N.x} ${N.y}`,
          `M 224 206 C 232 216, 238 230, ${N.x} ${N.y}`,
        ],
      ]),
      (ae = [
        [
          `M 112 116 C 120 138, 144 158, 168 170`,
          `M 272 116 C 264 138, 240 158, 216 170`,
        ],
        [
          `M 168 170 C 166 182, 164 196, 160 206`,
          `M 216 170 C 208 176, 200 182, ${j.x} ${j.y} C 180 194, 170 202, 160 206`,
        ],
        [
          `M 160 206 C 152 216, 146 230, ${M.x} ${M.y}`,
          `M 160 206 C 152 216, 146 230, ${M.x} ${M.y}`,
        ],
      ]),
      (z = `M -32 8 C -32 -8 -20 -16 -4 -16 C 4 -24 20 -20 24 -8 C 36 -4 40 8 36 20 C 32 32 16 36 4 32 C -8 40 -24 32 -28 24 C -32 20 -32 12 -32 8 Z`),
      (B = (e, t, n) => Math.min(Math.max(e, t), n)),
      (V = (e) => v(e).hemifield),
      (H = (e, t) =>
        t === `left`
          ? e.formatMessage({
              id: `learningBlock.visualFields.field.left`,
              defaultMessage: `Left visual field`,
            })
          : e.formatMessage({
              id: `learningBlock.visualFields.field.right`,
              defaultMessage: `Right visual field`,
            })),
      (U = (e, t) =>
        t === `left`
          ? e.formatMessage({
              id: `learningBlock.visualFieldsV2.cortex.right`,
              defaultMessage: `right primary visual cortex`,
            })
          : e.formatMessage({
              id: `learningBlock.visualFieldsV2.cortex.left`,
              defaultMessage: `left primary visual cortex`,
            })),
      (W = (e, t) =>
        t === `left`
          ? e.formatMessage({
              id: `learningBlock.visualFieldsV2.lgn.right`,
              defaultMessage: `right lateral geniculate nucleus`,
            })
          : e.formatMessage({
              id: `learningBlock.visualFieldsV2.lgn.left`,
              defaultMessage: `left lateral geniculate nucleus`,
            })),
      (G = (e, t) => {
        let n = H(e, t.hemifield),
          r = U(e, t.hemifield),
          i = W(e, t.hemifield);
        switch (t.stage) {
          case 0:
            return e.formatMessage(
              {
                id: `learningBlock.visualFieldsV2.caption.field`,
                defaultMessage: `The {field} reaches both eyes`,
              },
              { field: n },
            );
          case 1:
            return e.formatMessage({
              id: `learningBlock.visualFieldsV2.caption.retina`,
              defaultMessage: `The image falls on opposite halves of the two retinas`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.visualFieldsV2.caption.opticNerves`,
              defaultMessage: `Signals from both retinas travel through the optic nerves`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.visualFieldsV2.caption.chiasm`,
              defaultMessage: `Nasal retinal fibers cross at the optic chiasm`,
            });
          case 4:
            return e.formatMessage(
              {
                id: `learningBlock.visualFieldsV2.caption.tract`,
                defaultMessage: `Retinal ganglion cell axons synapse in the {lgn}`,
              },
              { lgn: i },
            );
          default:
            return e.formatMessage(
              {
                id: `learningBlock.visualFieldsV2.caption.destination`,
                defaultMessage: `LGN neurons project through the optic radiations and synapse in the {cortex}`,
              },
              { cortex: r },
            );
        }
      }),
      (K = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = v(e);
        return (0, x.jsx)(u, { children: (0, x.jsx)(l, { content: G(t, n) }) });
      }),
      (q = (e, t, n) =>
        (t === `left` && n === `left`) || (t === `right` && n === `right`)
          ? e.formatMessage({
              id: `learningBlock.visualFields.retina.nasal`,
              defaultMessage: `Inner retina`,
            })
          : e.formatMessage({
              id: `learningBlock.visualFields.retina.temporal`,
              defaultMessage: `Outer retina`,
            })),
      (J = ({ active: e, color: t, ...n }) =>
        (0, x.jsx)(`path`, {
          ...n,
          fill: `none`,
          stroke: e ? t : O,
          strokeWidth: e ? 4 : 2.2,
          strokeOpacity: e ? 1 : 0.22,
          strokeLinecap: `round`,
          strokeLinejoin: `round`,
          vectorEffect: `non-scaling-stroke`,
          style: {
            transition: `stroke 220ms ease-out, stroke-width 220ms ease-out, stroke-opacity 220ms ease-out`,
          },
        })),
      (Y = ({ active: e, color: t, location: n, x: r, y: i }) =>
        (0, x.jsx)(`circle`, {
          cx: r,
          cy: i,
          r: 5.5,
          fill: e ? t : D,
          "data-synapse-location": n,
          style: { transition: `fill 220ms ease-out` },
        })),
      (oe = ({ active: e, color: t, side: n, x: r }) => {
        let i = `M ${r} 76 A ${A} ${A} 0 0 ${+(n === `right`)} ${r} 116 L ${r} ${k} Z`;
        return (0, x.jsx)(`path`, {
          d: i,
          fill: e ? t : O,
          fillOpacity: e ? 0.28 : 0.08,
          stroke: e ? t : O,
          strokeOpacity: e ? 0.85 : 0.28,
          strokeWidth: e ? 2.2 : 1,
          vectorEffect: `non-scaling-stroke`,
          style: {
            transition: `fill 220ms ease-out, fill-opacity 220ms ease-out, stroke 220ms ease-out`,
          },
        });
      }),
      (X = ({
        x: e,
        y: t,
        width: n,
        height: r,
        text: i,
        className: a = `text-xs`,
        align: o = `center`,
        verticalAlign: s = `center`,
      }) =>
        (0, x.jsx)(`foreignObject`, {
          x: e,
          y: t,
          width: n,
          height: r,
          overflow: `visible`,
          children: (0, x.jsx)(`div`, {
            className: `text-token-text-primary ${a}`,
            style: {
              alignItems:
                s === `start`
                  ? `flex-start`
                  : s === `end`
                    ? `flex-end`
                    : `center`,
              display: `flex`,
              height: `100%`,
              justifyContent:
                o === `left`
                  ? `flex-start`
                  : o === `right`
                    ? `flex-end`
                    : `center`,
              overflow: `visible`,
              overflowWrap: `anywhere`,
              textAlign: o,
              width: `100%`,
            },
            children: i,
          }),
        })),
      (se = ({ x: e, y: t, width: n, eye: r, retina: i, align: a }) =>
        (0, x.jsxs)(x.Fragment, {
          children: [
            (0, x.jsx)(X, {
              x: e,
              y: t,
              width: n,
              height: 21,
              text: r,
              className: `text-xs font-semibold`,
              align: a,
              verticalAlign: `end`,
            }),
            (0, x.jsx)(X, {
              x: e,
              y: t + 23,
              width: n,
              height: 32,
              text: i,
              className: `text-xs`,
              align: a,
              verticalAlign: `start`,
            }),
          ],
        })),
      (Z = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = v(e),
          s = V(a),
          c = Math.max(0, S.indexOf(s)),
          l = i.formatMessage({
            id: `learningBlock.visualFields.controls.pathway`,
            defaultMessage: `Pathway`,
          }),
          u = i.formatMessage({
            id: `learningBlock.visualFields.controls.showPathwayForAriaLabel`,
            defaultMessage: `Show pathway for visual field`,
          }),
          d = i.formatMessage({
            id: `learningBlock.visualFields.controls.leftField`,
            defaultMessage: `Left field`,
          }),
          p = i.formatMessage({
            id: `learningBlock.visualFields.controls.rightField`,
            defaultMessage: `Right field`,
          }),
          m = i.formatMessage({
            id: `learningBlock.visualFieldsV2.control.stageAriaLabel`,
            defaultMessage: `Visual pathway stage`,
          });
        return (0, x.jsx)(ee, {
          screenReaderContent: (0, x.jsx)(t, {
            id: `learningBlock.visualFields.controlsDescription`,
            defaultMessage: `Choose left field or right field to highlight that pathway in the diagram.`,
          }),
          children: (0, x.jsx)(f, {
            inputs: [
              {
                variable: l,
                variableFormat: `text`,
                min: 0,
                max: S.length - 1,
                step: 1,
                value: c,
                options: S.map((e, t) => ({
                  value: t,
                  label: e === `left` ? d : p,
                })),
                ariaLabel: u,
                onChange: (e) => {
                  (0, b.startTransition)(() => {
                    let t = B(Math.round(e), 0, S.length - 1);
                    n(
                      (e) => v({ ...e, hemifield: S[t] ?? `left` }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
              {
                min: h.min,
                max: h.max,
                step: h.step,
                sliderStyle: `stepped`,
                value: a.stage,
                formatValueForInput: () => ``,
                ariaLabel: m,
                ariaValueText: G(i, a),
                onChange: (e) => {
                  (0, b.startTransition)(() => {
                    n(
                      (t) => v({ ...t, stage: e }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (Q = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, b.useDeferredValue)(e),
          a = v(i),
          o = V(a),
          s = o === `left`,
          c = t === `thumbnail`,
          l = s ? T : E,
          ee = s ? `right` : `left`,
          u = s ? ie : ae,
          d = n.formatMessage({
            id: `learningBlock.visualFields.eye.left`,
            defaultMessage: `Left eye`,
          }),
          f = n.formatMessage({
            id: `learningBlock.visualFields.eye.right`,
            defaultMessage: `Right eye`,
          }),
          p = n.formatMessage({
            id: `learningBlock.visualFields.diagram.visualField`,
            defaultMessage: `Visual field`,
          }),
          h = n.formatMessage({
            id: `learningBlock.visualFields.diagram.left`,
            defaultMessage: `Left`,
          }),
          g = n.formatMessage({
            id: `learningBlock.visualFields.diagram.right`,
            defaultMessage: `Right`,
          }),
          _ = n.formatMessage({
            id: `learningBlock.visualFields.diagram.opticNerves`,
            defaultMessage: `Optic nerves`,
          }),
          y = n.formatMessage({
            id: `learningBlock.visualFields.diagram.opticChiasm`,
            defaultMessage: `Optic chiasm`,
          }),
          S = n.formatMessage({
            id: `learningBlock.visualFields.diagram.opticTracts`,
            defaultMessage: `Optic tracts`,
          }),
          j = n.formatMessage(
            {
              id: `learningBlock.visualFieldsV2.diagram.lgnSynapse`,
              defaultMessage: `Synapse in the {lgn}`,
            },
            { lgn: W(n, o) },
          ),
          B = n.formatMessage(
            {
              id: `learningBlock.visualFieldsV2.diagram.cortexSynapse`,
              defaultMessage: `Synapse in the {cortex}`,
            },
            { cortex: U(n, o) },
          ),
          K = q(n, `left`, o),
          Z = q(n, `right`, o),
          Q = H(n, o),
          $ =
            o === `left`
              ? n.formatMessage({
                  id: `learningBlock.visualFields.aria.leftRoute`,
                  defaultMessage: `The left visual field projects to the left nasal hemiretina and right temporal hemiretina. Their fibers leave through the optic nerves. Nasal retinal fibers cross at the optic chiasm, while temporal retinal fibers remain on the same side. Both continue in the right optic tract and synapse in the right lateral geniculate nucleus of the thalamus. LGN neurons then project through the optic radiations and synapse in the right primary visual cortex.`,
                })
              : n.formatMessage({
                  id: `learningBlock.visualFields.aria.rightRoute`,
                  defaultMessage: `The right visual field projects to the left temporal hemiretina and right nasal hemiretina. Their fibers leave through the optic nerves. Temporal retinal fibers remain on the same side, while nasal retinal fibers cross at the optic chiasm. Both continue in the left optic tract and synapse in the left lateral geniculate nucleus of the thalamus. LGN neurons then project through the optic radiations and synapse in the left primary visual cortex.`,
                }),
          ce = n.formatMessage(
            {
              id: `learningBlock.visualFieldsV2.visualizationAriaLabel`,
              defaultMessage: `Visual pathway diagram. {field} is selected. Current stage: {stage}. {route}`,
            },
            { field: Q, stage: G(n, a), route: $ },
          ),
          le = s ? 128 : 256,
          ue = s ? N.x : M.x;
        return (0, x.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${c ? `p-4` : `learning-block-wide-safe-spacing p-4`}`,
          children: (0, x.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${C} ${w}`,
            role: `img`,
            "aria-label": ce,
            className: c
              ? `h-full max-h-none w-full max-w-none`
              : `max-h-[360px] max-w-[384px]`,
            children: [
              c
                ? null
                : (0, x.jsx)(X, {
                    x: 112,
                    y: 0,
                    width: 160,
                    height: 22,
                    text: p,
                    className: `text-lg`,
                  }),
              (0, x.jsx)(m, {
                from: { x: 64, y: 56 },
                to: { x: 188, y: 56 },
                variant: s && a.stage === 0 ? `solidAccent` : `solidNeutral`,
                color: s && a.stage === 0 ? l : O,
                strokeWidth: s && a.stage === 0 ? 5 : 2,
                style: { transition: `stroke 220ms ease-out` },
              }),
              (0, x.jsx)(m, {
                from: { x: 196, y: 56 },
                to: { x: 320, y: 56 },
                variant: !s && a.stage === 0 ? `solidAccent` : `solidNeutral`,
                color: !s && a.stage === 0 ? l : O,
                strokeWidth: !s && a.stage === 0 ? 5 : 2,
                style: { transition: `stroke 220ms ease-out` },
              }),
              (0, x.jsx)(m, {
                from: { x: 192, y: 24 },
                to: { x: 192, y: 64 },
                variant: `solidNeutral`,
                color: D,
                opacity: 0.45,
                strokeWidth: 1.2,
              }),
              (0, x.jsx)(`circle`, { cx: 192, cy: 56, r: 3.3, fill: D }),
              (0, x.jsx)(X, {
                x: 72,
                y: 24,
                width: 112,
                height: 24,
                text: h,
                className: s ? `text-xs font-semibold` : `text-xs`,
              }),
              (0, x.jsx)(X, {
                x: 200,
                y: 24,
                width: 112,
                height: 24,
                text: g,
                className: s ? `text-xs` : `text-xs font-semibold`,
              }),
              (0, x.jsx)(m, {
                from: { x: le - 8, y: 58 },
                to: { x: 112, y: 92 },
                variant: `roundedArrowAccent`,
                color: l,
                opacity: a.stage === 0 ? 1 : 0.2,
                strokeWidth: a.stage === 0 ? 3 : 1.5,
                style: { transition: `stroke 220ms ease-out` },
              }),
              (0, x.jsx)(m, {
                from: { x: le + 8, y: 58 },
                to: { x: 272, y: 92 },
                variant: `roundedArrowAccent`,
                color: l,
                opacity: a.stage === 0 ? 1 : 0.2,
                strokeWidth: a.stage === 0 ? 3 : 1.5,
                style: { transition: `stroke 220ms ease-out` },
              }),
              te.map((e) =>
                (0, x.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, x.jsx)(`circle`, {
                        cx: e.x,
                        cy: k,
                        r: A,
                        fill: `none`,
                        stroke: D,
                        strokeOpacity: 0.62,
                        strokeWidth: 1.4,
                      }),
                      (0, x.jsx)(oe, {
                        active: a.stage === 1,
                        color: l,
                        side: ee,
                        x: e.x,
                      }),
                      (0, x.jsx)(`circle`, {
                        cx: e.x,
                        cy: k,
                        r: 5,
                        fill: D,
                        fillOpacity: 0.72,
                      }),
                      !c && a.stage === 1
                        ? (0, x.jsx)(se, {
                            x: e.key === `left` ? 4 : 300,
                            y: 72,
                            width: 80,
                            eye: e.key === `left` ? d : f,
                            retina: e.key === `left` ? K : Z,
                            align: e.key === `left` ? `right` : `left`,
                          })
                        : null,
                    ],
                  },
                  e.key,
                ),
              ),
              re.map((e, t) =>
                (0, x.jsx)(
                  J,
                  { d: e, active: !1, color: E },
                  `right-field-route-${t}`,
                ),
              ),
              ne.map((e, t) =>
                (0, x.jsx)(
                  J,
                  { d: e, active: !1, color: T },
                  `left-field-route-${t}`,
                ),
              ),
              a.stage >= 2 && a.stage <= 4
                ? u[a.stage - 2]?.map((e, t) =>
                    (0, x.jsx)(
                      J,
                      {
                        d: e,
                        active: !0,
                        color: l,
                        "data-stage": a.stage,
                        "data-active": `true`,
                      },
                      `active-route-stage-${a.stage}-${t}`,
                    ),
                  )
                : null,
              c
                ? null
                : (0, x.jsxs)(x.Fragment, {
                    children: [
                      a.stage === 2
                        ? (0, x.jsx)(X, {
                            x: 142,
                            y: 120,
                            width: 100,
                            height: 22,
                            text: _,
                            className: `text-xs font-semibold`,
                          })
                        : null,
                      a.stage === 3
                        ? (0, x.jsx)(X, {
                            x: 132,
                            y: 142,
                            width: 120,
                            height: 24,
                            text: y,
                            className: `text-xs font-semibold`,
                          })
                        : null,
                      a.stage === 4
                        ? (0, x.jsx)(X, {
                            x: 144,
                            y: 208,
                            width: 96,
                            height: 28,
                            text: S,
                            className: `text-xs font-semibold`,
                          })
                        : null,
                    ],
                  }),
              [M, N].map((e) => {
                let t = e.x === ue && a.stage >= 4;
                return (0, x.jsx)(
                  Y,
                  {
                    x: e.x,
                    y: e.y,
                    active: t,
                    color: l,
                    location:
                      e.x === M.x
                        ? `left-lateral-geniculate-nucleus`
                        : `right-lateral-geniculate-nucleus`,
                  },
                  `lgn-${e.x}`,
                );
              }),
              !c && a.stage === 4
                ? (0, x.jsx)(X, {
                    x: s ? 250 : 6,
                    y: 220,
                    width: 128,
                    height: 40,
                    text: j,
                    className: `text-xs font-semibold`,
                    align: s ? `left` : `right`,
                  })
                : null,
              (0, x.jsx)(`path`, {
                d: `M ${M.x} ${M.y + P} C 136 258, 120 258, ${L.x} ${L.y}`,
                fill: `none`,
                stroke: !s && a.stage === 5 ? E : O,
                strokeWidth: !s && a.stage === 5 ? 4.6 : 2,
                strokeOpacity: !s && a.stage === 5 ? 1 : 0.24,
                strokeLinecap: `round`,
                style: {
                  transition: `stroke 220ms ease-out, stroke-width 220ms ease-out, stroke-opacity 220ms ease-out`,
                },
              }),
              (0, x.jsx)(`path`, {
                d: `M ${N.x} ${N.y + P} C 248 258, 264 258, ${R.x} ${R.y}`,
                fill: `none`,
                stroke: s && a.stage === 5 ? T : O,
                strokeWidth: s && a.stage === 5 ? 4.6 : 2,
                strokeOpacity: s && a.stage === 5 ? 1 : 0.24,
                strokeLinecap: `round`,
                style: {
                  transition: `stroke 220ms ease-out, stroke-width 220ms ease-out, stroke-opacity 220ms ease-out`,
                },
              }),
              (0, x.jsx)(`path`, {
                d: z,
                transform: `translate(${F.x} ${F.y})`,
                fill: !s && a.stage === 5 ? E : O,
                fillOpacity: !s && a.stage === 5 ? 0.2 : 0.08,
                stroke: !s && a.stage === 5 ? E : O,
                strokeWidth: !s && a.stage === 5 ? 2.6 : 1.4,
                style: {
                  transition: `fill 220ms ease-out, fill-opacity 220ms ease-out, stroke 220ms ease-out`,
                },
              }),
              (0, x.jsx)(`path`, {
                d: z,
                transform: `translate(${I.x} ${I.y}) scale(-1 1)`,
                fill: s && a.stage === 5 ? T : O,
                fillOpacity: s && a.stage === 5 ? 0.2 : 0.08,
                stroke: s && a.stage === 5 ? T : O,
                strokeWidth: s && a.stage === 5 ? 2.6 : 1.4,
                style: {
                  transition: `fill 220ms ease-out, fill-opacity 220ms ease-out, stroke 220ms ease-out`,
                },
              }),
              (0, x.jsx)(Y, {
                x: L.x,
                y: L.y,
                active: !s && a.stage === 5,
                color: l,
                location: `left-primary-visual-cortex`,
              }),
              (0, x.jsx)(Y, {
                x: R.x,
                y: R.y,
                active: s && a.stage === 5,
                color: l,
                location: `right-primary-visual-cortex`,
              }),
              !c && a.stage === 5
                ? (0, x.jsx)(X, {
                    x: s ? 192 : 16,
                    y: 324,
                    width: 176,
                    height: 36,
                    text: B,
                    className: `text-xs font-semibold`,
                    verticalAlign: `end`,
                  })
                : null,
            ],
          }),
        });
      }));
  }))();
}
$();
export {
  K as VisualFieldsCaption,
  Z as VisualFieldsControls,
  Q as VisualFieldsVisualization,
};
//# sourceMappingURL=visualization-8b26f4780cb7.js.map
