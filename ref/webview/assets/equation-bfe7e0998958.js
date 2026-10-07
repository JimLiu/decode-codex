import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { n as t, r as n, s as r } from "./build-graph-data-26a534f8bbfd.js";
import { n as i, r as a } from "./tokenize-math-block-92dba400da42.js";
import { i as o, r as s } from "./x-like-435c693d8722.js";
import { a as c, c as l, u } from "./classify-ada82896e961.js";
var d, f, p, m, h;
function g() {
  return (g = e(() => {
    ((d = (e) =>
      e
        .replace(/\\left\s*\\(?:lbrace|\{)/g, `{`)
        .replace(/\\right\s*\\(?:rbrace|\})/g, `}`)
        .replace(/\\([{}])/g, `$1`)),
      (f = /[<>≤≥]|\\(?:lt|gt|leqslant|leq|le|geqslant|geq|ge)(?![a-zA-Z])/),
      (p = (e) => {
        let t = e.match(
          /^\s*(?:y|[a-z][a-z0-9_]*\s*\(\s*x\s*\))\s*=\s*\\begin\s*\{\s*cases\s*\}([\s\S]*?)\\end\s*\{\s*cases\s*\}\s*$/i,
        );
        if (!t) return null;
        let n = t[1]
          .split(/\\\\(?:\[[^\]]*\])?\s*|\r?\n/)
          .map((e) => e.trim())
          .filter(Boolean)
          .map((e) => {
            let [t, n, ...r] = e.split(`&`),
              i = n
                ?.trim()
                .replace(/^(?:\\text\s*\{\s*(?:if|for)\s*\}|if|for)\s*/i, ``);
            return t?.trim() && i && r.length === 0 && f.test(i)
              ? `y=${t.trim().replace(/,$/, ``)}{${i}}`
              : null;
          });
        return n.length > 0 && n.every((e) => e !== null) ? n : null;
      }),
      (m = (e) => {
        let t = d(e),
          n = [],
          r = t.trimEnd().length;
        for (; t[r - 1] === `}`; ) {
          let e = 0,
            i = r - 1;
          for (; i >= 0; --i)
            if (t[i] === `}`) e += 1;
            else if (t[i] === `{` && (--e, e === 0)) break;
          if (i < 0 || !f.test(t.slice(i, r))) break;
          for (
            n.push({ end: r, start: i }), r = i;
            r > 0 && /\s/.test(t[r - 1]);

          )
            --r;
        }
        if (n.length === 0) return e;
        let i = t;
        for (let e of n) {
          let t = i.slice(e.start + 1, e.end - 1).trimStart();
          i = `${i.slice(0, e.start)}\\left\\lbrace ${t}\\right\\rbrace${i.slice(e.end)}`;
        }
        return i;
      }),
      (h = (e) => {
        let t = d(e),
          n = [],
          r = [],
          i = { "(": `)`, "[": `]`, "{": `}` },
          a = 0;
        for (let e = 0; e < t.length; e += 1) {
          let o = t[e];
          if (o in i) r.push(o);
          else if ([`)`, `]`, `}`].includes(o)) {
            let e = r.pop();
            if (!e || i[e] !== o) return null;
          } else
            o === `,` &&
              t[e - 1] !== `\\` &&
              r.length === 0 &&
              (n.push(t.slice(a, e).trim()), (a = e + 1));
        }
        return (
          n.push(t.slice(a).trim()),
          r.length === 0 && n.every(Boolean) ? n : null
        );
      }));
  }))();
}
var ee,
  te,
  _,
  v,
  y,
  b,
  ne,
  re,
  x,
  ie,
  ae,
  oe,
  se,
  ce,
  le,
  ue,
  de,
  fe,
  pe,
  S,
  me,
  he,
  C,
  ge,
  _e,
  ve,
  w,
  ye,
  be,
  T,
  E,
  D,
  O,
  xe,
  k,
  A,
  j,
  M,
  Se,
  N,
  Ce,
  P,
  we,
  Te,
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
  Ee,
  Y,
  De,
  Oe,
  ke,
  X,
  Ae,
  je,
  Z,
  Q,
  $;
