import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { i as _, r as v } from "./learning-block-stroke-9948196f3e51.js";
import { i as y, n as b, r as x, t as S } from "./model-afc621595d57.js";
var C, w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (c(),
      (C = a()),
      r(),
      l(),
      p(),
      h(),
      _(),
      x(),
      (w = o()),
      (T = (e, n) => {
        let r = [
          t({
            id: `learningBlock.lewisStructureBuilder.countStage`,
            defaultMessage: `Count valence e⁻`,
          }),
          t({
            id: `learningBlock.lewisStructureBuilder.skeletonStage`,
            defaultMessage: `Connect the skeleton`,
          }),
          t({
            id: `learningBlock.lewisStructureBuilder.terminalStage`,
            defaultMessage: `Complete terminal shells`,
          }),
          t({
            id: `learningBlock.lewisStructureBuilder.centralStage`,
            defaultMessage: `Check the central atom`,
          }),
        ];
        return n.stage < 4
          ? e.formatMessage(r[n.stage])
          : n.definition.resonance
            ? e.formatMessage({
                id: `learningBlock.lewisStructureBuilder.resonanceStage`,
                defaultMessage: `Compare resonance`,
              })
            : n.orders.some((e) => e > 1)
              ? e.formatMessage({
                  id: `learningBlock.lewisStructureBuilder.finalStage`,
                  defaultMessage: `Form multiple bonds`,
                })
              : e.formatMessage({
                  id: `learningBlock.lewisStructureBuilder.checkStage`,
                  defaultMessage: `Check octets and duets`,
                });
      }),
      (E = (e, n) => {
        let r = {
          water: t({
            id: `learningBlock.lewisStructureBuilder.water`,
            defaultMessage: `H₂O`,
          }),
          ammonia: t({
            id: `learningBlock.lewisStructureBuilder.ammonia`,
            defaultMessage: `NH₃`,
          }),
          "carbon dioxide": t({
            id: `learningBlock.lewisStructureBuilder.carbonDioxide`,
            defaultMessage: `CO₂`,
          }),
          "hydrogen cyanide": t({
            id: `learningBlock.lewisStructureBuilder.hydrogenCyanide`,
            defaultMessage: `HCN`,
          }),
          "formate ion": t({
            id: `learningBlock.lewisStructureBuilder.formate`,
            defaultMessage: `CHO₂⁻`,
          }),
          "nitrite ion": t({
            id: `learningBlock.lewisStructureBuilder.nitrite`,
            defaultMessage: `NO₂⁻`,
          }),
        };
        return e.formatMessage(r[n]);
      }),
      (D = (e, n) => {
        let r = {
          water: t({
            id: `learningBlock.lewisStructureBuilder.waterSpoken`,
            defaultMessage: `Water`,
          }),
          ammonia: t({
            id: `learningBlock.lewisStructureBuilder.ammoniaSpoken`,
            defaultMessage: `Ammonia`,
          }),
          "carbon dioxide": t({
            id: `learningBlock.lewisStructureBuilder.carbonDioxideSpoken`,
            defaultMessage: `Carbon dioxide`,
          }),
          "hydrogen cyanide": t({
            id: `learningBlock.lewisStructureBuilder.hydrogenCyanideSpoken`,
            defaultMessage: `Hydrogen cyanide`,
          }),
          "formate ion": t({
            id: `learningBlock.lewisStructureBuilder.formateSpoken`,
            defaultMessage: `Formate ion`,
          }),
          "nitrite ion": t({
            id: `learningBlock.lewisStructureBuilder.nitriteSpoken`,
            defaultMessage: `Nitrite ion`,
          }),
        };
        return e.formatMessage(r[n]);
      }),
      (O = { H: 1, C: 4, N: 5, O: 6 }),
      (k = [
        [0, -22],
        [19, 0],
        [0, 22],
        [-19, 0],
        [5, -22],
        [19, 5],
      ]),
      (A = ({
        analysis: e,
        compact: t,
        resonanceView: n = !1,
        scale: r = 1,
        shift: i = 0,
      }) => {
        let { atoms: a, bonds: o, charge: s } = e.definition,
          c = 25 * r + i,
          l = 295 * r + i,
          u = a[e.centralAtomIndex],
          d =
            u == null
              ? []
              : [
                  ...o.flatMap(([t, n]) => {
                    if (t !== e.centralAtomIndex && n !== e.centralAtomIndex)
                      return [];
                    let r = a[t === e.centralAtomIndex ? n : t];
                    return [[Math.sign(r.x - u.x), Math.sign(r.y - u.y)]];
                  }),
                  ...u.slots.slice(0, e.lonePairs[e.centralAtomIndex]),
                ],
          f = [
            [0, -1],
            [0, 1],
            [-1, 0],
            [1, 0],
          ].filter(([e, t]) => !d.some(([n, r]) => n === e && r === t));
        return (0, w.jsxs)(w.Fragment, {
          children: [
            (0, w.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `pointer-events-none absolute inset-0 h-full w-full`,
              viewBox: `0 0 320 180`,
              children: [
                s === 0
                  ? null
                  : (0, w.jsxs)(w.Fragment, {
                      children: [
                        (0, w.jsx)(v, {
                          from: { x: c + 8, y: 31 },
                          to: { x: c, y: 31 },
                          color: `var(--text-secondary)`,
                          strokeWidth: 1.7,
                        }),
                        (0, w.jsx)(v, {
                          from: { x: c, y: 31 },
                          to: { x: c, y: 156 },
                          color: `var(--text-secondary)`,
                          strokeWidth: 1.7,
                        }),
                        (0, w.jsx)(v, {
                          from: { x: c, y: 156 },
                          to: { x: c + 8, y: 156 },
                          color: `var(--text-secondary)`,
                          strokeWidth: 1.7,
                        }),
                        (0, w.jsx)(v, {
                          from: { x: l - 8, y: 31 },
                          to: { x: l, y: 31 },
                          color: `var(--text-secondary)`,
                          strokeWidth: 1.7,
                        }),
                        (0, w.jsx)(v, {
                          from: { x: l, y: 31 },
                          to: { x: l, y: 156 },
                          color: `var(--text-secondary)`,
                          strokeWidth: 1.7,
                        }),
                        (0, w.jsx)(v, {
                          from: { x: l, y: 156 },
                          to: { x: l - 8, y: 156 },
                          color: `var(--text-secondary)`,
                          strokeWidth: 1.7,
                        }),
                      ],
                    }),
                t
                  ? a.map((e, t) =>
                      (0, w.jsx)(
                        `circle`,
                        {
                          cx: e.x * r + i,
                          cy: e.y,
                          r: 12,
                          fill: `var(--learning-block-accent-surface)`,
                          stroke: `var(--learning-block-color-primary)`,
                          strokeWidth: 2.5,
                        },
                        `thumbnail-atom-${t}-${i}`,
                      ),
                    )
                  : null,
                o.map(([o, s], c) => {
                  let l = a[o],
                    u = a[s],
                    d = e.orders[c];
                  if (d === 0) return null;
                  let f = (u.x - l.x) * r,
                    p = u.y - l.y,
                    m = Math.hypot(f, p),
                    h = f / m,
                    g = p / m,
                    _ = -g,
                    y = h,
                    b = d === 1 ? [0] : d === 2 ? [-3.5, 3.5] : [-6, 0, 6],
                    x = t ? 14 : n ? 11 : 17;
                  return b.map((n) =>
                    (0, w.jsx)(
                      v,
                      {
                        from: {
                          x: l.x * r + i + h * x + _ * n,
                          y: l.y + g * 17 + y * n,
                        },
                        to: {
                          x: u.x * r + i - h * x + _ * n,
                          y: u.y - g * 17 + y * n,
                        },
                        color:
                          e.stage === 4 && d > 1
                            ? `var(--learning-block-accent)`
                            : `var(--learning-block-color-primary)`,
                        strokeWidth: t ? 4 : 2.4,
                      },
                      `${c}-${n}-${i}`,
                    ),
                  );
                }),
                a.flatMap((n, a) =>
                  e.stage === 0
                    ? k.slice(0, O[n.element]).map(([e, o], s) =>
                        (0, w.jsx)(
                          `circle`,
                          {
                            cx: (n.x + e) * r + i,
                            cy: n.y + o,
                            r: t ? 4 : 2.8,
                            fill: `var(--learning-block-color-primary)`,
                          },
                          `atom-${a}-${s}-${i}`,
                        ),
                      )
                    : n.slots.slice(0, e.lonePairs[a]).flatMap(([e, o], s) => {
                        let c = 4.5,
                          l = -o * c,
                          u = e * c;
                        return [-1, 1].map((c) =>
                          (0, w.jsx)(
                            `circle`,
                            {
                              cx: (n.x + e * 23 + l * c) * r + i,
                              cy: n.y + o * 23 + u * c,
                              r: t ? 4 : 2.8,
                              fill: `var(--learning-block-color-primary)`,
                            },
                            `pair-${a}-${s}-${c}-${i}`,
                          ),
                        );
                      }),
                ),
                e.stage === 0 && e.chargeAdjustment > 0
                  ? Array.from({ length: e.chargeAdjustment }, (e, n) =>
                      (0, w.jsx)(
                        `circle`,
                        {
                          cx: l - 13 - n * 10,
                          cy: 23,
                          r: t ? 4 : 2.8,
                          fill: `var(--learning-block-accent)`,
                        },
                        `charge-electron-${n}-${i}`,
                      ),
                    )
                  : null,
                e.stage === 3 && e.centralShortfall > 0 && u != null
                  ? f
                      .slice(0, Math.ceil(e.centralShortfall / 2))
                      .map(([e, t], n) => {
                        let a = -t,
                          o = e,
                          s = u.x * r + i + e * 25,
                          c = u.y + t * 25;
                        return (0, w.jsx)(
                          v,
                          {
                            from: { x: s - a * 8, y: c - o * 8 },
                            to: { x: s + a * 8, y: c + o * 8 },
                            variant: `guideDashed`,
                            color: `var(--learning-block-accent)`,
                            strokeWidth: 1.5,
                            opacity: 0.9,
                            dashArray: `3 3`,
                          },
                          `open-pair-${n}-${i}`,
                        );
                      })
                  : null,
              ],
            }),
            a.map((t, a) => {
              let o = e.formalCharges[a];
              return (0, w.jsxs)(
                C.Fragment,
                {
                  children: [
                    (0, w.jsx)(`span`, {
                      className: n
                        ? `text-token-text-primary pointer-events-none absolute text-xs font-semibold`
                        : `text-token-text-primary pointer-events-none absolute text-lg font-semibold`,
                      style: {
                        left: `${((t.x * r + i) / 320) * 100}%`,
                        top: `${(t.y / 180) * 100}%`,
                        transform: `translate(-50%, -50%)`,
                      },
                      children: t.element,
                    }),
                    e.stage === 4 && o !== 0
                      ? (0, w.jsx)(`span`, {
                          className: `pointer-events-none absolute text-xs font-semibold`,
                          style: {
                            color: `var(--learning-block-accent)`,
                            left: `${(((t.x + 15) * r + i) / 320) * 100}%`,
                            top: `${((t.y - 40) / 180) * 100}%`,
                            transform: `translate(-50%, -50%)`,
                          },
                          children: o > 0 ? `+${o}` : `−${Math.abs(o)}`,
                        })
                      : null,
                  ],
                },
                `${a}-${i}`,
              );
            }),
            s === 0
              ? null
              : (0, w.jsx)(`span`, {
                  className: `text-token-text-secondary pointer-events-none absolute text-xs font-semibold`,
                  style: {
                    left: `${((l + 9) / 320) * 100}%`,
                    top: `12%`,
                    transform: `translate(-50%, -50%)`,
                  },
                  children: s < 0 ? `−` : `+`,
                }),
          ],
        });
      }),
      (j = ({ presentationMode: e, values: t }) => {
        let r = i(),
          a = y(t),
          o = b(a),
          s = e === `thumbnail`,
          c = !s && o.definition.resonance && o.stage === 4,
          l = c ? b(a, !0) : null,
          u = c
            ? r.formatMessage({
                id: `learningBlock.lewisStructureBuilder.resonanceAria`,
                defaultMessage: `Two equivalent resonance contributors are shown: the double bond changes oxygen positions and the singly bonded oxygen carries formal charge −1 in each. They represent one delocalized ion.`,
              })
            : o.stage === 0 && o.chargeAdjustment > 0
              ? r.formatMessage(
                  {
                    id: `learningBlock.lewisStructureBuilder.chargeCountAria`,
                    defaultMessage: `The −1 charge adds {extra, plural, one {# electron} other {# electrons}} to the {atomic, plural, one {# electron} other {# electrons}} from the atoms.`,
                  },
                  {
                    atomic: o.atomicValenceElectrons,
                    extra: o.chargeAdjustment,
                  },
                )
              : o.stage === 3 && o.centralShortfall > 0
                ? r.formatMessage(
                    {
                      id: `learningBlock.lewisStructureBuilder.shortfallAria`,
                      defaultMessage: `The central atom has {central} of 8 shell electrons and is {shortfall, plural, one {# electron} other {# electrons}} short of an octet.`,
                    },
                    {
                      central: o.centralElectrons,
                      shortfall: o.centralShortfall,
                    },
                  )
                : ``,
          d =
            s && o.stage === 4 && o.definition.resonance
              ? r.formatMessage({
                  id: `learningBlock.lewisStructureBuilder.thumbnailResonanceStage`,
                  defaultMessage: `Completed resonance contributor`,
                })
              : T(r, o),
          f = r.formatMessage(
            {
              id: `learningBlock.lewisStructureBuilder.visualAria`,
              defaultMessage: `Lewis structure for {formula}, {stage}. {assigned, plural, one {# valence electron} other {# valence electrons}} assigned out of {total, plural, one {# valence electron} other {# valence electrons}}: {bondElectrons, plural, one {# bonding electron} other {# bonding electrons}} and {loneElectrons, plural, one {# lone-pair electron} other {# lone-pair electrons}}. {detail}`,
            },
            {
              assigned: o.assigned,
              bondElectrons: o.bondElectrons,
              detail: u,
              formula: o.definition.formula,
              loneElectrons: o.lonePairElectrons,
              stage: d,
              total: o.definition.valence,
            },
          );
        return (0, w.jsxs)(`div`, {
          "aria-label": f,
          className: s
            ? `text-token-text-primary relative h-[80px] w-[80px]`
            : `text-token-text-primary relative mx-auto w-full max-w-[620px]`,
          role: `img`,
          children: [
            s
              ? null
              : (0, w.jsxs)(`div`, {
                  className: `flex items-center justify-between gap-3 px-6 pt-4`,
                  children: [
                    (0, w.jsx)(`div`, {
                      className: `min-w-0`,
                      children: (0, w.jsx)(`div`, {
                        className: `text-token-text-primary truncate text-lg font-semibold`,
                        children: o.definition.formula,
                      }),
                    }),
                    (0, w.jsxs)(`div`, {
                      className: `text-token-text-secondary shrink-0 text-right text-xs`,
                      children: [
                        (0, w.jsx)(`div`, {
                          children: (0, w.jsx)(n, {
                            id: `learningBlock.lewisStructureBuilder.electronsAssigned`,
                            defaultMessage: `{assigned}/{total} e⁻ assigned`,
                            values: {
                              assigned: o.assigned,
                              total: o.definition.valence,
                            },
                          }),
                        }),
                        (0, w.jsx)(`div`, {
                          children: (0, w.jsx)(n, {
                            id: `learningBlock.lewisStructureBuilder.electronSplit`,
                            defaultMessage: `{bond} bond e⁻ · {lone} lone-pair e⁻`,
                            values: {
                              bond: o.bondElectrons,
                              lone: o.lonePairElectrons,
                            },
                          }),
                        }),
                      ],
                    }),
                  ],
                }),
            (0, w.jsx)(`div`, {
              className: s ? `h-full w-full` : `px-6 pt-2 pb-6`,
              children: (0, w.jsxs)(`div`, {
                className: s
                  ? `relative h-full w-full`
                  : `relative mx-auto aspect-[16/9] w-full max-w-[400px]`,
                children: [
                  c && l
                    ? (0, w.jsxs)(w.Fragment, {
                        children: [
                          (0, w.jsx)(A, {
                            analysis: o,
                            compact: s,
                            resonanceView: !0,
                            scale: 0.41,
                            shift: 12,
                          }),
                          (0, w.jsx)(`span`, {
                            "aria-hidden": `true`,
                            className: `text-token-text-tertiary pointer-events-none absolute left-1/2 text-lg font-semibold`,
                            style: {
                              top: `46%`,
                              transform: `translate(-50%, -50%)`,
                            },
                            children: `↔`,
                          }),
                          (0, w.jsx)(A, {
                            analysis: l,
                            compact: s,
                            resonanceView: !0,
                            scale: 0.41,
                            shift: 176,
                          }),
                        ],
                      })
                    : (0, w.jsx)(A, { analysis: o, compact: s }),
                  !s && o.stage === 3 && o.centralShortfall > 0
                    ? (0, w.jsx)(`span`, {
                        className: `pointer-events-none absolute left-1/2 text-xs font-semibold`,
                        style: {
                          color: `var(--learning-block-accent)`,
                          top: `8%`,
                          transform: `translateX(-50%)`,
                        },
                        children: (0, w.jsx)(n, {
                          id: `learningBlock.lewisStructureBuilder.shortfallLabel`,
                          defaultMessage: `{element} needs {shortfall} e⁻`,
                          values: {
                            element:
                              o.definition.atoms[o.centralAtomIndex]?.element,
                            shortfall: o.centralShortfall,
                          },
                        }),
                      })
                    : null,
                  !s && o.stage === 0 && o.chargeAdjustment > 0
                    ? (0, w.jsx)(`span`, {
                        className: `pointer-events-none absolute bottom-0 left-1/2 text-xs font-semibold`,
                        style: {
                          color: `var(--learning-block-accent)`,
                          transform: `translateX(-50%)`,
                        },
                        children: (0, w.jsx)(n, {
                          id: `learningBlock.lewisStructureBuilder.chargeCountLabel`,
                          defaultMessage: `−1 charge: +{extra} e⁻`,
                          values: { extra: o.chargeAdjustment },
                        }),
                      })
                    : null,
                ],
              }),
            }),
          ],
        });
      }),
      (M = ({ setValues: e, values: t }) => {
        let n = i(),
          r = y(t),
          a = b(r),
          o = m(
            S.map((e, t) => ({ value: t, label: E(n, e), ariaLabel: D(n, e) })),
          );
        return (0, w.jsx)(d, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.lewisStructureBuilder.controlHelp`,
            defaultMessage: `Choose a molecule, then use the construction slider to inspect each Lewis-structure step.`,
          }),
          children: (0, w.jsx)(g, {
            inputs: [
              {
                min: 0,
                max: S.length - 1,
                step: 1,
                value: S.indexOf(r.molecule),
                options: o,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.lewisStructureBuilder.moleculeControl`,
                  defaultMessage: `Molecule or ion`,
                }),
                onChange: (t) =>
                  e(
                    (e) => ({ ...e, molecule: S[Math.round(t)] }),
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 4,
                step: 1,
                value: r.stage,
                showValueInput: !1,
                sliderStyle: `stepped`,
                ariaLabel: n.formatMessage({
                  id: `learningBlock.lewisStructureBuilder.stageControl`,
                  defaultMessage: `Lewis-structure construction stage`,
                }),
                ariaValueText: T(n, a),
                onChange: (t) =>
                  e(
                    (e) => ({ ...e, stage: Math.round(t) }),
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (N = ({ values: e }) => {
        let t = i(),
          n = b(e),
          r = T(t, n),
          a = n.definition.atoms.some((e) => e.element === `H`),
          o;
        return (
          (o =
            n.stage === 0 && n.chargeAdjustment > 0
              ? t.formatMessage(
                  {
                    id: `learningBlock.lewisStructureBuilder.ionCountCaption`,
                    defaultMessage: `−1 charge adds {extra} e⁻: {total} are available.`,
                  },
                  { extra: n.chargeAdjustment, total: n.definition.valence },
                )
              : n.stage === 0
                ? t.formatMessage(
                    {
                      id: `learningBlock.lewisStructureBuilder.countCaption`,
                      defaultMessage: `{total, plural, one {# valence electron} other {# valence electrons}} available; none assigned.`,
                    },
                    { total: n.definition.valence },
                  )
                : n.stage === 1 && a
                  ? t.formatMessage(
                      {
                        id: `learningBlock.lewisStructureBuilder.hydrogenSkeletonCaption`,
                        defaultMessage: `H stays terminal; single bonds use {bond} e⁻ and {remaining} remain.`,
                      },
                      { bond: n.bondElectrons, remaining: n.remaining },
                    )
                  : n.stage === 1
                    ? t.formatMessage(
                        {
                          id: `learningBlock.lewisStructureBuilder.skeletonCaption`,
                          defaultMessage: `Single bonds use {bond} e⁻; {remaining} remain.`,
                        },
                        { bond: n.bondElectrons, remaining: n.remaining },
                      )
                    : n.stage === 2
                      ? t.formatMessage(
                          {
                            id: `learningBlock.lewisStructureBuilder.terminalCaption`,
                            defaultMessage: `Terminal lone pairs use {lone} e⁻; {remaining} remain.`,
                          },
                          { lone: n.lonePairElectrons, remaining: n.remaining },
                        )
                      : n.stage === 3 && n.centralShortfall > 0
                        ? t.formatMessage(
                            {
                              id: `learningBlock.lewisStructureBuilder.centralShortCaption`,
                              defaultMessage: `All {total} e⁻ are assigned; the center is {shortfall} e⁻ short.`,
                            },
                            {
                              shortfall: n.centralShortfall,
                              total: n.definition.valence,
                            },
                          )
                        : n.stage === 3
                          ? t.formatMessage(
                              {
                                id: `learningBlock.lewisStructureBuilder.centralCompleteCaption`,
                                defaultMessage: `The remaining electrons fill the center; all {total} e⁻ are assigned.`,
                              },
                              { total: n.definition.valence },
                            )
                          : n.definition.resonance
                            ? t.formatMessage(
                                {
                                  id: `learningBlock.lewisStructureBuilder.resonanceCaption`,
                                  defaultMessage: `One delocalized ion, {total} e⁻ in either contributor.`,
                                },
                                { total: n.definition.valence },
                              )
                            : n.orders.some((e) => e > 1)
                              ? t.formatMessage(
                                  {
                                    id: `learningBlock.lewisStructureBuilder.multipleCaption`,
                                    defaultMessage: `Lone pairs become bonds; the {total}-electron total stays fixed.`,
                                  },
                                  { total: n.definition.valence },
                                )
                              : t.formatMessage(
                                  {
                                    id: `learningBlock.lewisStructureBuilder.checkCaption`,
                                    defaultMessage: `Octets, H duets, and all {total, plural, one {# electron} other {# electrons}} check out.`,
                                  },
                                  { total: n.definition.valence },
                                )),
          (0, w.jsxs)(f, {
            reserveLines: 3,
            children: [
              (0, w.jsx)(u, { variant: `title`, children: r }),
              (0, w.jsx)(u, { children: o }),
            ],
          })
        );
      }));
  }))();
}
P();
export { N as Caption, M as Controls, j as Visualization };
//# sourceMappingURL=visualization-14d59b210f09.js.map
