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
import { i as p, r as m } from "./learning-block-stroke-9948196f3e51.js";
var h, g, _, v, y, b, x, S;
function C() {
  return (C = e(() => {
    ((h = { min: 1, max: 5, step: 1, defaultValue: 3 }),
      (g = { min: 0, max: 1, step: 1, defaultValue: 1 }),
      (_ = [
        {
          key: `expose`,
          title: `Calcium shifts tropomyosin`,
          summary: `Calcium moves tropomyosin aside so myosin can reach actin.`,
          contentSummary: `calcium shifts tropomyosin`,
          bindingSiteExposed: !0,
          attached: !1,
          actinShift: 0,
          sarcomereInset: 0,
          headX: 206,
          headY: 128,
          moleculeBadges: [`ADP`, `Pi`],
          releaseLabel: null,
        },
        {
          key: `attach`,
          title: `Myosin attaches`,
          summary: `The energized myosin head forms a cross-bridge with actin.`,
          contentSummary: `myosin attaches to actin`,
          bindingSiteExposed: !0,
          attached: !0,
          actinShift: 0,
          sarcomereInset: 0,
          headX: 196,
          headY: 105,
          moleculeBadges: [`ADP`, `Pi`],
          releaseLabel: null,
        },
        {
          key: `pull`,
          title: `Power stroke pulls actin`,
          summary: `Pi leaves during the power stroke while ADP remains on the head.`,
          contentSummary: `power stroke; Pi leaves`,
          bindingSiteExposed: !0,
          attached: !0,
          actinShift: -12,
          sarcomereInset: 9,
          headX: 176,
          headY: 105,
          moleculeBadges: [`ADP`],
          releaseLabel: `Pi leaves`,
        },
        {
          key: `detach`,
          title: `ADP leaves; ATP binds`,
          summary: `ADP leaves after the stroke, then ATP binding releases myosin.`,
          contentSummary: `ADP leaves; ATP binds`,
          bindingSiteExposed: !0,
          attached: !1,
          actinShift: -12,
          sarcomereInset: 9,
          headX: 186,
          headY: 128,
          moleculeBadges: [`ATP`],
          releaseLabel: `ADP leaves`,
        },
        {
          key: `reset`,
          title: `Myosin resets`,
          summary: `ATP hydrolysis re-cocks the head for another cross-bridge.`,
          contentSummary: `ATP hydrolysis resets myosin`,
          bindingSiteExposed: !0,
          attached: !1,
          actinShift: -12,
          sarcomereInset: 9,
          headX: 214,
          headY: 128,
          moleculeBadges: [`ADP`, `Pi`],
          releaseLabel: null,
        },
      ]),
      (v = {
        key: `blocked`,
        title: `Binding site covered`,
        summary: `Without calcium, tropomyosin still blocks myosin from actin.`,
        contentSummary: `no calcium: site stays covered`,
        bindingSiteExposed: !1,
        attached: !1,
        actinShift: 0,
        sarcomereInset: 0,
        headX: 206,
        headY: 128,
        moleculeBadges: [`ADP`, `Pi`],
        releaseLabel: null,
      }),
      (y = (e, t, n) => Math.min(Math.max(e, t), n)),
      (b = (e, t, n, r) => y(Number.isFinite(e) ? Math.round(e) : r, t, n)),
      (x = (e) => {
        let t = b(e.calciumPresent, g.min, g.max, g.defaultValue),
          n = b(e.cycleStep, h.min, h.max, h.defaultValue);
        return { calciumPresent: t, cycleStep: t ? n : h.min };
      }),
      (S = (e) => {
        let t = x(e);
        return {
          safeValues: t,
          stage: t.calciumPresent === 0 ? v : (_[t.cycleStep - 1] ?? _[0]),
        };
      }));
  }))();
}
var w,
  T,
  E,
  D,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  X,
  Z,
  Q,
  $,
  ee,
  te,
  ne,
  re;
