import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t,
  n,
  r,
  i,
  a,
  o,
  s,
  c,
  l,
  u,
  d,
  f,
  p,
  m,
  h,
  g,
  _,
  v,
  y,
  b,
  x,
  S,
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
  J,
  Y,
  X,
  Z,
  Q,
  $,
  ee,
  te;
function ne() {
  return (ne = e(() => {
    ((t = (e) => {
      if (e == null) throw Error(`Unexpected null or undefined value`);
      return e;
    }),
      (n = new Set([
        `arccos`,
        `arcsin`,
        `arctan`,
        `sin`,
        `cos`,
        `sinh`,
        `cosh`,
        `tan`,
        `tanh`,
        `ln`,
        `log`,
        `sqrt`,
        `abs`,
        `exp`,
        `neg`,
        `sigmoid`,
        `relu`,
      ])),
      (r = new Set(
        `alpha.beta.gamma.delta.epsilon.varepsilon.zeta.eta.theta.vartheta.iota.kappa.lambda.mu.nu.xi.rho.varrho.sigma.varsigma.tau.upsilon.phi.varphi.chi.psi.omega`.split(
          `.`,
        ),
      )),
      (i = new Set([`pi`, ...Array.from(r)])),
      (a = /^[a-z][a-z0-9_]*\([^)]*\)$/i),
      (o = /^([a-z][a-z0-9_]*)\(x\)$/i),
      (s = new Set([
        ...n,
        ...i,
        `cbrt`,
        `cot`,
        `csc`,
        `e`,
        `floor`,
        `o`,
        `sec`,
        `sgn`,
        `x`,
      ])),
      (c = Array.from(n).sort((e, t) => t.length - e.length)),
      (l = Array.from(i).sort((e, t) => t.length - e.length)),
      (u = 5e3),
      (d = /(^|[^a-zA-Z0-9_])(?:f|g|h|y)\s*\(/i),
      (f = (e) => {
        let t = e.trim();
        return (t.startsWith(`\\(`) && t.endsWith(`\\)`)) ||
          (t.startsWith(`\\[`) && t.endsWith(`\\]`))
          ? t.slice(2, -2).trim()
          : t.startsWith(`$`) && t.endsWith(`$`)
            ? t.slice(1, -1).trim()
            : t;
      }),
      (p = (e) => {
        let t = e.trim(),
          n = t.match(/^\\boxed\{(?<inner>.*)\}$/);
        return n?.groups?.inner ? n.groups.inner.trim() : t;
      }),
      (m = (e) =>
        e
          .replace(/\\(?:,|;|:|!| )/g, ``)
          .replace(/\\(?:quad|qquad)(?![a-zA-Z])/g, ``)
          .replace(/\\left(?![a-zA-Z])\s*/g, ``)
          .replace(/\\right(?![a-zA-Z])\s*/g, ``)),
      (h = (e) => {
        let t = e.trim();
        for (; t.startsWith(`{`) && t.endsWith(`}`); )
          t = t.slice(1, -1).trim();
        return t;
      }),
      (g = (e) => m(h(e)).replace(/\s+/g, ``)),
      (_ = (e) => {
        let t = e.match(o);
        if (!t) return !1;
        let n = t[1]?.toLowerCase();
        return n != null && !s.has(n);
      }),
      (v = (e) => e === `y` || _(e)),
      (y = (e) => a.test(e) && !v(e)),
      (b = (e) => {
        let t = [];
        for (let n = 0; n < e.length; n += 1)
          e[n] === `=` && e[n - 1] !== `\\` && t.push(n);
        return t;
      }),
      (x = (e) => {
        let t = f(e),
          n = b(t);
        if (n.length !== 1) return e;
        let r = n[0],
          i = t.slice(0, r).trim(),
          a = t.slice(r + 1).trim();
        if (!a) return e;
        let o = g(i).toLowerCase();
        return v(o) ? a : e;
      }),
      (S = (e, t, n, r) => {
        if (e[t] !== n) return null;
        let i = 0,
          a = t;
        for (; a < e.length; a += 1)
          if (e[a] === n) i += 1;
          else if (e[a] === r && (--i, i === 0))
            return { content: e.slice(t + 1, a), endIndex: a };
        return null;
      }),
      (C = (e, t) => S(e, t, `{`, `}`)),
      (w = (e, t) => S(e, t, `(`, `)`)),
      (T = (e, t) => {
        let n = t;
        for (
          (e[n] === `+` || e[n] === `-`) && (n += 1);
          n < e.length && /[0-9a-zA-Z.]/.test(e[n]);

        )
          n += 1;
        if (n === t) return null;
        if (n === t + 1) {
          let n = e[t];
          if (n === `+` || n === `-`) return null;
        }
        return { content: e.slice(t, n), endIndex: n - 1 };
      }),
      (E = (e) => {
        let t = ``,
          n = 0;
        for (; n < e.length; ) {
          if (!e.startsWith(`\\log`, n)) {
            ((t += e[n]), (n += 1));
            continue;
          }
          let r = n,
            i = n + 4;
          for (; e[i] === ` `; ) i += 1;
          if (e[i] !== `_`) {
            ((t += e.slice(r, i)), (n = i));
            continue;
          }
          for (i += 1; e[i] === ` `; ) i += 1;
          let a = C(e, i) ?? w(e, i) ?? T(e, i);
          if (!a) {
            ((t += `\\log`), (n = r + 4));
            continue;
          }
          for (i = a.endIndex + 1; e[i] === ` `; ) i += 1;
          let o = C(e, i) ?? w(e, i);
          if (!o) {
            let t = e[i];
            t && /[0-9a-zA-Z.]/.test(t) && (o = T(e, i));
          }
          if (!o) {
            ((t += `\\log`), (n = r + 4));
            continue;
          }
          let s = a.content.trim(),
            c = o.content.trim();
          ((t += `(ln(${c})/ln(${s}))`), (n = o.endIndex + 1));
        }
        return t;
      }),
      (D = (e) => {
        let t = ``,
          n = 0;
        for (; n < e.length; ) {
          if (e.startsWith(`\\tfrac`, n) || e.startsWith(`\\frac`, n)) {
            let r = e.startsWith(`\\tfrac`, n) ? `\\tfrac` : `\\frac`;
            for (n += r.length; e[n] === ` `; ) n += 1;
            let i = C(e, n);
            if (!i) {
              t += r;
              continue;
            }
            for (n = i.endIndex + 1; e[n] === ` `; ) n += 1;
            let a = C(e, n);
            if (!a) {
              t += `(${i.content})`;
              continue;
            }
            ((n = a.endIndex + 1), (t += `(${i.content})/(${a.content})`));
            continue;
          }
          ((t += e[n]), (n += 1));
        }
        return t;
      }),
      (O = (e) => {
        let t = ``,
          n = 0;
        for (; n < e.length; ) {
          let r = e[n + 5];
          if (e.startsWith(`\\sqrt`, n) && (r == null || !/[a-zA-Z]/.test(r))) {
            for (n += 5; e[n] === ` `; ) n += 1;
            let r = C(e, n);
            if (!r) {
              t += `sqrt`;
              continue;
            }
            ((n = r.endIndex + 1), (t += `sqrt(${r.content})`));
            continue;
          }
          ((t += e[n]), (n += 1));
        }
        return t;
      }),
      (k = (e) => {
        if ((e.match(/\|/g) ?? []).length % 2 != 0) return e;
        let t = ``,
          n = !1;
        for (let r = 0; r < e.length; r += 1) {
          let i = e[r];
          if (i === `|`) {
            ((t += n ? `)` : `abs(`), (n = !n));
            continue;
          }
          t += i;
        }
        return t;
      }),
      (A = [`sinh`, `cosh`, `tanh`, `sin`, `cos`, `tan`, `sec`, `csc`, `cot`]),
      (j = { sin: `arcsin`, cos: `arccos`, tan: `arctan`, sec: `arcsec` }),
      (M = (e) => /[0-9a-zA-Z_.]/.test(e)),
      (N = (e, t) => {
        let n = e.slice(t).match(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)/);
        if (!n) return null;
        let r = n[0];
        return { content: r, endIndex: t + r.length - 1 };
      }),
      (P = (e, t) => {
        let n = t;
        for (
          (e[n] === `+` || e[n] === `-`) && (n += 1);
          n < e.length && M(e[n]);

        )
          n += 1;
        if (n === t) return null;
        if (n === t + 1) {
          let n = e[t];
          if (n === `+` || n === `-`) return null;
        }
        return { content: e.slice(t, n), endIndex: n - 1 };
      }),
      (F = (e) => {
        let t = ``,
          r = 0,
          a = (e) => e != null && /[a-zA-Z]/.test(e),
          o = (t) => {
            let n = t;
            for (; n > 0 && a(e[n - 1]); ) --n;
            return n;
          },
          s = (t) => {
            let n = t;
            for (; n < e.length && a(e[n]); ) n += 1;
            return n;
          };
        for (; r < e.length; ) {
          let c = A.find((t) => e.startsWith(t, r));
          if (!c) {
            ((t += e[r]), (r += 1));
            continue;
          }
          let l = e[r - 1];
          if (e[r + c.length] !== `^`) {
            ((t += e[r]), (r += 1));
            continue;
          }
          let u = r - 3;
          if (u >= 0 && e.slice(u, r + c.length).toLowerCase() === `arc${c}`) {
            ((t += e[r]), (r += 1));
            continue;
          }
          let d = a(l),
            f = d ? o(r) : r,
            p = s(r),
            m = e.slice(f, r).toLowerCase(),
            h = e.slice(f, p).toLowerCase(),
            g = r > f && (n.has(h) || i.has(h)),
            _ = m.length === 1 || i.has(m) || n.has(m);
          if (!(!d || (!g && _))) {
            ((t += e[r]), (r += 1));
            continue;
          }
          let v = r + c.length + 1;
          for (; e[v] === ` `; ) v += 1;
          let y = C(e, v) ?? N(e, v);
          if (!y) {
            ((t += e[r]), (r += 1));
            continue;
          }
          for (v = y.endIndex + 1; e[v] === ` `; ) v += 1;
          let b = C(e, v) ?? w(e, v) ?? P(e, v);
          if (!b) {
            ((t += e[r]), (r += 1));
            continue;
          }
          let x = y.content.trim(),
            S = b.content.trim();
          if (x === `-1`) {
            let e = j[c];
            if (!e) return ``;
            ((t += `${e}(${S})`), (r = b.endIndex + 1));
            continue;
          }
          ((t += `(${c}(${S}))^(${x})`), (r = b.endIndex + 1));
        }
        return t;
      }),
      (I = (e) => e.replace(/([a-zA-Z]+)_\{?([a-zA-Z0-9]+)\}?/g, `$1_$2`)),
      (L = (e) => {
        let t = p(f(e));
        if (((t = m(t)), /\\begin\s*\{|\\end\s*\{|\\cases\b/.test(t)))
          return ``;
        t = E(t);
        for (let e = 0; e < 10; e += 1) {
          let e = D(t);
          if (e === t || ((t = e), !/\\(?:tfrac|frac)/.test(t))) break;
        }
        if (/\\sqrt\s*\[/.test(t)) return ``;
        ((t = O(t)),
          (t = k(t)),
          (t = t.replace(/\\sigma\s*(?=\()/g, `sigmoid`)),
          (t = t.replace(
            /\\(?:operatorname|mathrm|text)\s*\{\s*relu\s*\}/gi,
            `relu`,
          )),
          (t = t
            .replace(/[−–—]/g, `-`)
            .replace(/[×·⋅]/g, `*`)
            .replace(/[÷]/g, `/`)
            .replace(/π/g, `pi`)),
          (t = t
            .replace(/\\arcsin(?![a-zA-Z])/g, `arcsin`)
            .replace(/\\arccos(?![a-zA-Z])/g, `arccos`)
            .replace(/\\arctan(?![a-zA-Z])/g, `arctan`)
            .replace(/\\sin\^\{-1\}/g, `arcsin`)
            .replace(/\\cos\^\{-1\}/g, `arccos`)
            .replace(/\\tan\^\{-1\}/g, `arctan`)
            .replace(/\\pi(?![a-zA-Z])/g, `pi`)
            .replace(/\\cdot(?![a-zA-Z])/g, `*`)
            .replace(/\\times(?![a-zA-Z])/g, `*`)
            .replace(/\\sinh(?![a-zA-Z])/g, `sinh`)
            .replace(/\\cosh(?![a-zA-Z])/g, `cosh`)
            .replace(/\\sin(?![a-zA-Z])/g, `sin`)
            .replace(/\\cos(?![a-zA-Z])/g, `cos`)
            .replace(/\\tanh(?![a-zA-Z])/g, `tanh`)
            .replace(/\\tan(?![a-zA-Z])/g, `tan`)
            .replace(/\\ln(?![a-zA-Z])/g, `ln`)
            .replace(/\\log(?![a-zA-Z])/g, `log`)),
          (t = t.replace(/\\exp(?![a-zA-Z])/g, `exp`)),
          (t = t
            .replace(/sin\^\{-1\}/g, `arcsin`)
            .replace(/cos\^\{-1\}/g, `arccos`)
            .replace(/tan\^\{-1\}/g, `arctan`)));
        for (let e of r)
          t = t.replace(new RegExp(String.raw`\\${e}(?![a-zA-Z])`, `g`), e);
        return (
          (t = I(t)),
          (t = F(t)),
          (t = t.replace(/{/g, `(`).replace(/}/g, `)`)),
          t
        );
      }),
      (R = (e) => {
        let t = L(e);
        if (!t.trim()) return null;
        let n = B(t);
        return n ? U(n) : null;
      }),
      (z = (e, t, n) =>
        e.map((e) =>
          e.type === `identifier` && e.value === t ? { ...e, value: n } : e,
        )),
      (B = (e, t) => {
        let r = t?.customFunctionNames,
          a = x(e),
          o = L(a);
        if (
          !o.trim() ||
          /\\[a-zA-Z]+/.test(o) ||
          (d.test(o) &&
            Array.from(o.matchAll(/([a-z][a-z0-9_]*)\s*\(/gi)).some(
              ([, e]) =>
                [`f`, `g`, `h`, `y`].includes(e.toLowerCase()) &&
                !r?.has(e.toLowerCase()),
            ))
        )
          return null;
        let s = [],
          f = (e) => e >= `0` && e <= `9`,
          p = (e) => (e >= `a` && e <= `z`) || (e >= `A` && e <= `Z`),
          m = (e) => {
            let t = e.toLowerCase();
            n.has(t) || r?.has(t)
              ? s.push({ type: `function`, value: t })
              : s.push({ type: `identifier`, value: t });
          },
          h = (e, t) => {
            let n = e.slice(t).match(/^(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?/);
            if (!n) return null;
            let r = n[0],
              i = Number(r);
            return Number.isFinite(i) ? { raw: r, num: i } : null;
          },
          g = 0,
          _ = 0;
        for (; _ < o.length; ) {
          if (s.length > u) return null;
          let e = o[_];
          if (
            e === ` ` ||
            e ===
              `
` ||
            e === `	` ||
            e === `\r`
          ) {
            _ += 1;
            continue;
          }
          if (e === `(` || e === `[` || e === `{`) {
            (s.push({ type: `paren`, value: `(` }), (g += 1), (_ += 1));
            continue;
          }
          if (e === `)` || e === `]` || e === `}`) {
            if ((--g, g < 0)) return null;
            (s.push({ type: `paren`, value: `)` }), (_ += 1));
            continue;
          }
          if (e === `_`) {
            let e = s[s.length - 1];
            if (e?.type === `identifier`) {
              let t = _ + 1;
              if (t < o.length) {
                let n = o[t],
                  r = t,
                  i = ``;
                if (f(n)) {
                  for (; r < o.length && f(o[r]); ) r += 1;
                  i = o.slice(t, r);
                } else if (p(n)) {
                  let e = o.slice(t).toLowerCase(),
                    a = l.find((t) => e.startsWith(t));
                  a
                    ? ((r = t + a.length), (i = a))
                    : ((r = t + 1), (i = n.toLowerCase()));
                }
                if (i) {
                  ((s[s.length - 1] = { ...e, value: `${e.value}_${i}` }),
                    (_ = r));
                  continue;
                }
              }
            }
            _ += 1;
            continue;
          }
          if (e === `+` || e === `-` || e === `*` || e === `/` || e === `^`) {
            (s.push({ type: `operator`, value: e }), (_ += 1));
            continue;
          }
          if (f(e) || (e === `.` && _ + 1 < o.length && f(o[_ + 1]))) {
            let e = h(o, _);
            if (!e) return null;
            (s.push({ type: `number`, value: e.num }), (_ += e.raw.length));
            continue;
          }
          if (p(e)) {
            let e = _ + 1;
            for (; e < o.length && p(o[e]); ) e += 1;
            let t = o.slice(_, e).toLowerCase();
            if (n.has(t) || r?.has(t) || i.has(t) || t.length === 1) {
              (m(t), (_ = e));
              continue;
            }
            let a = 0;
            for (; a < t.length; ) {
              let e = !1;
              for (let n of c)
                if (t.startsWith(n, a)) {
                  (s.push({ type: `function`, value: n }),
                    (a += n.length),
                    (e = !0));
                  break;
                }
              if (!e) {
                for (let n of l)
                  if (t.startsWith(n, a)) {
                    (s.push({ type: `identifier`, value: n }),
                      (a += n.length),
                      (e = !0));
                    break;
                  }
                e || (s.push({ type: `identifier`, value: t[a] }), (a += 1));
              }
            }
            _ = e;
            continue;
          }
          return null;
        }
        if (g !== 0) return null;
        let v = V(s);
        return H(v);
      }),
      (V = (e) => {
        let t = [],
          n = (e) =>
            e.type === `operator` && (e.value === `+` || e.value === `-`);
        for (let r = 0; r < e.length; r += 1) {
          let i = e[r];
          if ((t.push(i), i.type !== `function`)) continue;
          let a = e[r + 1];
          if (!a || (a.type === `paren` && a.value === `(`)) continue;
          t.push({ type: `paren`, value: `(` });
          let o = 0,
            s = !0,
            c = null,
            l = r + 1;
          for (; l < e.length; l += 1) {
            let i = e[l],
              a = c?.type === `function`;
            if (
              (o === 0 &&
                i.type === `operator` &&
                (i.value === `+` ||
                  i.value === `-` ||
                  i.value === `*` ||
                  i.value === `/`) &&
                l > r + 1) ||
              (o === 0 &&
                i.type === `paren` &&
                i.value === `(` &&
                l > r + 1 &&
                !s &&
                !a) ||
              (o === 0 && i.type === `paren` && i.value === `)`)
            )
              break;
            t.push(i);
            let u = o === 0;
            (i.type === `paren` && i.value === `(`
              ? (o += 1)
              : i.type === `paren` && i.value === `)` && --o,
              u && (s && !n(i) && (s = !1), (c = i)));
          }
          (t.push({ type: `paren`, value: `)` }), (r = l - 1));
        }
        return t;
      }),
      (H = (e) => {
        let t = [],
          n = (e) =>
            e.type === `number` ||
            e.type === `identifier` ||
            (e.type === `paren` && e.value === `)`),
          r = (e) =>
            e.type === `number` ||
            e.type === `identifier` ||
            e.type === `function` ||
            (e.type === `paren` && e.value === `(`);
        for (let i = 0; i < e.length; i += 1) {
          let a = e[i],
            o = t[t.length - 1];
          (o && n(o) && r(a) && t.push({ type: `operator`, value: `*` }),
            t.push(a));
        }
        return t;
      }),
      (U = (e) => {
        let n = [],
          r = [],
          i = (e) => {
            if (e.type !== `operator`) return 0;
            switch (e.value) {
              case `^`:
                return 4;
              case `*`:
              case `/`:
                return 3;
              case `+`:
              case `-`:
                return 2;
              default:
                return 0;
            }
          },
          a = (e) => e.type === `operator` && e.value === `^`,
          o = (e) =>
            e == null ||
            e.type === `operator` ||
            (e.type === `paren` && e.value === `(`) ||
            e.type === `function`,
          s = null;
        for (let c = 0; c < e.length; c += 1) {
          let l = e[c],
            u = e[c + 1] ?? null;
          if (l.type === `number` || l.type === `identifier`) {
            (n.push(l), (s = l));
            continue;
          }
          if (l.type === `function`) {
            (r.push(l), (s = l));
            continue;
          }
          if (l.type === `operator`) {
            if (l.value === `+` && o(s)) {
              s = l;
              continue;
            }
            if (l.value === `-` && o(s)) {
              (r.push({ type: `function`, value: `neg` }), (s = l));
              continue;
            }
            for (; r.length > 0; ) {
              let e = r[r.length - 1];
              if (e.type === `function`) {
                if (l.value === `^`) break;
                n.push(t(r.pop()));
                continue;
              }
              if (
                e.type === `operator` &&
                (i(e) > i(l) || (i(e) === i(l) && !a(l)))
              ) {
                n.push(t(r.pop()));
                continue;
              }
              break;
            }
            (r.push(l), (s = l));
            continue;
          }
          if (l.type === `paren` && l.value === `(`) {
            (r.push(l), (s = l));
            continue;
          }
          if (l.type === `paren` && l.value === `)`) {
            let e = !1;
            for (; r.length > 0; ) {
              let i = t(r.pop());
              if (i.type === `paren` && i.value === `(`) {
                e = !0;
                break;
              }
              n.push(i);
            }
            if (!e) return null;
            if (r.length > 0) {
              let e = r[r.length - 1],
                i = u?.type === `operator` && u.value === `^`,
                a = e.type === `function` && e.value === `neg` && i;
              e.type === `function` && !a && n.push(t(r.pop()));
            }
            s = l;
            continue;
          }
        }
        for (; r.length > 0; ) {
          let e = t(r.pop());
          if (e.type === `paren`) return null;
          n.push(e);
        }
        return n;
      }),
      (W = (e, t) => {
        let n = L(e),
          r = b(n);
        if (r.length !== 1) return null;
        let i = r[0],
          a = n.slice(0, i).trim(),
          o = g(a).toLowerCase();
        if (y(o)) return null;
        let s = n.slice(i + 1).trim();
        if (!s) return null;
        let c = B(s, t);
        return c ? U(c) : null;
      }),
      (G = /\\int(?![a-zA-Z])/),
      (K = `\\int`),
      (q =
        /(?:\\mathrm\s*\(\s*d\s*\)|\\mathrm\s*\{\s*d\s*\}|\\mathrm\s*d|d)\s*(?:\\([a-zA-Z]+)|([a-zA-Z]))\s*$/),
      (J =
        /^((?:\\mathrm\s*\(\s*d\s*\)|\\mathrm\s*\{\s*d\s*\}|\\mathrm\s*d|d)\s*(?:\\[a-zA-Z]+|[a-zA-Z]))\s*\/\s*(.+)$/),
      (Y = new Set([`e`, `pi`])),
      (X = (e) => {
        let t = e.trim().match(q);
        return !t || t.index !== 0
          ? null
          : ((t[1] ?? t[2])?.toLowerCase().trim() ?? null);
      }),
      (Z = (e, t) => {
        let n = w(e, 0) ?? C(e, 0);
        if (n && n.endIndex === e.length - 1) return !0;
        let r = t[t.length - 1];
        return (
          r?.type === `number` ||
          r?.type === `identifier` ||
          r?.type === `function` ||
          (r?.type === `operator` && r.value === `^`)
        );
      }),
      (Q = (e) => {
        let t = e.match(/^\\(?:dfrac|tfrac|frac)/)?.[0];
        if (t) {
          let n = t.length;
          for (; /\s/.test(e[n] ?? ``); ) n += 1;
          let r = C(e, n);
          if (!r) return null;
          let i = X(r.content);
          if (!i) return null;
          for (n = r.endIndex + 1; /\s/.test(e[n] ?? ``); ) n += 1;
          let a = C(e, n),
            o = a?.content.trim();
          return !a || !o || e.slice(a.endIndex + 1).trim() || !R(o)
            ? null
            : { integrandText: `\\frac{1}{${o}}`, variable: i };
        }
        let n = e.match(J),
          r = n?.[1],
          i = n?.[2]?.trim();
        if (!r || !i) return null;
        let a = X(r),
          o = R(i);
        return !a || !o || !Z(i, o)
          ? null
          : { integrandText: `\\frac{1}{${i}}`, variable: a };
      }),
      ($ = (e) => {
        let t = f(e);
        if (/[∮∬∭]/.test(t)) return null;
        let n = m(t.replaceAll(`∫`, `\\int`)),
          r = n.search(G);
        if (r === -1) return null;
        let i = b(n),
          a = n.slice(r).trim();
        if (i.length === 1) {
          let e = i[0];
          r < e && (a = n.slice(r, e).trim());
        }
        if (!a.startsWith(K)) return null;
        let o = 4,
          s = () => {
            for (; a[o] === ` `; ) o += 1;
            if (a.startsWith(`\\limits`, o)) {
              o += 7;
              return;
            }
            if (a.startsWith(`\\nolimits`, o)) {
              o += 9;
              return;
            }
          };
        s();
        let c = () => C(a, o) ?? w(a, o) ?? T(a, o),
          l = null,
          u = null;
        for (let e = 0; e < 2; e += 1) {
          for (; a[o] === ` `; ) o += 1;
          let e = a[o];
          if (e !== `_` && e !== `^`) break;
          for (o += 1; a[o] === ` `; ) o += 1;
          let t = c();
          if (!t) return null;
          (e === `_` && l == null && (l = t.content.trim()),
            e === `^` && u == null && (u = t.content.trim()),
            (o = t.endIndex + 1),
            s());
        }
        let d = a.slice(o).trim();
        if (!d || G.test(d)) return null;
        let p = d.match(q),
          h = p ? null : Q(d),
          g =
            p?.[1]?.toLowerCase().trim() ??
            p?.[2]?.toLowerCase().trim() ??
            h?.variable ??
            `x`,
          _ = p ? d.slice(0, p.index).trim() : (h?.integrandText ?? d);
        if (!_) return null;
        let v = R(_);
        if (!v) return null;
        let y = g.toLowerCase();
        if (
          v.some(
            (e) => e.type === `identifier` && e.value !== y && !Y.has(e.value),
          )
        )
          return null;
        let x = y === `x` ? v : z(v, y, `x`),
          S = l ? R(l) : null,
          E = u ? R(u) : null;
        return (l && !S) || (u && !E)
          ? null
          : { integrand: x, lowerBound: S, upperBound: E, variable: y };
      }),
      (ee = new Set([`x`, `e`, `pi`])),
      (te = (e) => {
        let t = new Set(),
          n = [];
        for (let r of e)
          r.type !== `identifier` ||
            ee.has(r.value) ||
            t.has(r.value) ||
            (t.add(r.value), n.push(r.value));
        return n;
      }));
  }))();
}
export { $ as i, ne as n, W as r, te as t };
//# sourceMappingURL=tokenize-math-block-92dba400da42.js.map
