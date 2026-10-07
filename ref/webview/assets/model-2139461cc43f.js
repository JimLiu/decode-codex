import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t, s as n } from "./build-graph-data-26a534f8bbfd.js";
import { o as r, r as i } from "./multivariable-geometry-1d1450791b70.js";
import { n as a, r as o } from "./tokenize-math-block-92dba400da42.js";
import { a as s, c, u as l } from "./classify-ada82896e961.js";
var u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    ((u = (e, t) =>
      Number.isFinite(e) && Number.isFinite(t) && e <= t
        ? { minimum: e, maximum: t }
        : null),
      (d = (e, t) => {
        let n = [
          e.minimum * t.minimum,
          e.minimum * t.maximum,
          e.maximum * t.minimum,
          e.maximum * t.maximum,
        ];
        return u(Math.min(...n), Math.max(...n));
      }),
      (f = (e, t) => {
        if (t.minimum !== t.maximum) {
          if (e.minimum <= 0) return null;
          let n = [
            e.minimum ** t.minimum,
            e.minimum ** t.maximum,
            e.maximum ** t.minimum,
            e.maximum ** t.maximum,
          ];
          return u(Math.min(...n), Math.max(...n));
        }
        let n = t.minimum;
        if (
          (!Number.isInteger(n) && e.minimum < 0) ||
          (n < 0 && e.minimum <= 0 && e.maximum >= 0)
        )
          return null;
        if (Number.isInteger(n) && n % 2 == 0) {
          let t = [e.minimum ** n, e.maximum ** n],
            r = n > 0 && e.minimum <= 0 && e.maximum >= 0 ? 0 : Math.min(...t);
          return u(r, Math.max(...t));
        }
        let r = [e.minimum ** n, e.maximum ** n];
        return u(Math.min(...r), Math.max(...r));
      }),
      (p = (e, t, n) => {
        switch (e) {
          case `+`:
            return u(t.minimum + n.minimum, t.maximum + n.maximum);
          case `-`:
            return u(t.minimum - n.maximum, t.maximum - n.minimum);
          case `*`:
            return d(t, n);
          case `/`:
            return n.minimum <= 0 && n.maximum >= 0
              ? null
              : d(t, { minimum: 1 / n.maximum, maximum: 1 / n.minimum });
          case `^`:
            return f(t, n);
        }
      }),
      (m = (e, t) => {
        switch (e) {
          case `neg`:
            return u(-t.maximum, -t.minimum);
          case `sin`:
          case `cos`: {
            if (t.maximum - t.minimum >= 2 * Math.PI) return u(-1, 1);
            let n = e === `sin` ? Math.sin : Math.cos,
              r = e === `sin` ? Math.PI / 2 : 0,
              i = [n(t.minimum), n(t.maximum)],
              a = r + Math.ceil((t.minimum - r) / Math.PI) * Math.PI;
            for (; a <= t.maximum; ) (i.push(n(a)), (a += Math.PI));
            return u(Math.min(...i), Math.max(...i));
          }
          case `tan`: {
            let e = Math.ceil((t.minimum - Math.PI / 2) / Math.PI);
            return Math.PI / 2 + e * Math.PI <= t.maximum
              ? null
              : u(Math.tan(t.minimum), Math.tan(t.maximum));
          }
          case `arcsin`:
            return t.minimum < -1 || t.maximum > 1
              ? null
              : u(Math.asin(t.minimum), Math.asin(t.maximum));
          case `arccos`:
            return t.minimum < -1 || t.maximum > 1
              ? null
              : u(Math.acos(t.maximum), Math.acos(t.minimum));
          case `arctan`:
            return u(Math.atan(t.minimum), Math.atan(t.maximum));
          case `sqrt`:
            return t.minimum < 0
              ? null
              : u(Math.sqrt(t.minimum), Math.sqrt(t.maximum));
          case `ln`:
            return t.minimum <= 0
              ? null
              : u(Math.log(t.minimum), Math.log(t.maximum));
          case `log`:
            return t.minimum <= 0
              ? null
              : u(Math.log10(t.minimum), Math.log10(t.maximum));
          case `sinh`:
            return u(Math.sinh(t.minimum), Math.sinh(t.maximum));
          case `cosh`: {
            let e =
              t.minimum <= 0 && t.maximum >= 0
                ? 1
                : Math.min(Math.cosh(t.minimum), Math.cosh(t.maximum));
            return u(e, Math.max(Math.cosh(t.minimum), Math.cosh(t.maximum)));
          }
          case `tanh`:
            return u(Math.tanh(t.minimum), Math.tanh(t.maximum));
          case `abs`:
            return u(
              t.minimum <= 0 && t.maximum >= 0
                ? 0
                : Math.min(Math.abs(t.minimum), Math.abs(t.maximum)),
              Math.max(Math.abs(t.minimum), Math.abs(t.maximum)),
            );
          case `exp`:
            return u(Math.exp(t.minimum), Math.exp(t.maximum));
          case `sigmoid`:
            return u(
              1 / (1 + Math.exp(-t.minimum)),
              1 / (1 + Math.exp(-t.maximum)),
            );
          case `relu`:
            return u(Math.max(0, t.minimum), Math.max(0, t.maximum));
          default:
            return null;
        }
      }),
      (h = (e, t, n) => {
        let r = [];
        for (let i of e) {
          if (i.type === `number`) {
            let e = u(i.value, i.value);
            if (!e) return !1;
            r.push({ interval: e, signature: `number:${i.value}` });
            continue;
          }
          if (i.type === `identifier`) {
            let e =
              i.value === t
                ? u(n.min, n.max)
                : i.value === `pi`
                  ? u(Math.PI, Math.PI)
                  : i.value === `e`
                    ? u(Math.E, Math.E)
                    : null;
            if (!e) return !1;
            r.push({ interval: e, signature: `identifier:${i.value}` });
            continue;
          }
          if (i.type === `operator`) {
            let e = r.pop(),
              t = r.pop();
            if (!t || !e) return !1;
            let n =
              i.value === `*` && t.signature === e.signature
                ? f(t.interval, { minimum: 2, maximum: 2 })
                : p(i.value, t.interval, e.interval);
            if (!n) return !1;
            r.push({
              interval: n,
              signature: `(${t.signature}${i.value}${e.signature})`,
            });
            continue;
          }
          if (i.type === `function`) {
            let e = r.pop();
            if (!e) return !1;
            let t = m(i.value, e.interval);
            if (!t) return !1;
            r.push({ interval: t, signature: `${i.value}(${e.signature})` });
            continue;
          }
          return !1;
        }
        return r.length === 1;
      }));
  }))();
}
var _, v, y, b;
function x() {
  return (x = e(() => {
    ((_ = `PARAMETRIZED_LINE_3D`),
      (v = `parametrized-line-3d-v1`),
      (y = {
        t: {
          kind: `number`,
          defaultValue: 0,
          min: -12.566370614359172,
          max: 12.566370614359172,
        },
      }),
      (b = { type: _, version: 1, thumbnailAssetKey: v, parameters: y }));
  }))();
}
var S,
  C,
  w,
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
  J;
