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
import { i as p, n as m, r as h, t as g } from "./model-92f4db76ba27.js";
var _, v, y, b, x, S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    (o(),
      n(),
      s(),
      d(),
      h(),
      (_ = i()),
      (v = [
        { key: `aOnly`, x: 104, y: 144 },
        { key: `bOnly`, x: 280, y: 144 },
        { key: `cOnly`, x: 192, y: 248 },
        { key: `abOnly`, x: 192, y: 116 },
        { key: `acOnly`, x: 144, y: 200 },
        { key: `bcOnly`, x: 240, y: 200 },
        { key: `abc`, x: 192, y: 160 },
      ]),
      (y = {
        setA: `var(--learning-block-color-primary)`,
        setB: `var(--learning-block-color-companion)`,
        setC: `var(--learning-block-color-third)`,
        add: `var(--learning-block-color-green)`,
        subtract: `var(--learning-block-color-orange)`,
        missing: `var(--red-500)`,
      }),
      (b = (e, t) => {
        switch (t) {
          case 1:
            return e.formatMessage({
              id: `learningBlock.threeSetInclusionExclusion.option.addSets`,
              defaultMessage: `Add the three set totals`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.threeSetInclusionExclusion.option.subtractPairs`,
              defaultMessage: `Subtract the three pairwise intersections`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.threeSetInclusionExclusion.option.addTriple`,
              defaultMessage: `Add the triple intersection`,
            });
        }
      }),
      (x = (e, t) => {
        switch (t) {
          case `aOnly`:
            return e.formatMessage({
              id: `learningBlock.threeSetInclusionExclusion.region.aOnly`,
              defaultMessage: `A only`,
            });
          case `bOnly`:
            return e.formatMessage({
              id: `learningBlock.threeSetInclusionExclusion.region.bOnly`,
              defaultMessage: `B only`,
            });
          case `cOnly`:
            return e.formatMessage({
              id: `learningBlock.threeSetInclusionExclusion.region.cOnly`,
              defaultMessage: `C only`,
            });
          case `abOnly`:
            return e.formatMessage({
              id: `learningBlock.threeSetInclusionExclusion.region.abOnly`,
              defaultMessage: `A and B only`,
            });
          case `acOnly`:
            return e.formatMessage({
              id: `learningBlock.threeSetInclusionExclusion.region.acOnly`,
              defaultMessage: `A and C only`,
            });
          case `bcOnly`:
            return e.formatMessage({
              id: `learningBlock.threeSetInclusionExclusion.region.bcOnly`,
              defaultMessage: `B and C only`,
            });
          case `abc`:
            return e.formatMessage({
              id: `learningBlock.threeSetInclusionExclusion.region.abc`,
              defaultMessage: `All three`,
            });
        }
      }),
      (S = (e, t, n) => {
        switch (t) {
          case 1:
            return e.formatMessage(
              {
                id: `learningBlock.threeSetInclusionExclusion.caption.addSetsDescriptor`,
                defaultMessage: `Set totals added, total {total}`,
              },
              { total: n },
            );
          case 2:
            return e.formatMessage(
              {
                id: `learningBlock.threeSetInclusionExclusion.caption.subtractPairsDescriptor`,
                defaultMessage: `Pairwise overlaps subtracted, total {total}`,
              },
              { total: n },
            );
          case 3:
            return e.formatMessage(
              {
                id: `learningBlock.threeSetInclusionExclusion.caption.addTripleDescriptor`,
                defaultMessage: `Triple overlap restored, total {total}`,
              },
              { total: n },
            );
        }
      }),
      (C = (e, t, n) => {
        switch (t) {
          case 1:
            return e.formatMessage({
              id: `learningBlock.threeSetInclusionExclusion.caption.addSetsSentence`,
              defaultMessage: `Adding the set totals leaves single-set regions at 1×, makes pairwise overlaps 2×, and makes the triple overlap 3×.`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.threeSetInclusionExclusion.caption.subtractPairsSentence`,
              defaultMessage: `The 1× single-set regions stay unchanged; subtracting each pairwise overlap corrects 2× to 1×, while the triple overlap falls from 3× to 0×.`,
            });
          case 3:
            return e.formatMessage(
              {
                id: `learningBlock.threeSetInclusionExclusion.caption.addTripleSentence`,
                defaultMessage: `Adding the triple overlap once changes its marking from 0× to 1×, so every visible region is now 1× and the union contains {unionCount} members.`,
              },
              { unionCount: n },
            );
        }
      }),
      (w = ({ multiplicity: e, emphasized: t }) => {
        let n = e === 0,
          r = n
            ? y.missing
            : e > 1
              ? y.subtract
              : t
                ? y.add
                : `var(--text-secondary)`;
        return (0, _.jsxs)(`tspan`, {
          className: `text-xs font-semibold`,
          fill: r,
          textDecoration: n ? `underline` : void 0,
          children: [e, `×`],
        });
      }),
      (T = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = m(e);
        return (0, _.jsxs)(u, {
          children: [
            (0, _.jsx)(c, {
              content: S(t, n.step, n.runningTotal),
              variant: `title`,
            }),
            (0, _.jsx)(c, { content: C(t, n.step, n.unionCount) }),
          ],
        });
      }),
      (E = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = m(e),
          s = o.step;
        return (0, _.jsx)(l, {
          screenReaderContent: (0, _.jsx)(t, {
            id: `learningBlock.threeSetInclusionExclusion.controlsDescription`,
            defaultMessage: `Choose a step to see how adding set counts, subtracting pair overlaps, and adding the triple overlap changes how many times each Venn region is counted.`,
          }),
          children: (0, _.jsx)(f, {
            inputs: [
              {
                variable: ``,
                variableFormat: `text`,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.threeSetInclusionExclusion.stepControlLabel`,
                  defaultMessage: `Inclusion-exclusion step`,
                }),
                min: g.min,
                max: g.max,
                step: 1,
                value: s,
                sliderStyle: `stepped`,
                ariaValueText: b(i, s),
                onChange: (e) => {
                  n(
                    { ...o.values, step: p(e) },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (D = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          i = m(e),
          a = i.step,
          o = t === `thumbnail`,
          {
            atomicCounts: s,
            multiplicities: c,
            runningTotal: l,
            setCounts: u,
          } = i,
          d =
            a === 1
              ? [`abOnly`, `acOnly`, `bcOnly`, `abc`]
              : a === 2 || a === 3
                ? [`abc`]
                : [],
          f = n.formatMessage(
            {
              id: `learningBlock.threeSetInclusionExclusion.visualizationDescription`,
              defaultMessage: `Three-set Venn diagram. The current total is {total}. Set A has {setACount} members, set B has {setBCount}, and set C has {setCCount}. A-only has {aOnlyCount} members counted {aOnlyMultiplicity} times, B-only has {bOnlyCount} counted {bOnlyMultiplicity} times, C-only has {cOnlyCount} counted {cOnlyMultiplicity} times, the A-B-only region has {abOnlyCount} counted {abOnlyMultiplicity} times, the A-C-only region has {acOnlyCount} counted {acOnlyMultiplicity} times, the B-C-only region has {bcOnlyCount} counted {bcOnlyMultiplicity} times, and the triple overlap has {abcCount} counted {abcMultiplicity} times.`,
            },
            {
              total: l,
              setACount: u.a,
              setBCount: u.b,
              setCCount: u.c,
              aOnlyCount: s.aOnly,
              aOnlyMultiplicity: c.aOnly,
              bOnlyCount: s.bOnly,
              bOnlyMultiplicity: c.bOnly,
              cOnlyCount: s.cOnly,
              cOnlyMultiplicity: c.cOnly,
              abOnlyCount: s.abOnly,
              abOnlyMultiplicity: c.abOnly,
              acOnlyCount: s.acOnly,
              acOnlyMultiplicity: c.acOnly,
              bcOnlyCount: s.bcOnly,
              bcOnlyMultiplicity: c.bcOnly,
              abcCount: s.abc,
              abcMultiplicity: c.abc,
            },
          );
        return (0, _.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-6`,
          children: (0, _.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `48 32 288 296`,
            role: `img`,
            "aria-label": f,
            className: `h-full w-full max-w-[480px]`,
            children: [
              (0, _.jsx)(`circle`, {
                cx: 144,
                cy: 144,
                r: 80,
                fill: y.setA,
                fillOpacity: 0.2,
              }),
              (0, _.jsx)(`circle`, {
                cx: 240,
                cy: 144,
                r: 80,
                fill: y.setB,
                fillOpacity: 0.2,
              }),
              (0, _.jsx)(`circle`, {
                cx: 192,
                cy: 216,
                r: 80,
                fill: y.setC,
                fillOpacity: 0.18,
              }),
              (0, _.jsxs)(`text`, {
                className: `text-xs font-semibold`,
                x: 112,
                y: 56,
                textAnchor: `middle`,
                fill: y.setA,
                children: [`|A| = `, u.a],
              }),
              (0, _.jsxs)(`text`, {
                className: `text-xs font-semibold`,
                x: 272,
                y: 56,
                textAnchor: `middle`,
                fill: y.setB,
                children: [`|B| = `, u.b],
              }),
              (0, _.jsxs)(`text`, {
                className: `text-xs font-semibold`,
                x: 192,
                y: 312,
                textAnchor: `middle`,
                fill: y.setC,
                children: [`|C| = `, u.c],
              }),
              v.map((e) => {
                let t = c[e.key],
                  r = x(n, e.key),
                  i = d.includes(e.key),
                  l = t === 0 ? y.missing : a === 1 ? y.subtract : y.add;
                return (0, _.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, _.jsxs)(`text`, {
                        className: `text-xs font-semibold`,
                        x: e.x,
                        y: e.y,
                        textAnchor: `middle`,
                        fill: i ? l : `var(--text-primary)`,
                        children: [
                          s[e.key],
                          !o &&
                            (0, _.jsxs)(_.Fragment, {
                              children: [
                                (0, _.jsx)(`tspan`, {
                                  className: `text-xs`,
                                  fill: `var(--text-secondary)`,
                                  children: ` · `,
                                }),
                                (0, _.jsx)(w, {
                                  multiplicity: t,
                                  emphasized: i,
                                }),
                              ],
                            }),
                        ],
                      }),
                      !o &&
                        (0, _.jsx)(`text`, {
                          className: `text-xs`,
                          x: e.x,
                          y: e.y + 16,
                          textAnchor: `middle`,
                          fill: `var(--text-secondary)`,
                          lengthAdjust:
                            r.length > 12 ? `spacingAndGlyphs` : void 0,
                          textLength: r.length > 12 ? 56 : void 0,
                          children: r,
                        }),
                    ],
                  },
                  e.key,
                );
              }),
            ],
          }),
        });
      }));
  }))();
}
O();
export {
  T as ThreeSetInclusionExclusionCaption,
  E as ThreeSetInclusionExclusionControls,
  D as ThreeSetInclusionExclusionVisualization,
};
//# sourceMappingURL=visualization-b986f7dcd99e.js.map
