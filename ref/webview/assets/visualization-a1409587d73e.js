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
  n as p,
  t as m,
} from "./responsive-image-visualization-5223abab8325.js";
var h;
function g() {
  return (g = e(() => {
    h = `` + new URL(`aim@2x-e14370ccabd4.webp?as=url`, import.meta.url).href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ = `` + new URL(`pull@2x-76161c4c2f85.webp?as=url`, import.meta.url).href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` + new URL(`squeeze@2x-4010db9996d9.webp?as=url`, import.meta.url).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x = `` + new URL(`sweep@2x-16692cd84a31.webp?as=url`, import.meta.url).href;
  }))();
}
var C, w, T;
function E() {
  return (E = e(() => {
    ((C = [`pull`, `aim`, `squeeze`, `sweep`]),
      (w = (e) => ({
        stageIndex: Number.isFinite(e.stageIndex)
          ? Math.min(C.length - 1, Math.max(0, Math.round(e.stageIndex)))
          : 0,
      })),
      (T = (e) => C[w(e).stageIndex] ?? `pull`));
  }))();
}
var D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      g(),
      v(),
      b(),
      S(),
      E(),
      (D = i()),
      (O = {
        pull: { oneX: _ },
        aim: { oneX: h },
        squeeze: { oneX: y },
        sweep: { oneX: x },
      }),
      (k = (e, t) => {
        switch (t) {
          case `pull`:
            return {
              title: e.formatMessage({
                id: `learningBlock.fireExtinguisherPass.pull.title`,
                defaultMessage: `Pull the pin`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.fireExtinguisherPass.pull.sentence`,
                defaultMessage: `Pull the safety pin to unlock the handle; no agent is released.`,
              }),
            };
          case `aim`:
            return {
              title: e.formatMessage({
                id: `learningBlock.fireExtinguisherPass.aim.title`,
                defaultMessage: `Aim at the base`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.fireExtinguisherPass.aim.sentence`,
                defaultMessage: `Aim the nozzle low at the burning fuel, not at the flames.`,
              }),
            };
          case `squeeze`:
            return {
              title: e.formatMessage({
                id: `learningBlock.fireExtinguisherPass.squeeze.title`,
                defaultMessage: `Squeeze the handle`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.fireExtinguisherPass.squeeze.sentence`,
                defaultMessage: `Squeeze the handle to discharge agent at the base of the fire.`,
              }),
            };
          case `sweep`:
            return {
              title: e.formatMessage({
                id: `learningBlock.fireExtinguisherPass.sweep.title`,
                defaultMessage: `Sweep side to side`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.fireExtinguisherPass.sweep.sentence`,
                defaultMessage: `Keep squeezing and sweep across the base until the fire is out.`,
              }),
            };
        }
      }),
      (A = ({ presentationMode: e, values: t }) => {
        "use forget";
        let n = r(),
          i = T(t),
          { title: a, sentence: o } = k(n, i),
          s = n.formatMessage(
            {
              id: `learningBlock.fireExtinguisherPass.visualizationAlt`,
              defaultMessage: `PASS fire-extinguisher method: {title}. {sentence} The operator remains a safe distance from a small fire with a clear escape route.`,
            },
            { title: a, sentence: o },
          );
        return (0, D.jsx)(m, { sources: O[i], alt: s, presentationMode: e });
      }),
      (j = ({ setValues: e, values: n }) => {
        "use forget";
        let i = r(),
          o = w(n),
          s = k(i, T(o));
        return (0, D.jsx)(l, {
          screenReaderContent: (0, D.jsx)(t, {
            id: `learningBlock.fireExtinguisherPass.controlsDescription`,
            defaultMessage: `Move the PASS-step slider to compare Pull, Aim, Squeeze, and Sweep.`,
          }),
          children: (0, D.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.fireExtinguisherPass.stepLabel`,
                  defaultMessage: `PASS step`,
                }),
                ariaValueText: s.title,
                min: 1,
                max: C.length,
                step: 1,
                sliderStyle: `stepped`,
                value: o.stageIndex + 1,
                onChange: (t) =>
                  e(
                    w({ stageIndex: t - 1 }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (M = ({ values: e }) => {
        "use forget";
        let { title: t, sentence: n } = k(r(), T(e));
        return (0, D.jsxs)(u, {
          children: [
            (0, D.jsx)(c, { content: t, variant: `title` }),
            (0, D.jsx)(c, { content: n }),
          ],
        });
      }));
  }))();
}
N();
export { M as Caption, j as Controls, A as Visualization };
//# sourceMappingURL=visualization-a1409587d73e.js.map
