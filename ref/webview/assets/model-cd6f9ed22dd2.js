import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t, s as n } from "./build-graph-data-26a534f8bbfd.js";
import { o as r, r as i } from "./multivariable-geometry-1d1450791b70.js";
import { i as a, n as o, r as s } from "./tokenize-math-block-92dba400da42.js";
import { a as c, u as l } from "./classify-ada82896e961.js";
import { c as u, s as d } from "./model-e5ade770ac2f.js";
import { c as f, o as p, s as m } from "./model-2139461cc43f.js";
var h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, ee, te, A, j;
function ne() {
  return (ne = e(() => {
    ((h = (e) => ({ kind: `number`, value: Object.is(e, -0) ? 0 : e })),
      (g = (e) =>
        e.kind === `number`
          ? `number:${e.value}`
          : e.kind === `identifier`
            ? `identifier:${e.value}`
            : e.kind === `function`
              ? `${e.name}(${g(e.argument)})`
              : `(${g(e.left)}${e.operator}${g(e.right)})`),
      (_ = (e, t = 1, n = []) => {
        if (e.kind === `number`)
          return { coefficient: t * e.value, factors: n };
        if (e.kind === `operator` && e.operator === `*`) {
          let r = _(e.left, t, n);
          return _(e.right, r.coefficient, r.factors);
        }
        return (n.push(e), { coefficient: t, factors: n });
      }),
      (v = (e, t) => {
        if (e === 0) return h(0);
        let n = new Map();
        for (let e of t) {
          let t =
              e.kind === `operator` &&
              e.operator === `^` &&
              e.right.kind === `number`
                ? { expression: e.left, exponent: e.right.value }
                : { expression: e, exponent: 1 },
            r = g(t.expression),
            i = n.get(r);
          i ? (i.exponent += t.exponent) : n.set(r, t);
        }
        let r = Array.from(n.values()).flatMap(
          ({ expression: e, exponent: t }) =>
            t === 0
              ? []
              : t === 1
                ? [e]
                : [{ kind: `operator`, operator: `^`, left: e, right: h(t) }],
        );
        if (r.length === 0) return h(e);
        let i = e === 1 ? r.shift() : h(e);
        return r.reduce(
          (e, t) => ({ kind: `operator`, operator: `*`, left: e, right: t }),
          i,
        );
      }),
      (y = (e, t = 1) =>
        e.kind === `operator` && (e.operator === `+` || e.operator === `-`)
          ? [...y(e.left, t), ...y(e.right, e.operator === `+` ? t : -t)]
          : [{ expression: e, sign: t }]),
      (b = (e, t, n = 1) => {
        let r = [...y(e), ...y(t, n)],
          i = new Map();
        for (let e of r) {
          let t = _(e.expression, e.sign),
            n = t.factors.map(g).sort().join(`*`),
            r = i.get(n);
          r ? (r.coefficient += t.coefficient) : i.set(n, t);
        }
        let a = null;
        for (let { coefficient: e, factors: t } of i.values())
          if (!(Math.abs(e) < 1e-12)) {
            if (!a) {
              a = v(e, t);
              continue;
            }
            a = {
              kind: `operator`,
              operator: e < 0 ? `-` : `+`,
              left: a,
              right: v(Math.abs(e), t),
            };
          }
        return a ?? h(0);
      }),
      (x = (e) => {
        let t = y(e).map(({ expression: e, sign: t }) => _(e, t)),
          n = new Map();
        for (let e of t) {
          let [t] = e.factors;
          if (
            e.factors.length !== 1 ||
            !t ||
            t.kind !== `operator` ||
            t.operator !== `^` ||
            t.right.kind !== `number` ||
            t.right.value !== 2 ||
            t.left.kind !== `function` ||
            ![`sin`, `cos`].includes(t.left.name)
          )
            continue;
          let r = g(t.left.argument),
            i = n.get(r) ?? {};
          (t.left.name === `sin` ? (i.sine = e) : (i.cosine = e), n.set(r, i));
        }
        let r = 0;
        for (let { sine: e, cosine: t } of n.values()) {
          if (!e || !t || e.coefficient <= 0 || t.coefficient <= 0) continue;
          let n = Math.min(e.coefficient, t.coefficient);
          ((e.coefficient -= n), (t.coefficient -= n), (r += n));
        }
        if (r === 0) return e;
        for (let e of t) e.factors.length === 0 && (r += e.coefficient);
        let i = h(r);
        for (let e of t)
          e.factors.length === 0 ||
            Math.abs(e.coefficient) < 1e-12 ||
            (i = b(i, v(e.coefficient, e.factors)));
        return i;
      }),
      (S = (e, t, n) => {
        if (t.kind === `number` && n.kind === `number`) {
          let r =
            e === `+`
              ? t.value + n.value
              : e === `-`
                ? t.value - n.value
                : e === `*`
                  ? t.value * n.value
                  : e === `/`
                    ? t.value / n.value
                    : t.value ** n.value;
          if (Number.isFinite(r)) return h(r);
        }
        if (e === `+` || e === `-`) return b(t, n, e === `+` ? 1 : -1);
        if (e === `*`) {
          let e = _(t),
            r = _(n);
          return v(e.coefficient * r.coefficient, [...e.factors, ...r.factors]);
        }
        if (
          e === `/` &&
          ((t.kind === `number` && t.value === 0) ||
            (n.kind === `number` && n.value === 1))
        )
          return t;
        if (e === `^`) {
          if (n.kind === `number` && n.value === 0) return h(1);
          if (n.kind === `number` && n.value === 1) return t;
        }
        return { kind: `operator`, operator: e, left: t, right: n };
      }),
      (C = (e) => {
        let t = [];
        for (let n of e)
          if (n.type === `number`) t.push(h(n.value));
          else if (n.type === `identifier`)
            t.push({ kind: `identifier`, value: n.value });
          else if (n.type === `function`) {
            let e = t.pop();
            if (!e) return null;
            t.push(
              n.value === `neg`
                ? S(`*`, h(-1), e)
                : { kind: `function`, name: n.value, argument: e },
            );
          } else if (n.type === `operator`) {
            let e = t.pop(),
              r = t.pop();
            if (!r || !e) return null;
            t.push(S(n.value, r, e));
          } else return null;
        return t.length === 1 ? t[0] : null;
      }),
      (w = (e) => {
        if (e.kind === `number`) return h(0);
        if (e.kind === `identifier`) return h(+(e.value === `x`));
        if (e.kind === `operator`) {
          let t = w(e.left),
            n = w(e.right);
          return !t || !n
            ? null
            : e.operator === `+` || e.operator === `-`
              ? S(e.operator, t, n)
              : e.operator === `*`
                ? S(`+`, S(`*`, t, e.right), S(`*`, e.left, n))
                : e.operator === `/`
                  ? S(
                      `/`,
                      S(`-`, S(`*`, t, e.right), S(`*`, e.left, n)),
                      S(`^`, e.right, h(2)),
                    )
                  : e.right.kind === `number`
                    ? S(
                        `*`,
                        S(
                          `*`,
                          h(e.right.value),
                          S(`^`, e.left, h(e.right.value - 1)),
                        ),
                        t,
                      )
                    : S(
                        `*`,
                        e,
                        S(
                          `+`,
                          S(`*`, n, {
                            kind: `function`,
                            name: `ln`,
                            argument: e.left,
                          }),
                          S(`/`, S(`*`, e.right, t), e.left),
                        ),
                      );
        }
        let t = w(e.argument);
        if (!t) return null;
        let n = (t) => ({ kind: `function`, name: t, argument: e.argument }),
          r = null;
        switch (e.name) {
          case `sin`:
            r = n(`cos`);
            break;
          case `cos`:
            r = S(`*`, h(-1), n(`sin`));
            break;
          case `tan`:
            r = S(`/`, h(1), S(`^`, n(`cos`), h(2)));
            break;
          case `sqrt`:
            r = S(`/`, h(1), S(`*`, h(2), n(`sqrt`)));
            break;
          case `exp`:
            r = n(`exp`);
            break;
          case `ln`:
            r = S(`/`, h(1), e.argument);
            break;
          case `log`:
            r = S(
              `/`,
              h(1),
              S(`*`, e.argument, {
                kind: `function`,
                name: `ln`,
                argument: h(10),
              }),
            );
            break;
          case `arcsin`:
          case `arccos`:
            r = S(`/`, h(e.name === `arccos` ? -1 : 1), {
              kind: `function`,
              name: `sqrt`,
              argument: S(`-`, h(1), S(`^`, e.argument, h(2))),
            });
            break;
          case `arctan`:
            r = S(`/`, h(1), S(`+`, h(1), S(`^`, e.argument, h(2))));
            break;
          case `sinh`:
            r = n(`cosh`);
            break;
          case `cosh`:
            r = n(`sinh`);
            break;
          case `tanh`:
            r = S(`/`, h(1), S(`^`, n(`cosh`), h(2)));
            break;
          case `sigmoid`:
            r = S(`*`, n(`sigmoid`), S(`-`, h(1), n(`sigmoid`)));
            break;
          case `abs`:
            r = S(`/`, e.argument, n(`abs`));
        }
        return r ? S(`*`, r, t) : null;
      }),
      (T = (e) =>
        e.kind === `number`
          ? [{ type: `number`, value: e.value }]
          : e.kind === `identifier`
            ? [{ type: `identifier`, value: e.value }]
            : e.kind === `function`
              ? [...T(e.argument), { type: `function`, value: e.name }]
              : [
                  ...T(e.left),
                  ...T(e.right),
                  { type: `operator`, value: e.operator },
                ]),
      (E = (e) => {
        let t = C(e),
          n = t ? w(t) : null;
        return n ? T(n) : null;
      }),
      (D = (e) => {
        let t = h(0);
        for (let n of e) {
          let e = C(n),
            r = e ? w(e) : null;
          if (!e || !r) return null;
          t = S(`+`, t, S(`*`, e, r));
        }
        return T(t);
      }),
      (O = (e, t) => {
        let n = C(e);
        if (!n) return null;
        let r = h(0);
        for (let e of t) {
          let t = C(e),
            n = t ? w(t) : null;
          if (!n) return null;
          let i = _(n),
            a = i.coefficient < 0 ? v(-i.coefficient, i.factors) : n;
          r = S(`+`, r, S(`^`, a, h(2)));
        }
        return T(S(`*`, n, { kind: `function`, name: `sqrt`, argument: x(r) }));
      }),
      (k = (e, t) => {
        if (e.length !== t.length) return null;
        let n = h(0);
        for (let [r, i] of t.entries()) {
          let t = C(e[r]),
            a = C(i),
            o = a ? w(a) : null;
          if (!t || !o) return null;
          n = S(`+`, n, S(`*`, t, o));
        }
        return T(x(n));
      }),
      (ee = (e, t) => {
        let n = C(e),
          r = C(t);
        return n && r ? T(S(`*`, n, r)) : null;
      }),
      (te = (e) =>
        e.kind === `operator`
          ? e.operator === `+` || e.operator === `-`
            ? 1
            : e.operator === `*` || e.operator === `/`
              ? 2
              : 3
          : 5),
      (A = (e, t, n = 0) => {
        if (e.kind === `number`) return String(Number(e.value.toPrecision(10)));
        if (e.kind === `identifier`)
          return e.value === `x` ? t : e.value === `pi` ? `\\pi` : e.value;
        if (e.kind === `function`) {
          let n = A(e.argument, t);
          if (e.name === `sqrt`) return `\\sqrt{${n}}`;
          if (e.name === `abs`) return `\\left|${n}\\right|`;
          let r =
            e.name === `sigmoid` || e.name === `relu`
              ? `\\operatorname{${e.name}}`
              : `\\${e.name}`;
          return e.argument.kind === `identifier`
            ? `${r} ${n}`
            : `${r}\\left(${n}\\right)`;
        }
        let r = te(e);
        if (e.operator === `/`) {
          let i = `\\frac{${A(e.left, t)}}{${A(e.right, t)}}`;
          return r < n ? `\\left(${i}\\right)` : i;
        }
        let i = A(e.left, t, r),
          a = A(e.right, t, e.operator === `^` ? 0 : r + 1);
        if (
          e.operator === `^` &&
          e.left.kind === `function` &&
          [`sin`, `cos`, `tan`].includes(e.left.name)
        ) {
          let n = A(e.left.argument, t);
          return `\\${e.left.name}^{${a}}${e.left.argument.kind === `identifier` ? ` ${n}` : `\\left(${n}\\right)`}`;
        }
        let o =
          e.operator === `^`
            ? `${i}^{${a}}`
            : e.operator === `*`
              ? e.left.kind === `number` && e.left.value === -1
                ? `-${a}`
                : `${i}${a}`
              : `${i}${e.operator}${a}`;
        return r < n ? `\\left(${o}\\right)` : o;
      }),
      (j = (e, t) => {
        let n = C(e);
        return n ? A(n, t) : null;
      }));
  }))();
}
var M,
  re,
  N,
  P,
  ie,
  ae,
  oe,
  se,
  F,
  I,
  L,
  R,
  ce,
  z,
  B,
  V,
  H,
  U,
  W,
  G,
  le,
  K,
  ue,
  q,
  de,
  J,
  fe,
  pe,
  me,
  he,
  Y,
  X,
  Z,
  Q,
  $,
  ge,
  _e,
  ve,
  ye;