function Y() {
  return (Y = e(() => {
    (a(),
      n(),
      s(),
      i(),
      g(),
      x(),
      (S = { ...b.parameters.t, sliderStep: 0.05 }),
      (C = String.raw`f(t)=\left[\cos t,\,\sin t,\,t\right]`),
      (w = 256),
      (T = 1.35),
      (E = 5),
      (D = new Set([`sin`, `cos`, `tan`, `arcsin`, `arccos`, `arctan`])),
      (O = 2),
      (k =
        /^(?<name>\\[a-z]+|[a-z][a-z0-9_]*)\s*\(\s*(?<parameter>\\[a-z]+|[a-z]+(?:_\{?\d+\}?)?)\s*\)\s*=\s*(?<components>[\s\S]+)$/i),
      (A =
        /^\\begin\{(?<kind>pmatrix|bmatrix|matrix)\}(?<components>[\s\S]+)\\end\{\k<kind>\}$/),
      (j = { "(": `)`, "[": `]`, "{": `}`, "<": `>` }),
      (M = (e) => {
        let t = [],
          n = [],
          r = 0;
        for (let i = 0; i < e.length; i += 1) {
          let a = e[i];
          if (a in j) n.push(a);
          else if ([`)`, `]`, `}`, `>`].includes(a)) {
            let e = n.pop();
            if (!e || j[e] !== a) return null;
          } else
            [`,`, `;`, `&`].includes(a) &&
              n.length === 0 &&
              (t.push(e.slice(r, i).trim()), (r = i + 1));
        }
        return (
          t.push(e.slice(r).trim()),
          n.length === 0 && t.every(Boolean) ? t : null
        );
      }),
      (N = (e) => {
        let t = e.match(A);
        if (t?.groups?.components)
          return M(t.groups.components.replace(/\\\\/g, `,`));
        let n = e
            .replace(/\\langle(?![a-zA-Z])/g, `<`)
            .replace(/\\rangle(?![a-zA-Z])/g, `>`)
            .replace(/⟨/g, `<`)
            .replace(/⟩/g, `>`)
            .trim(),
          r = n[0],
          i = n.at(-1);
        return (r === `[` && i === `]`) ||
          (r === `(` && i === `)`) ||
          (r === `<` && i === `>`)
          ? M(n.slice(1, -1))
          : null;
      }),
      (P = (e) => {
        let t = e
            .replace(/\\langle(?![a-zA-Z])/g, `<`)
            .replace(/\\rangle(?![a-zA-Z])/g, `>`)
            .replace(/⟨/g, `<`)
            .replace(/⟩/g, `>`)
            .trim(),
          n = N(t);
        if (n) return { components: n, scalar: `1` };
        for (let e = 1; e < t.length; e += 1) {
          let n = N(t.slice(e));
          if (n) {
            let r = t
              .slice(0, e)
              .trim()
              .replace(/(?:\*|\\(?:cdot|times))\s*$/, ``)
              .trim();
            if (r) return { components: n, scalar: r };
          }
          let r = N(t.slice(0, e));
          if (r) {
            let n = t
              .slice(e)
              .trim()
              .replace(/^(?:\*|\\(?:cdot|times))\s*/, ``)
              .trim();
            if (n) return { components: r, scalar: n };
          }
        }
        return null;
      }),
      (F = (e) => {
        let t = N(e);
        if (t) return t;
        let n = e
            .replace(/\\langle(?![a-zA-Z])/g, `<`)
            .replace(/\\rangle(?![a-zA-Z])/g, `>`)
            .replace(/⟨/g, `<`)
            .replace(/⟩/g, `>`)
            .trim(),
          r = [];
        for (let e = 0; e < n.length; e += 1) {
          let t = n[e];
          if (t in j) r.push(t);
          else if ([`)`, `]`, `}`, `>`].includes(t)) {
            let e = r.pop();
            if (!e || j[e] !== t) return null;
          } else if ([`+`, `-`].includes(t) && e > 0 && r.length === 0) {
            let r = N(n.slice(0, e)),
              i = P(n.slice(e + 1));
            if (!r || !i || r.length !== 3 || i.components.length !== 3)
              continue;
            return r.map(
              (e, n) => `(${e})${t}(${i.scalar})*(${i.components[n]})`,
            );
          }
        }
        return null;
      }),
      (I = (e, t = {}) => {
        let n = c(l(e))
          .replace(/\\(?:left|right)(?![a-zA-Z])\s*/g, ``)
          .replace(/\\(?:,|;|:|!|quad|qquad| )/g, ``)
          .replace(
            /\\(?:mathbf|vec|boldsymbol|operatorname|overrightarrow)\s*\{\s*(\\[a-z]+|[a-z][a-z0-9_]*)\s*\}/gi,
            `$1`,
          )
          .replace(
            /\\(?:mathbf|vec|boldsymbol|overrightarrow)\s+(\\[a-z]+|[a-z][a-z0-9_]*)/gi,
            `$1`,
          )
          .trim()
          .match(k);
        if (!n?.groups) return null;
        let r = n.groups.name,
          i = n.groups.parameter.toLowerCase(),
          a = i.replace(/^\\/, ``).replace(/[{}]/g, ``),
          s =
            i.startsWith(`\\`) || (a.length > 1 && !a.includes(`_`))
              ? `\\${a}`
              : i,
          u = F(n.groups.components);
        if (!u || u.length !== 3) return null;
        let d = [];
        for (let e of u) {
          let n = o(`y=${e}`);
          if (
            !n ||
            n.some(
              (e) =>
                e.type === `identifier` && ![a, `e`, `pi`].includes(e.value),
            ) ||
            (!t.allowDiscontinuities && !h(n, a, t.parameterBounds ?? S))
          )
            return null;
          d.push(
            n.map((e) =>
              e.type === `identifier` && e.value === a
                ? { ...e, value: `x` }
                : e,
            ),
          );
        }
        let [f, p, m] = d;
        if (!f || !p || !m) return null;
        let g = [f, p, m];
        return g.some((e) =>
          e.some((e) => e.type === `identifier` && e.value === `x`),
        )
          ? {
              components: g,
              functionName: r,
              parameter: s,
              usesTrigonometry: g.some((e) =>
                e.some((e) => e.type === `function` && D.has(e.value)),
              ),
            }
          : null;
      }),
      (L = I(C)),
      (R = (e) => (e ? I(e) : null) ?? L),
      (z = (e) => {
        let t = I(e),
          n = t ?? L;
        return {
          functionName: n.functionName,
          parameter: n.parameter,
          sourceContent: t ? e : C,
          t: S.defaultValue,
          usesTrigonometry: n.usesTrigonometry,
        };
      }),
      (B = ({ usesTrigonometry: e }, t) => {
        let n = e ? S.min : -5,
          r = e ? S.max : E,
          i =
            typeof t == `number` && Number.isFinite(t)
              ? Math.min(S.max, Math.max(S.min, t))
              : void 0;
        return {
          min: i == null ? n : Math.min(n, i),
          max: i == null ? r : Math.max(r, i),
        };
      }),
      (V = (e) => {
        let t =
          typeof e.t == `number` && Number.isFinite(e.t) ? e.t : S.defaultValue;
        return {
          functionName:
            typeof e.functionName == `string` &&
            /^(?:[a-z][a-z0-9_]*|\\[a-z]+)$/i.test(e.functionName)
              ? e.functionName
              : `f`,
          parameter:
            typeof e.parameter == `string` &&
            /^(?:[a-z](?:_\{?\d+\}?)?|\\[a-z]+)$/i.test(e.parameter)
              ? e.parameter.toLowerCase()
              : `t`,
          sourceContent:
            typeof e.sourceContent == `string` && e.sourceContent.trim()
              ? e.sourceContent
              : C,
          t: Math.min(S.max, Math.max(S.min, t)),
          usesTrigonometry:
            typeof e.usesTrigonometry != `boolean` || e.usesTrigonometry,
        };
      }),
      (H = (e, n) => {
        let i = e.components.map((e) => t(e, n));
        return i.every(Number.isFinite) ? r(i[0], i[1], i[2]) : null;
      }),
      (U = (e, t, n, r = w) => {
        let i = B(e),
          a = Math.max(i.max - i.min, Math.abs(n - t)),
          o = Math.max(1, Math.ceil((Math.abs(n - t) / a) * r));
        return Array.from({ length: o + 1 }, (r, i) =>
          H(e, t + ((n - t) * i) / o),
        );
      }),
      (W = (e) => {
        let t = [],
          n = [];
        for (let r of e) r ? n.push(r) : (n.length > 1 && t.push(n), (n = []));
        return (n.length > 1 && t.push(n), t);
      }),
      (G = new WeakMap()),
      (K = (e, t) => {
        let n = B(e, t),
          i = `${n.min}:${n.max}`,
          a = G.get(e),
          o = a?.get(i);
        if (o) return o;
        let s = U(e, n.min, n.max),
          c = s.filter((e) => e != null),
          l = Math.max(1, ...c.flatMap((e) => [Math.abs(e.x), Math.abs(e.y)])),
          u = Math.max(1, ...c.map((e) => Math.abs(e.z))),
          d = T / l,
          f = O / u,
          p = s.map((e, t) => ({
            point: e,
            scenePoint: e ? r(e.x * d, e.y * d, e.z * f) : null,
            t: n.min + ((n.max - n.min) * t) / (s.length - 1),
          })),
          m = {
            horizontalScale: d,
            reference: W(p.map((e) => e.scenePoint)).map((e) => ({
              points: e,
              role: `secondary`,
              width: 1.8,
              opacity: 0.3,
            })),
            samples: p,
            verticalScale: f,
          };
        return (a ? a.set(i, m) : G.set(e, new Map([[i, m]])), m);
      }),
      (q = (e, t, n) => {
        let i = K(t, n);
        return r(
          e.x * i.horizontalScale,
          e.y * i.horizontalScale,
          e.z * i.verticalScale,
        );
      }),
      (J = (e, t) => {
        let { t: n } = V({ ...t, usesTrigonometry: e.usesTrigonometry }),
          r = B(e, n),
          i = H(e, n),
          a = K(e, n),
          o =
            n > r.min
              ? W([
                  ...a.samples.filter((e) => e.t < n).map((e) => e.scenePoint),
                  i ? q(i, e, n) : null,
                ])
              : [];
        return {
          curve: e,
          point: i,
          t: n,
          scene: {
            kind: `three`,
            extent: 2.35,
            camera: [-1.23, 2.03, 7.89],
            upAxis: `z`,
            lines: [
              ...a.reference,
              ...o.map((e) => ({
                points: e,
                role: `primary`,
                width: 2.8,
                opacity: 0.96,
              })),
            ],
          },
        };
      }));
  }))();
}
export {
  B as a,
  I as c,
  x as d,
  b as f,
  z as i,
  R as l,
  S as n,
  H as o,
  J as r,
  Y as s,
  C as t,
  V as u,
};
//# sourceMappingURL=model-2139461cc43f.js.map