function ie() {
  return (ie = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      C(),
      (w = i()),
      (T = ({ values: e }) => {
        let t = r(),
          { stage: n } = S(e),
          i = K(t, n);
        return (0, w.jsxs)(u, {
          reserveLines: 1,
          children: [
            (0, w.jsx)(c, { content: i.title, variant: `title` }),
            (0, w.jsx)(c, { content: i.summary }),
          ],
        });
      }),
      (E = 360),
      (D = 100),
      (O = 68),
      (k = 194),
      (A = 190),
      (j = 164),
      (M = Array.from({ length: 13 }, (e, t) => 48 + t * 22)),
      (N = [
        [216, 30],
        [234, 24],
        [252, 32],
      ]),
      (P = 18),
      (F = 8),
      (I = `var(--blue-400)`),
      (L = `var(--yellow-600)`),
      (R = `var(--yellow-100)`),
      (z = `var(--green-600)`),
      (B = `var(--green-200)`),
      (V = `var(--green-500)`),
      (H = `var(--green-700)`),
      (U = `var(--purple-300)`),
      (W = `var(--purple-600)`),
      (G = (e) => (e.length > 2 ? 34 : 28)),
      (K = (e, t) => {
        switch (t.key) {
          case `expose`:
            return {
              title: e.formatMessage({
                id: `learningBlock.slidingFilamentMuscleContraction.stageExposeTitle`,
                defaultMessage: `Calcium shifts tropomyosin`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.slidingFilamentMuscleContraction.stageExposeSummary`,
                defaultMessage: `Calcium shifts tropomyosin so myosin can reach actin.`,
              }),
              releaseLabel: null,
            };
          case `attach`:
            return {
              title: e.formatMessage({
                id: `learningBlock.slidingFilamentMuscleContraction.stageAttachTitle`,
                defaultMessage: `Myosin attaches`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.slidingFilamentMuscleContraction.stageAttachSummary`,
                defaultMessage: `An energized myosin head attaches to actin.`,
              }),
              releaseLabel: null,
            };
          case `pull`:
            return {
              title: e.formatMessage({
                id: `learningBlock.slidingFilamentMuscleContraction.stagePullTitle`,
                defaultMessage: `Power stroke pulls actin`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.slidingFilamentMuscleContraction.stagePullSummary`,
                defaultMessage: `Pi leaves; ADP stays on the head during the pull.`,
              }),
              releaseLabel: e.formatMessage({
                id: `learningBlock.slidingFilamentMuscleContraction.piLeavesLabel`,
                defaultMessage: `Pi leaves`,
              }),
            };
          case `detach`:
            return {
              title: e.formatMessage({
                id: `learningBlock.slidingFilamentMuscleContraction.stageDetachTitle`,
                defaultMessage: `ADP leaves; ATP binds`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.slidingFilamentMuscleContraction.stageDetachSummary`,
                defaultMessage: `ADP leaves; ATP binds, so myosin detaches.`,
              }),
              releaseLabel: e.formatMessage({
                id: `learningBlock.slidingFilamentMuscleContraction.adpLeavesLabel`,
                defaultMessage: `ADP leaves`,
              }),
            };
          case `reset`:
            return {
              title: e.formatMessage({
                id: `learningBlock.slidingFilamentMuscleContraction.stageResetTitle`,
                defaultMessage: `Myosin resets`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.slidingFilamentMuscleContraction.stageResetSummary`,
                defaultMessage: `ATP hydrolysis re-cocks myosin for the next cross-bridge.`,
              }),
              releaseLabel: null,
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.slidingFilamentMuscleContraction.stageBlockedTitle`,
                defaultMessage: `Binding site covered`,
              }),
              summary: e.formatMessage({
                id: `learningBlock.slidingFilamentMuscleContraction.stageBlockedSummary`,
                defaultMessage: `Without calcium, tropomyosin keeps the site covered.`,
              }),
              releaseLabel: null,
            };
        }
      }),
      (q = (e) => {
        let t = e.releaseLabel?.split(` `)[0];
        return Array.from(
          new Set(t ? [...e.moleculeBadges, t] : e.moleculeBadges),
        );
      }),
      (J = (e, t) => {
        switch (t) {
          case `ADP`:
            return e.formatMessage({
              id: `learningBlock.slidingFilamentMuscleContraction.adpLongName`,
              defaultMessage: `adenosine diphosphate`,
            });
          case `ATP`:
            return e.formatMessage({
              id: `learningBlock.slidingFilamentMuscleContraction.atpLongName`,
              defaultMessage: `adenosine triphosphate`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.slidingFilamentMuscleContraction.piLongName`,
              defaultMessage: `phosphate`,
            });
        }
      }),
      (Y = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.slidingFilamentMuscleContraction.moleculeKeyEntry`,
            defaultMessage: `{abbreviation} = {name}`,
          },
          { abbreviation: t, name: J(e, t) },
        )),
      (X = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.slidingFilamentMuscleContraction.accessibleMoleculeKeyEntry`,
            defaultMessage: `{abbreviation}: {name}`,
          },
          { abbreviation: t, name: J(e, t) },
        )),
      (Z = ({ x: e, y: t, label: n }) =>
        (0, w.jsxs)(`g`, {
          children: [
            (0, w.jsx)(`rect`, {
              x: e,
              y: t,
              width: G(n),
              height: P,
              rx: 9,
              fill: `var(--bg-elevated-primary)`,
              stroke: `var(--border-heavy)`,
              strokeOpacity: 0.52,
              strokeWidth: 1,
            }),
            (0, w.jsx)(`text`, {
              x: e + G(n) / 2,
              y: t + 12,
              textAnchor: `middle`,
              fill: `var(--text-primary)`,
              fontSize: 9,
              fontWeight: 650,
              children: n,
            }),
          ],
        })),
      (Q = ({ label: e, x: t, y: n, targetX: r, targetY: i, color: a }) =>
        (0, w.jsxs)(`g`, {
          children: [
            (0, w.jsx)(`circle`, {
              cx: t - 8,
              cy: n - 3,
              r: 3.5,
              fill: a,
              fillOpacity: 0.85,
              stroke: `var(--bg-primary)`,
              strokeWidth: 1,
            }),
            r !== void 0 && i !== void 0
              ? (0, w.jsx)(`line`, {
                  x1: t - 8,
                  y1: n + 4,
                  x2: r,
                  y2: i,
                  stroke: a,
                  strokeOpacity: 0.76,
                  strokeWidth: 1.4,
                })
              : null,
            (0, w.jsx)(`text`, {
              x: t,
              y: n,
              textAnchor: `middle`,
              fill: a,
              fontSize: 10,
              fontWeight: 700,
              paintOrder: `stroke`,
              stroke: `var(--bg-primary)`,
              strokeLinejoin: `round`,
              strokeWidth: 3,
              children: e,
            }),
          ],
        })),
      ($ = (e, t, n) => {
        let r = e.bindingSiteExposed ? n : 0;
        return `M ${36 + t} 62
    C ${104 + t} 50,
      ${154 + t} ${50 - r},
      ${k + t} ${62 - r}
    S ${284 + t} 72,
      ${330 + t} 60`;
      }),
      (ee = ({ stage: e }) => {
        let t = r(),
          n = K(t, e),
          i = q(e),
          a = e.actinShift,
          o = k + a,
          s = $(e, a, 30),
          c = e.attached ? o : e.headX,
          l = e.attached ? 85 : e.headY,
          u = `M ${A} ${j}
    C 194 140,
      ${c - 8} ${l + 24},
      ${c} ${l}`,
          d = e.bindingSiteExposed ? 0.92 : 0.22,
          f = e.attached ? l + 19 : l - 24,
          p = c + 25,
          h = e.moleculeBadges.map((t, n) => {
            let r = G(t),
              i = e.moleculeBadges
                .slice(0, n)
                .reduce((e, t) => e + G(t) + F, 0);
            return { key: `${t}-${n}`, label: t, width: r, x: p + i, y: f };
          });
        return (0, w.jsxs)(w.Fragment, {
          children: [
            M.map((e) =>
              (0, w.jsx)(
                `circle`,
                {
                  cx: e + a,
                  cy: O,
                  r: 11,
                  fill: I,
                  fillOpacity: 0.22,
                  stroke: I,
                  strokeOpacity: 0.72,
                  strokeWidth: 1.2,
                },
                `actin-${e}`,
              ),
            ),
            (0, w.jsx)(`circle`, {
              cx: o,
              cy: O,
              r: 13,
              fill: e.bindingSiteExposed
                ? `var(--learning-block-visualization-surface, var(--bg-primary))`
                : I,
              fillOpacity: e.bindingSiteExposed ? 1 : 0.04,
              stroke: e.bindingSiteExposed ? U : I,
              strokeDasharray: e.bindingSiteExposed ? void 0 : `3 3`,
              strokeOpacity: e.bindingSiteExposed ? 1 : 0.42,
              strokeWidth: e.bindingSiteExposed ? 2.5 : 1.5,
            }),
            (0, w.jsx)(`path`, {
              d: s,
              fill: `none`,
              stroke: L,
              strokeWidth: 4.5,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              className: `motion-safe:transition-[d] motion-safe:duration-300 motion-safe:ease-out`,
            }),
            (0, w.jsx)(`path`, {
              d: s,
              fill: `none`,
              stroke: R,
              strokeWidth: 2,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              className: `motion-safe:transition-[d] motion-safe:duration-300 motion-safe:ease-out`,
            }),
            (0, w.jsx)(Q, {
              label: t.formatMessage({
                id: `learningBlock.slidingFilamentMuscleContraction.actinLabel`,
                defaultMessage: `Actin`,
              }),
              x: 82,
              y: 86,
              color: I,
            }),
            (0, w.jsx)(Q, {
              label: t.formatMessage({
                id: `learningBlock.slidingFilamentMuscleContraction.tropomyosinLabel`,
                defaultMessage: `Tropomyosin`,
              }),
              x: 124,
              y: 50,
              color: L,
            }),
            N.map(([e, t]) =>
              (0, w.jsx)(
                `circle`,
                {
                  cx: e,
                  cy: t,
                  r: 5,
                  fill: U,
                  fillOpacity: d,
                  stroke: W,
                  strokeOpacity: d,
                  strokeWidth: 1,
                },
                `calcium-${e}`,
              ),
            ),
            (0, w.jsx)(`text`, {
              x: 266,
              y: 31,
              fill: `var(--text-secondary)`,
              fontSize: 9,
              fontWeight: 600,
              children: e.bindingSiteExposed
                ? t.formatMessage({
                    id: `learningBlock.slidingFilamentMuscleContraction.calciumPresentLabel`,
                    defaultMessage: `Ca = calcium`,
                  })
                : t.formatMessage({
                    id: `learningBlock.slidingFilamentMuscleContraction.calciumAbsentLabel`,
                    defaultMessage: `Ca = calcium`,
                  }),
            }),
            (0, w.jsx)(`line`, {
              x1: 258,
              y1: 35,
              x2: 249,
              y2: 38,
              stroke: `var(--border-heavy)`,
              strokeOpacity: 0.46,
              strokeWidth: 1,
            }),
            (0, w.jsx)(`path`, {
              d: u,
              fill: `none`,
              stroke: z,
              strokeOpacity: 0.86,
              strokeWidth: 11,
              strokeLinecap: `round`,
            }),
            (0, w.jsx)(`path`, {
              d: u,
              fill: `none`,
              stroke: B,
              strokeOpacity: 0.56,
              strokeWidth: 4,
              strokeLinecap: `round`,
            }),
            (0, w.jsx)(`ellipse`, {
              cx: c,
              cy: l,
              rx: 15,
              ry: 11,
              fill: V,
              fillOpacity: 0.88,
              stroke: H,
              strokeOpacity: 0.86,
              strokeWidth: 1.2,
            }),
            e.key === `pull`
              ? (0, w.jsx)(m, {
                  from: { x: 198, y: 103 },
                  to: { x: 159, y: 103 },
                  variant: `roundedArrowAccent`,
                  color: `var(--text-secondary)`,
                  opacity: 0.78,
                })
              : null,
            h.map((e) =>
              (0, w.jsx)(
                `line`,
                {
                  x1: c + 12,
                  y1: l + 5,
                  x2: e.x + e.width / 2,
                  y2: e.y + P / 2,
                  stroke: H,
                  strokeOpacity: 0.52,
                  strokeWidth: 1.2,
                  strokeLinecap: `round`,
                },
                `${e.key}-tether`,
              ),
            ),
            h.map((e) =>
              (0, w.jsx)(Z, { x: e.x, y: e.y, label: e.label }, e.key),
            ),
            n.releaseLabel
              ? (0, w.jsx)(`text`, {
                  x: 306,
                  y: 126,
                  textAnchor: `middle`,
                  fill: `var(--text-secondary)`,
                  fontSize: 9,
                  fontWeight: 650,
                  children: n.releaseLabel,
                })
              : null,
            (0, w.jsx)(Q, {
              label: t.formatMessage({
                id: `learningBlock.slidingFilamentMuscleContraction.myosinLabel`,
                defaultMessage: `Myosin`,
              }),
              x: 222,
              y: 166,
              color: z,
            }),
            (0, w.jsxs)(`text`, {
              x: 20,
              y: 140,
              fill: `var(--text-secondary)`,
              fontSize: 8,
              fontWeight: 650,
              children: [
                t.formatMessage({
                  id: `learningBlock.slidingFilamentMuscleContraction.moleculeKeyLabel`,
                  defaultMessage: `Molecule key`,
                }),
                i.map((e, n) =>
                  (0, w.jsx)(
                    `tspan`,
                    { x: 20, dy: n === 0 ? 11 : 10, children: Y(t, e) },
                    e,
                  ),
                ),
              ],
            }),
            e.bindingSiteExposed
              ? (0, w.jsxs)(`g`, {
                  children: [
                    (0, w.jsx)(m, {
                      from: { x: o - 1, y: 60 },
                      to: { x: o - 16, y: 35 },
                      variant: `roundedArrowAccent`,
                      color: U,
                      opacity: 0.9,
                    }),
                    (0, w.jsx)(`line`, {
                      x1: 96,
                      y1: 112,
                      x2: o - 8,
                      y2: 77,
                      stroke: U,
                      strokeOpacity: 0.72,
                      strokeWidth: 1.2,
                    }),
                    (0, w.jsx)(`text`, {
                      x: 24,
                      y: 112,
                      fill: `var(--text-primary)`,
                      fontSize: 10,
                      fontWeight: 700,
                      paintOrder: `stroke`,
                      stroke: `var(--bg-primary)`,
                      strokeLinejoin: `round`,
                      strokeWidth: 4,
                      children: t.formatMessage({
                        id: `learningBlock.slidingFilamentMuscleContraction.siteExposedLabel`,
                        defaultMessage: `Site exposed`,
                      }),
                    }),
                  ],
                })
              : (0, w.jsxs)(`g`, {
                  children: [
                    (0, w.jsx)(`line`, {
                      x1: 98,
                      y1: 112,
                      x2: o - 8,
                      y2: 77,
                      stroke: `var(--text-secondary)`,
                      strokeOpacity: 0.62,
                      strokeWidth: 1.2,
                    }),
                    (0, w.jsx)(`text`, {
                      x: 24,
                      y: 112,
                      fill: `var(--text-secondary)`,
                      fontSize: 10,
                      fontWeight: 700,
                      paintOrder: `stroke`,
                      stroke: `var(--bg-primary)`,
                      strokeLinejoin: `round`,
                      strokeWidth: 4,
                      children: t.formatMessage({
                        id: `learningBlock.slidingFilamentMuscleContraction.siteCoveredLabel`,
                        defaultMessage: `Site covered`,
                      }),
                    }),
                  ],
                }),
          ],
        });
      }),
      (te = ({ stage: e }) => {
        let t = r(),
          n = 54 + e.sarcomereInset,
          i = 306 - e.sarcomereInset,
          a = 160 + e.sarcomereInset,
          o = 200 - e.sarcomereInset,
          s = e.key === `pull`,
          c =
            e.sarcomereInset === 0
              ? t.formatMessage({
                  id: `learningBlock.slidingFilamentMuscleContraction.sarcomereReadyLabel`,
                  defaultMessage: `Sarcomere ready`,
                })
              : s
                ? t.formatMessage({
                    id: `learningBlock.slidingFilamentMuscleContraction.sarcomereShortensLabel`,
                    defaultMessage: `Sarcomere shortens`,
                  })
                : t.formatMessage({
                    id: `learningBlock.slidingFilamentMuscleContraction.shortenedAfterPullLabel`,
                    defaultMessage: `Shortened after pull`,
                  });
        return (0, w.jsxs)(`g`, {
          children: [
            (0, w.jsx)(`line`, {
              x1: 20,
              y1: 174,
              x2: 340,
              y2: 174,
              stroke: `var(--border-heavy)`,
              strokeOpacity: 0.16,
              strokeWidth: 1,
            }),
            (0, w.jsx)(`text`, {
              x: 180,
              y: 188,
              textAnchor: `middle`,
              fill: `var(--text-secondary)`,
              fontSize: 9,
              fontWeight: 600,
              children: c,
            }),
            (0, w.jsx)(`line`, {
              x1: n,
              y1: 196,
              x2: n,
              y2: 212,
              stroke: `var(--blue-300)`,
              strokeWidth: 3,
              strokeLinecap: `round`,
            }),
            (0, w.jsx)(`line`, {
              x1: i,
              y1: 196,
              x2: i,
              y2: 212,
              stroke: `var(--blue-300)`,
              strokeWidth: 3,
              strokeLinecap: `round`,
            }),
            (0, w.jsx)(`line`, {
              x1: n,
              y1: 202,
              x2: a,
              y2: 202,
              stroke: I,
              strokeOpacity: 0.72,
              strokeWidth: 3,
              strokeLinecap: `round`,
            }),
            (0, w.jsx)(`line`, {
              x1: o,
              y1: 202,
              x2: i,
              y2: 202,
              stroke: I,
              strokeOpacity: 0.72,
              strokeWidth: 3,
              strokeLinecap: `round`,
            }),
            (0, w.jsx)(`line`, {
              x1: 136,
              y1: 202,
              x2: 224,
              y2: 202,
              stroke: z,
              strokeOpacity: 0.84,
              strokeWidth: 7,
              strokeLinecap: `round`,
            }),
            s
              ? (0, w.jsxs)(w.Fragment, {
                  children: [
                    (0, w.jsx)(m, {
                      from: { x: 128, y: 202 },
                      to: { x: 108, y: 202 },
                      variant: `roundedArrowAccent`,
                      color: `var(--text-secondary)`,
                    }),
                    (0, w.jsx)(m, {
                      from: { x: 272, y: 202 },
                      to: { x: 252, y: 202 },
                      variant: `roundedArrowAccent`,
                      color: `var(--text-secondary)`,
                    }),
                  ],
                })
              : null,
          ],
        });
      }),
      (ne = ({ values: e, setValues: n }) => {
        let i = r(),
          o = S(e),
          s = o.safeValues.calciumPresent === 1,
          c = K(i, o.stage);
        return (0, w.jsx)(l, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.slidingFilamentMuscleContraction.controlsDescription`,
            defaultMessage: `The cycle slider steps through calcium shifting tropomyosin, myosin attachment, the power stroke, ATP binding, and reset. Turning calcium off returns the model to a covered binding site.`,
          }),
          children: (0, w.jsx)(f, {
            inputs: [
              {
                variable: i.formatMessage({
                  id: `learningBlock.slidingFilamentMuscleContraction.calciumControlLabel`,
                  defaultMessage: `Calcium`,
                }),
                variableFormat: `text`,
                min: g.min,
                max: g.max,
                step: g.step,
                value: o.safeValues.calciumPresent,
                options: [
                  {
                    value: 0,
                    label: i.formatMessage({
                      id: `learningBlock.slidingFilamentMuscleContraction.calciumOffOption`,
                      defaultMessage: `Off`,
                    }),
                    ariaLabel: i.formatMessage({
                      id: `learningBlock.slidingFilamentMuscleContraction.calciumAbsentOptionLabel`,
                      defaultMessage: `Calcium absent`,
                    }),
                  },
                  {
                    value: 1,
                    label: i.formatMessage({
                      id: `learningBlock.slidingFilamentMuscleContraction.calciumOnOption`,
                      defaultMessage: `On`,
                    }),
                    ariaLabel: i.formatMessage({
                      id: `learningBlock.slidingFilamentMuscleContraction.calciumPresentOptionLabel`,
                      defaultMessage: `Calcium present`,
                    }),
                  },
                ],
                onChange: (e) => {
                  n(
                    x({ ...o.safeValues, calciumPresent: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.slidingFilamentMuscleContraction.cycleControlAriaLabel`,
                  defaultMessage: `Cross-bridge cycle stage`,
                }),
                ariaValueText: c.title,
                min: h.min,
                max: h.max,
                step: h.step,
                sliderStyle: `stepped`,
                value: o.safeValues.cycleStep,
                disabled: !s,
                onChange: (e) => {
                  n(
                    x({ ...o.safeValues, cycleStep: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (re = ({ values: e, presentationMode: t }) => {
        let n = r(),
          { safeValues: i, stage: a } = S(e),
          o = K(n, a),
          s = t === `thumbnail`,
          c = q(a).map((e) => X(n, e)),
          l = n.formatMessage(
            {
              id: `learningBlock.slidingFilamentMuscleContraction.visualizationSummary`,
              defaultMessage: `Sliding filament contraction state: {stage}. {summary}`,
            },
            {
              stage: o.title,
              summary: n.formatMessage(
                {
                  id: `learningBlock.slidingFilamentMuscleContraction.visualizationSummaryWithKey`,
                  defaultMessage: `{summary} Molecule key: {moleculeKey}.`,
                },
                { summary: o.summary, moleculeKey: n.formatList(c) },
              ),
            },
          );
        return s
          ? (0, w.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center p-1`,
              children: (0, w.jsxs)(`svg`, {
                width: `100%`,
                height: `100%`,
                viewBox: `0 0 ${D} ${D}`,
                role: `img`,
                "aria-label": l,
                className: `h-full max-h-none w-full max-w-none`,
                children: [
                  [24, 40, 56, 72].map((e) =>
                    (0, w.jsx)(
                      `circle`,
                      {
                        cx: e + a.actinShift / 3,
                        cy: 31,
                        r: 7,
                        fill: I,
                        fillOpacity: 0.22,
                        stroke: I,
                        strokeOpacity: 0.78,
                        strokeWidth: 1.5,
                      },
                      `thumb-actin-${e}`,
                    ),
                  ),
                  (0, w.jsx)(`path`, {
                    d: a.bindingSiteExposed
                      ? `M 16 28 C 38 18, 56 18, 82 27`
                      : `M 16 28 C 38 30, 56 30, 82 27`,
                    fill: `none`,
                    stroke: L,
                    strokeWidth: 3,
                    strokeLinecap: `round`,
                  }),
                  (0, w.jsx)(`path`, {
                    d: `M 50 82 C 52 66, ${a.headX / 4.2} ${a.headY / 2.1}, 54 48`,
                    fill: `none`,
                    stroke: z,
                    strokeWidth: 8,
                    strokeLinecap: `round`,
                  }),
                  (0, w.jsx)(`ellipse`, {
                    cx: 54,
                    cy: 48,
                    rx: 10,
                    ry: 7,
                    fill: V,
                    stroke: H,
                    strokeWidth: 1,
                  }),
                  (0, w.jsx)(`line`, {
                    x1: 18 + a.sarcomereInset / 2,
                    y1: 88,
                    x2: 82 - a.sarcomereInset / 2,
                    y2: 88,
                    stroke: `var(--border-heavy)`,
                    strokeOpacity: 0.48,
                    strokeWidth: 2,
                    strokeLinecap: `round`,
                  }),
                ],
              }),
            })
          : (0, w.jsx)(`div`, {
              className: `learning-block-wide-safe-spacing flex h-full w-full items-center justify-center p-2`,
              children: (0, w.jsxs)(`svg`, {
                width: `100%`,
                height: `100%`,
                viewBox: `0 16 ${E} 200`,
                role: `img`,
                "aria-label": l,
                className: `max-h-[220px] max-w-[440px]`,
                children: [
                  (0, w.jsx)(ee, { stage: a }),
                  (0, w.jsx)(te, { stage: a }),
                ],
              }),
            });
      }));
  }))();
}
ie();
export {
  T as SlidingFilamentCaption,
  ne as SlidingFilamentControls,
  re as SlidingFilamentVisualization,
};
//# sourceMappingURL=visualization-876765c583e5.js.map
