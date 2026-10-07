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
import {
  a as f,
  i as p,
  n as m,
  r as h,
  t as g,
} from "./model-5e0ebac94978.js";
var _, v, y, b, x, S, C, w, T, E;
function D() {
  return (D = e(() => {
    (a(),
      t(),
      o(),
      u(),
      p(),
      (_ = r()),
      (v = `var(--learning-block-color-primary)`),
      (y = `var(--learning-block-color-secondary)`),
      (b = (e) => String(Math.round(e))),
      (x = ({ values: e }) => {
        "use forget";
        let t = h(e);
        return (0, _.jsx)(l, {
          children: (0, _.jsx)(s, {
            content: t.relationshipLatex,
            format: `katex`,
          }),
        });
      }),
      (S = () =>
        (0, _.jsx)(`span`, {
          "aria-hidden": !0,
          className: `block size-4 rounded-full sm:size-[18px]`,
          style: {
            background: `color-mix(in srgb, ${v} 72%, var(--bg-primary))`,
          },
        })),
      (C = ({ itemsPerGroup: e }) =>
        (0, _.jsx)(`div`, {
          "aria-hidden": !0,
          className: `grid h-[74px] w-[70px] place-items-center rounded-2xl sm:h-[82px] sm:w-[78px]`,
          style: {
            background: `color-mix(in srgb, ${y} 8%, var(--bg-primary))`,
          },
          children: (0, _.jsx)(`span`, {
            className: `grid grid-cols-3 place-items-center gap-1`,
            children: Array.from({ length: e }, (e, t) => (0, _.jsx)(S, {}, t)),
          }),
        })),
      (w = ({ groupCount: e, itemsPerGroup: t, ariaLabel: n }) =>
        (0, _.jsx)(`div`, {
          className: `grid h-full w-full place-items-center p-6`,
          children: (0, _.jsx)(`svg`, {
            role: `img`,
            "aria-label": n,
            className: `h-full max-h-[190px] w-full max-w-[220px]`,
            viewBox: `20 4 140 92`,
            children: Array.from({ length: e }, (e, n) => {
              let r = n % 3,
                i = Math.floor(n / 3),
                a = 28 + r * 43,
                o = 10 + i * 39;
              return (0, _.jsxs)(
                `g`,
                {
                  children: [
                    (0, _.jsx)(`rect`, {
                      x: a,
                      y: o,
                      width: 38,
                      height: 34,
                      rx: `8`,
                      fill: `color-mix(in srgb, ${y} 8%, var(--bg-primary))`,
                    }),
                    Array.from({ length: t }, (e, n) => {
                      let r = n % 3,
                        i = Math.floor(n / 3),
                        s = Math.ceil(t / 3),
                        c = i === s - 1 && t % 3 != 0 ? t % 3 : Math.min(3, t),
                        l = (c - 1) * 8,
                        u = a + 19 - l / 2 + Math.min(r, c - 1) * 8,
                        d = o + 17 - ((s - 1) * 8) / 2 + i * 8;
                      return (0, _.jsx)(
                        `circle`,
                        { cx: u, cy: d, r: `3`, fill: v, fillOpacity: `0.72` },
                        n,
                      );
                    }),
                  ],
                },
                n,
              );
            }),
          }),
        })),
      (T = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          a = h(e),
          { groupCount: o, itemsPerGroup: s } = a.safeValues,
          l = r.formatMessage({
            id: `learningBlock.multiplicationAsRepeatedAddition.groupsControl`,
            defaultMessage: `Groups`,
          }),
          u = r.formatMessage({
            id: `learningBlock.multiplicationAsRepeatedAddition.itemsControl`,
            defaultMessage: `In each group`,
          });
        return (0, _.jsx)(c, {
          children: (0, _.jsx)(d, {
            inputs: [
              {
                variable: l,
                variableFormat: `text`,
                min: g.min,
                max: g.max,
                step: g.step,
                value: o,
                formatValueForInput: b,
                ariaLabel: l,
                onChange: (e) => {
                  t(
                    f({ ...a.safeValues, groupCount: e }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                variable: u,
                variableFormat: `text`,
                min: m.min,
                max: m.max,
                step: m.step,
                value: s,
                formatValueForInput: b,
                ariaLabel: u,
                onChange: (e) => {
                  t(
                    f({ ...a.safeValues, itemsPerGroup: e }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (E = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = h(e),
          { groupCount: a, itemsPerGroup: o } = i.safeValues,
          s = r.formatMessage(
            {
              id: `learningBlock.multiplicationAsRepeatedAddition.visualizationLabel`,
              defaultMessage: `{groupCount, plural, one {# equal group} other {# equal groups}} with {itemsPerGroup, plural, one {# item} other {# items}} in each group. Repeated addition is {repeatedAddition}. Multiplication is {groupCount} times {itemsPerGroup}, which also equals {total}.`,
            },
            {
              groupCount: a,
              itemsPerGroup: o,
              repeatedAddition: Array.from({ length: a }, () => o).join(` + `),
              total: i.total,
            },
          );
        return t === `thumbnail`
          ? (0, _.jsx)(w, { groupCount: a, itemsPerGroup: o, ariaLabel: s })
          : (0, _.jsx)(`div`, {
              className: `learning-block-wide-safe-spacing flex h-full w-full items-center justify-center p-6`,
              children: (0, _.jsx)(`div`, {
                className: `flex w-full max-w-[430px] flex-col items-center`,
                children: (0, _.jsx)(`div`, {
                  role: `img`,
                  "aria-label": s,
                  className: `grid grid-cols-3 justify-center gap-x-2.5 gap-y-5 sm:gap-x-3`,
                  children: Array.from({ length: g.max }, (e, t) =>
                    t < a
                      ? (0, _.jsx)(C, { itemsPerGroup: o }, t)
                      : (0, _.jsx)(
                          `div`,
                          {
                            "aria-hidden": !0,
                            className: `invisible h-[74px] w-[70px] sm:h-[82px] sm:w-[78px]`,
                          },
                          t,
                        ),
                  ),
                }),
              }),
            });
      }));
  }))();
}
D();
export { x as Caption, T as Controls, E as Visualization };
//# sourceMappingURL=visualization-599451403d67.js.map
