import { t as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t = e((e, t) => {
  (function (n, r) {
    typeof e == `object` && typeof t == `object`
      ? (t.exports = r())
      : typeof define == `function` && define.amd
        ? define([], r)
        : typeof e == `object`
          ? (e.Persona = r())
          : (n.Persona = r());
  })(self, () =>
    (() => {
      var e = {
          7802: (e, t, n) => {
            var r = n(5049),
              i = n(3036),
              a = n(78);
            e.exports = n(1909) || r.call(a, i);
          },
          3036: (e) => {
            e.exports = Function.prototype.apply;
          },
          78: (e) => {
            e.exports = Function.prototype.call;
          },
          6688: (e, t, n) => {
            var r = n(5049),
              i = n(6785),
              a = n(78),
              o = n(7802);
            e.exports = function (e) {
              if (e.length < 1 || typeof e[0] != `function`)
                throw new i(`a function is required`);
              return o(r, a, e);
            };
          },
          1909: (e) => {
            e.exports = typeof Reflect < `u` && Reflect && Reflect.apply;
          },
          2774: (e, t, n) => {
            var r = n(8372),
              i = n(6688),
              a = i([r(`%String.prototype.indexOf%`)]);
            e.exports = function (e, t) {
              var n = r(e, !!t);
              return typeof n == `function` && a(e, `.prototype.`) > -1
                ? i([n])
                : n;
            };
          },
          7848: (e) => {
            var t = Object.defineProperty || !1;
            if (t)
              try {
                t({}, `a`, { value: 1 });
              } catch {
                t = !1;
              }
            e.exports = t;
          },
          8372: (e, t, n) => {
            var r,
              i = n(5846),
              a = n(5293),
              o = n(9055),
              s = n(8888),
              c = n(7900),
              l = n(5389),
              u = n(6785),
              d = n(4055),
              f = n(716),
              p = n(7450),
              m = n(3774),
              h = n(7552),
              g = n(5874),
              _ = n(9292),
              v = n(6071),
              y = Function,
              b = function (e) {
                try {
                  return y(`"use strict"; return (` + e + `).constructor;`)();
                } catch {}
              },
              x = n(6692),
              S = n(7848),
              C = function () {
                throw new u();
              },
              w = x
                ? (function () {
                    try {
                      return C;
                    } catch {
                      try {
                        return x(arguments, `callee`).get;
                      } catch {
                        return C;
                      }
                    }
                  })()
                : C,
              T = n(5634)(),
              E = n(7106),
              D = n(3766),
              O = n(6822),
              k = n(3036),
              A = n(78),
              j = {},
              M = typeof Uint8Array < `u` && E ? E(Uint8Array) : r,
              N = {
                __proto__: null,
                "%AggregateError%":
                  typeof AggregateError > `u` ? r : AggregateError,
                "%Array%": Array,
                "%ArrayBuffer%": typeof ArrayBuffer > `u` ? r : ArrayBuffer,
                "%ArrayIteratorPrototype%":
                  T && E ? E([][Symbol.iterator]()) : r,
                "%AsyncFromSyncIteratorPrototype%": r,
                "%AsyncFunction%": j,
                "%AsyncGenerator%": j,
                "%AsyncGeneratorFunction%": j,
                "%AsyncIteratorPrototype%": j,
                "%Atomics%": typeof Atomics > `u` ? r : Atomics,
                "%BigInt%": typeof BigInt > `u` ? r : BigInt,
                "%BigInt64Array%":
                  typeof BigInt64Array > `u` ? r : BigInt64Array,
                "%BigUint64Array%":
                  typeof BigUint64Array > `u` ? r : BigUint64Array,
                "%Boolean%": Boolean,
                "%DataView%": typeof DataView > `u` ? r : DataView,
                "%Date%": Date,
                "%decodeURI%": decodeURI,
                "%decodeURIComponent%": decodeURIComponent,
                "%encodeURI%": encodeURI,
                "%encodeURIComponent%": encodeURIComponent,
                "%Error%": a,
                "%eval%": eval,
                "%EvalError%": o,
                "%Float32Array%": typeof Float32Array > `u` ? r : Float32Array,
                "%Float64Array%": typeof Float64Array > `u` ? r : Float64Array,
                "%FinalizationRegistry%":
                  typeof FinalizationRegistry > `u` ? r : FinalizationRegistry,
                "%Function%": y,
                "%GeneratorFunction%": j,
                "%Int8Array%": typeof Int8Array > `u` ? r : Int8Array,
                "%Int16Array%": typeof Int16Array > `u` ? r : Int16Array,
                "%Int32Array%": typeof Int32Array > `u` ? r : Int32Array,
                "%isFinite%": isFinite,
                "%isNaN%": isNaN,
                "%IteratorPrototype%": T && E ? E(E([][Symbol.iterator]())) : r,
                "%JSON%": typeof JSON == `object` ? JSON : r,
                "%Map%": typeof Map > `u` ? r : Map,
                "%MapIteratorPrototype%":
                  typeof Map < `u` && T && E
                    ? E(new Map()[Symbol.iterator]())
                    : r,
                "%Math%": Math,
                "%Number%": Number,
                "%Object%": i,
                "%Object.getOwnPropertyDescriptor%": x,
                "%parseFloat%": parseFloat,
                "%parseInt%": parseInt,
                "%Promise%": typeof Promise > `u` ? r : Promise,
                "%Proxy%": typeof Proxy > `u` ? r : Proxy,
                "%RangeError%": s,
                "%ReferenceError%": c,
                "%Reflect%": typeof Reflect > `u` ? r : Reflect,
                "%RegExp%": RegExp,
                "%Set%": typeof Set > `u` ? r : Set,
                "%SetIteratorPrototype%":
                  typeof Set < `u` && T && E
                    ? E(new Set()[Symbol.iterator]())
                    : r,
                "%SharedArrayBuffer%":
                  typeof SharedArrayBuffer > `u` ? r : SharedArrayBuffer,
                "%String%": String,
                "%StringIteratorPrototype%":
                  T && E ? E(``[Symbol.iterator]()) : r,
                "%Symbol%": T ? Symbol : r,
                "%SyntaxError%": l,
                "%ThrowTypeError%": w,
                "%TypedArray%": M,
                "%TypeError%": u,
                "%Uint8Array%": typeof Uint8Array > `u` ? r : Uint8Array,
                "%Uint8ClampedArray%":
                  typeof Uint8ClampedArray > `u` ? r : Uint8ClampedArray,
                "%Uint16Array%": typeof Uint16Array > `u` ? r : Uint16Array,
                "%Uint32Array%": typeof Uint32Array > `u` ? r : Uint32Array,
                "%URIError%": d,
                "%WeakMap%": typeof WeakMap > `u` ? r : WeakMap,
                "%WeakRef%": typeof WeakRef > `u` ? r : WeakRef,
                "%WeakSet%": typeof WeakSet > `u` ? r : WeakSet,
                "%Function.prototype.call%": A,
                "%Function.prototype.apply%": k,
                "%Object.defineProperty%": S,
                "%Object.getPrototypeOf%": D,
                "%Math.abs%": f,
                "%Math.floor%": p,
                "%Math.max%": m,
                "%Math.min%": h,
                "%Math.pow%": g,
                "%Math.round%": _,
                "%Math.sign%": v,
                "%Reflect.getPrototypeOf%": O,
              };
            if (E)
              try {
                null.error;
              } catch (e) {
                N[`%Error.prototype%`] = E(E(e));
              }
            var P = function e(t) {
                var n;
                if (t === `%AsyncFunction%`) n = b(`async function () {}`);
                else if (t === `%GeneratorFunction%`) n = b(`function* () {}`);
                else if (t === `%AsyncGeneratorFunction%`)
                  n = b(`async function* () {}`);
                else if (t === `%AsyncGenerator%`) {
                  var r = e(`%AsyncGeneratorFunction%`);
                  r && (n = r.prototype);
                } else if (t === `%AsyncIteratorPrototype%`) {
                  var i = e(`%AsyncGenerator%`);
                  i && E && (n = E(i.prototype));
                }
                return ((N[t] = n), n);
              },
              F = {
                __proto__: null,
                "%ArrayBufferPrototype%": [`ArrayBuffer`, `prototype`],
                "%ArrayPrototype%": [`Array`, `prototype`],
                "%ArrayProto_entries%": [`Array`, `prototype`, `entries`],
                "%ArrayProto_forEach%": [`Array`, `prototype`, `forEach`],
                "%ArrayProto_keys%": [`Array`, `prototype`, `keys`],
                "%ArrayProto_values%": [`Array`, `prototype`, `values`],
                "%AsyncFunctionPrototype%": [`AsyncFunction`, `prototype`],
                "%AsyncGenerator%": [`AsyncGeneratorFunction`, `prototype`],
                "%AsyncGeneratorPrototype%": [
                  `AsyncGeneratorFunction`,
                  `prototype`,
                  `prototype`,
                ],
                "%BooleanPrototype%": [`Boolean`, `prototype`],
                "%DataViewPrototype%": [`DataView`, `prototype`],
                "%DatePrototype%": [`Date`, `prototype`],
                "%ErrorPrototype%": [`Error`, `prototype`],
                "%EvalErrorPrototype%": [`EvalError`, `prototype`],
                "%Float32ArrayPrototype%": [`Float32Array`, `prototype`],
                "%Float64ArrayPrototype%": [`Float64Array`, `prototype`],
                "%FunctionPrototype%": [`Function`, `prototype`],
                "%Generator%": [`GeneratorFunction`, `prototype`],
                "%GeneratorPrototype%": [
                  `GeneratorFunction`,
                  `prototype`,
                  `prototype`,
                ],
                "%Int8ArrayPrototype%": [`Int8Array`, `prototype`],
                "%Int16ArrayPrototype%": [`Int16Array`, `prototype`],
                "%Int32ArrayPrototype%": [`Int32Array`, `prototype`],
                "%JSONParse%": [`JSON`, `parse`],
                "%JSONStringify%": [`JSON`, `stringify`],
                "%MapPrototype%": [`Map`, `prototype`],
                "%NumberPrototype%": [`Number`, `prototype`],
                "%ObjectPrototype%": [`Object`, `prototype`],
                "%ObjProto_toString%": [`Object`, `prototype`, `toString`],
                "%ObjProto_valueOf%": [`Object`, `prototype`, `valueOf`],
                "%PromisePrototype%": [`Promise`, `prototype`],
                "%PromiseProto_then%": [`Promise`, `prototype`, `then`],
                "%Promise_all%": [`Promise`, `all`],
                "%Promise_reject%": [`Promise`, `reject`],
                "%Promise_resolve%": [`Promise`, `resolve`],
                "%RangeErrorPrototype%": [`RangeError`, `prototype`],
                "%ReferenceErrorPrototype%": [`ReferenceError`, `prototype`],
                "%RegExpPrototype%": [`RegExp`, `prototype`],
                "%SetPrototype%": [`Set`, `prototype`],
                "%SharedArrayBufferPrototype%": [
                  `SharedArrayBuffer`,
                  `prototype`,
                ],
                "%StringPrototype%": [`String`, `prototype`],
                "%SymbolPrototype%": [`Symbol`, `prototype`],
                "%SyntaxErrorPrototype%": [`SyntaxError`, `prototype`],
                "%TypedArrayPrototype%": [`TypedArray`, `prototype`],
                "%TypeErrorPrototype%": [`TypeError`, `prototype`],
                "%Uint8ArrayPrototype%": [`Uint8Array`, `prototype`],
                "%Uint8ClampedArrayPrototype%": [
                  `Uint8ClampedArray`,
                  `prototype`,
                ],
                "%Uint16ArrayPrototype%": [`Uint16Array`, `prototype`],
                "%Uint32ArrayPrototype%": [`Uint32Array`, `prototype`],
                "%URIErrorPrototype%": [`URIError`, `prototype`],
                "%WeakMapPrototype%": [`WeakMap`, `prototype`],
                "%WeakSetPrototype%": [`WeakSet`, `prototype`],
              },
              I = n(5049),
              L = n(5215),
              R = I.call(A, Array.prototype.concat),
              z = I.call(k, Array.prototype.splice),
              B = I.call(A, String.prototype.replace),
              V = I.call(A, String.prototype.slice),
              H = I.call(A, RegExp.prototype.exec),
              U =
                /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g,
              W = /\\(\\)?/g,
              G = function (e, t) {
                var n,
                  r = e;
                if ((L(F, r) && (r = `%` + (n = F[r])[0] + `%`), L(N, r))) {
                  var i = N[r];
                  if ((i === j && (i = P(r)), i === void 0 && !t))
                    throw new u(
                      `intrinsic ` +
                        e +
                        ` exists, but is not available. Please file an issue!`,
                    );
                  return { alias: n, name: r, value: i };
                }
                throw new l(`intrinsic ` + e + ` does not exist!`);
              };
            e.exports = function (e, t) {
              if (typeof e != `string` || e.length === 0)
                throw new u(`intrinsic name must be a non-empty string`);
              if (arguments.length > 1 && typeof t != `boolean`)
                throw new u(`"allowMissing" argument must be a boolean`);
              if (H(/^%?[^%]*%?$/, e) === null)
                throw new l(
                  "`%` may not be present anywhere but at the beginning and end of the intrinsic name",
                );
              var n = (function (e) {
                  var t = V(e, 0, 1),
                    n = V(e, -1);
                  if (t === `%` && n !== `%`)
                    throw new l(
                      "invalid intrinsic syntax, expected closing `%`",
                    );
                  if (n === `%` && t !== `%`)
                    throw new l(
                      "invalid intrinsic syntax, expected opening `%`",
                    );
                  var r = [];
                  return (
                    B(e, U, function (e, t, n, i) {
                      r[r.length] = n ? B(i, W, `$1`) : t || e;
                    }),
                    r
                  );
                })(e),
                r = n.length > 0 ? n[0] : ``,
                i = G(`%` + r + `%`, t),
                a = i.name,
                o = i.value,
                s = !1,
                c = i.alias;
              c && ((r = c[0]), z(n, R([0, 1], c)));
              for (var d = 1, f = !0; d < n.length; d += 1) {
                var p = n[d],
                  m = V(p, 0, 1),
                  h = V(p, -1);
                if (
                  (m === `"` ||
                    m === `'` ||
                    m === "`" ||
                    h === `"` ||
                    h === `'` ||
                    h === "`") &&
                  m !== h
                )
                  throw new l(
                    `property names with quotes must have matching quotes`,
                  );
                if (
                  ((p !== `constructor` && f) || (s = !0),
                  L(N, (a = `%` + (r += `.` + p) + `%`)))
                )
                  o = N[a];
                else if (o != null) {
                  if (!(p in o)) {
                    if (!t)
                      throw new u(
                        `base intrinsic for ` +
                          e +
                          ` exists, but the property is not available.`,
                      );
                    return;
                  }
                  if (x && d + 1 >= n.length) {
                    var g = x(o, p);
                    o =
                      (f = !!g) && `get` in g && !(`originalValue` in g.get)
                        ? g.get
                        : o[p];
                  } else ((f = L(o, p)), (o = o[p]));
                  f && !s && (N[a] = o);
                }
              }
              return o;
            };
          },
          8160: (e) => {
            e.exports = Object.getOwnPropertyDescriptor;
          },
          6692: (e, t, n) => {
            var r = n(8160);
            if (r)
              try {
                r([], `length`);
              } catch {
                r = null;
              }
            e.exports = r;
          },
          5634: (e, t, n) => {
            var r = typeof Symbol < `u` && Symbol,
              i = n(9576);
            e.exports = function () {
              return (
                typeof r == `function` &&
                typeof Symbol == `function` &&
                typeof r(`foo`) == `symbol` &&
                typeof Symbol(`bar`) == `symbol` &&
                i()
              );
            };
          },
          9576: (e) => {
            e.exports = function () {
              if (
                typeof Symbol != `function` ||
                typeof Object.getOwnPropertySymbols != `function`
              )
                return !1;
              if (typeof Symbol.iterator == `symbol`) return !0;
              var e = {},
                t = Symbol(`test`),
                n = Object(t);
              if (
                typeof t == `string` ||
                Object.prototype.toString.call(t) !== `[object Symbol]` ||
                Object.prototype.toString.call(n) !== `[object Symbol]`
              )
                return !1;
              for (var r in ((e[t] = 42), e)) return !1;
              if (
                (typeof Object.keys == `function` &&
                  Object.keys(e).length !== 0) ||
                (typeof Object.getOwnPropertyNames == `function` &&
                  Object.getOwnPropertyNames(e).length !== 0)
              )
                return !1;
              var i = Object.getOwnPropertySymbols(e);
              if (
                i.length !== 1 ||
                i[0] !== t ||
                !Object.prototype.propertyIsEnumerable.call(e, t)
              )
                return !1;
              if (typeof Object.getOwnPropertyDescriptor == `function`) {
                var a = Object.getOwnPropertyDescriptor(e, t);
                if (a.value !== 42 || !0 !== a.enumerable) return !1;
              }
              return !0;
            };
          },
          9302: (e, t, n) => {
            var r,
              i = n(6688),
              a = n(8952);
            try {
              r = [].__proto__ === Array.prototype;
            } catch (e) {
              if (
                !e ||
                typeof e != `object` ||
                !(`code` in e) ||
                e.code !== `ERR_PROTO_ACCESS`
              )
                throw e;
            }
            var o = !!r && a && a(Object.prototype, `__proto__`),
              s = Object,
              c = s.getPrototypeOf;
            e.exports =
              o && typeof o.get == `function`
                ? i([o.get])
                : typeof c == `function` &&
                  function (e) {
                    return c(e == null ? e : s(e));
                  };
          },
          6332: (e) => {
            e.exports = Object.getOwnPropertyDescriptor;
          },
          8952: (e, t, n) => {
            var r = n(6332);
            if (r)
              try {
                r([], `length`);
              } catch {
                r = null;
              }
            e.exports = r;
          },
          9055: (e) => {
            e.exports = EvalError;
          },
          5293: (e) => {
            e.exports = Error;
          },
          8888: (e) => {
            e.exports = RangeError;
          },
          7900: (e) => {
            e.exports = ReferenceError;
          },
          5389: (e) => {
            e.exports = SyntaxError;
          },
          6785: (e) => {
            e.exports = TypeError;
          },
          4055: (e) => {
            e.exports = URIError;
          },
          5846: (e) => {
            e.exports = Object;
          },
          2719: (e) => {
            var t = Object.prototype.toString,
              n = Math.max,
              r = function (e, t) {
                for (var n = [], r = 0; r < e.length; r += 1) n[r] = e[r];
                for (var i = 0; i < t.length; i += 1) n[i + e.length] = t[i];
                return n;
              };
            e.exports = function (e) {
              var i = this;
              if (typeof i != `function` || t.apply(i) !== `[object Function]`)
                throw TypeError(
                  `Function.prototype.bind called on incompatible ` + i,
                );
              for (
                var a,
                  o = (function (e, t) {
                    for (var n = [], r = 1, i = 0; r < e.length; r += 1, i += 1)
                      n[i] = e[r];
                    return n;
                  })(arguments),
                  s = n(0, i.length - o.length),
                  c = [],
                  l = 0;
                l < s;
                l++
              )
                c[l] = `$` + l;
              if (
                ((a = Function(
                  `binder`,
                  `return function (` +
                    (function (e, t) {
                      for (var n = ``, r = 0; r < e.length; r += 1)
                        ((n += e[r]), r + 1 < e.length && (n += `,`));
                      return n;
                    })(c) +
                    `){ return binder.apply(this,arguments); }`,
                )(function () {
                  if (this instanceof a) {
                    var t = i.apply(this, r(o, arguments));
                    return Object(t) === t ? t : this;
                  }
                  return i.apply(e, r(o, arguments));
                })),
                i.prototype)
              ) {
                var u = function () {};
                ((u.prototype = i.prototype),
                  (a.prototype = new u()),
                  (u.prototype = null));
              }
              return a;
            };
          },
          5049: (e, t, n) => {
            var r = n(2719);
            e.exports = Function.prototype.bind || r;
          },
          3766: (e, t, n) => {
            e.exports = n(5846).getPrototypeOf || null;
          },
          6822: (e) => {
            e.exports =
              (typeof Reflect < `u` && Reflect.getPrototypeOf) || null;
          },
          7106: (e, t, n) => {
            var r = n(6822),
              i = n(3766),
              a = n(9302);
            e.exports = r
              ? function (e) {
                  return r(e);
                }
              : i
                ? function (e) {
                    if (!e || (typeof e != `object` && typeof e != `function`))
                      throw TypeError(`getProto: not an object`);
                    return i(e);
                  }
                : a
                  ? function (e) {
                      return a(e);
                    }
                  : null;
          },
          5215: (e, t, n) => {
            var r = Function.prototype.call,
              i = Object.prototype.hasOwnProperty;
            e.exports = n(5049).call(r, i);
          },
          2709: (e, t, n) => {
            var r,
              i = /[^\x00-\x2f\x3a-\x40\x5b-\x60\x7b-\x7f]+/g,
              a = /[\xc0-\xd6\xd8-\xf6\xf8-\xff\u0100-\u017f]/g,
              o = `\\ud800-\\udfff`,
              s = `\\u2700-\\u27bf`,
              c = `a-z\\xdf-\\xf6\\xf8-\\xff`,
              l = `A-Z\\xc0-\\xd6\\xd8-\\xde`,
              u = `\\xac\\xb1\\xd7\\xf7\\x00-\\x2f\\x3a-\\x40\\x5b-\\x60\\x7b-\\xbf\\u2000-\\u206f \\t\\x0b\\f\\xa0\\ufeff\\n\\r\\u2028\\u2029\\u1680\\u180e\\u2000\\u2001\\u2002\\u2003\\u2004\\u2005\\u2006\\u2007\\u2008\\u2009\\u200a\\u202f\\u205f\\u3000`,
              d = `[` + u + `]`,
              f = `[\\u0300-\\u036f\\ufe20-\\ufe23\\u20d0-\\u20f0]`,
              p = `\\d+`,
              m = `[` + s + `]`,
              h = `[` + c + `]`,
              g = `[^` + o + u + p + s + c + l + `]`,
              _ = `(?:\\ud83c[\\udde6-\\uddff]){2}`,
              v = `[\\ud800-\\udbff][\\udc00-\\udfff]`,
              y = `[` + l + `]`,
              b = `(?:` + h + `|` + g + `)`,
              x = `(?:` + y + `|` + g + `)`,
              S = `(?:['’](?:d|ll|m|re|s|t|ve))?`,
              C = `(?:['’](?:D|LL|M|RE|S|T|VE))?`,
              w = `(?:` + f + `|\\ud83c[\\udffb-\\udfff])?`,
              T = `[\\ufe0e\\ufe0f]?`,
              E =
                T +
                w +
                `(?:\\u200d(?:` +
                [`[^` + o + `]`, _, v].join(`|`) +
                `)` +
                T +
                w +
                `)*`,
              D = `(?:` + [m, _, v].join(`|`) + `)` + E,
              O = RegExp(`['’]`, `g`),
              k = RegExp(f, `g`),
              A = RegExp(
                [
                  y + `?` + h + `+` + S + `(?=` + [d, y, `$`].join(`|`) + `)`,
                  x + `+` + C + `(?=` + [d, y + b, `$`].join(`|`) + `)`,
                  y + `?` + b + `+` + S,
                  y + `+` + C,
                  p,
                  D,
                ].join(`|`),
                `g`,
              ),
              j =
                /[a-z][A-Z]|[A-Z]{2,}[a-z]|[0-9][a-zA-Z]|[a-zA-Z][0-9]|[^a-zA-Z0-9 ]/,
              M = typeof n.g == `object` && n.g && n.g.Object === Object && n.g,
              N =
                typeof self == `object` &&
                self &&
                self.Object === Object &&
                self,
              P = M || N || Function(`return this`)(),
              F =
                ((r = {
                  À: `A`,
                  Á: `A`,
                  Â: `A`,
                  Ã: `A`,
                  Ä: `A`,
                  Å: `A`,
                  à: `a`,
                  á: `a`,
                  â: `a`,
                  ã: `a`,
                  ä: `a`,
                  å: `a`,
                  Ç: `C`,
                  ç: `c`,
                  Ð: `D`,
                  ð: `d`,
                  È: `E`,
                  É: `E`,
                  Ê: `E`,
                  Ë: `E`,
                  è: `e`,
                  é: `e`,
                  ê: `e`,
                  ë: `e`,
                  Ì: `I`,
                  Í: `I`,
                  Î: `I`,
                  Ï: `I`,
                  ì: `i`,
                  í: `i`,
                  î: `i`,
                  ï: `i`,
                  Ñ: `N`,
                  ñ: `n`,
                  Ò: `O`,
                  Ó: `O`,
                  Ô: `O`,
                  Õ: `O`,
                  Ö: `O`,
                  Ø: `O`,
                  ò: `o`,
                  ó: `o`,
                  ô: `o`,
                  õ: `o`,
                  ö: `o`,
                  ø: `o`,
                  Ù: `U`,
                  Ú: `U`,
                  Û: `U`,
                  Ü: `U`,
                  ù: `u`,
                  ú: `u`,
                  û: `u`,
                  ü: `u`,
                  Ý: `Y`,
                  ý: `y`,
                  ÿ: `y`,
                  Æ: `Ae`,
                  æ: `ae`,
                  Þ: `Th`,
                  þ: `th`,
                  ß: `ss`,
                  Ā: `A`,
                  Ă: `A`,
                  Ą: `A`,
                  ā: `a`,
                  ă: `a`,
                  ą: `a`,
                  Ć: `C`,
                  Ĉ: `C`,
                  Ċ: `C`,
                  Č: `C`,
                  ć: `c`,
                  ĉ: `c`,
                  ċ: `c`,
                  č: `c`,
                  Ď: `D`,
                  Đ: `D`,
                  ď: `d`,
                  đ: `d`,
                  Ē: `E`,
                  Ĕ: `E`,
                  Ė: `E`,
                  Ę: `E`,
                  Ě: `E`,
                  ē: `e`,
                  ĕ: `e`,
                  ė: `e`,
                  ę: `e`,
                  ě: `e`,
                  Ĝ: `G`,
                  Ğ: `G`,
                  Ġ: `G`,
                  Ģ: `G`,
                  ĝ: `g`,
                  ğ: `g`,
                  ġ: `g`,
                  ģ: `g`,
                  Ĥ: `H`,
                  Ħ: `H`,
                  ĥ: `h`,
                  ħ: `h`,
                  Ĩ: `I`,
                  Ī: `I`,
                  Ĭ: `I`,
                  Į: `I`,
                  İ: `I`,
                  ĩ: `i`,
                  ī: `i`,
                  ĭ: `i`,
                  į: `i`,
                  ı: `i`,
                  Ĵ: `J`,
                  ĵ: `j`,
                  Ķ: `K`,
                  ķ: `k`,
                  ĸ: `k`,
                  Ĺ: `L`,
                  Ļ: `L`,
                  Ľ: `L`,
                  Ŀ: `L`,
                  Ł: `L`,
                  ĺ: `l`,
                  ļ: `l`,
                  ľ: `l`,
                  ŀ: `l`,
                  ł: `l`,
                  Ń: `N`,
                  Ņ: `N`,
                  Ň: `N`,
                  Ŋ: `N`,
                  ń: `n`,
                  ņ: `n`,
                  ň: `n`,
                  ŋ: `n`,
                  Ō: `O`,
                  Ŏ: `O`,
                  Ő: `O`,
                  ō: `o`,
                  ŏ: `o`,
                  ő: `o`,
                  Ŕ: `R`,
                  Ŗ: `R`,
                  Ř: `R`,
                  ŕ: `r`,
                  ŗ: `r`,
                  ř: `r`,
                  Ś: `S`,
                  Ŝ: `S`,
                  Ş: `S`,
                  Š: `S`,
                  ś: `s`,
                  ŝ: `s`,
                  ş: `s`,
                  š: `s`,
                  Ţ: `T`,
                  Ť: `T`,
                  Ŧ: `T`,
                  ţ: `t`,
                  ť: `t`,
                  ŧ: `t`,
                  Ũ: `U`,
                  Ū: `U`,
                  Ŭ: `U`,
                  Ů: `U`,
                  Ű: `U`,
                  Ų: `U`,
                  ũ: `u`,
                  ū: `u`,
                  ŭ: `u`,
                  ů: `u`,
                  ű: `u`,
                  ų: `u`,
                  Ŵ: `W`,
                  ŵ: `w`,
                  Ŷ: `Y`,
                  ŷ: `y`,
                  Ÿ: `Y`,
                  Ź: `Z`,
                  Ż: `Z`,
                  Ž: `Z`,
                  ź: `z`,
                  ż: `z`,
                  ž: `z`,
                  Ĳ: `IJ`,
                  ĳ: `ij`,
                  Œ: `Oe`,
                  œ: `oe`,
                  ŉ: `'n`,
                  ſ: `ss`,
                }),
                function (e) {
                  return r?.[e];
                }),
              I = Object.prototype.toString,
              L = P.Symbol,
              R = L ? L.prototype : void 0,
              z = R ? R.toString : void 0;
            function B(e) {
              return e == null
                ? ``
                : (function (e) {
                    if (typeof e == `string`) return e;
                    if (
                      (function (e) {
                        return (
                          typeof e == `symbol` ||
                          ((function (e) {
                            return !!e && typeof e == `object`;
                          })(e) &&
                            I.call(e) == `[object Symbol]`)
                        );
                      })(e)
                    )
                      return z ? z.call(e) : ``;
                    var t = e + ``;
                    return t == `0` && 1 / e == -1 / 0 ? `-0` : t;
                  })(e);
            }
            var V;
            e.exports =
              ((V = function (e, t, n) {
                return e + (n ? `-` : ``) + t.toLowerCase();
              }),
              function (e) {
                return (function (e, t, n, r) {
                  for (var i = -1, a = e ? e.length : 0; ++i < a; )
                    n = t(n, e[i], i, e);
                  return n;
                })(
                  (function (e, t, n) {
                    return (
                      (e = B(e)),
                      t === void 0
                        ? (function (e) {
                            return j.test(e);
                          })(e)
                          ? (function (e) {
                              return e.match(A) || [];
                            })(e)
                          : (function (e) {
                              return e.match(i) || [];
                            })(e)
                        : e.match(t) || []
                    );
                  })(
                    (function (e) {
                      return (e = B(e)) && e.replace(a, F).replace(k, ``);
                    })(e).replace(O, ``),
                  ),
                  V,
                  ``,
                );
              });
          },
          716: (e) => {
            e.exports = Math.abs;
          },
          7450: (e) => {
            e.exports = Math.floor;
          },
          713: (e) => {
            e.exports =
              Number.isNaN ||
              function (e) {
                return e != e;
              };
          },
          3774: (e) => {
            e.exports = Math.max;
          },
          7552: (e) => {
            e.exports = Math.min;
          },
          5874: (e) => {
            e.exports = Math.pow;
          },
          9292: (e) => {
            e.exports = Math.round;
          },
          6071: (e, t, n) => {
            var r = n(713);
            e.exports = function (e) {
              return r(e) || e === 0 ? e : e < 0 ? -1 : 1;
            };
          },
          5937: (e, t, n) => {
            var r = typeof Map == `function` && Map.prototype,
              i =
                Object.getOwnPropertyDescriptor && r
                  ? Object.getOwnPropertyDescriptor(Map.prototype, `size`)
                  : null,
              a = r && i && typeof i.get == `function` ? i.get : null,
              o = r && Map.prototype.forEach,
              s = typeof Set == `function` && Set.prototype,
              c =
                Object.getOwnPropertyDescriptor && s
                  ? Object.getOwnPropertyDescriptor(Set.prototype, `size`)
                  : null,
              l = s && c && typeof c.get == `function` ? c.get : null,
              u = s && Set.prototype.forEach,
              d =
                typeof WeakMap == `function` && WeakMap.prototype
                  ? WeakMap.prototype.has
                  : null,
              f =
                typeof WeakSet == `function` && WeakSet.prototype
                  ? WeakSet.prototype.has
                  : null,
              p =
                typeof WeakRef == `function` && WeakRef.prototype
                  ? WeakRef.prototype.deref
                  : null,
              m = Boolean.prototype.valueOf,
              h = Object.prototype.toString,
              g = Function.prototype.toString,
              _ = String.prototype.match,
              v = String.prototype.slice,
              y = String.prototype.replace,
              b = String.prototype.toUpperCase,
              x = String.prototype.toLowerCase,
              S = RegExp.prototype.test,
              C = Array.prototype.concat,
              w = Array.prototype.join,
              T = Array.prototype.slice,
              E = Math.floor,
              D = typeof BigInt == `function` ? BigInt.prototype.valueOf : null,
              O = Object.getOwnPropertySymbols,
              k =
                typeof Symbol == `function` &&
                typeof Symbol.iterator == `symbol`
                  ? Symbol.prototype.toString
                  : null,
              A =
                typeof Symbol == `function` &&
                typeof Symbol.iterator == `object`,
              j =
                typeof Symbol == `function` && Symbol.toStringTag
                  ? Symbol.toStringTag
                  : null,
              M = Object.prototype.propertyIsEnumerable,
              N =
                (typeof Reflect == `function`
                  ? Reflect.getPrototypeOf
                  : Object.getPrototypeOf) ||
                ([].__proto__ === Array.prototype
                  ? function (e) {
                      return e.__proto__;
                    }
                  : null);
            function P(e, t) {
              if (
                e === 1 / 0 ||
                e === -1 / 0 ||
                e != e ||
                (e && e > -1e3 && e < 1e3) ||
                S.call(/e/, t)
              )
                return t;
              var n = /[0-9](?=(?:[0-9]{3})+(?![0-9]))/g;
              if (typeof e == `number`) {
                var r = e < 0 ? -E(-e) : E(e);
                if (r !== e) {
                  var i = String(r),
                    a = v.call(t, i.length + 1);
                  return (
                    y.call(i, n, `$&_`) +
                    `.` +
                    y.call(y.call(a, /([0-9]{3})/g, `$&_`), /_$/, ``)
                  );
                }
              }
              return y.call(t, n, `$&_`);
            }
            var F = n(2634),
              I = F.custom,
              L = G(I) ? I : null,
              R = { __proto__: null, double: `"`, single: `'` },
              z = { __proto__: null, double: /(["\\])/g, single: /(['\\])/g };
            function B(e, t, n) {
              var r = R[n.quoteStyle || t];
              return r + e + r;
            }
            function V(e) {
              return y.call(String(e), /"/g, `&quot;`);
            }
            function H(e) {
              return (
                !j || !(typeof e == `object` && (j in e || e[j] !== void 0))
              );
            }
            function U(e) {
              return J(e) === `[object Array]` && H(e);
            }
            function W(e) {
              return J(e) === `[object RegExp]` && H(e);
            }
            function G(e) {
              if (A) return e && typeof e == `object` && e instanceof Symbol;
              if (typeof e == `symbol`) return !0;
              if (!e || typeof e != `object` || !k) return !1;
              try {
                return (k.call(e), !0);
              } catch {}
              return !1;
            }
            e.exports = function e(t, r, i, s) {
              var c = r || {};
              if (q(c, `quoteStyle`) && !q(R, c.quoteStyle))
                throw TypeError(
                  `option "quoteStyle" must be "single" or "double"`,
                );
              if (
                q(c, `maxStringLength`) &&
                (typeof c.maxStringLength == `number`
                  ? c.maxStringLength < 0 && c.maxStringLength !== 1 / 0
                  : c.maxStringLength !== null)
              )
                throw TypeError(
                  'option "maxStringLength", if provided, must be a positive integer, Infinity, or `null`',
                );
              var h = !q(c, `customInspect`) || c.customInspect;
              if (typeof h != `boolean` && h !== `symbol`)
                throw TypeError(
                  "option \"customInspect\", if provided, must be `true`, `false`, or `'symbol'`",
                );
              if (
                q(c, `indent`) &&
                c.indent !== null &&
                c.indent !== `	` &&
                !(parseInt(c.indent, 10) === c.indent && c.indent > 0)
              )
                throw TypeError(
                  'option "indent" must be "\\t", an integer > 0, or `null`',
                );
              if (
                q(c, `numericSeparator`) &&
                typeof c.numericSeparator != `boolean`
              )
                throw TypeError(
                  'option "numericSeparator", if provided, must be `true` or `false`',
                );
              var b = c.numericSeparator;
              if (t === void 0) return `undefined`;
              if (t === null) return `null`;
              if (typeof t == `boolean`) return t ? `true` : `false`;
              if (typeof t == `string`) return te(t, c);
              if (typeof t == `number`) {
                if (t === 0) return 1 / 0 / t > 0 ? `0` : `-0`;
                var S = String(t);
                return b ? P(t, S) : S;
              }
              if (typeof t == `bigint`) {
                var E = String(t) + `n`;
                return b ? P(t, E) : E;
              }
              var O = c.depth === void 0 ? 5 : c.depth;
              if (
                (i === void 0 && (i = 0),
                i >= O && O > 0 && typeof t == `object`)
              )
                return U(t) ? `[Array]` : `[Object]`;
              var I,
                z = (function (e, t) {
                  var n;
                  if (e.indent === `	`) n = `	`;
                  else {
                    if (!(typeof e.indent == `number` && e.indent > 0))
                      return null;
                    n = w.call(Array(e.indent + 1), ` `);
                  }
                  return { base: n, prev: w.call(Array(t + 1), n) };
                })(c, i);
              if (s === void 0) s = [];
              else if (ee(s, t) >= 0) return `[Circular]`;
              function K(t, n, r) {
                if ((n && (s = T.call(s)).push(n), r)) {
                  var a = { depth: c.depth };
                  return (
                    q(c, `quoteStyle`) && (a.quoteStyle = c.quoteStyle),
                    e(t, a, i + 1, s)
                  );
                }
                return e(t, c, i + 1, s);
              }
              if (typeof t == `function` && !W(t)) {
                var ne = (function (e) {
                    if (e.name) return e.name;
                    var t = _.call(g.call(e), /^function\s*([\w$]+)/);
                    return t ? t[1] : null;
                  })(t),
                  oe = X(t, K);
                return (
                  `[Function` +
                  (ne ? `: ` + ne : ` (anonymous)`) +
                  `]` +
                  (oe.length > 0 ? ` { ` + w.call(oe, `, `) + ` }` : ``)
                );
              }
              if (G(t)) {
                var se = A
                  ? y.call(String(t), /^(Symbol\(.*\))_[^)]*$/, `$1`)
                  : k.call(t);
                return typeof t != `object` || A ? se : Y(se);
              }
              if (
                (I = t) &&
                typeof I == `object` &&
                ((typeof HTMLElement < `u` && I instanceof HTMLElement) ||
                  (typeof I.nodeName == `string` &&
                    typeof I.getAttribute == `function`))
              ) {
                for (
                  var Z = `<` + x.call(String(t.nodeName)),
                    ce = t.attributes || [],
                    Q = 0;
                  Q < ce.length;
                  Q++
                )
                  Z += ` ` + ce[Q].name + `=` + B(V(ce[Q].value), `double`, c);
                return (
                  (Z += `>`),
                  t.childNodes && t.childNodes.length && (Z += `...`),
                  Z + `</` + x.call(String(t.nodeName)) + `>`
                );
              }
              if (U(t)) {
                if (t.length === 0) return `[]`;
                var $ = X(t, K);
                return z &&
                  !(function (e) {
                    for (var t = 0; t < e.length; t++)
                      if (
                        ee(
                          e[t],
                          `
`,
                        ) >= 0
                      )
                        return !1;
                    return !0;
                  })($)
                  ? `[` + ae($, z) + `]`
                  : `[ ` + w.call($, `, `) + ` ]`;
              }
              if (
                (function (e) {
                  return J(e) === `[object Error]` && H(e);
                })(t)
              ) {
                var le = X(t, K);
                return `cause` in Error.prototype ||
                  !(`cause` in t) ||
                  M.call(t, `cause`)
                  ? le.length === 0
                    ? `[` + String(t) + `]`
                    : `{ [` + String(t) + `] ` + w.call(le, `, `) + ` }`
                  : `{ [` +
                      String(t) +
                      `] ` +
                      w.call(C.call(`[cause]: ` + K(t.cause), le), `, `) +
                      ` }`;
              }
              if (typeof t == `object` && h) {
                if (L && typeof t[L] == `function` && F)
                  return F(t, { depth: O - i });
                if (h !== `symbol` && typeof t.inspect == `function`)
                  return t.inspect();
              }
              if (
                (function (e) {
                  if (!a || !e || typeof e != `object`) return !1;
                  try {
                    a.call(e);
                    try {
                      l.call(e);
                    } catch {
                      return !0;
                    }
                    return e instanceof Map;
                  } catch {}
                  return !1;
                })(t)
              ) {
                var ue = [];
                return (
                  o &&
                    o.call(t, function (e, n) {
                      ue.push(K(n, t, !0) + ` => ` + K(e, t));
                    }),
                  ie(`Map`, a.call(t), ue, z)
                );
              }
              if (
                (function (e) {
                  if (!l || !e || typeof e != `object`) return !1;
                  try {
                    l.call(e);
                    try {
                      a.call(e);
                    } catch {
                      return !0;
                    }
                    return e instanceof Set;
                  } catch {}
                  return !1;
                })(t)
              ) {
                var de = [];
                return (
                  u &&
                    u.call(t, function (e) {
                      de.push(K(e, t));
                    }),
                  ie(`Set`, l.call(t), de, z)
                );
              }
              if (
                (function (e) {
                  if (!d || !e || typeof e != `object`) return !1;
                  try {
                    d.call(e, d);
                    try {
                      f.call(e, f);
                    } catch {
                      return !0;
                    }
                    return e instanceof WeakMap;
                  } catch {}
                  return !1;
                })(t)
              )
                return re(`WeakMap`);
              if (
                (function (e) {
                  if (!f || !e || typeof e != `object`) return !1;
                  try {
                    f.call(e, f);
                    try {
                      d.call(e, d);
                    } catch {
                      return !0;
                    }
                    return e instanceof WeakSet;
                  } catch {}
                  return !1;
                })(t)
              )
                return re(`WeakSet`);
              if (
                (function (e) {
                  if (!p || !e || typeof e != `object`) return !1;
                  try {
                    return (p.call(e), !0);
                  } catch {}
                  return !1;
                })(t)
              )
                return re(`WeakRef`);
              if (
                (function (e) {
                  return J(e) === `[object Number]` && H(e);
                })(t)
              )
                return Y(K(Number(t)));
              if (
                (function (e) {
                  if (!e || typeof e != `object` || !D) return !1;
                  try {
                    return (D.call(e), !0);
                  } catch {}
                  return !1;
                })(t)
              )
                return Y(K(D.call(t)));
              if (
                (function (e) {
                  return J(e) === `[object Boolean]` && H(e);
                })(t)
              )
                return Y(m.call(t));
              if (
                (function (e) {
                  return J(e) === `[object String]` && H(e);
                })(t)
              )
                return Y(K(String(t)));
              if (typeof window < `u` && t === window)
                return `{ [object Window] }`;
              if (
                (typeof globalThis < `u` && t === globalThis) ||
                (n.g !== void 0 && t === n.g)
              )
                return `{ [object globalThis] }`;
              if (
                !(function (e) {
                  return J(e) === `[object Date]` && H(e);
                })(t) &&
                !W(t)
              ) {
                var fe = X(t, K),
                  pe = N
                    ? N(t) === Object.prototype
                    : t instanceof Object || t.constructor === Object,
                  me = t instanceof Object ? `` : `null prototype`,
                  he =
                    !pe && j && Object(t) === t && j in t
                      ? v.call(J(t), 8, -1)
                      : me
                        ? `Object`
                        : ``,
                  ge =
                    (pe || typeof t.constructor != `function`
                      ? ``
                      : t.constructor.name
                        ? t.constructor.name + ` `
                        : ``) +
                    (he || me
                      ? `[` +
                        w.call(C.call([], he || [], me || []), `: `) +
                        `] `
                      : ``);
                return fe.length === 0
                  ? ge + `{}`
                  : z
                    ? ge + `{` + ae(fe, z) + `}`
                    : ge + `{ ` + w.call(fe, `, `) + ` }`;
              }
              return String(t);
            };
            var K =
              Object.prototype.hasOwnProperty ||
              function (e) {
                return e in this;
              };
            function q(e, t) {
              return K.call(e, t);
            }
            function J(e) {
              return h.call(e);
            }
            function ee(e, t) {
              if (e.indexOf) return e.indexOf(t);
              for (var n = 0, r = e.length; n < r; n++)
                if (e[n] === t) return n;
              return -1;
            }
            function te(e, t) {
              if (e.length > t.maxStringLength) {
                var n = e.length - t.maxStringLength,
                  r = `... ` + n + ` more character` + (n > 1 ? `s` : ``);
                return te(v.call(e, 0, t.maxStringLength), t) + r;
              }
              var i = z[t.quoteStyle || `single`];
              return (
                (i.lastIndex = 0),
                B(y.call(y.call(e, i, `\\$1`), /[\x00-\x1f]/g, ne), `single`, t)
              );
            }
            function ne(e) {
              var t = e.charCodeAt(0),
                n = { 8: `b`, 9: `t`, 10: `n`, 12: `f`, 13: `r` }[t];
              return n
                ? `\\` + n
                : `\\x` + (t < 16 ? `0` : ``) + b.call(t.toString(16));
            }
            function Y(e) {
              return `Object(` + e + `)`;
            }
            function re(e) {
              return e + ` { ? }`;
            }
            function ie(e, t, n, r) {
              return (
                e + ` (` + t + `) {` + (r ? ae(n, r) : w.call(n, `, `)) + `}`
              );
            }
            function ae(e, t) {
              if (e.length === 0) return ``;
              var n =
                `
` +
                t.prev +
                t.base;
              return (
                n +
                w.call(e, `,` + n) +
                `
` +
                t.prev
              );
            }
            function X(e, t) {
              var n = U(e),
                r = [];
              if (n) {
                r.length = e.length;
                for (var i = 0; i < e.length; i++)
                  r[i] = q(e, i) ? t(e[i], e) : ``;
              }
              var a,
                o = typeof O == `function` ? O(e) : [];
              if (A) {
                a = {};
                for (var s = 0; s < o.length; s++) a[`$` + o[s]] = o[s];
              }
              for (var c in e)
                q(e, c) &&
                  ((n && String(Number(c)) === c && c < e.length) ||
                    (A && a[`$` + c] instanceof Symbol) ||
                    (S.call(/[^\w$]/, c)
                      ? r.push(t(c, e) + `: ` + t(e[c], e))
                      : r.push(c + `: ` + t(e[c], e))));
              if (typeof O == `function`)
                for (var l = 0; l < o.length; l++)
                  M.call(e, o[l]) &&
                    r.push(`[` + t(o[l]) + `]: ` + t(e[o[l]], e));
              return r;
            }
          },
          9647: (e) => {
            var t = String.prototype.replace,
              n = /%20/g,
              r = `RFC3986`;
            e.exports = {
              default: r,
              formatters: {
                RFC1738: function (e) {
                  return t.call(e, n, `+`);
                },
                RFC3986: function (e) {
                  return String(e);
                },
              },
              RFC1738: `RFC1738`,
              RFC3986: r,
            };
          },
          5882: (e, t, n) => {
            var r = n(6738),
              i = n(4662),
              a = n(9647),
              o = Object.prototype.hasOwnProperty,
              s = {
                brackets: function (e) {
                  return e + `[]`;
                },
                comma: `comma`,
                indices: function (e, t) {
                  return e + `[` + t + `]`;
                },
                repeat: function (e) {
                  return e;
                },
              },
              c = Array.isArray,
              l = Array.prototype.push,
              u = function (e, t) {
                l.apply(e, c(t) ? t : [t]);
              },
              d = Date.prototype.toISOString,
              f = a.default,
              p = {
                addQueryPrefix: !1,
                allowDots: !1,
                allowEmptyArrays: !1,
                arrayFormat: `indices`,
                charset: `utf-8`,
                charsetSentinel: !1,
                commaRoundTrip: !1,
                delimiter: `&`,
                encode: !0,
                encodeDotInKeys: !1,
                encoder: i.encode,
                encodeValuesOnly: !1,
                filter: void 0,
                format: f,
                formatter: a.formatters[f],
                indices: !1,
                serializeDate: function (e) {
                  return d.call(e);
                },
                skipNulls: !1,
                strictNullHandling: !1,
              },
              m = {},
              h = function e(
                t,
                n,
                a,
                o,
                s,
                l,
                d,
                f,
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
              ) {
                for (
                  var T, E = t, D = w, O = 0, k = !1;
                  (D = D.get(m)) !== void 0 && !k;

                ) {
                  var A = D.get(t);
                  if (((O += 1), A !== void 0)) {
                    if (A === O) throw RangeError(`Cyclic object value`);
                    k = !0;
                  }
                  D.get(m) === void 0 && (O = 0);
                }
                if (
                  (typeof g == `function`
                    ? (E = g(n, E))
                    : E instanceof Date
                      ? (E = y(E))
                      : a === `comma` &&
                        c(E) &&
                        (E = i.maybeMap(E, function (e) {
                          return e instanceof Date ? y(e) : e;
                        })),
                  E === null)
                ) {
                  if (l) return h && !S ? h(n, p.encoder, C, `key`, b) : n;
                  E = ``;
                }
                if (
                  typeof (T = E) == `string` ||
                  typeof T == `number` ||
                  typeof T == `boolean` ||
                  typeof T == `symbol` ||
                  typeof T == `bigint` ||
                  i.isBuffer(E)
                )
                  return h
                    ? [
                        x(S ? n : h(n, p.encoder, C, `key`, b)) +
                          `=` +
                          x(h(E, p.encoder, C, `value`, b)),
                      ]
                    : [x(n) + `=` + x(String(E))];
                var j,
                  M = [];
                if (E === void 0) return M;
                if (a === `comma` && c(E))
                  (S && h && (E = i.maybeMap(E, h)),
                    (j = [
                      { value: E.length > 0 ? E.join(`,`) || null : void 0 },
                    ]));
                else if (c(g)) j = g;
                else {
                  var N = Object.keys(E);
                  j = _ ? N.sort(_) : N;
                }
                var P = f ? String(n).replace(/\./g, `%2E`) : String(n),
                  F = o && c(E) && E.length === 1 ? P + `[]` : P;
                if (s && c(E) && E.length === 0) return F + `[]`;
                for (var I = 0; I < j.length; ++I) {
                  var L = j[I],
                    R =
                      typeof L == `object` && L && L.value !== void 0
                        ? L.value
                        : E[L];
                  if (!d || R !== null) {
                    var z =
                        v && f ? String(L).replace(/\./g, `%2E`) : String(L),
                      B = c(E)
                        ? typeof a == `function`
                          ? a(F, z)
                          : F
                        : F + (v ? `.` + z : `[` + z + `]`);
                    w.set(t, O);
                    var V = r();
                    (V.set(m, w),
                      u(
                        M,
                        e(
                          R,
                          B,
                          a,
                          o,
                          s,
                          l,
                          d,
                          f,
                          a === `comma` && S && c(E) ? null : h,
                          g,
                          _,
                          v,
                          y,
                          b,
                          x,
                          S,
                          C,
                          V,
                        ),
                      ));
                  }
                }
                return M;
              };
            e.exports = function (e, t) {
              var n,
                i = e,
                l = (function (e) {
                  if (!e) return p;
                  if (
                    e.allowEmptyArrays !== void 0 &&
                    typeof e.allowEmptyArrays != `boolean`
                  )
                    throw TypeError(
                      "`allowEmptyArrays` option can only be `true` or `false`, when provided",
                    );
                  if (
                    e.encodeDotInKeys !== void 0 &&
                    typeof e.encodeDotInKeys != `boolean`
                  )
                    throw TypeError(
                      "`encodeDotInKeys` option can only be `true` or `false`, when provided",
                    );
                  if (
                    e.encoder !== null &&
                    e.encoder !== void 0 &&
                    typeof e.encoder != `function`
                  )
                    throw TypeError(`Encoder has to be a function.`);
                  var t = e.charset || p.charset;
                  if (
                    e.charset !== void 0 &&
                    e.charset !== `utf-8` &&
                    e.charset !== `iso-8859-1`
                  )
                    throw TypeError(
                      `The charset option must be either utf-8, iso-8859-1, or undefined`,
                    );
                  var n = a.default;
                  if (e.format !== void 0) {
                    if (!o.call(a.formatters, e.format))
                      throw TypeError(`Unknown format option provided.`);
                    n = e.format;
                  }
                  var r,
                    i = a.formatters[n],
                    l = p.filter;
                  if (
                    ((typeof e.filter == `function` || c(e.filter)) &&
                      (l = e.filter),
                    (r =
                      e.arrayFormat in s
                        ? e.arrayFormat
                        : `indices` in e
                          ? e.indices
                            ? `indices`
                            : `repeat`
                          : p.arrayFormat),
                    `commaRoundTrip` in e &&
                      typeof e.commaRoundTrip != `boolean`)
                  )
                    throw TypeError(
                      "`commaRoundTrip` must be a boolean, or absent",
                    );
                  var u =
                    e.allowDots === void 0
                      ? !0 === e.encodeDotInKeys || p.allowDots
                      : !!e.allowDots;
                  return {
                    addQueryPrefix:
                      typeof e.addQueryPrefix == `boolean`
                        ? e.addQueryPrefix
                        : p.addQueryPrefix,
                    allowDots: u,
                    allowEmptyArrays:
                      typeof e.allowEmptyArrays == `boolean`
                        ? !!e.allowEmptyArrays
                        : p.allowEmptyArrays,
                    arrayFormat: r,
                    charset: t,
                    charsetSentinel:
                      typeof e.charsetSentinel == `boolean`
                        ? e.charsetSentinel
                        : p.charsetSentinel,
                    commaRoundTrip: !!e.commaRoundTrip,
                    delimiter:
                      e.delimiter === void 0 ? p.delimiter : e.delimiter,
                    encode: typeof e.encode == `boolean` ? e.encode : p.encode,
                    encodeDotInKeys:
                      typeof e.encodeDotInKeys == `boolean`
                        ? e.encodeDotInKeys
                        : p.encodeDotInKeys,
                    encoder:
                      typeof e.encoder == `function` ? e.encoder : p.encoder,
                    encodeValuesOnly:
                      typeof e.encodeValuesOnly == `boolean`
                        ? e.encodeValuesOnly
                        : p.encodeValuesOnly,
                    filter: l,
                    format: n,
                    formatter: i,
                    serializeDate:
                      typeof e.serializeDate == `function`
                        ? e.serializeDate
                        : p.serializeDate,
                    skipNulls:
                      typeof e.skipNulls == `boolean`
                        ? e.skipNulls
                        : p.skipNulls,
                    sort: typeof e.sort == `function` ? e.sort : null,
                    strictNullHandling:
                      typeof e.strictNullHandling == `boolean`
                        ? e.strictNullHandling
                        : p.strictNullHandling,
                  };
                })(t);
              typeof l.filter == `function`
                ? (i = (0, l.filter)(``, i))
                : c(l.filter) && (n = l.filter);
              var d = [];
              if (typeof i != `object` || !i) return ``;
              var f = s[l.arrayFormat],
                m = f === `comma` && l.commaRoundTrip;
              ((n ||= Object.keys(i)), l.sort && n.sort(l.sort));
              for (var g = r(), _ = 0; _ < n.length; ++_) {
                var v = n[_],
                  y = i[v];
                (l.skipNulls && y === null) ||
                  u(
                    d,
                    h(
                      y,
                      v,
                      f,
                      m,
                      l.allowEmptyArrays,
                      l.strictNullHandling,
                      l.skipNulls,
                      l.encodeDotInKeys,
                      l.encode ? l.encoder : null,
                      l.filter,
                      l.sort,
                      l.allowDots,
                      l.serializeDate,
                      l.format,
                      l.formatter,
                      l.encodeValuesOnly,
                      l.charset,
                      g,
                    ),
                  );
              }
              var b = d.join(l.delimiter),
                x = !0 === l.addQueryPrefix ? `?` : ``;
              return (
                l.charsetSentinel &&
                  (l.charset === `iso-8859-1`
                    ? (x += `utf8=%26%2310003%3B&`)
                    : (x += `utf8=%E2%9C%93&`)),
                b.length > 0 ? x + b : ``
              );
            };
          },
          4662: (e, t, n) => {
            var r = n(9647),
              i = Object.prototype.hasOwnProperty,
              a = Array.isArray,
              o = (function () {
                for (var e = [], t = 0; t < 256; ++t)
                  e.push(
                    `%` + ((t < 16 ? `0` : ``) + t.toString(16)).toUpperCase(),
                  );
                return e;
              })(),
              s = function (e, t) {
                for (
                  var n = t && t.plainObjects ? { __proto__: null } : {}, r = 0;
                  r < e.length;
                  ++r
                )
                  e[r] !== void 0 && (n[r] = e[r]);
                return n;
              },
              c = 1024;
            e.exports = {
              arrayToObject: s,
              assign: function (e, t) {
                return Object.keys(t).reduce(function (e, n) {
                  return ((e[n] = t[n]), e);
                }, e);
              },
              combine: function (e, t) {
                return [].concat(e, t);
              },
              compact: function (e) {
                for (
                  var t = [{ obj: { o: e }, prop: `o` }], n = [], r = 0;
                  r < t.length;
                  ++r
                )
                  for (
                    var i = t[r], o = i.obj[i.prop], s = Object.keys(o), c = 0;
                    c < s.length;
                    ++c
                  ) {
                    var l = s[c],
                      u = o[l];
                    typeof u == `object` &&
                      u &&
                      n.indexOf(u) === -1 &&
                      (t.push({ obj: o, prop: l }), n.push(u));
                  }
                return (
                  (function (e) {
                    for (; e.length > 1; ) {
                      var t = e.pop(),
                        n = t.obj[t.prop];
                      if (a(n)) {
                        for (var r = [], i = 0; i < n.length; ++i)
                          n[i] !== void 0 && r.push(n[i]);
                        t.obj[t.prop] = r;
                      }
                    }
                  })(t),
                  e
                );
              },
              decode: function (e, t, n) {
                var r = e.replace(/\+/g, ` `);
                if (n === `iso-8859-1`)
                  return r.replace(/%[0-9a-f]{2}/gi, unescape);
                try {
                  return decodeURIComponent(r);
                } catch {
                  return r;
                }
              },
              encode: function (e, t, n, i, a) {
                if (e.length === 0) return e;
                var s = e;
                if (
                  (typeof e == `symbol`
                    ? (s = Symbol.prototype.toString.call(e))
                    : typeof e != `string` && (s = String(e)),
                  n === `iso-8859-1`)
                )
                  return escape(s).replace(/%u[0-9a-f]{4}/gi, function (e) {
                    return `%26%23` + parseInt(e.slice(2), 16) + `%3B`;
                  });
                for (var l = ``, u = 0; u < s.length; u += c) {
                  for (
                    var d = s.length >= c ? s.slice(u, u + c) : s,
                      f = [],
                      p = 0;
                    p < d.length;
                    ++p
                  ) {
                    var m = d.charCodeAt(p);
                    m === 45 ||
                    m === 46 ||
                    m === 95 ||
                    m === 126 ||
                    (m >= 48 && m <= 57) ||
                    (m >= 65 && m <= 90) ||
                    (m >= 97 && m <= 122) ||
                    (a === r.RFC1738 && (m === 40 || m === 41))
                      ? (f[f.length] = d.charAt(p))
                      : m < 128
                        ? (f[f.length] = o[m])
                        : m < 2048
                          ? (f[f.length] =
                              o[192 | (m >> 6)] + o[128 | (63 & m)])
                          : m < 55296 || m >= 57344
                            ? (f[f.length] =
                                o[224 | (m >> 12)] +
                                o[128 | ((m >> 6) & 63)] +
                                o[128 | (63 & m)])
                            : ((p += 1),
                              (m =
                                65536 +
                                (((1023 & m) << 10) |
                                  (1023 & d.charCodeAt(p)))),
                              (f[f.length] =
                                o[240 | (m >> 18)] +
                                o[128 | ((m >> 12) & 63)] +
                                o[128 | ((m >> 6) & 63)] +
                                o[128 | (63 & m)]));
                  }
                  l += f.join(``);
                }
                return l;
              },
              isBuffer: function (e) {
                return !(
                  !e ||
                  typeof e != `object` ||
                  !(
                    e.constructor &&
                    e.constructor.isBuffer &&
                    e.constructor.isBuffer(e)
                  )
                );
              },
              isRegExp: function (e) {
                return Object.prototype.toString.call(e) === `[object RegExp]`;
              },
              maybeMap: function (e, t) {
                if (a(e)) {
                  for (var n = [], r = 0; r < e.length; r += 1) n.push(t(e[r]));
                  return n;
                }
                return t(e);
              },
              merge: function e(t, n, r) {
                if (!n) return t;
                if (typeof n != `object` && typeof n != `function`) {
                  if (a(t)) t.push(n);
                  else {
                    if (!t || typeof t != `object`) return [t, n];
                    ((r && (r.plainObjects || r.allowPrototypes)) ||
                      !i.call(Object.prototype, n)) &&
                      (t[n] = !0);
                  }
                  return t;
                }
                if (!t || typeof t != `object`) return [t].concat(n);
                var o = t;
                return (
                  a(t) && !a(n) && (o = s(t, r)),
                  a(t) && a(n)
                    ? (n.forEach(function (n, a) {
                        if (i.call(t, a)) {
                          var o = t[a];
                          o && typeof o == `object` && n && typeof n == `object`
                            ? (t[a] = e(o, n, r))
                            : t.push(n);
                        } else t[a] = n;
                      }),
                      t)
                    : Object.keys(n).reduce(function (t, a) {
                        var o = n[a];
                        return ((t[a] = i.call(t, a) ? e(t[a], o, r) : o), t);
                      }, o)
                );
              },
            };
          },
          6738: (e, t, n) => {
            var r = n(6785),
              i = n(5937),
              a = n(8709),
              o = n(885),
              s = n(8977) || o || a;
            e.exports = function () {
              var e,
                t = {
                  assert: function (e) {
                    if (!t.has(e))
                      throw new r(`Side channel does not contain ` + i(e));
                  },
                  delete: function (t) {
                    return !!e && e.delete(t);
                  },
                  get: function (t) {
                    return e && e.get(t);
                  },
                  has: function (t) {
                    return !!e && e.has(t);
                  },
                  set: function (t, n) {
                    ((e ||= s()), e.set(t, n));
                  },
                };
              return t;
            };
          },
          8709: (e, t, n) => {
            var r = n(5937),
              i = n(6785),
              a = function (e, t, n) {
                for (var r, i = e; (r = i.next) != null; i = r)
                  if (r.key === t)
                    return (
                      (i.next = r.next),
                      n || ((r.next = e.next), (e.next = r)),
                      r
                    );
              };
            e.exports = function () {
              var e,
                t = {
                  assert: function (e) {
                    if (!t.has(e))
                      throw new i(`Side channel does not contain ` + r(e));
                  },
                  delete: function (t) {
                    var n = e && e.next,
                      r = (function (e, t) {
                        if (e) return a(e, t, !0);
                      })(e, t);
                    return (r && n && n === r && (e = void 0), !!r);
                  },
                  get: function (t) {
                    return (function (e, t) {
                      if (e) {
                        var n = a(e, t);
                        return n && n.value;
                      }
                    })(e, t);
                  },
                  has: function (t) {
                    return (function (e, t) {
                      return !!e && !!a(e, t);
                    })(e, t);
                  },
                  set: function (t, n) {
                    ((e ||= { next: void 0 }),
                      (function (e, t, n) {
                        var r = a(e, t);
                        r
                          ? (r.value = n)
                          : (e.next = { key: t, next: e.next, value: n });
                      })(e, t, n));
                  },
                };
              return t;
            };
          },
          885: (e, t, n) => {
            var r = n(4885),
              i = n(2774),
              a = n(5937),
              o = n(6785),
              s = r(`%Map%`, !0),
              c = i(`Map.prototype.get`, !0),
              l = i(`Map.prototype.set`, !0),
              u = i(`Map.prototype.has`, !0),
              d = i(`Map.prototype.delete`, !0),
              f = i(`Map.prototype.size`, !0);
            e.exports =
              !!s &&
              function () {
                var e,
                  t = {
                    assert: function (e) {
                      if (!t.has(e))
                        throw new o(`Side channel does not contain ` + a(e));
                    },
                    delete: function (t) {
                      if (e) {
                        var n = d(e, t);
                        return (f(e) === 0 && (e = void 0), n);
                      }
                      return !1;
                    },
                    get: function (t) {
                      if (e) return c(e, t);
                    },
                    has: function (t) {
                      return !!e && u(e, t);
                    },
                    set: function (t, n) {
                      ((e ||= new s()), l(e, t, n));
                    },
                  };
                return t;
              };
          },
          1823: (e) => {
            var t = Object.defineProperty || !1;
            if (t)
              try {
                t({}, `a`, { value: 1 });
              } catch {
                t = !1;
              }
            e.exports = t;
          },
          4885: (e, t, n) => {
            var r,
              i = n(5846),
              a = n(5293),
              o = n(9055),
              s = n(8888),
              c = n(7900),
              l = n(5389),
              u = n(6785),
              d = n(4055),
              f = n(716),
              p = n(7450),
              m = n(3774),
              h = n(7552),
              g = n(5874),
              _ = n(9292),
              v = n(6071),
              y = Function,
              b = function (e) {
                try {
                  return y(`"use strict"; return (` + e + `).constructor;`)();
                } catch {}
              },
              x = n(5875),
              S = n(1823),
              C = function () {
                throw new u();
              },
              w = x
                ? (function () {
                    try {
                      return C;
                    } catch {
                      try {
                        return x(arguments, `callee`).get;
                      } catch {
                        return C;
                      }
                    }
                  })()
                : C,
              T = n(5639)(),
              E = n(7106),
              D = n(3766),
              O = n(6822),
              k = n(3036),
              A = n(78),
              j = {},
              M = typeof Uint8Array < `u` && E ? E(Uint8Array) : r,
              N = {
                __proto__: null,
                "%AggregateError%":
                  typeof AggregateError > `u` ? r : AggregateError,
                "%Array%": Array,
                "%ArrayBuffer%": typeof ArrayBuffer > `u` ? r : ArrayBuffer,
                "%ArrayIteratorPrototype%":
                  T && E ? E([][Symbol.iterator]()) : r,
                "%AsyncFromSyncIteratorPrototype%": r,
                "%AsyncFunction%": j,
                "%AsyncGenerator%": j,
                "%AsyncGeneratorFunction%": j,
                "%AsyncIteratorPrototype%": j,
                "%Atomics%": typeof Atomics > `u` ? r : Atomics,
                "%BigInt%": typeof BigInt > `u` ? r : BigInt,
                "%BigInt64Array%":
                  typeof BigInt64Array > `u` ? r : BigInt64Array,
                "%BigUint64Array%":
                  typeof BigUint64Array > `u` ? r : BigUint64Array,
                "%Boolean%": Boolean,
                "%DataView%": typeof DataView > `u` ? r : DataView,
                "%Date%": Date,
                "%decodeURI%": decodeURI,
                "%decodeURIComponent%": decodeURIComponent,
                "%encodeURI%": encodeURI,
                "%encodeURIComponent%": encodeURIComponent,
                "%Error%": a,
                "%eval%": eval,
                "%EvalError%": o,
                "%Float32Array%": typeof Float32Array > `u` ? r : Float32Array,
                "%Float64Array%": typeof Float64Array > `u` ? r : Float64Array,
                "%FinalizationRegistry%":
                  typeof FinalizationRegistry > `u` ? r : FinalizationRegistry,
                "%Function%": y,
                "%GeneratorFunction%": j,
                "%Int8Array%": typeof Int8Array > `u` ? r : Int8Array,
                "%Int16Array%": typeof Int16Array > `u` ? r : Int16Array,
                "%Int32Array%": typeof Int32Array > `u` ? r : Int32Array,
                "%isFinite%": isFinite,
                "%isNaN%": isNaN,
                "%IteratorPrototype%": T && E ? E(E([][Symbol.iterator]())) : r,
                "%JSON%": typeof JSON == `object` ? JSON : r,
                "%Map%": typeof Map > `u` ? r : Map,
                "%MapIteratorPrototype%":
                  typeof Map < `u` && T && E
                    ? E(new Map()[Symbol.iterator]())
                    : r,
                "%Math%": Math,
                "%Number%": Number,
                "%Object%": i,
                "%Object.getOwnPropertyDescriptor%": x,
                "%parseFloat%": parseFloat,
                "%parseInt%": parseInt,
                "%Promise%": typeof Promise > `u` ? r : Promise,
                "%Proxy%": typeof Proxy > `u` ? r : Proxy,
                "%RangeError%": s,
                "%ReferenceError%": c,
                "%Reflect%": typeof Reflect > `u` ? r : Reflect,
                "%RegExp%": RegExp,
                "%Set%": typeof Set > `u` ? r : Set,
                "%SetIteratorPrototype%":
                  typeof Set < `u` && T && E
                    ? E(new Set()[Symbol.iterator]())
                    : r,
                "%SharedArrayBuffer%":
                  typeof SharedArrayBuffer > `u` ? r : SharedArrayBuffer,
                "%String%": String,
                "%StringIteratorPrototype%":
                  T && E ? E(``[Symbol.iterator]()) : r,
                "%Symbol%": T ? Symbol : r,
                "%SyntaxError%": l,
                "%ThrowTypeError%": w,
                "%TypedArray%": M,
                "%TypeError%": u,
                "%Uint8Array%": typeof Uint8Array > `u` ? r : Uint8Array,
                "%Uint8ClampedArray%":
                  typeof Uint8ClampedArray > `u` ? r : Uint8ClampedArray,
                "%Uint16Array%": typeof Uint16Array > `u` ? r : Uint16Array,
                "%Uint32Array%": typeof Uint32Array > `u` ? r : Uint32Array,
                "%URIError%": d,
                "%WeakMap%": typeof WeakMap > `u` ? r : WeakMap,
                "%WeakRef%": typeof WeakRef > `u` ? r : WeakRef,
                "%WeakSet%": typeof WeakSet > `u` ? r : WeakSet,
                "%Function.prototype.call%": A,
                "%Function.prototype.apply%": k,
                "%Object.defineProperty%": S,
                "%Object.getPrototypeOf%": D,
                "%Math.abs%": f,
                "%Math.floor%": p,
                "%Math.max%": m,
                "%Math.min%": h,
                "%Math.pow%": g,
                "%Math.round%": _,
                "%Math.sign%": v,
                "%Reflect.getPrototypeOf%": O,
              };
            if (E)
              try {
                null.error;
              } catch (e) {
                N[`%Error.prototype%`] = E(E(e));
              }
            var P = function e(t) {
                var n;
                if (t === `%AsyncFunction%`) n = b(`async function () {}`);
                else if (t === `%GeneratorFunction%`) n = b(`function* () {}`);
                else if (t === `%AsyncGeneratorFunction%`)
                  n = b(`async function* () {}`);
                else if (t === `%AsyncGenerator%`) {
                  var r = e(`%AsyncGeneratorFunction%`);
                  r && (n = r.prototype);
                } else if (t === `%AsyncIteratorPrototype%`) {
                  var i = e(`%AsyncGenerator%`);
                  i && E && (n = E(i.prototype));
                }
                return ((N[t] = n), n);
              },
              F = {
                __proto__: null,
                "%ArrayBufferPrototype%": [`ArrayBuffer`, `prototype`],
                "%ArrayPrototype%": [`Array`, `prototype`],
                "%ArrayProto_entries%": [`Array`, `prototype`, `entries`],
                "%ArrayProto_forEach%": [`Array`, `prototype`, `forEach`],
                "%ArrayProto_keys%": [`Array`, `prototype`, `keys`],
                "%ArrayProto_values%": [`Array`, `prototype`, `values`],
                "%AsyncFunctionPrototype%": [`AsyncFunction`, `prototype`],
                "%AsyncGenerator%": [`AsyncGeneratorFunction`, `prototype`],
                "%AsyncGeneratorPrototype%": [
                  `AsyncGeneratorFunction`,
                  `prototype`,
                  `prototype`,
                ],
                "%BooleanPrototype%": [`Boolean`, `prototype`],
                "%DataViewPrototype%": [`DataView`, `prototype`],
                "%DatePrototype%": [`Date`, `prototype`],
                "%ErrorPrototype%": [`Error`, `prototype`],
                "%EvalErrorPrototype%": [`EvalError`, `prototype`],
                "%Float32ArrayPrototype%": [`Float32Array`, `prototype`],
                "%Float64ArrayPrototype%": [`Float64Array`, `prototype`],
                "%FunctionPrototype%": [`Function`, `prototype`],
                "%Generator%": [`GeneratorFunction`, `prototype`],
                "%GeneratorPrototype%": [
                  `GeneratorFunction`,
                  `prototype`,
                  `prototype`,
                ],
                "%Int8ArrayPrototype%": [`Int8Array`, `prototype`],
                "%Int16ArrayPrototype%": [`Int16Array`, `prototype`],
                "%Int32ArrayPrototype%": [`Int32Array`, `prototype`],
                "%JSONParse%": [`JSON`, `parse`],
                "%JSONStringify%": [`JSON`, `stringify`],
                "%MapPrototype%": [`Map`, `prototype`],
                "%NumberPrototype%": [`Number`, `prototype`],
                "%ObjectPrototype%": [`Object`, `prototype`],
                "%ObjProto_toString%": [`Object`, `prototype`, `toString`],
                "%ObjProto_valueOf%": [`Object`, `prototype`, `valueOf`],
                "%PromisePrototype%": [`Promise`, `prototype`],
                "%PromiseProto_then%": [`Promise`, `prototype`, `then`],
                "%Promise_all%": [`Promise`, `all`],
                "%Promise_reject%": [`Promise`, `reject`],
                "%Promise_resolve%": [`Promise`, `resolve`],
                "%RangeErrorPrototype%": [`RangeError`, `prototype`],
                "%ReferenceErrorPrototype%": [`ReferenceError`, `prototype`],
                "%RegExpPrototype%": [`RegExp`, `prototype`],
                "%SetPrototype%": [`Set`, `prototype`],
                "%SharedArrayBufferPrototype%": [
                  `SharedArrayBuffer`,
                  `prototype`,
                ],
                "%StringPrototype%": [`String`, `prototype`],
                "%SymbolPrototype%": [`Symbol`, `prototype`],
                "%SyntaxErrorPrototype%": [`SyntaxError`, `prototype`],
                "%TypedArrayPrototype%": [`TypedArray`, `prototype`],
                "%TypeErrorPrototype%": [`TypeError`, `prototype`],
                "%Uint8ArrayPrototype%": [`Uint8Array`, `prototype`],
                "%Uint8ClampedArrayPrototype%": [
                  `Uint8ClampedArray`,
                  `prototype`,
                ],
                "%Uint16ArrayPrototype%": [`Uint16Array`, `prototype`],
                "%Uint32ArrayPrototype%": [`Uint32Array`, `prototype`],
                "%URIErrorPrototype%": [`URIError`, `prototype`],
                "%WeakMapPrototype%": [`WeakMap`, `prototype`],
                "%WeakSetPrototype%": [`WeakSet`, `prototype`],
              },
              I = n(5049),
              L = n(5215),
              R = I.call(A, Array.prototype.concat),
              z = I.call(k, Array.prototype.splice),
              B = I.call(A, String.prototype.replace),
              V = I.call(A, String.prototype.slice),
              H = I.call(A, RegExp.prototype.exec),
              U =
                /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g,
              W = /\\(\\)?/g,
              G = function (e, t) {
                var n,
                  r = e;
                if ((L(F, r) && (r = `%` + (n = F[r])[0] + `%`), L(N, r))) {
                  var i = N[r];
                  if ((i === j && (i = P(r)), i === void 0 && !t))
                    throw new u(
                      `intrinsic ` +
                        e +
                        ` exists, but is not available. Please file an issue!`,
                    );
                  return { alias: n, name: r, value: i };
                }
                throw new l(`intrinsic ` + e + ` does not exist!`);
              };
            e.exports = function (e, t) {
              if (typeof e != `string` || e.length === 0)
                throw new u(`intrinsic name must be a non-empty string`);
              if (arguments.length > 1 && typeof t != `boolean`)
                throw new u(`"allowMissing" argument must be a boolean`);
              if (H(/^%?[^%]*%?$/, e) === null)
                throw new l(
                  "`%` may not be present anywhere but at the beginning and end of the intrinsic name",
                );
              var n = (function (e) {
                  var t = V(e, 0, 1),
                    n = V(e, -1);
                  if (t === `%` && n !== `%`)
                    throw new l(
                      "invalid intrinsic syntax, expected closing `%`",
                    );
                  if (n === `%` && t !== `%`)
                    throw new l(
                      "invalid intrinsic syntax, expected opening `%`",
                    );
                  var r = [];
                  return (
                    B(e, U, function (e, t, n, i) {
                      r[r.length] = n ? B(i, W, `$1`) : t || e;
                    }),
                    r
                  );
                })(e),
                r = n.length > 0 ? n[0] : ``,
                i = G(`%` + r + `%`, t),
                a = i.name,
                o = i.value,
                s = !1,
                c = i.alias;
              c && ((r = c[0]), z(n, R([0, 1], c)));
              for (var d = 1, f = !0; d < n.length; d += 1) {
                var p = n[d],
                  m = V(p, 0, 1),
                  h = V(p, -1);
                if (
                  (m === `"` ||
                    m === `'` ||
                    m === "`" ||
                    h === `"` ||
                    h === `'` ||
                    h === "`") &&
                  m !== h
                )
                  throw new l(
                    `property names with quotes must have matching quotes`,
                  );
                if (
                  ((p !== `constructor` && f) || (s = !0),
                  L(N, (a = `%` + (r += `.` + p) + `%`)))
                )
                  o = N[a];
                else if (o != null) {
                  if (!(p in o)) {
                    if (!t)
                      throw new u(
                        `base intrinsic for ` +
                          e +
                          ` exists, but the property is not available.`,
                      );
                    return;
                  }
                  if (x && d + 1 >= n.length) {
                    var g = x(o, p);
                    o =
                      (f = !!g) && `get` in g && !(`originalValue` in g.get)
                        ? g.get
                        : o[p];
                  } else ((f = L(o, p)), (o = o[p]));
                  f && !s && (N[a] = o);
                }
              }
              return o;
            };
          },
          7189: (e) => {
            e.exports = Object.getOwnPropertyDescriptor;
          },
          5875: (e, t, n) => {
            var r = n(7189);
            if (r)
              try {
                r([], `length`);
              } catch {
                r = null;
              }
            e.exports = r;
          },
          5639: (e, t, n) => {
            var r = typeof Symbol < `u` && Symbol,
              i = n(9570);
            e.exports = function () {
              return (
                typeof r == `function` &&
                typeof Symbol == `function` &&
                typeof r(`foo`) == `symbol` &&
                typeof Symbol(`bar`) == `symbol` &&
                i()
              );
            };
          },
          9570: (e) => {
            e.exports = function () {
              if (
                typeof Symbol != `function` ||
                typeof Object.getOwnPropertySymbols != `function`
              )
                return !1;
              if (typeof Symbol.iterator == `symbol`) return !0;
              var e = {},
                t = Symbol(`test`),
                n = Object(t);
              if (
                typeof t == `string` ||
                Object.prototype.toString.call(t) !== `[object Symbol]` ||
                Object.prototype.toString.call(n) !== `[object Symbol]`
              )
                return !1;
              for (var r in ((e[t] = 42), e)) return !1;
              if (
                (typeof Object.keys == `function` &&
                  Object.keys(e).length !== 0) ||
                (typeof Object.getOwnPropertyNames == `function` &&
                  Object.getOwnPropertyNames(e).length !== 0)
              )
                return !1;
              var i = Object.getOwnPropertySymbols(e);
              if (
                i.length !== 1 ||
                i[0] !== t ||
                !Object.prototype.propertyIsEnumerable.call(e, t)
              )
                return !1;
              if (typeof Object.getOwnPropertyDescriptor == `function`) {
                var a = Object.getOwnPropertyDescriptor(e, t);
                if (a.value !== 42 || !0 !== a.enumerable) return !1;
              }
              return !0;
            };
          },
          8977: (e, t, n) => {
            var r = n(8297),
              i = n(2774),
              a = n(5937),
              o = n(885),
              s = n(6785),
              c = r(`%WeakMap%`, !0),
              l = i(`WeakMap.prototype.get`, !0),
              u = i(`WeakMap.prototype.set`, !0),
              d = i(`WeakMap.prototype.has`, !0),
              f = i(`WeakMap.prototype.delete`, !0);
            e.exports = c
              ? function () {
                  var e,
                    t,
                    n = {
                      assert: function (e) {
                        if (!n.has(e))
                          throw new s(`Side channel does not contain ` + a(e));
                      },
                      delete: function (n) {
                        if (
                          c &&
                          n &&
                          (typeof n == `object` || typeof n == `function`)
                        ) {
                          if (e) return f(e, n);
                        } else if (o && t) return t.delete(n);
                        return !1;
                      },
                      get: function (n) {
                        return c &&
                          n &&
                          (typeof n == `object` || typeof n == `function`) &&
                          e
                          ? l(e, n)
                          : t && t.get(n);
                      },
                      has: function (n) {
                        return c &&
                          n &&
                          (typeof n == `object` || typeof n == `function`) &&
                          e
                          ? d(e, n)
                          : !!t && t.has(n);
                      },
                      set: function (n, r) {
                        c &&
                        n &&
                        (typeof n == `object` || typeof n == `function`)
                          ? ((e ||= new c()), u(e, n, r))
                          : o && ((t ||= o()), t.set(n, r));
                      },
                    };
                  return n;
                }
              : o;
          },
          315: (e) => {
            var t = Object.defineProperty || !1;
            if (t)
              try {
                t({}, `a`, { value: 1 });
              } catch {
                t = !1;
              }
            e.exports = t;
          },
          8297: (e, t, n) => {
            var r,
              i = n(5846),
              a = n(5293),
              o = n(9055),
              s = n(8888),
              c = n(7900),
              l = n(5389),
              u = n(6785),
              d = n(4055),
              f = n(716),
              p = n(7450),
              m = n(3774),
              h = n(7552),
              g = n(5874),
              _ = n(9292),
              v = n(6071),
              y = Function,
              b = function (e) {
                try {
                  return y(`"use strict"; return (` + e + `).constructor;`)();
                } catch {}
              },
              x = n(4415),
              S = n(315),
              C = function () {
                throw new u();
              },
              w = x
                ? (function () {
                    try {
                      return C;
                    } catch {
                      try {
                        return x(arguments, `callee`).get;
                      } catch {
                        return C;
                      }
                    }
                  })()
                : C,
              T = n(9715)(),
              E = n(7106),
              D = n(3766),
              O = n(6822),
              k = n(3036),
              A = n(78),
              j = {},
              M = typeof Uint8Array < `u` && E ? E(Uint8Array) : r,
              N = {
                __proto__: null,
                "%AggregateError%":
                  typeof AggregateError > `u` ? r : AggregateError,
                "%Array%": Array,
                "%ArrayBuffer%": typeof ArrayBuffer > `u` ? r : ArrayBuffer,
                "%ArrayIteratorPrototype%":
                  T && E ? E([][Symbol.iterator]()) : r,
                "%AsyncFromSyncIteratorPrototype%": r,
                "%AsyncFunction%": j,
                "%AsyncGenerator%": j,
                "%AsyncGeneratorFunction%": j,
                "%AsyncIteratorPrototype%": j,
                "%Atomics%": typeof Atomics > `u` ? r : Atomics,
                "%BigInt%": typeof BigInt > `u` ? r : BigInt,
                "%BigInt64Array%":
                  typeof BigInt64Array > `u` ? r : BigInt64Array,
                "%BigUint64Array%":
                  typeof BigUint64Array > `u` ? r : BigUint64Array,
                "%Boolean%": Boolean,
                "%DataView%": typeof DataView > `u` ? r : DataView,
                "%Date%": Date,
                "%decodeURI%": decodeURI,
                "%decodeURIComponent%": decodeURIComponent,
                "%encodeURI%": encodeURI,
                "%encodeURIComponent%": encodeURIComponent,
                "%Error%": a,
                "%eval%": eval,
                "%EvalError%": o,
                "%Float32Array%": typeof Float32Array > `u` ? r : Float32Array,
                "%Float64Array%": typeof Float64Array > `u` ? r : Float64Array,
                "%FinalizationRegistry%":
                  typeof FinalizationRegistry > `u` ? r : FinalizationRegistry,
                "%Function%": y,
                "%GeneratorFunction%": j,
                "%Int8Array%": typeof Int8Array > `u` ? r : Int8Array,
                "%Int16Array%": typeof Int16Array > `u` ? r : Int16Array,
                "%Int32Array%": typeof Int32Array > `u` ? r : Int32Array,
                "%isFinite%": isFinite,
                "%isNaN%": isNaN,
                "%IteratorPrototype%": T && E ? E(E([][Symbol.iterator]())) : r,
                "%JSON%": typeof JSON == `object` ? JSON : r,
                "%Map%": typeof Map > `u` ? r : Map,
                "%MapIteratorPrototype%":
                  typeof Map < `u` && T && E
                    ? E(new Map()[Symbol.iterator]())
                    : r,
                "%Math%": Math,
                "%Number%": Number,
                "%Object%": i,
                "%Object.getOwnPropertyDescriptor%": x,
                "%parseFloat%": parseFloat,
                "%parseInt%": parseInt,
                "%Promise%": typeof Promise > `u` ? r : Promise,
                "%Proxy%": typeof Proxy > `u` ? r : Proxy,
                "%RangeError%": s,
                "%ReferenceError%": c,
                "%Reflect%": typeof Reflect > `u` ? r : Reflect,
                "%RegExp%": RegExp,
                "%Set%": typeof Set > `u` ? r : Set,
                "%SetIteratorPrototype%":
                  typeof Set < `u` && T && E
                    ? E(new Set()[Symbol.iterator]())
                    : r,
                "%SharedArrayBuffer%":
                  typeof SharedArrayBuffer > `u` ? r : SharedArrayBuffer,
                "%String%": String,
                "%StringIteratorPrototype%":
                  T && E ? E(``[Symbol.iterator]()) : r,
                "%Symbol%": T ? Symbol : r,
                "%SyntaxError%": l,
                "%ThrowTypeError%": w,
                "%TypedArray%": M,
                "%TypeError%": u,
                "%Uint8Array%": typeof Uint8Array > `u` ? r : Uint8Array,
                "%Uint8ClampedArray%":
                  typeof Uint8ClampedArray > `u` ? r : Uint8ClampedArray,
                "%Uint16Array%": typeof Uint16Array > `u` ? r : Uint16Array,
                "%Uint32Array%": typeof Uint32Array > `u` ? r : Uint32Array,
                "%URIError%": d,
                "%WeakMap%": typeof WeakMap > `u` ? r : WeakMap,
                "%WeakRef%": typeof WeakRef > `u` ? r : WeakRef,
                "%WeakSet%": typeof WeakSet > `u` ? r : WeakSet,
                "%Function.prototype.call%": A,
                "%Function.prototype.apply%": k,
                "%Object.defineProperty%": S,
                "%Object.getPrototypeOf%": D,
                "%Math.abs%": f,
                "%Math.floor%": p,
                "%Math.max%": m,
                "%Math.min%": h,
                "%Math.pow%": g,
                "%Math.round%": _,
                "%Math.sign%": v,
                "%Reflect.getPrototypeOf%": O,
              };
            if (E)
              try {
                null.error;
              } catch (e) {
                N[`%Error.prototype%`] = E(E(e));
              }
            var P = function e(t) {
                var n;
                if (t === `%AsyncFunction%`) n = b(`async function () {}`);
                else if (t === `%GeneratorFunction%`) n = b(`function* () {}`);
                else if (t === `%AsyncGeneratorFunction%`)
                  n = b(`async function* () {}`);
                else if (t === `%AsyncGenerator%`) {
                  var r = e(`%AsyncGeneratorFunction%`);
                  r && (n = r.prototype);
                } else if (t === `%AsyncIteratorPrototype%`) {
                  var i = e(`%AsyncGenerator%`);
                  i && E && (n = E(i.prototype));
                }
                return ((N[t] = n), n);
              },
              F = {
                __proto__: null,
                "%ArrayBufferPrototype%": [`ArrayBuffer`, `prototype`],
                "%ArrayPrototype%": [`Array`, `prototype`],
                "%ArrayProto_entries%": [`Array`, `prototype`, `entries`],
                "%ArrayProto_forEach%": [`Array`, `prototype`, `forEach`],
                "%ArrayProto_keys%": [`Array`, `prototype`, `keys`],
                "%ArrayProto_values%": [`Array`, `prototype`, `values`],
                "%AsyncFunctionPrototype%": [`AsyncFunction`, `prototype`],
                "%AsyncGenerator%": [`AsyncGeneratorFunction`, `prototype`],
                "%AsyncGeneratorPrototype%": [
                  `AsyncGeneratorFunction`,
                  `prototype`,
                  `prototype`,
                ],
                "%BooleanPrototype%": [`Boolean`, `prototype`],
                "%DataViewPrototype%": [`DataView`, `prototype`],
                "%DatePrototype%": [`Date`, `prototype`],
                "%ErrorPrototype%": [`Error`, `prototype`],
                "%EvalErrorPrototype%": [`EvalError`, `prototype`],
                "%Float32ArrayPrototype%": [`Float32Array`, `prototype`],
                "%Float64ArrayPrototype%": [`Float64Array`, `prototype`],
                "%FunctionPrototype%": [`Function`, `prototype`],
                "%Generator%": [`GeneratorFunction`, `prototype`],
                "%GeneratorPrototype%": [
                  `GeneratorFunction`,
                  `prototype`,
                  `prototype`,
                ],
                "%Int8ArrayPrototype%": [`Int8Array`, `prototype`],
                "%Int16ArrayPrototype%": [`Int16Array`, `prototype`],
                "%Int32ArrayPrototype%": [`Int32Array`, `prototype`],
                "%JSONParse%": [`JSON`, `parse`],
                "%JSONStringify%": [`JSON`, `stringify`],
                "%MapPrototype%": [`Map`, `prototype`],
                "%NumberPrototype%": [`Number`, `prototype`],
                "%ObjectPrototype%": [`Object`, `prototype`],
                "%ObjProto_toString%": [`Object`, `prototype`, `toString`],
                "%ObjProto_valueOf%": [`Object`, `prototype`, `valueOf`],
                "%PromisePrototype%": [`Promise`, `prototype`],
                "%PromiseProto_then%": [`Promise`, `prototype`, `then`],
                "%Promise_all%": [`Promise`, `all`],
                "%Promise_reject%": [`Promise`, `reject`],
                "%Promise_resolve%": [`Promise`, `resolve`],
                "%RangeErrorPrototype%": [`RangeError`, `prototype`],
                "%ReferenceErrorPrototype%": [`ReferenceError`, `prototype`],
                "%RegExpPrototype%": [`RegExp`, `prototype`],
                "%SetPrototype%": [`Set`, `prototype`],
                "%SharedArrayBufferPrototype%": [
                  `SharedArrayBuffer`,
                  `prototype`,
                ],
                "%StringPrototype%": [`String`, `prototype`],
                "%SymbolPrototype%": [`Symbol`, `prototype`],
                "%SyntaxErrorPrototype%": [`SyntaxError`, `prototype`],
                "%TypedArrayPrototype%": [`TypedArray`, `prototype`],
                "%TypeErrorPrototype%": [`TypeError`, `prototype`],
                "%Uint8ArrayPrototype%": [`Uint8Array`, `prototype`],
                "%Uint8ClampedArrayPrototype%": [
                  `Uint8ClampedArray`,
                  `prototype`,
                ],
                "%Uint16ArrayPrototype%": [`Uint16Array`, `prototype`],
                "%Uint32ArrayPrototype%": [`Uint32Array`, `prototype`],
                "%URIErrorPrototype%": [`URIError`, `prototype`],
                "%WeakMapPrototype%": [`WeakMap`, `prototype`],
                "%WeakSetPrototype%": [`WeakSet`, `prototype`],
              },
              I = n(5049),
              L = n(5215),
              R = I.call(A, Array.prototype.concat),
              z = I.call(k, Array.prototype.splice),
              B = I.call(A, String.prototype.replace),
              V = I.call(A, String.prototype.slice),
              H = I.call(A, RegExp.prototype.exec),
              U =
                /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g,
              W = /\\(\\)?/g,
              G = function (e, t) {
                var n,
                  r = e;
                if ((L(F, r) && (r = `%` + (n = F[r])[0] + `%`), L(N, r))) {
                  var i = N[r];
                  if ((i === j && (i = P(r)), i === void 0 && !t))
                    throw new u(
                      `intrinsic ` +
                        e +
                        ` exists, but is not available. Please file an issue!`,
                    );
                  return { alias: n, name: r, value: i };
                }
                throw new l(`intrinsic ` + e + ` does not exist!`);
              };
            e.exports = function (e, t) {
              if (typeof e != `string` || e.length === 0)
                throw new u(`intrinsic name must be a non-empty string`);
              if (arguments.length > 1 && typeof t != `boolean`)
                throw new u(`"allowMissing" argument must be a boolean`);
              if (H(/^%?[^%]*%?$/, e) === null)
                throw new l(
                  "`%` may not be present anywhere but at the beginning and end of the intrinsic name",
                );
              var n = (function (e) {
                  var t = V(e, 0, 1),
                    n = V(e, -1);
                  if (t === `%` && n !== `%`)
                    throw new l(
                      "invalid intrinsic syntax, expected closing `%`",
                    );
                  if (n === `%` && t !== `%`)
                    throw new l(
                      "invalid intrinsic syntax, expected opening `%`",
                    );
                  var r = [];
                  return (
                    B(e, U, function (e, t, n, i) {
                      r[r.length] = n ? B(i, W, `$1`) : t || e;
                    }),
                    r
                  );
                })(e),
                r = n.length > 0 ? n[0] : ``,
                i = G(`%` + r + `%`, t),
                a = i.name,
                o = i.value,
                s = !1,
                c = i.alias;
              c && ((r = c[0]), z(n, R([0, 1], c)));
              for (var d = 1, f = !0; d < n.length; d += 1) {
                var p = n[d],
                  m = V(p, 0, 1),
                  h = V(p, -1);
                if (
                  (m === `"` ||
                    m === `'` ||
                    m === "`" ||
                    h === `"` ||
                    h === `'` ||
                    h === "`") &&
                  m !== h
                )
                  throw new l(
                    `property names with quotes must have matching quotes`,
                  );
                if (
                  ((p !== `constructor` && f) || (s = !0),
                  L(N, (a = `%` + (r += `.` + p) + `%`)))
                )
                  o = N[a];
                else if (o != null) {
                  if (!(p in o)) {
                    if (!t)
                      throw new u(
                        `base intrinsic for ` +
                          e +
                          ` exists, but the property is not available.`,
                      );
                    return;
                  }
                  if (x && d + 1 >= n.length) {
                    var g = x(o, p);
                    o =
                      (f = !!g) && `get` in g && !(`originalValue` in g.get)
                        ? g.get
                        : o[p];
                  } else ((f = L(o, p)), (o = o[p]));
                  f && !s && (N[a] = o);
                }
              }
              return o;
            };
          },
          8153: (e) => {
            e.exports = Object.getOwnPropertyDescriptor;
          },
          4415: (e, t, n) => {
            var r = n(8153);
            if (r)
              try {
                r([], `length`);
              } catch {
                r = null;
              }
            e.exports = r;
          },
          9715: (e, t, n) => {
            var r = typeof Symbol < `u` && Symbol,
              i = n(3793);
            e.exports = function () {
              return (
                typeof r == `function` &&
                typeof Symbol == `function` &&
                typeof r(`foo`) == `symbol` &&
                typeof Symbol(`bar`) == `symbol` &&
                i()
              );
            };
          },
          3793: (e) => {
            e.exports = function () {
              if (
                typeof Symbol != `function` ||
                typeof Object.getOwnPropertySymbols != `function`
              )
                return !1;
              if (typeof Symbol.iterator == `symbol`) return !0;
              var e = {},
                t = Symbol(`test`),
                n = Object(t);
              if (
                typeof t == `string` ||
                Object.prototype.toString.call(t) !== `[object Symbol]` ||
                Object.prototype.toString.call(n) !== `[object Symbol]`
              )
                return !1;
              for (var r in ((e[t] = 42), e)) return !1;
              if (
                (typeof Object.keys == `function` &&
                  Object.keys(e).length !== 0) ||
                (typeof Object.getOwnPropertyNames == `function` &&
                  Object.getOwnPropertyNames(e).length !== 0)
              )
                return !1;
              var i = Object.getOwnPropertySymbols(e);
              if (
                i.length !== 1 ||
                i[0] !== t ||
                !Object.prototype.propertyIsEnumerable.call(e, t)
              )
                return !1;
              if (typeof Object.getOwnPropertyDescriptor == `function`) {
                var a = Object.getOwnPropertyDescriptor(e, t);
                if (a.value !== 42 || !0 !== a.enumerable) return !1;
              }
              return !0;
            };
          },
          2634: () => {},
        },
        t = {};
      function n(r) {
        var i = t[r];
        if (i !== void 0) return i.exports;
        var a = (t[r] = { exports: {} });
        return (e[r](a, a.exports, n), a.exports);
      }
      ((n.n = (e) => {
        var t = e && e.__esModule ? () => e.default : () => e;
        return (n.d(t, { a: t }), t);
      }),
        (n.d = (e, t) => {
          for (var r in t)
            n.o(t, r) &&
              !n.o(e, r) &&
              Object.defineProperty(e, r, { enumerable: !0, get: t[r] });
        }),
        (n.g = (function () {
          if (typeof globalThis == `object`) return globalThis;
          try {
            return this || Function(`return this`)();
          } catch {
            if (typeof window == `object`) return window;
          }
        })()),
        (n.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)));
      var r = {};
      return (
        (() => {
          n.d(r, { default: () => w });
          var e = n(5882),
            t = n.n(e),
            i,
            a,
            o;
          ((function (e) {
            ((e.Cancel = `exit`),
              (e.Complete = `complete`),
              (e.Error = `error`),
              (e.Fail = `fail`),
              (e.Load = `load`),
              (e.Ready = `ready`),
              (e.Start = `start`),
              (e.Success = `success`),
              (e.DocumentCameraSelect = `document-camera-select`),
              (e.DocumentCameraCapture = `document-camera-capture`),
              (e.DocumentUpload = `document-upload`),
              (e.OneTimeLinkSent = `one-time-link-sent`),
              (e.OneTimeLinkStart = `one-time-link-start`),
              (e.OneTimeLinkExit = `one-time-link-exit`),
              (e.SelfieCameraSelect = `selfie-camera-select`),
              (e.SelfieCameraCapture = `selfie-camera-capture`),
              (e.SelfieRecordUpload = `selfie-record-upload`),
              (e.LoadCameraFailed = `load-camera-failed`),
              (e.PageChange = `page-change`),
              (e.InquiryLoad = `inquiry-load`),
              (e.CountrySelect = `country-select`),
              (e.VerificationChange = `verification-change`));
          })((i ||= {})),
            (function (e) {
              ((e.Open = `open`), (e.Exit = `exit`), (e.Destroy = `destroy`));
            })((a ||= {})),
            (function (e) {
              ((e.Development = `http://localhost:3000`),
                (e.Staging = `https://inquiry.withpersona-staging.com`),
                (e.Canary = `https://canary.withpersona.com`),
                (e.Production = `https://inquiry.withpersona.com`));
            })((o ||= {})));
          let s = (function () {
            function e() {}
            return (
              (e.log = function (e, t) {
                t === void 0 && (t = `info`);
              }),
              e
            );
          })();
          function c(e) {
            switch (e) {
              case `development`:
                return o.Development;
              case `staging`:
                return o.Staging;
              case `canary`:
                return o.Canary;
              case `production`:
              case void 0:
              case null:
                return o.Production;
              default:
                if (typeof e == `string`) {
                  var t = e.startsWith(`localhost`)
                    ? `http://${e}`
                    : `https://${e}`;
                  if (
                    (function (e) {
                      try {
                        var t = new URL(e);
                        return !(
                          (t.protocol !== `https:` &&
                            t.hostname !== `localhost`) ||
                          !t.hostname ||
                          t.hostname.length === 0 ||
                          (t.hostname !== `localhost` &&
                            !t.hostname.includes(`.`))
                        );
                      } catch {
                        return !1;
                      }
                    })(t)
                  )
                    return t.replace(/\/$/, ``);
                }
                return (
                  s.log(
                    `Invalid host: "${e}". Expected 'development', 'staging', 'canary', 'production', or a valid hostname/URL. Falling back to 'production'.`,
                    `error`,
                  ),
                  o.Production
                );
            }
          }
          var l = n(2709),
            u = n.n(l),
            d = function () {
              return (
                (d =
                  Object.assign ||
                  function (e) {
                    for (var t, n = 1, r = arguments.length; n < r; n++)
                      for (var i in (t = arguments[n]))
                        Object.prototype.hasOwnProperty.call(t, i) &&
                          (e[i] = t[i]);
                    return e;
                  }),
                d.apply(this, arguments)
              );
            };
          function f(e) {
            return Array.isArray(e)
              ? e.map(f)
              : (function (e) {
                    return e != null && e.constructor === Object;
                  })(e)
                ? Object.keys(e).reduce(function (t, n) {
                    var r;
                    return d(d({}, t), (((r = {})[u()(n)] = f(e[n])), r));
                  }, {})
                : e;
          }
          var p = function (e) {
              var t = typeof Symbol == `function` && Symbol.iterator,
                n = t && e[t],
                r = 0;
              if (n) return n.call(e);
              if (e && typeof e.length == `number`)
                return {
                  next: function () {
                    return (
                      e && r >= e.length && (e = void 0),
                      { value: e && e[r++], done: !e }
                    );
                  },
                };
              throw TypeError(
                t
                  ? `Object is not iterable.`
                  : `Symbol.iterator is not defined.`,
              );
            },
            m = function (e, t) {
              var n = typeof Symbol == `function` && e[Symbol.iterator];
              if (!n) return e;
              var r,
                i,
                a = n.call(e),
                o = [];
              try {
                for (; (t === void 0 || t-- > 0) && !(r = a.next()).done; )
                  o.push(r.value);
              } catch (e) {
                i = { error: e };
              } finally {
                try {
                  r && !r.done && (n = a.return) && n.call(a);
                } finally {
                  if (i) throw i.error;
                }
              }
              return o;
            },
            h = (function () {
              function e(e) {
                this.id = e;
              }
              return (
                (e.prototype.isMounted = function () {
                  return document.getElementById(this.id) != null;
                }),
                (e.prototype.mount = function (e) {
                  if (document.getElementById(this.id))
                    console.warn(
                      `persona: stylesheet ${this.id} already appended. skipping.`,
                    );
                  else {
                    var t = _(`style`, { id: this.id }, [
                      document.createTextNode(e),
                    ]);
                    document.head.appendChild(t);
                  }
                }),
                (e.prototype.unmount = function () {
                  var e,
                    t = document.getElementById(this.id);
                  t == null
                    ? console.warn(
                        `persona: no stylesheet ${this.id} to remove. skipping.`,
                      )
                    : (e = t.parentNode) == null || e.removeChild(t);
                }),
                e
              );
            })();
          function g(e, t, n) {
            var r, i, a, o;
            n === void 0 && (n = []);
            var s = document.createElementNS(`http://www.w3.org/2000/svg`, e);
            try {
              for (
                var c = p(Object.entries(t)), l = c.next();
                !l.done;
                l = c.next()
              ) {
                var u = m(l.value, 2),
                  d = u[0],
                  f = u[1];
                (d === `className` && (d = `class`), s.setAttribute(d, f));
              }
            } catch (e) {
              r = { error: e };
            } finally {
              try {
                l && !l.done && (i = c.return) && i.call(c);
              } finally {
                if (r) throw r.error;
              }
            }
            try {
              for (var h = p(n), g = h.next(); !g.done; g = h.next()) {
                var _ = g.value;
                !1 !== _ && s.appendChild(_);
              }
            } catch (e) {
              a = { error: e };
            } finally {
              try {
                g && !g.done && (o = h.return) && o.call(h);
              } finally {
                if (a) throw a.error;
              }
            }
            return s;
          }
          function _(e, t, n) {
            var r, i, a, o;
            n === void 0 && (n = []);
            var s = document.createElement(e);
            try {
              for (
                var c = p(Object.entries(t)), l = c.next();
                !l.done;
                l = c.next()
              ) {
                var u = m(l.value, 2),
                  d = u[0],
                  f = u[1];
                (d === `className` && (d = `class`), s.setAttribute(d, f));
              }
            } catch (e) {
              r = { error: e };
            } finally {
              try {
                l && !l.done && (i = c.return) && i.call(c);
              } finally {
                if (r) throw r.error;
              }
            }
            try {
              for (var h = p(n), g = h.next(); !g.done; g = h.next()) {
                var _ = g.value;
                !1 !== _ &&
                  (typeof _ == `string`
                    ? s.appendChild(document.createTextNode(_))
                    : s.appendChild(_));
              }
            } catch (e) {
              a = { error: e };
            } finally {
              try {
                g && !g.done && (o = h.return) && o.call(h);
              } finally {
                if (a) throw a.error;
              }
            }
            return s;
          }
          function v(e) {
            return typeof e == `string`
              ? e
              : typeof e == `number`
                ? `${e}px`
                : ``;
          }
          var y = [`allow-scripts`, `allow-same-origin`, `allow-popups`],
            b = [
              `allow-forms`,
              `allow-modals`,
              `allow-top-navigation-by-user-activation`,
            ];
          function x(e, n, r, i) {
            var a = i.accountId,
              o = i.accountTypeId,
              s = i.environment,
              l = i.environmentId,
              u = i.fields,
              d = i.frameAncestors,
              p = i.frameHeight,
              m = i.frameWidth,
              h = i.host,
              g = i.iframeTitle,
              _ = i.inquiryId,
              x = i.language,
              S = i.messageTargetOrigin,
              C = i.referenceId,
              w = i.routingCountry,
              T = i.sandboxAttributes,
              E = T === void 0 ? b : T,
              D = i.sessionToken,
              O = i.styleVariant,
              k = i.templateId,
              A = i.templateVersionId,
              j = i.themeSetId,
              M = i.widgetPadding,
              N = !(!k && !A),
              P = k?.startsWith(`itmpl_`);
            if (!N && !_)
              throw Error(
                `Either templateId/templateVersionId or inquiryId must be specified to start a flow`,
              );
            if (N && _)
              throw Error(
                `Only one of templateId/templateVersionId or inquiryId should be specified to start a flow`,
              );
            if (a) {
              if (C) throw Error(`Cannot pass both accountId and referenceId`);
              if (o)
                throw Error(`Cannot pass both accountId and accountTypeId`);
            }
            var F = c(h),
              I = t()(
                {
                  "client-version": `5.3.1`,
                  "container-id": n,
                  "flow-type": r,
                  "routing-country": w,
                  "template-id": (P ? null : k) || null,
                  "inquiry-template-id": (P ? k : null) || null,
                  "inquiry-template-version-id": A || null,
                  environment: s,
                  "environment-id": l,
                  "iframe-origin": window.location.origin,
                  "frame-ancestors": d ?? null,
                  "message-target-origin": S || null,
                  "inquiry-id": _ || null,
                  language: x,
                  "session-token": D,
                  "reference-id": C,
                  "account-id": a,
                  "account-type-id": o,
                  fields: f(u ?? {}),
                  "style-variant": O || null,
                  "theme-set-id": j,
                  "widget-padding": M,
                },
                { addQueryPrefix: !0, skipNulls: !0 },
              );
            return (
              (e.style.maxHeight = v(p)),
              (e.style.maxWidth = v(m)),
              e.setAttribute(`data-testid`, `persona-widget__iframe`),
              r === `embedded` && e.setAttribute(`aria-modal`, `true`),
              (e.title = g ?? `Verify your identity`),
              (e.className = `persona-widget__iframe`),
              (e.allow = `camera;microphone;clipboard-write`),
              e.setAttribute(`sandbox`, y.concat(E).join(` `)),
              (e.frameBorder = `0`),
              (e.src = F + `/widget` + I),
              (e.onload = function () {}),
              e
            );
          }
          var S = function (e) {
            if (e === `localhost` || /^\d+\.\d+\.\d+\.\d+$/.test(e)) return e;
            var t = e.split(`.`);
            return t.length <= 1 ? e : t.slice(-2).join(`.`);
          };
          function C(e, t) {
            var n = t.onLoad,
              r = t.onReady,
              a = t.onComplete,
              o = t.onEvent,
              s = t.onCancel,
              l = t.onError,
              u = t.templateId,
              d = t.templateVersionId,
              f = t.host,
              p = function (t) {
                var p = c(f ?? `production`);
                if (t.origin !== ``)
                  try {
                    if (S(new URL(t.origin).host) !== S(new URL(p).host))
                      return;
                  } catch {
                    return;
                  }
                if (
                  !(
                    (u && u !== t.data.templateId) ||
                    (d && d !== t.data.templateVersionId) ||
                    (t.data.containerId && e !== t.data.containerId)
                  )
                )
                  switch ((o?.(t.data.name, t.data.metadata), t.data.name)) {
                    case i.Load:
                      n?.();
                      break;
                    case i.Ready:
                      r?.({
                        preferredDimensions:
                          t.data.metadata?.preferredDimensions,
                      });
                      break;
                    case i.Complete:
                    case i.Fail:
                      a?.({
                        inquiryId: t.data.metadata.inquiryId,
                        status: t.data.metadata.status,
                        fields:
                          t.data.metadata.fields ?? t.data.metadata.scopes,
                      });
                      break;
                    case i.Cancel:
                      s?.({
                        inquiryId: t.data.metadata.inquiryId,
                        sessionToken: t.data.metadata.sessionToken,
                      });
                      break;
                    case i.Error:
                      l?.(t.data.error);
                  }
              };
            return (
              window.addEventListener(`message`, p),
              function () {
                window.removeEventListener(`message`, p);
              }
            );
          }
          let w = {
            Client: (function () {
              function e(e) {
                var t = this;
                ((this._isLoading = !0),
                  (this._isOpen = !1),
                  (this.personaCSS = new h(`persona-widget-styles`)),
                  (this.globalCSS = new h(`persona-global-styles`)),
                  (this.preferredDimensions = null),
                  (this.onLoad = function () {
                    var e, n;
                    ((t._isLoading = !1),
                      t.render(),
                      (n = (e = t.options).onLoad) == null || n.call(e));
                  }),
                  (this.onReady = function (e) {
                    var n, r;
                    ((t.preferredDimensions = e?.preferredDimensions ?? null),
                      t.handleResize(),
                      (r = (n = t.options).onReady) == null || r.call(n));
                  }),
                  (this.onComplete = function (e) {
                    var n,
                      r,
                      i = e.inquiryId,
                      a = e.status,
                      o = e.fields;
                    ((t._isOpen = !1),
                      t.render(),
                      (r = (n = t.options).onComplete) == null ||
                        r.call(n, { inquiryId: i, status: a, fields: o }));
                  }),
                  (this.onCancel = function (e) {
                    var n,
                      r,
                      i = e.inquiryId,
                      a = e.sessionToken;
                    ((t._isOpen = !1),
                      t.render(),
                      (r = (n = t.options).onCancel) == null ||
                        r.call(n, { inquiryId: i, sessionToken: a }));
                  }),
                  (this.handleResize = function () {
                    var e = t.preferredDimensions ?? {},
                      n = e.minimumWidth,
                      r = e.maximumWidth,
                      i = e.minimumHeight,
                      a = e.maximumHeight;
                    window.matchMedia(
                      `only screen and (min-width: 600.02px) and (min-height: 600.02px)`,
                    ).matches
                      ? (n && (t.iframeElement.style.minWidth = n),
                        r && (t.iframeElement.style.maxWidth = r),
                        i && (t.iframeElement.style.minHeight = i),
                        a && (t.iframeElement.style.maxHeight = a))
                      : ((t.iframeElement.style.minWidth = ``),
                        (t.iframeElement.style.maxWidth = ``),
                        (t.iframeElement.style.minHeight = ``),
                        (t.iframeElement.style.maxHeight = ``));
                  }),
                  (this.options = e),
                  (this.containerParent =
                    e.parent ?? document.body ?? document.children[0]),
                  (this.containerElement = _(`div`, {
                    class: `persona-widget__overlay`,
                    style: `display: ${this._isOpen ? `block` : `none`}`,
                  })),
                  (this.containerId =
                    `persona-widget-` +
                    Array(16)
                      .fill(void 0)
                      .map(function () {
                        return Math.floor(35 * Math.random()).toString(35);
                      })
                      .join(``)),
                  this.containerElement.setAttribute(`id`, this.containerId),
                  (this.loadingElement = _(
                    `div`,
                    { class: `persona-widget__centered-frame` },
                    [
                      g(
                        `svg`,
                        {
                          xmlns: `http://www.w3.org/2000/svg`,
                          width: `114`,
                          height: `114`,
                          class: `persona-widget__loading-spinner`,
                        },
                        [
                          g(`path`, {
                            fill: `none`,
                            stroke: `#0F2B72`,
                            strokeLinecap: `round`,
                            strokeLinejoin: `round`,
                            strokeWidth: `2`,
                            d: `M25.887 10.432a56.275 56.275 0 0 0-15.455 15.455 55.86 55.86 0 0 0-5.183 9.678A55.576 55.576 0 0 0 2.066 46.07m-.8 5.438A56.678 56.678 0 0 0 1 57m4.249 21.435a55.86 55.86 0 0 0 5.183 9.678 56.275 56.275 0 0 0 6.97 8.485m8.485 6.97a55.86 55.86 0 0 0 9.678 5.183 55.576 55.576 0 0 0 10.506 3.183c3.535.7 7.19 1.066 10.929 1.066 3.74 0 7.394-.367 10.929-1.066a55.576 55.576 0 0 0 10.506-3.183 55.86 55.86 0 0 0 9.678-5.183 56.275 56.275 0 0 0 15.455-15.455 55.86 55.86 0 0 0 5.183-9.678 55.576 55.576 0 0 0 3.183-10.506A56.274 56.274 0 0 0 113 57c0-3.74-.367-7.394-1.066-10.929a55.576 55.576 0 0 0-3.183-10.506M96.598 17.402a56.275 56.275 0 0 0-8.485-6.97 55.86 55.86 0 0 0-9.678-5.183A55.576 55.576 0 0 0 67.93 2.066 56.274 56.274 0 0 0 57 1c-3.74 0-7.394.367-10.929 1.066m-34.94 30.418A51.76 51.76 0 0 0 7.225 41.9a51.633 51.633 0 0 0-1.98 10 52.63 52.63 0 0 0 .744 15.247 51.633 51.633 0 0 0 7.768 18.743 52.188 52.188 0 0 0 10.254 11.308 52.188 52.188 0 0 0 8.472 5.67m9.417 3.905a51.633 51.633 0 0 0 10 1.98 52.63 52.63 0 0 0 10.197 0 51.939 51.939 0 0 0 10-1.98 51.61 51.61 0 0 0 9.418-3.904 51.984 51.984 0 0 0 8.472-5.671m3.782-3.43a52.308 52.308 0 0 0 3.429-3.78m9.575-17.89a51.633 51.633 0 0 0 1.98-10 52.63 52.63 0 0 0-.744-15.247 51.633 51.633 0 0 0-7.768-18.743 52.188 52.188 0 0 0-10.254-11.308m-4.097-3.043a51.984 51.984 0 0 0-4.375-2.628M67.148 5.99a51.939 51.939 0 0 0-5.05-.743 52.63 52.63 0 0 0-15.246.743 51.633 51.633 0 0 0-18.743 7.768M24.012 16.8a52.308 52.308 0 0 0-3.782 3.43`,
                          }),
                        ],
                      ),
                    ],
                  )),
                  this.containerElement.append(this.loadingElement),
                  this.isLoading
                    ? (this.loadingElement.style.display = `block`)
                    : (this.loadingElement.style.display = `none`),
                  (this.iframeElement = document.createElement(`iframe`)),
                  (this.unsubscribeFromEvents = C(this.containerId, {
                    onLoad: this.onLoad ?? null,
                    onReady: this.onReady ?? null,
                    onComplete: this.onComplete ?? null,
                    onCancel: this.onCancel ?? null,
                    onEvent: this.options.onEvent ?? null,
                    onError: this.options.onError ?? null,
                    templateId: this.options.templateId ?? null,
                    templateVersionId: this.options.templateVersionId ?? null,
                    host: this.options.host ?? null,
                  })),
                  window.addEventListener(`resize`, this.handleResize),
                  this.containerElement.appendChild(this.iframeElement),
                  this.containerParent.appendChild(this.containerElement),
                  this.personaCSS.mount(`@keyframes persona-widget__fadeIn {
  from {
    background-color: rgba(0, 0, 0, 0);
    opacity: 0;
  }
  to {
    /* persona-widget__overlay opacity = 0.7 */
    background-color: rgba(0, 0, 0, 0.7);
    opacity: 1;
  }
}

@keyframes persona-widget__genieSlideIn {
  from {
    transform: translate(-50%, -40%) scale(0.8);
  }
  90% {
    transform: translate(-50%, -51%) scale(1.01);
  }
  to {
    transform: translate(-50%, -50%);
  }
}

@keyframes persona-widget__slideDown {
  from {
    transform: translate(-50%, -55%);
  }
  to {
    transform: translate(-50%, -50%);
  }
}

.persona-widget__overlay {
  position: fixed;
  left: 0;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: 9999;
  animation: persona-widget__fadeIn 0.3s;
  background-color: rgba(0, 0, 0, 0.7);
}

.persona-widget__overlay .persona-widget__centered-frame {
  width: 120px;
  height: 120px;
  position: absolute;
  left: calc(50% - 60px);
  top: calc(50% - 60px);
  z-index: 9999;
}

.persona-widget__overlay .persona-widget__loading-spinner {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.persona-widget__overlay .persona-widget__iframe {
  animation: persona-widget__genieSlideIn 0.3s, persona-widget__slideDown ease-out 0.3s;

  width: 100%;
  height: 100%;

  margin-left: auto;
  margin-right: auto;
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);

  background-color: #ffffff;
  border: none;
  border-radius: 4px;
  box-shadow: 0px 12px 40px 2px rgba(0, 0, 0, 0.4);

  @media only screen and (min-width: 600.02px) and (min-height: 600.02px) {
    max-width: 400px;
    max-height: 650px;
  }
}
`));
                try {
                  this.iframeElement = x(
                    this.iframeElement,
                    this.containerId,
                    `embedded`,
                    this.options,
                  );
                } catch (e) {
                  throw (console.error(`Persona`, e), this.destroy(), e);
                }
                this.render();
              }
              return (
                (e.preload = function (e) {
                  return (
                    e === void 0 && (e = `production`),
                    new Promise(function (t) {
                      var n = c(e),
                        r = document.createElement(`iframe`);
                      ((r.frameBorder = `0`),
                        (r.style.height = `0px`),
                        (r.style.width = `0px`),
                        (r.style.display = `none`),
                        (r.src = n + `/preload`),
                        document.body.appendChild(r),
                        (r.onload = function () {
                          (document.body.removeChild(r), t());
                        }));
                    })
                  );
                }),
                (e.prototype.render = function () {
                  var e;
                  this.containerElement == null
                    ? s.log(
                        `Cannot render client that has been destroyed`,
                        `error`,
                      )
                    : ((this.loadingElement.style.display = this.isLoading
                        ? `block`
                        : `none`),
                      (this.containerElement.style.display = this.isOpen
                        ? `block`
                        : `none`),
                      this.isOpen && !this.globalCSS.isMounted()
                        ? this.globalCSS.mount(
                            ((e = this.containerId),
                            `
  /* Don't allow scrolling when widget is open */
  html body {
    overflow: hidden !important;
  }

  /* When the widget takes the full screen, hide everything else to prevent iOS scroll issues. */
  @media (max-width: 600px), (max-height: 420px) {
    html body > *:not(#${e}) {
      display: none !important;
    }
  }
`),
                          )
                        : !this.isOpen &&
                          this.globalCSS.isMounted() &&
                          this.globalCSS.unmount());
                }),
                (e.prototype.open = function () {
                  var e;
                  ((e = this.iframeElement.contentWindow) == null ||
                    e.postMessage(
                      { action: a.Open, metadata: {} },
                      this.baseUrl,
                    ),
                    (this._isOpen = !0),
                    this.render());
                }),
                (e.prototype.cancel = function (e) {
                  var t;
                  ((t = this.iframeElement.contentWindow) == null ||
                    t.postMessage(
                      { action: a.Exit, metadata: { force: e } },
                      this.baseUrl,
                    ),
                    this.render());
                }),
                (e.prototype.destroy = function () {
                  var e;
                  ((e = this.iframeElement.contentWindow) == null ||
                    e.postMessage(
                      { action: a.Destroy, metadata: {} },
                      this.baseUrl,
                    ),
                    this.personaCSS.unmount(),
                    this.globalCSS.unmount(),
                    this.containerParent.removeChild(this.containerElement),
                    this.unsubscribeFromEvents(),
                    window.removeEventListener(`resize`, this.handleResize));
                }),
                Object.defineProperty(e.prototype, "isLoading", {
                  get: function () {
                    return this._isLoading;
                  },
                  enumerable: !1,
                  configurable: !0,
                }),
                Object.defineProperty(e.prototype, "isOpen", {
                  get: function () {
                    return this._isOpen;
                  },
                  enumerable: !1,
                  configurable: !0,
                }),
                Object.defineProperty(e.prototype, "baseUrl", {
                  get: function () {
                    return c(this.options.host);
                  },
                  enumerable: !1,
                  configurable: !0,
                }),
                e
              );
            })(),
            setupIframe: x,
            setupEvents: C,
          };
        })(),
        r.default
      );
    })(),
  );
});
export default t();
//# sourceMappingURL=persona-dcd82a18594e.js.map
