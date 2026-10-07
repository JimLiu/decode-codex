import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Oin as n,
  Rin as r,
  Ucn as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { i as l, n as u } from "./format-number-input-b026fe0339b2.js";
import {
  a as d,
  i as f,
  o as p,
  t as m,
} from "./input-selector-0899bf1ff342.js";
var h, g, _, v, y, b, x, S;
function C() {
  return (C = e(() => {
    (c(),
      i(),
      n(),
      l(),
      (h = a()),
      p(),
      (g = o()),
      (_ = (e) => e.match(/[A-Za-z]/)?.[0] ?? e),
      (v = (
        e,
        t,
        n,
        r,
        {
          before: i,
          disabled: a,
          displayValue: o,
          editType: c = s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
          formatValueForInput: l,
          parseInputValue: u,
          mapValue: d,
          options: f,
          optionLabelFormat: p,
          showValueInput: m,
          sliderStyle: h,
          ariaLabel: g,
          ariaValueText: v,
          onActiveChange: y,
          value: b,
          variable: x,
          variableBold: S,
          variableFormat: C,
          unit: w,
        } = {},
      ) => ({
        before: i,
        disabled: a,
        displayValue: o,
        options: f,
        optionLabelFormat: p,
        showValueInput: m,
        sliderStyle: h,
        ariaLabel: g,
        ariaValueText: v,
        variable: x ?? t.variable ?? _(String(e)),
        variableBold: S ?? t.variableBold,
        variableFormat: C ?? t.variableFormat,
        unit: w ?? t.unit,
        formatValueForInput: l,
        parseInputValue: u,
        max: t.max,
        min: t.min,
        step: t.step,
        value: b ?? Number(n[e]),
        onActiveChange: y,
        onChange: (t, n) => {
          let i = d ? d(t) : t;
          r((t) => ({ ...t, [e]: i }), typeof c == `function` ? c(n) : c);
        },
      })),
      (y = (e) =>
        e
          ? e
              .replace(/\\mid/g, `|`)
              .replace(/\\neg/g, `¬`)
              .replace(/\\cap/g, `∩`)
              .replace(/\\cup/g, `∪`)
              .replace(/\\text\{([^}]*)\}/g, `$1`)
              .replace(/\\mathrm\{([^}]*)\}/g, `$1`)
              .replace(/\\[a-zA-Z]+/g, ``)
              .replace(/[{}_^]/g, ``)
              .replace(/\s+/g, ` `)
              .trim().length
          : 0),
      (b = (e) => e.variable),
      (x = (e, t) => {
        let n = e.formatValueForInput ?? ((e, n) => u(t, e, n));
        return Math.max(f(e.min, e.step, n).length, f(e.max, e.step, n).length);
      }),
      (S = ({ inputs: e }) => {
        "use forget";
        let n = r(),
          i = (0, h.useRef)(null),
          [a, o] = (0, h.useState)(),
          s = e.some((e) => e.before),
          c = e.filter((e) => !e.options && e.showValueInput !== !1),
          l = Math.max(0, ...e.map((e) => y(b(e)))),
          u = Math.max(0, ...c.map((e) => x(e, n))),
          f = Math.max(0, ...c.map((e) => y(e.unit))),
          p = e.map((e) => e.variable ?? ``).join(`\0`);
        return (
          (0, h.useLayoutEffect)(() => {
            let e = i.current;
            if (!e) return;
            let t = Array.from(
              e.querySelectorAll(`[data-input-selector-variable]`),
            );
            if (t.length === 0) return;
            let n = () => {
              let n = t.filter(
                  (e) => e.dataset.inputSelectorLabelLayout !== `stacked`,
                ),
                r = n.length
                  ? Math.max(
                      ...n.map((t) => {
                        let n = t.cloneNode(!0);
                        (n.removeAttribute(`data-input-selector-variable`),
                          Object.assign(n.style, {
                            inset: `0 auto auto 0`,
                            maxWidth: `none`,
                            position: `absolute`,
                            visibility: `hidden`,
                            whiteSpace: `nowrap`,
                            width: `max-content`,
                          }),
                          e.appendChild(n));
                        let r = d(n);
                        return (n.remove(), r);
                      }),
                    )
                  : void 0;
              o((e) => (e === r ? e : r));
            };
            if ((n(), typeof ResizeObserver > `u`)) return;
            let r = new ResizeObserver(n);
            t.forEach((e) => r.observe(e));
            let a = new MutationObserver(n);
            return (
              t.forEach((e) =>
                a.observe(e, {
                  attributeFilter: [`data-input-selector-label-layout`],
                }),
              ),
              () => {
                (r.disconnect(), a.disconnect());
              }
            );
          }, [p]),
          (0, g.jsx)(`div`, {
            ref: i,
            "data-input-selector-group": !0,
            className: `grid min-h-fit min-w-0 shrink grow-0 gap-y-3`,
            children: e.map((e, n) =>
              (0, g.jsxs)(
                `div`,
                {
                  className: t(
                    `grid min-w-0 items-center gap-x-2`,
                    s
                      ? `grid-cols-[auto_minmax(0,1fr)]`
                      : `grid-cols-[minmax(0,1fr)]`,
                  ),
                  children: [
                    s
                      ? (e.before ?? (0, g.jsx)(`div`, { "aria-hidden": !0 }))
                      : null,
                    (0, g.jsx)(m, {
                      ...e,
                      groupVariableWidthCh: l,
                      groupVariableWidthPx: a,
                      groupUnitWidthCh: f,
                      groupValueWidthCh: u,
                    }),
                  ],
                },
                n,
              ),
            ),
          })
        );
      }));
  }))();
}
export { v as n, C as r, S as t };
//# sourceMappingURL=input-selector-group-55b516b8b3e2.js.map
