import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  COt as n,
  Ctt as r,
  DOt as i,
  EJt as a,
  EOt as o,
  Gjt as s,
  LE as c,
  ME as l,
  Nin as u,
  Oin as d,
  PE as f,
  RE as p,
  Rin as m,
  SOt as h,
  Stt as g,
  Tv as _,
  Wjt as v,
  cE as y,
  eln as b,
  fYt as x,
  gg as S,
  hg as C,
  kAt as w,
  kJt as T,
  l0t as ee,
  lE as E,
  nC as D,
  pYt as te,
  rC as O,
  sfn as k,
  v4t as A,
  vYt as j,
  wv as M,
} from "./app-shared-122c56612a72.js";
import {
  $d as N,
  Fqt as ne,
  Nqt as re,
  dI as ie,
  ef as P,
  fI as ae,
  fft as oe,
  hI as F,
  pft as I,
} from "./app-initial-69cd8dbddec5.js";
import { n as se, r as ce, t as le } from "./base-file-tree-596f105cb90d.js";
import { t as L } from "./escape-dd93ffb4780a.js";
function R(e) {
  let t = (0, z.c)(23),
    {
      autoFocus: n,
      inputId: r,
      inputRef: i,
      onQueryChange: a,
      searchQuery: o,
    } = e,
    s = r === void 0 ? `file-tree-search` : r,
    d = m(),
    f;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, B.jsx)(u, {
        id: `codex.fileTreeSearch.label`,
        defaultMessage: `Filter files`,
        description: `Label for a file tree filter input`,
      })),
      (t[0] = f))
    : (f = t[0]);
  let p;
  t[1] === s
    ? (p = t[2])
    : ((p = (0, B.jsx)(`label`, {
        className: `sr-only`,
        htmlFor: s,
        children: f,
      })),
      (t[1] = s),
      (t[2] = p));
  let h;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, B.jsx)(c, {
        className: `ms-2 shrink-0 text-tertiary`,
        "aria-hidden": !1,
        asset: _,
      })),
      (t[3] = h))
    : (h = t[3]);
  let g;
  t[4] === a
    ? (g = t[5])
    : ((g = (e) => a(e.target.value)), (t[4] = a), (t[5] = g));
  let v;
  t[6] === d
    ? (v = t[7])
    : ((v = d.formatMessage({
        id: `codex.fileTreeSearch.placeholder`,
        defaultMessage: `Filter files…`,
        description: `Placeholder text for a file tree filter input`,
      })),
      (t[6] = d),
      (t[7] = v));
  let y;
  t[8] !== n ||
  t[9] !== s ||
  t[10] !== i ||
  t[11] !== o ||
  t[12] !== g ||
  t[13] !== v
    ? ((y = (0, B.jsx)(`input`, {
        autoFocus: n,
        id: s,
        ref: i,
        className: `w-full appearance-none border-none bg-transparent py-0 ps-0 pe-1.5 text-default ring-0 outline-none select-text placeholder:text-tertiary focus:border-none focus:ring-0 focus:outline-none [&::placeholder]:select-none`,
        type: `text`,
        value: o,
        onChange: g,
        placeholder: v,
      })),
      (t[8] = n),
      (t[9] = s),
      (t[10] = i),
      (t[11] = o),
      (t[12] = g),
      (t[13] = v),
      (t[14] = y))
    : (y = t[14]);
  let b;
  t[15] !== d || t[16] !== a || t[17] !== o.length
    ? ((b =
        o.length > 0
          ? (0, B.jsx)(l, {
              "aria-label": d.formatMessage({
                id: `codex.fileTreeSearch.clear`,
                defaultMessage: `Clear file filter`,
                description: `Button label to clear a file tree filter input`,
              }),
              className: `text-tertiary hover:text-default`,
              color: `ghost`,
              size: `icon`,
              onClick: () => a(``),
              children: (0, B.jsx)(D, { className: `icon-2xs` }),
            })
          : null),
      (t[15] = d),
      (t[16] = a),
      (t[17] = o.length),
      (t[18] = b))
    : (b = t[18]);
  let x;
  return (
    t[19] !== p || t[20] !== y || t[21] !== b
      ? ((x = (0, B.jsxs)(`div`, {
          className: `relative flex h-token-button-composer w-full items-center gap-1.5 rounded-lg border border-default bg-primary-soft-alpha text-base leading-[18px]`,
          children: [p, h, y, b],
        })),
        (t[19] = p),
        (t[20] = y),
        (t[21] = b),
        (t[22] = x))
      : (x = t[22]),
    x
  );
}
var z, B;
function V() {
  return (V = e(() => {
    ((z = k()), M(), d(), f(), p(), O(), (B = b()));
  }))();
}
var H, U, ue;
function W() {
  return (W = e(() => {
    ((H = (e, t, n) => {
      let r = e instanceof RegExp ? U(e, n) : e,
        i = t instanceof RegExp ? U(t, n) : t,
        a = r !== null && i != null && ue(r, i, n);
      return (
        a && {
          start: a[0],
          end: a[1],
          pre: n.slice(0, a[0]),
          body: n.slice(a[0] + r.length, a[1]),
          post: n.slice(a[1] + i.length),
        }
      );
    }),
      (U = (e, t) => {
        let n = t.match(e);
        return n ? n[0] : null;
      }),
      (ue = (e, t, n) => {
        let r,
          i,
          a,
          o,
          s,
          c = n.indexOf(e),
          l = n.indexOf(t, c + 1),
          u = c;
        if (c >= 0 && l > 0) {
          if (e === t) return [c, l];
          for (r = [], a = n.length; u >= 0 && !s; ) {
            if (u === c) (r.push(u), (c = n.indexOf(e, u + 1)));
            else if (r.length === 1) {
              let e = r.pop();
              e !== void 0 && (s = [e, l]);
            } else
              ((i = r.pop()),
                i !== void 0 && i < a && ((a = i), (o = l)),
                (l = n.indexOf(t, u + 1)));
            u = c < l && c >= 0 ? c : l;
          }
          r.length && o !== void 0 && (s = [a, o]);
        }
        return s;
      }));
  }))();
}
function de(e) {
  return isNaN(e) ? e.charCodeAt(0) : parseInt(e, 10);
}
function fe(e) {
  return e
    .replace(De, ye)
    .replace(Oe, be)
    .replace(ke, q)
    .replace(Ae, xe)
    .replace(je, J);
}
function pe(e) {
  return e
    .replace(Se, `\\`)
    .replace(Ce, `{`)
    .replace(we, `}`)
    .replace(Te, `,`)
    .replace(Ee, `.`);
}
function me(e) {
  if (!e) return [``];
  let t = [],
    n = H(`{`, `}`, e);
  if (!n) return e.split(`,`);
  let { pre: r, body: i, post: a } = n,
    o = r.split(`,`);
  o[o.length - 1] += `{` + i + `}`;
  let s = me(a);
  return (
    a.length && ((o[o.length - 1] += s.shift()), o.push.apply(o, s)),
    t.push.apply(t, o),
    t
  );
}
function he(e, t = {}) {
  if (!e) return [];
  let { max: n = Me } = t;
  return (
    e.slice(0, 2) === `{}` && (e = `\\{\\}` + e.slice(2)),
    K(fe(e), n, !0).map(pe)
  );
}
function G(e) {
  return `{` + e + `}`;
}
function ge(e) {
  return /^-?0\d/.test(e);
}
function _e(e, t) {
  return e <= t;
}
function ve(e, t) {
  return e >= t;
}
function K(e, t, n) {
  let r = [];
  for (;;) {
    let i = H(`{`, `}`, e);
    if (!i) return [e];
    let a = i.pre;
    if (/\$$/.test(i.pre)) {
      let e = i.post.length ? K(i.post, t, !1) : [``];
      for (let n = 0; n < e.length && n < t; n++) {
        let t = a + `{` + i.body + `}` + e[n];
        r.push(t);
      }
      return r;
    }
    let o = /^-?\d+\.\.-?\d+(?:\.\.-?\d+)?$/.test(i.body),
      s = /^[a-zA-Z]\.\.[a-zA-Z](?:\.\.-?\d+)?$/.test(i.body),
      c = o || s,
      l = i.body.indexOf(`,`) >= 0;
    if (!c && !l) {
      if (i.post.match(/,(?!,).*\}/)) {
        ((e = i.pre + `{` + i.body + q + i.post), (n = !0));
        continue;
      }
      return [e];
    }
    let u = i.post.length ? K(i.post, t, !1) : [``],
      d;
    if (c) d = i.body.split(/\.\./);
    else if (
      ((d = me(i.body)),
      d.length === 1 &&
        d[0] !== void 0 &&
        ((d = K(d[0], t, !1).map(G)), d.length === 1))
    )
      return u.map((e) => i.pre + d[0] + e);
    let f;
    if (c && d[0] !== void 0 && d[1] !== void 0) {
      let e = de(d[0]),
        n = de(d[1]),
        r = Math.max(d[0].length, d[1].length),
        i =
          d.length === 3 && d[2] !== void 0
            ? Math.max(Math.abs(de(d[2])), 1)
            : 1,
        a = _e;
      n < e && ((i *= -1), (a = ve));
      let o = d.some(ge);
      f = [];
      for (let c = e; a(c, n) && f.length < t; c += i) {
        let e;
        if (s) ((e = String.fromCharCode(c)), e === `\\` && (e = ``));
        else if (((e = String(c)), o)) {
          let t = r - e.length;
          if (t > 0) {
            let n = Array(t + 1).join(`0`);
            e = c < 0 ? `-` + n + e.slice(1) : n + e;
          }
        }
        f.push(e);
      }
    } else {
      f = [];
      for (let e = 0; e < d.length; e++) f.push.apply(f, K(d[e], t, !1));
    }
    for (let e = 0; e < f.length; e++)
      for (let i = 0; i < u.length && r.length < t; i++) {
        let t = a + f[e] + u[i];
        (!n || c || t) && r.push(t);
      }
    return r;
  }
}
var ye, be, q, xe, J, Se, Ce, we, Te, Ee, De, Oe, ke, Ae, je, Me;
function Ne() {
  return (Ne = e(() => {
    (W(),
      (ye = `\0SLASH` + Math.random() + `\0`),
      (be = `\0OPEN` + Math.random() + `\0`),
      (q = `\0CLOSE` + Math.random() + `\0`),
      (xe = `\0COMMA` + Math.random() + `\0`),
      (J = `\0PERIOD` + Math.random() + `\0`),
      (Se = new RegExp(ye, `g`)),
      (Ce = new RegExp(be, `g`)),
      (we = new RegExp(q, `g`)),
      (Te = new RegExp(xe, `g`)),
      (Ee = new RegExp(J, `g`)),
      (De = /\\\\/g),
      (Oe = /\\{/g),
      (ke = /\\}/g),
      (Ae = /\\,/g),
      (je = /\\\./g),
      (Me = 1e5));
  }))();
}
var Pe, Fe;
function Ie() {
  return (Ie = e(() => {
    ((Pe = 65536),
      (Fe = (e) => {
        if (typeof e != `string`) throw TypeError(`invalid pattern`);
        if (e.length > Pe) throw TypeError(`pattern is too long`);
      }));
  }))();
}
var Le, Re, ze, Be, Ve;
function He() {
  return (He = e(() => {
    ((Le = {
      "[:alnum:]": [`\\p{L}\\p{Nl}\\p{Nd}`, !0],
      "[:alpha:]": [`\\p{L}\\p{Nl}`, !0],
      "[:ascii:]": [`\\x00-\\x7f`, !1],
      "[:blank:]": [`\\p{Zs}\\t`, !0],
      "[:cntrl:]": [`\\p{Cc}`, !0],
      "[:digit:]": [`\\p{Nd}`, !0],
      "[:graph:]": [`\\p{Z}\\p{C}`, !0, !0],
      "[:lower:]": [`\\p{Ll}`, !0],
      "[:print:]": [`\\p{C}`, !0],
      "[:punct:]": [`\\p{P}`, !0],
      "[:space:]": [`\\p{Z}\\t\\r\\n\\v\\f`, !0],
      "[:upper:]": [`\\p{Lu}`, !0],
      "[:word:]": [`\\p{L}\\p{Nl}\\p{Nd}\\p{Pc}`, !0],
      "[:xdigit:]": [`A-Fa-f0-9`, !1],
    }),
      (Re = (e) => e.replace(/[[\]\\-]/g, `\\$&`)),
      (ze = (e) => e.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, `\\$&`)),
      (Be = (e) => e.join(``)),
      (Ve = (e, t) => {
        let n = t;
        if (e.charAt(n) !== `[`) throw Error(`not in a brace expression`);
        let r = [],
          i = [],
          a = n + 1,
          o = !1,
          s = !1,
          c = !1,
          l = !1,
          u = n,
          d = ``;
        WHILE: for (; a < e.length; ) {
          let t = e.charAt(a);
          if ((t === `!` || t === `^`) && a === n + 1) {
            ((l = !0), a++);
            continue;
          }
          if (t === `]` && o && !c) {
            u = a + 1;
            break;
          }
          if (((o = !0), t === `\\` && !c)) {
            ((c = !0), a++);
            continue;
          }
          if (t === `[` && !c) {
            for (let [t, [o, c, l]] of Object.entries(Le))
              if (e.startsWith(t, a)) {
                if (d) return [`$.`, !1, e.length - n, !0];
                ((a += t.length), l ? i.push(o) : r.push(o), (s ||= c));
                continue WHILE;
              }
          }
          if (((c = !1), d)) {
            (t > d ? r.push(Re(d) + `-` + Re(t)) : t === d && r.push(Re(t)),
              (d = ``),
              a++);
            continue;
          }
          if (e.startsWith(`-]`, a + 1)) {
            (r.push(Re(t + `-`)), (a += 2));
            continue;
          }
          if (e.startsWith(`-`, a + 1)) {
            ((d = t), (a += 2));
            continue;
          }
          (r.push(Re(t)), a++);
        }
        if (u < a) return [``, !1, 0, !1];
        if (!r.length && !i.length) return [`$.`, !1, e.length - n, !0];
        if (i.length === 0 && r.length === 1 && /^\\?.$/.test(r[0]) && !l) {
          let e = r[0].length === 2 ? r[0].slice(-1) : r[0];
          return [ze(e), !1, u - n, !1];
        }
        let f = `[` + (l ? `^` : ``) + Be(r) + `]`,
          p = `[` + (l ? `` : `^`) + Be(i) + `]`;
        return [
          r.length && i.length ? `(` + f + `|` + p + `)` : r.length ? f : p,
          s,
          u - n,
          !0,
        ];
      }));
  }))();
}
var Ue;
function We() {
  return (We = e(() => {
    Ue = (e, { windowsPathsNoEscape: t = !1, magicalBraces: n = !0 } = {}) =>
      n
        ? t
          ? e.replace(/\[([^/\\])\]/g, `$1`)
          : e
              .replace(/((?!\\).|^)\[([^/\\])\]/g, `$1$2`)
              .replace(/\\([^/])/g, `$1`)
        : t
          ? e.replace(/\[([^/\\{}])\]/g, `$1`)
          : e
              .replace(/((?!\\).|^)\[([^/\\{}])\]/g, `$1$2`)
              .replace(/\\([^/{}])/g, `$1`);
  }))();
}
var Y, Ge, Ke, qe, Je, Ye, Xe, Ze, Qe, $e, et, tt, nt, rt, it, at, ot, st, ct;
function lt() {
  return (lt = e(() => {
    (He(),
      We(),
      (Ge = new Set([`!`, `?`, `+`, `*`, `@`])),
      (Ke = (e) => Ge.has(e)),
      (qe = (e) => Ke(e.type)),
      (Je = new Map([
        [`!`, [`@`]],
        [`?`, [`?`, `@`]],
        [`@`, [`@`]],
        [`*`, [`*`, `+`, `?`, `@`]],
        [`+`, [`+`, `@`]],
      ])),
      (Ye = new Map([
        [`!`, [`?`]],
        [`@`, [`?`]],
        [`+`, [`?`, `*`]],
      ])),
      (Xe = new Map([
        [`!`, [`?`, `@`]],
        [`?`, [`?`, `@`]],
        [`@`, [`?`, `@`]],
        [`*`, [`*`, `+`, `?`, `@`]],
        [`+`, [`+`, `@`, `?`, `*`]],
      ])),
      (Ze = new Map([
        [`!`, new Map([[`!`, `@`]])],
        [
          `?`,
          new Map([
            [`*`, `*`],
            [`+`, `*`],
          ]),
        ],
        [
          `@`,
          new Map([
            [`!`, `!`],
            [`?`, `?`],
            [`@`, `@`],
            [`*`, `*`],
            [`+`, `+`],
          ]),
        ],
        [
          `+`,
          new Map([
            [`?`, `*`],
            [`*`, `*`],
          ]),
        ],
      ])),
      (Qe = `(?!(?:^|/)\\.\\.?(?:$|/))`),
      ($e = `(?!\\.)`),
      (et = new Set([`[`, `.`])),
      (tt = new Set([`..`, `.`])),
      (nt = new Set(`().*{}+?[]^$\\!`)),
      (rt = (e) => e.replace(/[[\]{}()*+?.\\^$|]/g, `\\$&`)),
      (it = `[^/]`),
      (at = `[^/]*?`),
      (ot = `[^/]+?`),
      (st = 0),
      (ct = class {
        type;
        #e;
        #t;
        #n = !1;
        #r = [];
        #i;
        #a;
        #o;
        #s = !1;
        #c;
        #l;
        #u = !1;
        id = ++st;
        get depth() {
          return (this.#i?.depth ?? -1) + 1;
        }
        [Symbol.for(`nodejs.util.inspect.custom`)]() {
          return {
            "@@type": `AST`,
            id: this.id,
            type: this.type,
            root: this.#e.id,
            parent: this.#i?.id,
            depth: this.depth,
            partsLength: this.#r.length,
            parts: this.#r,
          };
        }
        constructor(e, t, n = {}) {
          ((this.type = e),
            e && (this.#t = !0),
            (this.#i = t),
            (this.#e = this.#i ? this.#i.#e : this),
            (this.#c = this.#e === this ? n : this.#e.#c),
            (this.#o = this.#e === this ? [] : this.#e.#o),
            e === `!` && !this.#e.#s && this.#o.push(this),
            (this.#a = this.#i ? this.#i.#r.length : 0));
        }
        get hasMagic() {
          if (this.#t !== void 0) return this.#t;
          for (let e of this.#r)
            if (typeof e != `string` && (e.type || e.hasMagic))
              return (this.#t = !0);
          return this.#t;
        }
        toString() {
          return this.#l === void 0
            ? (this.#l = this.type
                ? this.type +
                  `(` +
                  this.#r.map((e) => String(e)).join(`|`) +
                  `)`
                : this.#r.map((e) => String(e)).join(``))
            : this.#l;
        }
        #d() {
          if (this !== this.#e) throw Error(`should only call on root`);
          if (this.#s) return this;
          (this.toString(), (this.#s = !0));
          let e;
          for (; (e = this.#o.pop()); ) {
            if (e.type !== `!`) continue;
            let t = e,
              n = t.#i;
            for (; n; ) {
              for (let r = t.#a + 1; !n.type && r < n.#r.length; r++)
                for (let t of e.#r) {
                  if (typeof t == `string`)
                    throw Error(`string part in extglob AST??`);
                  t.copyIn(n.#r[r]);
                }
              ((t = n), (n = t.#i));
            }
          }
          return this;
        }
        push(...e) {
          for (let t of e)
            if (t !== ``) {
              if (typeof t != `string` && !(t instanceof Y && t.#i === this))
                throw Error(`invalid part: ` + t);
              this.#r.push(t);
            }
        }
        toJSON() {
          let e =
            this.type === null
              ? this.#r
                  .slice()
                  .map((e) => (typeof e == `string` ? e : e.toJSON()))
              : [this.type, ...this.#r.map((e) => e.toJSON())];
          return (
            this.isStart() && !this.type && e.unshift([]),
            this.isEnd() &&
              (this === this.#e || (this.#e.#s && this.#i?.type === `!`)) &&
              e.push({}),
            e
          );
        }
        isStart() {
          if (this.#e === this) return !0;
          if (!this.#i?.isStart()) return !1;
          if (this.#a === 0) return !0;
          let e = this.#i;
          for (let t = 0; t < this.#a; t++) {
            let n = e.#r[t];
            if (!(n instanceof Y && n.type === `!`)) return !1;
          }
          return !0;
        }
        isEnd() {
          if (this.#e === this || this.#i?.type === `!`) return !0;
          if (!this.#i?.isEnd()) return !1;
          if (!this.type) return this.#i?.isEnd();
          let e = this.#i ? this.#i.#r.length : 0;
          return this.#a === e - 1;
        }
        copyIn(e) {
          typeof e == `string` ? this.push(e) : this.push(e.clone(this));
        }
        clone(e) {
          let t = new Y(this.type, e);
          for (let e of this.#r) t.copyIn(e);
          return t;
        }
        static #f(e, t, n, r, i) {
          let a = r.maxExtglobRecursion ?? 2,
            o = !1,
            s = !1,
            c = -1,
            l = !1;
          if (t.type === null) {
            let u = n,
              d = ``;
            for (; u < e.length; ) {
              let n = e.charAt(u++);
              if (o || n === `\\`) {
                ((o = !o), (d += n));
                continue;
              }
              if (s) {
                (u === c + 1
                  ? (n === `^` || n === `!`) && (l = !0)
                  : n === `]` && !(u === c + 2 && l) && (s = !1),
                  (d += n));
                continue;
              }
              if (n === `[`) {
                ((s = !0), (c = u), (l = !1), (d += n));
                continue;
              }
              if (!r.noext && Ke(n) && e.charAt(u) === `(` && i <= a) {
                (t.push(d), (d = ``));
                let a = new Y(n, t);
                ((u = Y.#f(e, a, u, r, i + 1)), t.push(a));
                continue;
              }
              d += n;
            }
            return (t.push(d), u);
          }
          let u = n + 1,
            d = new Y(null, t),
            f = [],
            p = ``;
          for (; u < e.length; ) {
            let n = e.charAt(u++);
            if (o || n === `\\`) {
              ((o = !o), (p += n));
              continue;
            }
            if (s) {
              (u === c + 1
                ? (n === `^` || n === `!`) && (l = !0)
                : n === `]` && !(u === c + 2 && l) && (s = !1),
                (p += n));
              continue;
            }
            if (n === `[`) {
              ((s = !0), (c = u), (l = !1), (p += n));
              continue;
            }
            if (
              !r.noext &&
              Ke(n) &&
              e.charAt(u) === `(` &&
              (i <= a || (t && t.#h(n)))
            ) {
              let a = t && t.#h(n) ? 0 : 1;
              (d.push(p), (p = ``));
              let o = new Y(n, d);
              (d.push(o), (u = Y.#f(e, o, u, r, i + a)));
              continue;
            }
            if (n === `|`) {
              (d.push(p), (p = ``), f.push(d), (d = new Y(null, t)));
              continue;
            }
            if (n === `)`)
              return (
                p === `` && t.#r.length === 0 && (t.#u = !0),
                d.push(p),
                (p = ``),
                t.push(...f, d),
                u
              );
            p += n;
          }
          return (
            (t.type = null),
            (t.#t = void 0),
            (t.#r = [e.substring(n - 1)]),
            u
          );
        }
        #p(e) {
          return this.#m(e, Ye);
        }
        #m(e, t = Je) {
          if (
            !e ||
            typeof e != `object` ||
            e.type !== null ||
            e.#r.length !== 1 ||
            this.type === null
          )
            return !1;
          let n = e.#r[0];
          return !n || typeof n != `object` || n.type === null
            ? !1
            : this.#h(n.type, t);
        }
        #h(e, t = Xe) {
          return !!t.get(this.type)?.includes(e);
        }
        #g(e, t) {
          let n = e.#r[0],
            r = new Y(null, n, this.options);
          (r.#r.push(``), n.push(r), this.#_(e, t));
        }
        #_(e, t) {
          let n = e.#r[0];
          this.#r.splice(t, 1, ...n.#r);
          for (let e of n.#r) typeof e == `object` && (e.#i = this);
          this.#l = void 0;
        }
        #v(e) {
          return !!Ze.get(this.type)?.has(e);
        }
        #y(e) {
          if (
            !e ||
            typeof e != `object` ||
            e.type !== null ||
            e.#r.length !== 1 ||
            this.type === null ||
            this.#r.length !== 1
          )
            return !1;
          let t = e.#r[0];
          return !t || typeof t != `object` || t.type === null
            ? !1
            : this.#v(t.type);
        }
        #b(e) {
          let t = Ze.get(this.type),
            n = e.#r[0],
            r = t?.get(n.type);
          if (!r) return !1;
          this.#r = n.#r;
          for (let e of this.#r) typeof e == `object` && (e.#i = this);
          ((this.type = r), (this.#l = void 0), (this.#u = !1));
        }
        static fromGlob(e, t = {}) {
          let n = new Y(null, void 0, t);
          return (Y.#f(e, n, 0, t, 0), n);
        }
        toMMPattern() {
          if (this !== this.#e) return this.#e.toMMPattern();
          let e = this.toString(),
            [t, n, r, i] = this.toRegExpSource();
          if (
            !(
              r ||
              this.#t ||
              (this.#c.nocase &&
                !this.#c.nocaseMagicOnly &&
                e.toUpperCase() !== e.toLowerCase())
            )
          )
            return n;
          let a = (this.#c.nocase ? `i` : ``) + (i ? `u` : ``);
          return Object.assign(RegExp(`^${t}$`, a), { _src: t, _glob: e });
        }
        get options() {
          return this.#c;
        }
        toRegExpSource(e) {
          let t = e ?? !!this.#c.dot;
          if ((this.#e === this && (this.#x(), this.#d()), !qe(this))) {
            let n =
                this.isStart() &&
                this.isEnd() &&
                !this.#r.some((e) => typeof e != `string`),
              r = this.#r
                .map((t) => {
                  let [r, i, a, o] =
                    typeof t == `string`
                      ? Y.#C(t, this.#t, n)
                      : t.toRegExpSource(e);
                  return (
                    (this.#t = this.#t || a),
                    (this.#n = this.#n || o),
                    r
                  );
                })
                .join(``),
              i = ``;
            if (
              this.isStart() &&
              typeof this.#r[0] == `string` &&
              !(this.#r.length === 1 && tt.has(this.#r[0]))
            ) {
              let n = et,
                a =
                  (t && n.has(r.charAt(0))) ||
                  (r.startsWith(`\\.`) && n.has(r.charAt(2))) ||
                  (r.startsWith(`\\.\\.`) && n.has(r.charAt(4))),
                o = !t && !e && n.has(r.charAt(0));
              i = a ? Qe : o ? $e : ``;
            }
            let a = ``;
            return (
              this.isEnd() &&
                this.#e.#s &&
                this.#i?.type === `!` &&
                (a = `(?:$|\\/)`),
              [i + r + a, Ue(r), (this.#t = !!this.#t), this.#n]
            );
          }
          let n = this.type === `*` || this.type === `+`,
            r = this.type === `!` ? `(?:(?!(?:` : `(?:`,
            i = this.#S(t);
          if (this.isStart() && this.isEnd() && !i && this.type !== `!`) {
            let e = this.toString(),
              t = this;
            return (
              (t.#r = [e]),
              (t.type = null),
              (t.#t = void 0),
              [e, Ue(this.toString()), !1, !1]
            );
          }
          let a = !n || e || t ? `` : this.#S(!0);
          (a === i && (a = ``), a && (i = `(?:${i})(?:${a})*?`));
          let o = ``;
          if (this.type === `!` && this.#u)
            o = (this.isStart() && !t ? $e : ``) + ot;
          else {
            let n =
              this.type === `!`
                ? `))` + (this.isStart() && !t && !e ? $e : ``) + `[^/]*?)`
                : this.type === `@`
                  ? `)`
                  : this.type === `?`
                    ? `)?`
                    : this.type === `+` && a
                      ? `)`
                      : this.type === `*` && a
                        ? `)?`
                        : `)${this.type}`;
            o = r + i + n;
          }
          return [o, Ue(i), (this.#t = !!this.#t), this.#n];
        }
        #x() {
          if (qe(this)) {
            let e = 0,
              t = !1;
            do {
              t = !0;
              for (let e = 0; e < this.#r.length; e++) {
                let n = this.#r[e];
                typeof n == `object` &&
                  (n.#x(),
                  this.#m(n)
                    ? ((t = !1), this.#_(n, e))
                    : this.#p(n)
                      ? ((t = !1), this.#g(n, e))
                      : this.#y(n) && ((t = !1), this.#b(n)));
              }
            } while (!t && ++e < 10);
          } else for (let e of this.#r) typeof e == `object` && e.#x();
          this.#l = void 0;
        }
        #S(e) {
          return this.#r
            .map((t) => {
              if (typeof t == `string`)
                throw Error(`string type in extglob ast??`);
              let [n, r, i, a] = t.toRegExpSource(e);
              return ((this.#n = this.#n || a), n);
            })
            .filter((e) => !(this.isStart() && this.isEnd()) || !!e)
            .join(`|`);
        }
        static #C(e, t, n = !1) {
          let r = !1,
            i = ``,
            a = !1,
            o = !1;
          for (let s = 0; s < e.length; s++) {
            let c = e.charAt(s);
            if (r) {
              ((r = !1), (i += (nt.has(c) ? `\\` : ``) + c));
              continue;
            }
            if (c === `*`) {
              if (o) continue;
              ((o = !0), (i += n && /^[*]+$/.test(e) ? ot : at), (t = !0));
              continue;
            }
            if (((o = !1), c === `\\`)) {
              s === e.length - 1 ? (i += `\\\\`) : (r = !0);
              continue;
            }
            if (c === `[`) {
              let [n, r, o, c] = Ve(e, s);
              if (o) {
                ((i += n), (a ||= r), (s += o - 1), (t ||= c));
                continue;
              }
            }
            if (c === `?`) {
              ((i += it), (t = !0));
              continue;
            }
            i += rt(c);
          }
          return [i, Ue(e), !!t, a];
        }
      }),
      (Y = ct));
  }))();
}
var ut;
function dt() {
  return (dt = e(() => {
    ut = (e, { windowsPathsNoEscape: t = !1, magicalBraces: n = !1 } = {}) =>
      n
        ? t
          ? e.replace(/[?*()[\]{}]/g, `[$&]`)
          : e.replace(/[?*()[\]\\{}]/g, `\\$&`)
        : t
          ? e.replace(/[?*()[\]]/g, `[$&]`)
          : e.replace(/[?*()[\]\\]/g, `\\$&`);
  }))();
}
var X,
  ft,
  pt,
  mt,
  ht,
  gt,
  _t,
  vt,
  yt,
  bt,
  xt,
  St,
  Ct,
  wt,
  Tt,
  Et,
  Dt,
  Ot,
  kt,
  At,
  jt,
  Mt,
  Nt,
  Pt,
  Z,
  Ft,
  It,
  Lt,
  Rt,
  Q,
  zt,
  Bt,
  Vt,
  Ht,
  Ut,
  Wt,
  Gt;
function Kt() {
  return (Kt = e(() => {
    (Ne(),
      Ie(),
      lt(),
      dt(),
      We(),
      (X = (e, t, n = {}) => (
        Fe(t),
        !n.nocomment && t.charAt(0) === `#` ? !1 : new Gt(t, n).match(e)
      )),
      (ft = /^\*+([^+@!?*[(]*)$/),
      (pt = (e) => (t) => !t.startsWith(`.`) && t.endsWith(e)),
      (mt = (e) => (t) => t.endsWith(e)),
      (ht = (e) => (
        (e = e.toLowerCase()),
        (t) => !t.startsWith(`.`) && t.toLowerCase().endsWith(e)
      )),
      (gt = (e) => ((e = e.toLowerCase()), (t) => t.toLowerCase().endsWith(e))),
      (_t = /^\*+\.\*+$/),
      (vt = (e) => !e.startsWith(`.`) && e.includes(`.`)),
      (yt = (e) => e !== `.` && e !== `..` && e.includes(`.`)),
      (bt = /^\.\*+$/),
      (xt = (e) => e !== `.` && e !== `..` && e.startsWith(`.`)),
      (St = /^\*+$/),
      (Ct = (e) => e.length !== 0 && !e.startsWith(`.`)),
      (wt = (e) => e.length !== 0 && e !== `.` && e !== `..`),
      (Tt = /^\?+([^+@!?*[(]*)?$/),
      (Et = ([e, t = ``]) => {
        let n = At([e]);
        return t
          ? ((t = t.toLowerCase()), (e) => n(e) && e.toLowerCase().endsWith(t))
          : n;
      }),
      (Dt = ([e, t = ``]) => {
        let n = jt([e]);
        return t
          ? ((t = t.toLowerCase()), (e) => n(e) && e.toLowerCase().endsWith(t))
          : n;
      }),
      (Ot = ([e, t = ``]) => {
        let n = jt([e]);
        return t ? (e) => n(e) && e.endsWith(t) : n;
      }),
      (kt = ([e, t = ``]) => {
        let n = At([e]);
        return t ? (e) => n(e) && e.endsWith(t) : n;
      }),
      (At = ([e]) => {
        let t = e.length;
        return (e) => e.length === t && !e.startsWith(`.`);
      }),
      (jt = ([e]) => {
        let t = e.length;
        return (e) => e.length === t && e !== `.` && e !== `..`;
      }),
      (Mt =
        typeof process == `object` && process
          ? {}.__MINIMATCH_TESTING_PLATFORM__ || process.platform
          : `posix`),
      (Nt = { win32: { sep: `\\` }, posix: { sep: `/` } }),
      (Pt = Mt === `win32` ? Nt.win32.sep : Nt.posix.sep),
      (X.sep = Pt),
      (Z = Symbol(`globstar **`)),
      (X.GLOBSTAR = Z),
      (Ft = `[^/]*?`),
      (It = `(?:(?!(?:\\/|^)(?:\\.{1,2})($|\\/)).)*?`),
      (Lt = `(?:(?!(?:\\/|^)\\.).)*?`),
      (Rt =
        (e, t = {}) =>
        (n) =>
          X(n, e, t)),
      (X.filter = Rt),
      (Q = (e, t = {}) => Object.assign({}, e, t)),
      (zt = (e) => {
        if (!e || typeof e != `object` || !Object.keys(e).length) return X;
        let t = X;
        return Object.assign((n, r, i = {}) => t(n, r, Q(e, i)), {
          Minimatch: class extends t.Minimatch {
            constructor(t, n = {}) {
              super(t, Q(e, n));
            }
            static defaults(n) {
              return t.defaults(Q(e, n)).Minimatch;
            }
          },
          AST: class extends t.AST {
            constructor(t, n, r = {}) {
              super(t, n, Q(e, r));
            }
            static fromGlob(n, r = {}) {
              return t.AST.fromGlob(n, Q(e, r));
            }
          },
          unescape: (n, r = {}) => t.unescape(n, Q(e, r)),
          escape: (n, r = {}) => t.escape(n, Q(e, r)),
          filter: (n, r = {}) => t.filter(n, Q(e, r)),
          defaults: (n) => t.defaults(Q(e, n)),
          makeRe: (n, r = {}) => t.makeRe(n, Q(e, r)),
          braceExpand: (n, r = {}) => t.braceExpand(n, Q(e, r)),
          match: (n, r, i = {}) => t.match(n, r, Q(e, i)),
          sep: t.sep,
          GLOBSTAR: Z,
        });
      }),
      (X.defaults = zt),
      (Bt = (e, t = {}) => (
        Fe(e),
        t.nobrace || !/\{(?:(?!\{).)*\}/.test(e)
          ? [e]
          : he(e, { max: t.braceExpandMax })
      )),
      (X.braceExpand = Bt),
      (Vt = (e, t = {}) => new Gt(e, t).makeRe()),
      (X.makeRe = Vt),
      (Ht = (e, t, n = {}) => {
        let r = new Gt(t, n);
        return (
          (e = e.filter((e) => r.match(e))),
          r.options.nonull && !e.length && e.push(t),
          e
        );
      }),
      (X.match = Ht),
      (Ut = /[?*]|[+@!]\(.*?\)|\[|\]/),
      (Wt = (e) => e.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, `\\$&`)),
      (Gt = class {
        options;
        set;
        pattern;
        windowsPathsNoEscape;
        nonegate;
        negate;
        comment;
        empty;
        preserveMultipleSlashes;
        partial;
        globSet;
        globParts;
        nocase;
        isWindows;
        platform;
        windowsNoMagicRoot;
        maxGlobstarRecursion;
        regexp;
        constructor(e, t = {}) {
          (Fe(e),
            (t ||= {}),
            (this.options = t),
            (this.maxGlobstarRecursion = t.maxGlobstarRecursion ?? 200),
            (this.pattern = e),
            (this.platform = t.platform || Mt),
            (this.isWindows = this.platform === `win32`),
            (this.windowsPathsNoEscape =
              !!t.windowsPathsNoEscape || t.allowWindowsEscape === !1),
            this.windowsPathsNoEscape &&
              (this.pattern = this.pattern.replace(/\\/g, `/`)),
            (this.preserveMultipleSlashes = !!t.preserveMultipleSlashes),
            (this.regexp = null),
            (this.negate = !1),
            (this.nonegate = !!t.nonegate),
            (this.comment = !1),
            (this.empty = !1),
            (this.partial = !!t.partial),
            (this.nocase = !!this.options.nocase),
            (this.windowsNoMagicRoot =
              t.windowsNoMagicRoot === void 0
                ? !!(this.isWindows && this.nocase)
                : t.windowsNoMagicRoot),
            (this.globSet = []),
            (this.globParts = []),
            (this.set = []),
            this.make());
        }
        hasMagic() {
          if (this.options.magicalBraces && this.set.length > 1) return !0;
          for (let e of this.set)
            for (let t of e) if (typeof t != `string`) return !0;
          return !1;
        }
        debug(...e) {}
        make() {
          let e = this.pattern,
            t = this.options;
          if (!t.nocomment && e.charAt(0) === `#`) {
            this.comment = !0;
            return;
          }
          if (!e) {
            this.empty = !0;
            return;
          }
          (this.parseNegate(),
            (this.globSet = [...new Set(this.braceExpand())]),
            t.debug && (this.debug = (...e) => console.error(...e)),
            this.debug(this.pattern, this.globSet));
          let n = this.globSet.map((e) => this.slashSplit(e));
          ((this.globParts = this.preprocess(n)),
            this.debug(this.pattern, this.globParts));
          let r = this.globParts.map((e, t, n) => {
            if (this.isWindows && this.windowsNoMagicRoot) {
              let t =
                  e[0] === `` &&
                  e[1] === `` &&
                  (e[2] === `?` || !Ut.test(e[2])) &&
                  !Ut.test(e[3]),
                n = /^[a-z]:/i.test(e[0]);
              if (t)
                return [
                  ...e.slice(0, 4),
                  ...e.slice(4).map((e) => this.parse(e)),
                ];
              if (n) return [e[0], ...e.slice(1).map((e) => this.parse(e))];
            }
            return e.map((e) => this.parse(e));
          });
          if (
            (this.debug(this.pattern, r),
            (this.set = r.filter((e) => e.indexOf(!1) === -1)),
            this.isWindows)
          )
            for (let e = 0; e < this.set.length; e++) {
              let t = this.set[e];
              t[0] === `` &&
                t[1] === `` &&
                this.globParts[e][2] === `?` &&
                typeof t[3] == `string` &&
                /^[a-z]:$/i.test(t[3]) &&
                (t[2] = `?`);
            }
          this.debug(this.pattern, this.set);
        }
        preprocess(e) {
          if (this.options.noglobstar)
            for (let t of e)
              for (let e = 0; e < t.length; e++) t[e] === `**` && (t[e] = `*`);
          let { optimizationLevel: t = 1 } = this.options;
          return (
            t >= 2
              ? ((e = this.firstPhasePreProcess(e)),
                (e = this.secondPhasePreProcess(e)))
              : (e =
                  t >= 1
                    ? this.levelOneOptimize(e)
                    : this.adjascentGlobstarOptimize(e)),
            e
          );
        }
        adjascentGlobstarOptimize(e) {
          return e.map((e) => {
            let t = -1;
            for (; (t = e.indexOf(`**`, t + 1)) !== -1; ) {
              let n = t;
              for (; e[n + 1] === `**`; ) n++;
              n !== t && e.splice(t, n - t);
            }
            return e;
          });
        }
        levelOneOptimize(e) {
          return e.map(
            (e) => (
              (e = e.reduce((e, t) => {
                let n = e[e.length - 1];
                return t === `**` && n === `**`
                  ? e
                  : t === `..` && n && n !== `..` && n !== `.` && n !== `**`
                    ? (e.pop(), e)
                    : (e.push(t), e);
              }, [])),
              e.length === 0 ? [``] : e
            ),
          );
        }
        levelTwoFileOptimize(e) {
          Array.isArray(e) || (e = this.slashSplit(e));
          let t = !1;
          do {
            if (((t = !1), !this.preserveMultipleSlashes)) {
              for (let n = 1; n < e.length - 1; n++) {
                let r = e[n];
                (n !== 1 || r !== `` || e[0] !== ``) &&
                  (r === `.` || r === ``) &&
                  ((t = !0), e.splice(n, 1), n--);
              }
              e[0] === `.` &&
                e.length === 2 &&
                (e[1] === `.` || e[1] === ``) &&
                ((t = !0), e.pop());
            }
            let n = 0;
            for (; (n = e.indexOf(`..`, n + 1)) !== -1; ) {
              let r = e[n - 1];
              r &&
                r !== `.` &&
                r !== `..` &&
                r !== `**` &&
                !(this.isWindows && /^[a-z]:$/i.test(r)) &&
                ((t = !0), e.splice(n - 1, 2), (n -= 2));
            }
          } while (t);
          return e.length === 0 ? [``] : e;
        }
        firstPhasePreProcess(e) {
          let t = !1;
          do {
            t = !1;
            for (let n of e) {
              let r = -1;
              for (; (r = n.indexOf(`**`, r + 1)) !== -1; ) {
                let i = r;
                for (; n[i + 1] === `**`; ) i++;
                i > r && n.splice(r + 1, i - r);
                let a = n[r + 1],
                  o = n[r + 2],
                  s = n[r + 3];
                if (
                  a !== `..` ||
                  !o ||
                  o === `.` ||
                  o === `..` ||
                  !s ||
                  s === `.` ||
                  s === `..`
                )
                  continue;
                ((t = !0), n.splice(r, 1));
                let c = n.slice(0);
                ((c[r] = `**`), e.push(c), r--);
              }
              if (!this.preserveMultipleSlashes) {
                for (let e = 1; e < n.length - 1; e++) {
                  let r = n[e];
                  (e !== 1 || r !== `` || n[0] !== ``) &&
                    (r === `.` || r === ``) &&
                    ((t = !0), n.splice(e, 1), e--);
                }
                n[0] === `.` &&
                  n.length === 2 &&
                  (n[1] === `.` || n[1] === ``) &&
                  ((t = !0), n.pop());
              }
              let i = 0;
              for (; (i = n.indexOf(`..`, i + 1)) !== -1; ) {
                let e = n[i - 1];
                if (e && e !== `.` && e !== `..` && e !== `**`) {
                  t = !0;
                  let e = i === 1 && n[i + 1] === `**` ? [`.`] : [];
                  (n.splice(i - 1, 2, ...e),
                    n.length === 0 && n.push(``),
                    (i -= 2));
                }
              }
            }
          } while (t);
          return e;
        }
        secondPhasePreProcess(e) {
          for (let t = 0; t < e.length - 1; t++)
            for (let n = t + 1; n < e.length; n++) {
              let r = this.partsMatch(
                e[t],
                e[n],
                !this.preserveMultipleSlashes,
              );
              if (r) {
                ((e[t] = []), (e[n] = r));
                break;
              }
            }
          return e.filter((e) => e.length);
        }
        partsMatch(e, t, n = !1) {
          let r = 0,
            i = 0,
            a = [],
            o = ``;
          for (; r < e.length && i < t.length; )
            if (e[r] === t[i]) (a.push(o === `b` ? t[i] : e[r]), r++, i++);
            else if (n && e[r] === `**` && t[i] === e[r + 1])
              (a.push(e[r]), r++);
            else if (n && t[i] === `**` && e[r] === t[i + 1])
              (a.push(t[i]), i++);
            else if (
              e[r] === `*` &&
              t[i] &&
              (this.options.dot || !t[i].startsWith(`.`)) &&
              t[i] !== `**`
            ) {
              if (o === `b`) return !1;
              ((o = `a`), a.push(e[r]), r++, i++);
            } else if (
              t[i] === `*` &&
              e[r] &&
              (this.options.dot || !e[r].startsWith(`.`)) &&
              e[r] !== `**`
            ) {
              if (o === `a`) return !1;
              ((o = `b`), a.push(t[i]), r++, i++);
            } else return !1;
          return e.length === t.length && a;
        }
        parseNegate() {
          if (this.nonegate) return;
          let e = this.pattern,
            t = !1,
            n = 0;
          for (let r = 0; r < e.length && e.charAt(r) === `!`; r++)
            ((t = !t), n++);
          (n && (this.pattern = e.slice(n)), (this.negate = t));
        }
        matchOne(e, t, n = !1) {
          let r = 0,
            i = 0;
          if (this.isWindows) {
            let n = typeof e[0] == `string` && /^[a-z]:$/i.test(e[0]),
              a =
                !n &&
                e[0] === `` &&
                e[1] === `` &&
                e[2] === `?` &&
                /^[a-z]:$/i.test(e[3]),
              o = typeof t[0] == `string` && /^[a-z]:$/i.test(t[0]),
              s =
                !o &&
                t[0] === `` &&
                t[1] === `` &&
                t[2] === `?` &&
                typeof t[3] == `string` &&
                /^[a-z]:$/i.test(t[3]),
              c = a ? 3 : n ? 0 : void 0,
              l = s ? 3 : o ? 0 : void 0;
            if (typeof c == `number` && typeof l == `number`) {
              let [n, a] = [e[c], t[l]];
              n.toLowerCase() === a.toLowerCase() &&
                ((t[l] = n), (i = l), (r = c));
            }
          }
          let { optimizationLevel: a = 1 } = this.options;
          return (
            a >= 2 && (e = this.levelTwoFileOptimize(e)),
            t.includes(Z) ? this.#e(e, t, n, r, i) : this.#n(e, t, n, r, i)
          );
        }
        #e(e, t, n, r, i) {
          let a = t.indexOf(Z, i),
            o = t.lastIndexOf(Z),
            [s, c, l] = n
              ? [t.slice(i, a), t.slice(a + 1), []]
              : [t.slice(i, a), t.slice(a + 1, o), t.slice(o + 1)];
          if (s.length) {
            let t = e.slice(r, r + s.length);
            if (!this.#n(t, s, n, 0, 0)) return !1;
            ((r += s.length), (i += s.length));
          }
          let u = 0;
          if (l.length) {
            if (l.length + r > e.length) return !1;
            let t = e.length - l.length;
            if (this.#n(e, l, n, t, 0)) u = l.length;
            else {
              if (
                e[e.length - 1] !== `` ||
                r + l.length === e.length ||
                (t--, !this.#n(e, l, n, t, 0))
              )
                return !1;
              u = l.length + 1;
            }
          }
          if (!c.length) {
            let t = !!u;
            for (let n = r; n < e.length - u; n++) {
              let r = String(e[n]);
              if (
                ((t = !0),
                r === `.` ||
                  r === `..` ||
                  (!this.options.dot && r.startsWith(`.`)))
              )
                return !1;
            }
            return n || t;
          }
          let d = [[[], 0]],
            f = d[0],
            p = 0,
            m = [0];
          for (let e of c)
            e === Z
              ? (m.push(p), (f = [[], 0]), d.push(f))
              : (f[0].push(e), p++);
          let h = d.length - 1,
            g = e.length - u;
          for (let e of d) e[1] = g - (m[h--] + e[0].length);
          return !!this.#t(e, d, r, 0, n, 0, !!u);
        }
        #t(e, t, n, r, i, a, o) {
          let s = t[r];
          if (!s) {
            for (let t = n; t < e.length; t++) {
              o = !0;
              let n = e[t];
              if (
                n === `.` ||
                n === `..` ||
                (!this.options.dot && n.startsWith(`.`))
              )
                return !1;
            }
            return o;
          }
          let [c, l] = s;
          for (; n <= l; ) {
            if (
              this.#n(e.slice(0, n + c.length), c, i, n, 0) &&
              a < this.maxGlobstarRecursion
            ) {
              let s = this.#t(e, t, n + c.length, r + 1, i, a + 1, o);
              if (s !== !1) return s;
            }
            let s = e[n];
            if (
              s === `.` ||
              s === `..` ||
              (!this.options.dot && s.startsWith(`.`))
            )
              return !1;
            n++;
          }
          return i || null;
        }
        #n(e, t, n, r, i) {
          let a, o, s, c;
          for (
            a = r, o = i, c = e.length, s = t.length;
            a < c && o < s;
            a++, o++
          ) {
            this.debug(`matchOne loop`);
            let n = t[o],
              r = e[a];
            if ((this.debug(t, n, r), n === !1 || n === Z)) return !1;
            let i;
            if (
              (typeof n == `string`
                ? ((i = r === n), this.debug(`string match`, n, r, i))
                : ((i = n.test(r)), this.debug(`pattern match`, n, r, i)),
              !i)
            )
              return !1;
          }
          if (a === c && o === s) return !0;
          if (a === c) return n;
          if (o === s) return a === c - 1 && e[a] === ``;
          throw Error(`wtf?`);
        }
        braceExpand() {
          return Bt(this.pattern, this.options);
        }
        parse(e) {
          Fe(e);
          let t = this.options;
          if (e === `**`) return Z;
          if (e === ``) return ``;
          let n,
            r = null;
          (n = e.match(St))
            ? (r = t.dot ? wt : Ct)
            : (n = e.match(ft))
              ? (r = (t.nocase ? (t.dot ? gt : ht) : t.dot ? mt : pt)(n[1]))
              : (n = e.match(Tt))
                ? (r = (t.nocase ? (t.dot ? Dt : Et) : t.dot ? Ot : kt)(n))
                : (n = e.match(_t))
                  ? (r = t.dot ? yt : vt)
                  : (n = e.match(bt)) && (r = xt);
          let i = ct.fromGlob(e, this.options).toMMPattern();
          return (
            r &&
              typeof i == `object` &&
              Reflect.defineProperty(i, "test", { value: r }),
            i
          );
        }
        makeRe() {
          if (this.regexp || this.regexp === !1) return this.regexp;
          let e = this.set;
          if (!e.length) return ((this.regexp = !1), this.regexp);
          let t = this.options,
            n = t.noglobstar ? Ft : t.dot ? It : Lt,
            r = new Set(t.nocase ? [`i`] : []),
            i = e
              .map((e) => {
                let t = e.map((e) => {
                  if (e instanceof RegExp)
                    for (let t of e.flags.split(``)) r.add(t);
                  return typeof e == `string` ? Wt(e) : e === Z ? Z : e._src;
                });
                t.forEach((e, r) => {
                  let i = t[r + 1],
                    a = t[r - 1];
                  e === Z &&
                    a !== Z &&
                    (a === void 0
                      ? i !== void 0 && i !== Z
                        ? (t[r + 1] = `(?:\\/|` + n + `\\/)?` + i)
                        : (t[r] = n)
                      : i === void 0
                        ? (t[r - 1] = a + `(?:\\/|\\/` + n + `)?`)
                        : i !== Z &&
                          ((t[r - 1] = a + `(?:\\/|\\/` + n + `\\/)` + i),
                          (t[r + 1] = Z)));
                });
                let i = t.filter((e) => e !== Z);
                if (this.partial && i.length >= 1) {
                  let e = [];
                  for (let t = 1; t <= i.length; t++)
                    e.push(i.slice(0, t).join(`/`));
                  return `(?:` + e.join(`|`) + `)`;
                }
                return i.join(`/`);
              })
              .join(`|`),
            [a, o] = e.length > 1 ? [`(?:`, `)`] : [``, ``];
          ((i = `^` + a + i + o + `$`),
            this.partial && (i = `^(?:\\/|` + a + i.slice(1, -1) + o + `)$`),
            this.negate && (i = `^(?!` + i + `).+$`));
          try {
            this.regexp = new RegExp(i, [...r].join(``));
          } catch {
            this.regexp = !1;
          }
          return this.regexp;
        }
        slashSplit(e) {
          return this.preserveMultipleSlashes
            ? e.split(`/`)
            : this.isWindows && /^\/\/[^/]+/.test(e)
              ? [``, ...e.split(/\/+/)]
              : e.split(/\/+/);
        }
        match(e, t = this.partial) {
          if ((this.debug(`match`, e, this.pattern), this.comment)) return !1;
          if (this.empty) return e === ``;
          if (e === `/` && t) return !0;
          let n = this.options;
          this.isWindows && (e = e.split(`\\`).join(`/`));
          let r = this.slashSplit(e);
          this.debug(this.pattern, `split`, r);
          let i = this.set;
          this.debug(this.pattern, `set`, i);
          let a = r[r.length - 1];
          if (!a) for (let e = r.length - 2; !a && e >= 0; e--) a = r[e];
          for (let e of i) {
            let i = r;
            if (
              (n.matchBase && e.length === 1 && (i = [a]),
              this.matchOne(i, e, t))
            )
              return n.flipNegate ? !0 : !this.negate;
          }
          return !n.flipNegate && this.negate;
        }
        static defaults(e) {
          return X.defaults(e).Minimatch;
        }
      }),
      (X.AST = ct),
      (X.Minimatch = Gt),
      (X.escape = ut),
      (X.unescape = Ue));
  }))();
}
function qt(e) {
  let t = (0, dn.c)(111),
    { gitRoot: r, gitCommonDir: a, cwd: o, hostId: s, paths: c } = e,
    l;
  t[0] !== o || t[1] !== r
    ? ((l = on(r, o)), (t[0] = o), (t[1] = r), (t[2] = l))
    : (l = t[2]);
  let { normalizedGitRoot: u, normalizedCwd: d, cwdRelativeToGitRoot: f } = l,
    p = u == null ? null : `${u}/.gitattributes`,
    m = f != null && f !== `` ? `${d}/.gitattributes` : null,
    g;
  t[3] !== u || t[4] !== c
    ? ((g = Xt(u, c)), (t[3] = u), (t[4] = c), (t[5] = g))
    : (g = t[5]);
  let _ = g,
    y;
  t[6] === a
    ? (y = t[7])
    : ((y = a == null ? null : `${T(a)}/info/attributes`),
      (t[6] = a),
      (t[7] = y));
  let b = y,
    x;
  t[8] !== m || t[9] !== b || t[10] !== p || t[11] !== _
    ? ((x = [p, m, b, ..._].filter(Yt)),
      (t[8] = m),
      (t[9] = b),
      (t[10] = p),
      (t[11] = _),
      (t[12] = x))
    : (x = t[12]);
  let S = x,
    C;
  t[13] === S
    ? (C = t[14])
    : ((C = Array.from(new Set(S))), (t[13] = S), (t[14] = C));
  let w = rn(C, s),
    ee;
  t[15] !== w.paths || t[16] !== p
    ? ((ee = p != null && w.paths.has(p)),
      (t[15] = w.paths),
      (t[16] = p),
      (t[17] = ee))
    : (ee = t[17]);
  let E = ee,
    D;
  t[18] !== m || t[19] !== w.paths
    ? ((D = m != null && w.paths.has(m)),
      (t[18] = m),
      (t[19] = w.paths),
      (t[20] = D))
    : (D = t[20]);
  let O = D,
    k;
  t[21] === w.paths
    ? (k = t[22])
    : ((k = Array.from(w.paths)), (t[21] = w.paths), (t[22] = k));
  let A;
  t[23] !== m || t[24] !== p || t[25] !== k
    ? ((A = k.filter((e) => e !== p && e !== m)),
      (t[23] = m),
      (t[24] = p),
      (t[25] = k),
      (t[26] = A))
    : (A = t[26]);
  let j = A,
    M;
  t[27] !== j || t[28] !== s
    ? ((M = {
        queries: j.map((e) => ({
          queryKey: n(`read-file`, { hostId: s, path: e }),
          queryFn: (t) => {
            let { signal: n } = t;
            return h(`read-file`, {
              params: { hostId: s, path: e },
              signal: n,
            });
          },
          staleTime: v.FIVE_SECONDS,
        })),
      }),
      (t[27] = j),
      (t[28] = s),
      (t[29] = M))
    : (M = t[29]);
  let N = te(M),
    ne;
  bb0: {
    if (f == null || f === ``) {
      let e;
      (t[30] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = []), (t[30] = e))
        : (e = t[30]),
        (ne = e));
      break bb0;
    }
    let e;
    if (t[31] !== f || t[32] !== c) {
      let n;
      (t[34] === f
        ? (n = t[35])
        : ((n = (e) => {
            let t = T(e);
            return t.includes(`/`) && Qt(t, f) == null;
          }),
          (t[34] = f),
          (t[35] = n)),
        (e = c.filter(n)),
        (t[31] = f),
        (t[32] = c),
        (t[33] = e));
    } else e = t[33];
    ne = e;
  }
  let re = ne,
    ie;
  t[36] !== re || t[37] !== d || t[38] !== u
    ? ((ie = ln({
        ambiguousSlashPaths: re,
        normalizedCwd: d,
        normalizedGitRoot: u,
      })),
      (t[36] = re),
      (t[37] = d),
      (t[38] = u),
      (t[39] = ie))
    : (ie = t[39]);
  let P = rn(ie, s),
    ae = p ?? ``,
    oe;
  t[40] !== s || t[41] !== ae
    ? ((oe = { hostId: s, path: ae }), (t[40] = s), (t[41] = ae), (t[42] = oe))
    : (oe = t[42]);
  let F;
  t[43] === E ? (F = t[44]) : ((F = { enabled: E }), (t[43] = E), (t[44] = F));
  let I;
  t[45] !== oe || t[46] !== F
    ? ((I = { params: oe, queryConfig: F }),
      (t[45] = oe),
      (t[46] = F),
      (t[47] = I))
    : (I = t[47]);
  let { data: se, isLoading: ce } = i(`read-file`, I),
    le = m ?? ``,
    L;
  t[48] !== s || t[49] !== le
    ? ((L = { hostId: s, path: le }), (t[48] = s), (t[49] = le), (t[50] = L))
    : (L = t[50]);
  let R;
  t[51] === O ? (R = t[52]) : ((R = { enabled: O }), (t[51] = O), (t[52] = R));
  let z;
  t[53] !== L || t[54] !== R
    ? ((z = { params: L, queryConfig: R }),
      (t[53] = L),
      (t[54] = R),
      (t[55] = z))
    : (z = t[55]);
  let { data: B, isLoading: V } = i(`read-file`, z);
  se?.contents;
  let H = se?.contents ?? null,
    U;
  t[56] === H ? (U = t[57]) : ((U = Zt(H)), (t[56] = H), (t[57] = U));
  let ue = U,
    W;
  (t[58] !== B?.contents || t[59] !== f
    ? ((W = () =>
        f == null || f === ``
          ? null
          : Zt(B?.contents ?? null, { basePath: f })),
      (t[58] = B?.contents),
      (t[59] = f),
      (t[60] = W))
    : (W = t[60]),
    B?.contents);
  let de;
  t[61] === W ? (de = t[62]) : ((de = W()), (t[61] = W), (t[62] = de));
  let fe = de;
  B?.contents;
  let pe;
  bb1: {
    if (f == null || f === ``) {
      pe = null;
      break bb1;
    }
    let e = B?.contents ?? null,
      n;
    (t[63] === e ? (n = t[64]) : ((n = Zt(e)), (t[63] = e), (t[64] = n)),
      (pe = n));
  }
  let me = pe,
    he;
  if (
    t[65] !== j ||
    t[66] !== N ||
    t[67] !== m ||
    t[68] !== b ||
    t[69] !== p ||
    t[70] !== fe ||
    t[71] !== ue ||
    t[72] !== u
  ) {
    let e;
    (t[74] === b
      ? (e = t[75])
      : ((e = (e, t) =>
          e.attributesPath === b
            ? -1
            : t.attributesPath === b
              ? 1
              : t.attributesPath.length - e.attributesPath.length),
        (t[74] = b),
        (t[75] = e)),
      (he = [
        ...(p != null && ue != null
          ? [{ attributesPath: p, matcher: ue }]
          : []),
        ...(m != null && fe != null
          ? [{ attributesPath: m, matcher: fe }]
          : []),
        ...j.flatMap((e, t) => {
          let n = N[t]?.data?.contents,
            r = e === b ? null : Qt(e.slice(0, -15), u),
            i = Zt(n ?? null, { basePath: r });
          return i == null ? [] : [{ attributesPath: e, matcher: i }];
        }),
      ].sort(e)),
      (t[65] = j),
      (t[66] = N),
      (t[67] = m),
      (t[68] = b),
      (t[69] = p),
      (t[70] = fe),
      (t[71] = ue),
      (t[72] = u),
      (t[73] = he));
  } else he = t[73];
  let G = he,
    ge;
  t[76] !== re || t[77] !== P.paths || t[78] !== d || t[79] !== u
    ? ((ge = un({
        ambiguousSlashPaths: re,
        normalizedCwd: d,
        normalizedGitRoot: u,
        existingCandidatePaths: P.paths,
      })),
      (t[76] = re),
      (t[77] = P.paths),
      (t[78] = d),
      (t[79] = u),
      (t[80] = ge))
    : (ge = t[80]);
  let _e = ge,
    ve;
  t[81] !== m || t[82] !== _e || t[83] !== f || t[84] !== me || t[85] !== G
    ? ((ve = (e) => {
        let t = T(e);
        for (let { attributesPath: e, matcher: n } of G) {
          let r = n(t);
          if (r != null) return r === `set`;
          if (e === m && $t(t, f, _e)) {
            let e = me?.(t) ?? null;
            if (e != null) return e === `set`;
          }
        }
        return !1;
      }),
      (t[81] = m),
      (t[82] = _e),
      (t[83] = f),
      (t[84] = me),
      (t[85] = G),
      (t[86] = ve))
    : (ve = t[86]);
  let K = ve,
    ye;
  bb2: {
    if (G.length === 0) {
      let e;
      (t[87] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = new Set()), (t[87] = e))
        : (e = t[87]),
        (ye = e));
      break bb2;
    }
    let e;
    if (t[88] !== K || t[89] !== c) {
      let n;
      (t[91] === K
        ? (n = t[92])
        : ((n = (e) => K(e)), (t[91] = K), (t[92] = n)),
        (e = new Set(c.filter(n))),
        (t[88] = K),
        (t[89] = c),
        (t[90] = e));
    } else e = t[90];
    ye = e;
  }
  let be = ye,
    q;
  if (t[93] !== b || t[94] !== G) {
    let e;
    (t[96] === b
      ? (e = t[97])
      : ((e = (e) => {
          let { attributesPath: t } = e;
          return t !== b;
        }),
        (t[96] = b),
        (t[97] = e)),
      (q = G.some(e)),
      (t[93] = b),
      (t[94] = G),
      (t[95] = q));
  } else q = t[95];
  let xe = j.length > 0,
    J;
  t[98] !== N ||
  t[99] !== O ||
  t[100] !== V ||
  t[101] !== P.isLoading ||
  t[102] !== w.isLoading ||
  t[103] !== E ||
  t[104] !== ce
    ? ((J =
        !w.isLoading &&
        !P.isLoading &&
        (!E || !ce) &&
        (!O || !V) &&
        N.every(Jt)),
      (t[98] = N),
      (t[99] = O),
      (t[100] = V),
      (t[101] = P.isLoading),
      (t[102] = w.isLoading),
      (t[103] = E),
      (t[104] = ce),
      (t[105] = J))
    : (J = t[105]);
  let Se;
  return (
    t[106] !== be || t[107] !== q || t[108] !== xe || t[109] !== J
      ? ((Se = {
          hasLinguistGeneratedAttributes: q,
          hasUnhandledAttributesFiles: xe,
          isReady: J,
          paths: be,
        }),
        (t[106] = be),
        (t[107] = q),
        (t[108] = xe),
        (t[109] = J),
        (t[110] = Se))
      : (Se = t[110]),
    Se
  );
}
function Jt(e) {
  return !e.isLoading;
}
function Yt(e) {
  return e != null && e.length > 0;
}
function Xt(e, t) {
  if (e == null) return [];
  let n = new Set();
  for (let r of t) {
    let t = T(r).split(`/`).filter(Boolean);
    for (let r = 0; r < t.length - 1; r += 1)
      n.add(A(e, `${t.slice(0, r + 1).join(`/`)}/.gitattributes`));
  }
  return Array.from(n);
}
function Zt(e, t = {}) {
  if (!e) return null;
  let n =
      t.basePath == null
        ? null
        : T(t.basePath).replace(/^\/+/, ``).replace(/\/+$/, ``),
    r = e
      .split(/\r?\n/)
      .map((e) => en(e))
      .filter((e) => e != null);
  return r.length === 0
    ? null
    : (e) => {
        let t = null,
          i = Qt(T(e), n);
        if (i == null) return null;
        for (let e of r) e.matches(i) && (t = e.state);
        return t;
      };
}
function Qt(e, t) {
  if (t == null) return e;
  let n = `${t}/`;
  return e === t ? `` : e.startsWith(n) ? e.slice(n.length) : null;
}
function $t(e, t, n) {
  return t == null || t === ``
    ? !1
    : e.includes(`/`)
      ? n.has(e)
      : Qt(e, t) == null;
}
function en(e) {
  let t = e.trim();
  if (t.length === 0 || t.startsWith(`#`) || t.startsWith(`[attr]`))
    return null;
  let n = t.split(/\s+/);
  if (n.length < 2) return null;
  let r = nn(n[0]);
  if (!r) return null;
  let i = tn(n.slice(1));
  return i == null ? null : { matches: r, state: i };
}
function tn(e) {
  let t = null;
  for (let n of e) {
    if (n === `linguist-generated` || n === `linguist-generated=true`) {
      t = `set`;
      continue;
    }
    if (n === `-linguist-generated` || n === `linguist-generated=false`) {
      t = `unset`;
      continue;
    }
    n === `!linguist-generated` && (t = `unspecified`);
  }
  return t;
}
function nn(e) {
  if (!e) return null;
  let t = new Gt(e.replace(/^\/+/, ``), {
    dot: !0,
    matchBase: !e.includes(`/`),
    nobrace: !0,
    noext: !0,
    nonegate: !0,
    nocomment: !0,
    platform: `linux`,
  });
  return (e) => t.match(T(e));
}
function rn(e, t) {
  let n = (0, dn.c)(13),
    r;
  n[0] !== t || n[1] !== e
    ? ((r = { hostId: t, paths: e }), (n[0] = t), (n[1] = e), (n[2] = r))
    : (r = n[2]);
  let a = e.length > 0,
    o;
  n[3] === a ? (o = n[4]) : ((o = { enabled: a }), (n[3] = a), (n[4] = o));
  let s;
  n[5] !== r || n[6] !== o
    ? ((s = { params: r, queryConfig: o }), (n[5] = r), (n[6] = o), (n[7] = s))
    : (s = n[7]);
  let { data: c, isLoading: l } = i(`paths-exist`, s);
  c?.existingPaths;
  let u;
  n[8] === c?.existingPaths
    ? (u = n[9])
    : ((u = new Set(c?.existingPaths.map(an) ?? [])),
      (n[8] = c?.existingPaths),
      (n[9] = u));
  let d = u,
    f;
  return (
    n[10] !== d || n[11] !== l
      ? ((f = { isLoading: l, paths: d }),
        (n[10] = d),
        (n[11] = l),
        (n[12] = f))
      : (f = n[12]),
    f
  );
}
function an(e) {
  return T(e);
}
function on(e, t) {
  let n = sn(e),
    r = sn(t);
  return {
    normalizedGitRoot: n,
    normalizedCwd: r,
    cwdRelativeToGitRoot: cn(n, r),
  };
}
function sn(e) {
  return e == null ? null : T(e).replace(/\/+$/, ``);
}
function cn(e, t) {
  if (e == null || t == null) return null;
  if (t === e) return ``;
  let n = `${e}/`;
  return t.startsWith(n) ? t.slice(n.length) : null;
}
function ln({
  ambiguousSlashPaths: e,
  normalizedCwd: t,
  normalizedGitRoot: n,
}) {
  return n == null || t == null
    ? []
    : e.flatMap((e) => {
        let r = T(e);
        return [A(n, r), A(t, r)];
      });
}
function un({
  ambiguousSlashPaths: e,
  normalizedCwd: t,
  normalizedGitRoot: n,
  existingCandidatePaths: r,
}) {
  return n == null || t == null
    ? new Set()
    : new Set(
        e.filter((e) => {
          let i = T(e),
            a = T(A(n, i)),
            o = T(A(t, i));
          return r.has(o) && !r.has(a);
        }),
      );
}
var dn;
function fn() {
  return (fn = e(() => {
    ((dn = k()), x(), Kt(), a(), s(), o());
  }))();
}
function pn(e, t, n, r) {
  yn != null && (yn.font = `${vn}px system-ui`);
  let i = n > 0 ? gn : 0,
    a = n > 0 ? hn : ``,
    o = [
      { text: n > 0 ? r.formatNumber(n) : ``, color: `currentColor` },
      {
        text:
          e != null && e > 0
            ? r.formatMessage(
                {
                  id: `wham.message.modal.repoAndDiffStats.linesAdded`,
                  defaultMessage: `+{linesAdded}`,
                  description: `Number of lines added`,
                },
                { linesAdded: r.formatNumber(e) },
              )
            : ``,
        color: `var(--color-codex-git-added)`,
      },
      {
        text:
          t != null && t > 0
            ? r.formatMessage(
                {
                  id: `wham.message.modal.repoAndDiffStats.linesRemoved`,
                  defaultMessage: `-{linesRemoved}`,
                  description: `Number of lines removed`,
                },
                { linesRemoved: r.formatNumber(t) },
              )
            : ``,
        color: `var(--color-codex-git-deleted)`,
      },
    ];
  for (let { text: e, color: t } of o)
    e.length !== 0 &&
      (i > 0 && (i += _n),
      (a += `<text x="${i}" y="${gn / 2}" fill="${t}" font-size="${vn}" font-family="system-ui" dominant-baseline="middle" direction="ltr" unicode-bidi="isolate">${(0, mn.default)(e)}</text>`),
      (i += Math.ceil(yn?.measureText(e).width ?? e.length * vn)));
  return {
    body: a,
    height: gn,
    name: `review-file-tree-stats-${e}-${t}-${n}`,
    viewBox: `0 0 ${i} ${gn}`,
    width: i,
  };
}
var mn, hn, gn, _n, vn, yn;
function bn() {
  return (bn = e(() => {
    (S(),
      (mn = t(L(), 1)),
      g(),
      (hn = r(C).body),
      (gn = C.canvas.width),
      (_n = 4),
      (vn = 12),
      (yn =
        typeof OffscreenCanvas > `u`
          ? null
          : new OffscreenCanvas(1, 1).getContext(`2d`)));
  }))();
}
function xn(e) {
  let t = (0, An.c)(52),
    {
      activePath: n,
      allowSelectingActivePath: r,
      cwd: i,
      hostId: a,
      onSelectPath: o,
      commentCountByPath: s,
      entries: c,
      reserveBottomPadding: l,
    } = e,
    d = r !== void 0 && r,
    f = l !== void 0 && l,
    p = m(),
    h;
  t[0] === i
    ? (h = t[1])
    : ((h = i == null ? null : ee(i)), (t[0] = i), (t[1] = h));
  let g = h,
    _;
  t[2] === c ? (_ = t[3]) : ((_ = oe(c)), (t[2] = c), (t[3] = _));
  let v = _,
    y;
  t[4] === v ? (y = t[5]) : ((y = v.map(Dn)), (t[4] = v), (t[5] = y));
  let b = y,
    x;
  t[6] === v ? (x = t[7]) : ((x = v.map(En)), (t[6] = v), (t[7] = x));
  let S = x,
    C;
  t[8] === S
    ? (C = t[9])
    : ((C = S.map(Tn).join(`\0`)), (t[8] = S), (t[9] = C));
  let w = C,
    T;
  t[10] === v
    ? (T = t[11])
    : ((T = new Map(v.map(wn))), (t[10] = v), (t[11] = T));
  let D = T,
    te;
  t[12] === b ? (te = t[13]) : ((te = kn(b)), (t[12] = b), (t[13] = te));
  let O = te,
    k,
    A;
  if (t[14] !== s || t[15] !== v || t[16] !== p) {
    k = new Map();
    for (let { entry: e, treePath: t } of v) {
      let n = s?.get(e.path) ?? 0;
      (e.additions || e.deletions || n !== 0) &&
        k.set(t, {
          icon: pn(e.additions, e.deletions, n, p),
          title:
            e.additions == null || e.deletions == null
              ? e.path
              : p.formatMessage(
                  {
                    id: `codex.review.fileTree.fileChangeSummary`,
                    defaultMessage: `{path}, added lines: {additions, number}, deleted lines: {deletions, number}, comments: {comments, number}`,
                    description: `Accessible description and tooltip giving a file path and its added and deleted lines and review comments in the Code Review file tree`,
                  },
                  {
                    path: e.path,
                    additions: e.additions,
                    deletions: e.deletions,
                    comments: n,
                  },
                ),
        });
    }
    ((A = (0, jn.default)(Array.from(k.values(), Cn), `name`)),
      (t[14] = s),
      (t[15] = v),
      (t[16] = p),
      (t[17] = k),
      (t[18] = A));
  } else ((k = t[17]), (A = t[18]));
  let j = A,
    M;
  t[19] === k
    ? (M = t[20])
    : ((M = new Map(Array.from(k, Sn))), (t[19] = k), (t[20] = M));
  let ne = M,
    P;
  t[21] === k
    ? (P = t[22])
    : ((P = (e) => {
        let { item: t } = e;
        return t.kind === `file` ? (k.get(t.path) ?? null) : null;
      }),
      (t[21] = k),
      (t[22] = P));
  let F = E(P),
    I;
  t[23] !== n || t[24] !== v
    ? ((I = n == null ? void 0 : v.find((e) => e.entry.path === n)?.treePath),
      (t[23] = n),
      (t[24] = v),
      (t[25] = I))
    : (I = t[25]);
  let se = I,
    L;
  t[26] !== n || t[27] !== D || t[28] !== o
    ? ((L = (e) => {
        let t = e.find((e) => D.get(e) != null);
        if (t == null) return;
        let r = D.get(t)?.path;
        r != null && r !== n && o(r);
      }),
      (t[26] = n),
      (t[27] = D),
      (t[28] = o),
      (t[29] = L))
    : (L = t[29]);
  let R = E(L),
    z;
  t[30] !== d || t[31] !== D || t[32] !== o
    ? ((z = (e) => {
        if (!d) return;
        let t = ce(e.nativeEvent);
        if (t == null) return;
        let n = D.get(t)?.path;
        n != null && o(n);
      }),
      (t[30] = d),
      (t[31] = D),
      (t[32] = o),
      (t[33] = z))
    : (z = t[33]);
  let B = z,
    V;
  t[34] === f
    ? (V = t[35])
    : ((V = f ? { paddingTop: ae, paddingBottom: ie } : void 0),
      (t[34] = f),
      (t[35] = V));
  let H;
  t[36] !== se ||
  t[37] !== j ||
  t[38] !== O ||
  t[39] !== S ||
  t[40] !== w ||
  t[41] !== v.length ||
  t[42] !== g ||
  t[43] !== B ||
  t[44] !== R ||
  t[45] !== a ||
  t[46] !== ne ||
  t[47] !== F
    ? ((H =
        v.length > 0
          ? (0, $.jsx)(re, {
              name: `ReviewFileTree`,
              resetKey: w,
              fallback: (0, $.jsx)(N, {
                align: `start`,
                className: `px-2 py-2`,
                children: (0, $.jsx)(u, {
                  id: `codex.review.fileTree.renderError`,
                  defaultMessage: `File tree couldn't render`,
                  description: `Error shown when the review file tree fails to render`,
                }),
              }),
              children: (0, $.jsx)(le, {
                flattenEmptyDirectories: !0,
                cwd: g,
                decorationAlignment: `end`,
                decorationIcons: j,
                hostId: a,
                initialExpandedPaths: O,
                itemHeight: Mn,
                onClick: B,
                onSelectionChange: R,
                paths: S,
                pathDescriptions: ne,
                renderRowDecoration: F,
                selectedPath: se,
                unsafeCSS: `
              [data-item-type='file'] {
                color: var(--color-text-tertiary);
              }

              [data-item-type='file']:hover,
              [data-item-type='file'][aria-selected='true'] {
                color: var(--color-text);
              }
            `,
              }),
            })
          : (0, $.jsx)(On, {})),
      (t[36] = se),
      (t[37] = j),
      (t[38] = O),
      (t[39] = S),
      (t[40] = w),
      (t[41] = v.length),
      (t[42] = g),
      (t[43] = B),
      (t[44] = R),
      (t[45] = a),
      (t[46] = ne),
      (t[47] = F),
      (t[48] = H))
    : (H = t[48]);
  let U;
  return (
    t[49] !== V || t[50] !== H
      ? ((U = (0, $.jsx)(`div`, {
          className: `h-full min-h-0 w-full px-1`,
          style: V,
          children: H,
        })),
        (t[49] = V),
        (t[50] = H),
        (t[51] = U))
      : (U = t[51]),
    U
  );
}
function Sn(e) {
  let [t, n] = e,
    { title: r } = n;
  return [t, r];
}
function Cn(e) {
  let { icon: t } = e;
  return t;
}
function wn(e) {
  let { entry: t, treePath: n } = e;
  return [n, t];
}
function Tn(e) {
  let { displayPath: t, path: n } = e;
  return `${t}\0${n}`;
}
function En(e) {
  let { entry: t, treePath: n } = e;
  return { displayPath: n, path: t.path };
}
function Dn(e) {
  return e.treePath;
}
function On() {
  let e = (0, An.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(N, {
          align: `start`,
          className: `px-2 py-2`,
          children: (0, $.jsx)(u, {
            id: `codex.review.fileSearch.empty`,
            defaultMessage: `No matching files`,
            description: `Empty state shown when the file filter hides all files in review`,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function kn(e) {
  let t = new Set();
  for (let n of e) {
    let e = n.endsWith(`/`) ? n.slice(0, -1) : n,
      r = e.indexOf(`/`);
    for (; r !== -1; ) (t.add(e.slice(0, r)), (r = e.indexOf(`/`, r + 1)));
  }
  return Array.from(t);
}
var An, jn, $, Mn;
function Nn() {
  return (Nn = e(() => {
    ((An = k()),
      (jn = t(w(), 1)),
      j(),
      d(),
      ne(),
      P(),
      se(),
      I(),
      F(),
      y(),
      bn(),
      ($ = b()),
      (Mn = 29));
  }))();
}
export { fn as a, V as c, Zt as i, xn as n, qt as o, Nn as r, R as s, On as t };
//# sourceMappingURL=review-file-tree-pane-e3f6f37fad7b.js.map
