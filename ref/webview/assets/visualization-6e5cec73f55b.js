import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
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
import {
  a as h,
  i as g,
  n as _,
  o as v,
  r as y,
  t as b,
} from "./model-cb7f7603d155.js";
var x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      (x = i()),
      (S = `M 34 90 L 98 90 C 108 90 112 70 126 70 C 140 70 144 90 154 90 L 220 90 L 232 102 L 250 30 L 266 126 L 282 90 L 384 90 C 405 90 416 55 440 55 C 464 55 475 90 496 90 L 606 90`),
      (C = `var(--text-secondary)`),
      (w = `var(--learning-block-accent)`),
      (T = `var(--learning-block-accent-surface)`),
      (E = `var(--learning-block-color-primary)`),
      (D = `var(--learning-block-color-companion)`),
      (O = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (k = `color-mix(in srgb, var(--learning-block-color-companion) 16%, var(--bg-primary))`),
      (A = `var(--learning-block-color-companion)`),
      (j = `color-mix(in srgb, ${D} 18%, ${O})`),
      (M = [
        { label: `P`, x: 126, y: 50 },
        { label: `QRS`, x: 250, y: 18 },
        { label: `T`, x: 440, y: 39 },
      ]),
      (N = ({ stage: e, thumbnail: t = !1 }) => {
        let n = r(),
          i = e.activation,
          a = i === `atria`,
          o = i === `av-node`,
          s = i === `ventricles`,
          c = s || i === `ventricles-hold` || i === `ventricles-reset`,
          l = i === `ventricles-reset`,
          u = l ? j : T,
          d = 0.18,
          f = s ? 1 : 0.2,
          p = n.formatMessage({
            id: `learningBlock.ekgParts.label.saNode`,
            defaultMessage: `SA node`,
          }),
          h = n.formatMessage({
            id: `learningBlock.ekgParts.label.avNode`,
            defaultMessage: `AV node`,
          }),
          g = (0, x.jsxs)(`svg`, {
            viewBox: t ? `50 52 180 190` : `40 48 220 208`,
            className: `h-full w-full`,
            "aria-hidden": `true`,
            "data-heart-state": i,
            children: [
              (0, x.jsx)(`path`, {
                d: `M 153 76 C 153 48 165 31 188 31 C 211 31 221 49 218 67 C 215 84 205 94 197 104`,
                fill: `none`,
                stroke: A,
                strokeWidth: 9,
                strokeLinecap: `round`,
                "data-heart-anatomy": `aortic-arch`,
              }),
              (0, x.jsx)(`path`, {
                d: `M 161 77 C 174 61 191 58 209 67`,
                fill: `none`,
                stroke: O,
                strokeWidth: 3,
                strokeLinecap: `round`,
                "data-heart-anatomy": `aortic-lumen`,
              }),
              (0, x.jsx)(`path`, {
                d: `M 112 75 C 103 54 90 43 73 39`,
                fill: `none`,
                stroke: A,
                strokeWidth: 7,
                strokeLinecap: `round`,
                "data-heart-anatomy": `pulmonary-artery`,
              }),
              (0, x.jsx)(`path`, {
                d: `M 79 65 C 68 75 61 89 61 108`,
                fill: `none`,
                stroke: A,
                strokeWidth: 7,
                strokeLinecap: `round`,
                "data-heart-anatomy": `vena-cava`,
              }),
              (0, x.jsx)(`path`, {
                d: `M 140 238 C 106 215 65 178 61 123 C 58 82 81 56 112 61 C 127 64 136 73 140 87 C 145 72 157 61 177 58 C 213 53 235 84 226 126 C 215 179 175 218 140 238 Z`,
                fill: k,
                stroke: A,
                strokeWidth: 4,
                strokeLinejoin: `round`,
                "data-heart-outline": `true`,
              }),
              (0, x.jsx)(`path`, {
                d: `M 69 120 C 67 91 83 73 108 72 C 125 72 135 86 136 111 L 136 130 C 112 129 90 126 69 120 Z`,
                fill: a ? T : k,
                stroke: O,
                strokeWidth: 1.5,
                "data-heart-region": `atrium`,
              }),
              (0, x.jsx)(`path`, {
                d: `M 144 111 C 146 86 159 71 180 69 C 203 67 218 87 216 119 C 194 126 170 129 144 130 Z`,
                fill: a ? T : k,
                stroke: O,
                strokeWidth: 1.5,
                "data-heart-region": `atrium`,
              }),
              (0, x.jsx)(`path`, {
                d: `M 72 128 C 91 133 112 136 136 137 L 136 222 C 117 210 92 187 80 161 C 76 151 73 139 72 128 Z`,
                fill: c ? u : k,
                stroke: O,
                strokeWidth: 1.5,
                "data-heart-region": `ventricle`,
              }),
              (0, x.jsx)(`path`, {
                d: `M 144 137 C 170 135 193 131 214 124 C 210 158 191 195 164 215 C 157 221 150 226 144 229 Z`,
                fill: c ? u : k,
                stroke: O,
                strokeWidth: 1.5,
                "data-heart-region": `ventricle`,
              }),
              (0, x.jsx)(`path`, {
                d: `M 74 128 C 94 135 114 138 136 138 M 144 138 C 168 136 192 132 213 124`,
                fill: `none`,
                stroke: O,
                strokeWidth: 2.5,
                strokeLinecap: `round`,
                "data-heart-anatomy": `atrioventricular-valves`,
              }),
              (0, x.jsx)(`path`, {
                d: `M 136 92 C 138 115 138 144 138 173 C 138 195 139 211 140 226`,
                fill: `none`,
                stroke: O,
                strokeWidth: 2.5,
                strokeLinecap: `round`,
                "data-heart-anatomy": `septum`,
              }),
              (0, x.jsx)(m, {
                from: { x: 140, y: 87 },
                to: { x: 140, y: 224 },
                variant: `solidNeutral`,
                color: O,
                strokeWidth: 1.5,
              }),
              (0, x.jsxs)(`g`, {
                fill: `none`,
                stroke: E,
                strokeLinecap: `round`,
                strokeLinejoin: `round`,
                children: [
                  (0, x.jsx)(`path`, {
                    d: `M 105 89 C 90 96 82 106 76 116`,
                    strokeWidth: a ? 5 : 3,
                    opacity: a ? 1 : d,
                    "data-conduction-path": `right-atrial-spread`,
                  }),
                  (0, x.jsx)(`path`, {
                    d: `M 107 91 C 119 105 130 124 140 140`,
                    strokeWidth: a ? 5 : 3,
                    opacity: a ? 1 : d,
                    "data-conduction-path": `internodal-pathway`,
                  }),
                  (0, x.jsx)(`path`, {
                    d: `M 109 89 C 140 90 174 100 204 116`,
                    strokeWidth: a ? 5 : 3,
                    opacity: a ? 1 : d,
                    "data-conduction-path": `interatrial-spread`,
                  }),
                  (0, x.jsx)(m, {
                    from: { x: 140, y: 147 },
                    to: { x: 140, y: 160 },
                    variant: `solidAccent`,
                    color: E,
                    strokeWidth: o ? 5 : 3,
                    style: { opacity: o ? 1 : d },
                    "data-conduction-path": `av-delay`,
                  }),
                  (0, x.jsx)(m, {
                    from: { x: 140, y: 160 },
                    to: { x: 140, y: 174 },
                    variant: `solidAccent`,
                    color: E,
                    strokeWidth: s ? 5 : 3,
                    style: { opacity: f },
                    "data-conduction-path": `his-trunk`,
                  }),
                  (0, x.jsx)(`path`, {
                    d: `M 140 174 C 134 185 129 198 125 210`,
                    strokeWidth: s ? 5 : 3,
                    opacity: f,
                    "data-conduction-path": `left-bundle`,
                  }),
                  (0, x.jsx)(`path`, {
                    d: `M 140 174 C 146 185 151 198 155 210`,
                    strokeWidth: s ? 5 : 3,
                    opacity: f,
                    "data-conduction-path": `right-bundle`,
                  }),
                  (0, x.jsx)(`path`, {
                    d: `M 125 210 C 108 200 92 183 80 165`,
                    strokeWidth: s ? 5 : 3,
                    opacity: f,
                    "data-conduction-path": `left-outer-purkinje`,
                  }),
                  (0, x.jsx)(`path`, {
                    d: `M 125 210 C 123 198 120 188 118 178`,
                    strokeWidth: s ? 5 : 3,
                    opacity: f,
                    "data-conduction-path": `left-inner-purkinje`,
                  }),
                  (0, x.jsx)(`path`, {
                    d: `M 155 210 C 157 198 160 188 162 178`,
                    strokeWidth: s ? 5 : 3,
                    opacity: f,
                    "data-conduction-path": `right-inner-purkinje`,
                  }),
                  (0, x.jsx)(`path`, {
                    d: `M 155 210 C 172 200 188 183 200 165`,
                    strokeWidth: s ? 5 : 3,
                    opacity: f,
                    "data-conduction-path": `right-outer-purkinje`,
                  }),
                ],
              }),
              (0, x.jsx)(`circle`, {
                cx: 105,
                cy: 89,
                r: 7,
                fill: i === `atria` ? E : O,
                stroke: E,
                strokeWidth: 3,
                "data-heart-node": `sa-node`,
              }),
              (0, x.jsx)(`circle`, {
                cx: 140,
                cy: 140,
                r: 7,
                fill: o ? E : O,
                stroke: E,
                strokeWidth: 3,
                "data-heart-node": `av-node`,
              }),
              l
                ? (0, x.jsxs)(`g`, {
                    fill: `none`,
                    stroke: D,
                    strokeWidth: 2.5,
                    strokeLinecap: `round`,
                    opacity: 0.9,
                    "data-repolarization": `true`,
                    children: [
                      (0, x.jsx)(`path`, {
                        d: `M 104 154 C 100 166 102 179 110 190`,
                        "data-repolarization-wavefront": `left-outer`,
                      }),
                      (0, x.jsx)(`path`, {
                        d: `M 120 158 C 114 173 115 190 123 201`,
                        "data-repolarization-wavefront": `left-inner`,
                      }),
                      (0, x.jsx)(`path`, {
                        d: `M 160 158 C 166 173 165 190 157 201`,
                        "data-repolarization-wavefront": `right-inner`,
                      }),
                      (0, x.jsx)(`path`, {
                        d: `M 176 154 C 180 166 178 179 170 190`,
                        "data-repolarization-wavefront": `right-outer`,
                      }),
                    ],
                  })
                : null,
            ],
          });
        return t
          ? g
          : (0, x.jsxs)(`div`, {
              className: `text-token-text-primary flex w-full flex-col items-center`,
              "data-heart-diagram": `true`,
              children: [
                (0, x.jsx)(`div`, { className: `h-[152px] w-56`, children: g }),
                (0, x.jsxs)(`div`, {
                  className: `grid w-full grid-cols-2 gap-4 pt-2`,
                  children: [
                    (0, x.jsxs)(`div`, {
                      className: `flex min-w-0 items-start gap-2`,
                      "data-heart-callout": `sa-node`,
                      children: [
                        (0, x.jsx)(`span`, {
                          className: `mt-0.5 size-3 shrink-0 rounded-full`,
                          style: { backgroundColor: E },
                          "aria-hidden": `true`,
                        }),
                        (0, x.jsx)(`span`, {
                          className: `min-w-0 break-words`,
                          children: (0, x.jsx)(`span`, {
                            className: `text-xs`,
                            children: p,
                          }),
                        }),
                      ],
                    }),
                    (0, x.jsxs)(`div`, {
                      className: `flex min-w-0 items-start gap-2`,
                      "data-heart-callout": `av-node`,
                      children: [
                        (0, x.jsx)(`span`, {
                          className: `mt-0.5 size-3 shrink-0 rounded-full border-2`,
                          style: { borderColor: E },
                          "aria-hidden": `true`,
                        }),
                        (0, x.jsx)(`span`, {
                          className: `min-w-0 break-words`,
                          children: (0, x.jsx)(`span`, {
                            className: `text-xs`,
                            children: h,
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            });
      }),
      (P = ({ stage: e, compact: t = !1 }) =>
        (0, x.jsxs)(`svg`, {
          viewBox: `0 0 640 150`,
          className: `h-full w-full`,
          "aria-hidden": `true`,
          "data-ekg-segment": e.id,
          children: [
            (0, x.jsx)(`path`, {
              d: S,
              fill: `none`,
              stroke: C,
              strokeWidth: t ? 7 : 4,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              opacity: 0.55,
              "data-base-trace": `true`,
            }),
            (0, x.jsx)(`path`, {
              d: e.segment,
              fill: `none`,
              stroke: w,
              strokeWidth: t ? 10 : 7,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              "data-active-trace": `true`,
            }),
            t
              ? null
              : (0, x.jsxs)(x.Fragment, {
                  children: [
                    (0, x.jsx)(m, {
                      from: { x: e.point.x, y: 15 },
                      to: { x: e.point.x, y: 138 },
                      variant: `guideDashed`,
                      color: w,
                      strokeWidth: 2,
                      dashArray: `4 5`,
                      opacity: 0.65,
                    }),
                    (0, x.jsx)(`circle`, {
                      cx: e.point.x,
                      cy: e.point.y,
                      r: 6,
                      fill: O,
                      stroke: w,
                      strokeWidth: 3,
                    }),
                    M.map(({ label: e, x: t, y: n }) =>
                      (0, x.jsx)(
                        `text`,
                        {
                          x: t,
                          y: n,
                          className: `text-xs font-semibold`,
                          fill: `var(--text-primary)`,
                          textAnchor: `middle`,
                          children: e,
                        },
                        e,
                      ),
                    ),
                  ],
                }),
          ],
        })),
      (F = ({ values: e }) => {
        "use forget";
        let t = r(),
          { activeStage: n } = _(e);
        return (0, x.jsxs)(u, {
          reserveLines: 2,
          children: [
            (0, x.jsx)(c, { variant: `title`, children: y(n, t) }),
            (0, x.jsx)(c, {
              children: t.formatMessage(
                {
                  id: `learningBlock.ekgParts.caption.stageSummary`,
                  defaultMessage: `{summary}.`,
                },
                { summary: g(n, t) },
              ),
            }),
          ],
        });
      }),
      (I = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { safeValues: o, activeStage: s } = _(e),
          c = y(s, i),
          u = i.formatMessage({
            id: `learningBlock.ekgParts.control.beatStage`,
            defaultMessage: `ECG part`,
          });
        return (0, x.jsx)(l, {
          screenReaderContent: (0, x.jsx)(t, {
            id: `learningBlock.ekgParts.control.description`,
            defaultMessage: `Move through the parts of one simplified normal heartbeat. The highlighted ECG trace and the heart conduction diagram update together.`,
          }),
          children: (0, x.jsx)(`div`, {
            className: `overflow-visible pb-2`,
            children: (0, x.jsx)(f, {
              inputs: [
                {
                  ariaLabel: u,
                  ariaValueText: c,
                  min: b.min,
                  max: b.max,
                  step: b.step,
                  sliderStyle: `stepped`,
                  value: o.stage,
                  onChange: (e) =>
                    n(
                      v({ stage: e }),
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
          }),
        });
      }),
      (L = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { activeStage: i } = _(e),
          a = y(i, n),
          o = g(i, n),
          s = t === `thumbnail`,
          c = n.formatMessage(
            {
              id: `learningBlock.ekgParts.visualizationAriaLabel`,
              defaultMessage: `{stage}: {summary}.`,
            },
            { stage: a, summary: o },
          );
        return s
          ? (0, x.jsxs)(`div`, {
              className: `grid h-full w-full grid-rows-[32px_40px] place-items-center p-1`,
              role: `img`,
              "aria-label": c,
              children: [
                (0, x.jsx)(`div`, {
                  className: `h-8 w-full`,
                  children: (0, x.jsx)(P, { stage: i, compact: !0 }),
                }),
                (0, x.jsx)(`div`, {
                  className: `h-10 w-12`,
                  children: (0, x.jsx)(N, { stage: i, thumbnail: !0 }),
                }),
              ],
            })
          : (0, x.jsxs)(`div`, {
              className: `learning-block-wide-safe-spacing grid h-[332px] max-h-[340px] w-full grid-rows-[80px_196px] place-items-center gap-3 px-6 pt-4 pb-4`,
              role: `img`,
              "aria-label": c,
              "data-ekg-layout": `standard`,
              children: [
                (0, x.jsx)(`div`, {
                  className: `h-20 w-full max-w-[640px]`,
                  "data-ekg-layout-part": `trace`,
                  children: (0, x.jsx)(P, { stage: i }),
                }),
                (0, x.jsx)(`div`, {
                  className: `h-[196px] w-full max-w-sm`,
                  "data-ekg-layout-part": `heart`,
                  children: (0, x.jsx)(N, { stage: i }),
                }),
              ],
            });
      }));
  }))();
}
R();
export {
  F as EkgPartsCaption,
  I as EkgPartsControls,
  L as EkgPartsVisualization,
};
//# sourceMappingURL=visualization-6e5cec73f55b.js.map
