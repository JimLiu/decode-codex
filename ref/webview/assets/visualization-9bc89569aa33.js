import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { o as c, r as l } from "./input-selector-0899bf1ff342.js";
import { n as u, r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { o as p, u as m } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as h, t as g } from "./learning-block-path-6cee608f096f.js";
var _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (t(),
      i(),
      c(),
      d(),
      m(),
      h(),
      (_ = r()),
      (v = [`sand and water`, `salt solution`, `sand and salt solution`]),
      (y = (e) => {
        let t = v.includes(e.mixture) ? e.mixture : `sand and water`,
          n = Number.isFinite(e.stage) ? e.stage : 1;
        return {
          mixture: t,
          stage: Math.min(2, Math.max(0, Math.round(n))),
          hasSand: t !== `salt solution`,
          hasSalt: t !== `sand and water`,
        };
      }),
      (b = `var(--learning-block-color-secondary)`),
      (x = `var(--learning-block-color-primary)`),
      (S = `var(--learning-block-color-companion)`),
      (C = `var(--text-secondary)`),
      (w = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (T = [
        [105, 168],
        [124, 170],
        [143, 169],
        [162, 171],
        [181, 169],
        [111, 187],
        [130, 189],
        [149, 188],
        [168, 190],
        [185, 187],
      ]),
      (E = [
        [242, 126],
        [289, 132],
        [339, 148],
      ]),
      (D = [
        [112, 197],
        [134, 200],
        [156, 198],
        [178, 201],
      ]),
      (O = [
        [366, 171],
        [382, 171],
        [398, 171],
        [414, 171],
        [374, 184],
        [390, 184],
        [406, 184],
        [382, 197],
        [394, 197],
        [406, 197],
      ]),
      (k = ({ count: e, positions: t, radius: n = 4.5 }) =>
        (0, _.jsx)(_.Fragment, {
          children: t
            .slice(0, e)
            .map(([e, t], r) =>
              (0, _.jsx)(
                `circle`,
                { cx: e, cy: t, r: n, fill: b },
                `${e}-${t}-${r}`,
              ),
            ),
        })),
      (A = ({ children: e, className: t, pointerSide: n, style: r }) =>
        (0, _.jsx)(p, {
          className: `pointer-events-none absolute ${t}`,
          contentClassName: `text-token-text-primary text-xs font-semibold`,
          fill: `var(--bg-primary)`,
          paddingX: 5,
          pointerSide: n,
          stroke: `var(--border-light)`,
          strokeWidth: 1,
          style: r,
          children: e,
        })),
      (j = ({ values: e, presentationMode: t = `standard` }) => {
        let r = n(),
          i = y(e),
          a = t === `thumbnail`,
          o = i.stage === 0 ? 145 : 176,
          s = i.stage === 1 ? 289 : 260,
          c = i.hasSand ? (i.stage === 0 ? 10 : i.stage === 1 ? 4 : 0) : 0,
          l = i.hasSand && i.stage === 1 ? 3 : 0,
          u = i.hasSand ? (i.stage === 1 ? 3 : i.stage === 2 ? 10 : 0) : 0,
          d = r.formatMessage({
            id: `learningBlock.filtration.source`,
            defaultMessage: `Starting mixture`,
          }),
          f = r.formatMessage({
            id: `learningBlock.filtration.paper`,
            defaultMessage: `Filter paper`,
          }),
          p = r.formatMessage({
            id: `learningBlock.filtration.residue`,
            defaultMessage: `Residue`,
          }),
          m = r.formatMessage({
            id: `learningBlock.filtration.filtrate`,
            defaultMessage: `Filtrate`,
          }),
          h = r.formatMessage({
            id: `learningBlock.filtration.sandKey`,
            defaultMessage: `Suspended sand`,
          }),
          v = r.formatMessage({
            id: `learningBlock.filtration.saltKey`,
            defaultMessage: `Dissolved salt`,
          }),
          j =
            i.mixture === `sand and water`
              ? i.stage === 0
                ? r.formatMessage({
                    id: `learningBlock.filtration.ariaSandBefore`,
                    defaultMessage: `Before filtering: sand is suspended in water in the beaker; the receiving flask is empty.`,
                  })
                : i.stage === 1
                  ? r.formatMessage({
                      id: `learningBlock.filtration.ariaSandFiltering`,
                      defaultMessage: `Filtering sand and water: sand moves onto the filter paper as residue while water passes into the flask as filtrate.`,
                    })
                  : r.formatMessage({
                      id: `learningBlock.filtration.ariaSandAfter`,
                      defaultMessage: `After filtering sand and water: sand remains on the paper as residue and water is collected in the flask as filtrate.`,
                    })
              : i.mixture === `salt solution`
                ? i.stage === 0
                  ? r.formatMessage({
                      id: `learningBlock.filtration.ariaSaltBefore`,
                      defaultMessage: `Before filtering: salt is dissolved in water in the beaker; there are no suspended particles and the receiving flask is empty.`,
                    })
                  : i.stage === 1
                    ? r.formatMessage({
                        id: `learningBlock.filtration.ariaSaltFiltering`,
                        defaultMessage: `Filtering salt solution: dissolved salt travels with the water through the paper into the flask; no residue forms.`,
                      })
                    : r.formatMessage({
                        id: `learningBlock.filtration.ariaSaltAfter`,
                        defaultMessage: `Filtering is complete: no residue forms and the filtrate in the flask is still salt solution.`,
                      })
                : i.stage === 0
                  ? r.formatMessage({
                      id: `learningBlock.filtration.ariaBothBefore`,
                      defaultMessage: `Before filtering: sand is suspended in salt solution in the beaker; the receiving flask is empty.`,
                    })
                  : i.stage === 1
                    ? r.formatMessage({
                        id: `learningBlock.filtration.ariaBothFiltering`,
                        defaultMessage: `Filtering sand in salt solution: sand moves onto the paper as residue while water and dissolved salt pass into the flask as filtrate.`,
                      })
                    : r.formatMessage({
                        id: `learningBlock.filtration.ariaBothAfter`,
                        defaultMessage: `After filtering sand in salt solution: sand remains on the paper as residue and the filtrate in the flask is still salt solution.`,
                      });
        return a
          ? (0, _.jsx)(`div`, {
              role: `img`,
              "aria-label": j,
              className: `text-token-text-primary flex h-[132px] w-full items-center justify-center p-2`,
              children: (0, _.jsxs)(`svg`, {
                "aria-hidden": `true`,
                className: `h-full w-full`,
                viewBox: `220 95 330 260`,
                preserveAspectRatio: `xMidYMid meet`,
                children: [
                  (0, _.jsx)(`defs`, {
                    children: (0, _.jsx)(`clipPath`, {
                      id: `filtration-thumbnail-flask`,
                      children: (0, _.jsx)(`path`, {
                        d: `M 369 214 L 417 214 L 417 249 L 501 320 Q 512 340 493 342 L 295 342 Q 276 340 287 320 L 369 249 Z`,
                      }),
                    }),
                  }),
                  (0, _.jsx)(`path`, {
                    d: `M 274 121 L 489 121 L 403 218 Q 394 228 385 218 Z`,
                    fill: `var(--learning-block-accent-surface)`,
                  }),
                  (0, _.jsx)(g, {
                    path: `M 264 116 L 499 116 L 409 218 L 409 246 M 377 246 L 377 218 L 264 116`,
                    variant: `solidNeutral`,
                    color: C,
                    strokeWidth: 5,
                  }),
                  (0, _.jsx)(g, {
                    path: `M 284 122 L 393 218 L 480 122`,
                    variant: `guideDashed`,
                    color: w,
                    strokeWidth: 3,
                    dashArray: `7 5`,
                  }),
                  i.hasSand && i.stage > 0
                    ? (0, _.jsx)(k, {
                        count: i.stage === 1 ? 3 : 6,
                        positions: [
                          [364, 182],
                          [383, 182],
                          [402, 182],
                          [373, 201],
                          [392, 201],
                          [411, 201],
                        ],
                        radius: 7,
                      })
                    : null,
                  i.stage > 0
                    ? (0, _.jsxs)(_.Fragment, {
                        children: [
                          (0, _.jsx)(`path`, {
                            d: `M 274 ${i.stage === 1 ? 303 : 272} L 515 ${i.stage === 1 ? 303 : 272} L 515 350 L 274 350 Z`,
                            fill: `var(--learning-block-accent-surface)`,
                            clipPath: `url(#filtration-thumbnail-flask)`,
                          }),
                          i.hasSalt
                            ? (0, _.jsx)(`path`, {
                                d: `M 274 ${i.stage === 1 ? 303 : 272} L 515 ${i.stage === 1 ? 303 : 272} L 515 350 L 274 350 Z`,
                                fill: S,
                                opacity: `0.18`,
                                clipPath: `url(#filtration-thumbnail-flask)`,
                              })
                            : null,
                        ],
                      })
                    : null,
                  (0, _.jsx)(g, {
                    path: `M 368 218 L 368 249 L 287 320 Q 276 340 295 342 L 493 342 Q 512 340 501 320 L 418 249 L 418 218`,
                    variant: `solidNeutral`,
                    color: C,
                    strokeWidth: 5,
                  }),
                ],
              }),
            })
          : (0, _.jsx)(`div`, {
              role: `img`,
              "aria-label": j,
              "data-learning-block-time-loop": ``,
              className: `text-token-text-primary flex h-[320px] w-full items-center justify-center px-6 pb-4 max-sm:h-[270px] max-sm:pb-6`,
              children: (0, _.jsxs)(`div`, {
                className: `relative h-full w-full max-w-[700px]`,
                children: [
                  (0, _.jsxs)(`svg`, {
                    "aria-hidden": `true`,
                    className: `h-full w-full`,
                    viewBox: `65 96 450 252`,
                    preserveAspectRatio: `xMidYMid meet`,
                    children: [
                      (0, _.jsxs)(`defs`, {
                        children: [
                          (0, _.jsx)(`clipPath`, {
                            id: `filtration-source-clip`,
                            children: (0, _.jsx)(`path`, {
                              d: `M 84 112 L 204 112 L 196 209 Q 194 224 181 226 L 105 226 Q 91 223 91 210 Z`,
                            }),
                          }),
                          (0, _.jsx)(`clipPath`, {
                            id: `filtration-flask-clip`,
                            children: (0, _.jsx)(`path`, {
                              d: `M 374 210 L 414 210 L 414 250 L 493 320 Q 503 338 486 340 L 305 340 Q 288 338 298 320 L 374 250 Z`,
                            }),
                          }),
                        ],
                      }),
                      i.stage < 2
                        ? (0, _.jsxs)(_.Fragment, {
                            children: [
                              (0, _.jsx)(`path`, {
                                d: `M 76 ${o} Q 144 ${o - 4} 211 ${o} L 211 234 L 76 234 Z`,
                                fill: `var(--learning-block-accent-surface)`,
                                clipPath: `url(#filtration-source-clip)`,
                              }),
                              i.hasSalt
                                ? (0, _.jsxs)(_.Fragment, {
                                    children: [
                                      (0, _.jsx)(`path`, {
                                        d: `M 76 ${o} Q 144 ${o - 4} 211 ${o} L 211 234 L 76 234 Z`,
                                        fill: S,
                                        opacity: `0.13`,
                                        clipPath: `url(#filtration-source-clip)`,
                                      }),
                                      (0, _.jsx)(g, {
                                        path: `M 100 ${o + 20} Q 144 ${o + 16} 188 ${o + 20}`,
                                        variant: `guideDashed`,
                                        color: S,
                                        strokeWidth: 2,
                                        dashArray: `12 7`,
                                      }),
                                    ],
                                  })
                                : null,
                              (0, _.jsx)(`path`, {
                                d: `M 91 ${o} Q 144 ${o - 4} 197 ${o}`,
                                stroke: x,
                                strokeWidth: `2.5`,
                                fill: `none`,
                                opacity: `0.75`,
                              }),
                            ],
                          })
                        : null,
                      (0, _.jsx)(k, {
                        count: c,
                        positions: i.stage === 1 ? D : T,
                      }),
                      (0, _.jsx)(g, {
                        path: `M 77 108 L 91 108 L 91 209 Q 92 223 105 226 L 181 226 Q 195 223 196 209 L 204 112 L 216 112`,
                        variant: `solidNeutral`,
                        color: C,
                        strokeWidth: 2.8,
                      }),
                      i.stage === 1
                        ? (0, _.jsxs)(_.Fragment, {
                            children: [
                              (0, _.jsx)(g, {
                                path: `M 204 119 C 226 123 250 125 277 129 C 317 135 344 144 372 164`,
                                variant: `roundedArrowAccent`,
                                color: x,
                                strokeWidth: 5,
                                endTangent: {
                                  from: { x: 348, y: 146 },
                                  to: { x: 372, y: 164 },
                                },
                              }),
                              i.hasSalt
                                ? (0, _.jsx)(g, {
                                    path: `M 212 124 C 235 128 251 130 277 133 C 311 138 335 146 358 159`,
                                    variant: `guideDashed`,
                                    color: S,
                                    strokeWidth: 2,
                                    dashArray: `11 7`,
                                  })
                                : null,
                              (0, _.jsx)(k, { count: l, positions: E }),
                            ],
                          })
                        : null,
                      (0, _.jsx)(`path`, {
                        d: `M 275 122 L 483 122 L 402 211 Q 394 220 386 211 Z`,
                        fill: `var(--learning-block-accent-surface)`,
                        opacity: `0.9`,
                      }),
                      (0, _.jsx)(g, {
                        path: `M 265 117 L 493 117 L 410 212 L 410 241 M 378 241 L 378 212 L 265 117`,
                        variant: `solidNeutral`,
                        color: C,
                        strokeWidth: 3.2,
                      }),
                      (0, _.jsx)(g, {
                        path: `M 278 123 L 394 212 L 481 123 M 313 123 L 394 196 L 450 123`,
                        variant: `guideDashed`,
                        color: w,
                        strokeWidth: 1.8,
                        dashArray: `4 4`,
                      }),
                      (0, _.jsx)(k, { count: u, positions: O }),
                      i.stage === 1
                        ? (0, _.jsxs)(_.Fragment, {
                            children: [
                              (0, _.jsx)(g, {
                                path: `M 394 212 L 394 267`,
                                variant: `roundedArrowAccent`,
                                color: x,
                                strokeWidth: 4.5,
                                endTangent: {
                                  from: { x: 394, y: 252 },
                                  to: { x: 394, y: 267 },
                                },
                              }),
                              i.hasSalt
                                ? (0, _.jsx)(g, {
                                    path: `M 397 217 L 397 256`,
                                    variant: `guideDashed`,
                                    color: S,
                                    strokeWidth: 2,
                                    dashArray: `8 6`,
                                  })
                                : null,
                            ],
                          })
                        : null,
                      i.stage > 0
                        ? (0, _.jsxs)(_.Fragment, {
                            children: [
                              (0, _.jsx)(`path`, {
                                d: `M 284 ${s} Q 394 ${s - 4} 507 ${s} L 507 348 L 284 348 Z`,
                                fill: `var(--learning-block-accent-surface)`,
                                clipPath: `url(#filtration-flask-clip)`,
                              }),
                              i.hasSalt
                                ? (0, _.jsxs)(_.Fragment, {
                                    children: [
                                      (0, _.jsx)(`path`, {
                                        d: `M 284 ${s} Q 394 ${s - 4} 507 ${s} L 507 348 L 284 348 Z`,
                                        fill: S,
                                        opacity: `0.13`,
                                        clipPath: `url(#filtration-flask-clip)`,
                                      }),
                                      (0, _.jsx)(`path`, {
                                        d: `M 303 ${s + 21} Q 394 ${s + 17} 487 ${s + 21}`,
                                        fill: `none`,
                                        stroke: S,
                                        strokeDasharray: `12 7`,
                                        strokeLinecap: `round`,
                                        strokeWidth: `2`,
                                        clipPath: `url(#filtration-flask-clip)`,
                                      }),
                                    ],
                                  })
                                : null,
                              (0, _.jsx)(`path`, {
                                d: `M 284 ${s} Q 394 ${s - 4} 507 ${s}`,
                                stroke: x,
                                strokeWidth: `2.5`,
                                fill: `none`,
                                opacity: `0.75`,
                                clipPath: `url(#filtration-flask-clip)`,
                              }),
                            ],
                          })
                        : null,
                      (0, _.jsx)(g, {
                        path: `M 374 212 L 374 250 L 298 320 Q 288 338 305 340 L 486 340 Q 503 338 493 320 L 414 250 L 414 212`,
                        variant: `solidNeutral`,
                        color: C,
                        strokeWidth: 3.2,
                      }),
                    ],
                  }),
                  (0, _.jsx)(A, {
                    className: `top-0 left-0`,
                    pointerSide: `bottom`,
                    style: { left: `max(0px, calc((100% - 380px) * 0.18))` },
                    children: d,
                  }),
                  (0, _.jsx)(A, {
                    className: `top-0 right-0`,
                    pointerSide: `bottom`,
                    style: { right: `max(0px, calc((100% - 380px) * 0.26))` },
                    children: f,
                  }),
                  i.hasSand && i.stage > 0
                    ? (0, _.jsx)(A, {
                        className: ``,
                        pointerSide: `bottom`,
                        style: {
                          right: `max(5%, calc((100% - 380px) * 0.26))`,
                          top: `28%`,
                        },
                        children: p,
                      })
                    : null,
                  i.stage > 0
                    ? (0, _.jsx)(A, {
                        className: `right-0 bottom-0`,
                        pointerSide: `top`,
                        style: {
                          right: `max(0px, calc((100% - 380px) * 0.26))`,
                        },
                        children: m,
                      })
                    : null,
                  (0, _.jsxs)(`div`, {
                    className: `absolute bottom-0 left-0 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs`,
                    style: { maxWidth: `58%` },
                    children: [
                      i.hasSand
                        ? (0, _.jsxs)(`span`, {
                            className: `text-token-text-secondary inline-flex items-center gap-1.5`,
                            children: [
                              (0, _.jsx)(`span`, {
                                className: `inline-block size-2 rounded-full`,
                                style: { background: b },
                              }),
                              h,
                            ],
                          })
                        : null,
                      i.hasSalt
                        ? (0, _.jsxs)(`span`, {
                            className: `text-token-text-secondary inline-flex items-center gap-1.5`,
                            children: [
                              (0, _.jsx)(`span`, {
                                className: `inline-block h-0.5 w-4 rounded-full`,
                                style: { background: S },
                              }),
                              v,
                            ],
                          })
                        : null,
                    ],
                  }),
                ],
              }),
            });
      }),
      (M = ({ values: e, setValues: t }) => {
        let r = n(),
          i = y(e),
          a = l([
            {
              value: 0,
              label: r.formatMessage({
                id: `learningBlock.filtration.sandWater`,
                defaultMessage: `Sand + water`,
              }),
            },
            {
              value: 1,
              label: r.formatMessage({
                id: `learningBlock.filtration.saltSolution`,
                defaultMessage: `Salt solution`,
              }),
            },
            {
              value: 2,
              label: r.formatMessage({
                id: `learningBlock.filtration.sandSalt`,
                defaultMessage: `Sand + salt solution`,
              }),
            },
          ]),
          s = [
            r.formatMessage({
              id: `learningBlock.filtration.before`,
              defaultMessage: `Before filtering`,
            }),
            r.formatMessage({
              id: `learningBlock.filtration.filtering`,
              defaultMessage: `Filtering`,
            }),
            r.formatMessage({
              id: `learningBlock.filtration.after`,
              defaultMessage: `After filtering`,
            }),
          ];
        return (0, _.jsx)(o, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.filtration.instructions`,
            defaultMessage: `Choose a starting mixture, then use the three-step slider to follow filtration.`,
          }),
          children: (0, _.jsx)(f, {
            inputs: [
              u(`mixture`, { variable: ``, min: 0, max: 2, step: 1 }, e, t, {
                value: v.indexOf(i.mixture),
                mapValue: (e) => v[e] ?? `sand and water`,
                options: a,
                optionLabelFormat: `text`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.filtration.mixtureControl`,
                  defaultMessage: `Starting mixture`,
                }),
              }),
              u(`stage`, { variable: ``, min: 0, max: 2, step: 1 }, e, t, {
                value: i.stage,
                sliderStyle: `stepped`,
                showValueInput: !1,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.filtration.stageControl`,
                  defaultMessage: `Filtration stage`,
                }),
                ariaValueText: s[i.stage],
              }),
            ],
          }),
        });
      }),
      (N = ({ values: e }) => {
        let t = n(),
          r = y(e),
          i =
            r.stage === 0
              ? t.formatMessage({
                  id: `learningBlock.filtration.captionStartTitle`,
                  defaultMessage: `Starting mixture`,
                })
              : r.stage === 1
                ? t.formatMessage({
                    id: `learningBlock.filtration.captionFilteringTitle`,
                    defaultMessage: `Filtering`,
                  })
                : r.hasSand
                  ? t.formatMessage({
                      id: `learningBlock.filtration.captionSeparatedTitle`,
                      defaultMessage: `Separated`,
                    })
                  : t.formatMessage({
                      id: `learningBlock.filtration.captionCompleteTitle`,
                      defaultMessage: `Filtering complete`,
                    }),
          o;
        return (
          (o =
            r.stage === 0
              ? r.hasSand
                ? r.hasSalt
                  ? t.formatMessage({
                      id: `learningBlock.filtration.startBoth`,
                      defaultMessage: `Sand is suspended; salt is dissolved in the water.`,
                    })
                  : t.formatMessage({
                      id: `learningBlock.filtration.startSand`,
                      defaultMessage: `Sand particles are suspended in the water.`,
                    })
                : t.formatMessage({
                    id: `learningBlock.filtration.startSalt`,
                    defaultMessage: `Salt is dissolved; no particles are suspended.`,
                  })
              : r.stage === 1
                ? r.hasSand
                  ? r.hasSalt
                    ? t.formatMessage({
                        id: `learningBlock.filtration.filterBoth`,
                        defaultMessage: `Paper retains sand; salt solution passes through.`,
                      })
                    : t.formatMessage({
                        id: `learningBlock.filtration.filterSand`,
                        defaultMessage: `Paper retains sand as residue; water passes through.`,
                      })
                  : t.formatMessage({
                      id: `learningBlock.filtration.filterSalt`,
                      defaultMessage: `Salt solution passes through; no residue forms.`,
                    })
                : r.hasSand
                  ? r.hasSalt
                    ? t.formatMessage({
                        id: `learningBlock.filtration.endBoth`,
                        defaultMessage: `Sand is the residue; the filtrate is salt solution.`,
                      })
                    : t.formatMessage({
                        id: `learningBlock.filtration.endSand`,
                        defaultMessage: `Sand is the residue; water is the filtrate.`,
                      })
                  : t.formatMessage({
                      id: `learningBlock.filtration.endSalt`,
                      defaultMessage: `No residue forms; the filtrate is still salt solution.`,
                    })),
          (0, _.jsxs)(s, {
            reserveLines: 3,
            children: [
              (0, _.jsx)(a, { variant: `title`, children: i }),
              (0, _.jsx)(a, { children: o }),
            ],
          })
        );
      }));
  }))();
}
P();
export { N as Caption, M as Controls, j as Visualization };
//# sourceMappingURL=visualization-9bc89569aa33.js.map
