import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n;
function r() {
  return (r = e(() => {
    ((t =
      /^(\d{4}-\d{2}-\d{2})?[T ]?(?:(\d{2}):\d{2}(?::\d{2}(?:\.\d+)?)?)?(Z|[-+]\d{2}:\d{2})?$/i),
      (n = class e extends Date {
        #e = !1;
        #t = !1;
        #n = null;
        constructor(e) {
          let n = !0,
            r = !0,
            i = `Z`;
          if (typeof e == `string`) {
            let a = e.match(t);
            a
              ? (a[1] || ((n = !1), (e = `0000-01-01T${e}`)),
                (r = !!a[2]),
                r && e[10] === ` ` && (e = e.replace(` `, `T`)),
                a[2] && +a[2] > 23
                  ? (e = ``)
                  : ((i = a[3] || null),
                    (e = e.toUpperCase()),
                    !i && r && (e += `Z`)))
              : (e = ``);
          }
          (super(e),
            isNaN(this.getTime()) ||
              ((this.#e = n), (this.#t = r), (this.#n = i)));
        }
        isDateTime() {
          return this.#e && this.#t;
        }
        isLocal() {
          return !this.#e || !this.#t || !this.#n;
        }
        isDate() {
          return this.#e && !this.#t;
        }
        isTime() {
          return this.#t && !this.#e;
        }
        isValid() {
          return this.#e || this.#t;
        }
        toISOString() {
          let e = super.toISOString();
          if (this.isDate()) return e.slice(0, 10);
          if (this.isTime()) return e.slice(11, 23);
          if (this.#n === null) return e.slice(0, -1);
          if (this.#n === `Z`) return e;
          let t = this.#n.slice(1, 3) * 60 + +this.#n.slice(4, 6);
          return (
            (t = this.#n[0] === `-` ? t : -t),
            new Date(this.getTime() - t * 6e4).toISOString().slice(0, -1) +
              this.#n
          );
        }
        static wrapAsOffsetDateTime(t, n = `Z`) {
          let r = new e(t);
          return ((r.#n = n), r);
        }
        static wrapAsLocalDateTime(t) {
          let n = new e(t);
          return ((n.#n = null), n);
        }
        static wrapAsLocalDate(t) {
          let n = new e(t);
          return ((n.#t = !1), (n.#n = null), n);
        }
        static wrapAsLocalTime(t) {
          let n = new e(t);
          return ((n.#e = !1), (n.#n = null), n);
        }
      }));
  }))();
}
function i(e, t) {
  let n = e.slice(0, t).split(/\r\n|\n|\r/g);
  return [n.length, n.pop().length + 1];
}
function a(e, t, n) {
  let r = e.split(/\r\n|\n|\r/g),
    i = ``,
    a = (Math.log10(t + 1) | 0) + 1;
  for (let e = t - 1; e <= t + 1; e++) {
    let o = r[e - 1];
    o &&
      ((i += e.toString().padEnd(a, ` `)),
      (i += `:  `),
      (i += o),
      (i += `
`),
      e === t &&
        ((i += ` `.repeat(a + n + 2)),
        (i += `^
`)));
  }
  return i;
}
var o;
function s() {
  return (s = e(() => {
    o = class extends Error {
      line;
      column;
      codeblock;
      constructor(e, t) {
        let [n, r] = i(t.toml, t.ptr),
          o = a(t.toml, n, r);
        (super(`Invalid TOML document: ${e}\n\n${o}`, t),
          (this.line = n),
          (this.column = r),
          (this.codeblock = o));
      }
    };
  }))();
}
function c(e, t) {
  let n = e[t++],
    r = n,
    i = n === `'`,
    a = n === e[t] && n === e[t + 1];
  a &&
    (e[(t += 2)] ===
    `
`
      ? t++
      : e[t] === `\r` &&
        e[t + 1] ===
          `
` &&
        (t += 2));
  let s = ``,
    c = t,
    l = 0;
  for (let u = t; u < e.length; u++)
    if (
      ((n = e[u]),
      a &&
        (n ===
          `
` ||
          (n === `\r` &&
            e[u + 1] ===
              `
`)))
    )
      l &&= 3;
    else if ((n < ` ` && n !== `	`) || n === ``)
      throw new o(`control characters are not allowed in strings`, {
        toml: e,
        ptr: u,
      });
    else if (
      (!l || l === 3) &&
      n === r &&
      (!a || (e[u + 1] === r && e[u + 2] === r))
    )
      return (
        a && (e[u + 3] === r && u++, e[u + 3] === r && u++),
        [l ? s : s + e.slice(c, u), u + (a ? 3 : 1)]
      );
    else if (!l) !i && n === `\\` && ((s += e.slice(c, (c = u))), (l = 1));
    else if (l === 1) {
      if (n === `x` || n === `u` || n === `U`) {
        let t = 0,
          r = n === `x` ? 2 : n === `u` ? 4 : 8;
        for (let n = 0; n < r; n++, u++) {
          let n = e.charCodeAt(u + 1),
            r =
              n >= 48 && n <= 57
                ? n - 48
                : n >= 65 && n <= 70
                  ? n - 65 + 10
                  : n >= 97 && n <= 102
                    ? n - 97 + 10
                    : -1;
          if (r < 0)
            throw new o(`invalid non-hex character in unicode escape`, {
              toml: e,
              ptr: u + 1,
            });
          t = (t << 4) | r;
        }
        if (t < 0 || t > 1114111 || (t >= 55296 && t <= 57343))
          throw new o(`invalid unicode escape`, { toml: e, ptr: u });
        ((s += String.fromCodePoint(t)), (c = u + 1), (l = 0));
      } else if (n === ` ` || n === `	`) l = 2;
      else {
        if (n === `b`) s += `\b`;
        else if (n === `t`) s += `	`;
        else if (n === `n`)
          s += `
`;
        else if (n === `f`) s += `\f`;
        else if (n === `r`) s += `\r`;
        else if (n === `e`) s += `\x1B`;
        else if (n === `"`) s += `"`;
        else if (n === `\\`) s += `\\`;
        else throw new o(`unrecognized escape sequence`, { toml: e, ptr: u });
        ((c = u + 1), (l = 0));
      }
    } else if (n !== ` ` && n !== `	`) {
      if (l === 2)
        throw new o(
          `invalid escape: only line-ending whitespace may be escaped`,
          { toml: e, ptr: c },
        );
      ((l = +(!i && n === `\\`)), (c = u));
    }
  throw new o(`unfinished string`, { toml: e, ptr: t });
}
function l(e, t, r, i) {
  if (e === `true`) return !0;
  if (e === `false`) return !1;
  if (e === `-inf`) return -1 / 0;
  if (e === `inf` || e === `+inf`) return 1 / 0;
  if (e === `nan` || e === `+nan` || e === `-nan`) return NaN;
  if (e === `-0`) return i ? 0n : 0;
  let a = u.test(e);
  if (a || d.test(e)) {
    if (f.test(e))
      throw new o(`leading zeroes are not allowed`, { toml: t, ptr: r });
    e = e.replace(/_/g, ``);
    let n = +e;
    if (isNaN(n)) throw new o(`invalid number`, { toml: t, ptr: r });
    if (a) {
      if ((a = !Number.isSafeInteger(n)) && !i)
        throw new o(`integer value cannot be represented losslessly`, {
          toml: t,
          ptr: r,
        });
      (a || i === !0) && (n = BigInt(e));
    }
    return n;
  }
  let s = new n(e);
  if (!s.isValid()) throw new o(`invalid value`, { toml: t, ptr: r });
  return s;
}
var u, d, f;
function p() {
  return (p = e(() => {
    (r(),
      s(),
      (u = /^((0x[0-9a-fA-F](_?[0-9a-fA-F])*)|(([+-]|0[ob])?\d(_?\d)*))$/),
      (d = /^[+-]?\d(_?\d)*(\.\d(_?\d)*)?([eE][+-]?\d(_?\d)*)?$/),
      (f = /^[+-]?0[0-9_]/));
  }))();
}
function m(e, t = 0, n = e.length) {
  let r = e.indexOf(
    `
`,
    t,
  );
  return (e[r - 1] === `\r` && r--, r <= n ? r : -1);
}
function h(e, t) {
  for (let n = t; n < e.length; n++) {
    let r = e[n];
    if (
      r ===
      `
`
    )
      return n;
    if (
      r === `\r` &&
      e[n + 1] ===
        `
`
    )
      return n + 1;
    if ((r < ` ` && r !== `	`) || r === ``)
      throw new o(`control characters are not allowed in comments`, {
        toml: e,
        ptr: t,
      });
  }
  return e.length;
}
function g(e, t, n, r) {
  let i;
  for (;;) {
    for (
      ;
      (i = e[t]) === ` ` ||
      i === `	` ||
      (!n &&
        (i ===
          `
` ||
          (i === `\r` &&
            e[t + 1] ===
              `
`)));

    )
      t++;
    if (r || i !== `#`) break;
    t = h(e, t);
  }
  return t;
}
function _(e, t, n, r, i = !1) {
  if (!r) return ((t = m(e, t)), t < 0 ? e.length : t);
  for (let a = t; a < e.length; a++) {
    let t = e[a];
    if (t === `#`) a = m(e, a);
    else if (t === n) return a + 1;
    else if (
      t === r ||
      (i &&
        (t ===
          `
` ||
          (t === `\r` &&
            e[a + 1] ===
              `
`)))
    )
      return a;
  }
  throw new o(`cannot find end of structure`, { toml: e, ptr: t });
}
function v() {
  return (v = e(() => {
    s();
  }))();
}
function y(e, t, n) {
  let r = e.slice(t, n),
    i = r.indexOf(`#`);
  return (i > -1 && (h(e, i), (r = r.slice(0, i))), [r.trimEnd(), i]);
}
function b(e, t, n, r, i) {
  if (r === 0)
    throw new o(`document contains excessively nested structures. aborting.`, {
      toml: e,
      ptr: t,
    });
  let a = e[t];
  if (a === `[` || a === `{`) {
    let [s, c] = a === `[` ? w(e, t, r, i) : C(e, t, r, i);
    if (n) {
      if (((c = g(e, c)), e[c] === `,`)) c++;
      else if (e[c] !== n)
        throw new o(`expected comma or end of structure`, { toml: e, ptr: c });
    }
    return [s, c];
  }
  if (a === `"` || a === `'`) {
    let [r, i] = c(e, t);
    if (n) {
      if (
        ((i = g(e, i)),
        e[i] &&
          e[i] !== `,` &&
          e[i] !== n &&
          e[i] !==
            `
` &&
          e[i] !== `\r`)
      )
        throw new o(`unexpected character encountered`, { toml: e, ptr: i });
      e[i] === `,` && i++;
    }
    return [r, i];
  }
  let s = _(e, t, `,`, n),
    u = y(e, t, s - +(e[s - 1] === `,`));
  if (!u[0])
    throw new o(`incomplete key-value declaration: no value specified`, {
      toml: e,
      ptr: t,
    });
  return (
    n && u[1] > -1 && ((s = g(e, t + u[1])), e[s] === `,` && s++),
    [l(u[0], e, t, i), s]
  );
}
function x() {
  return (x = e(() => {
    (p(), E(), v(), s());
  }))();
}
function S(e, t, n = `=`) {
  let r = t - 1,
    i = [],
    a = e.indexOf(n, t);
  if (a < 0)
    throw new o(`incomplete key-value: cannot find end of key`, {
      toml: e,
      ptr: t,
    });
  do {
    let s = e[(t = ++r)];
    if (s !== ` ` && s !== `	`) {
      if (s === `"` || s === `'`) {
        if (s === e[t + 1] && s === e[t + 2])
          throw new o(`multiline strings are not allowed in keys`, {
            toml: e,
            ptr: t,
          });
        let [l, u] = c(e, t);
        r = e.indexOf(`.`, u);
        let d = e.slice(u, r < 0 || r > a ? a : r),
          f = m(d);
        if (f > -1)
          throw new o(`newlines are not allowed in keys`, {
            toml: e,
            ptr: t + r + f,
          });
        if (d.trimStart())
          throw new o(`found extra tokens after the string part`, {
            toml: e,
            ptr: u,
          });
        if (a < u && ((a = e.indexOf(n, u)), a < 0))
          throw new o(`incomplete key-value: cannot find end of key`, {
            toml: e,
            ptr: t,
          });
        i.push(l);
      } else {
        r = e.indexOf(`.`, t);
        let n = e.slice(t, r < 0 || r > a ? a : r);
        if (!T.test(n))
          throw new o(
            `only letter, numbers, dashes and underscores are allowed in keys`,
            { toml: e, ptr: t },
          );
        i.push(n.trimEnd());
      }
    }
  } while (r + 1 && r < a);
  return [i, g(e, a + 1, !0, !0)];
}
function C(e, t, n, r) {
  let i = {},
    a = new Set(),
    s;
  for (t++; (s = e[t++]) !== `}` && s; )
    if (s === `,`)
      throw new o(`expected value, found comma`, { toml: e, ptr: t - 1 });
    else if (s === `#`) t = h(e, t);
    else if (
      s !== ` ` &&
      s !== `	` &&
      s !==
        `
` &&
      s !== `\r`
    ) {
      let s,
        c = i,
        l = !1,
        [u, d] = S(e, t - 1);
      for (let n = 0; n < u.length; n++) {
        if (
          (n && (c = l ? c[s] : (c[s] = {})),
          (s = u[n]),
          (l = Object.hasOwn(c, s)) && (typeof c[s] != `object` || a.has(c[s])))
        )
          throw new o(`trying to redefine an already defined value`, {
            toml: e,
            ptr: t,
          });
        !l &&
          s === `__proto__` &&
          Object.defineProperty(c, s, {
            enumerable: !0,
            configurable: !0,
            writable: !0,
          });
      }
      if (l)
        throw new o(`trying to redefine an already defined value`, {
          toml: e,
          ptr: t,
        });
      let [f, p] = b(e, d, `}`, n - 1, r);
      (a.add(f), (c[s] = f), (t = p));
    }
  if (!s) throw new o(`unfinished table encountered`, { toml: e, ptr: t });
  return [i, t];
}
function w(e, t, n, r) {
  let i = [],
    a;
  for (t++; (a = e[t++]) !== `]` && a; )
    if (a === `,`)
      throw new o(`expected value, found comma`, { toml: e, ptr: t - 1 });
    else if (a === `#`) t = h(e, t);
    else if (
      a !== ` ` &&
      a !== `	` &&
      a !==
        `
` &&
      a !== `\r`
    ) {
      let a = b(e, t - 1, `]`, n - 1, r);
      (i.push(a[0]), (t = a[1]));
    }
  if (!a) throw new o(`unfinished array encountered`, { toml: e, ptr: t });
  return [i, t];
}
var T;
function E() {
  return (E = e(() => {
    (p(), x(), v(), s(), (T = /^[a-zA-Z0-9-_]+[ \t]*$/));
  }))();
}
function D(e, t, n, r) {
  let i = t,
    a = n,
    o,
    s = !1,
    c;
  for (let t = 0; t < e.length; t++) {
    if (t) {
      if (
        ((i = s ? i[o] : (i[o] = {})),
        (a = (c = a[o]).c),
        r === 0 && (c.t === 1 || c.t === 2))
      )
        return null;
      if (c.t === 2) {
        let e = i.length - 1;
        ((i = i[e]), (a = a[e].c));
      }
    }
    if (((o = e[t]), (s = Object.hasOwn(i, o)) && a[o]?.t === 0 && a[o]?.d))
      return null;
    s ||
      (o === `__proto__` &&
        (Object.defineProperty(i, o, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
        }),
        Object.defineProperty(a, o, {
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })),
      (a[o] = { t: t < e.length - 1 && r === 2 ? 3 : r, d: !1, i: 0, c: {} }));
  }
  if (
    ((c = a[o]),
    (c.t !== r && (r !== 1 || c.t !== 3)) ||
      (r === 2 &&
        (c.d || ((c.d = !0), (i[o] = [])),
        i[o].push((i = {})),
        (c.c[c.i++] = c = { t: 1, d: !1, i: 0, c: {} })),
      c.d))
  )
    return null;
  if (((c.d = !0), r === 1)) i = s ? i[o] : (i[o] = {});
  else if (r === 0 && s) return null;
  return [o, i, c.c];
}
function O(e, { maxDepth: t = 1e3, integersAsBigInt: n } = {}) {
  let r = {},
    i = {},
    a = r,
    s = i;
  for (let c = g(e, 0); c < e.length; ) {
    if (e[c] === `[`) {
      let t = e[++c] === `[`,
        n = S(e, (c += +t), `]`);
      if (t) {
        if (e[n[1] - 1] !== `]`)
          throw new o(`expected end of table declaration`, {
            toml: e,
            ptr: n[1] - 1,
          });
        n[1]++;
      }
      let l = D(n[0], r, i, t ? 2 : 1);
      if (!l)
        throw new o(`trying to redefine an already defined table or value`, {
          toml: e,
          ptr: c,
        });
      ((s = l[2]), (a = l[1]), (c = n[1]));
    } else {
      let r = S(e, c),
        i = D(r[0], a, s, 0);
      if (!i)
        throw new o(`trying to redefine an already defined table or value`, {
          toml: e,
          ptr: c,
        });
      let l = b(e, r[1], void 0, t, n);
      ((i[1][i[0]] = l[0]), (c = l[1]));
    }
    if (
      ((c = g(e, c, !0)),
      e[c] &&
        e[c] !==
          `
` &&
        e[c] !== `\r`)
    )
      throw new o(
        `each key-value declaration must be followed by an end-of-line`,
        { toml: e, ptr: c },
      );
    c = g(e, c);
  }
  return r;
}
function k() {
  return (k = e(() => {
    (E(), x(), v(), s());
  }))();
}
export { O as n, k as t };
//# sourceMappingURL=parse-28efc409234f.js.map
