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
var h, g, _;
function v() {
  return (v = e(() => {
    ((h = { min: 0, max: 5, step: 1, defaultValue: 0 }),
      (g = (e) => {
        let t = Number.isFinite(e.stage)
          ? Math.round(e.stage ?? h.defaultValue)
          : h.defaultValue;
        return { stage: Math.min(h.max, Math.max(h.min, t)) };
      }),
      (_ = (e) =>
        e === 5
          ? [0, 0, 0, 0]
          : [+(e >= 1), e >= 2 ? 2 : 0, e >= 3 ? 4 : 0, e >= 4 ? 8 : 0]));
  }))();
}
var y, b, x, S, C, w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (o(),
      (y = r()),
      t(),
      s(),
      d(),
      p(),
      v(),
      (b = i()),
      (x = {
        accent: `var(--learning-block-accent)`,
        primary: `var(--learning-block-color-primary)`,
        companion: `var(--learning-block-color-companion)`,
        secondary: `var(--learning-block-color-secondary)`,
        text: `var(--text-primary)`,
        subtle: `var(--text-secondary)`,
        border: `var(--border-heavy)`,
        surface: `var(--bg-secondary)`,
      }),
      (S = [
        { name: `Raf`, phosphates: 0, maxCount: 1 },
        { name: `MEK`, phosphates: 2, maxCount: 2 },
        { name: `ERK`, phosphates: 2, maxCount: 4 },
        { name: `Target`, phosphates: 1, maxCount: 8 },
      ]),
      (C = (e, t) => {
        switch (e) {
          case 0:
            return t.formatMessage({
              id: `learningBlock.kinaseCascade.stage.relay`,
              defaultMessage: `Receptor and relay`,
            });
          case 1:
            return t.formatMessage({
              id: `learningBlock.kinaseCascade.stage.kinase1`,
              defaultMessage: `Kinase 1`,
            });
          case 2:
            return t.formatMessage({
              id: `learningBlock.kinaseCascade.stage.kinase2`,
              defaultMessage: `Kinase 2`,
            });
          case 3:
            return t.formatMessage({
              id: `learningBlock.kinaseCascade.stage.kinase3`,
              defaultMessage: `Kinase 3`,
            });
          case 4:
            return t.formatMessage({
              id: `learningBlock.kinaseCascade.stage.response`,
              defaultMessage: `Amplified response`,
            });
          default:
            return t.formatMessage({
              id: `learningBlock.kinaseCascade.stage.reset`,
              defaultMessage: `Reset`,
            });
        }
      }),
      (w = (e, t) => {
        switch (e) {
          case 0:
            return t.formatMessage({
              id: `learningBlock.kinaseCascade.caption.relay`,
              defaultMessage: `A ligand-bound receptor activates Ras, the upstream relay that is not a kinase.`,
            });
          case 1:
            return t.formatMessage({
              id: `learningBlock.kinaseCascade.caption.kinase1`,
              defaultMessage: `Ras recruits Raf to the membrane and activates the first kinase tier.`,
            });
          case 2:
            return t.formatMessage({
              id: `learningBlock.kinaseCascade.caption.kinase2`,
              defaultMessage: `Active Raf adds two phosphates to each MEK molecule, using two ATP.`,
            });
          case 3:
            return t.formatMessage({
              id: `learningBlock.kinaseCascade.caption.kinase3`,
              defaultMessage: `Active MEK adds two phosphates to each ERK molecule, using two ATP.`,
            });
          case 4:
            return t.formatMessage({
              id: `learningBlock.kinaseCascade.caption.response`,
              defaultMessage: `Active ERK phosphorylates many target proteins, amplifying the cellular response.`,
            });
          default:
            return t.formatMessage({
              id: `learningBlock.kinaseCascade.caption.reset`,
              defaultMessage: `With signaling off, phosphatases remove phosphate groups and reset the cascade.`,
            });
        }
      }),
      (T = (e, t) =>
        e === `Target`
          ? t.formatMessage({
              id: `learningBlock.kinaseCascade.visual.target`,
              defaultMessage: `Target`,
            })
          : e),
      (E = ({ active: e, color: t, current: n, label: r }) =>
        (0, b.jsx)(`span`, {
          className: `inline-flex h-7 min-w-0 items-center justify-center rounded-full border px-2 text-center text-xs leading-4 font-semibold transition-colors sm:px-3`,
          style: {
            background: e ? t : x.surface,
            borderColor: n ? x.accent : e ? t : x.border,
            borderWidth: n ? 2 : 1,
            color: e ? `var(--learning-block-tooltip-text)` : x.text,
          },
          children: r,
        })),
      (D = ({ active: e, current: t, phosphates: n, reset: r }) => {
        let i = r
            ? n === 2
              ? `PP · 2Pi`
              : `PP · Pi`
            : n === 2
              ? `2 ATP → 2 ADP`
              : n === 1
                ? `ATP → ADP`
                : `Ras → Raf`,
          a = r ? x.secondary : t ? x.accent : e ? x.primary : x.subtle;
        return (0, b.jsxs)(`div`, {
          className: `flex min-w-0 flex-col items-center justify-center`,
          children: [
            (0, b.jsx)(`span`, {
              className: `max-w-full text-center text-xs leading-4 font-semibold`,
              style: { color: a },
              children: i,
            }),
            (0, b.jsx)(`svg`, {
              "aria-hidden": !0,
              className: `h-3 w-full`,
              viewBox: `0 0 92 12`,
              preserveAspectRatio: `none`,
              children: (0, b.jsx)(m, {
                from: { x: r ? 82 : 10, y: 6 },
                to: { x: r ? 10 : 82, y: 6 },
                variant: `roundedArrowAccent`,
                color: a,
                strokeWidth: t || r ? 2.5 : 1.7,
                opacity: e || t || r ? 1 : 0.78,
              }),
            }),
          ],
        });
      }),
      (O = ({ count: e, current: t, index: n, intl: r, reset: i }) => {
        let a = S[n];
        if (!a) return null;
        let o = e > 0,
          s = a.name === `Target` ? x.secondary : x.primary,
          c = T(a.name, r),
          l =
            a.phosphates === 0
              ? c
              : `${c} · ${a.phosphates === 1 ? `P` : `${a.phosphates}P`}`;
        return (0, b.jsxs)(`div`, {
          className: `grid min-w-0 items-center gap-x-1 sm:gap-x-2`,
          style: {
            gridTemplateColumns: `minmax(0, 0.9fr) minmax(0, 1.1fr) minmax(0, 1.7fr)`,
          },
          children: [
            (0, b.jsx)(E, { active: !1, color: s, current: !1, label: c }),
            (0, b.jsx)(D, {
              active: o,
              current: t,
              phosphates: a.phosphates,
              reset: i,
            }),
            (0, b.jsxs)(`div`, {
              className: `flex min-w-0 flex-wrap items-center gap-x-1 gap-y-0.5 sm:flex-nowrap`,
              children: [
                (0, b.jsx)(E, { active: o, color: s, current: t, label: l }),
                (0, b.jsx)(`div`, {
                  "aria-hidden": !0,
                  className: `flex min-w-0 items-center gap-0.5`,
                  children: Array.from({ length: a.maxCount }, (t, n) =>
                    (0, b.jsx)(
                      `span`,
                      {
                        className: `h-1.5 w-1.5 shrink-0 rounded-full border sm:h-2 sm:w-2`,
                        style: {
                          background: n < e ? s : x.surface,
                          borderColor: n < e ? s : x.border,
                        },
                      },
                      n,
                    ),
                  ),
                }),
                (0, b.jsxs)(`span`, {
                  className: `hidden shrink-0 text-xs leading-4 font-semibold sm:inline`,
                  style: { color: o ? s : x.subtle },
                  children: [
                    `×`,
                    r.formatNumber(a.maxCount, { useGrouping: !1 }),
                  ],
                }),
              ],
            }),
          ],
        });
      }),
      (k = ({ active: e, current: t, reset: n }) => {
        let r = n ? x.subtle : t ? x.accent : e ? x.companion : x.subtle;
        return (0, b.jsx)(`svg`, {
          "aria-hidden": !0,
          className: `h-3 w-full`,
          viewBox: `0 0 320 12`,
          preserveAspectRatio: `none`,
          children: (0, b.jsx)(m, {
            from: { x: 244, y: 1 },
            to: { x: 56, y: 11 },
            variant: `roundedArrowAccent`,
            color: r,
            strokeWidth: t ? 2.4 : 1.6,
            opacity: e || t ? 1 : 0.7,
          }),
        });
      }),
      (A = ({ ariaLabel: e, stage: t }) => {
        let n = _(t),
          r = t === h.max;
        return (0, b.jsxs)(`div`, {
          role: `img`,
          "aria-label": e,
          className: `text-token-text-primary flex h-full w-full flex-col items-center justify-center gap-1 px-2 py-2`,
          children: [
            (0, b.jsxs)(`div`, {
              className: `relative flex h-4 w-full items-center justify-center border-b`,
              style: { borderColor: x.border },
              children: [
                (0, b.jsx)(`span`, {
                  className: `absolute top-0 h-2 w-2 rounded-full`,
                  style: {
                    background: r ? x.surface : x.accent,
                    border: `1px solid ${r ? x.border : x.accent}`,
                  },
                }),
                (0, b.jsx)(`span`, {
                  className: `absolute top-2 h-2 w-1.5 rounded-full border`,
                  style: { borderColor: r ? x.border : x.primary },
                }),
              ],
            }),
            (0, b.jsx)(`div`, {
              className: `flex w-full flex-col items-center gap-0.5`,
              children: [20, 30, 42].map((e, t) =>
                (0, b.jsx)(
                  `span`,
                  {
                    className: `h-1.5 rounded-full border`,
                    style: {
                      width: e,
                      background: n[t] > 0 ? x.primary : x.surface,
                      borderColor: n[t] > 0 ? x.primary : x.border,
                    },
                  },
                  e,
                ),
              ),
            }),
            (0, b.jsx)(`div`, {
              className: `flex items-center gap-0.5 pb-0.5`,
              children: Array.from({ length: 8 }, (e, t) =>
                (0, b.jsx)(
                  `span`,
                  {
                    className: `h-1.5 w-1.5 rounded-full border`,
                    style: {
                      background: t < n[3] ? x.secondary : x.surface,
                      borderColor: t < n[3] ? x.secondary : x.border,
                    },
                  },
                  t,
                ),
              ),
            }),
          ],
        });
      }),
      (j = ({ values: e, presentationMode: t = `standard` }) => {
        let r = n(),
          { stage: i } = g(e),
          a = _(i),
          o = i === h.max,
          s = {
            raf: r.formatNumber(a[0], { useGrouping: !1 }),
            mek: r.formatNumber(a[1], { useGrouping: !1 }),
            erk: r.formatNumber(a[2], { useGrouping: !1 }),
            target: r.formatNumber(a[3], { useGrouping: !1 }),
          },
          c = o
            ? r.formatMessage(
                {
                  id: `learningBlock.kinaseCascade.visualizationAria.reset`,
                  defaultMessage: `Kinase cascade at {stage}: signaling is off and phosphatases are removing phosphate groups. Active counts for Raf, MEK, ERK, and target proteins are {raf}, {mek}, {erk}, and {target}.`,
                },
                { stage: C(i, r), ...s },
              )
            : r.formatMessage(
                {
                  id: `learningBlock.kinaseCascade.visualizationAria.active`,
                  defaultMessage: `Kinase cascade at {stage}: a ligand-bound receptor activates Ras, then Raf, MEK, ERK, and target proteins. Active counts are {raf}, {mek}, {erk}, and {target}; phosphatases can reverse phosphorylation.`,
                },
                { stage: C(i, r), ...s },
              );
        if (t === `thumbnail`) return (0, b.jsx)(A, { ariaLabel: c, stage: i });
        let l = r.formatMessage({
            id: `learningBlock.kinaseCascade.visual.signal`,
            defaultMessage: `Signal`,
          }),
          u = r.formatMessage({
            id: `learningBlock.kinaseCascade.visual.receptor`,
            defaultMessage: `Receptor`,
          }),
          d = r.formatMessage(
            {
              id: `learningBlock.kinaseCascade.visual.relay`,
              defaultMessage: `{relay} relay`,
            },
            { relay: `Ras` },
          ),
          f = r.formatMessage({
            id: `learningBlock.kinaseCascade.visual.inactive`,
            defaultMessage: `Inactive`,
          }),
          p = r.formatMessage({
            id: `learningBlock.kinaseCascade.visual.active`,
            defaultMessage: `Active`,
          });
        return (0, b.jsx)(`div`, {
          role: `img`,
          "aria-label": c,
          "data-kinase-cascade-visualization": `true`,
          className: `text-token-text-primary flex h-full min-h-0 w-full items-center justify-center px-6 pb-6`,
          children: (0, b.jsxs)(`div`, {
            className: `flex min-h-0 w-full max-w-[640px] flex-col`,
            children: [
              (0, b.jsxs)(`div`, {
                className: `relative h-14 shrink-0`,
                children: [
                  (0, b.jsx)(`div`, {
                    className: `absolute inset-x-0 top-7 h-2 border-y`,
                    style: { background: x.surface, borderColor: x.border },
                  }),
                  (0, b.jsxs)(`div`, {
                    className: `absolute top-0 left-1/2 flex -translate-x-1/2 flex-col items-center`,
                    children: [
                      (0, b.jsx)(`span`, {
                        className: `h-2.5 w-2.5 rounded-full border`,
                        style: {
                          background: o ? x.surface : x.accent,
                          borderColor: o ? x.border : x.accent,
                        },
                      }),
                      (0, b.jsx)(`span`, {
                        className: `h-7 w-4 rounded-full border-2`,
                        style: {
                          background: x.surface,
                          borderColor: o ? x.border : x.primary,
                        },
                      }),
                    ],
                  }),
                  (0, b.jsx)(`span`, {
                    className: `absolute top-0 left-0 max-w-[42%] text-xs leading-4 break-words`,
                    style: { color: x.subtle },
                    children: l,
                  }),
                  (0, b.jsx)(`span`, {
                    className: `absolute top-0 right-0 max-w-[42%] text-right text-xs leading-4 break-words`,
                    style: { color: x.subtle },
                    children: u,
                  }),
                  (0, b.jsx)(`span`, {
                    className: `absolute bottom-0 left-1/2 -translate-x-1/2 text-xs leading-4 font-semibold`,
                    style: { color: o ? x.subtle : x.companion },
                    children: d,
                  }),
                ],
              }),
              (0, b.jsxs)(`div`, {
                className: `grid min-w-0 gap-x-1 pb-1 text-xs leading-4 font-semibold sm:gap-x-2`,
                style: {
                  color: x.subtle,
                  gridTemplateColumns: `minmax(0, 0.9fr) minmax(0, 1.1fr) minmax(0, 1.7fr)`,
                },
                children: [
                  (0, b.jsx)(`span`, {
                    className: `min-w-0 text-center`,
                    children: f,
                  }),
                  (0, b.jsx)(`span`, {}),
                  (0, b.jsx)(`span`, {
                    className: `min-w-0 text-center`,
                    children: p,
                  }),
                ],
              }),
              (0, b.jsx)(`div`, {
                className: `flex min-w-0 flex-col`,
                children: S.map((e, t) =>
                  (0, b.jsxs)(
                    y.Fragment,
                    {
                      children: [
                        (0, b.jsx)(O, {
                          count: a[t] ?? 0,
                          current: i === t + 1,
                          index: t,
                          intl: r,
                          reset: o,
                        }),
                        t < S.length - 1
                          ? (0, b.jsx)(k, {
                              active: (a[t] ?? 0) > 0,
                              current: i === t + 2,
                              reset: o,
                            })
                          : null,
                      ],
                    },
                    e.name,
                  ),
                ),
              }),
            ],
          }),
        });
      }),
      (M = ({ values: e, setValues: t }) => {
        let r = n(),
          { stage: i } = g(e);
        return (0, b.jsx)(l, {
          children: (0, b.jsx)(f, {
            inputs: [
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.kinaseCascade.control.label`,
                  defaultMessage: `Kinase cascade stage`,
                }),
                ariaValueText: r.formatMessage(
                  {
                    id: `learningBlock.kinaseCascade.control.value`,
                    defaultMessage: `Stage {number} of {total}: {stage}`,
                  },
                  {
                    number: r.formatNumber(i + 1, { useGrouping: !1 }),
                    total: r.formatNumber(S.length + 2, { useGrouping: !1 }),
                    stage: C(i, r),
                  },
                ),
                min: h.min,
                max: h.max,
                step: h.step,
                sliderStyle: `stepped`,
                value: i,
                onChange: (e) =>
                  t(
                    g({ stage: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (N = ({ values: e }) => {
        let t = n(),
          { stage: r } = g(e);
        return (0, b.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, b.jsx)(c, { variant: `title`, children: C(r, t) }),
            (0, b.jsx)(c, { children: w(r, t) }),
          ],
        });
      }));
  }))();
}
P();
export {
  N as KinaseCascadeCaption,
  M as KinaseCascadeControls,
  j as KinaseCascadeVisualization,
};
//# sourceMappingURL=visualization-dc79b2d49a80.js.map
