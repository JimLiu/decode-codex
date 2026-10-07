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
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { o as h, u as g } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as _, t as v } from "./learning-block-path-6cee608f096f.js";
var y, b, x, S, C;
function w() {
  return (w = e(() => {
    ((y = [
      `complete leached profile`,
      `developed profile without E`,
      `young profile`,
    ]),
      (b = [`O`, `A`, `E`, `B`, `C`, `R`]),
      (x = {
        "complete leached profile": [
          { horizon: `O`, thickness: 7 },
          { horizon: `A`, thickness: 19 },
          { horizon: `E`, thickness: 14 },
          { horizon: `B`, thickness: 25 },
          { horizon: `C`, thickness: 22 },
          { horizon: `R`, thickness: 13 },
        ],
        "developed profile without E": [
          { horizon: `O`, thickness: 7 },
          { horizon: `A`, thickness: 23 },
          { horizon: `B`, thickness: 31 },
          { horizon: `C`, thickness: 25 },
          { horizon: `R`, thickness: 14 },
        ],
        "young profile": [
          { horizon: `A`, thickness: 18 },
          { horizon: `C`, thickness: 57 },
          { horizon: `R`, thickness: 25 },
        ],
      }),
      (S = (e) => y.some((t) => t === e)),
      (C = (e) => {
        let t = S(e.initial_profile) ? e.initial_profile : y[0],
          n = Number.isFinite(e.selectedHorizon)
            ? Math.max(0, Math.min(b.length - 1, Math.round(e.selectedHorizon)))
            : 1,
          r = b[n],
          i = 0,
          a = x[t].map((e) => {
            let t = i;
            return ((i += e.thickness), { ...e, startDepth: t, endDepth: i });
          }),
          o = a.some((e) => e.horizon === r),
          s = o
            ? void 0
            : a
                .filter((e) => b.indexOf(e.horizon) < n)
                .reduce((e, t) => e + t.thickness, 0),
          c = a.some((e) => e.horizon === `E`),
          l = a.some((e) => e.horizon === `B`);
        return {
          profile: t,
          selectedHorizon: r,
          selectedIndex: n,
          layers: a,
          present: o,
          absentDepth: s,
          showTransfer: o && c && l && (r === `E` || r === `B`),
        };
      }));
  }))();
}
var T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      g(),
      _(),
      w(),
      (T = i()),
      (E = {
        O: `color-mix(in srgb, var(--orange-800) 84%, var(--bg-primary))`,
        A: `color-mix(in srgb, var(--orange-700) 56%, var(--bg-primary))`,
        E: `color-mix(in srgb, var(--yellow-300) 24%, var(--bg-primary))`,
        B: `color-mix(in srgb, var(--orange-500) 46%, var(--bg-primary))`,
        C: `color-mix(in srgb, var(--orange-300) 26%, var(--bg-primary))`,
        R: `color-mix(in srgb, var(--text-secondary) 35%, var(--bg-primary))`,
      }),
      (D = (e, t) => {
        switch (t) {
          case `O`:
            return e.formatMessage({
              id: `learningBlock.soilHorizons.layer.organic`,
              defaultMessage: `Organic`,
            });
          case `A`:
            return e.formatMessage({
              id: `learningBlock.soilHorizons.layer.topsoil`,
              defaultMessage: `Topsoil`,
            });
          case `E`:
            return e.formatMessage({
              id: `learningBlock.soilHorizons.layer.leached`,
              defaultMessage: `Leached`,
            });
          case `B`:
            return e.formatMessage({
              id: `learningBlock.soilHorizons.layer.subsoil`,
              defaultMessage: `Subsoil`,
            });
          case `C`:
            return e.formatMessage({
              id: `learningBlock.soilHorizons.layer.parentMaterial`,
              defaultMessage: `Parent material`,
            });
          case `R`:
            return e.formatMessage({
              id: `learningBlock.soilHorizons.layer.bedrock`,
              defaultMessage: `Bedrock`,
            });
        }
      }),
      (O = (e, t) => {
        switch (t) {
          case `complete leached profile`:
            return e.formatMessage({
              id: `learningBlock.soilHorizons.profile.complete`,
              defaultMessage: `Complete leached profile`,
            });
          case `developed profile without E`:
            return e.formatMessage({
              id: `learningBlock.soilHorizons.profile.developed`,
              defaultMessage: `Developed profile without E`,
            });
          case `young profile`:
            return e.formatMessage({
              id: `learningBlock.soilHorizons.profile.young`,
              defaultMessage: `Young profile`,
            });
        }
      }),
      (k = (e, t) => {
        switch (t) {
          case `complete leached profile`:
            return e.formatMessage({
              id: `learningBlock.soilHorizons.profileOption.complete`,
              defaultMessage: `Leached + E`,
            });
          case `developed profile without E`:
            return e.formatMessage({
              id: `learningBlock.soilHorizons.profileOption.developed`,
              defaultMessage: `No E soil`,
            });
          case `young profile`:
            return e.formatMessage({
              id: `learningBlock.soilHorizons.profileOption.young`,
              defaultMessage: `Young`,
            });
        }
      }),
      (A = (e, t) => {
        if (!t.present)
          return e.formatMessage(
            {
              id: `learningBlock.soilHorizons.caption.absent`,
              defaultMessage: `{horizon} is absent here; the remaining soil layers keep their order`,
            },
            { horizon: t.selectedHorizon },
          );
        switch (t.selectedHorizon) {
          case `O`:
            return e.formatMessage({
              id: `learningBlock.soilHorizons.caption.o`,
              defaultMessage: `O is the thin organic surface of leaf litter and decomposing material`,
            });
          case `A`:
            return e.formatMessage({
              id: `learningBlock.soilHorizons.caption.a`,
              defaultMessage: `A is mineral topsoil enriched with organic matter and roots`,
            });
          case `E`:
            return e.formatMessage({
              id: `learningBlock.soilHorizons.caption.e`,
              defaultMessage: `E loses clay, iron, aluminum, or organic matter as water moves down`,
            });
          case `B`:
            return t.showTransfer
              ? e.formatMessage({
                  id: `learningBlock.soilHorizons.caption.bWithE`,
                  defaultMessage: `B can receive material leached from E and develop subsoil structure`,
                })
              : e.formatMessage({
                  id: `learningBlock.soilHorizons.caption.b`,
                  defaultMessage: `B is developed mineral subsoil that can accumulate transported material`,
                });
          case `C`:
            return e.formatMessage({
              id: `learningBlock.soilHorizons.caption.c`,
              defaultMessage: `C is weathered parent material with rock fragments, not solid bedrock`,
            });
          case `R`:
            return e.formatMessage({
              id: `learningBlock.soilHorizons.caption.r`,
              defaultMessage: `R is hard, continuous bedrock beneath the weathered parent material`,
            });
        }
      }),
      (j = ({ analysis: e }) => {
        let t = e.layers.find((e) => e.horizon === `A`),
          n = e.layers.find((e) => e.horizon === `C`),
          r = e.layers.find((e) => e.horizon === `R`),
          i = e.layers.find((e) => e.horizon === `E`),
          a = t ? t.endDepth - Math.min(2, t.thickness * 0.1) : 0,
          o = t ? t.startDepth + t.thickness * 0.62 : a,
          s = n ? n.startDepth + n.thickness * 0.2 : 0,
          c = n ? n.startDepth + n.thickness * 0.45 : 0,
          l = n ? n.startDepth + n.thickness * 0.72 : 0,
          u = n ? n.startDepth + n.thickness * 0.78 : 0,
          d = r ? r.startDepth + r.thickness * 0.6 : 0;
        return (0, T.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `pointer-events-none absolute inset-0 h-full w-full`,
          preserveAspectRatio: `none`,
          viewBox: `0 0 520 100`,
          children: [
            t
              ? (0, T.jsx)(`path`, {
                  d: `M62 0 C59 ${o * 0.38}, 66 ${o * 0.78}, 61 ${o} M118 0 C116 ${o * 0.45}, 123 ${a * 0.72}, 120 ${a * 0.84} M176 0 C172 ${o * 0.55}, 180 ${a * 0.78}, 175 ${a} M236 0 C231 ${o * 0.48}, 239 ${a * 0.76}, 234 ${a * 0.88} M296 0 C292 ${o * 0.4}, 300 ${o * 0.82}, 295 ${o} M356 0 C353 ${o * 0.5}, 360 ${a * 0.7}, 357 ${a * 0.82}`,
                  fill: `none`,
                  opacity: `0.7`,
                  stroke: `var(--text-secondary)`,
                  strokeLinecap: `round`,
                  strokeWidth: `1.2`,
                })
              : null,
            n
              ? (0, T.jsx)(`path`, {
                  d: `M88 ${s} l10 -2 7 4 -5 3 -10 -1z M226 ${c} l12 -3 8 5 -6 4 -12 -1z M142 ${l} l9 -2 7 4 -5 3 -9 -1z M332 ${u} l8 -2 6 3 -4 3 -8 -1z`,
                  fill: `none`,
                  opacity: `0.82`,
                  stroke: `var(--text-secondary)`,
                  strokeLinejoin: `round`,
                  strokeWidth: `1`,
                })
              : null,
            r
              ? (0, T.jsx)(`path`, {
                  d: `M52 ${d} l36 -2 26 3 32 -4 35 3 30 -2 28 4 34 -3 36 4`,
                  fill: `none`,
                  opacity: `0.8`,
                  stroke: `var(--text-tertiary)`,
                  strokeLinecap: `round`,
                  strokeWidth: `1.2`,
                })
              : null,
            i
              ? (0, T.jsx)(v, {
                  color: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                  path: `M 0 ${i.startDepth} Q 22 ${i.startDepth - 0.55}, 44 ${i.startDepth} T 88 ${i.startDepth} T 132 ${i.startDepth} T 176 ${i.startDepth} T 220 ${i.startDepth} T 264 ${i.startDepth} T 308 ${i.startDepth} T 352 ${i.startDepth} T 396 ${i.startDepth} T 440 ${i.startDepth} T 484 ${i.startDepth} T 520 ${i.startDepth}`,
                  strokeWidth: 0.65,
                  variant: `solidNeutral`,
                })
              : null,
            e.absentDepth == null
              ? null
              : (0, T.jsx)(v, {
                  color: `var(--learning-block-accent)`,
                  dashArray: `5 4`,
                  opacity: 0.9,
                  path: `M 0 ${e.absentDepth} L 520 ${e.absentDepth}`,
                  strokeWidth: 1.5,
                  variant: `guideDashed`,
                }),
          ],
        });
      }),
      (M = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = C(e),
          o = n === `thumbnail`,
          s = a.layers.map((e) => e.horizon).join(`–`),
          c = a.layers.find((e) => e.horizon === `E`),
          l = a.layers.find((e) => e.horizon === `B`),
          u = c ? c.startDepth + c.thickness / 2 : 0,
          d = l ? l.startDepth + l.thickness / 2 : 0,
          f = Math.max(28, (d - u) * 2.36),
          p = i.formatMessage(
            {
              id: `learningBlock.soilHorizons.visual.aria`,
              defaultMessage: `{profile}. Surface-to-depth order: {sequence}. Selected layer {horizon}: {status}{transfer}`,
            },
            {
              profile: O(i, a.profile),
              sequence: s,
              horizon: a.selectedHorizon,
              status: a.present
                ? D(i, a.selectedHorizon)
                : i.formatMessage({
                    id: `learningBlock.soilHorizons.visual.absent`,
                    defaultMessage: `absent`,
                  }),
              transfer: a.showTransfer
                ? i.formatMessage({
                    id: `learningBlock.soilHorizons.visual.transferAria`,
                    defaultMessage: `. Water can move material from E toward B`,
                  })
                : ``,
            },
          );
        return (0, T.jsxs)(`div`, {
          "aria-label": p,
          "data-learning-block-wide-width": `42rem`,
          "data-soil-horizons-visualization": !0,
          className: o
            ? `text-token-text-primary flex h-[78px] w-full flex-col`
            : `text-token-text-primary mx-auto flex w-full max-w-[620px] flex-col px-6 pb-6`,
          role: `img`,
          children: [
            (0, T.jsx)(`div`, {
              className: o
                ? `relative h-[10px] shrink-0`
                : `relative h-7 shrink-0`,
              "aria-hidden": `true`,
              children: (0, T.jsxs)(`svg`, {
                className: `absolute inset-0 h-full w-full`,
                preserveAspectRatio: `none`,
                viewBox: `0 0 520 32`,
                children: [
                  (0, T.jsx)(`path`, {
                    d: `M8 28 L16 14 L20 27 L29 9 L35 28 L45 17 L53 27 L64 12 L70 28 L83 7 L92 28 L108 15 L115 28 L126 11 L136 27 L147 17 L154 28 L168 9 L178 27 L192 17 L199 27 L214 12 L222 28 L237 18 L246 27 L260 10 L269 27 L284 14 L292 28 L310 7 L319 27 L333 16 L343 27 L358 11 L368 27 L383 16 L390 28 L405 9 L415 27 L431 16 L440 28 L454 10 L464 27 L478 14 L487 28 L505 16 L512 28 Z`,
                    fill: `color-mix(in srgb, var(--green-400) 66%, var(--bg-primary))`,
                  }),
                  (0, T.jsx)(`path`, {
                    d: `M0 29 Q28 26 52 29 T104 29 T156 29 T208 29 T260 29 T312 29 T364 29 T416 29 T468 29 T520 29`,
                    fill: `none`,
                    stroke: `var(--green-600)`,
                    strokeLinecap: `round`,
                    strokeWidth: `2`,
                  }),
                ],
              }),
            }),
            (0, T.jsxs)(`div`, {
              className: `relative flex shrink-0 flex-col`,
              style: { height: o ? 68 : 236 },
              children: [
                a.layers.map((e, n) => {
                  let r = a.present && e.horizon === a.selectedHorizon,
                    s =
                      a.showTransfer &&
                      (e.horizon === `E` || e.horizon === `B`),
                    c = e.horizon === `O`;
                  return (0, T.jsx)(
                    `div`,
                    {
                      className: o
                        ? `relative flex min-h-0 items-center`
                        : `relative flex min-h-0 items-center justify-between gap-2 px-3`,
                      style: {
                        background: E[e.horizon],
                        borderTop:
                          n === 0 || e.horizon === `E`
                            ? void 0
                            : `1px solid var(--learning-block-visualization-surface, var(--bg-primary))`,
                        boxShadow: r
                          ? `inset 5px 0 0 var(--learning-block-accent), inset 0 0 0 2px var(--learning-block-accent)`
                          : s
                            ? `inset 3px 0 0 var(--learning-block-accent)`
                            : void 0,
                        flexGrow: e.thickness,
                      },
                      children: o
                        ? null
                        : (0, T.jsxs)(T.Fragment, {
                            children: [
                              (0, T.jsxs)(`span`, {
                                className: `flex min-w-0 items-center gap-2`,
                                children: [
                                  (0, T.jsx)(`span`, {
                                    className: `text-xs font-semibold`,
                                    style: {
                                      color: c
                                        ? `var(--gray-0)`
                                        : `var(--text-primary)`,
                                    },
                                    children: e.horizon,
                                  }),
                                  a.showTransfer && r
                                    ? (0, T.jsx)(`span`, {
                                        className: `text-xs font-semibold`,
                                        style: {
                                          color: `var(--learning-block-accent)`,
                                        },
                                        children:
                                          e.horizon === `E`
                                            ? (0, T.jsx)(t, {
                                                id: `learningBlock.soilHorizons.visual.loss`,
                                                defaultMessage: `loss`,
                                              })
                                            : (0, T.jsx)(t, {
                                                id: `learningBlock.soilHorizons.visual.receives`,
                                                defaultMessage: `can build up`,
                                              }),
                                      })
                                    : null,
                                ],
                              }),
                              (0, T.jsx)(`span`, {
                                className: `text-xs font-semibold`,
                                style: {
                                  color: c
                                    ? `var(--gray-0)`
                                    : `var(--text-secondary)`,
                                },
                                children: D(i, e.horizon),
                              }),
                            ],
                          }),
                    },
                    e.horizon,
                  );
                }),
                (0, T.jsx)(j, { analysis: a }),
                a.absentDepth != null && !o
                  ? (0, T.jsx)(h, {
                      "aria-hidden": !0,
                      className: `pointer-events-none absolute`,
                      contentClassName: `text-xs font-semibold text-token-text-primary`,
                      fill: `var(--learning-block-accent-surface)`,
                      paddingX: 8,
                      pointerSide: `left`,
                      stroke: `var(--learning-block-accent)`,
                      strokeWidth: 1,
                      style: {
                        left: `14%`,
                        top: `clamp(12px, ${a.absentDepth}%, calc(100% - 12px))`,
                        transform: `translateY(-50%)`,
                      },
                      children: (0, T.jsx)(t, {
                        id: `learningBlock.soilHorizons.visual.absentLabel`,
                        defaultMessage: `{horizon} absent`,
                        values: { horizon: a.selectedHorizon },
                      }),
                    })
                  : null,
                a.showTransfer && !o
                  ? (0, T.jsx)(`svg`, {
                      "aria-hidden": !0,
                      className: `pointer-events-none absolute`,
                      style: {
                        height: f,
                        left: `55%`,
                        top: `${u}%`,
                        width: 32,
                      },
                      viewBox: `0 0 32 ${f}`,
                      children: (0, T.jsx)(v, {
                        arrowHeadHalfWidth: 5,
                        arrowHeadLength: 8,
                        endTangent: {
                          from: { x: 18, y: f - 11 },
                          to: { x: 14, y: f - 4 },
                        },
                        path: `M 14 4 C 25 ${f * 0.28}, 25 ${f * 0.72}, 14 ${f - 4}`,
                        strokeWidth: 2.5,
                        variant: `roundedArrowAccent`,
                      }),
                    })
                  : null,
              ],
            }),
          ],
        });
      }),
      (N = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = C(e),
          s = i.formatMessage({
            id: `learningBlock.soilHorizons.controls.profile`,
            defaultMessage: `Profile`,
          }),
          c = i.formatMessage({
            id: `learningBlock.soilHorizons.controls.horizon`,
            defaultMessage: `Horizon`,
          }),
          u = f(
            y.map((e, t) => ({ value: t, label: k(i, e), ariaLabel: O(i, e) })),
          ),
          d = f(b.map((e, t) => ({ value: t, label: e })));
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.soilHorizons.controls.description`,
            defaultMessage: `Choose a soil profile to compare layer presence and thickness, then choose a horizon to focus its role.`,
          }),
          children: (0, T.jsx)(m, {
            inputs: [
              {
                ariaLabel: s,
                min: 0,
                max: y.length - 1,
                step: 1,
                value: y.indexOf(o.profile),
                variable: s,
                options: u,
                onChange: (e) =>
                  n(
                    (t) => ({
                      ...t,
                      initial_profile:
                        y[Math.max(0, Math.min(y.length - 1, Math.round(e)))],
                    }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                ariaLabel: c,
                min: 0,
                max: b.length - 1,
                step: 1,
                value: o.selectedIndex,
                variable: c,
                options: d,
                onChange: (e) =>
                  n(
                    (t) => ({ ...t, selectedHorizon: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (P = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = C(e);
        return (0, T.jsx)(u, {
          reserveLines: 2,
          children: (0, T.jsx)(c, { content: A(t, n) }),
        });
      }));
  }))();
}
F();
export { P as Caption, N as Controls, M as Visualization };
//# sourceMappingURL=visualization-e5d555b69d19.js.map