function be() {
  return (be = e(() => {
    (o(),
      n(),
      c(),
      i(),
      d(),
      m(),
      ne(),
      (M = 161),
      (re = [
        ...Array.from({ length: 17 }, (e, t) => t / 16),
        Math.SQRT1_2,
        Math.sqrt(3) / 3,
        Math.PI / 10,
      ]),
      (N = [96, 190, 382, 766, 1534]),
      (P = 1.35),
      (ie = 2),
      (ae =
        /(?:\\(?:mathbf|vec|boldsymbol|operatorname)\s*\{\s*[a-z][a-z0-9_]*\s*\}|\\(?:mathbf|vec|boldsymbol)\s+[a-z][a-z0-9_]*|[a-z][a-z0-9_]*)\s*\(\s*[a-z]\s*\)\s*=/gi),
      (oe =
        /(?<name>[a-z][a-z0-9_]*)\s*(?:'|\\prime)\s*\(\s*(?<parameter>[a-z])\s*\)\s*=/gi),
      (se = /\\int(?![a-zA-Z])|∫/g),
      (F = /(?:\s|[,;]|\\(?:quad|qquad|,|;|:|!| ))+$/g),
      (I = /(?:\\right\s*)?(?:\\rangle|[\])>]|⟩)\s*$/),
      (L = /\\end\{(?:pmatrix|bmatrix|matrix)\}\s*$/),
      (R = new Map()),
      (ce = String.raw`\int_0^{2\pi}(2+\sin t)\left\lVert f'(t)\right\rVert\,dt,\quad f(t)=(\cos t,\sin t,2+\sin t)`),
      (z = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`)),
      (B = (e) =>
        e
          .replace(
            /\\(?:mathbf|vec|boldsymbol|operatorname)\s*\{\s*([a-z][a-z0-9_]*)\s*\}/gi,
            `$1`,
          )
          .replace(/\\(?:mathbf|vec|boldsymbol)\s+([a-z][a-z0-9_]*)/gi, `$1`)),
      (V = (e) => {
        let t = e
            .replace(/\\(?:left|right)(?![a-zA-Z])\s*/g, ``)
            .replace(/\\langle/g, `<`)
            .replace(/\\rangle/g, `>`)
            .trim(),
          n = t.match(
            /^\\begin\{(?<kind>pmatrix|bmatrix|matrix)\}(?<body>[\s\S]+)\\end\{\k<kind>\}$/,
          ),
          r = n
            ? n.groups.body.replace(/\\\\/g, `,`)
            : [`(`, `[`, `<`].includes(t[0]) &&
                [`)`, `]`, `>`].includes(t.at(-1))
              ? t.slice(1, -1)
              : null;
        if (r == null) return null;
        let i = [],
          a = [],
          o = { "(": `)`, "[": `]`, "{": `}` },
          s = 0;
        for (let e = 0; e < r.length; e += 1) {
          let t = r[e];
          if (t in o) a.push(o[t]);
          else if ([`)`, `]`, `}`].includes(t)) {
            if (a.pop() !== t) return null;
          } else
            t === `,` &&
              a.length === 0 &&
              (i.push(r.slice(s, e).trim()), (s = e + 1));
        }
        return (
          i.push(r.slice(s).trim()),
          a.length === 0 && i.every(Boolean) ? i : null
        );
      }),
      (H = (e, t, n) => {
        let r = s(`y=${e}`);
        if (!r) return null;
        let i = [];
        for (let e of r) {
          if (e.type !== `identifier`) {
            i.push(e);
            continue;
          }
          let r = t.indexOf(e.value.toLowerCase());
          if (r >= 0) i.push(...n[r]);
          else if ([`e`, `pi`].includes(e.value)) i.push(e);
          else return null;
        }
        return i;
      }),
      (U = (e, t, n) => {
        let r = B(e),
          i = z(t.functionName),
          o = z(t.parameter),
          s = `${i}\\s*\\(\\s*${o}\\s*\\)`,
          c = `${i}\\s*(?:'|\\\\prime)\\s*\\(\\s*${o}\\s*\\)`,
          l = `(?:\\\\cdot|\\\\bullet|·|⋅)`,
          u = `parameterized`,
          d = !1,
          f = null,
          p = null;
        if (n?.kind === `vector`) {
          let e = `${z(n.name)}\\s*\\(\\s*${s}\\s*\\)`,
            i = RegExp(`(?:${e}\\s*${l}\\s*${c}|${c}\\s*${l}\\s*${e})`, `g`),
            a = Array.from(r.matchAll(i));
          if (a.length !== 1) return null;
          let o = k(n.components, t.components),
            m = o ? j(o, t.parameter) : null;
          if (!o || !m) return null;
          let h = r[a[0].index - 1],
            g = h && /\d/.test(h) ? `\\left(${m}\\right)` : m;
          ((p = r.replace(i, g)),
            (r = r.replace(i, `(1)`)),
            (f = o),
            (u = `vector-work`),
            (d = !0));
        } else {
          let e = RegExp(`(?:${s}\\s*${l}\\s*${c}|${c}\\s*${l}\\s*${s})`, `g`),
            i = Array.from(r.matchAll(e));
          if (i.length > 1) return null;
          if (i.length === 1) {
            let a = D(t.components),
              o = a ? j(a, t.parameter) : null;
            if (!o || n) return null;
            let s = r[i[0].index - 1],
              c = s && /\d/.test(s) ? `\\left(${o}\\right)` : o;
            ((r = r.replace(e, c)), (u = `vector-work`));
          }
        }
        if (n?.kind === `scalar`) {
          let e = RegExp(`${z(n.name)}\\s*\\(\\s*${s}\\s*\\)`, `g`),
            i = Array.from(r.matchAll(e)),
            a = j(n.components[0], t.parameter);
          if (i.length !== 1 || !a) return null;
          ((r = r.replace(e, `\\left(${a}\\right)`)), (d = !0));
        }
        let m = RegExp(
            `(?:\\\\left\\s*)?(?:\\\\lVert|\\\\Vert|\\\\\\||\\|)\\s*${c}\\s*(?:\\\\right\\s*)?(?:\\\\rVert|\\\\Vert|\\\\\\||\\|)`,
            `g`,
          ),
          h = Array.from(r.matchAll(m));
        if (h.length > 1 || (h.length > 0 && u === `vector-work`)) return null;
        if (h.length === 1) {
          let e = O([{ type: `number`, value: 1 }], t.components),
            n = e ? j(e, t.parameter) : null;
          if (!n) return null;
          ((p = r.replace(m, n)),
            (r = r.replace(m, `(1)`)),
            (u = `scalar-arc-length`));
        }
        let g = /(?:\\mathrm\s*\{\s*d\s*\}|d)\s*(?:s|\\ell)\s*$/,
          _ = g.test(r) && (t.parameter !== `s` || /\\ell\s*$/.test(r));
        if (_) {
          if (u === `vector-work` || h.length > 0) return null;
          let e = O([{ type: `number`, value: 1 }], t.components),
            n = e ? j(e, t.parameter) : null;
          if (!n) return null;
          ((p = r.replace(g, `${n}\\,d${t.parameter}`)),
            (r = r.replace(g, `d${t.parameter}`)),
            (u = `scalar-arc-length`));
        }
        if (n && !d) return null;
        let v = a(r);
        if (!v || v.variable !== t.parameter) return null;
        let y =
          u === `scalar-arc-length`
            ? O(v.integrand, t.components)
            : f
              ? ee(v.integrand, f)
              : v.integrand;
        if (!y) return null;
        let b =
          p ??
          (u === `vector-work` && n
            ? e
            : _
              ? e.replace(
                  g,
                  String.raw`\left\lVert ${t.functionName}'(${t.parameter})\right\rVert\,d${t.parameter}`,
                )
              : h.length > 0
                ? e
                : r);
        return {
          ...v,
          displayContent: b,
          fieldName: n?.name ?? null,
          integrand: y,
          kind: u,
        };
      }),
      (W = (e, n, r, i) => {
        if (
          e.length === n.length &&
          e.every((e, t) => e.type === n[t]?.type && e.value === n[t]?.value)
        )
          return !0;
        let a = !1;
        for (let o of re) {
          let s = r + (i - r) * o,
            c = t(e, s),
            l = t(n, s);
          if (!Number.isFinite(c) || !Number.isFinite(l)) {
            if (Number.isFinite(c) !== Number.isFinite(l)) return !1;
            continue;
          }
          if (
            ((a = !0),
            Math.abs(c - l) > 1e-9 * Math.max(1, Math.abs(c), Math.abs(l)))
          )
            return !1;
        }
        return a;
      }),
      (G = (e) => {
        if (
          !e ||
          e.some(
            (e) => e.type === `identifier` && ![`e`, `pi`].includes(e.value),
          )
        )
          return null;
        let n = t(e, 0);
        return Number.isFinite(n) ? n : null;
      }),
      (le = (e) =>
        L.test(e)
          ? e.replace(L, (e) => String.raw`\\0` + e)
          : I.test(e)
            ? e.replace(I, (e) => `,0${e}`)
            : null),
      (K = (e) => {
        if (!e?.trim()) return null;
        if (R.has(e)) return R.get(e) ?? null;
        let t = l(e).trim(),
          n = Array.from(t.matchAll(ae)),
          r = Array.from(t.matchAll(oe)),
          i = Array.from(t.matchAll(ye)),
          a = Array.from(t.matchAll(se)),
          o = n[0],
          s = r[0],
          c = a[0];
        if (
          n.length !== 1 ||
          r.length > 1 ||
          i.length > 1 ||
          a.length !== 1 ||
          !o ||
          o.index == null ||
          !c ||
          c.index == null ||
          t.slice(0, c.index).trim() !== ``
        )
          return null;
        let d = i[0],
          p = [
            o.index,
            ...(s?.index == null ? [] : [s.index]),
            ...(d?.index == null ? [] : [d.index]),
          ].sort((e, t) => e - t),
          m = t.slice(0, p[0]).replace(F, ``).trim(),
          h = (e) => p.find((t) => t > e),
          g = t.slice(o.index, h(o.index)).replace(F, ``).trim(),
          _ = { allowDiscontinuities: !0 },
          v = f(g, _),
          y = v ? null : u(g, _),
          b = v ?? y;
        if (!b) return null;
        let x = null;
        if (d) {
          if (!d.groups || d.index == null) return null;
          let e = d.groups.variables
            .split(`,`)
            .map((e) => e.trim().toLowerCase());
          if (
            e.length !== b.components.length ||
            new Set(e).size !== e.length ||
            e.some((e, t) => e !== `xyz`[t])
          )
            return null;
          let n = t
              .slice(d.index + d[0].length, h(d.index))
              .replace(F, ``)
              .trim(),
            r = V(n);
          if (r && r.length !== b.components.length) return null;
          let i = (r ?? [n]).map((t) => H(t, e, b.components));
          if (
            i.some((e) => !e) ||
            ((x = {
              components: i,
              kind: r ? `vector` : `scalar`,
              name: B(d.groups.name),
            }),
            x.name.toLowerCase() === b.functionName.toLowerCase())
          )
            return null;
        }
        let S = U(m, b, x);
        if (!S) return null;
        let C = G(S.lowerBound),
          w = G(S.upperBound);
        if (C == null || w == null || C === w) return null;
        let T = y ? le(g) : null,
          D = T ? f(T, _) : null,
          O =
            v ??
            (D
              ? {
                  ...D,
                  components: [D.components[0], D.components[1], S.integrand],
                }
              : null);
        if (
          !O ||
          (s &&
            (s.groups?.name.toLowerCase() !== O.functionName.toLowerCase() ||
              s.groups.parameter.toLowerCase() !== O.parameter.toLowerCase()))
        )
          return null;
        if (s) {
          let e = t
              .slice(s.index + s[0].length, h(s.index))
              .replace(F, ``)
              .trim(),
            n = v
              ? f(`${O.functionName}(${O.parameter})=${e}`, _)
              : u(`${O.functionName}(${O.parameter})=${e}`, _);
          if (
            !n ||
            n.components.some((e, t) => {
              let n = E(b.components[t]);
              return !n || !W(e, n, C, w);
            })
          )
            return null;
        }
        let k = {
          curve: O,
          dimension: b.components.length,
          displayContent: S.displayContent,
          fieldName: S.fieldName,
          fieldComponents: x?.components ?? null,
          integrand: S.integrand,
          kind: S.kind,
          lowerBound: C,
          pathComponents: b.components,
          upperBound: w,
        };
        if (R.size >= 32) {
          let e = R.keys().next().value;
          e !== void 0 && R.delete(e);
        }
        return (R.set(e, k), k);
      }),
      (ue = (e) => {
        let t = K(e);
        return {
          functionName: t?.curve.functionName ?? `f`,
          lowerBound: t?.lowerBound ?? 0,
          parameter: t?.curve.parameter ?? `t`,
          progress: 1,
          upperBound: t?.upperBound ?? Math.PI * 2,
        };
      }),
      (q = (e) => {
        let t =
            typeof e.lowerBound == `number` && Number.isFinite(e.lowerBound)
              ? e.lowerBound
              : 0,
          n =
            typeof e.upperBound == `number` &&
            Number.isFinite(e.upperBound) &&
            e.upperBound !== t
              ? e.upperBound
              : t + Math.PI * 2,
          r =
            typeof e.progress == `number` && Number.isFinite(e.progress)
              ? Math.max(0, Math.min(1, e.progress))
              : 1;
        return {
          functionName:
            typeof e.functionName == `string` &&
            /^[a-z][a-z0-9_]*$/i.test(e.functionName)
              ? e.functionName
              : `f`,
          lowerBound: t,
          parameter:
            typeof e.parameter == `string` && /^[a-z]$/i.test(e.parameter)
              ? e.parameter.toLowerCase()
              : `t`,
          progress: r,
          upperBound: n,
        };
      }),
      (de = (e, t) => e.lowerBound + (e.upperBound - e.lowerBound) * t),
      (J = (e, n, r, i, a = []) => {
        let o = Math.max(2, i),
          s = Math.min(n, r),
          c = Math.max(n, r),
          l = Array.from({ length: o }, (e, t) => n + ((r - n) * t) / (o - 1));
        for (let e of a) e >= s && e <= c && l.push(e);
        return (
          l.sort((e, t) => (n <= r ? e - t : t - e)),
          l.map((n) => {
            if (a.some((e) => n === e)) return null;
            let r = p(e.curve, n),
              i = t(e.integrand, n);
            return r && Number.isFinite(i)
              ? { integrand: i, parameter: n, point: r }
              : null;
          })
        );
      }),
      (fe = (e) => {
        let n = [];
        for (let r of e) {
          if (r.type === `number` || r.type === `identifier`) {
            n.push({ guards: [], tokens: [r] });
            continue;
          }
          if (r.type === `function`) {
            let e = n.pop();
            if (!e) return [];
            n.push({
              guards:
                r.value === `tan`
                  ? [
                      ...e.guards,
                      [...e.tokens, { type: `function`, value: `cos` }],
                    ]
                  : e.guards,
              tokens: [...e.tokens, r],
            });
            continue;
          }
          if (r.type !== `operator`) return [];
          let e = n.pop(),
            i = n.pop();
          if (!i || !e) return [];
          let a = [...i.guards, ...e.guards];
          (r.value === `/`
            ? a.push(e.tokens)
            : r.value === `^` &&
              !e.tokens.some(
                (e) => e.type === `identifier` && e.value === `x`,
              ) &&
              t(e.tokens, 0) < 0 &&
              a.push(i.tokens),
            n.push({ guards: a, tokens: [...i.tokens, ...e.tokens, r] }));
        }
        return n.length === 1 ? n[0].guards : [];
      }),
      (pe = (e, n, r) => {
        let i = n,
          a = r,
          o = t(e, i);
        for (let n = 0; n < 52; n += 1) {
          let n = i + (a - i) / 2;
          if (n === i || n === a) break;
          let r = t(e, n);
          if (!Number.isFinite(r) || r === 0) return n;
          Math.sign(r) === Math.sign(o) ? ((i = n), (o = r)) : (a = n);
        }
        return i + (a - i) / 2;
      }),
      (me = (e, n, r) => {
        let i = n,
          a = r;
        for (let n = 0; n < 48; n += 1) {
          let n = i + (a - i) / 3,
            r = a - (a - i) / 3;
          if (n === i || r === a) break;
          let o = Math.abs(t(e, n)),
            s = Math.abs(t(e, r));
          if (!Number.isFinite(o)) return n;
          if (!Number.isFinite(s)) return r;
          o <= s ? (a = r) : (i = n);
        }
        return i + (a - i) / 2;
      }),
      (he = (e) => {
        let n = [e.integrand, ...e.curve.components],
          r = new Map();
        for (let e of n) for (let t of fe(e)) r.set(JSON.stringify(t), t);
        let i = [],
          a = e.upperBound - e.lowerBound,
          o = Array.from({ length: M }, (t, n) => e.lowerBound + (a * n) / 160);
        for (let n of o) {
          let r = p(e.curve, n),
            a = t(e.integrand, n);
          (!r || !Number.isFinite(a)) && i.push(n);
        }
        for (let e of r.values()) {
          let n = o.map((n) => t(e, n)),
            r = null,
            a = null;
          for (let s = 0; s < o.length; s += 1) {
            let c = o[s],
              l = n[s];
            if (!Number.isFinite(l) || l === 0) {
              (i.push(c), (r = null), (a = null));
              continue;
            }
            if (
              (r != null &&
                a != null &&
                Math.sign(a) !== Math.sign(l) &&
                i.push(pe(e, r, c)),
              (r = c),
              (a = l),
              s === 0 || s === o.length - 1)
            )
              continue;
            let u = n[s - 1],
              d = n[s + 1];
            if (
              !Number.isFinite(u) ||
              !Number.isFinite(d) ||
              Math.abs(l) >= Math.abs(u) ||
              Math.abs(l) >= Math.abs(d)
            )
              continue;
            let f = me(e, o[s - 1], o[s + 1]),
              p = Math.abs(t(e, f)),
              m = 2 ** -52 * 1e-4 * Math.max(1, Math.abs(u), Math.abs(d));
            (!Number.isFinite(p) || p <= m) && i.push(f);
          }
        }
        let s =
          Math.max(
            Math.abs(a) * 1e-10,
            2 ** -52 * Math.max(1, Math.abs(e.lowerBound)) * 8,
          ) || 2 ** -52;
        return i
          .sort((e, t) => e - t)
          .filter((e, t, n) => t === 0 || Math.abs(e - n[t - 1]) > s);
      }),
      (Y = (e) => {
        let t = [],
          n = [];
        for (let r of e) {
          if (r) {
            n.push(r);
            continue;
          }
          (n.length > 1 && t.push(n), (n = []));
        }
        return (n.length > 1 && t.push(n), t);
      }),
      (X = new WeakMap()),
      (Z = (e) => {
        let t = X.get(e);
        if (t) return t;
        let n = he(e),
          r = J(e, e.lowerBound, e.upperBound, M, n),
          i = r.filter((e) => e != null),
          a = Math.max(
            1,
            ...i.flatMap(({ point: e }) => [Math.abs(e.x), Math.abs(e.y)]),
          ),
          o = Math.max(1, ...i.map(({ point: e }) => Math.abs(e.z))),
          s = {
            domainBreaks: n,
            horizontalScale: P / a,
            reference: Y(r),
            verticalScale: ie / o,
          };
        return (X.set(e, s), s);
      }),
      (Q = (e, t) =>
        r(
          e.x * t.horizontalScale,
          e.y * t.horizontalScale,
          e.z * t.verticalScale,
        )),
      ($ = (e, t) => r(e.x * t.horizontalScale, e.y * t.horizontalScale, 0)),
      (ge = (e, n) => {
        let r = e.pathComponents.map((e) => {
          let r = E(e);
          return r ? t(r, n) : NaN;
        });
        return r.every(Number.isFinite) ? r : null;
      }),
      (_e = (e, n, r) => {
        if (n === e.lowerBound) return 0;
        let i = Math.min(e.lowerBound, n),
          a = Math.max(e.lowerBound, n);
        if (r.some((e) => e >= i && e <= a)) return null;
        let o = null;
        for (let r of N) {
          let i = (n - e.lowerBound) / r,
            a = 0;
          for (let n = 0; n <= r; n += 1) {
            let o = e.lowerBound + i * n,
              s = t(e.integrand, o);
            if (!Number.isFinite(s)) return null;
            let c = n === 0 || n === r ? 1 : n % 2 ? 4 : 2;
            a += c * s;
          }
          let s = (a * i) / 3;
          if (
            o !== null &&
            Math.abs(s - o) <= 1e-6 * Math.max(1, Math.abs(s), Math.abs(o))
          )
            return s;
          o = s;
        }
        return o;
      }),
      (ve = (e, n) => {
        let r = q(n),
          i = de(e, r.progress),
          a = Z(e),
          o = a.domainBreaks.some((e) => e === i) ? null : p(e.curve, i),
          s =
            r.progress > 0
              ? Y(
                  J(
                    e,
                    e.lowerBound,
                    i,
                    Math.max(2, Math.ceil(M * r.progress)),
                    a.domainBreaks,
                  ),
                )
              : [],
          c = o ? t(e.integrand, i) : null,
          l = o ? ge(e, i) : null,
          u = l ? Math.hypot(...l) : null;
        return {
          accumulated: _e(e, i, a.domainBreaks),
          integrand: c != null && Number.isFinite(c) ? c : null,
          parameter: i,
          point: o,
          speed: u,
          scene: {
            kind: `three`,
            extent: 2.35,
            camera: [-1.23, 2.03, 7.89],
            upAxis: `z`,
            curtains: s.map((e) => ({
              upper: e.map(({ point: e }) => Q(e, a)),
              lower: e.map(({ point: e }) => $(e, a)),
              role: `primary`,
              opacity: 0.24,
            })),
            lines: [
              ...a.reference.flatMap((e) => [
                {
                  points: e.map(({ point: e }) => Q(e, a)),
                  role: `secondary`,
                  opacity: 0.3,
                  width: 1.8,
                },
                {
                  points: e.map(({ point: e }) => $(e, a)),
                  role: `neutral`,
                  opacity: 0.22,
                  width: 1.2,
                },
              ]),
              ...s.flatMap((e) => [
                {
                  points: e.map(({ point: e }) => Q(e, a)),
                  role: `primary`,
                  opacity: 0.96,
                  width: 2.8,
                },
                {
                  points: e.map(({ point: e }) => $(e, a)),
                  role: `secondary`,
                  opacity: 0.7,
                  width: 1.7,
                },
              ]),
              ...(o
                ? [
                    {
                      points: [$(o, a), Q(o, a)],
                      role: `accent`,
                      opacity: 0.86,
                      width: 1.8,
                    },
                  ]
                : []),
            ],
            points: o
              ? [
                  {
                    point: Q(o, a),
                    role: `accent`,
                    radius: 0,
                    label: `${e.curve.functionName}(${e.curve.parameter})`,
                  },
                ]
              : [],
          },
        };
      }),
      (ye =
        /(?<name>(?:\\(?:mathbf|vec|boldsymbol|operatorname)\s*\{\s*[a-z][a-z0-9_]*\s*\}|\\(?:mathbf|vec|boldsymbol)\s+[a-z][a-z0-9_]*|[a-z][a-z0-9_]*))\s*\(\s*(?<variables>[xyz](?:\s*,\s*[xyz]){1,2})\s*\)\s*=/gi));
  }))();
}
export { K as a, be as i, ve as n, q as o, ue as r, ce as t };
//# sourceMappingURL=model-cd6f9ed22dd2.js.map
