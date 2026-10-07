import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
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
import { n as d, t as f } from "./learning-block-katex-c3eca68090f3.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import { i as _, n as v, r as y, t as b } from "./model-a4298e623c35.js";
var x, S, C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (o(),
      n(),
      s(),
      p(),
      d(),
      h(),
      _(),
      (x = i()),
      (S = t({
        molecule: {
          id: `learningBlock.functionalGroupIdentification.molecule`,
          defaultMessage: `Molecule`,
        },
        focus: {
          id: `learningBlock.functionalGroupIdentification.focus`,
          defaultMessage: `Match`,
        },
        ibuprofen: {
          id: `learningBlock.functionalGroupIdentification.ibuprofen`,
          defaultMessage: `Ibuprofen`,
        },
        aspirin: {
          id: `learningBlock.functionalGroupIdentification.aspirin`,
          defaultMessage: `Aspirin`,
        },
        lidocaine: {
          id: `learningBlock.functionalGroupIdentification.lidocaine`,
          defaultMessage: `Lidocaine`,
        },
        capsaicin: {
          id: `learningBlock.functionalGroupIdentification.capsaicin`,
          defaultMessage: `Capsaicin`,
        },
        practiceChain: {
          id: `learningBlock.functionalGroupIdentification.practiceChain`,
          defaultMessage: `Practice`,
        },
        all: {
          id: `learningBlock.functionalGroupIdentification.all`,
          defaultMessage: `All`,
        },
        alkene: {
          id: `learningBlock.functionalGroupIdentification.alkene`,
          defaultMessage: `Alkene`,
        },
        alkyne: {
          id: `learningBlock.functionalGroupIdentification.alkyne`,
          defaultMessage: `Alkyne`,
        },
        arene: {
          id: `learningBlock.functionalGroupIdentification.arene`,
          defaultMessage: `Arene`,
        },
        alkylHalide: {
          id: `learningBlock.functionalGroupIdentification.alkylHalide`,
          defaultMessage: `Alkyl halide`,
        },
        alcoholOrPhenol: {
          id: `learningBlock.functionalGroupIdentification.alcoholOrPhenol`,
          defaultMessage: `Alcohol / phenol`,
        },
        ether: {
          id: `learningBlock.functionalGroupIdentification.ether`,
          defaultMessage: `Ether`,
        },
        aldehyde: {
          id: `learningBlock.functionalGroupIdentification.aldehyde`,
          defaultMessage: `Aldehyde`,
        },
        ketone: {
          id: `learningBlock.functionalGroupIdentification.ketone`,
          defaultMessage: `Ketone`,
        },
        carboxylicAcid: {
          id: `learningBlock.functionalGroupIdentification.carboxylicAcid`,
          defaultMessage: `Carboxylic acid`,
        },
        ester: {
          id: `learningBlock.functionalGroupIdentification.ester`,
          defaultMessage: `Ester`,
        },
        amine: {
          id: `learningBlock.functionalGroupIdentification.amine`,
          defaultMessage: `Amine`,
        },
        amide: {
          id: `learningBlock.functionalGroupIdentification.amide`,
          defaultMessage: `Amide`,
        },
        nitrile: {
          id: `learningBlock.functionalGroupIdentification.nitrile`,
          defaultMessage: `Nitrile`,
        },
        multiple: {
          id: `learningBlock.functionalGroupIdentification.multiple`,
          defaultMessage: `Multiple bonds`,
        },
        heteroatom: {
          id: `learningBlock.functionalGroupIdentification.heteroatom`,
          defaultMessage: `Heteroatom`,
        },
        carbonyl: {
          id: `learningBlock.functionalGroupIdentification.carbonyl`,
          defaultMessage: `Carbonyl`,
        },
        ariaAll: {
          id: `learningBlock.functionalGroupIdentification.ariaAll`,
          defaultMessage: `{molecule} bond-line structure. Present functional groups: {groups}. All occurrences are highlighted.`,
        },
        ariaFound: {
          id: `learningBlock.functionalGroupIdentification.ariaFound`,
          defaultMessage: `{molecule} bond-line structure. Present functional groups: {groups}. Highlighted motif: {focus}.`,
        },
        ariaAbsent: {
          id: `learningBlock.functionalGroupIdentification.ariaAbsent`,
          defaultMessage: `{molecule} bond-line structure. Present functional groups: {groups}. Selected motif {focus} is absent.`,
        },
        captionAll: {
          id: `learningBlock.functionalGroupIdentification.captionAll`,
          defaultMessage: `{molecule}: {count, plural, one {# functional group} other {# functional groups}} highlighted`,
        },
        captionFound: {
          id: `learningBlock.functionalGroupIdentification.captionFound`,
          defaultMessage: `{focus} in {molecule}: {detail}`,
        },
        captionAbsent: {
          id: `learningBlock.functionalGroupIdentification.captionAbsent`,
          defaultMessage: `No {focus} in {molecule}; present groups stay marked in the chart`,
        },
        detailAlkene: {
          id: `learningBlock.functionalGroupIdentification.detailAlkene`,
          defaultMessage: `the highlighted C=C is the defining bond`,
        },
        detailAlkyne: {
          id: `learningBlock.functionalGroupIdentification.detailAlkyne`,
          defaultMessage: `the highlighted C≡C is the defining bond`,
        },
        detailArene: {
          id: `learningBlock.functionalGroupIdentification.detailArene`,
          defaultMessage: `the six-membered ring is aromatic`,
        },
        detailPhenol: {
          id: `learningBlock.functionalGroupIdentification.detailPhenol`,
          defaultMessage: `OH is attached directly to the aromatic ring`,
        },
        detailEther: {
          id: `learningBlock.functionalGroupIdentification.detailEther`,
          defaultMessage: `oxygen links two carbon groups`,
        },
        detailHalide: {
          id: `learningBlock.functionalGroupIdentification.detailHalide`,
          defaultMessage: `Br is bonded directly to an alkyl carbon`,
        },
        detailAldehyde: {
          id: `learningBlock.functionalGroupIdentification.detailAldehyde`,
          defaultMessage: `H is directly attached to the carbonyl carbon`,
        },
        detailKetone: {
          id: `learningBlock.functionalGroupIdentification.detailKetone`,
          defaultMessage: `two carbon groups flank the carbonyl carbon`,
        },
        detailAcid: {
          id: `learningBlock.functionalGroupIdentification.detailAcid`,
          defaultMessage: `OH is directly attached to the carbonyl carbon`,
        },
        detailEster: {
          id: `learningBlock.functionalGroupIdentification.detailEster`,
          defaultMessage: `an alkoxy oxygen is directly attached to the carbonyl carbon`,
        },
        detailAmine: {
          id: `learningBlock.functionalGroupIdentification.detailAmine`,
          defaultMessage: `nitrogen is bonded to carbon groups, not to a carbonyl carbon`,
        },
        detailAmide: {
          id: `learningBlock.functionalGroupIdentification.detailAmide`,
          defaultMessage: `nitrogen is directly attached to the carbonyl carbon`,
        },
        detailNitrile: {
          id: `learningBlock.functionalGroupIdentification.detailNitrile`,
          defaultMessage: `the highlighted C≡N is the defining bond`,
        },
      })),
      (C = (e) => (e === `practice chain` ? S.practiceChain : S[e])),
      (w = (e) => {
        switch (e) {
          case `alkyl halide`:
            return S.alkylHalide;
          case `alcohol or phenol`:
            return S.alcoholOrPhenol;
          case `carboxylic acid`:
            return S.carboxylicAcid;
          default:
            return S[e];
        }
      }),
      (T = {
        alkene: `\\mathrm{C{=}C}`,
        alkyne: `\\mathrm{C{\\equiv}C}`,
        arene: `\\mathrm{Ar{-}R}`,
        "alkyl halide": `\\mathrm{C{-}X}`,
        "alcohol or phenol": `\\mathrm{C{-}OH}`,
        ether: `\\mathrm{C{-}O{-}C}`,
        aldehyde: `\\mathrm{C(=O){-}H}`,
        ketone: `\\mathrm{C(=O){-}C}`,
        "carboxylic acid": `\\mathrm{C(=O){-}OH}`,
        ester: `\\mathrm{C(=O){-}OR}`,
        amine: `\\mathrm{C{-}NR_2}`,
        amide: `\\mathrm{C(=O){-}NHR}`,
        nitrile: `\\mathrm{C{\\equiv}N}`,
      }),
      (E = [
        { heading: `multiple`, ids: [`alkene`, `alkyne`, `arene`, `nitrile`] },
        {
          heading: `heteroatom`,
          ids: [`alkyl halide`, `alcohol or phenol`, `ether`, `amine`],
        },
        {
          heading: `carbonyl`,
          ids: [`aldehyde`, `ketone`, `carboxylic acid`, `ester`, `amide`],
        },
      ]),
      (D = (e, t, n) => {
        let r = Math.hypot(t.x - e.x, t.y - e.y),
          i = (-(t.y - e.y) / r) * n,
          a = ((t.x - e.x) / r) * n;
        return {
          from: { x: e.x + i, y: e.y + a },
          to: { x: t.x + i, y: t.y + a },
        };
      }),
      (O = ({ active: e }) => {
        let t = [
            { x: 14, y: 2 },
            { x: 24, y: 7 },
            { x: 24, y: 17 },
            { x: 14, y: 22 },
            { x: 4, y: 17 },
            { x: 4, y: 7 },
          ],
          n = e ? `var(--learning-block-accent)` : `var(--text-tertiary)`;
        return (0, x.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `h-5 w-8 shrink-0`,
          viewBox: `0 0 32 24`,
          children: [
            t.map((e, r) =>
              (0, x.jsx)(
                g,
                {
                  from: e,
                  to: t[(r + 1) % t.length],
                  color: n,
                  strokeWidth: 1.4,
                },
                r,
              ),
            ),
            (0, x.jsx)(g, {
              from: { x: 13, y: 5 },
              to: { x: 20, y: 8 },
              color: n,
              strokeWidth: 1.2,
            }),
            (0, x.jsx)(g, {
              from: { x: 20, y: 16 },
              to: { x: 14, y: 19 },
              color: n,
              strokeWidth: 1.2,
            }),
            (0, x.jsx)(g, {
              from: { x: 8, y: 15 },
              to: { x: 8, y: 9 },
              color: n,
              strokeWidth: 1.2,
            }),
            (0, x.jsx)(g, {
              from: { x: 24, y: 12 },
              to: { x: 31, y: 12 },
              color: n,
              strokeWidth: 1.4,
            }),
          ],
        });
      }),
      (k = ({ values: e, presentationMode: t }) => {
        let n = r(),
          {
            molecule: i,
            focus: a,
            presentGroups: o,
            visibleOccurrences: s,
          } = y(e),
          c = t === `thumbnail`,
          l = n.formatMessage(C(i.id)),
          u = n.formatMessage(w(a)),
          d = n.formatList(
            o.map((e) => n.formatMessage(w(e))),
            { type: `conjunction` },
          ),
          p = new Set(s.flatMap((e) => e.bonds)),
          m = new Set(s.flatMap((e) => e.atoms)),
          h =
            a === `all`
              ? S.ariaAll
              : s.length === 0
                ? S.ariaAbsent
                : S.ariaFound,
          _ = {
            left: Math.min(...i.atoms.map((e) => e.x)),
            right: Math.max(...i.atoms.map((e) => e.x)),
            top: Math.min(...i.atoms.map((e) => e.y)),
            bottom: Math.max(...i.atoms.map((e) => e.y)),
          },
          v = c
            ? {
                x: _.left - 10,
                y: _.top - 10,
                width: _.right - _.left + 20,
                height: _.bottom - _.top + 20,
              }
            : { x: 0, y: 0, width: 420, height: 150 },
          b = E.map(({ heading: e, ids: t }) => ({
            heading: e,
            ids: t.filter((e) => o.includes(e) || a === e),
          })).filter(({ ids: e }) => e.length > 0);
        return (0, x.jsxs)(`div`, {
          role: `img`,
          "aria-label": n.formatMessage(h, {
            molecule: l,
            groups: d,
            focus: u,
          }),
          className: c
            ? `text-token-text-primary mx-auto flex h-full w-full min-w-0 items-center justify-center px-2 py-2`
            : `text-token-text-primary mx-auto flex h-full max-h-[380px] w-full max-w-[760px] min-w-0 flex-col px-6 py-6`,
          children: [
            c
              ? null
              : (0, x.jsxs)(`div`, {
                  className: `flex min-w-0 flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5`,
                  children: [
                    (0, x.jsx)(`span`, {
                      className: `text-token-text-primary text-xs font-semibold`,
                      children: l,
                    }),
                    (0, x.jsx)(`span`, {
                      className: `text-token-text-secondary text-xs`,
                      children: (0, x.jsx)(f, { latex: i.formula }),
                    }),
                  ],
                }),
            (0, x.jsxs)(`div`, {
              className: `relative mx-auto w-full max-w-[520px] shrink-0`,
              style: { aspectRatio: `${v.width} / ${v.height}` },
              children: [
                (0, x.jsx)(`svg`, {
                  "aria-hidden": `true`,
                  className: `absolute inset-0 h-full w-full`,
                  viewBox: `${v.x} ${v.y} ${v.width} ${v.height}`,
                  preserveAspectRatio: `xMidYMid meet`,
                  children: i.bonds.flatMap((e, t) => {
                    let n = i.atoms[e.from],
                      r = i.atoms[e.to],
                      a = p.has(t),
                      o = i.id !== `practice chain` && t < 6;
                    return (
                      e.order === 1
                        ? [0]
                        : e.order === 2
                          ? o
                            ? [0, -4]
                            : [-2.5, 2.5]
                          : [-4, 0, 4]
                    ).map((e, i) => {
                      let o = D(n, r, e);
                      return (0, x.jsx)(
                        g,
                        {
                          from: o.from,
                          to: o.to,
                          color: a
                            ? `var(--learning-block-accent)`
                            : `var(--text-tertiary)`,
                          strokeWidth: c ? (a ? 4 : 2.8) : a ? 2.8 : 1.9,
                        },
                        `${t}-${i}`,
                      );
                    });
                  }),
                }),
                i.atoms.map((e, t) =>
                  e.label && !c
                    ? (0, x.jsx)(
                        `span`,
                        {
                          className: m.has(t)
                            ? `text-token-text-primary absolute -translate-x-1/2 -translate-y-1/2 px-0.5 text-xs font-semibold`
                            : `text-token-text-secondary absolute -translate-x-1/2 -translate-y-1/2 px-0.5 text-xs`,
                          style: {
                            left: `${((e.x - v.x) / v.width) * 100}%`,
                            top: `${((e.y - v.y) / v.height) * 100}%`,
                            backgroundColor: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                          },
                          children: e.label,
                        },
                        t,
                      )
                    : null,
                ),
              ],
            }),
            c
              ? null
              : (0, x.jsx)(`div`, {
                  className: `border-token-border-light min-w-0 border-t pt-2`,
                  children: (0, x.jsx)(`div`, {
                    className: `grid min-w-0 gap-y-1`,
                    children: b.map(({ heading: e, ids: t }) =>
                      (0, x.jsxs)(
                        `div`,
                        {
                          className: `min-w-0`,
                          children: [
                            (0, x.jsx)(`div`, {
                              className: `text-token-text-secondary text-xs font-semibold`,
                              children: n.formatMessage(S[e]),
                            }),
                            (0, x.jsx)(`div`, {
                              className: `grid grid-cols-2 gap-x-3 gap-y-0.5`,
                              children: t.map((e) => {
                                let t = o.includes(e),
                                  r = a === e || (a === `all` && t);
                                return (0, x.jsxs)(
                                  `div`,
                                  {
                                    className: `flex min-w-0 flex-wrap items-center gap-x-1`,
                                    children: [
                                      (0, x.jsxs)(`span`, {
                                        className: r
                                          ? `text-token-text-primary min-w-0 text-xs font-semibold`
                                          : `text-token-text-secondary min-w-0 text-xs`,
                                        children: [
                                          t ? `• ` : ``,
                                          n.formatMessage(w(e)),
                                        ],
                                      }),
                                      e === `arene`
                                        ? (0, x.jsx)(O, { active: r })
                                        : (0, x.jsx)(`span`, {
                                            className: r
                                              ? `shrink-0 text-xs font-semibold`
                                              : `text-token-text-secondary shrink-0 text-xs`,
                                            style: r
                                              ? {
                                                  color: `var(--learning-block-accent)`,
                                                }
                                              : void 0,
                                            children: (0, x.jsx)(f, {
                                              latex: T[e],
                                            }),
                                          }),
                                    ],
                                  },
                                  e,
                                );
                              }),
                            }),
                          ],
                        },
                        e,
                      ),
                    ),
                  }),
                }),
          ],
        });
      }),
      (A = ({ values: e, setValues: t }) => {
        let n = r(),
          { molecule: i, focus: o } = y(e);
        return (0, x.jsx)(l, {
          children: (0, x.jsx)(m, {
            inputs: [
              {
                min: 0,
                max: b.length - 1,
                step: 1,
                value: b.indexOf(i.id),
                variable: n.formatMessage(S.molecule),
                variableFormat: `text`,
                ariaLabel: n.formatMessage(S.molecule),
                options: b.map((e, t) => ({
                  value: t,
                  label: n.formatMessage(C(e)),
                })),
                optionLabelFormat: `text`,
                onChange: (e) =>
                  t(
                    (t) => ({
                      ...t,
                      initial_example: b[Math.round(e)] ?? `aspirin`,
                    }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: v.length - 1,
                step: 1,
                value: v.indexOf(o),
                ariaLabel: n.formatMessage(S.focus),
                options: v.map((e, t) => ({
                  value: t,
                  label: n.formatMessage(w(e)),
                })),
                optionLabelFormat: `text`,
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, initial_focus: v[Math.round(e)] ?? `all` }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (j = ({ values: e }) => {
        let t = r(),
          {
            molecule: n,
            focus: i,
            presentGroups: a,
            visibleOccurrences: o,
          } = y(e),
          s = t.formatMessage(C(n.id)),
          l = t.formatMessage(w(i)),
          d = (() => {
            switch (i) {
              case `alkene`:
                return S.detailAlkene;
              case `alkyne`:
                return S.detailAlkyne;
              case `arene`:
                return S.detailArene;
              case `alkyl halide`:
                return S.detailHalide;
              case `alcohol or phenol`:
                return S.detailPhenol;
              case `ether`:
                return S.detailEther;
              case `aldehyde`:
                return S.detailAldehyde;
              case `ketone`:
                return S.detailKetone;
              case `carboxylic acid`:
                return S.detailAcid;
              case `ester`:
                return S.detailEster;
              case `amine`:
                return S.detailAmine;
              case `amide`:
                return S.detailAmide;
              default:
                return S.detailNitrile;
            }
          })(),
          f =
            i === `all`
              ? t.formatMessage(S.captionAll, { molecule: s, count: a.length })
              : o.length === 0
                ? t.formatMessage(S.captionAbsent, { molecule: s, focus: l })
                : t.formatMessage(S.captionFound, {
                    molecule: s,
                    focus: l,
                    detail: t.formatMessage(d),
                  });
        return (0, x.jsx)(u, {
          reserveLines: 3,
          children: (0, x.jsx)(c, { children: f }),
        });
      }));
  }))();
}
M();
export { j as Caption, A as Controls, k as Visualization };
//# sourceMappingURL=visualization-fb051cafa264.js.map
