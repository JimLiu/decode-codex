import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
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
import { n as p, t as m } from "./learning-block-path-6cee608f096f.js";
import { n as h, t as g } from "./svg-arrow-110061980a04.js";
var _, v, y, b;
function x() {
  return (x = e(() => {
    ((_ = { co2: 0, nadh: 0, fadh2: 0, gtp: 0 }),
      (v = [
        { substrate: null, product: 0, carbon: 4, yield: _ },
        { substrate: 0, product: 1, carbon: 6, yield: _ },
        { substrate: 1, product: 2, carbon: 6, yield: _ },
        {
          substrate: 2,
          product: 3,
          carbon: 5,
          yield: { ..._, co2: 1, nadh: 1 },
        },
        {
          substrate: 3,
          product: 4,
          carbon: 4,
          yield: { ..._, co2: 2, nadh: 2 },
        },
        {
          substrate: 4,
          product: 5,
          carbon: 4,
          yield: { ..._, co2: 2, nadh: 2, gtp: 1 },
        },
        {
          substrate: 5,
          product: 6,
          carbon: 4,
          yield: { co2: 2, nadh: 2, fadh2: 1, gtp: 1 },
        },
        {
          substrate: 6,
          product: 7,
          carbon: 4,
          yield: { co2: 2, nadh: 2, fadh2: 1, gtp: 1 },
        },
        {
          substrate: 7,
          product: 0,
          carbon: 4,
          yield: { co2: 2, nadh: 3, fadh2: 1, gtp: 1 },
        },
      ]),
      (y = (e) => ({
        step: Number.isFinite(e.step)
          ? Math.min(v.length - 1, Math.max(0, Math.round(e.step)))
          : 0,
      })),
      (b = (e) => v[y(e).step]));
  }))();
}
var S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    ((S = `_visual_yhiuv_1`),
      (C = `_diagram_yhiuv_6`),
      (w = `_node_yhiuv_10`),
      (T = `_longNode_yhiuv_14`),
      (E = `_nodeName_yhiuv_18`),
      (D = `_thumbnail_yhiuv_23`),
      (O = {
        visual: S,
        diagram: C,
        node: w,
        longNode: T,
        nodeName: E,
        thumbnail: D,
      }));
  }))();
}
var A, j, M, N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      x(),
      k(),
      (A = i()),
      (j = t({
        oxaloacetate: {
          id: `learningBlock.krebsCycle.oxaloacetate`,
          defaultMessage: `Oxaloacetate`,
        },
        citrate: {
          id: `learningBlock.krebsCycle.citrate`,
          defaultMessage: `Citrate`,
        },
        isocitrate: {
          id: `learningBlock.krebsCycle.isocitrate`,
          defaultMessage: `Isocitrate`,
        },
        alpha: {
          id: `learningBlock.krebsCycle.alphaKetoglutarate`,
          defaultMessage: `α-ketoglutarate`,
        },
        succinyl: {
          id: `learningBlock.krebsCycle.succinylCoa`,
          defaultMessage: `Succinyl-CoA`,
        },
        succinate: {
          id: `learningBlock.krebsCycle.succinate`,
          defaultMessage: `Succinate`,
        },
        fumarate: {
          id: `learningBlock.krebsCycle.fumarate`,
          defaultMessage: `Fumarate`,
        },
        malate: {
          id: `learningBlock.krebsCycle.malate`,
          defaultMessage: `Malate`,
        },
        entry: {
          id: `learningBlock.krebsCycle.entry`,
          defaultMessage: `Acetyl-CoA entry`,
        },
        formation: {
          id: `learningBlock.krebsCycle.formation`,
          defaultMessage: `Citrate formation`,
        },
        rearrangement: {
          id: `learningBlock.krebsCycle.rearrangement`,
          defaultMessage: `Citrate rearrangement`,
        },
        isoOxidation: {
          id: `learningBlock.krebsCycle.isocitrateOxidation`,
          defaultMessage: `Isocitrate oxidation`,
        },
        alphaOxidation: {
          id: `learningBlock.krebsCycle.alphaOxidation`,
          defaultMessage: `α-ketoglutarate oxidation`,
        },
        conversion: {
          id: `learningBlock.krebsCycle.conversion`,
          defaultMessage: `Succinyl-CoA conversion`,
        },
        succinateOxidation: {
          id: `learningBlock.krebsCycle.succinateOxidation`,
          defaultMessage: `Succinate oxidation`,
        },
        hydration: {
          id: `learningBlock.krebsCycle.hydration`,
          defaultMessage: `Fumarate hydration`,
        },
        regeneration: {
          id: `learningBlock.krebsCycle.regeneration`,
          defaultMessage: `Oxaloacetate regeneration`,
        },
        entryBody: {
          id: `learningBlock.krebsCycle.entryBody`,
          defaultMessage: `A 2C acetyl group approaches 4C oxaloacetate.`,
        },
        formationBody: {
          id: `learningBlock.krebsCycle.formationBody`,
          defaultMessage: `2C acetyl joins 4C oxaloacetate to form 6C citrate.`,
        },
        rearrangementBody: {
          id: `learningBlock.krebsCycle.rearrangementBody`,
          defaultMessage: `Citrate rearranges to isocitrate and remains 6C.`,
        },
        isoOxidationBody: {
          id: `learningBlock.krebsCycle.isoOxidationBody`,
          defaultMessage: `Isocitrate forms 5C α-ketoglutarate, CO₂, and NADH.`,
        },
        alphaOxidationBody: {
          id: `learningBlock.krebsCycle.alphaOxidationBody`,
          defaultMessage: `α-ketoglutarate forms 4C succinyl-CoA, CO₂, and NADH.`,
        },
        conversionBody: {
          id: `learningBlock.krebsCycle.conversionBody`,
          defaultMessage: `Succinyl-CoA forms succinate and one substrate-level GTP/ATP.`,
        },
        succinateOxidationBody: {
          id: `learningBlock.krebsCycle.succinateOxidationBody`,
          defaultMessage: `Succinate forms fumarate and reduces FAD to FADH₂.`,
        },
        hydrationBody: {
          id: `learningBlock.krebsCycle.hydrationBody`,
          defaultMessage: `Fumarate is hydrated to 4C malate.`,
        },
        regenerationBody: {
          id: `learningBlock.krebsCycle.regenerationBody`,
          defaultMessage: `Malate restores 4C oxaloacetate and makes NADH; carriers feed oxidative phosphorylation.`,
        },
        cycleLabel: {
          id: `learningBlock.krebsCycle.cycleLabel`,
          defaultMessage: `Krebs cycle`,
        },
        oxidationOutput: {
          id: `learningBlock.krebsCycle.oxidationOutput`,
          defaultMessage: `NADH + CO₂`,
        },
        gtpOutput: {
          id: `learningBlock.krebsCycle.gtpOutput`,
          defaultMessage: `GTP/ATP`,
        },
        fadhOutput: {
          id: `learningBlock.krebsCycle.fadhOutput`,
          defaultMessage: `FADH₂`,
        },
        nadhOutput: {
          id: `learningBlock.krebsCycle.nadhOutput`,
          defaultMessage: `NADH`,
        },
        carbonLabel: {
          id: `learningBlock.krebsCycle.carbonLabel`,
          defaultMessage: `{count}C`,
        },
        yieldSummary: {
          id: `learningBlock.krebsCycle.yieldSummary`,
          defaultMessage: `Turn: {co2} CO₂ · {nadh} NADH.`,
        },
        yieldSummaryGtp: {
          id: `learningBlock.krebsCycle.yieldSummaryGtp`,
          defaultMessage: `Turn: {co2} CO₂ · {nadh} NADH · {gtp} GTP/ATP.`,
        },
        yieldSummaryAll: {
          id: `learningBlock.krebsCycle.yieldSummaryAll`,
          defaultMessage: `Turn: {co2} CO₂ · {nadh} NADH · {fadh2} FADH₂ · {gtp} GTP/ATP.`,
        },
        noYieldSummary: {
          id: `learningBlock.krebsCycle.noYieldSummary`,
          defaultMessage: `No yield yet.`,
        },
        captionBody: {
          id: `learningBlock.krebsCycle.captionBody`,
          defaultMessage: `{reaction} {yieldSummary}`,
        },
        acetylLabel: {
          id: `learningBlock.krebsCycle.acetylLabel`,
          defaultMessage: `Acetyl-CoA · 2C`,
        },
        selector: {
          id: `learningBlock.krebsCycle.selector`,
          defaultMessage: `Krebs-cycle step`,
        },
        controlsHelp: {
          id: `learningBlock.krebsCycle.controlsHelp`,
          defaultMessage: `Move the step slider to follow acetyl-CoA entry and the eight reactions of one Krebs-cycle turn.`,
        },
        visualAria: {
          id: `learningBlock.krebsCycle.visualAria`,
          defaultMessage: `Krebs cycle at {stage}. Accumulated this turn: {co2} CO₂, {nadh} NADH, {fadh2} FADH₂, and {gtp} GTP or ATP.`,
        },
      })),
      (M = [
        j.oxaloacetate,
        j.citrate,
        j.isocitrate,
        j.alpha,
        j.succinyl,
        j.succinate,
        j.fumarate,
        j.malate,
      ]),
      (N = [
        j.entry,
        j.formation,
        j.rearrangement,
        j.isoOxidation,
        j.alphaOxidation,
        j.conversion,
        j.succinateOxidation,
        j.hydration,
        j.regeneration,
      ]),
      (P = [
        j.entryBody,
        j.formationBody,
        j.rearrangementBody,
        j.isoOxidationBody,
        j.alphaOxidationBody,
        j.conversionBody,
        j.succinateOxidationBody,
        j.hydrationBody,
        j.regenerationBody,
      ]),
      (F = [
        { x: 190, y: 48, carbon: 4 },
        { x: 450, y: 48, carbon: 6 },
        { x: 516, y: 112, carbon: 6 },
        { x: 516, y: 208, carbon: 5 },
        { x: 430, y: 278, carbon: 4 },
        { x: 210, y: 278, carbon: 4 },
        { x: 124, y: 208, carbon: 4 },
        { x: 124, y: 112, carbon: 4 },
      ]),
      (I = [
        {
          step: 3,
          message: j.oxidationOutput,
          from: { x: 524, y: 166 },
          toward: { x: 624, y: 166 },
        },
        {
          step: 4,
          message: j.oxidationOutput,
          from: { x: 496, y: 246 },
          toward: { x: 554, y: 300 },
        },
        {
          step: 5,
          message: j.gtpOutput,
          from: { x: 320, y: 284 },
          toward: { x: 320, y: 317 },
        },
        {
          step: 6,
          message: j.fadhOutput,
          from: { x: 144, y: 246 },
          toward: { x: 88, y: 300 },
        },
        {
          step: 8,
          message: j.nadhOutput,
          from: { x: 148, y: 78 },
          toward: { x: 92, y: 30 },
        },
      ]),
      (L = [
        { x: 25, y: 19 },
        { x: 54, y: 19 },
        { x: 65, y: 31 },
        { x: 65, y: 49 },
        { x: 54, y: 62 },
        { x: 25, y: 62 },
        { x: 14, y: 49 },
        { x: 14, y: 31 },
      ]),
      (R = [
        { step: 3, from: { x: 65, y: 39 }, toward: { x: 78, y: 39 } },
        { step: 4, from: { x: 62, y: 53 }, toward: { x: 75, y: 67 } },
        { step: 5, from: { x: 40, y: 62 }, toward: { x: 40, y: 77 } },
        { step: 6, from: { x: 18, y: 54 }, toward: { x: 5, y: 67 } },
        { step: 8, from: { x: 17, y: 27 }, toward: { x: 4, y: 16 } },
      ]),
      (z = (e, t) => e.formatMessage(N[t])),
      (B = ({ presentationMode: e, values: t }) => {
        "use forget";
        let n = r(),
          i = y(t),
          a = b(i),
          o = I.find(({ step: e }) => e === i.step),
          s = e === `thumbnail`,
          c = n.formatMessage(j.visualAria, {
            stage: z(n, i.step),
            ...a.yield,
          });
        return s
          ? (0, A.jsx)(`div`, {
              "aria-label": c,
              className: `text-token-text-primary relative ${O.thumbnail}`,
              role: `img`,
              children: (0, A.jsxs)(`svg`, {
                "aria-hidden": `true`,
                className: `absolute inset-0 h-full w-full`,
                viewBox: `0 0 80 80`,
                children: [
                  L.map((e, t) => {
                    let n = L[(t + 1) % L.length],
                      r = i.step === t + 1;
                    return (0, A.jsx)(
                      m,
                      {
                        arrowHeadHalfWidth: 2,
                        arrowHeadLength: 3,
                        color: r
                          ? `var(--learning-block-accent)`
                          : `var(--learning-block-color-primary)`,
                        opacity: r ? 1 : 0.72,
                        points: [e, n],
                        strokeWidth: r ? 2.5 : 1.7,
                        variant: `roundedArrowAccent`,
                      },
                      t,
                    );
                  }),
                  (0, A.jsx)(g, {
                    anchor: { x: 4, y: 5 },
                    color:
                      i.step <= 1
                        ? `var(--learning-block-accent)`
                        : `var(--learning-block-color-primary)`,
                    maxLength: 22,
                    size: 1,
                    strokeWidth: i.step <= 1 ? 2.4 : 1.7,
                    toward: { x: 26, y: 17 },
                  }),
                  R.map(({ from: e, step: t, toward: n }) =>
                    i.step === t
                      ? (0, A.jsx)(
                          g,
                          {
                            anchor: e,
                            color: `var(--learning-block-accent)`,
                            maxLength: Math.hypot(n.x - e.x, n.y - e.y),
                            size: 1,
                            strokeWidth: 1.8,
                            toward: n,
                          },
                          t,
                        )
                      : null,
                  ),
                  L.map((e, t) =>
                    (0, A.jsx)(
                      `circle`,
                      {
                        cx: e.x,
                        cy: e.y,
                        fill:
                          a.product === t
                            ? `var(--learning-block-accent)`
                            : `var(--learning-block-visualization-surface, var(--bg-primary))`,
                        r: a.product === t ? 2.7 : 1.8,
                        stroke: `var(--learning-block-color-primary)`,
                        strokeWidth: 1,
                      },
                      t,
                    ),
                  ),
                  Array.from({ length: a.carbon }, (e, t) =>
                    (0, A.jsx)(
                      `circle`,
                      {
                        cx: 35 + (t % 3) * 5,
                        cy: 37 + Math.floor(t / 3) * 5,
                        fill: `var(--learning-block-color-primary)`,
                        r: 1.4,
                      },
                      t,
                    ),
                  ),
                ],
              }),
            })
          : (0, A.jsx)(`div`, {
              "aria-label": c,
              "data-learning-block-wide-width": `44rem`,
              className: `text-token-text-primary mx-auto w-full ${O.visual}`,
              role: `img`,
              children: (0, A.jsx)(`div`, {
                className: `flex h-full min-h-0 w-full items-center justify-center px-6 pb-6`,
                children: (0, A.jsxs)(`div`, {
                  className: `relative h-full w-full ${O.diagram}`,
                  children: [
                    (0, A.jsxs)(`svg`, {
                      "aria-hidden": `true`,
                      className: `absolute inset-0 h-full w-full`,
                      preserveAspectRatio: `none`,
                      viewBox: `0 0 640 320`,
                      children: [
                        F.map((e, t) => {
                          let n = F[(t + 1) % F.length],
                            r = t === 0 || t === 4 ? 0.27 : 0.3,
                            a = {
                              x: e.x + (n.x - e.x) * r,
                              y: e.y + (n.y - e.y) * r,
                            },
                            o = {
                              x: n.x - (n.x - e.x) * r,
                              y: n.y - (n.y - e.y) * r,
                            },
                            s = i.step === t + 1;
                          return (0, A.jsx)(
                            m,
                            {
                              arrowHeadHalfWidth: 4,
                              arrowHeadLength: 8,
                              color: s
                                ? `var(--learning-block-accent)`
                                : `var(--learning-block-color-primary)`,
                              endTangent: { from: a, to: o },
                              opacity: s ? 1 : 0.72,
                              points: [a, o],
                              strokeWidth: s ? 3 : 2,
                              variant: `roundedArrowAccent`,
                            },
                            t,
                          );
                        }),
                        (0, A.jsx)(g, {
                          anchor: { x: 78, y: 10 },
                          color:
                            i.step <= 1
                              ? `var(--learning-block-accent)`
                              : `var(--learning-block-color-primary)`,
                          maxLength: 96,
                          size: 1,
                          strokeWidth: i.step <= 1 ? 3 : 2,
                          toward: { x: 174, y: 42 },
                        }),
                        I.map(({ from: e, step: t, toward: n }) =>
                          (0, A.jsx)(
                            g,
                            {
                              anchor: e,
                              color:
                                i.step === t
                                  ? `var(--learning-block-accent)`
                                  : `var(--learning-block-color-companion)`,
                              maxLength: Math.hypot(n.x - e.x, n.y - e.y),
                              size: 1,
                              strokeWidth: i.step === t ? 2.5 : 1.5,
                              toward: n,
                            },
                            t,
                          ),
                        ),
                      ],
                    }),
                    (0, A.jsx)(`span`, {
                      className: `text-token-text-secondary absolute top-0 left-[10%] text-xs font-semibold`,
                      children: n.formatMessage(j.acetylLabel),
                    }),
                    F.map((e, t) => {
                      let r = a.product === t || a.substrate === t,
                        i = a.product === t;
                      return (0, A.jsxs)(
                        `div`,
                        {
                          className: `absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center ${t === 0 || t === 3 ? O.longNode : O.node}`,
                          style: {
                            left: `${(e.x / 640) * 100}%`,
                            top: `${(e.y / 320) * 100}%`,
                          },
                          children: [
                            (0, A.jsx)(`span`, {
                              className: `rounded-full border px-2 py-0.5 text-xs font-semibold ${i ? `text-token-text-primary border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)]` : r ? `text-token-text-primary border-[var(--learning-block-color-primary)]` : `border-token-border-light text-token-text-secondary`}`,
                              children: n.formatMessage(j.carbonLabel, {
                                count: n.formatNumber(e.carbon),
                              }),
                            }),
                            (0, A.jsx)(`span`, {
                              className: `mt-0.5 text-xs leading-4 ${O.nodeName} ${r ? `text-token-text-primary font-semibold` : `text-token-text-secondary`}`,
                              children: n.formatMessage(M[t]),
                            }),
                          ],
                        },
                        t,
                      );
                    }),
                    (0, A.jsx)(`span`, {
                      className: `absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-xs font-semibold ${o ? `text-token-text-primary` : `text-token-text-tertiary`}`,
                      children: n.formatMessage(o?.message ?? j.cycleLabel),
                    }),
                  ],
                }),
              }),
            });
      }),
      (V = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = y(e),
          { step: i } = n,
          a = b(n),
          o = {
            co2: t.formatNumber(a.yield.co2),
            nadh: t.formatNumber(a.yield.nadh),
            fadh2: t.formatNumber(a.yield.fadh2),
            gtp: t.formatNumber(a.yield.gtp),
          },
          s =
            a.yield.fadh2 > 0
              ? j.yieldSummaryAll
              : a.yield.gtp > 0
                ? j.yieldSummaryGtp
                : a.yield.co2 > 0
                  ? j.yieldSummary
                  : j.noYieldSummary,
          l = t.formatMessage(s, o);
        return (0, A.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, A.jsx)(c, { content: z(t, i), variant: `title` }),
            (0, A.jsx)(c, {
              content: t.formatMessage(j.captionBody, {
                reaction: t.formatMessage(P[i]),
                yieldSummary: l,
              }),
            }),
          ],
        });
      }),
      (H = ({ setValues: e, values: t }) => {
        "use forget";
        let n = r(),
          { step: i } = y(t);
        return (0, A.jsx)(l, {
          screenReaderContent: n.formatMessage(j.controlsHelp),
          children: (0, A.jsx)(f, {
            inputs: [
              {
                ariaLabel: n.formatMessage(j.selector),
                ariaValueText: z(n, i),
                min: 0,
                max: v.length - 1,
                step: 1,
                sliderStyle: `stepped`,
                showValueInput: !1,
                value: i,
                onChange: (t) =>
                  e(
                    y({ step: t }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
U();
export { V as Caption, H as Controls, B as Visualization };
//# sourceMappingURL=visualization-b8e28634a587.js.map
