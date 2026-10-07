import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { o as l, r as u } from "./input-selector-0899bf1ff342.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import { n as g, t as _ } from "./learning-block-path-6cee608f096f.js";
var v, y, b, x;
function S() {
  return (S = e(() => {
    ((v = (e, t, n) => Math.min(n, Math.max(t, e))),
      (y = (e) => {
        let t = typeof e.focus == `number` ? e.focus : 1,
          n = typeof e.epitopeSpacing == `number` ? e.epitopeSpacing : 50;
        return {
          focus: v(Number.isFinite(t) ? Math.round(t) : 1, 0, 2),
          epitopeSpacing: v(Number.isFinite(n) ? n : 50, 0, 100),
        };
      }),
      (b = (e, t, n) => ({
        x: e.x + (t.x - e.x) * n,
        y: e.y + (t.y - e.y) * n,
      })),
      (x = (e) => {
        let t = ((38 + v(e, 0, 100) * 0.27) * Math.PI) / 180,
          n = Math.sin(t) * 172,
          r = Math.cos(t) * 172;
        return [-1, 1].map((e) => {
          let t = { x: 320 + e * 15, y: 176 },
            i = { x: t.x + e * n, y: t.y - r },
            a = { x: (e * r) / 172, y: n / 172 },
            o = (e * Math.atan2(n, r) * 180) / Math.PI,
            s = b(t, i, 0.78),
            c = b(t, i, 0.38),
            l = (e) => ({ x: e.x - a.x * 25, y: e.y - a.y * 25 }),
            u = (e) => ({ x: e.x + a.x * 25, y: e.y + a.y * 25 }),
            d = b(t, i, 0.42);
          return {
            antigen: { x: i.x + (e * n * 17) / 172, y: i.y - (r * 17) / 172 },
            bond: { from: l(d), to: u(d) },
            domains: [
              { center: l(s), kind: `VH`, rotation: o },
              { center: u(s), kind: `VL`, rotation: o },
              { center: l(c), kind: `CH1`, rotation: o },
              { center: u(c), kind: `CL`, rotation: o },
            ],
            heavyChain: [t, l(c), l(s), i],
            hinge: t,
            lightChain: [u(c), u(s)],
            tip: i,
          };
        });
      }));
  }))();
}
var C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (n(),
      a(),
      l(),
      f(),
      g(),
      m(),
      S(),
      (C = i()),
      (w = t({
        chains: {
          id: `learningBlock.antibodyStructure.focus.chains`,
          defaultMessage: `Chains`,
        },
        chainsAria: {
          id: `learningBlock.antibodyStructure.focus.chainsAria`,
          defaultMessage: `Heavy and light chains`,
        },
        domains: {
          id: `learningBlock.antibodyStructure.focus.domains`,
          defaultMessage: `Domains`,
        },
        domainsAria: {
          id: `learningBlock.antibodyStructure.focus.domainsAria`,
          defaultMessage: `Variable and constant domains`,
        },
        regions: {
          id: `learningBlock.antibodyStructure.focus.regions`,
          defaultMessage: `Fab / Fc`,
        },
        regionsAria: {
          id: `learningBlock.antibodyStructure.focus.regionsAria`,
          defaultMessage: `Fab and Fc regions`,
        },
        focusLabel: {
          id: `learningBlock.antibodyStructure.focus.label`,
          defaultMessage: `Structure`,
        },
        focusAriaLabel: {
          id: `learningBlock.antibodyStructure.focus.ariaLabel`,
          defaultMessage: `Structural focus`,
        },
        spacingLabel: {
          id: `learningBlock.antibodyStructure.spacing.label`,
          defaultMessage: `Epitope spacing`,
        },
        matchingEpitopes: {
          id: `learningBlock.antibodyStructure.matchingEpitopes`,
          defaultMessage: `2 matching epitopes · identical sites`,
        },
        heavyChains: {
          id: `learningBlock.antibodyStructure.heavyChains`,
          defaultMessage: `Heavy ×2`,
        },
        lightChains: {
          id: `learningBlock.antibodyStructure.lightChains`,
          defaultMessage: `Light ×2`,
        },
        hingeLinks: {
          id: `learningBlock.antibodyStructure.hingeLinks`,
          defaultMessage: `hinge · S–S links`,
        },
        variableDomains: {
          id: `learningBlock.antibodyStructure.variableDomains`,
          defaultMessage: `VH + VL · variable`,
        },
        fabConstant: {
          id: `learningBlock.antibodyStructure.fabConstant`,
          defaultMessage: `CH1 + CL · Fab`,
        },
        fcDomains: {
          id: `learningBlock.antibodyStructure.fcDomains`,
          defaultMessage: `CH2 + CH3 · Fc`,
        },
        fab: {
          id: `learningBlock.antibodyStructure.fab`,
          defaultMessage: `Fab ×2 · binding`,
        },
        fc: {
          id: `learningBlock.antibodyStructure.fc`,
          defaultMessage: `Fc · effector`,
        },
        aria: {
          id: `learningBlock.antibodyStructure.aria`,
          defaultMessage: `Y-shaped antibody with two identical sites engaging two matching epitopes. The Fab arms are {spacing} apart and flex at the hinge. {focus}`,
        },
        ariaChains: {
          id: `learningBlock.antibodyStructure.aria.chains`,
          defaultMessage: `Two identical heavy chains continue through the Fc stem; two identical light chains remain in the arms, joined by interchain disulfide links.`,
        },
        ariaDomains: {
          id: `learningBlock.antibodyStructure.aria.domains`,
          defaultMessage: `Each tip pairs VH with VL; CH1 and CL remain in Fab, while CH2 and CH3 form the heavy-chain Fc stem.`,
        },
        ariaRegions: {
          id: `learningBlock.antibodyStructure.aria.regions`,
          defaultMessage: `Two Fab arms bind the matching epitopes; the heavy-chain-only Fc stem provides a separate effector interface.`,
        },
        narrow: {
          id: `learningBlock.antibodyStructure.spacing.narrow`,
          defaultMessage: `close`,
        },
        medium: {
          id: `learningBlock.antibodyStructure.spacing.medium`,
          defaultMessage: `moderately spaced`,
        },
        wide: {
          id: `learningBlock.antibodyStructure.spacing.wide`,
          defaultMessage: `wide`,
        },
        hingeNarrow: {
          id: `learningBlock.antibodyStructure.caption.hingeNarrow`,
          defaultMessage: `closes for nearby epitopes`,
        },
        hingeMedium: {
          id: `learningBlock.antibodyStructure.caption.hingeMedium`,
          defaultMessage: `holds the epitopes`,
        },
        hingeWide: {
          id: `learningBlock.antibodyStructure.caption.hingeWide`,
          defaultMessage: `opens for wider-spaced epitopes`,
        },
        captionChains: {
          id: `learningBlock.antibodyStructure.caption.chains`,
          defaultMessage: `Hinge {hinge}; two heavy chains continue into Fc and two light chains stay in the arms`,
        },
        captionDomains: {
          id: `learningBlock.antibodyStructure.caption.domains`,
          defaultMessage: `Hinge {hinge}; each VH–VL tip stays matched, while CH1 and CL remain in Fab`,
        },
        captionRegions: {
          id: `learningBlock.antibodyStructure.caption.regions`,
          defaultMessage: `Hinge {hinge}; both Fab arms bind the epitopes and Fc stays a separate effector region`,
        },
      })),
      (T = 640),
      (E = 316),
      (D = `var(--learning-block-color-primary)`),
      (O = `var(--learning-block-color-secondary)`),
      (k = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (A = (e) => ({
        left: `${(e.x / T) * 100}%`,
        top: `${(e.y / E) * 100}%`,
        transform: `translate(-50%, -50%)`,
      })),
      (j = (e) => (e < 34 ? w.narrow : e > 66 ? w.wide : w.medium)),
      (M = (e) =>
        e < 34 ? w.hingeNarrow : e > 66 ? w.hingeWide : w.hingeMedium),
      (N = (e) =>
        e === 0
          ? w.captionChains
          : e === 1
            ? w.captionDomains
            : w.captionRegions),
      (P = (e) =>
        e === 0 ? w.ariaChains : e === 1 ? w.ariaDomains : w.ariaRegions),
      (F = (e, t, n) =>
        e === 1
          ? t === `VH` || t === `VL`
            ? `var(--learning-block-accent-surface)`
            : `color-mix(in srgb, var(--learning-block-color-companion) 22%, ${k})`
          : e === 2
            ? `var(--learning-block-accent-surface)`
            : `color-mix(in srgb, ${n} 18%, ${k})`),
      (I = ({ color: e, label: t }) =>
        (0, C.jsxs)(`span`, {
          className: `text-token-text-secondary flex min-w-0 items-center gap-1.5 text-xs font-semibold whitespace-nowrap`,
          children: [
            (0, C.jsx)(`span`, {
              "aria-hidden": `true`,
              className: `h-1.5 w-4 shrink-0 rounded-full`,
              style: { backgroundColor: e },
            }),
            t,
          ],
        })),
      (L = ({ setValues: e, values: t }) => {
        let n = r(),
          i = y(t),
          a = u([
            {
              value: 0,
              label: n.formatMessage(w.chains),
              ariaLabel: n.formatMessage(w.chainsAria),
            },
            {
              value: 1,
              label: n.formatMessage(w.domains),
              ariaLabel: n.formatMessage(w.domainsAria),
            },
            {
              value: 2,
              label: n.formatMessage(w.regions),
              ariaLabel: n.formatMessage(w.regionsAria),
            },
          ]);
        return (0, C.jsx)(s, {
          children: (0, C.jsx)(p, {
            inputs: [
              d(`focus`, { min: 0, max: 2, step: 1 }, t, e, {
                ariaLabel: n.formatMessage(w.focusAriaLabel),
                options: a,
                value: i.focus,
                variable: n.formatMessage(w.focusLabel),
                variableFormat: `text`,
              }),
              d(`epitopeSpacing`, { min: 0, max: 100, step: 1 }, t, e, {
                ariaLabel: n.formatMessage(w.spacingLabel),
                showValueInput: !1,
                value: i.epitopeSpacing,
                variable: n.formatMessage(w.spacingLabel),
                variableFormat: `text`,
              }),
            ],
          }),
        });
      }),
      (R = ({ values: e }) => {
        let t = r(),
          n = y(e);
        return (0, C.jsx)(c, {
          reserveLines: 3,
          children: (0, C.jsx)(o, {
            content: t.formatMessage(N(n.focus), {
              hinge: t.formatMessage(M(n.epitopeSpacing)),
            }),
          }),
        });
      }),
      (z = ({ presentationMode: e = `standard`, values: t }) => {
        let n = r(),
          i = y(t),
          a = x(i.epitopeSpacing),
          o = e === `thumbnail`,
          s = o ? 52 : 46,
          c = o ? 62 : 58,
          l =
            i.focus === 1 || i.focus === 2
              ? `color-mix(in srgb, var(--learning-block-color-companion) 26%, ${k})`
              : `color-mix(in srgb, ${D} 18%, ${k})`,
          u = n.formatMessage(w.aria, {
            spacing: n.formatMessage(j(i.epitopeSpacing)),
            focus: n.formatMessage(P(i.focus)),
          }),
          d = (0, C.jsxs)(`svg`, {
            "aria-hidden": `true`,
            className: `absolute inset-0 h-full w-full`,
            preserveAspectRatio: `xMidYMid meet`,
            viewBox: o ? `126 14 388 300` : `0 0 ${T} ${E}`,
            children: [
              a.map((e, t) =>
                (0, C.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, C.jsx)(_, {
                        color: D,
                        opacity: 0.8,
                        points: e.heavyChain,
                        strokeWidth: o ? 7 : 5,
                        variant: `solidNeutral`,
                      }),
                      (0, C.jsx)(_, {
                        color: O,
                        opacity: 0.8,
                        points: e.lightChain,
                        strokeWidth: o ? 7 : 5,
                        variant: `solidNeutral`,
                      }),
                      (0, C.jsx)(h, {
                        color: `var(--learning-block-accent)`,
                        dashArray: `3 4`,
                        from: e.tip,
                        opacity: 0.9,
                        strokeWidth: o ? 3 : 2,
                        to: e.antigen,
                        variant: `guideDashed`,
                      }),
                      (0, C.jsx)(`circle`, {
                        cx: e.antigen.x,
                        cy: e.antigen.y,
                        fill: `var(--learning-block-accent-surface)`,
                        r: o ? 13 : 11,
                        stroke: `var(--learning-block-accent)`,
                        strokeWidth: o ? 3 : 2.5,
                      }),
                      e.domains.map((e) => {
                        let t = e.kind === `VL` || e.kind === `CL` ? O : D;
                        return (0, C.jsx)(
                          `rect`,
                          {
                            fill: F(i.focus, e.kind, t),
                            height: c,
                            rx: 11,
                            stroke: t,
                            strokeWidth: o ? 3.5 : 2.5,
                            transform: `translate(${e.center.x} ${e.center.y}) rotate(${e.rotation})`,
                            width: s,
                            x: -s / 2,
                            y: -c / 2,
                          },
                          e.kind,
                        );
                      }),
                      (0, C.jsx)(h, {
                        color: `var(--text-secondary)`,
                        from: e.bond.from,
                        strokeWidth: o ? 4 : 3,
                        to: e.bond.to,
                        variant: `solidNeutral`,
                      }),
                    ],
                  },
                  t,
                ),
              ),
              [292, 323].map((e) =>
                (0, C.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, C.jsx)(`rect`, {
                        fill: l,
                        height: 51,
                        rx: 10,
                        stroke: D,
                        strokeWidth: o ? 3.5 : 2.5,
                        width: 26,
                        x: e,
                        y: 193,
                      }),
                      (0, C.jsx)(`rect`, {
                        fill: l,
                        height: 51,
                        rx: 10,
                        stroke: D,
                        strokeWidth: o ? 3.5 : 2.5,
                        width: 26,
                        x: e,
                        y: 249,
                      }),
                    ],
                  },
                  e,
                ),
              ),
              [178, 186].map((e) =>
                (0, C.jsx)(
                  h,
                  {
                    color: `var(--text-secondary)`,
                    from: { x: 303, y: e },
                    strokeWidth: o ? 4 : 3,
                    to: { x: 337, y: e },
                    variant: `solidNeutral`,
                  },
                  e,
                ),
              ),
            ],
          });
        if (o)
          return (0, C.jsx)(`div`, {
            "aria-label": u,
            className: `text-token-text-primary relative h-full w-full`,
            role: `img`,
            children: d,
          });
        let f =
          i.focus === 0
            ? [
                { color: D, label: n.formatMessage(w.heavyChains) },
                { color: O, label: n.formatMessage(w.lightChains) },
                {
                  color: `var(--text-secondary)`,
                  label: n.formatMessage(w.hingeLinks),
                },
              ]
            : i.focus === 1
              ? [
                  {
                    color: `var(--learning-block-accent)`,
                    label: n.formatMessage(w.variableDomains),
                  },
                  {
                    color: `var(--learning-block-color-companion)`,
                    label: n.formatMessage(w.fabConstant),
                  },
                  {
                    color: `var(--learning-block-color-companion)`,
                    label: n.formatMessage(w.fcDomains),
                  },
                ]
              : [
                  {
                    color: `var(--learning-block-accent)`,
                    label: n.formatMessage(w.fab),
                  },
                  {
                    color: `var(--learning-block-color-companion)`,
                    label: n.formatMessage(w.fc),
                  },
                  {
                    color: `var(--text-secondary)`,
                    label: n.formatMessage(w.hingeLinks),
                  },
                ];
        return (0, C.jsxs)(`div`, {
          "aria-label": u,
          className: `text-token-text-primary mx-auto flex w-full max-w-[640px] flex-col items-center px-6 pb-6`,
          role: `img`,
          children: [
            (0, C.jsx)(`span`, {
              className: `text-token-text-secondary max-w-full text-center text-xs font-semibold`,
              children: n.formatMessage(w.matchingEpitopes),
            }),
            (0, C.jsxs)(`div`, {
              className: `relative w-full`,
              style: { aspectRatio: `${T} / ${E}`, maxHeight: 248 },
              children: [
                d,
                i.focus === 1
                  ? a.flatMap((e, t) =>
                      e.domains.map((e) =>
                        (0, C.jsx)(
                          `span`,
                          {
                            className: `text-token-text-primary bg-token-bg-primary pointer-events-none absolute rounded-sm px-0.5 text-xs font-semibold`,
                            style: A(e.center),
                            children: e.kind,
                          },
                          `${t}-${e.kind}`,
                        ),
                      ),
                    )
                  : null,
                i.focus === 1
                  ? [
                      { label: `CH2`, y: 218.5 },
                      { label: `CH3`, y: 274.5 },
                    ].map(({ label: e, y: t }) =>
                      (0, C.jsx)(
                        `span`,
                        {
                          className: `text-token-text-primary bg-token-bg-primary pointer-events-none absolute rounded-sm px-0.5 text-xs font-semibold`,
                          style: A({ x: 320, y: t }),
                          children: e,
                        },
                        e,
                      ),
                    )
                  : null,
              ],
            }),
            (0, C.jsx)(`div`, {
              className: `flex w-full flex-wrap items-center justify-center gap-x-4 gap-y-1 pt-2`,
              children: f.map(({ color: e, label: t }) =>
                (0, C.jsx)(I, { color: e, label: t }, t),
              ),
            }),
          ],
        });
      }));
  }))();
}
B();
export { R as Caption, L as Controls, z as Visualization };
//# sourceMappingURL=visualization-53c649929835.js.map
