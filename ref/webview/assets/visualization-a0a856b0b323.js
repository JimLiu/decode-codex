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
import { n as d, t as f } from "./learning-block-katex-c3eca68090f3.js";
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { i as _, r as v } from "./learning-block-stroke-9948196f3e51.js";
import { n as y, t as b } from "./escape-latex-text-77b4ee5f398b.js";
import { n as x, r as S, t as C } from "./model-18b993ce5be7.js";
var w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (o(),
      n(),
      s(),
      p(),
      h(),
      y(),
      d(),
      _(),
      S(),
      (w = i()),
      (T = 520),
      (E = 358),
      (D = 260),
      (O = 40),
      (k = 16),
      (A = `var(--learning-block-color-primary)`),
      (j = `var(--learning-block-color-companion)`),
      (M = `var(--text-secondary)`),
      (N = `var(--text-primary)`),
      (P = m([
        { value: 0, label: `H₂` },
        { value: 1, label: `He₂` },
        { value: 2, label: `Li₂` },
        { value: 3, label: `Be₂` },
        { value: 4, label: `B₂` },
        { value: 5, label: `C₂` },
        { value: 6, label: `N₂` },
        { value: 7, label: `O₂` },
        { value: 8, label: `F₂` },
        { value: 9, label: `Ne₂` },
      ])),
      (F = (e) => `${e.slice(0, -1)}₂`),
      (I = (e, t) => {
        if (t === `first-period`) return e === `sigma-s` ? 242 : 102;
        let n = t === `early-2p`;
        switch (e) {
          case `sigma-s`:
            return 308;
          case `sigma-s-star`:
            return 252;
          case `sigma-p`:
            return n ? 178 : 216;
          case `pi-p`:
            return n ? 216 : 178;
          case `pi-p-star`:
            return 106;
          case `sigma-p-star`:
            return 62;
        }
      }),
      (L = (e, t) => {
        switch (e) {
          case `sigma-s`:
            return `\\sigma_{${t}s}`;
          case `sigma-s-star`:
            return `\\sigma_{${t}s}^{*}`;
          case `sigma-p`:
            return `\\sigma_{2p}`;
          case `pi-p`:
            return `\\pi_{2p}`;
          case `pi-p-star`:
            return `\\pi_{2p}^{*}`;
          case `sigma-p-star`:
            return `\\sigma_{2p}^{*}`;
        }
      }),
      (R = {
        length: 20,
        offset: 5,
        strokeWidth: 2.25,
        arrowHeadLength: 5,
        arrowHeadHalfWidth: 3,
      }),
      (z = {
        length: 25,
        offset: 6,
        strokeWidth: 3,
        arrowHeadLength: 6,
        arrowHeadHalfWidth: 4,
      }),
      (B = (e, t, n, r, i = R) => [
        t.up
          ? (0, w.jsx)(
              v,
              {
                from: { x: n - i.offset, y: r - 1 },
                to: { x: n - i.offset, y: r - i.length },
                variant: `roundedArrowAccent`,
                color: N,
                strokeWidth: i.strokeWidth,
                arrowHeadLength: i.arrowHeadLength,
                arrowHeadHalfWidth: i.arrowHeadHalfWidth,
              },
              `${e}-up`,
            )
          : null,
        t.down
          ? (0, w.jsx)(
              v,
              {
                from: { x: n + i.offset, y: r - i.length },
                to: { x: n + i.offset, y: r - 1 },
                variant: `roundedArrowAccent`,
                color: N,
                strokeWidth: i.strokeWidth,
                arrowHeadLength: i.arrowHeadLength,
                arrowHeadHalfWidth: i.arrowHeadHalfWidth,
              },
              `${e}-down`,
            )
          : null,
      ]),
      (V = ({ x: e, y: t, children: n, className: r = `` }) =>
        (0, w.jsx)(`div`, {
          className: `pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 text-xs whitespace-nowrap ${r}`,
          style: { left: `${(e / T) * 100}%`, top: `${(t / E) * 100}%` },
          children: n,
        })),
      (H = ({ model: e, label: t }) => {
        let n = e.levels.filter((e) => e.electrons > 0),
          r = n[n.length - 1] ?? e.levels[0],
          i = r.id.startsWith(`pi`)
            ? `pi-p`
            : r.id.includes(`-s`)
              ? `sigma-s`
              : `sigma-p`,
          a = e.levels.find((e) => e.id === i),
          o = e.levels.find((e) => e.id === `${i}-star`),
          s = a?.orbitalCount ?? 1,
          c = s === 2 ? [69, 111] : [90],
          l = s === 2 ? 30 : 42;
        return (0, w.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-2`,
          children: (0, w.jsxs)(`svg`, {
            role: `img`,
            "aria-label": t,
            viewBox: `0 0 180 154`,
            className: `h-full w-full`,
            children: [
              (0, w.jsx)(v, {
                from: { x: 16, y: 137 },
                to: { x: 16, y: 29 },
                variant: `roundedArrowAccent`,
                color: M,
                strokeWidth: 2.6,
                arrowHeadLength: 6,
                arrowHeadHalfWidth: 4,
              }),
              c.flatMap((e, t) => {
                let n = e - l / 2,
                  r = e + l / 2,
                  i = s === 2 ? 35 + t * 14 : 43,
                  u = s === 2 ? 131 + t * 14 : 137;
                return [
                  (0, w.jsx)(
                    v,
                    {
                      from: { x: i - 7, y: 84 },
                      to: { x: i + 7, y: 84 },
                      variant: `solidNeutral`,
                      color: M,
                      strokeWidth: 3,
                    },
                    `thumb-ao-left-${t}`,
                  ),
                  (0, w.jsx)(
                    v,
                    {
                      from: { x: u - 7, y: 84 },
                      to: { x: u + 7, y: 84 },
                      variant: `solidNeutral`,
                      color: M,
                      strokeWidth: 3,
                    },
                    `thumb-ao-right-${t}`,
                  ),
                  ...(t === 0
                    ? [
                        (0, w.jsx)(
                          v,
                          {
                            from: { x: i + 7, y: 84 },
                            to: { x: n, y: 46 },
                            variant: `guideDashed`,
                            color: M,
                            strokeWidth: 2,
                            opacity: 0.7,
                          },
                          `thumb-upper-left`,
                        ),
                        (0, w.jsx)(
                          v,
                          {
                            from: { x: i + 7, y: 84 },
                            to: { x: n, y: 124 },
                            variant: `guideDashed`,
                            color: M,
                            strokeWidth: 2,
                            opacity: 0.7,
                          },
                          `thumb-lower-left`,
                        ),
                      ]
                    : []),
                  ...(t === c.length - 1
                    ? [
                        (0, w.jsx)(
                          v,
                          {
                            from: { x: u - 7, y: 84 },
                            to: { x: r, y: 46 },
                            variant: `guideDashed`,
                            color: M,
                            strokeWidth: 2,
                            opacity: 0.7,
                          },
                          `thumb-upper-right`,
                        ),
                        (0, w.jsx)(
                          v,
                          {
                            from: { x: u - 7, y: 84 },
                            to: { x: r, y: 124 },
                            variant: `guideDashed`,
                            color: M,
                            strokeWidth: 2,
                            opacity: 0.7,
                          },
                          `thumb-lower-right`,
                        ),
                      ]
                    : []),
                  (0, w.jsx)(
                    v,
                    {
                      from: { x: n, y: 46 },
                      to: { x: r, y: 46 },
                      variant: `solidAccent`,
                      color: j,
                      strokeWidth: 4,
                    },
                    `thumb-antibonding-${t}`,
                  ),
                  (0, w.jsx)(
                    v,
                    {
                      from: { x: n, y: 124 },
                      to: { x: r, y: 124 },
                      variant: `solidAccent`,
                      color: A,
                      strokeWidth: 4,
                    },
                    `thumb-bonding-${t}`,
                  ),
                  ...B(
                    `thumb-antibonding-${t}`,
                    o?.orbitals[t] ?? { up: !1, down: !1 },
                    e,
                    46,
                    z,
                  ),
                  ...B(
                    `thumb-bonding-${t}`,
                    a?.orbitals[t] ?? { up: !1, down: !1 },
                    e,
                    124,
                    z,
                  ),
                ];
              }),
            ],
          }),
        });
      }),
      (U = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = x(e),
          o = a.ordering === `first-period`,
          s = n === `thumbnail`,
          c = o ? 172 : 280,
          l = [98, 126, 154],
          u = [366, 394, 422],
          d = i.formatMessage(
            {
              id: `learningBlock.molecularOrbitalDiagram.visualizationDescription`,
              defaultMessage: `Molecular-orbital energy diagram for {molecule}. {valence, plural, one {# valence electron} other {# valence electrons}} fill the levels: {bonding, plural, one {# bonding electron} other {# bonding electrons}} and {antibonding, plural, one {# antibonding electron} other {# antibonding electrons}}. Bond order is {bondOrder}; {unpaired, plural, =0 {all electrons are paired and the molecule is diamagnetic} one {one electron is unpaired and the molecule is paramagnetic} other {# electrons are unpaired and the molecule is paramagnetic}}. {ordering}`,
            },
            {
              molecule: F(a.molecule),
              valence: a.valenceElectrons,
              bonding: a.bondingElectrons,
              antibonding: a.antibondingElectrons,
              bondOrder: a.bondOrder,
              unpaired: a.unpairedElectrons,
              ordering: o
                ? i.formatMessage({
                    id: `learningBlock.molecularOrbitalDiagram.firstPeriodOrder`,
                    defaultMessage: `The two 1s atomic orbitals form one lower-energy bonding and one higher-energy antibonding level.`,
                  })
                : a.ordering === `early-2p`
                  ? i.formatMessage({
                      id: `learningBlock.molecularOrbitalDiagram.earlyOrder`,
                      defaultMessage: `The bonding pi 2p pair lies below sigma 2p.`,
                    })
                  : i.formatMessage({
                      id: `learningBlock.molecularOrbitalDiagram.lateOrder`,
                      defaultMessage: `Sigma 2p lies below the bonding pi 2p pair.`,
                    }),
            },
          );
        return s
          ? (0, w.jsx)(H, { model: a, label: d })
          : (0, w.jsx)(`div`, {
              "data-learning-block-time-loop": ``,
              className: `text-token-text-primary flex h-full w-full items-center justify-center px-6 pb-6`,
              children: (0, w.jsxs)(`div`, {
                role: `img`,
                "aria-label": d,
                className: `relative w-full max-w-[680px]`,
                style: { height: `clamp(220px, 27vw, 242px)` },
                children: [
                  (0, w.jsxs)(`svg`, {
                    "aria-hidden": `true`,
                    className: `absolute inset-0 h-full w-full`,
                    viewBox: `0 0 ${T} ${E}`,
                    preserveAspectRatio: `none`,
                    children: [
                      (0, w.jsx)(v, {
                        from: { x: 28, y: 309 },
                        to: { x: 28, y: 61 },
                        variant: `roundedArrowAccent`,
                        color: M,
                        strokeWidth: 1.8,
                        arrowHeadLength: 7,
                        arrowHeadHalfWidth: 3.5,
                      }),
                      a.levels.flatMap((e) => {
                        let t = I(e.id, a.ordering),
                          n = e.id.includes(`-p`),
                          r = n ? 144 : c,
                          i = n
                            ? e.orbitalCount === 2
                              ? [l[0], l[2]]
                              : [l[1]]
                            : [126],
                          o = n
                            ? e.orbitalCount === 2
                              ? [u[0], u[2]]
                              : [u[1]]
                            : [394];
                        return (
                          e.orbitalCount === 2
                            ? [D - k / 2 - O, 268]
                            : [D - O / 2]
                        ).flatMap((n, a) => {
                          let s = n + O,
                            c = i[a],
                            l = o[a];
                          return [
                            (0, w.jsx)(
                              v,
                              {
                                from: { x: c + 11, y: r },
                                to: { x: n, y: t },
                                variant: `guideDashed`,
                                color: M,
                                strokeWidth: 1.5,
                                opacity: 0.56,
                              },
                              `${e.id}-${a}-left`,
                            ),
                            (0, w.jsx)(
                              v,
                              {
                                from: { x: l - 11, y: r },
                                to: { x: s, y: t },
                                variant: `guideDashed`,
                                color: M,
                                strokeWidth: 1.5,
                                opacity: 0.56,
                              },
                              `${e.id}-${a}-right`,
                            ),
                            (0, w.jsx)(
                              v,
                              {
                                from: { x: n, y: t },
                                to: { x: s, y: t },
                                variant: `solidAccent`,
                                color: e.kind === `bonding` ? A : j,
                                strokeWidth: 2.8,
                              },
                              `${e.id}-${a}-level`,
                            ),
                            ...B(`${e.id}-${a}`, e.orbitals[a], n + O / 2, t),
                          ];
                        });
                      }),
                      [126, 394].flatMap((e, t) => [
                        (0, w.jsx)(
                          v,
                          {
                            from: { x: e - 11, y: c },
                            to: { x: e + 11, y: c },
                            variant: `solidNeutral`,
                            color: M,
                            strokeWidth: 2.3,
                          },
                          `s-level-${t}`,
                        ),
                        ...B(`s-electrons-${t}`, a.atomicS[0], e, c),
                      ]),
                      o
                        ? null
                        : [...l, ...u].flatMap((e, t) => [
                            (0, w.jsx)(
                              v,
                              {
                                from: { x: e - 10, y: 144 },
                                to: { x: e + 10, y: 144 },
                                variant: `solidNeutral`,
                                color: M,
                                strokeWidth: 2.3,
                              },
                              `p-level-${t}`,
                            ),
                            ...B(`p-electrons-${t}`, a.atomicP[t % 3], e, 144),
                          ]),
                    ],
                  }),
                  (0, w.jsx)(V, {
                    x: 14,
                    y: 184,
                    className: `text-token-text-secondary -rotate-90 font-semibold`,
                    children: (0, w.jsx)(t, {
                      id: `learningBlock.molecularOrbitalDiagram.energy`,
                      defaultMessage: `Energy`,
                    }),
                  }),
                  (0, w.jsx)(V, {
                    x: 126,
                    y: 20,
                    className: `text-token-text-secondary font-semibold`,
                    children: (0, w.jsx)(t, {
                      id: `learningBlock.molecularOrbitalDiagram.atomicLeft`,
                      defaultMessage: `{atom} AO`,
                      values: { atom: a.atom },
                    }),
                  }),
                  (0, w.jsx)(V, {
                    x: 260,
                    y: 20,
                    className: `text-token-text-primary font-semibold`,
                    children: (0, w.jsx)(t, {
                      id: `learningBlock.molecularOrbitalDiagram.molecular`,
                      defaultMessage: `{molecule} MO`,
                      values: { molecule: F(a.molecule) },
                    }),
                  }),
                  (0, w.jsx)(V, {
                    x: 394,
                    y: 20,
                    className: `text-token-text-secondary font-semibold`,
                    children: (0, w.jsx)(t, {
                      id: `learningBlock.molecularOrbitalDiagram.atomicRight`,
                      defaultMessage: `{atom} AO`,
                      values: { atom: a.atom },
                    }),
                  }),
                  a.levels.map((e) =>
                    (0, w.jsx)(
                      V,
                      {
                        x: e.orbitalCount === 2 ? 336 : 313,
                        y: I(e.id, a.ordering) - 4,
                        className:
                          e.kind === `bonding`
                            ? `text-token-text-primary`
                            : `text-token-text-secondary`,
                        children: (0, w.jsx)(f, { latex: L(e.id, a.shell) }),
                      },
                      `${e.id}-label`,
                    ),
                  ),
                  (0, w.jsx)(V, {
                    x: 67,
                    y: c - 4,
                    className: `text-token-text-secondary`,
                    children: (0, w.jsx)(f, { latex: `${a.shell}s` }),
                  }),
                  (0, w.jsx)(V, {
                    x: 453,
                    y: c - 4,
                    className: `text-token-text-secondary`,
                    children: (0, w.jsx)(f, { latex: `${a.shell}s` }),
                  }),
                  o
                    ? null
                    : (0, w.jsxs)(w.Fragment, {
                        children: [
                          (0, w.jsx)(V, {
                            x: 58,
                            y: 140,
                            className: `text-token-text-secondary`,
                            children: (0, w.jsx)(f, { latex: `2p` }),
                          }),
                          (0, w.jsx)(V, {
                            x: 462,
                            y: 140,
                            className: `text-token-text-secondary`,
                            children: (0, w.jsx)(f, { latex: `2p` }),
                          }),
                        ],
                      }),
                  (0, w.jsxs)(`div`, {
                    className: `text-token-text-secondary pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-center gap-x-4 gap-y-0.5 text-xs`,
                    children: [
                      (0, w.jsxs)(`span`, {
                        className: `inline-flex items-center gap-1.5 whitespace-nowrap`,
                        children: [
                          (0, w.jsx)(`span`, {
                            "aria-hidden": `true`,
                            className: `h-0.5 w-5 rounded-full`,
                            style: { backgroundColor: A },
                          }),
                          (0, w.jsx)(t, {
                            id: `learningBlock.molecularOrbitalDiagram.bondingCount`,
                            defaultMessage: `{count} bonding`,
                            values: { count: a.bondingElectrons },
                          }),
                        ],
                      }),
                      (0, w.jsxs)(`span`, {
                        className: `inline-flex items-center gap-1.5 whitespace-nowrap`,
                        children: [
                          (0, w.jsx)(`span`, {
                            "aria-hidden": `true`,
                            className: `h-0.5 w-5 rounded-full`,
                            style: { backgroundColor: j },
                          }),
                          (0, w.jsx)(t, {
                            id: `learningBlock.molecularOrbitalDiagram.antibondingCount`,
                            defaultMessage: `{count} antibonding`,
                            values: { count: a.antibondingElectrons },
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            });
      }),
      (W = ({ values: e }) => {
        let t = r(),
          n = x(e),
          i = t.formatMessage({
            id: `learningBlock.molecularOrbitalDiagram.bondOrderLabel`,
            defaultMessage: `Bond order`,
          }),
          a = `${b(i)}=\\frac{${n.bondingElectrons}-${n.antibondingElectrons}}{2}=${n.bondOrder}`,
          o = t.formatMessage(
            {
              id: `learningBlock.molecularOrbitalDiagram.result`,
              defaultMessage: `{molecule}: {valence} valence e⁻; {unpaired, plural, =0 {paired · diamagnetic} one {one unpaired · paramagnetic} other {# unpaired · paramagnetic}}{unstable, select, yes { · no stable bond} other {}}`,
            },
            {
              molecule: F(n.molecule),
              valence: n.valenceElectrons,
              unpaired: n.unpairedElectrons,
              unstable: n.bondOrder === 0 ? `yes` : `no`,
            },
          );
        return (0, w.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, w.jsx)(c, { format: `katex`, children: a }),
            (0, w.jsx)(c, { children: o }),
          ],
        });
      }),
      (G = ({ values: e, setValues: n }) => {
        let i = r(),
          o = x(e);
        return (0, w.jsx)(l, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.molecularOrbitalDiagram.controlsDescription`,
            defaultMessage: `Choose a homonuclear diatomic molecule. Its valence electrons refill the molecular-orbital diagram, updating bond order and magnetic behavior.`,
          }),
          children: (0, w.jsx)(`div`, {
            className: `rounded-md focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--learning-block-color-accent)]`,
            children: (0, w.jsx)(g, {
              inputs: [
                {
                  min: 0,
                  max: C.length - 1,
                  step: 1,
                  value: C.indexOf(o.molecule),
                  options: P,
                  optionLabelFormat: `text`,
                  variable: i.formatMessage({
                    id: `learningBlock.molecularOrbitalDiagram.moleculeLabel`,
                    defaultMessage: `Molecule`,
                  }),
                  variableFormat: `text`,
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.molecularOrbitalDiagram.moleculeAriaLabel`,
                    defaultMessage: `Choose a diatomic molecule`,
                  }),
                  onChange: (e) =>
                    n(
                      { initial_molecule: C[Math.round(e)] },
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
          }),
        });
      }));
  }))();
}
K();
export { W as Caption, G as Controls, U as Visualization };
//# sourceMappingURL=visualization-a0a856b0b323.js.map
