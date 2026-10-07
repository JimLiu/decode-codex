import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { n as m, t as h } from "./svg-arrow-110061980a04.js";
import { a as g, i as _, n as v, r as y } from "./model-c3a40de9815b.js";
var b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      _(),
      (b = a()),
      (x = t({
        pushingBox: {
          id: `learningBlock.newtonThirdLaw.pushingBox`,
          defaultMessage: `Pushing a box`,
        },
        collidingBalls: {
          id: `learningBlock.newtonThirdLaw.collidingBalls`,
          defaultMessage: `Colliding balls`,
        },
        boxOnTable: {
          id: `learningBlock.newtonThirdLaw.boxOnTable`,
          defaultMessage: `Box on table`,
        },
        exampleSelector: {
          id: `learningBlock.newtonThirdLaw.exampleSelector`,
          defaultMessage: `Contact example`,
        },
        personOnBox: {
          id: `learningBlock.newtonThirdLaw.personOnBox`,
          defaultMessage: `person on box`,
        },
        boxOnPerson: {
          id: `learningBlock.newtonThirdLaw.boxOnPerson`,
          defaultMessage: `box on person`,
        },
        leftBallOnRightBall: {
          id: `learningBlock.newtonThirdLaw.leftBallOnRightBall`,
          defaultMessage: `left ball on right`,
        },
        rightBallOnLeftBall: {
          id: `learningBlock.newtonThirdLaw.rightBallOnLeftBall`,
          defaultMessage: `right ball on left`,
        },
        tableOnBox: {
          id: `learningBlock.newtonThirdLaw.tableOnBox`,
          defaultMessage: `table on box`,
        },
        boxOnTableForce: {
          id: `learningBlock.newtonThirdLaw.boxOnTableForce`,
          defaultMessage: `box on table`,
        },
        pushingCaption: {
          id: `learningBlock.newtonThirdLaw.pushingCaption`,
          defaultMessage: `Force of person on box and force of box on person are equal in magnitude, opposite in direction, and act on different objects`,
        },
        collidingCaption: {
          id: `learningBlock.newtonThirdLaw.collidingCaption`,
          defaultMessage: `Force of left ball on right ball and force of right ball on left ball are equal in magnitude, opposite in direction, and act on different objects`,
        },
        tableCaption: {
          id: `learningBlock.newtonThirdLaw.tableCaption`,
          defaultMessage: `Force of table on box and force of box on table are equal in magnitude and opposite in direction on different objects; the box's weight is not part of this pair`,
        },
        pushingAria: {
          id: `learningBlock.newtonThirdLaw.pushingAria`,
          defaultMessage: `A person touches the left side of a box. Equal-length force arrows start on different objects: person on box points right, and box on person points left.`,
        },
        collidingAria: {
          id: `learningBlock.newtonThirdLaw.collidingAria`,
          defaultMessage: `Two balls touch during a collision. Equal-length force arrows start on different balls: left ball on right points right, and right ball on left points left.`,
        },
        tableAria: {
          id: `learningBlock.newtonThirdLaw.tableAria`,
          defaultMessage: `A box rests on a table. Equal-length force arrows start on different objects: table on box points up, and box on table points down. The box's weight is not shown because it is not the reaction to the table's force.`,
        },
      })),
      (S = `var(--learning-block-color-primary)`),
      (C = `var(--learning-block-color-companion)`),
      (w = `var(--bg-secondary)`),
      (T = `var(--text-secondary)`),
      (E = `var(--border-heavy)`),
      (D = 78),
      (O = ({ anchor: e, color: t, label: n, labelPlacement: r, toward: i }) =>
        (0, b.jsx)(h, {
          anchor: e,
          toward: i,
          size: 1,
          minLength: D,
          maxLength: D,
          strokeWidth: 3,
          color: t,
          label: n,
          labelColor: t,
          labelFontSize: 11,
          labelOffsetPx: 13,
          labelPlacement: r,
        })),
      (k = ({ intl: e }) =>
        (0, b.jsxs)(b.Fragment, {
          children: [
            (0, b.jsx)(`line`, {
              x1: `28`,
              y1: `216`,
              x2: `332`,
              y2: `216`,
              stroke: E,
              strokeWidth: `3`,
              strokeLinecap: `round`,
            }),
            (0, b.jsx)(`circle`, {
              cx: `66`,
              cy: `91`,
              r: `19`,
              fill: w,
              stroke: T,
              strokeWidth: `3`,
            }),
            (0, b.jsx)(`path`, {
              d: `M 66 112 L 79 161 L 58 213 M 79 161 L 105 213 M 73 129 L 118 149 L 165 149`,
              fill: `none`,
              stroke: T,
              strokeWidth: `5`,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
            }),
            (0, b.jsx)(`circle`, { cx: `165`, cy: `149`, r: `5`, fill: T }),
            (0, b.jsx)(`rect`, {
              x: `171`,
              y: `126`,
              width: `124`,
              height: `90`,
              rx: `8`,
              fill: w,
              stroke: T,
              strokeWidth: `3`,
            }),
            (0, b.jsx)(`g`, {
              "data-force-on": `box`,
              children: (0, b.jsx)(O, {
                anchor: { x: 177, y: 147 },
                toward: { x: 310, y: 147 },
                color: C,
                label: e.formatMessage(x.personOnBox),
                labelPlacement: `above`,
              }),
            }),
            (0, b.jsx)(`g`, {
              "data-force-on": `person`,
              children: (0, b.jsx)(O, {
                anchor: { x: 160, y: 170 },
                toward: { x: 27, y: 170 },
                color: S,
                label: e.formatMessage(x.boxOnPerson),
                labelPlacement: `below`,
              }),
            }),
          ],
        })),
      (A = ({ intl: e }) =>
        (0, b.jsxs)(b.Fragment, {
          children: [
            (0, b.jsx)(`circle`, {
              cx: `130`,
              cy: `151`,
              r: `51`,
              fill: w,
              stroke: T,
              strokeWidth: `3`,
            }),
            (0, b.jsx)(`circle`, {
              cx: `230`,
              cy: `151`,
              r: `51`,
              fill: w,
              stroke: T,
              strokeWidth: `3`,
            }),
            (0, b.jsx)(`path`, {
              d: `M 178 134 Q 184 151 178 168 M 182 134 Q 176 151 182 168`,
              fill: `none`,
              stroke: E,
              strokeWidth: `2`,
              strokeLinecap: `round`,
            }),
            (0, b.jsx)(`g`, {
              "data-force-on": `right-ball`,
              children: (0, b.jsx)(O, {
                anchor: { x: 187, y: 139 },
                toward: { x: 320, y: 139 },
                color: C,
                label: e.formatMessage(x.leftBallOnRightBall),
                labelPlacement: `above`,
              }),
            }),
            (0, b.jsx)(`g`, {
              "data-force-on": `left-ball`,
              children: (0, b.jsx)(O, {
                anchor: { x: 173, y: 169 },
                toward: { x: 40, y: 169 },
                color: S,
                label: e.formatMessage(x.rightBallOnLeftBall),
                labelPlacement: `below`,
              }),
            }),
          ],
        })),
      (j = ({ intl: e }) =>
        (0, b.jsxs)(b.Fragment, {
          children: [
            (0, b.jsx)(`rect`, {
              x: `112`,
              y: `48`,
              width: `136`,
              height: `87`,
              rx: `8`,
              fill: w,
              stroke: T,
              strokeWidth: `3`,
            }),
            (0, b.jsx)(`rect`, {
              x: `58`,
              y: `142`,
              width: `244`,
              height: `17`,
              rx: `5`,
              fill: w,
              stroke: T,
              strokeWidth: `3`,
            }),
            (0, b.jsx)(`path`, {
              d: `M 86 159 L 79 225 M 274 159 L 281 225`,
              fill: `none`,
              stroke: T,
              strokeWidth: `5`,
              strokeLinecap: `round`,
            }),
            (0, b.jsx)(`g`, {
              "data-force-on": `box`,
              children: (0, b.jsx)(O, {
                anchor: { x: 167, y: 131 },
                toward: { x: 167, y: 18 },
                color: S,
                label: e.formatMessage(x.tableOnBox),
                labelPlacement: `left`,
              }),
            }),
            (0, b.jsx)(`g`, {
              "data-force-on": `table`,
              children: (0, b.jsx)(O, {
                anchor: { x: 193, y: 149 },
                toward: { x: 193, y: 252 },
                color: C,
                label: e.formatMessage(x.boxOnTableForce),
                labelPlacement: `right`,
              }),
            }),
          ],
        })),
      (M = (e, t) => {
        switch (e) {
          case `pushingBox`:
            return t.formatMessage(x.pushingBox);
          case `collidingBalls`:
            return t.formatMessage(x.collidingBalls);
          case `boxOnTable`:
            return t.formatMessage(x.boxOnTable);
        }
      }),
      (N = (e, t) => {
        switch (e) {
          case `pushingBox`:
            return t.formatMessage(x.pushingCaption);
          case `collidingBalls`:
            return t.formatMessage(x.collidingCaption);
          case `boxOnTable`:
            return t.formatMessage(x.tableCaption);
        }
      }),
      (P = (e, t) => {
        switch (e) {
          case `pushingBox`:
            return t.formatMessage(x.pushingAria);
          case `collidingBalls`:
            return t.formatMessage(x.collidingAria);
          case `boxOnTable`:
            return t.formatMessage(x.tableAria);
        }
      }),
      (F = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = g(e),
          s = r.formatMessage(x.exampleSelector),
          c = [
            { value: 0, label: r.formatMessage(x.pushingBox) },
            { value: 1, label: r.formatMessage(x.collidingBalls) },
            { value: 2, label: r.formatMessage(x.boxOnTable) },
          ];
        return (0, b.jsx)(u, {
          screenReaderContent: (0, b.jsx)(n, {
            id: `learningBlock.newtonThirdLaw.controlsDescription`,
            defaultMessage: `Choose a contact example. The two objects, force directions, direct labels, and caption update while the two arrows stay equal in length.`,
          }),
          children: (0, b.jsx)(p, {
            inputs: [
              {
                variable: s,
                variableFormat: `text`,
                min: 0,
                max: 2,
                step: 1,
                value: y(a.example),
                options: c,
                ariaLabel: s,
                ariaValueText: M(a.example, r),
                onChange: (e) =>
                  t(
                    { example: v(e) },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (I = ({ values: e }) => {
        "use forget";
        let t = i(),
          n = g(e);
        return (0, b.jsx)(d, {
          children: (0, b.jsx)(l, { content: N(n.example, t) }),
        });
      }),
      (L = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = i(),
          r = g(e),
          a = P(r.example, n),
          o = t === `thumbnail`;
        return (0, b.jsx)(`div`, {
          className: `text-token-text-primary flex w-full items-center justify-center ${o ? `min-h-[150px] p-3` : `learning-block-wide-safe-spacing min-h-[260px] p-6`}`,
          "data-example": r.example,
          "data-presentation-mode": t,
          children: (0, b.jsx)(`svg`, {
            "aria-label": a,
            className: o ? `h-[150px] w-full` : `h-[260px] w-full`,
            preserveAspectRatio: `xMidYMid meet`,
            role: `img`,
            viewBox: `0 0 360 260`,
            children:
              r.example === `pushingBox`
                ? (0, b.jsx)(k, { intl: n })
                : r.example === `collidingBalls`
                  ? (0, b.jsx)(A, { intl: n })
                  : (0, b.jsx)(j, { intl: n }),
          }),
        });
      }));
  }))();
}
R();
export {
  I as NewtonThirdLawCaption,
  F as NewtonThirdLawControls,
  L as NewtonThirdLawVisualization,
};
//# sourceMappingURL=visualization-3b9f50ae7809.js.map
