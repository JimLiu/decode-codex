import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Nin as t, Oin as n, eln as r } from "./app-shared-122c56612a72.js";
import { r as i, t as a } from "./input-selector-group-55b516b8b3e2.js";
import { n as o, r as s, t as c } from "./button-a9047f567576.js";
var l, u;
function d() {
  return (d = e(() => {
    (n(),
      s(),
      (l = r()),
      (u = ({
        ariaLabel: e,
        finishPassDisabled: n,
        isFinishingPass: r = !1,
        isPlaying: i,
        onFinishPass: a,
        onPlayPause: s,
        onShuffle: u,
        onStep: d,
        playDisabled: f,
        stepDisabled: p,
      }) =>
        (0, l.jsxs)(o, {
          columns: 2,
          role: `group`,
          "aria-label": e,
          children: [
            (0, l.jsx)(c, {
              onClick: u,
              children: (0, l.jsx)(t, {
                id: `learningBlock.sortControls.shuffle`,
                defaultMessage: `Shuffle`,
              }),
            }),
            (0, l.jsx)(c, {
              onClick: s,
              disabled: f,
              "aria-pressed": i,
              children: i
                ? (0, l.jsx)(t, {
                    id: `learningBlock.sortControls.pause`,
                    defaultMessage: `Pause`,
                  })
                : (0, l.jsx)(t, {
                    id: `learningBlock.sortControls.play`,
                    defaultMessage: `Play`,
                  }),
            }),
            (0, l.jsx)(c, {
              onClick: d,
              disabled: p,
              children: (0, l.jsx)(t, {
                id: `learningBlock.sortControls.step`,
                defaultMessage: `Step`,
              }),
            }),
            (0, l.jsx)(c, {
              onClick: a,
              disabled: n,
              "aria-busy": r || void 0,
              children: r
                ? (0, l.jsx)(t, {
                    id: `learningBlock.sortControls.finishingPass`,
                    defaultMessage: `Finishing pass…`,
                  })
                : (0, l.jsx)(t, {
                    id: `learningBlock.sortControls.finishPass`,
                    defaultMessage: `Finish pass`,
                  }),
            }),
          ],
        })));
  }))();
}
var f, p;
function m() {
  return (m = e(() => {
    (i(),
      (f = r()),
      (p = ({
        ariaValueText: e,
        label: t,
        max: n,
        onChange: r,
        onInteractionStart: i,
        value: o,
      }) =>
        (0, f.jsx)(a, {
          inputs: [
            {
              ariaLabel: t,
              ariaValueText: e,
              min: 1,
              max: n + 1,
              step: 1,
              value: o + 1,
              variable: t,
              variableFormat: `text`,
              formatValueForInput: (e) => String(Math.round(e)),
              onChange: (e) => {
                (i?.(), r(e - 1));
              },
            },
          ],
        })));
  }))();
}
export { d as i, m as n, u as r, p as t };
//# sourceMappingURL=sort-step-slider-b2fd2288a064.js.map
