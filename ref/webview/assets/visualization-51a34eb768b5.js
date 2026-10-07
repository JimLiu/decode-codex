import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  a,
  l as o,
  o as s,
  r as c,
} from "./multivariable-geometry-1d1450791b70.js";
import { n as l, t as u } from "./multivariable-scene-91f13d9a2cdf.js";
import { n as d, t as f } from "./multivariable-values-7824504b85e5.js";
import { a as p, n as m, t as h } from "./multivariable-block-745e6f5db685.js";
import { n as g, t as _ } from "./type-a59f58f3e3e0.js";
var v, y, b, x, S;
function C() {
  return (C = e(() => {
    (c(),
      f(),
      _(),
      (v = [
        s(1, 0, 0),
        s(-1, 0, 0),
        s(0, 1, 0),
        s(0, -1, 0),
        s(0, 0, 1),
        s(0, 0, -1),
        a(s(1, 1, 1)),
        a(s(-1, 1, 1)),
        a(s(1, -1, -1)),
        a(s(-1, -1, 1)),
      ]),
      (y = [a(s(1, 1, 0)), a(s(-1, 0, 1)), a(s(0, -1, 1))]),
      (b = (e) => {
        if (e === 0) return `0`;
        let [t, n] = Number(e.toPrecision(4)).toString().split(`e`);
        return n === void 0 ? t : `${t}\\times10^{${Number(n)}}`;
      }),
      (x = (e) => d(e, g.parameters)),
      (S = (e) => {
        let t = x(e),
          { radius: n } = t,
          r = t.strength === 0 ? 0 : t.strength,
          i = 3 * r,
          a = 4 * Math.PI * r * n * n * n,
          c = Math.abs(r) * n * 0.34,
          l = y.map((e, t) => ({
            from: o(e, n),
            to: o(e, n + 0.28),
            role: `primary`,
            label: t === 0 ? `\\mathbf n` : void 0,
          })),
          u =
            r === 0
              ? []
              : v.map((e, t) => {
                  let i = o(e, n - c * 0.45),
                    a = o(e, n + c * 0.55);
                  return {
                    from: r < 0 ? a : i,
                    to: r < 0 ? i : a,
                    role: r < 0 ? `third` : `accent`,
                    label: t === 6 ? `\\mathbf F` : void 0,
                  };
                });
        return {
          scene: {
            kind: `three`,
            extent: 2.6,
            spheres: [{ radius: n, role: `secondary`, opacity: 0.13 }],
            arrows: [...l, ...u],
            points:
              r === 0
                ? []
                : [
                    {
                      point: s(0, 0, 0),
                      role: r < 0 ? `third` : `accent`,
                      radius: 0.11,
                      label: r < 0 ? `-` : `+`,
                    },
                  ],
          },
          formula: `\\Phi_{\\partial V}=\\iiint_V ${b(i)}\\,dV=${b(a)}`,
          state: `R=${b(n)}, k=${b(r)}, ∇·F=${b(i)}, Φ=${b(a)}`,
          radius: n,
          strength: r,
          divergence: i,
          flux: a,
        };
      }));
  }))();
}
var w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (n(),
      p(),
      l(),
      C(),
      _(),
      (w = i()),
      (T = t({
        title: {
          id: `learningBlock.divergenceTheoremFlux.title`,
          defaultMessage: `Divergence theorem and flux`,
        },
        description: {
          id: `learningBlock.divergenceTheoremFlux.description`,
          defaultMessage: `A closed sphere links outward surface flux with the divergence enclosed inside`,
        },
        radius: {
          id: `learningBlock.divergenceTheoremFlux.radius`,
          defaultMessage: `Closed-surface radius`,
        },
        strength: {
          id: `learningBlock.divergenceTheoremFlux.strength`,
          defaultMessage: `Signed source strength`,
        },
        source: {
          id: `learningBlock.divergenceTheoremFlux.source`,
          defaultMessage: `an outward source`,
        },
        sink: {
          id: `learningBlock.divergenceTheoremFlux.sink`,
          defaultMessage: `an inward sink`,
        },
        zeroField: {
          id: `learningBlock.divergenceTheoremFlux.zeroField`,
          defaultMessage: `zero field strength`,
        },
        ariaLabel: {
          id: `learningBlock.divergenceTheoremFlux.ariaLabel`,
          defaultMessage: `{title}. A closed sphere of radius {radius} encloses {fieldState}. Divergence is {divergence}; outward flux and the enclosed divergence integral both equal {flux}.`,
        },
      })),
      (E = {
        title: T.title,
        description: T.description,
        fields: [
          {
            key: `radius`,
            label: T.radius,
            variable: `R`,
            min: g.parameters.radius.min,
            max: g.parameters.radius.max,
            step: 0.05,
          },
          {
            key: `strength`,
            label: T.strength,
            variable: `k`,
            min: g.parameters.strength.min,
            max: g.parameters.strength.max,
            step: 0.05,
          },
        ],
        analyze: S,
      }),
      (D = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = S(e),
          a = n.formatMessage(
            i.strength > 0 ? T.source : i.strength < 0 ? T.sink : T.zeroField,
          ),
          o = (e) =>
            n.formatNumber(e, { maximumSignificantDigits: 4, useGrouping: !1 });
        return (0, w.jsx)(u, {
          scene: i.scene,
          presentationMode: t,
          ariaLabel: n.formatMessage(T.ariaLabel, {
            title: n.formatMessage(T.title),
            radius: o(i.radius),
            fieldState: a,
            divergence: o(i.divergence),
            flux: o(i.flux),
          }),
        });
      }),
      (O = (e) => (0, w.jsx)(m, { definition: E, ...e })),
      (k = (e) => (0, w.jsx)(h, { definition: E, ...e })));
  }))();
}
A();
export {
  k as DivergenceTheoremFluxCaption,
  O as DivergenceTheoremFluxControls,
  D as DivergenceTheoremFluxVisualization,
};
//# sourceMappingURL=visualization-51a34eb768b5.js.map
