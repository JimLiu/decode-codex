import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./use-learning-block-time-state-f74d8abc1740.js";
import { i as s, n as c } from "./visualization-animations-af8398eaaec2.js";
var l, u;
function d() {
  return (d = e(() => {
    (r(),
      (l = i()),
      (u = (e) =>
        (0, l.jsxs)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, l.jsx)(`path`, {
              d: `M4.5 5.75C4.5 5.05964 5.05964 4.5 5.75 4.5H7.25C7.94036 4.5 8.5 5.05964 8.5 5.75V14.25C8.5 14.9404 7.94036 15.5 7.25 15.5H5.75C5.05964 15.5 4.5 14.9404 4.5 14.25V5.75Z`,
            }),
            (0, l.jsx)(`path`, {
              d: `M11.5 5.75C11.5 5.05964 12.0596 4.5 12.75 4.5H14.25C14.9404 4.5 15.5 5.05964 15.5 5.75V14.25C15.5 14.9404 14.9404 15.5 14.25 15.5H12.75C12.0596 15.5 11.5 14.9404 11.5 14.25V5.75Z`,
            }),
          ],
        })));
  }))();
}
var f, p;
function m() {
  return (m = e(() => {
    (r(),
      (f = i()),
      (p = (e) =>
        (0, f.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, f.jsx)(`path`, {
            d: `M6 14.7229V5.27708C6 4.29072 7.08894 3.69295 7.9211 4.22251L15.3428 8.94541C16.1147 9.43661 16.1147 10.5634 15.3428 11.0546L7.92109 15.7775C7.08894 16.307 6 15.7093 6 14.7229Z`,
          }),
        })));
  }))();
}
var h, g;
function _() {
  return (_ = e(() => {
    (t(),
      d(),
      m(),
      o(),
      c(),
      (h = i()),
      (g = ({
        durationSeconds: e,
        timeStepSeconds: t,
        endPauseSeconds: r = 0,
        loop: i = !0,
        ariaLabel: o,
        controlPosition: c = `bottom-end`,
        children: l,
      }) => {
        "use forget";
        let d = n(),
          f = s(),
          m = d.formatMessage({
            id: `learningBlock.timeLoop.iconOnlyPlayAnimationAriaLabel`,
            defaultMessage: `Play animation`,
          }),
          g = d.formatMessage({
            id: `learningBlock.timeLoop.pauseAnimationAriaLabel`,
            defaultMessage: `Pause animation`,
          }),
          _ = a({
            durationSeconds: e,
            timeStepSeconds: t,
            endPauseSeconds: r,
            enabled: f,
            autoplay: f,
            loop: i,
          });
        return (0, h.jsxs)(`div`, {
          ref: _.containerRef,
          className: `relative h-full w-full`,
          "data-learning-block-time-loop": !0,
          role: o ? `group` : void 0,
          "aria-label": o,
          children: [
            (0, h.jsx)(`div`, {
              className: `h-full min-h-0 w-full`,
              "data-learning-block-time-loop-content": !0,
              children: l({
                time: _.time,
                progress: _.progress,
                isPlaying: _.isPlaying,
              }),
            }),
            (0, h.jsx)(`button`, {
              type: `button`,
              className: `text-token-text-primary hover:bg-token-bg-tertiary absolute flex size-9 items-center justify-center rounded-full p-1.5 transition-colors select-none disabled:cursor-default disabled:opacity-40 ${c === `bottom-right` ? `right-3` : `end-3`} ${c === `center-end` ? `top-1/2 -translate-y-1/2` : `bottom-3`}`,
              "data-learning-block-time-loop-control": !0,
              disabled: !f,
              "aria-label": _.isPlaying ? g : m,
              onClick:
                !i && !_.isPlaying && _.progress === 1
                  ? _.restart
                  : _.togglePlayback,
              children: _.isPlaying
                ? (0, h.jsx)(u, {
                    "aria-hidden": `true`,
                    className: `size-5 shrink-0`,
                  })
                : (0, h.jsx)(p, {
                    "aria-hidden": `true`,
                    className: `size-5 shrink-0`,
                  }),
            }),
          ],
        });
      }));
  }))();
}
export { _ as n, g as t };
//# sourceMappingURL=learning-block-time-loop-b6cb74cababb.js.map
