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
import { a as p, n as m, t as h } from "./math-block-plane-d8cc6fa3a926.js";
import {
  n as g,
  t as _,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { n as v, t as y } from "./math-block-drag-point-7840c60eb654.js";
import { n as b, t as x } from "./type-a2fa2066a9f8.js";
var S, C, w, T, E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (o(),
      n(),
      s(),
      d(),
      g(),
      v(),
      p(),
      x(),
      (S = i()),
      ({ first_number: C, second_number: w } = b.parameters),
      (T = `var(--learning-block-accent)`),
      (E = `var(--learning-block-color-primary)`),
      (D = `var(--learning-block-color-secondary)`),
      (O = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (k = (e, t, n) => Math.min(n, Math.max(t, e))),
      (A = (e, t) =>
        k(Math.round(Number.isFinite(e) ? e : t.defaultValue), t.min, t.max)),
      (j = (e, t) => {
        let n = Math.abs(Math.round(e)),
          r = Math.abs(Math.round(t));
        for (; r !== 0; ) {
          let e = n % r;
          ((n = r), (r = e));
        }
        return n;
      }),
      (M = (e) => {
        let t = A(e.first_number, C),
          n = A(e.second_number, w);
        return {
          first_number: t,
          second_number: n,
          candidate_divisor: k(
            Math.round(
              Number.isFinite(e.candidate_divisor) ? e.candidate_divisor : 1,
            ),
            1,
            Math.min(t, n),
          ),
        };
      }),
      (N = (e, t, n, r) => {
        let i = Math.floor(e / n) * n,
          a = Math.floor(t / n) * n,
          o = i === e && a === t,
          s = o && n === r ? T : E,
          c = [];
        for (let e = 0; e < i; e += n)
          for (let t = 0; t < a; t += n)
            c.push({
              points: [
                { x: e, y: t },
                { x: e + n, y: t },
                { x: e + n, y: t + n },
                { x: e, y: t + n },
              ],
              fill: s,
              opacity: o && n === r ? 0.24 : 0.14,
              stroke: O,
              strokeWidth: 1.4,
            });
        return (
          i < e &&
            c.push({
              points: [
                { x: i, y: 0 },
                { x: e, y: 0 },
                { x: e, y: t },
                { x: i, y: t },
              ],
              fill: D,
              opacity: 0.2,
              stroke: O,
              strokeWidth: 1.4,
            }),
          a < t &&
            i > 0 &&
            c.push({
              points: [
                { x: 0, y: a },
                { x: i, y: a },
                { x: i, y: t },
                { x: 0, y: t },
              ],
              fill: D,
              opacity: 0.2,
              stroke: O,
              strokeWidth: 1.4,
            }),
          c.push({
            kind: `outline`,
            points: [
              { x: 0, y: 0 },
              { x: e, y: 0 },
              { x: e, y: t },
              { x: 0, y: t },
            ],
            stroke: T,
            strokeWidth: 2,
          }),
          c
        );
      }),
      (P = ({ values: e }) => {
        "use forget";
        let n = M(e),
          r = j(n.first_number, n.second_number),
          i =
            n.first_number % n.candidate_divisor === 0 &&
            n.second_number % n.candidate_divisor === 0;
        return (0, S.jsxs)(u, {
          children: [
            (0, S.jsx)(c, {
              content: `\\gcd(${n.first_number},${n.second_number})=${r}`,
              format: `katex`,
            }),
            (0, S.jsx)(c, {
              children: i
                ? n.candidate_divisor === r
                  ? (0, S.jsx)(t, {
                      id: `learningBlock.gcd.greatestExactTile`,
                      defaultMessage: `{tile} is the largest square side that tiles both dimensions exactly`,
                      values: { tile: n.candidate_divisor },
                    })
                  : (0, S.jsx)(t, {
                      id: `learningBlock.gcd.smallerExactTile`,
                      defaultMessage: `{tile, plural, one {# tile} other {# tiles}} exactly, but a larger shared tile still fits`,
                      values: { tile: n.candidate_divisor },
                    })
                : (0, S.jsx)(t, {
                    id: `learningBlock.gcd.remainderTile`,
                    defaultMessage: `Side {tile} leaves a remainder strip, so it is not a common divisor`,
                    values: { tile: n.candidate_divisor },
                  }),
            }),
          ],
        });
      }),
      (F = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = M(e),
          s = i.formatMessage({
            id: `learningBlock.gcd.tileSideControl`,
            defaultMessage: `Tile side`,
          });
        return (0, S.jsx)(l, {
          screenReaderContent: (0, S.jsx)(t, {
            id: `learningBlock.gcd.controlsDescription`,
            defaultMessage: `Change A or B to resize the rectangle, then change the candidate square side. Exact tilings are common divisors; a colored remainder strip means the side does not divide both dimensions.`,
          }),
          children: (0, S.jsx)(f, {
            inputs: [
              {
                variable: `A`,
                min: C.min,
                max: C.max,
                step: 1,
                value: o.first_number,
                formatValueForInput: (e) => String(Math.round(e)),
                onChange: (e) =>
                  n(
                    {
                      ...o,
                      first_number: e,
                      candidate_divisor: Math.min(o.candidate_divisor, e),
                    },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: `B`,
                min: w.min,
                max: w.max,
                step: 1,
                value: o.second_number,
                formatValueForInput: (e) => String(Math.round(e)),
                onChange: (e) =>
                  n(
                    {
                      ...o,
                      second_number: e,
                      candidate_divisor: Math.min(o.candidate_divisor, e),
                    },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: s,
                min: 1,
                max: Math.min(o.first_number, o.second_number),
                step: 1,
                value: o.candidate_divisor,
                formatValueForInput: (e) => String(Math.round(e)),
                onChange: (e) =>
                  n(
                    { ...o, candidate_divisor: e },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (I = ({ values: e, setValues: t, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = M(e),
          o = j(a.first_number, a.second_number),
          s = n === `thumbnail`,
          c = [
            {
              x: a.first_number,
              y: 0,
              variableName: `A`,
              label: String(a.first_number),
              draggable: !s,
              ariaLabel: i.formatMessage(
                {
                  id: `learningBlock.gcd.firstSideAriaLabel`,
                  defaultMessage: `Rectangle side A, {value, plural, one {# unit} other {# units}}. Drag horizontally.`,
                },
                { value: a.first_number },
              ),
            },
            {
              x: 0,
              y: a.second_number,
              variableName: `B`,
              label: String(a.second_number),
              draggable: !s,
              ariaLabel: i.formatMessage(
                {
                  id: `learningBlock.gcd.secondSideAriaLabel`,
                  defaultMessage: `Rectangle side B, {value, plural, one {# unit} other {# units}}. Drag vertically.`,
                },
                { value: a.second_number },
              ),
            },
          ],
          l = [
            {
              from: { x: 0, y: -0.8 },
              to: { x: a.first_number, y: -0.8 },
              labelPlacement: `below`,
            },
            {
              from: { x: -0.8, y: 0 },
              to: { x: -0.8, y: a.second_number },
              labelPlacement: `left`,
            },
          ],
          u = y(t, (e, t, n) => {
            if (e === 0) {
              let e = A(n.x, C);
              return {
                ...a,
                first_number: e,
                candidate_divisor: Math.min(a.candidate_divisor, e),
              };
            }
            let r = A(n.y, w);
            return {
              ...a,
              second_number: r,
              candidate_divisor: Math.min(a.candidate_divisor, r),
            };
          }),
          d = i.formatMessage(
            {
              id: `learningBlock.gcd.visualizationAriaLabel`,
              defaultMessage: `A {first} by {second} rectangle is tested with square tiles of side {tile}. The greatest common divisor is {greatest}.`,
            },
            {
              first: a.first_number,
              second: a.second_number,
              tile: a.candidate_divisor,
              greatest: o,
            },
          );
        return (0, S.jsx)(m, {
          ..._(n),
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: C.max, yMin: 0, yMax: w.max },
            paddingUnits: 4,
          },
          grid: { ...h, xStep: 1, yStep: 1 },
          polygons: N(a.first_number, a.second_number, a.candidate_divisor, o),
          rulers: l,
          points: c,
          onDragPoint: s ? void 0 : u,
          ariaLabel: d,
        });
      }));
  }))();
}
L();
export { P as GcdCaption, F as GcdControls, I as GcdVisualization };
//# sourceMappingURL=visualization-dda94c46fefc.js.map
