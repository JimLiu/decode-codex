import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { n as f, t as p } from "./learning-block-path-6cee608f096f.js";
import { i as m, n as h, r as g } from "./model-b2437ad8584d.js";
var _, v;
function y() {
  return (y = e(() => {
    ((_ = `_landscape_5b7e3_2`), (v = { landscape: _ }));
  }))();
}
var b, x, S, C, w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (a(),
      t(),
      o(),
      u(),
      f(),
      g(),
      y(),
      (b = r()),
      (x = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (S = `color-mix(in srgb, var(--learning-block-color-yellow) 28%, ${x})`),
      (C = `color-mix(in srgb, var(--learning-block-color-green) 52%, var(--learning-block-color-yellow))`),
      (w = `var(--learning-block-color-green)`),
      (T = x),
      (E = `var(--text-tertiary)`),
      (D = `var(--learning-block-accent, var(--icon-accent))`),
      (O = {
        0: [
          {
            edge: `M57 55 C74 31 134 27 191 35 C239 27 299 40 325 65 C340 82 332 105 320 123 C333 145 331 179 307 195 C271 215 226 206 193 213 C146 218 87 215 58 190 C38 169 46 140 54 120 C39 97 40 73 57 55 Z`,
            core: `M78 68 C95 49 140 50 192 53 C238 47 285 55 303 74 C315 89 302 107 297 124 C310 145 302 171 287 182 C254 197 222 185 191 194 C146 197 104 196 79 180 C66 168 69 144 76 123 C62 102 65 83 78 68 Z`,
          },
        ],
        1: [
          {
            edge: `M57 55 C73 31 135 29 173 36 L168 97 L164 122 L168 210 C129 216 84 211 58 191 C39 173 43 145 53 121 C38 100 42 73 57 55 Z`,
            core: `M78 68 C95 50 132 50 151 53 L148 101 L143 122 L148 191 C119 196 96 191 79 179 C68 165 70 144 77 122 C63 99 67 81 78 68 Z`,
          },
          {
            edge: `M205 36 C246 28 300 39 325 65 C340 81 332 104 319 123 C334 148 328 180 307 195 C276 210 237 203 204 212 L209 144 L215 117 L209 78 Z`,
            core: `M225 54 C251 49 289 56 303 75 C314 89 302 104 295 123 C309 143 301 168 286 181 C266 194 244 186 224 193 L228 148 L236 118 L228 77 Z`,
          },
        ],
        2: [
          {
            edge: `M57 55 C76 32 129 28 168 38 L174 75 L159 107 L112 110 L77 102 C51 97 43 77 57 55 Z`,
            core: `M79 68 C93 54 129 52 151 57 L154 74 L143 91 L108 91 L84 87 C70 84 68 77 79 68 Z`,
          },
          {
            edge: `M212 39 C252 28 306 39 325 66 C337 84 322 105 304 110 L252 108 L213 97 L204 72 Z`,
            core: `M231 56 C258 51 292 55 304 72 C311 83 299 91 287 93 L251 90 L226 84 L222 70 Z`,
          },
          {
            edge: `M60 144 C80 126 129 124 166 138 L175 174 L160 209 C124 216 80 208 58 189 C42 175 45 154 60 144 Z`,
            core: `M80 155 C94 143 129 143 150 152 L155 171 L145 190 C121 197 93 192 78 181 C69 173 71 162 80 155 Z`,
          },
          {
            edge: `M214 139 C249 124 305 128 324 149 C338 166 324 191 302 201 C274 212 241 201 209 210 L201 181 Z`,
            core: `M231 153 C257 143 296 146 306 159 C314 169 303 183 289 187 C267 195 248 184 228 191 L221 178 Z`,
          },
        ],
      }),
      (k = (e, t) =>
        [
          e.formatMessage({
            id: `learningBlock.habitatFragmentation.stage.intact`,
            defaultMessage: `Intact`,
          }),
          e.formatMessage({
            id: `learningBlock.habitatFragmentation.stage.clearing`,
            defaultMessage: `Initial clearing`,
          }),
          e.formatMessage({
            id: `learningBlock.habitatFragmentation.stage.fragmented`,
            defaultMessage: `Fragmented`,
          }),
        ][t]),
      (A = ({ values: e, presentationMode: t }) => {
        let r = n(),
          i = h(e),
          a = t === `thumbnail`,
          o = i.connected
            ? r.formatMessage({
                id: `learningBlock.habitatFragmentation.movement.open`,
                defaultMessage: `Movement possible`,
              })
            : r.formatMessage({
                id: `learningBlock.habitatFragmentation.movement.blocked`,
                defaultMessage: `Movement impeded`,
              }),
          s = r.formatMessage(
            {
              id: `learningBlock.habitatFragmentation.visual.aria`,
              defaultMessage: `{stage} landscape. {patches, plural, one {One habitat patch} other {# habitat patches}} with visible edge and core. {movement}.`,
            },
            { stage: k(r, i.stage), patches: i.patchCount, movement: o },
          );
        return (0, b.jsxs)(`div`, {
          className: `text-token-text-primary mx-auto flex w-full flex-col items-center ${a ? `max-w-[480px]` : `max-w-[620px] gap-2 px-6 pb-6`}`,
          "data-learning-block-wide-width": a ? void 0 : `42rem`,
          role: `img`,
          "aria-label": s,
          children: [
            (0, b.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `block h-auto w-full shrink-0 ${a ? `` : v.landscape}`,
              preserveAspectRatio: a ? `xMidYMid meet` : `none`,
              viewBox: `24 24 336 212`,
              children: [
                (0, b.jsx)(`rect`, {
                  x: `24`,
                  y: `24`,
                  width: `336`,
                  height: `212`,
                  rx: `20`,
                  fill: S,
                }),
                O[i.stage].map((e, t) =>
                  (0, b.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, b.jsx)(`path`, { d: e.edge, fill: C }),
                        (0, b.jsx)(`path`, { d: e.core, fill: w }),
                      ],
                    },
                    t,
                  ),
                ),
                i.stage > 0
                  ? (0, b.jsxs)(b.Fragment, {
                      children: [
                        (0, b.jsx)(`path`, {
                          d: `M188 25 L200 25 L195 101 L188 121 L197 169 L194 236 L183 236 L186 168 L177 122 L184 99 Z`,
                          fill: T,
                          opacity: `0.95`,
                        }),
                        (0, b.jsx)(p, {
                          points: [
                            { x: 190, y: 27 },
                            { x: 186, y: 99 },
                            { x: 182, y: 122 },
                            { x: 190, y: 171 },
                            { x: 189, y: 233 },
                          ],
                          color: E,
                          dashArray: `4 8`,
                          strokeWidth: 1.5,
                          variant: `solidAccent`,
                        }),
                      ],
                    })
                  : null,
                i.stage === 2 && i.corridor
                  ? (0, b.jsxs)(b.Fragment, {
                      children: [
                        (0, b.jsx)(`path`, {
                          d: `M154 87 C178 86 193 78 226 79 L230 98 C201 95 181 102 155 102 Z M147 99 C156 121 155 135 151 153 L132 150 C138 134 140 119 136 101 Z M232 96 C245 121 237 137 230 154 L213 147 C220 133 225 117 216 99 Z`,
                          fill: C,
                        }),
                        (0, b.jsx)(p, {
                          path: `M103 77 C126 78 143 83 156 92 C179 93 201 86 224 88 C248 84 269 78 288 76`,
                          color: D,
                          strokeWidth: 3,
                          variant: `roundedArrowAccent`,
                          endTangent: {
                            from: { x: 269, y: 78 },
                            to: { x: 288, y: 76 },
                          },
                        }),
                      ],
                    })
                  : i.connected
                    ? (0, b.jsx)(p, {
                        path: `M100 97 C137 83 164 80 193 96 C226 113 254 106 286 92`,
                        color: D,
                        strokeWidth: 3,
                        variant: `roundedArrowAccent`,
                        endTangent: {
                          from: { x: 266, y: 102 },
                          to: { x: 286, y: 92 },
                        },
                      })
                    : (0, b.jsxs)(b.Fragment, {
                        children: [
                          (0, b.jsx)(p, {
                            points: [
                              { x: 105, y: i.stage === 1 ? 124 : 117 },
                              { x: 165, y: i.stage === 1 ? 124 : 117 },
                            ],
                            color: D,
                            dashArray: `5 5`,
                            strokeWidth: 3,
                            variant: `roundedArrowAccent`,
                          }),
                          (0, b.jsx)(`path`, {
                            d: `M171 ${i.stage === 1 ? 115 : 108} l12 18 m0 -18 l-12 18`,
                            stroke: D,
                            strokeWidth: `3`,
                            strokeLinecap: `round`,
                          }),
                        ],
                      }),
              ],
            }),
            a
              ? null
              : (0, b.jsxs)(`div`, {
                  className: `flex w-full flex-col items-center gap-1 text-center text-xs`,
                  children: [
                    (0, b.jsxs)(`div`, {
                      className: `text-token-text-primary flex w-full flex-wrap items-center justify-center gap-x-3 gap-y-1`,
                      children: [
                        (0, b.jsxs)(`span`, {
                          className: `inline-flex items-center gap-1`,
                          children: [
                            (0, b.jsx)(`span`, {
                              className: `h-2.5 w-2.5 rounded-full`,
                              style: { background: w },
                            }),
                            r.formatMessage({
                              id: `learningBlock.habitatFragmentation.legend.core`,
                              defaultMessage: `Core`,
                            }),
                          ],
                        }),
                        (0, b.jsxs)(`span`, {
                          className: `inline-flex items-center gap-1`,
                          children: [
                            (0, b.jsx)(`span`, {
                              className: `h-2.5 w-2.5 rounded-full`,
                              style: { background: C },
                            }),
                            r.formatMessage({
                              id: `learningBlock.habitatFragmentation.legend.edge`,
                              defaultMessage: `Edge`,
                            }),
                          ],
                        }),
                        (0, b.jsxs)(`span`, {
                          className: `inline-flex items-center gap-1`,
                          children: [
                            (0, b.jsx)(`span`, {
                              className: `h-2.5 w-2.5 rounded-full`,
                              style: { background: S },
                            }),
                            r.formatMessage({
                              id: `learningBlock.habitatFragmentation.legend.matrix`,
                              defaultMessage: `Cleared matrix`,
                            }),
                          ],
                        }),
                      ],
                    }),
                    (0, b.jsxs)(`span`, {
                      className: `text-token-text-secondary inline-flex items-center gap-1 font-semibold`,
                      children: [
                        (0, b.jsx)(`span`, {
                          "aria-hidden": `true`,
                          className: `inline-block w-5 border-t-2 ${i.connected ? `` : `border-dashed`}`,
                          style: { borderColor: D },
                        }),
                        o,
                      ],
                    }),
                  ],
                }),
          ],
        });
      }),
      (j = ({ values: e, setValues: t }) => {
        let r = n(),
          a = m(e),
          o = r.formatMessage({
            id: `learningBlock.habitatFragmentation.control.disconnected`,
            defaultMessage: `Disconnected`,
          }),
          s = r.formatMessage({
            id: `learningBlock.habitatFragmentation.control.connected`,
            defaultMessage: `Corridor connected`,
          }),
          l = r.formatMessage({
            id: `learningBlock.habitatFragmentation.control.connectedShort`,
            defaultMessage: `Corridor`,
          }),
          u = r.formatMessage({
            id: `learningBlock.habitatFragmentation.control.stageVisible`,
            defaultMessage: `Habitat`,
          });
        return (0, b.jsx)(c, {
          children: (0, b.jsx)(d, {
            inputs: [
              {
                min: 0,
                max: 2,
                step: 1,
                value: a.stage,
                sliderStyle: `stepped`,
                showValueInput: !1,
                ariaLabel: u,
                ariaValueText: k(r, a.stage),
                onChange: (e) =>
                  t(
                    (t) => m({ ...t, stage: e }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 1,
                step: 1,
                value: +!!a.corridor,
                options: [
                  { value: 0, label: o },
                  { value: 1, label: l, ariaLabel: s },
                ],
                ariaLabel: r.formatMessage({
                  id: `learningBlock.habitatFragmentation.control.corridor`,
                  defaultMessage: `Patch connectivity`,
                }),
                ariaValueText: a.corridor ? s : o,
                onChange: (e) =>
                  t(
                    (t) =>
                      m({
                        ...t,
                        corridor: e === 1,
                        stage: e === 1 ? 2 : t.stage,
                      }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (M = ({ values: e }) => {
        let t = n(),
          r = m(e),
          i =
            r.stage === 0
              ? t.formatMessage({
                  id: `learningBlock.habitatFragmentation.caption.intact`,
                  defaultMessage: `Intact: one large patch keeps a broad core and allows movement`,
                })
              : r.stage === 1
                ? t.formatMessage({
                    id: `learningBlock.habitatFragmentation.caption.clearing`,
                    defaultMessage: `Initial clearing: a road splits the patch, exposing more edge and impeding movement`,
                  })
                : r.corridor
                  ? t.formatMessage({
                      id: `learningBlock.habitatFragmentation.caption.connected`,
                      defaultMessage: `Corridor: movement can reconnect; smaller cores and exposed edges remain`,
                    })
                  : t.formatMessage({
                      id: `learningBlock.habitatFragmentation.caption.fragmented`,
                      defaultMessage: `Fragmented: small isolated patches have more edge, less core, and limited movement`,
                    });
        return (0, b.jsx)(l, {
          reserveLines: 2,
          children: (0, b.jsx)(s, { content: i }),
        });
      }));
  }))();
}
N();
export {
  M as HabitatFragmentationCaption,
  j as HabitatFragmentationControls,
  A as HabitatFragmentationVisualization,
};
//# sourceMappingURL=visualization-f7ed60be8bf6.js.map
