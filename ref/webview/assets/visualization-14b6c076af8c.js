import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Oin as n,
  Rin as r,
  Ucn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { n as u, r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { n as p, t as m } from "./svg-arrow-110061980a04.js";
var h;
function g() {
  return (g = e(() => {
    h = (e) =>
      typeof e != `number` || !Number.isFinite(e)
        ? 0
        : Math.max(0, Math.min(2, Math.round(e)));
  }))();
}
var _, v, y, b, x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (i(),
      n(),
      o(),
      d(),
      p(),
      g(),
      (_ = a()),
      (v = {
        innate: `var(--learning-block-color-secondary)`,
        adaptive: `var(--learning-block-color-primary)`,
        memory: `var(--learning-block-accent)`,
        other: `var(--learning-block-color-companion)`,
        surface: `var(--learning-block-visualization-surface, var(--bg-primary))`,
        memorySurface: `var(--learning-block-accent-surface)`,
      }),
      (y = { min: 0, max: 2, step: 1, variable: `` }),
      (b = ({ kind: e }) => {
        if (e === `rod`)
          return (0, _.jsx)(`span`, {
            "aria-hidden": !0,
            className: `relative block h-3 w-6 rounded-full border-2`,
            style: { borderColor: v.other, backgroundColor: v.surface },
            children: (0, _.jsx)(`span`, {
              className: `absolute start-1 top-1/2 h-px w-3 -translate-y-1/2`,
              style: { backgroundColor: v.other },
            }),
          });
        let t = e === `matched` ? v.memory : v.other;
        return (0, _.jsxs)(`span`, {
          "aria-hidden": !0,
          className: `relative block h-5 w-5`,
          children: [
            (0, _.jsx)(`span`, {
              className: `absolute start-[3px] top-[3px] h-3.5 w-3.5 rotate-45 rounded-[3px] border-2`,
              style: { borderColor: t, backgroundColor: v.surface },
            }),
            (0, _.jsx)(`span`, {
              className: `absolute start-0 top-2.5 h-px w-5`,
              style: { backgroundColor: t },
            }),
            (0, _.jsx)(`span`, {
              className: `absolute start-2.5 top-0 h-5 w-px`,
              style: { backgroundColor: t },
            }),
          ],
        });
      }),
      (x = ({ variant: e, compact: n = !1 }) =>
        (0, _.jsx)(`span`, {
          "aria-hidden": !0,
          className: t(
            `relative block border-2`,
            n
              ? e === 2
                ? `h-4 w-5`
                : `h-5 w-5`
              : e === 2
                ? `h-7 w-8 sm:h-9 sm:w-10`
                : `h-8 w-8 sm:h-9 sm:w-9`,
          ),
          style: {
            borderColor: v.innate,
            backgroundColor: v.surface,
            borderRadius:
              e === 0 ? `42% 58% 52% 48%` : e === 1 ? `50%` : `58% 42% 62% 38%`,
          },
          children: (0, _.jsx)(`span`, {
            className: t(
              `absolute block border`,
              n
                ? `start-1 top-1 h-2 w-2`
                : `start-2 top-2 h-3 w-3 sm:h-4 sm:w-4`,
            ),
            style: {
              borderColor: v.innate,
              borderRadius:
                e === 0
                  ? `50%`
                  : e === 1
                    ? `40% 60% 65% 35%`
                    : `62% 38% 42% 58%`,
            },
          }),
        })),
      (S = ({ cell: e, matched: n, memory: r = !1, compact: i = !1 }) => {
        let a = r ? v.memory : n ? v.adaptive : v.other;
        return (0, _.jsxs)(`span`, {
          "aria-hidden": !0,
          className: t(
            `relative flex items-center justify-center rounded-full border-2 text-xs font-semibold`,
            i ? `h-5 w-5` : `h-6 w-6`,
          ),
          style: {
            borderColor: a,
            color: a,
            backgroundColor: r ? v.memorySurface : v.surface,
          },
          children: [
            e,
            !i &&
              (0, _.jsxs)(_.Fragment, {
                children: [
                  (0, _.jsx)(`span`, {
                    className: `absolute -end-[4px] top-1 h-1.5 w-1.5 rotate-45 border-e-2 border-t-2 sm:top-[5px]`,
                    style: { borderColor: a },
                  }),
                  (0, _.jsx)(`span`, {
                    className: `absolute -start-[4px] top-3 h-1.5 w-1.5 rotate-[225deg] border-e-2 border-t-2 sm:top-4`,
                    style: { borderColor: a },
                  }),
                ],
              }),
          ],
        });
      }),
      (C = ({ compact: e = !1 }) =>
        (0, _.jsxs)(`span`, {
          "aria-hidden": !0,
          className: t(`relative block border-2`, e ? `h-4 w-6` : `h-6 w-9`),
          style: {
            borderColor: v.innate,
            backgroundColor: v.surface,
            borderRadius: `48% 52% 43% 57%`,
          },
          children: [
            (0, _.jsx)(`span`, {
              className: t(
                `absolute block rounded-full border`,
                e
                  ? `start-1 top-1 h-1.5 w-1.5`
                  : `start-1.5 top-1.5 h-2.5 w-2.5`,
              ),
              style: { borderColor: v.innate },
            }),
            (0, _.jsx)(`span`, {
              className: t(
                `absolute block border-b-2 border-e-2 border-s-2`,
                e ? `-top-1 end-1 h-1 w-2.5` : `-top-1.5 end-1 h-1.5 w-3`,
              ),
              style: { borderColor: v.adaptive },
            }),
            (0, _.jsx)(`span`, {
              className: t(
                `absolute block rotate-45 border`,
                e
                  ? `-top-[5px] end-[7px] h-1 w-1`
                  : `-top-[7px] end-2 h-1.5 w-1.5`,
              ),
              style: {
                borderColor: v.memory,
                backgroundColor: v.memorySurface,
              },
            }),
          ],
        })),
      (w = ({ stage: e }) =>
        (0, _.jsxs)(`svg`, {
          "aria-hidden": !0,
          className: `pointer-events-none absolute inset-x-0 w-full`,
          style: { top: 78, height: 40 },
          viewBox: `0 0 600 62`,
          preserveAspectRatio: `none`,
          children: [
            (0, _.jsx)(m, {
              anchor: { x: 69, y: 3 },
              toward: { x: 64, y: 61 },
              size: 1,
              strokeWidth: e === 0 ? 2.6 : 1.8,
              color: v.innate,
            }),
            (0, _.jsx)(m, {
              anchor: { x: 133, y: 3 },
              toward: { x: 136, y: 61 },
              size: 1,
              strokeWidth: e === 0 ? 2.6 : 1.8,
              color: v.innate,
            }),
            (0, _.jsx)(m, {
              anchor: { x: 258, y: 59 },
              toward: { x: 275, y: 3 },
              size: 1,
              strokeWidth: e === 1 ? 2.6 : 1.8,
              color: v.adaptive,
            }),
            (0, _.jsx)(m, {
              anchor: { x: 341, y: 59 },
              toward: { x: 322, y: 3 },
              size: 1,
              strokeWidth: e === 1 ? 2.6 : 1.8,
              color: v.adaptive,
            }),
            (0, _.jsx)(m, {
              anchor: { x: 456, y: 59 },
              toward: { x: 468, y: 3 },
              size: 1,
              strokeWidth: e === 2 ? 2.6 : 1.8,
              color: v.memory,
            }),
            (0, _.jsx)(m, {
              anchor: { x: 506, y: 59 },
              toward: { x: 506, y: 3 },
              size: 1,
              strokeWidth: e === 2 ? 2.6 : 1.8,
              color: v.memory,
            }),
            (0, _.jsx)(m, {
              anchor: { x: 555, y: 59 },
              toward: { x: 545, y: 3 },
              size: 1,
              strokeWidth: e === 2 ? 2.6 : 1.8,
              color: v.memory,
            }),
            (0, _.jsx)(m, {
              anchor: { x: 178, y: 52 },
              toward: { x: 239, y: 52 },
              size: 1,
              strokeWidth: e === 1 ? 2.5 : 1.8,
              color: v.innate,
            }),
          ],
        })),
      (T = (e, t) =>
        e === 0
          ? {
              title: t.formatMessage({
                id: `learning-block.innate-vs-adaptive-immunity.caption.innate-title`,
                defaultMessage: `Early innate response`,
              }),
              sentence: t.formatMessage({
                id: `learning-block.innate-vs-adaptive-immunity.caption.innate-body`,
                defaultMessage: `Within hours, first responders recognize shared patterns, contain the invader, and present its antigen.`,
              }),
            }
          : e === 1
            ? {
                title: t.formatMessage({
                  id: `learning-block.innate-vs-adaptive-immunity.caption.primary-title`,
                  defaultMessage: `First adaptive exposure`,
                }),
                sentence: t.formatMessage({
                  id: `learning-block.innate-vs-adaptive-immunity.caption.primary-body`,
                  defaultMessage: `Over days, B cells bind native and T cells recognize APC-presented antigen; matching cells expand into memory.`,
                }),
              }
            : {
                title: t.formatMessage({
                  id: `learning-block.innate-vs-adaptive-immunity.caption.secondary-title`,
                  defaultMessage: `Second exposure`,
                }),
                sentence: t.formatMessage({
                  id: `learning-block.innate-vs-adaptive-immunity.caption.secondary-body`,
                  defaultMessage: `Matching memory B and T cells respond sooner and more strongly; a different antigen still needs a first response.`,
                }),
              }),
      (E = ({ values: e, setValues: t }) => {
        let n = r(),
          i = h(e.stage),
          a = [
            n.formatMessage({
              id: `learning-block.innate-vs-adaptive-immunity.control.innate`,
              defaultMessage: `Early innate response`,
            }),
            n.formatMessage({
              id: `learning-block.innate-vs-adaptive-immunity.control.primary`,
              defaultMessage: `First adaptive exposure`,
            }),
            n.formatMessage({
              id: `learning-block.innate-vs-adaptive-immunity.control.secondary`,
              defaultMessage: `Second exposure to the same pathogen`,
            }),
          ];
        return (0, _.jsx)(c, {
          screenReaderContent: n.formatMessage({
            id: `learning-block.innate-vs-adaptive-immunity.control.help`,
            defaultMessage: `Move through the immune-response timeline to compare response speed, specificity, and memory.`,
          }),
          children: (0, _.jsx)(f, {
            inputs: [
              u(`stage`, y, e, t, {
                value: i,
                variable: ``,
                showValueInput: !1,
                sliderStyle: `stepped`,
                ariaLabel: n.formatMessage({
                  id: `learning-block.innate-vs-adaptive-immunity.control.label`,
                  defaultMessage: `Immune-response timeline`,
                }),
                ariaValueText: a[i],
                mapValue: h,
              }),
            ],
          }),
        });
      }),
      (D = ({ values: e }) => {
        let t = r(),
          n = T(h(e.stage), t);
        return (0, _.jsxs)(l, {
          reserveLines: 3,
          children: [
            (0, _.jsx)(s, { variant: `title`, children: n.title }),
            (0, _.jsx)(s, { children: n.sentence }),
          ],
        });
      }),
      (O = ({ values: e, presentationMode: n = `standard` }) => {
        let i = r(),
          a = h(e.stage),
          o = T(a, i);
        if (n === `thumbnail`)
          return (0, _.jsxs)(`div`, {
            role: `img`,
            "aria-label": `${o.title}. ${o.sentence}`,
            className: `relative h-full w-full overflow-hidden`,
            children: [
              (0, _.jsx)(`div`, {
                className: `absolute inset-x-1 top-2 flex items-center justify-center gap-1`,
                children:
                  a === 0
                    ? (0, _.jsxs)(_.Fragment, {
                        children: [
                          (0, _.jsx)(x, { compact: !0, variant: 0 }),
                          (0, _.jsx)(x, { compact: !0, variant: 1 }),
                          (0, _.jsx)(x, { compact: !0, variant: 2 }),
                        ],
                      })
                    : (0, _.jsxs)(_.Fragment, {
                        children: [
                          (0, _.jsx)(S, {
                            cell: `B`,
                            compact: !0,
                            matched: !0,
                            memory: a === 2,
                          }),
                          (0, _.jsx)(S, {
                            cell: `T`,
                            compact: !0,
                            matched: !0,
                            memory: a === 2,
                          }),
                          a === 2 &&
                            (0, _.jsx)(S, {
                              cell: `B`,
                              compact: !0,
                              matched: !0,
                              memory: !0,
                            }),
                        ],
                      }),
              }),
              (0, _.jsxs)(`svg`, {
                "aria-hidden": !0,
                className: `pointer-events-none absolute inset-x-0 top-[30px] h-5 w-full`,
                viewBox: `0 0 80 20`,
                preserveAspectRatio: `none`,
                children: [
                  (0, _.jsx)(m, {
                    anchor: a === 0 ? { x: 24, y: 1 } : { x: 34, y: 19 },
                    toward: a === 0 ? { x: 29, y: 19 } : { x: 29, y: 1 },
                    size: 1,
                    strokeWidth: 1.7,
                    color: a === 0 ? v.innate : v.adaptive,
                  }),
                  (0, _.jsx)(m, {
                    anchor: a === 0 ? { x: 55, y: 1 } : { x: 47, y: 19 },
                    toward: a === 0 ? { x: 50, y: 19 } : { x: 52, y: 1 },
                    size: 1,
                    strokeWidth: 1.7,
                    color: a === 0 ? v.innate : v.memory,
                  }),
                ],
              }),
              (0, _.jsxs)(`div`, {
                className: `absolute inset-x-1 bottom-1 flex items-center justify-center gap-1`,
                children: [
                  (0, _.jsx)(b, { kind: `matched` }),
                  a === 0
                    ? (0, _.jsx)(b, { kind: `rod` })
                    : a === 1
                      ? (0, _.jsx)(C, { compact: !0 })
                      : null,
                ],
              }),
            ],
          });
        let s = [
          {
            title: i.formatMessage({
              id: `learning-block.innate-vs-adaptive-immunity.visual.hours`,
              defaultMessage: `Innate · hours`,
            }),
            color: v.innate,
          },
          {
            title: i.formatMessage({
              id: `learning-block.innate-vs-adaptive-immunity.visual.days`,
              defaultMessage: `First · days`,
            }),
            color: v.adaptive,
          },
          {
            title: i.formatMessage({
              id: `learning-block.innate-vs-adaptive-immunity.visual.reexposure`,
              defaultMessage: `Same · hours`,
            }),
            color: v.memory,
          },
        ];
        return (0, _.jsx)(`div`, {
          role: `img`,
          "aria-label": `${o.title}. ${o.sentence}`,
          className: `text-token-text-primary flex w-full min-w-0 items-center justify-center px-6 pb-6`,
          style: { height: 284 },
          children: (0, _.jsxs)(`div`, {
            className: `flex h-full min-h-0 w-full min-w-0 flex-col`,
            children: [
              (0, _.jsx)(`div`, {
                className: `grid min-h-8 grid-cols-3 items-end gap-2 text-center sm:gap-4`,
                children: s.map((e, n) =>
                  (0, _.jsx)(
                    `div`,
                    {
                      className: t(
                        `min-w-0 border-b-2 pb-1`,
                        a === n && `border-b-[3px]`,
                      ),
                      style: { borderColor: e.color },
                      children: (0, _.jsx)(`div`, {
                        className: `text-xs leading-4 font-semibold`,
                        children: e.title,
                      }),
                    },
                    e.title,
                  ),
                ),
              }),
              (0, _.jsxs)(`div`, {
                className: `relative mt-2 min-h-0 flex-1`,
                children: [
                  (0, _.jsxs)(`div`, {
                    className: `absolute inset-x-0 top-0 grid grid-cols-3 items-start`,
                    children: [
                      (0, _.jsxs)(`div`, {
                        className: `flex h-[76px] items-start justify-center gap-1 pt-3 sm:gap-2`,
                        children: [
                          (0, _.jsx)(x, { variant: 0 }),
                          (0, _.jsx)(x, { variant: 1 }),
                          (0, _.jsx)(x, { variant: 2 }),
                        ],
                      }),
                      (0, _.jsxs)(`div`, {
                        className: `mx-auto grid grid-cols-3 justify-items-center gap-x-1 gap-y-1 sm:gap-x-2`,
                        children: [
                          (0, _.jsx)(S, { cell: `B`, matched: !0 }),
                          (0, _.jsx)(S, { cell: `T`, matched: !1 }),
                          (0, _.jsx)(S, { cell: `B`, matched: !1 }),
                          (0, _.jsx)(S, { cell: `T`, matched: !0 }),
                          (0, _.jsx)(S, { cell: `B`, matched: !1 }),
                          (0, _.jsx)(S, { cell: `T`, matched: !1 }),
                        ],
                      }),
                      (0, _.jsxs)(`div`, {
                        className: `mx-auto grid grid-cols-3 justify-items-center gap-x-1 gap-y-1 sm:gap-x-2`,
                        children: [
                          (0, _.jsx)(S, { cell: `B`, matched: !0, memory: !0 }),
                          (0, _.jsx)(S, { cell: `T`, matched: !0, memory: !0 }),
                          (0, _.jsx)(S, { cell: `B`, matched: !0, memory: !0 }),
                          (0, _.jsx)(S, { cell: `T`, matched: !0, memory: !0 }),
                          (0, _.jsx)(S, { cell: `B`, matched: !0, memory: !0 }),
                          (0, _.jsx)(S, { cell: `T`, matched: !0, memory: !0 }),
                          (0, _.jsx)(S, { cell: `B`, matched: !0, memory: !0 }),
                          (0, _.jsx)(S, { cell: `T`, matched: !0, memory: !0 }),
                          (0, _.jsx)(S, { cell: `B`, matched: !0, memory: !0 }),
                        ],
                      }),
                    ],
                  }),
                  (0, _.jsx)(w, { stage: a }),
                  (0, _.jsxs)(`div`, {
                    className: `absolute inset-x-0 grid grid-cols-3 items-start gap-2 text-center sm:gap-4`,
                    style: { top: 106 },
                    children: [
                      (0, _.jsxs)(`div`, {
                        className: `flex min-w-0 flex-col items-center gap-1`,
                        children: [
                          (0, _.jsxs)(`div`, {
                            className: `flex h-6 items-center gap-1 sm:gap-2`,
                            children: [
                              (0, _.jsx)(b, { kind: `matched` }),
                              (0, _.jsx)(b, { kind: `rod` }),
                              (0, _.jsx)(b, { kind: `other` }),
                            ],
                          }),
                          (0, _.jsx)(`span`, {
                            className: `text-token-text-secondary text-xs leading-4`,
                            children: i.formatMessage({
                              id: `learning-block.innate-vs-adaptive-immunity.visual.shared-patterns`,
                              defaultMessage: `Broad patterns`,
                            }),
                          }),
                        ],
                      }),
                      (0, _.jsxs)(`div`, {
                        className: `flex min-w-0 flex-col items-center gap-1`,
                        children: [
                          (0, _.jsxs)(`div`, {
                            className: `flex h-6 items-center gap-1 sm:gap-2`,
                            children: [
                              (0, _.jsx)(b, { kind: `matched` }),
                              (0, _.jsx)(C, {}),
                            ],
                          }),
                          (0, _.jsx)(`span`, {
                            className: `text-token-text-secondary text-xs leading-4`,
                            children: i.formatMessage({
                              id: `learning-block.innate-vs-adaptive-immunity.visual.presented-antigen`,
                              defaultMessage: `B: native · T: APC`,
                            }),
                          }),
                        ],
                      }),
                      (0, _.jsxs)(`div`, {
                        className: `flex min-w-0 flex-col items-center gap-1`,
                        children: [
                          (0, _.jsx)(`div`, {
                            className: `flex h-6 items-center`,
                            children: (0, _.jsx)(b, { kind: `matched` }),
                          }),
                          (0, _.jsx)(`span`, {
                            className: `text-token-text-secondary text-xs leading-4`,
                            children: i.formatMessage({
                              id: `learning-block.innate-vs-adaptive-immunity.visual.same-antigen`,
                              defaultMessage: `Same antigen`,
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, _.jsxs)(`div`, {
                className: `mt-1 min-w-0`,
                children: [
                  (0, _.jsxs)(`div`, {
                    className: `bg-token-border-default relative h-px`,
                    children: [
                      (0, _.jsx)(`span`, {
                        className: `absolute start-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full`,
                        style: { backgroundColor: v.innate },
                      }),
                      (0, _.jsx)(`span`, {
                        className: `absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full`,
                        style: { backgroundColor: v.adaptive, left: `49%` },
                      }),
                      (0, _.jsx)(`span`, {
                        className: `absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full`,
                        style: { backgroundColor: v.memory, left: `70%` },
                      }),
                      (0, _.jsx)(`span`, {
                        className: `absolute end-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full`,
                        style: { backgroundColor: v.memory },
                      }),
                    ],
                  }),
                  (0, _.jsxs)(`div`, {
                    className: `text-token-text-secondary mt-1 grid grid-cols-2 gap-2 text-xs leading-4`,
                    children: [
                      (0, _.jsx)(`span`, {
                        className: `text-start`,
                        children: i.formatMessage({
                          id: `learning-block.innate-vs-adaptive-immunity.visual.first-entry`,
                          defaultMessage: `First → days`,
                        }),
                      }),
                      (0, _.jsx)(`span`, {
                        className: `text-end`,
                        children: i.formatMessage({
                          id: `learning-block.innate-vs-adaptive-immunity.visual.second-entry`,
                          defaultMessage: `Same → hours`,
                        }),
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
k();
export { D as Caption, E as Controls, O as Visualization };
//# sourceMappingURL=visualization-14b6c076af8c.js.map
