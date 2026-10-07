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
    h = `` + new URL(`catch@2x-6cfd0f4b78ba.webp?as=url`, import.meta.url).href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`entry-and-reach@2x-2f35e8fbe9e9.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y = `` + new URL(`pull@2x-65cb28a02c63.webp?as=url`, import.meta.url).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`push-and-breathe@2x-583db2031a4a.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(`recovery@2x-95617c661c19.webp?as=url`, import.meta.url).href;
  }))();
}
var T, E, D;
function O() {
  return (O = e(() => {
    ((T = [`entry-and-reach`, `catch`, `pull`, `push-and-breathe`, `recovery`]),
      (E = (e) => ({
        stageIndex: Number.isFinite(e.stageIndex)
          ? Math.max(0, Math.min(T.length - 1, Math.round(e.stageIndex ?? 0)))
          : 0,
      })),
      (D = (e) => T[E(e).stageIndex] ?? T[0]));
  }))();
}
var k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      g(),
      v(),
      b(),
      S(),
      w(),
      O(),
      (k = i()),
      (A = [{ oneX: _ }, { oneX: h }, { oneX: y }, { oneX: x }, { oneX: C }]),
      (j = (e, t) => {
        switch (t) {
          case `entry-and-reach`:
            return {
              title: e.formatMessage({
                id: `learningBlock.freestyleSwimming.entryAndReach.title`,
                defaultMessage: `Entry and reach`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.freestyleSwimming.entryAndReach.sentence`,
                defaultMessage: `Enter in front of the shoulder and reach forward as the other arm finishes; keep the flutter kick small.`,
              }),
            };
          case `catch`:
            return {
              title: e.formatMessage({
                id: `learningBlock.freestyleSwimming.catch.title`,
                defaultMessage: `Catch`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.freestyleSwimming.catch.sentence`,
                defaultMessage: `Tip the hand and forearm down with the elbow high to catch water as the other arm begins its recovery.`,
              }),
            };
          case `pull`:
            return {
              title: e.formatMessage({
                id: `learningBlock.freestyleSwimming.pull.title`,
                defaultMessage: `Pull`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.freestyleSwimming.pull.sentence`,
                defaultMessage: `Press water backward beneath the body with a high elbow as the other arm travels forward and the body rolls.`,
              }),
            };
          case `push-and-breathe`:
            return {
              title: e.formatMessage({
                id: `learningBlock.freestyleSwimming.pushAndBreathe.title`,
                defaultMessage: `Push and breathe`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.freestyleSwimming.pushAndBreathe.sentence`,
                defaultMessage: `Push to the thigh and roll for a brief side breath; keep the lead arm extended and the head in line.`,
              }),
            };
          case `recovery`:
            return {
              title: e.formatMessage({
                id: `learningBlock.freestyleSwimming.recovery.title`,
                defaultMessage: `Recovery`,
              }),
              sentence: e.formatMessage({
                id: `learningBlock.freestyleSwimming.recovery.sentence`,
                defaultMessage: `Lead the relaxed recovery with a bent elbow, return the face down, and bring the hand forward for the next entry.`,
              }),
            };
        }
      }),
      (M = ({ presentationMode: e, values: t }) => {
        "use forget";
        let n = r(),
          i = E(t),
          { title: a, sentence: o } = j(n, D(i));
        return (0, k.jsx)(m, {
          sources: A[i.stageIndex] ?? A[0],
          alt: n.formatMessage(
            {
              id: `learningBlock.freestyleSwimming.visualizationAlt`,
              defaultMessage: `Freestyle swimming cycle: {title}. {sentence}`,
            },
            { title: a, sentence: o },
          ),
          presentationMode: e,
        });
      }),
      (N = ({ setValues: e, values: n }) => {
        "use forget";
        let i = r(),
          o = E(n),
          { title: s } = j(i, D(o));
        return (0, k.jsx)(l, {
          screenReaderContent: (0, k.jsx)(t, {
            id: `learningBlock.freestyleSwimming.controlsDescription`,
            defaultMessage: `Move the freestyle stage slider to follow the entry and reach, catch, pull, push and side breath, and recovery.`,
          }),
          children: (0, k.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.freestyleSwimming.stageLabel`,
                  defaultMessage: `Freestyle stage`,
                }),
                ariaValueText: s,
                min: 1,
                max: T.length,
                step: 1,
                sliderStyle: `stepped`,
                value: o.stageIndex + 1,
                onChange: (t) =>
                  e(
                    E({ stageIndex: t - 1 }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (P = ({ values: e }) => {
        "use forget";
        let { title: t, sentence: n } = j(r(), D(e));
        return (0, k.jsxs)(u, {
          children: [
            (0, k.jsx)(c, { content: t, variant: `title` }),
            (0, k.jsx)(c, { content: n }),
          ],
        });
      }));
  }))();
}
F();
export { P as Caption, N as Controls, M as Visualization };
//# sourceMappingURL=visualization-2e49eec85381.js.map
