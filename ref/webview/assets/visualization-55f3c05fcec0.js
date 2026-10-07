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
import {
  a as p,
  i as m,
  n as h,
  o as g,
  r as _,
  s as v,
} from "./model-b09af98071e8.js";
var y, b, x, S, C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (o(),
      n(),
      s(),
      d(),
      g(),
      (y = i()),
      (b = `var(--learning-block-accent)`),
      (x = `var(--learning-block-accent-surface)`),
      (S = [
        { id: `main-open`, code: `function main() {` },
        {
          id: `main-call-checkout`,
          code: `  const total = checkout();`,
          activeStep: 0,
        },
        { id: `main-use-result`, code: `  console.log(total);`, activeStep: 8 },
        { id: `main-close`, code: `}` },
        { id: `space-after-main`, code: `` },
        { id: `checkout-open`, code: `function checkout() {` },
        {
          id: `checkout-call-subtotal`,
          code: `  const base = subtotal();`,
          activeStep: 1,
        },
        {
          id: `checkout-call-add-tax`,
          code: `  const net = addTax(base);`,
          activeStep: 3,
        },
        {
          id: `checkout-call-format`,
          code: `  const out = format(net);`,
          activeStep: 5,
        },
        { id: `checkout-return`, code: `  return out;`, activeStep: 7 },
        { id: `checkout-close`, code: `}` },
        { id: `space-after-checkout`, code: `` },
        {
          id: `subtotal-return`,
          code: `const subtotal = () => 24;`,
          activeStep: 2,
        },
        {
          id: `add-tax-return`,
          code: `const addTax=n => n*1.08;`,
          activeStep: 4,
        },
        {
          id: `format-return`,
          code: "const format=n => `$${n}`;",
          activeStep: 6,
        },
      ]),
      (C = (e, t) => {
        switch (e) {
          case `main-calls-checkout`:
            return t.formatMessage(
              {
                id: `learningBlock.functionCallStack.control.mainCallsCheckout`,
                defaultMessage: `{functionName} is ready to call {callee}`,
              },
              { functionName: `main`, callee: `checkout` },
            );
          case `checkout-calls-subtotal`:
            return t.formatMessage(
              {
                id: `learningBlock.functionCallStack.control.checkoutCallsSubtotal`,
                defaultMessage: `{functionName} is ready to call {callee}`,
              },
              { functionName: `checkout`, callee: `subtotal` },
            );
          case `subtotal-returns`:
            return t.formatMessage(
              {
                id: `learningBlock.functionCallStack.control.subtotalReturns`,
                defaultMessage: `{functionName} returns {value}`,
              },
              { functionName: `subtotal`, value: `24` },
            );
          case `checkout-calls-add-tax`:
            return t.formatMessage(
              {
                id: `learningBlock.functionCallStack.control.checkoutCallsAddTax`,
                defaultMessage: `{functionName} is ready to call {callee}`,
              },
              { functionName: `checkout`, callee: `addTax` },
            );
          case `add-tax-returns`:
            return t.formatMessage(
              {
                id: `learningBlock.functionCallStack.control.addTaxReturns`,
                defaultMessage: `{functionName} returns {value}`,
              },
              { functionName: `addTax`, value: `25.92` },
            );
          case `checkout-calls-format`:
            return t.formatMessage(
              {
                id: `learningBlock.functionCallStack.control.checkoutCallsFormat`,
                defaultMessage: `{functionName} is ready to call {callee}`,
              },
              { functionName: `checkout`, callee: `format` },
            );
          case `format-returns`:
            return t.formatMessage(
              {
                id: `learningBlock.functionCallStack.control.formatReturns`,
                defaultMessage: `{functionName} returns {value}`,
              },
              { functionName: `format`, value: `$25.92` },
            );
          case `checkout-returns`:
            return t.formatMessage(
              {
                id: `learningBlock.functionCallStack.control.checkoutReturns`,
                defaultMessage: `{functionName} returns {value}`,
              },
              { functionName: `checkout`, value: `$25.92` },
            );
          case `main-uses-result`:
            return t.formatMessage(
              {
                id: `learningBlock.functionCallStack.control.mainUsesResult`,
                defaultMessage: `{functionName} resumes and uses {value}`,
              },
              { functionName: `main`, value: `$25.92` },
            );
        }
      }),
      (w = (e, t) => {
        switch (e.key) {
          case `main-calls-checkout`:
            return t.formatMessage(
              {
                id: `learningBlock.functionCallStack.caption.mainCallsCheckout`,
                defaultMessage: `{caller} is on top; calling {callee} will push {callee} above it`,
              },
              { caller: `main`, callee: `checkout` },
            );
          case `checkout-calls-subtotal`:
            return t.formatMessage(
              {
                id: `learningBlock.functionCallStack.caption.checkoutCallsSubtotal`,
                defaultMessage: `{callee} was pushed on top; {caller} waits below while {callee} calls {next}`,
              },
              { caller: `main`, callee: `checkout`, next: `subtotal` },
            );
          case `subtotal-returns`:
            return t.formatMessage(
              {
                id: `learningBlock.functionCallStack.caption.subtotalReturns`,
                defaultMessage: `{functionName} is on top; returning {value} will pop only that frame`,
              },
              { functionName: `subtotal`, value: `24` },
            );
          case `checkout-calls-add-tax`:
            return t.formatMessage(
              {
                id: `learningBlock.functionCallStack.caption.checkoutCallsAddTax`,
                defaultMessage: `{returned} popped; {caller} resumes with {value} and will push {callee}`,
              },
              {
                returned: `subtotal`,
                caller: `checkout`,
                value: `24`,
                callee: `addTax`,
              },
            );
          case `add-tax-returns`:
            return t.formatMessage(
              {
                id: `learningBlock.functionCallStack.caption.addTaxReturns`,
                defaultMessage: `{functionName} is on top; returning {value} will pop only that frame`,
              },
              { functionName: `addTax`, value: `25.92` },
            );
          case `checkout-calls-format`:
            return t.formatMessage(
              {
                id: `learningBlock.functionCallStack.caption.checkoutCallsFormat`,
                defaultMessage: `{returned} popped; {caller} resumes with {value} and will push {callee}`,
              },
              {
                returned: `addTax`,
                caller: `checkout`,
                value: `25.92`,
                callee: `format`,
              },
            );
          case `format-returns`:
            return t.formatMessage(
              {
                id: `learningBlock.functionCallStack.caption.formatReturns`,
                defaultMessage: `{functionName} is on top; returning {value} will pop only that frame`,
              },
              { functionName: `format`, value: `$25.92` },
            );
          case `checkout-returns`:
            return t.formatMessage(
              {
                id: `learningBlock.functionCallStack.caption.checkoutReturns`,
                defaultMessage: `{returned} popped; {caller} resumes with {value} and now returns it`,
              },
              { returned: `format`, caller: `checkout`, value: `$25.92` },
            );
          case `main-uses-result`:
            return t.formatMessage(
              {
                id: `learningBlock.functionCallStack.caption.mainUsesResult`,
                defaultMessage: `{returned} popped; {caller} resumes at the bottom frame and uses {value}`,
              },
              { returned: `checkout`, caller: `main`, value: `$25.92` },
            );
        }
      }),
      (T = (e, t) => {
        switch (e.kind) {
          case `call`:
            return t.formatMessage({
              id: `learningBlock.functionCallStack.kind.call`,
              defaultMessage: `Call`,
            });
          case `return`:
            return t.formatMessage({
              id: `learningBlock.functionCallStack.kind.return`,
              defaultMessage: `Return`,
            });
          case `resume`:
            return t.formatMessage({
              id: `learningBlock.functionCallStack.kind.resume`,
              defaultMessage: `Resume`,
            });
        }
      }),
      (E = ({ frames: e }) => {
        let n = r(),
          i = e[e.length - 1];
        return (0, y.jsxs)(`div`, {
          className: `mt-auto w-full`,
          children: [
            (0, y.jsx)(`div`, {
              className: `mb-1 text-center text-xs font-semibold`,
              style: { color: b },
              children: (0, y.jsx)(t, {
                id: `learningBlock.functionCallStack.top`,
                defaultMessage: `TOP`,
              }),
            }),
            (0, y.jsx)(`div`, {
              className: `grid gap-1`,
              children: [...e].reverse().map((t, r) => {
                let a = t === i && r === 0,
                  o = e.length - r - 1;
                return (0, y.jsx)(
                  `div`,
                  {
                    "data-stack-frame": t,
                    "data-stack-position": o,
                    "data-current-frame": a || void 0,
                    className: [
                      `flex min-w-0 items-center justify-center rounded-lg border text-center text-xs font-semibold break-words`,
                      `min-h-10 px-2 py-2`,
                      a
                        ? `border-2 bg-[var(--learning-block-accent-surface)]`
                        : `border-token-border-heavy bg-token-bg-secondary`,
                    ].join(` `),
                    style: a ? { borderColor: b } : void 0,
                    "aria-label": a
                      ? n.formatMessage(
                          {
                            id: `learningBlock.functionCallStack.currentFrameAria`,
                            defaultMessage: `{functionName}, current top frame`,
                          },
                          { functionName: t },
                        )
                      : n.formatMessage(
                          {
                            id: `learningBlock.functionCallStack.suspendedFrameAria`,
                            defaultMessage: `{functionName}, suspended caller`,
                          },
                          { functionName: t },
                        ),
                    children: (0, y.jsx)(`span`, {
                      className: `min-w-0`,
                      children: t,
                    }),
                  },
                  `${t}-${o}`,
                );
              }),
            }),
            (0, y.jsx)(`div`, {
              className: `text-token-text-tertiary mt-1 text-center text-xs`,
              children: (0, y.jsx)(t, {
                id: `learningBlock.functionCallStack.bottom`,
                defaultMessage: `BOTTOM`,
              }),
            }),
          ],
        });
      }),
      (D = ({ selectedIndex: e }) =>
        (0, y.jsx)(`div`, {
          "aria-hidden": !0,
          className: `border-token-border-default bg-token-main-surface-secondary overflow-hidden rounded-lg border py-1 font-mono`,
          "data-function-call-stack-code": !0,
          style: { fontSize: 11, lineHeight: `15px` },
          children: S.map((t) => {
            let n = t.activeStep === e,
              r =
                t.activeStep == null
                  ? `context`
                  : n
                    ? `current`
                    : t.activeStep < e
                      ? `visited`
                      : `upcoming`;
            return (0, y.jsx)(
              `div`,
              {
                className: [
                  `min-w-0 border-s-2 px-2`,
                  n
                    ? `text-token-text-primary bg-[var(--learning-block-accent-surface)]`
                    : `text-token-text-secondary border-transparent`,
                ].join(` `),
                "data-code-line": t.id,
                "data-active-step": t.activeStep,
                "data-code-line-status": r,
                "data-current-code-line": n || void 0,
                style: n ? { borderInlineStartColor: b } : void 0,
                children: (0, y.jsx)(`code`, {
                  className: `block min-w-0 whitespace-pre`,
                  children: t.code || ` `,
                }),
              },
              t.id,
            );
          }),
        })),
      (O = ({ moment: e, stepIndex: t, ariaLabel: n }) =>
        (0, y.jsxs)(`div`, {
          className: `text-token-text-primary grid h-full w-full gap-3 p-4`,
          "data-function-call-stack-layout": !0,
          role: `img`,
          "aria-label": n,
          style: { gridTemplateColumns: `minmax(0, 2fr) minmax(92px, 1fr)` },
          children: [
            (0, y.jsx)(`div`, {
              className: `flex min-w-0 flex-col justify-center gap-0.5`,
              "aria-hidden": !0,
              children: h.map((e, n) => {
                let r = n === t,
                  i = n < t,
                  a = r || i ? b : `var(--border-heavy)`;
                return (0, y.jsxs)(
                  `div`,
                  {
                    className: `flex h-2 min-w-0 items-center gap-1 rounded-sm px-0.5`,
                    "data-thumbnail-current-step": r || void 0,
                    "data-thumbnail-trace-step": e.key,
                    style: r ? { backgroundColor: x } : void 0,
                    children: [
                      (0, y.jsx)(`span`, {
                        className: `size-1.5 shrink-0 rounded-full`,
                        style: { backgroundColor: a },
                      }),
                      (0, y.jsx)(`span`, {
                        className: `h-1 min-w-0 flex-1 rounded-full`,
                        style: {
                          backgroundColor: a,
                          opacity: r ? 1 : i ? 0.55 : 0.45,
                        },
                      }),
                    ],
                  },
                  e.key,
                );
              }),
            }),
            (0, y.jsx)(`div`, {
              className: `flex min-h-0 min-w-0 flex-col justify-end gap-0.5`,
              "aria-hidden": !0,
              children: [...e.frames].reverse().map((t, n) => {
                let r = e.frames.length - n - 1,
                  i = n === 0;
                return (0, y.jsx)(
                  `div`,
                  {
                    className: [
                      `min-h-5 rounded-lg border`,
                      i
                        ? `border-2 bg-[var(--learning-block-accent-surface)]`
                        : `border-token-border-heavy bg-token-bg-secondary`,
                    ].join(` `),
                    "data-stack-frame": t,
                    "data-stack-position": r,
                    "data-current-frame": i || void 0,
                    style: i ? { borderColor: b } : void 0,
                  },
                  `${t}-${r}`,
                );
              }),
            }),
          ],
        })),
      (k = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = m(e);
        return (0, y.jsx)(u, { children: (0, y.jsx)(c, { content: w(n, t) }) });
      }),
      (A = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = v(e),
          s = m(o),
          c = i.formatMessage({
            id: `learningBlock.functionCallStack.momentControl`,
            defaultMessage: `Moment`,
          });
        return (0, y.jsx)(l, {
          screenReaderContent: (0, y.jsx)(t, {
            id: `learningBlock.functionCallStack.controlsDescription`,
            defaultMessage: `Select a program moment to compare the highlighted code line with the active call stack.`,
          }),
          children: (0, y.jsx)(f, {
            inputs: [
              {
                variable: c,
                variableFormat: `text`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.functionCallStack.momentControlAria`,
                  defaultMessage: `Program moment`,
                }),
                ariaValueText: C(s.key, i),
                min: _.min,
                max: _.max,
                step: _.step,
                sliderStyle: `stepped`,
                value: o.stepIndex,
                formatValueForInput: (e) => String(Math.round(e) + 1),
                parseInputValue: (e) => Number.parseFloat(e) - 1,
                onChange: (e) => {
                  n(
                    v({ stepIndex: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (j = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = v(e),
          o = m(a),
          s = p(o),
          c = C(o.key, i),
          l = o.frames.join(`, `),
          u = i.formatMessage(
            {
              id: `learningBlock.functionCallStack.visualizationDescription`,
              defaultMessage: `{moment}. Active stack from bottom to top: {stack}. {top} is the current top frame. Event type: {eventKind}.`,
            },
            { moment: c, stack: l, top: s, eventKind: T(o, i) },
          );
        return n === `thumbnail`
          ? (0, y.jsx)(O, { moment: o, stepIndex: a.stepIndex, ariaLabel: u })
          : (0, y.jsx)(`div`, {
              className: `text-token-text-primary learning-block-wide-safe-spacing mx-auto flex max-h-[380px] w-full max-w-[640px] min-w-0 flex-col px-4 py-3`,
              role: `img`,
              "aria-label": u,
              children: (0, y.jsxs)(`div`, {
                className: `grid min-h-0 gap-3`,
                "data-function-call-stack-layout": !0,
                style: { gridTemplateColumns: `minmax(0, 1fr) 78px` },
                children: [
                  (0, y.jsxs)(`div`, {
                    className: `min-w-0`,
                    children: [
                      (0, y.jsx)(`div`, {
                        className: `text-token-text-secondary mb-1 text-xs font-semibold`,
                        children: (0, y.jsx)(t, {
                          id: `learningBlock.functionCallStack.code`,
                          defaultMessage: `Code`,
                        }),
                      }),
                      (0, y.jsx)(D, { selectedIndex: a.stepIndex }),
                    ],
                  }),
                  (0, y.jsxs)(`div`, {
                    className: `flex min-h-0 min-w-0 flex-col`,
                    children: [
                      (0, y.jsx)(`div`, {
                        className: `text-token-text-secondary mb-1 text-center text-xs font-semibold`,
                        children: (0, y.jsx)(t, {
                          id: `learningBlock.functionCallStack.callStack`,
                          defaultMessage: `Call stack`,
                        }),
                      }),
                      (0, y.jsx)(E, { frames: o.frames }),
                    ],
                  }),
                ],
              }),
            });
      }));
  }))();
}
M();
export {
  k as FunctionCallStackCaption,
  A as FunctionCallStackControls,
  j as FunctionCallStackVisualization,
};
//# sourceMappingURL=visualization-55f3c05fcec0.js.map