function Me() {
  return (Me = e(() => {
    (i(),
      r(),
      c(),
      s(),
      g(),
      (ee = new Set([`x`, `y`])),
      (te = new Set([`x`, `y`, `z`])),
      (_ = (e) => (e === `2d` ? ee : te)),
      (v = `cbrt`),
      (y = [
        `arcsec`,
        `asinh`,
        `ceil`,
        `cot`,
        `csc`,
        `floor`,
        `round`,
        `sec`,
        `sech`,
        `sgn`,
      ]),
      (b = new Set([...y, v])),
      (ne = y.join(`|`)),
      (re = y.filter((e) => e !== `floor`).join(`|`)),
      (x = new Set([`sin`, `cos`, `tan`, `sec`, `csc`, `cot`])),
      (ie = /^(?<name>[a-z][a-z0-9_]*)\s*\(\s*x\s*\)$/i),
      (ae = new RegExp(
        String.raw`\\(?:operatorname|mathrm)\s*\{\s*(${ne})\s*\}`,
        `gi`,
      )),
      (oe = new RegExp(String.raw`\\(${re})(?![a-zA-Z])`, `gi`)),
      (se = /\\lfloor((?:(?!\\lfloor|\\rfloor)[\s\S])+?)\\rfloor/g),
      (ce = /\\lceil((?:(?!\\lceil|\\rceil)[\s\S])+?)\\rceil/g),
      (le = /⌈([^⌈⌉]+)⌉/g),
      (ue = /\\sqrt\s*\[\s*3\s*\]\s*\{((?:[^{}]|\{[^{}]*\})+)\}/g),
      (de = /(?<![a-zA-Z0-9_])cbrt(?![a-zA-Z0-9_])/i),
      (fe = new RegExp(
        String.raw`(?<![a-zA-Z_])(?:${y.filter((e) => !x.has(e)).join(`|`)})\s*\^`,
        `i`,
      )),
      (pe = (e) => e.some((e) => e.type === `function` && x.has(e.value))),
      (S = (e) =>
        e.kind === `compound-2d-inequality` ||
        e.kind === `compound-3d-inequality`
          ? e.comparisons.flatMap(S)
          : e.kind === `explicit-2d` || e.kind === `explicit-3d`
            ? [e.expression]
            : [e.left, e.right]),
      (me = (e) => S(e).some(pe)),
      (he = (e) =>
        e
          .replace(/\\(?:leqslant|leq)(?![a-z])\s*/gi, `<=`)
          .replace(/\\(?:geqslant|geq)(?![a-z])\s*/gi, `>=`)
          .replace(/\\le(?![a-z])\s*/gi, `<=`)
          .replace(/\\ge(?![a-z])\s*/gi, `>=`)
          .replace(/\\lt(?![a-z])\s*/gi, `<`)
          .replace(/\\gt(?![a-z])\s*/gi, `>`)
          .replaceAll(`≤`, `<=`)
          .replaceAll(`≥`, `>=`)),
      (C = (e) => {
        let t = he(e),
          n = [],
          r = [],
          i = 0,
          a = 0;
        for (let e = 0; e < t.length; e += 1) {
          let o = t[e];
          if (o === `(` || o === `{` || o === `[`) {
            a += 1;
            continue;
          }
          if (o === `)` || o === `}` || o === `]`) {
            if ((--a, a < 0)) return null;
            continue;
          }
          if (a === 0 && o !== `\\` && t[e - 1] !== `\\`) {
            if (o === `<` || o === `>`) {
              let a = t[e + 1] === `=`;
              (n.push(t.slice(i, e).trim()),
                r.push(`${o}${a ? `=` : ``}`),
                a && (e += 1),
                (i = e + 1));
              continue;
            }
            o === `=` &&
              (n.push(t.slice(i, e).trim()), r.push(`=`), (i = e + 1));
          }
        }
        return (
          n.push(t.slice(i).trim()),
          a === 0 &&
          r.length > 0 &&
          n.length === r.length + 1 &&
          n.every(Boolean)
            ? { expressions: n, relations: r }
            : null
        );
      }),
      (ge = (e) => {
        let t = C(e);
        return !t || t.relations.length !== 1
          ? null
          : {
              left: t.expressions[0],
              relation: t.relations[0],
              right: t.expressions[1],
            };
      }),
      (_e = (e) => ge(e)),
      (ve = (e) => {
        let t = 0;
        for (let n of e) {
          if (n.type === `number` || n.type === `identifier`) {
            t += 1;
            continue;
          }
          if (n.type === `operator`) {
            if (t < 2) return !1;
            --t;
            continue;
          }
          if (n.type === `function`) {
            if (t < 1) return !1;
            continue;
          }
          return !1;
        }
        return t === 1;
      }),
      (w = (e, t) => {
        if (e[t] === `{`) {
          let n = 0;
          for (let r = t; r < e.length; r += 1)
            if ((e[r] === `{` && (n += 1), e[r] === `}` && --n, n === 0))
              return { content: e.slice(t + 1, r), endIndex: r };
          return null;
        }
        let n = e.slice(t).match(/^(?:\\[a-zA-Z]+|[a-zA-Z0-9])/);
        return n ? { content: n[0], endIndex: t + n[0].length - 1 } : null;
      }),
      (ye = (e) => {
        if (!/\\(?:dfrac|tfrac|frac)/.test(e)) return e;
        let t = e;
        for (let e = 0; e < 10; e += 1) {
          let e = ``,
            n = 0;
          for (; n < t.length; ) {
            let r = [`\\dfrac`, `\\tfrac`, `\\frac`].find((e) =>
              t.startsWith(e, n),
            );
            if (!r) {
              ((e += t[n]), (n += 1));
              continue;
            }
            for (n += r.length; t[n] === ` `; ) n += 1;
            let i = w(t, n);
            if (!i) {
              e += r;
              continue;
            }
            for (n = i.endIndex + 1; t[n] === ` `; ) n += 1;
            let a = w(t, n);
            if (!a) {
              e += `(${i.content})`;
              continue;
            }
            ((n = a.endIndex + 1), (e += `(${i.content})/(${a.content})`));
          }
          if (e === t || ((t = e), !/\\(?:dfrac|tfrac|frac)/.test(t))) break;
        }
        return t;
      }),
      (be = (e) => {
        let t = e
          .replace(/\\(?:left|right)(?![a-zA-Z])\s*/g, ``)
          .replace(/\\(?:operatorname|mathrm)\s*\{\s*cosec\s*\}/gi, `csc`)
          .replace(/(?<![a-zA-Z0-9_])\\?cosec(?![a-zA-Z0-9_])/gi, `csc`)
          .replace(ae, `$1`)
          .replace(oe, `$1`);
        for (let e = 0; e < 10; e += 1) {
          let e = t
            .replace(se, `floor($1)`)
            .replace(ce, `ceil($1)`)
            .replace(le, `ceil($1)`);
          if (e === t) break;
          t = e;
        }
        return t.replace(ue, `cbrt($1)`);
      }),
      (T = (e, t) => {
        if (de.test(e)) return null;
        let n = be(ye(e));
        if (fe.test(n)) return null;
        let r = a(`y=${n}`, {
          ...t,
          customFunctionNames: new Set([
            ...(t?.customFunctionNames ?? []),
            ...b,
          ]),
        });
        return r && ve(r) ? o(r) : null;
      }),
      (E = (e) =>
        e
          .replace(/\\(?:left|right)(?![a-zA-Z])\s*/g, ``)
          .replace(/\s+/g, ``)
          .toLowerCase()),
      (D = (e, t) => e.some((e) => e.type === `identifier` && e.value === t)),
      (O = (e) => e?.kind === `explicit-2d` || e?.kind === `implicit-2d`),
      (xe = (e) => e?.kind === `explicit-3d` || e?.kind === `implicit-3d`),
      (k = (e) => {
        switch (e) {
          case `<`:
            return `>`;
          case `<=`:
            return `>=`;
          case `>`:
            return `<`;
          case `>=`:
            return `<=`;
          case `=`:
            return `=`;
        }
      }),
      (A = (e) => e !== `=`),
      (j = (e) => e.kind === `compound-2d-inequality`),
      (M = (e) => e.kind === `compound-3d-inequality`),
      (Se = (e, t) => {
        switch (t) {
          case `<`:
            return e < 0;
          case `<=`:
            return e <= 0;
          case `>`:
            return e > 0;
          case `>=`:
            return e >= 0;
          case `=`:
            return e === 0;
        }
      }),
      (N = (e, ...t) => {
        let n = [],
          r = new Set(),
          i = new Set([`e`, `pi`, ..._(e)]);
        for (let e of t)
          for (let t of e)
            t.type !== `identifier` ||
              i.has(t.value) ||
              r.has(t.value) ||
              (r.add(t.value), n.push(t.value));
        return n;
      }),
      (Ce = (e, t) => {
        let n = t?.dimension ?? `3d`,
          r = T(e, t);
        return !r || [..._(n)].some((e) => D(r, e))
          ? null
          : { identifiers: N(n, r), tokens: r };
      }),
      (P = (e, t) => {
        let n = t?.dimension ?? `3d`,
          r = E(e.left),
          i = E(e.right),
          a = r.match(ie)?.groups?.name;
        if (a && b.has(a)) return null;
        if (n === `3d` && (r === `z` || i === `z`)) {
          let i = T(r === `z` ? e.right : e.left, t);
          return !i || D(i, `z`)
            ? null
            : {
                kind: `explicit-3d`,
                expression: i,
                identifiers: N(n, i),
                relation: r === `z` ? e.relation : k(e.relation),
              };
        }
        if (r === `y` || (e.relation === `=` && a != null)) {
          let i = T(e.right, t);
          if (!i || (n === `3d` && D(i, `z`))) return null;
          if (!D(i, `y`))
            return {
              kind: `explicit-2d`,
              expression: i,
              identifiers: N(n, i),
              relation: e.relation,
            };
          if (r !== `y`) return null;
        }
        if (i === `y`) {
          let r = T(e.left, t);
          if (!r || (n === `3d` && D(r, `z`))) return null;
          if (!D(r, `y`))
            return {
              kind: `explicit-2d`,
              expression: r,
              identifiers: N(n, r),
              relation: k(e.relation),
            };
        }
        let o = T(e.left, t),
          s = T(e.right, t);
        return !o || !s
          ? null
          : n === `3d` && (D(o, `z`) || D(s, `z`))
            ? {
                kind: `implicit-3d`,
                left: o,
                right: s,
                identifiers: N(n, o, s),
                relation: e.relation,
              }
            : {
                kind: `implicit-2d`,
                left: o,
                right: s,
                identifiers: N(n, o, s),
                relation: e.relation,
              };
      }),
      (we = (e) =>
        e.kind === `explicit-2d`
          ? {
              kind: `implicit-3d`,
              left: [{ type: `identifier`, value: `y` }],
              right: e.expression,
              identifiers: e.identifiers,
              relation: e.relation,
            }
          : { ...e, kind: `implicit-3d` }),
      (Te = (e, t) => {
        let n = t?.dimension ?? `3d`,
          r = C(e);
        if (!r || r.relations.length !== 2 || r.relations.some((e) => !A(e)))
          return null;
        let i = r.relations.map((e, n) =>
            P(
              {
                left: r.expressions[n],
                relation: e,
                right: r.expressions[n + 1],
              },
              t,
            ),
          ),
          a = (e) =>
            e.kind === `explicit-2d` || e.kind === `explicit-3d`
              ? [e.expression]
              : [e.left, e.right];
        if (i.every(O)) {
          let e = i;
          return {
            kind: `compound-2d-inequality`,
            comparisons: e,
            identifiers: N(n, ...e.flatMap(a)),
            relation: r.relations[0],
          };
        }
        let o = i.map((e) => (xe(e) ? e : O(e) ? we(e) : null));
        if (o.every((e) => e != null)) {
          let e = o;
          return {
            kind: `compound-3d-inequality`,
            comparisons: e,
            identifiers: N(n, ...e.flatMap(a)),
            relation: r.relations[0],
          };
        }
        return null;
      }),
      (F = (e, t) => {
        let n = Te(e, t);
        if (n) return n;
        let r = _e(e);
        return r ? P(r, t) : null;
      }),
      (I = (e) =>
        e == null
          ? [{ type: `number`, value: 0 }]
          : typeof e == `number`
            ? [{ type: `number`, value: e }]
            : e),
      (L = (e) => e == null || e === 0),
      (R = (e) =>
        e == null
          ? null
          : typeof e == `number`
            ? -e
            : [...e, { type: `function`, value: `neg` }]),
      (z = (e, t, n) => {
        if ((n === `+` || n === `-`) && L(t)) return e;
        if ((n === `+` || n === `-`) && L(e)) return n === `+` ? t : R(t);
        if (n === `*` && (e == null || t == null)) return null;
        if (n === `*` && e === 1) return t;
        if ((n === `*` || n === `/`) && t === 1) return e;
        if (!(n === `/` && L(t))) {
          if (n === `/` && e == null) return null;
          if (n === `/` && e === 0 && typeof t == `number`) return 0;
          if (typeof e == `number` && typeof t == `number`) {
            if (n === `/`)
              return [...I(e), ...I(t), { type: `operator`, value: n }];
            let r = n === `+` ? e + t : n === `-` ? e - t : e * t;
            return Number.isFinite(r) ? r : void 0;
          }
          return [...I(e), ...I(t), { type: `operator`, value: n }];
        }
      }),
      (B = (e) => [e, null, null]),
      (V = (e, t, n) => {
        let r = z(e[0], t[0], n),
          i = z(e[1], t[1], n),
          a = z(e[2], t[2], n);
        return r !== void 0 && i !== void 0 && a !== void 0 ? [r, i, a] : null;
      }),
      (H = (e, t) => {
        let n = t(e[0]),
          r = t(e[1]),
          i = t(e[2]);
        return n !== void 0 && r !== void 0 && i !== void 0 ? [n, r, i] : null;
      }),
      (U = (e, t) => {
        let n = [null, null, null];
        for (let r = 0; r <= 2; r += 1)
          for (let i = 0; i <= 2; i += 1) {
            let a = z(e[r], t[i], `*`);
            if (a === void 0) return null;
            let o = r + i;
            if (o > 2) {
              if (!L(a)) return null;
              continue;
            }
            let s = z(n[o], a, `+`);
            if (s === void 0) return null;
            n[o] = s;
          }
        return n;
      }),
      (W = (e) => (L(e[1]) && L(e[2]) ? (e[0] ?? 0) : void 0)),
      (G = (e, t, r) => {
        switch (e) {
          case `arcsec`:
            return Math.acos(1 / t);
          case `asinh`:
            return Math.asinh(t);
          case `ceil`:
            return Math.ceil(t);
          case `sec`:
            return n(1, Math.cos(t));
          case `csc`:
            return n(1, Math.sin(t));
          case `cot`:
            return n(Math.cos(t), Math.sin(t));
          case `floor`:
            return Math.floor(t);
          case `round`:
            return Math.round(t);
          case `sech`:
            return 1 / Math.cosh(t);
          case `sgn`:
            return Math.sign(t);
          case v:
            return Math.cbrt(t);
          default:
            return r?.(e, t) ?? NaN;
        }
      }),
      (K = (e, t) => {
        let n = [];
        for (let r of e) {
          if (r.type === `number`) {
            n.push(B(r.value));
            continue;
          }
          if (r.type === `identifier`) {
            n.push(r.value === t ? [null, 1, null] : B([r]));
            continue;
          }
          if (r.type === `function`) {
            let e = n.pop();
            if (!e) return null;
            if (r.value === `neg`) {
              let t = H(e, R);
              if (!t) return null;
              n.push(t);
              continue;
            }
            let t = W(e);
            if (t === void 0) return null;
            n.push(B([...I(t), r]));
            continue;
          }
          if (r.type !== `operator`) return null;
          let e = n.pop(),
            i = n.pop();
          if (!i || !e) return null;
          let a = null;
          if (r.value === `+` || r.value === `-`) a = V(i, e, r.value);
          else if (r.value === `*`) a = U(i, e);
          else if (r.value === `/`) {
            let t = W(e);
            t !== void 0 && (a = H(i, (e) => z(e, t, `/`)));
          } else if (r.value === `^`) {
            let t = W(i),
              n = W(e);
            if (t !== void 0 && n !== void 0) {
              let e =
                typeof t == `number` && typeof n == `number`
                  ? t ** +n
                  : [...I(t), ...I(n), r];
              (typeof e != `number` || Number.isFinite(e)) && (a = B(e));
            } else
              n === 0
                ? (a = B(1))
                : n === 1
                  ? (a = i)
                  : n === 2 && (a = U(i, i));
          }
          if (!a) return null;
          n.push(a);
        }
        return n.length === 1 ? n[0] : null;
      }),
      (q = (e, n, r, i = `3d`) => {
        if (e == null) return 0;
        if (typeof e == `number`) return e;
        if (!e.some((e) => e.type === `identifier` && _(i).has(e.value)))
          return t(e, 0, n, (e, t) => G(e, t, r));
      }),
      (J = (e, t, n, r, i = `3d`) => {
        let a = q(e, n, r, i);
        return a === void 0 ? !L(e) && !L(t) : Number.isFinite(a) && a !== 0;
      }),
      (Ee = (e, { constants: t = {}, resolveFunction: n } = {}) => {
        if (
          e.kind === `compound-2d-inequality` ||
          e.kind === `compound-3d-inequality`
        )
          return { kind: `implicit` };
        if (e.kind === `explicit-2d`)
          return {
            kind: `explicit`,
            dependentVariable: `y`,
            expressions: [e.expression],
            relation: e.relation,
          };
        if (e.kind === `explicit-3d`)
          return {
            kind: `explicit`,
            dependentVariable: `z`,
            expressions: [e.expression],
            relation: e.relation,
          };
        let r = e.kind === `implicit-2d` ? `y` : `z`,
          i = e.kind === `implicit-2d` ? `2d` : `3d`,
          a = K(e.left, r),
          o = K(e.right, r),
          s = a && o ? V(a, o, `-`) : null;
        if (!s) return { kind: `implicit` };
        let [c, l, u] = s,
          d = q(l, t, n, i);
        if (L(u) && J(l, c, t, n, i) && (!A(e.relation) || d !== void 0)) {
          let t = z(R(c), l, `/`);
          return t === void 0
            ? { kind: `implicit` }
            : {
                kind: `explicit`,
                dependentVariable: r,
                expressions: [I(t)],
                relation: d != null && d < 0 ? k(e.relation) : e.relation,
              };
        }
        if (!L(l) || !J(u, c, t, n, i)) return { kind: `implicit` };
        let f = z(R(c), u, `/`);
        if (f === void 0) return { kind: `implicit` };
        let p = [...I(f), { type: `function`, value: `sqrt` }],
          m = q(f, t, n, i);
        return {
          kind: `explicit`,
          dependentVariable: r,
          mirroredRadicand: I(f),
          relation: e.relation,
          expressions:
            L(f) || m === 0
              ? [p]
              : [p, [...p, { type: `function`, value: `neg` }]],
        };
      }),
      (Y = (e) => {
        let t = {},
          n =
            /\\log\s*_\s*\{?\s*([a-z][a-z0-9_]*)|\^\s*\{?\s*-?\s*([a-z])|([a-z])\s*\^\s*\{?\s*-?\s*[xyz]/gi,
          r = e.flatMap((e) => {
            let t = p(e);
            return t
              ? t.map((e) => {
                  let t = 0;
                  for (let n = e.length - 1; n >= 0; --n)
                    if ((e[n] === `}` && (t += 1), e[n] === `{` && --t === 0))
                      return e.slice(0, n);
                  return e;
                })
              : [e];
          });
        for (let e of r) {
          let r = new Set(F(e)?.identifiers ?? []);
          for (let i of e.matchAll(n)) {
            let e = (i[1] ?? i[2] ?? i[3]).toLowerCase();
            r.has(e) && (t[e] = 2);
          }
        }
        return t;
      }),
      (De = (e) => {
        let t = u(e),
          n = l(t.match(/^\\boxed\{([\s\S]*)\}$/)?.[1] ?? t),
          r = p(n) ? [n] : h(n),
          i = r && r.length > 1 ? r : [n];
        return {
          constants: Y(i),
          nextColorIndex: i.length,
          parameterIdentifierOrder: null,
          rows: i.map((e, t) => ({
            colorIndex: t,
            content: e,
            id: `expression-${t + 1}`,
            kind: `expression`,
            visible: !0,
          })),
          surfaceRowIds: [],
        };
      }),
      (Oe = (e) =>
        e.flatMap((e) => {
          if (e.kind === `expression`) {
            let t = d(e.content).replace(
              /\\(?:left|right)(?![a-zA-Z])\s*/g,
              ``,
            );
            return t.trim() ? [t] : [];
          }
          let t = e.dimension === `2d` ? 2 : 3;
          return e.cells
            .filter((e) => e.length === t && e.every((e) => e.trim()))
            .map((e) => `(${e.join(`,`)})`);
        }).join(`
`)),
      (ke = (e, t) => {
        if (t.length !== 1) return null;
        let [n] = t;
        return n?.kind === `expression` && n.content !== e ? n.content : null;
      }),
      (X = ({
        constants: e,
        tokens: n,
        x: r,
        y: i,
        z: a,
        resolveFunction: o,
      }) =>
        t(
          n,
          r,
          {
            ...e,
            ...(i == null ? {} : { y: i }),
            ...(a == null ? {} : { z: a }),
          },
          (e, t) => G(e, t, o),
        )),
      (Ae = ({ constants: e, equation: t, x: n, y: r, resolveFunction: i }) =>
        X({ constants: e, tokens: t.left, x: n, y: r, resolveFunction: i }) -
        X({ constants: e, tokens: t.right, x: n, y: r, resolveFunction: i })),
      (je = (e) => {
        let n,
          r = {},
          i,
          a = (e, t) => G(e, t, i);
        return (o, s, c, l) => (
          n !== c && ((r = { ...c }), (n = c)),
          (r.y = s),
          (i = l),
          t(e.left, o, r, a) - t(e.right, o, r, a)
        );
      }),
      (Z = ({ constants: e, equation: t, x: n, y: r, resolveFunction: i }) =>
        t.kind === `compound-2d-inequality`
          ? NaN
          : t.kind === `explicit-2d`
            ? r -
              X({
                constants: e,
                tokens: t.expression,
                x: n,
                resolveFunction: i,
              })
            : Ae({
                constants: e,
                equation: t,
                x: n,
                y: r,
                resolveFunction: i,
              })),
      (Q = ({
        constants: e,
        equation: t,
        x: n,
        y: r,
        z: i,
        resolveFunction: a,
      }) => {
        if (
          t.kind === `compound-2d-inequality` ||
          t.kind === `compound-3d-inequality`
        )
          return t.comparisons.every((t) =>
            Q({
              constants: e,
              equation: t,
              resolveFunction: a,
              x: n,
              y: r,
              z: i,
            }),
          );
        let o =
          t.kind === `explicit-2d` || t.kind === `implicit-2d`
            ? Z({ constants: e, equation: t, resolveFunction: a, x: n, y: r })
            : i == null
              ? NaN
              : $({
                  constants: e,
                  equation: t,
                  resolveFunction: a,
                  x: n,
                  y: r,
                  z: i,
                });
        return Number.isFinite(o) && Se(o, t.relation);
      }),
      ($ = ({
        constants: e,
        equation: t,
        x: n,
        y: r,
        z: i,
        resolveFunction: a,
      }) =>
        t.kind === `compound-2d-inequality` ||
        t.kind === `compound-3d-inequality`
          ? Q({
              constants: e,
              equation: t,
              resolveFunction: a,
              x: n,
              y: r,
              z: i,
            })
            ? 0
            : NaN
          : t.kind === `explicit-2d` || t.kind === `implicit-2d`
            ? Z({ constants: e, equation: t, resolveFunction: a, x: n, y: r })
            : t.kind === `explicit-3d`
              ? i -
                X({
                  constants: e,
                  tokens: t.expression,
                  x: n,
                  y: r,
                  resolveFunction: a,
                })
              : X({
                  constants: e,
                  tokens: t.left,
                  x: n,
                  y: r,
                  z: i,
                  resolveFunction: a,
                }) -
                X({
                  constants: e,
                  tokens: t.right,
                  x: n,
                  y: r,
                  z: i,
                  resolveFunction: a,
                })));
  }))();
}
export {
  h as C,
  d as S,
  ke as _,
  X as a,
  p as b,
  Ee as c,
  j as d,
  M as f,
  T as g,
  F as h,
  $ as i,
  me as l,
  Ce as m,
  je as n,
  Q as o,
  A as p,
  Z as r,
  S as s,
  De as t,
  Me as u,
  Oe as v,
  g as x,
  m as y,
};
//# sourceMappingURL=equation-bfe7e0998958.js.map
