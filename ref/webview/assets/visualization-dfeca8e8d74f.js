import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { n as v, r as y, t as b } from "./button-a9047f567576.js";
import {
  n as x,
  t as S,
} from "./use-learning-block-wide-layout-e19667543b03.js";
import {
  a as C,
  i as w,
  n as T,
  o as E,
  r as D,
  t as O,
} from "./model-a39f1b9e2e01.js";
var k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X;
function Z() {
  return (Z = e(() => {
    (s(),
      (k = i()),
      n(),
      S(),
      y(),
      c(),
      f(),
      m(),
      g(),
      C(),
      (A = a()),
      (j = 460),
      (M = 700),
      (N = 248),
      (P = 160),
      (F = 126),
      (I = `var(--learning-block-color-primary)`),
      (L = `var(--learning-block-accent)`),
      (R = `var(--text-secondary)`),
      (z = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (B = {
        i1: `I-1`,
        i2: `I-2`,
        ii1: `II-1`,
        ii2: `II-2`,
        ii3: `II-3`,
        ii4: `II-4`,
        iii1: `III-1`,
        iii2: `III-2`,
        iii3: `III-3`,
      }),
      (V = [
        { id: `i1`, sex: `male`, x: 78, y: 18 },
        { id: `i2`, sex: `female`, x: 112, y: 18 },
        { id: `ii1`, sex: `male`, x: 28, y: 66 },
        { id: `ii2`, sex: `female`, x: 62, y: 66 },
        { id: `ii3`, sex: `male`, x: 124, y: 66 },
        { id: `iii1`, sex: `male`, x: 34, y: 112 },
        { id: `iii3`, sex: `male`, x: 90, y: 112 },
      ]),
      (H = [
        { id: `partner-i`, from: [86, 18], to: [104, 18] },
        { id: `descent-i`, from: [95, 18], to: [95, 40] },
        { id: `siblings-ii`, from: [62, 40], to: [124, 40] },
        { id: `child-ii2`, from: [62, 40], to: [62, 56] },
        { id: `child-ii3`, from: [124, 40], to: [124, 56] },
        { id: `partner-ii`, from: [36, 66], to: [54, 66] },
        { id: `descent-ii`, from: [45, 66], to: [45, 88] },
        { id: `siblings-iii`, from: [34, 88], to: [90, 88] },
        { id: `child-iii1`, from: [34, 88], to: [34, 102] },
        { id: `child-iii3`, from: [90, 88], to: [90, 102] },
      ]),
      (U = (e, t) => {
        switch (t) {
          case `autosomal-dominant`:
            return e.formatMessage({
              id: `learningBlock.pedigree.pattern.autosomalDominant`,
              defaultMessage: `Autosomal dominant`,
            });
          case `autosomal-recessive`:
            return e.formatMessage({
              id: `learningBlock.pedigree.pattern.autosomalRecessive`,
              defaultMessage: `Autosomal recessive`,
            });
          case `x-linked-recessive`:
            return e.formatMessage({
              id: `learningBlock.pedigree.pattern.xLinkedRecessive`,
              defaultMessage: `X-linked recessive`,
            });
        }
      }),
      (W = (e, t) => {
        switch (t) {
          case `autosomal-dominant`:
            return e.formatMessage({
              id: `learningBlock.pedigree.patternOption.autosomalDominant`,
              defaultMessage: `Autosomal dom.`,
            });
          case `autosomal-recessive`:
            return e.formatMessage({
              id: `learningBlock.pedigree.patternOption.autosomalRecessive`,
              defaultMessage: `Autosomal rec.`,
            });
          case `x-linked-recessive`:
            return e.formatMessage({
              id: `learningBlock.pedigree.patternOption.xLinkedRecessive`,
              defaultMessage: `X-linked rec.`,
            });
        }
      }),
      (G = (e) =>
        p(
          T.patterns.map((t, n) => ({
            value: n,
            label: W(e, t),
            ariaLabel: U(e, t),
          })),
        )),
      (K = (e, t) => {
        switch (t) {
          case `autosomal-dominant`:
            return e.formatMessage({
              id: `learningBlock.pedigree.clue.autosomalDominant`,
              defaultMessage: `Affected parent → child across generations`,
            });
          case `autosomal-recessive`:
            return e.formatMessage({
              id: `learningBlock.pedigree.clue.autosomalRecessive`,
              defaultMessage: `Unaffected parents → affected children`,
            });
          case `x-linked-recessive`:
            return e.formatMessage({
              id: `learningBlock.pedigree.clue.xLinkedRecessive`,
              defaultMessage: `Affected males; no father-to-son transmission`,
            });
        }
      }),
      (q = ({ values: e, setValues: n }) => {
        let i = r(),
          a = E(e),
          s = G(i);
        return (0, A.jsxs)(u, {
          screenReaderContent: (0, A.jsx)(t, {
            id: `learningBlock.pedigree.controlsDescription`,
            defaultMessage: `Choose an inheritance example, then reveal or hide the genotypes and carrier states supported by the pedigree.`,
          }),
          children: [
            (0, A.jsx)(h, {
              inputs: [
                {
                  min: 0,
                  max: s.length - 1,
                  step: 1,
                  value: T.patterns.indexOf(a.inheritance_pattern),
                  options: s,
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.pedigree.inheritanceControlAria`,
                    defaultMessage: `Inheritance example`,
                  }),
                  onChange: (e) => {
                    let t = T.patterns[e];
                    t &&
                      (0, k.startTransition)(() => {
                        n(
                          {
                            ...a,
                            inheritance_pattern: t,
                            reveal_genotypes: !1,
                          },
                          o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                        );
                      });
                  },
                },
              ],
            }),
            (0, A.jsx)(v, {
              role: `group`,
              "aria-label": i.formatMessage({
                id: `learningBlock.pedigree.revealActions`,
                defaultMessage: `Genotype actions`,
              }),
              children: (0, A.jsx)(b, {
                "aria-pressed": a.reveal_genotypes,
                onClick: () =>
                  n(
                    { ...a, reveal_genotypes: !a.reveal_genotypes },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT,
                  ),
                children: a.reveal_genotypes
                  ? (0, A.jsx)(t, {
                      id: `learningBlock.pedigree.hideGenotypes`,
                      defaultMessage: `Hide genotypes`,
                    })
                  : (0, A.jsx)(t, {
                      id: `learningBlock.pedigree.revealGenotypes`,
                      defaultMessage: `Reveal genotypes`,
                    }),
              }),
            }),
          ],
        });
      }),
      (J = ({ values: e }) => {
        let t = r(),
          n = E(e),
          i = K(t, n.inheritance_pattern),
          a = n.reveal_genotypes
            ? t.formatMessage(
                {
                  id: `learningBlock.pedigree.caption.revealed`,
                  defaultMessage: `{clue}. Bold = forced; slash = unresolved`,
                },
                { clue: i },
              )
            : i;
        return (0, A.jsx)(d, {
          reserveLines: 2,
          children: (0, A.jsx)(l, { children: a }),
        });
      }),
      (Y = (e, t) => {
        let n = e.formatMessage({
            id: `learningBlock.pedigree.genotypeOr`,
            defaultMessage: `or`,
          }),
          r = (r) =>
            e.formatMessage(
              {
                id: `learningBlock.pedigree.genotypeAssignment`,
                defaultMessage: `{person}: {genotype}`,
              },
              {
                person: B[r],
                genotype: t.genotypes[r].replace(` / `, ` ${n} `),
              },
            ),
          i = w
            .filter((e) => t.forced.includes(e.id))
            .map((e) => r(e.id))
            .join(`; `),
          a = w
            .filter((e) => !t.forced.includes(e.id))
            .map((e) => r(e.id))
            .join(`; `);
        return a
          ? e.formatMessage(
              {
                id: `learningBlock.pedigree.genotypesForcedAndUnresolved`,
                defaultMessage: `Forced genotypes: {forced}. Unresolved genotypes: {unresolved}.`,
              },
              { forced: i, unresolved: a },
            )
          : e.formatMessage(
              {
                id: `learningBlock.pedigree.genotypesAllForced`,
                defaultMessage: `Forced genotypes: {forced}. No genotypes are unresolved.`,
              },
              { forced: i },
            );
      }),
      (X = ({ values: e, presentationMode: n = `standard` }) => {
        let i = r(),
          a = E(e),
          o = O[a.inheritance_pattern],
          s = n === `thumbnail`,
          { isWideLayout: c, visualizationRef: l } = x({
            disabled: n === `thumbnail`,
            minWidth: 448,
          }),
          u = a.reveal_genotypes && !s,
          d = s ? V : w,
          f = s ? H : D,
          p = s ? P : c ? M : j,
          m = s ? F : N,
          h = s ? 9 : c ? 27 : 16,
          g = (e) => (!s && c ? (e - j / 2) * 1.5 + M / 2 : e),
          v = K(i, a.inheritance_pattern),
          y = U(i, a.inheritance_pattern),
          b = i.formatMessage(
            {
              id: `learningBlock.pedigree.visualizationAria`,
              defaultMessage: `Three-generation {pattern} pedigree. Squares are males, circles are females, filled symbols are affected, and unfilled symbols are unaffected. Highlighted family links show the clue: {clue}. {genotypes}`,
            },
            { pattern: y, clue: v, genotypes: u ? Y(i, o) : `` },
          );
        return (0, A.jsxs)(`div`, {
          ref: l,
          role: `img`,
          "aria-label": b,
          "data-learning-block-wide-width": `44rem`,
          className: s
            ? `text-token-text-primary flex h-full w-full items-center justify-center p-2`
            : `text-token-text-primary mx-auto flex w-full max-w-[704px] flex-col items-center gap-3 px-6 pb-4`,
          children: [
            (0, A.jsxs)(`div`, {
              className: s
                ? `relative h-full w-full`
                : `relative w-full max-w-[656px]`,
              style: s ? void 0 : { aspectRatio: `${p} / ${m}` },
              children: [
                (0, A.jsxs)(`svg`, {
                  "aria-hidden": `true`,
                  className: `absolute inset-0 h-full w-full`,
                  viewBox: `0 0 ${p} ${m}`,
                  preserveAspectRatio: `xMidYMid meet`,
                  children: [
                    f.map((e) => {
                      let t = o.evidence.includes(e.id);
                      return (0, A.jsx)(
                        _,
                        {
                          from: { x: g(e.from[0]), y: e.from[1] },
                          to: { x: g(e.to[0]), y: e.to[1] },
                          variant: `solidNeutral`,
                          color: t ? L : R,
                          strokeWidth: s ? (t ? 3.5 : 2.5) : t ? 3 : 2,
                          opacity: t ? 0.95 : 0.74,
                        },
                        e.id,
                      );
                    }),
                    d.map((e) => {
                      let t = o.affected.includes(e.id),
                        n = o.forced.includes(e.id),
                        r = u && n ? L : R,
                        i = t ? I : z;
                      return e.sex === `male`
                        ? (0, A.jsx)(
                            `rect`,
                            {
                              x: g(e.x) - h,
                              y: e.y - h,
                              width: h * 2,
                              height: h * 2,
                              rx: 1.5,
                              fill: i,
                              stroke: r,
                              strokeWidth: s ? 2.4 : u && n ? 3 : 2.5,
                            },
                            e.id,
                          )
                        : (0, A.jsx)(
                            `circle`,
                            {
                              cx: g(e.x),
                              cy: e.y,
                              r: h,
                              fill: i,
                              stroke: r,
                              strokeWidth: s ? 2.4 : u && n ? 3 : 2.5,
                            },
                            e.id,
                          );
                    }),
                  ],
                }),
                !s &&
                  (0, A.jsxs)(A.Fragment, {
                    children: [
                      [
                        [`I`, 30],
                        [`II`, 108],
                        [`III`, 198],
                      ].map(([e, t]) =>
                        (0, A.jsx)(
                          `div`,
                          {
                            className: `text-token-text-secondary text-xs font-semibold`,
                            style: {
                              left: `3.5%`,
                              position: `absolute`,
                              top: `${(Number(t) / N) * 100}%`,
                              transform: `translateY(-50%)`,
                            },
                            children: e,
                          },
                          e,
                        ),
                      ),
                      u &&
                        w.map((e) => {
                          let t = o.forced.includes(e.id);
                          return (0, A.jsx)(
                            `div`,
                            {
                              className: t
                                ? `text-xs font-semibold`
                                : `text-token-text-secondary text-xs`,
                              style: {
                                color: t ? L : void 0,
                                left: `${(g(e.x) / p) * 100}%`,
                                position: `absolute`,
                                textAlign: `center`,
                                top: `${((e.y + h + 4) / N) * 100}%`,
                                transform: `translateX(-50%)`,
                                whiteSpace: `nowrap`,
                              },
                              children: o.genotypes[e.id],
                            },
                            `${e.id}-genotype`,
                          );
                        }),
                    ],
                  }),
              ],
            }),
            !s &&
              (0, A.jsxs)(`div`, {
                className: `text-token-text-secondary flex w-full flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs`,
                "aria-hidden": `true`,
                children: [
                  (0, A.jsxs)(`span`, {
                    className: `inline-flex items-center gap-1`,
                    children: [
                      (0, A.jsx)(`span`, {
                        className: `inline-block h-3 w-3 border-2`,
                        style: { borderColor: R },
                      }),
                      (0, A.jsx)(t, {
                        id: `learningBlock.pedigree.legend.male`,
                        defaultMessage: `Male`,
                      }),
                    ],
                  }),
                  (0, A.jsxs)(`span`, {
                    className: `inline-flex items-center gap-1`,
                    children: [
                      (0, A.jsx)(`span`, {
                        className: `inline-block h-3 w-3 rounded-full border-2`,
                        style: { borderColor: R },
                      }),
                      (0, A.jsx)(t, {
                        id: `learningBlock.pedigree.legend.female`,
                        defaultMessage: `Female`,
                      }),
                    ],
                  }),
                  (0, A.jsxs)(`span`, {
                    className: `inline-flex items-center gap-1`,
                    children: [
                      (0, A.jsx)(`span`, {
                        className: `inline-block h-3 w-3 rounded-full`,
                        style: { backgroundColor: I },
                      }),
                      (0, A.jsx)(t, {
                        id: `learningBlock.pedigree.legend.affected`,
                        defaultMessage: `Affected`,
                      }),
                    ],
                  }),
                  (0, A.jsxs)(`span`, {
                    className: `inline-flex items-center gap-1`,
                    children: [
                      (0, A.jsx)(`span`, {
                        className: `inline-block h-3 w-3 rounded-full border-2`,
                        style: { backgroundColor: z, borderColor: R },
                      }),
                      (0, A.jsx)(t, {
                        id: `learningBlock.pedigree.legend.unaffected`,
                        defaultMessage: `Unaffected`,
                      }),
                    ],
                  }),
                ],
              }),
          ],
        });
      }));
  }))();
}
Z();
export {
  J as PedigreeCaption,
  q as PedigreeControls,
  X as PedigreeVisualization,
};
//# sourceMappingURL=visualization-dfeca8e8d74f.js.map
