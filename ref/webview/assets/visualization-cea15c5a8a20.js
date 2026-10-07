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
    h =
      `` +
      new URL(`hook-and-position@2x-ec59203c519b.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var _;
function v() {
  return (v = e(() => {
    _ =
      `` +
      new URL(`lock-and-check@2x-864a682b31a4.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(`ratchet-to-tension@2x-62a7c1dea8ec.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    x =
      `` +
      new URL(`release-and-remove@2x-4d1c6640d92d.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var C;
function w() {
  return (w = e(() => {
    C =
      `` +
      new URL(
        `thread-and-pull-slack@2x-fa45c4829f4e.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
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
      (T = i()),
      (E = [{ oneX: h }, { oneX: C }, { oneX: y }, { oneX: _ }, { oneX: x }]),
      (D = (e) =>
        Number.isFinite(e) ? Math.min(Math.max(Math.round(e), 0), 4) : 0),
      (O = (e, t) => {
        switch (D(t)) {
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.usingARatchetStrap.stage.thread.title`,
                defaultMessage: `Thread and pull slack`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.usingARatchetStrap.stage.thread.summary`,
                defaultMessage: `Feed the free end through the slotted mandrel, then pull it snug before ratcheting.`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.usingARatchetStrap.stage.tension.title`,
                defaultMessage: `Ratchet to tension`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.usingARatchetStrap.stage.tension.summary`,
                defaultMessage: `Pump the handle to wind a small, aligned amount of flat webbing and tension the load.`,
              }),
            };
          case 3:
            return {
              title: e.formatMessage({
                id: `learningBlock.usingARatchetStrap.stage.lock.title`,
                defaultMessage: `Lock and check`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.usingARatchetStrap.stage.lock.summary`,
                defaultMessage: `Fully close the handle, secure the tail, and check both hooks and the restrained load.`,
              }),
            };
          case 4:
            return {
              title: e.formatMessage({
                id: `learningBlock.usingARatchetStrap.stage.release.title`,
                defaultMessage: `Release and remove`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.usingARatchetStrap.stage.release.summary`,
                defaultMessage: `Stabilize the load, hold the release latch, and open the handle fully to loosen and withdraw the webbing.`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.usingARatchetStrap.stage.position.title`,
                defaultMessage: `Hook and position`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.usingARatchetStrap.stage.position.summary`,
                defaultMessage: `Seat both hooks in sound anchors and lay serviceable webbing flat across the load without twists or knots.`,
              }),
            };
        }
      }),
      (k = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = D(e.stageIndex),
          { title: a, summary: o } = O(n, i);
        return (0, T.jsx)(m, {
          sources: E[i] ?? E[0],
          alt: n.formatMessage(
            {
              id: `learningBlock.usingARatchetStrap.visualizationAlt`,
              defaultMessage: `Ratchet-strap sequence: {title}. {summary}`,
            },
            { title: a, summary: o },
          ),
          presentationMode: t,
        });
      }),
      (A = ({ values: e }) => {
        "use forget";
        let { title: t, summary: n } = O(r(), e.stageIndex);
        return (0, T.jsxs)(u, {
          children: [
            (0, T.jsx)(c, { content: t, variant: `title` }),
            (0, T.jsx)(c, { content: n }),
          ],
        });
      }),
      (j = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = D(e.stageIndex),
          { title: s } = O(i, o);
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.usingARatchetStrap.controlsDescription`,
            defaultMessage: `Move the stage slider to inspect each step of securing and releasing a ratchet strap.`,
          }),
          children: (0, T.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.usingARatchetStrap.stageSelector`,
                  defaultMessage: `Ratchet-strap stage`,
                }),
                ariaValueText: s,
                min: 1,
                max: 5,
                step: 1,
                sliderStyle: `stepped`,
                value: o + 1,
                onChange: (e) =>
                  n(
                    { stageIndex: D(e - 1) },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
M();
export {
  A as RatchetStrapCaption,
  j as RatchetStrapControls,
  k as RatchetStrapVisualization,
};
//# sourceMappingURL=visualization-cea15c5a8a20.js.map
