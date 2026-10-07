const e = require("./rolldown-runtime-CPUxUITh.js");
var t,
  n = Object.freeze({ status: `aborted` });
function r(e, t, n) {
  function r(n, r) {
    if (
      (n._zod ||
        Object.defineProperty(n, "_zod", {
          value: { def: r, constr: o, traits: new Set() },
          enumerable: !1,
        }),
      n._zod.traits.has(e))
    )
      return;
    (n._zod.traits.add(e), t(n, r));
    let i = o.prototype,
      a = Object.keys(i);
    for (let e = 0; e < a.length; e++) {
      let t = a[e];
      t in n || (n[t] = i[t].bind(n));
    }
  }
  let i = n?.Parent ?? Object;
  class a extends i {}
  Object.defineProperty(a, "name", { value: e });
  function o(e) {
    var t;
    let i = n?.Parent ? new a() : this;
    (r(i, e), (t = i._zod).deferred ?? (t.deferred = []));
    for (let e of i._zod.deferred) e();
    return i;
  }
  return (
    Object.defineProperty(o, "init", { value: r }),
    Object.defineProperty(o, Symbol.hasInstance, {
      value: (t) =>
        n?.Parent && t instanceof n.Parent ? !0 : t?._zod?.traits?.has(e),
    }),
    Object.defineProperty(o, "name", { value: e }),
    o
  );
}
var i = Symbol(`zod_brand`),
  a = class extends Error {
    constructor() {
      super(
        `Encountered Promise during synchronous parse. Use .parseAsync() instead.`,
      );
    }
  },
  o = class extends Error {
    constructor(e) {
      (super(`Encountered unidirectional transform during encode: ${e}`),
        (this.name = `ZodEncodeError`));
    }
  };
(t = globalThis).__zod_globalConfig ?? (t.__zod_globalConfig = {});
var s = globalThis.__zod_globalConfig;
function c(e) {
  return (e && Object.assign(s, e), s);
}
var l = e.r({
  BIGINT_FORMAT_RANGES: () => De,
  Class: () => Je,
  NUMBER_FORMAT_RANGES: () => Ee,
  aborted: () => Fe,
  allowsEval: () => _e,
  assert: () => te,
  assertEqual: () => u,
  assertIs: () => f,
  assertNever: () => ee,
  assertNotEqual: () => d,
  assignProp: () => g,
  base64ToUint8Array: () => He,
  base64urlToUint8Array: () => We,
  cached: () => ie,
  captureStackTrace: () => he,
  cleanEnum: () => Ve,
  cleanRegex: () => ae,
  clone: () => y,
  cloneDef: () => le,
  createTransparentProxy: () => we,
  defineLazy: () => h,
  esc: () => pe,
  escapeRegex: () => v,
  explicitlyAborted: () => Ie,
  extend: () => Ae,
  finalizeIssue: () => C,
  floatSafeRemainder: () => oe,
  getElementAtPath: () => ue,
  getEnumValues: () => ne,
  getLengthableOrigin: () => ze,
  getParsedType: () => xe,
  getSizableOrigin: () => Re,
  hexToUint8Array: () => Ke,
  isObject: () => ge,
  isPlainObject: () => ve,
  issue: () => Be,
  joinValues: () => p,
  jsonStringifyReplacer: () => re,
  merge: () => Me,
  mergeDefs: () => _,
  normalizeParams: () => b,
  nullish: () => m,
  numKeys: () => be,
  objectClone: () => ce,
  omit: () => ke,
  optionalKeys: () => Te,
  parsedType: () => w,
  partial: () => Ne,
  pick: () => Oe,
  prefixIssues: () => S,
  primitiveTypes: () => Ce,
  promiseAllObject: () => de,
  propertyKeyTypes: () => Se,
  randomString: () => fe,
  required: () => Pe,
  safeExtend: () => je,
  shallowClone: () => ye,
  slugify: () => me,
  stringifyPrimitive: () => x,
  uint8ArrayToBase64: () => Ue,
  uint8ArrayToBase64url: () => Ge,
  uint8ArrayToHex: () => qe,
  unwrapMessage: () => Le,
});
function u(e) {
  return e;
}
function d(e) {
  return e;
}
function f(e) {}
function ee(e) {
  throw Error(`Unexpected value in exhaustive check`);
}
function te(e) {}
function ne(e) {
  let t = Object.values(e).filter((e) => typeof e == `number`);
  return Object.entries(e)
    .filter(([e, n]) => t.indexOf(+e) === -1)
    .map(([e, t]) => t);
}
function p(e, t = `|`) {
  return e.map((e) => x(e)).join(t);
}
function re(e, t) {
  return typeof t == `bigint` ? t.toString() : t;
}
function ie(e) {
  return {
    get value() {
      {
        let t = e();
        return (Object.defineProperty(this, "value", { value: t }), t);
      }
    },
  };
}
function m(e) {
  return e == null;
}
function ae(e) {
  let t = +!!e.startsWith(`^`),
    n = e.endsWith(`$`) ? e.length - 1 : e.length;
  return e.slice(t, n);
}
function oe(e, t) {
  let n = e / t,
    r = Math.round(n),
    i = 2 ** -52 * Math.max(Math.abs(n), 1);
  return Math.abs(n - r) < i ? 0 : n - r;
}
var se = Symbol(`evaluating`);
function h(e, t, n) {
  let r;
  Object.defineProperty(e, t, {
    get() {
      if (r !== se) return (r === void 0 && ((r = se), (r = n())), r);
    },
    set(n) {
      Object.defineProperty(e, t, { value: n });
    },
    configurable: !0,
  });
}
function ce(e) {
  return Object.create(
    Object.getPrototypeOf(e),
    Object.getOwnPropertyDescriptors(e),
  );
}
function g(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !0,
    enumerable: !0,
    configurable: !0,
  });
}
function _(...e) {
  let t = {};
  for (let n of e) {
    let e = Object.getOwnPropertyDescriptors(n);
    Object.assign(t, e);
  }
  return Object.defineProperties({}, t);
}
function le(e) {
  return _(e._zod.def);
}
function ue(e, t) {
  return t ? t.reduce((e, t) => e?.[t], e) : e;
}
function de(e) {
  let t = Object.keys(e),
    n = t.map((t) => e[t]);
  return Promise.all(n).then((e) => {
    let n = {};
    for (let r = 0; r < t.length; r++) n[t[r]] = e[r];
    return n;
  });
}
function fe(e = 10) {
  let t = ``;
  for (let n = 0; n < e; n++)
    t += `abcdefghijklmnopqrstuvwxyz`[Math.floor(Math.random() * 26)];
  return t;
}
function pe(e) {
  return JSON.stringify(e);
}
function me(e) {
  return e
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, ``)
    .replace(/[\s_-]+/g, `-`)
    .replace(/^-+|-+$/g, ``);
}
var he = `captureStackTrace` in Error ? Error.captureStackTrace : (...e) => {};
function ge(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
var _e = ie(() => {
  if (
    s.jitless ||
    (typeof navigator < `u` && navigator?.userAgent?.includes(`Cloudflare`))
  )
    return !1;
  try {
    return (Function(``), !0);
  } catch {
    return !1;
  }
});
function ve(e) {
  if (ge(e) === !1) return !1;
  let t = e.constructor;
  if (t === void 0 || typeof t != `function`) return !0;
  let n = t.prototype;
  return (
    ge(n) !== !1 &&
    Object.prototype.hasOwnProperty.call(n, `isPrototypeOf`) !== !1
  );
}
function ye(e) {
  return ve(e)
    ? { ...e }
    : Array.isArray(e)
      ? [...e]
      : e instanceof Map
        ? new Map(e)
        : e instanceof Set
          ? new Set(e)
          : e;
}
function be(e) {
  let t = 0;
  for (let n in e) Object.prototype.hasOwnProperty.call(e, n) && t++;
  return t;
}
var xe = (e) => {
    let t = typeof e;
    switch (t) {
      case `undefined`:
        return `undefined`;
      case `string`:
        return `string`;
      case `number`:
        return Number.isNaN(e) ? `nan` : `number`;
      case `boolean`:
        return `boolean`;
      case `function`:
        return `function`;
      case `bigint`:
        return `bigint`;
      case `symbol`:
        return `symbol`;
      case `object`:
        return Array.isArray(e)
          ? `array`
          : e === null
            ? `null`
            : e.then &&
                typeof e.then == `function` &&
                e.catch &&
                typeof e.catch == `function`
              ? `promise`
              : typeof Map < `u` && e instanceof Map
                ? `map`
                : typeof Set < `u` && e instanceof Set
                  ? `set`
                  : typeof Date < `u` && e instanceof Date
                    ? `date`
                    : typeof File < `u` && e instanceof File
                      ? `file`
                      : `object`;
      default:
        throw Error(`Unknown data type: ${t}`);
    }
  },
  Se = new Set([`string`, `number`, `symbol`]),
  Ce = new Set([
    `string`,
    `number`,
    `bigint`,
    `boolean`,
    `symbol`,
    `undefined`,
  ]);
function v(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`);
}
function y(e, t, n) {
  let r = new e._zod.constr(t ?? e._zod.def);
  return ((!t || n?.parent) && (r._zod.parent = e), r);
}
function b(e) {
  let t = e;
  if (!t) return {};
  if (typeof t == `string`) return { error: () => t };
  if (t?.message !== void 0) {
    if (t?.error !== void 0)
      throw Error("Cannot specify both `message` and `error` params");
    t.error = t.message;
  }
  return (
    delete t.message,
    typeof t.error == `string` ? { ...t, error: () => t.error } : t
  );
}
function we(e) {
  let t;
  return new Proxy(
    {},
    {
      get(n, r, i) {
        return ((t ??= e()), Reflect.get(t, r, i));
      },
      set(n, r, i, a) {
        return ((t ??= e()), Reflect.set(t, r, i, a));
      },
      has(n, r) {
        return ((t ??= e()), Reflect.has(t, r));
      },
      deleteProperty(n, r) {
        return ((t ??= e()), Reflect.deleteProperty(t, r));
      },
      ownKeys(n) {
        return ((t ??= e()), Reflect.ownKeys(t));
      },
      getOwnPropertyDescriptor(n, r) {
        return ((t ??= e()), Reflect.getOwnPropertyDescriptor(t, r));
      },
      defineProperty(n, r, i) {
        return ((t ??= e()), Reflect.defineProperty(t, r, i));
      },
    },
  );
}
function x(e) {
  return typeof e == `bigint`
    ? e.toString() + `n`
    : typeof e == `string`
      ? `"${e}"`
      : `${e}`;
}
function Te(e) {
  return Object.keys(e).filter(
    (t) => e[t]._zod.optin === `optional` && e[t]._zod.optout === `optional`,
  );
}
var Ee = {
    safeint: [-(2 ** 53 - 1), 2 ** 53 - 1],
    int32: [-2147483648, 2147483647],
    uint32: [0, 4294967295],
    float32: [-34028234663852886e22, 34028234663852886e22],
    float64: [-Number.MAX_VALUE, Number.MAX_VALUE],
  },
  De = {
    int64: [BigInt(`-9223372036854775808`), BigInt(`9223372036854775807`)],
    uint64: [BigInt(0), BigInt(`18446744073709551615`)],
  };
function Oe(e, t) {
  let n = e._zod.def,
    r = n.checks;
  if (r && r.length > 0)
    throw Error(
      `.pick() cannot be used on object schemas containing refinements`,
    );
  return y(
    e,
    _(e._zod.def, {
      get shape() {
        let e = {};
        for (let r in t) {
          if (!(r in n.shape)) throw Error(`Unrecognized key: "${r}"`);
          t[r] && (e[r] = n.shape[r]);
        }
        return (g(this, `shape`, e), e);
      },
      checks: [],
    }),
  );
}
function ke(e, t) {
  let n = e._zod.def,
    r = n.checks;
  if (r && r.length > 0)
    throw Error(
      `.omit() cannot be used on object schemas containing refinements`,
    );
  return y(
    e,
    _(e._zod.def, {
      get shape() {
        let r = { ...e._zod.def.shape };
        for (let e in t) {
          if (!(e in n.shape)) throw Error(`Unrecognized key: "${e}"`);
          t[e] && delete r[e];
        }
        return (g(this, `shape`, r), r);
      },
      checks: [],
    }),
  );
}
function Ae(e, t) {
  if (!ve(t)) throw Error(`Invalid input to extend: expected a plain object`);
  let n = e._zod.def.checks;
  if (n && n.length > 0) {
    let n = e._zod.def.shape;
    for (let e in t)
      if (Object.getOwnPropertyDescriptor(n, e) !== void 0)
        throw Error(
          "Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.",
        );
  }
  return y(
    e,
    _(e._zod.def, {
      get shape() {
        let n = { ...e._zod.def.shape, ...t };
        return (g(this, `shape`, n), n);
      },
    }),
  );
}
function je(e, t) {
  if (!ve(t))
    throw Error(`Invalid input to safeExtend: expected a plain object`);
  return y(
    e,
    _(e._zod.def, {
      get shape() {
        let n = { ...e._zod.def.shape, ...t };
        return (g(this, `shape`, n), n);
      },
    }),
  );
}
function Me(e, t) {
  if (e._zod.def.checks?.length)
    throw Error(
      `.merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.`,
    );
  return y(
    e,
    _(e._zod.def, {
      get shape() {
        let n = { ...e._zod.def.shape, ...t._zod.def.shape };
        return (g(this, `shape`, n), n);
      },
      get catchall() {
        return t._zod.def.catchall;
      },
      checks: t._zod.def.checks ?? [],
    }),
  );
}
function Ne(e, t, n) {
  let r = t._zod.def.checks;
  if (r && r.length > 0)
    throw Error(
      `.partial() cannot be used on object schemas containing refinements`,
    );
  return y(
    t,
    _(t._zod.def, {
      get shape() {
        let r = t._zod.def.shape,
          i = { ...r };
        if (n)
          for (let t in n) {
            if (!(t in r)) throw Error(`Unrecognized key: "${t}"`);
            n[t] &&
              (i[t] = e ? new e({ type: `optional`, innerType: r[t] }) : r[t]);
          }
        else
          for (let t in r)
            i[t] = e ? new e({ type: `optional`, innerType: r[t] }) : r[t];
        return (g(this, `shape`, i), i);
      },
      checks: [],
    }),
  );
}
function Pe(e, t, n) {
  return y(
    t,
    _(t._zod.def, {
      get shape() {
        let r = t._zod.def.shape,
          i = { ...r };
        if (n)
          for (let t in n) {
            if (!(t in i)) throw Error(`Unrecognized key: "${t}"`);
            n[t] && (i[t] = new e({ type: `nonoptional`, innerType: r[t] }));
          }
        else
          for (let t in r)
            i[t] = new e({ type: `nonoptional`, innerType: r[t] });
        return (g(this, `shape`, i), i);
      },
    }),
  );
}
function Fe(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let n = t; n < e.issues.length; n++)
    if (e.issues[n]?.continue !== !0) return !0;
  return !1;
}
function Ie(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let n = t; n < e.issues.length; n++)
    if (e.issues[n]?.continue === !1) return !0;
  return !1;
}
function S(e, t) {
  return t.map((t) => {
    var n;
    return ((n = t).path ?? (n.path = []), t.path.unshift(e), t);
  });
}
function Le(e) {
  return typeof e == `string` ? e : e?.message;
}
function C(e, t, n) {
  let r = e.message
      ? e.message
      : (Le(e.inst?._zod.def?.error?.(e)) ??
        Le(t?.error?.(e)) ??
        Le(n.customError?.(e)) ??
        Le(n.localeError?.(e)) ??
        `Invalid input`),
    { inst: i, continue: a, input: o, ...s } = e;
  return ((s.path ??= []), (s.message = r), t?.reportInput && (s.input = o), s);
}
function Re(e) {
  return e instanceof Set
    ? `set`
    : e instanceof Map
      ? `map`
      : e instanceof File
        ? `file`
        : `unknown`;
}
function ze(e) {
  return Array.isArray(e)
    ? `array`
    : typeof e == `string`
      ? `string`
      : `unknown`;
}
function w(e) {
  let t = typeof e;
  switch (t) {
    case `number`:
      return Number.isNaN(e) ? `nan` : `number`;
    case `object`: {
      if (e === null) return `null`;
      if (Array.isArray(e)) return `array`;
      let t = e;
      if (
        t &&
        Object.getPrototypeOf(t) !== Object.prototype &&
        `constructor` in t &&
        t.constructor
      )
        return t.constructor.name;
    }
  }
  return t;
}
function Be(...e) {
  let [t, n, r] = e;
  return typeof t == `string`
    ? { message: t, code: `custom`, input: n, inst: r }
    : { ...t };
}
function Ve(e) {
  return Object.entries(e)
    .filter(([e, t]) => Number.isNaN(Number.parseInt(e, 10)))
    .map((e) => e[1]);
}
function He(e) {
  let t = atob(e),
    n = new Uint8Array(t.length);
  for (let e = 0; e < t.length; e++) n[e] = t.charCodeAt(e);
  return n;
}
function Ue(e) {
  let t = ``;
  for (let n = 0; n < e.length; n++) t += String.fromCharCode(e[n]);
  return btoa(t);
}
function We(e) {
  let t = e.replace(/-/g, `+`).replace(/_/g, `/`);
  return He(t + `=`.repeat((4 - (t.length % 4)) % 4));
}
function Ge(e) {
  return Ue(e).replace(/\+/g, `-`).replace(/\//g, `_`).replace(/=/g, ``);
}
function Ke(e) {
  let t = e.replace(/^0x/, ``);
  if (t.length % 2 != 0) throw Error(`Invalid hex string length`);
  let n = new Uint8Array(t.length / 2);
  for (let e = 0; e < t.length; e += 2)
    n[e / 2] = Number.parseInt(t.slice(e, e + 2), 16);
  return n;
}
function qe(e) {
  return Array.from(e)
    .map((e) => e.toString(16).padStart(2, `0`))
    .join(``);
}
var Je = class {
    constructor(...e) {}
  },
  Ye = (e, t) => {
    ((e.name = `$ZodError`),
      Object.defineProperty(e, "_zod", { value: e._zod, enumerable: !1 }),
      Object.defineProperty(e, "issues", { value: t, enumerable: !1 }),
      (e.message = JSON.stringify(t, re, 2)),
      Object.defineProperty(e, "toString", {
        value: () => e.message,
        enumerable: !1,
      }));
  },
  Xe = r(`$ZodError`, Ye),
  T = r(`$ZodError`, Ye, { Parent: Error });
function Ze(e, t = (e) => e.message) {
  let n = {},
    r = [];
  for (let i of e.issues)
    i.path.length > 0
      ? ((n[i.path[0]] = n[i.path[0]] || []), n[i.path[0]].push(t(i)))
      : r.push(t(i));
  return { formErrors: r, fieldErrors: n };
}
function Qe(e, t = (e) => e.message) {
  let n = { _errors: [] },
    r = (e, i = []) => {
      for (let a of e.issues)
        if (a.code === `invalid_union` && a.errors.length)
          a.errors.map((e) => r({ issues: e }, [...i, ...a.path]));
        else if (a.code === `invalid_key`)
          r({ issues: a.issues }, [...i, ...a.path]);
        else if (a.code === `invalid_element`)
          r({ issues: a.issues }, [...i, ...a.path]);
        else {
          let e = [...i, ...a.path];
          if (e.length === 0) n._errors.push(t(a));
          else {
            let r = n,
              i = 0;
            for (; i < e.length; ) {
              let n = e[i];
              (i === e.length - 1
                ? ((r[n] = r[n] || { _errors: [] }), r[n]._errors.push(t(a)))
                : (r[n] = r[n] || { _errors: [] }),
                (r = r[n]),
                i++);
            }
          }
        }
    };
  return (r(e), n);
}
function $e(e, t = (e) => e.message) {
  let n = { errors: [] },
    r = (e, i = []) => {
      var a, o;
      for (let s of e.issues)
        if (s.code === `invalid_union` && s.errors.length)
          s.errors.map((e) => r({ issues: e }, [...i, ...s.path]));
        else if (s.code === `invalid_key`)
          r({ issues: s.issues }, [...i, ...s.path]);
        else if (s.code === `invalid_element`)
          r({ issues: s.issues }, [...i, ...s.path]);
        else {
          let e = [...i, ...s.path];
          if (e.length === 0) {
            n.errors.push(t(s));
            continue;
          }
          let r = n,
            c = 0;
          for (; c < e.length; ) {
            let n = e[c],
              i = c === e.length - 1;
            (typeof n == `string`
              ? (r.properties ?? (r.properties = {}),
                (a = r.properties)[n] ?? (a[n] = { errors: [] }),
                (r = r.properties[n]))
              : (r.items ?? (r.items = []),
                (o = r.items)[n] ?? (o[n] = { errors: [] }),
                (r = r.items[n])),
              i && r.errors.push(t(s)),
              c++);
          }
        }
    };
  return (r(e), n);
}
function et(e) {
  let t = [],
    n = e.map((e) => (typeof e == `object` ? e.key : e));
  for (let e of n)
    typeof e == `number`
      ? t.push(`[${e}]`)
      : typeof e == `symbol`
        ? t.push(`[${JSON.stringify(String(e))}]`)
        : /[^\w$]/.test(e)
          ? t.push(`[${JSON.stringify(e)}]`)
          : (t.length && t.push(`.`), t.push(e));
  return t.join(``);
}
function tt(e) {
  let t = [],
    n = [...e.issues].sort(
      (e, t) => (e.path ?? []).length - (t.path ?? []).length,
    );
  for (let e of n)
    (t.push(`✖ ${e.message}`),
      e.path?.length && t.push(`  → at ${et(e.path)}`));
  return t.join(`
`);
}
var nt = (e) => (t, n, r, i) => {
    let o = r ? { ...r, async: !1 } : { async: !1 },
      s = t._zod.run({ value: n, issues: [] }, o);
    if (s instanceof Promise) throw new a();
    if (s.issues.length) {
      let t = new (i?.Err ?? e)(s.issues.map((e) => C(e, o, c())));
      throw (he(t, i?.callee), t);
    }
    return s.value;
  },
  rt = nt(T),
  it = (e) => async (t, n, r, i) => {
    let a = r ? { ...r, async: !0 } : { async: !0 },
      o = t._zod.run({ value: n, issues: [] }, a);
    if ((o instanceof Promise && (o = await o), o.issues.length)) {
      let t = new (i?.Err ?? e)(o.issues.map((e) => C(e, a, c())));
      throw (he(t, i?.callee), t);
    }
    return o.value;
  },
  at = it(T),
  ot = (e) => (t, n, r) => {
    let i = r ? { ...r, async: !1 } : { async: !1 },
      o = t._zod.run({ value: n, issues: [] }, i);
    if (o instanceof Promise) throw new a();
    return o.issues.length
      ? { success: !1, error: new (e ?? Xe)(o.issues.map((e) => C(e, i, c()))) }
      : { success: !0, data: o.value };
  },
  st = ot(T),
  ct = (e) => async (t, n, r) => {
    let i = r ? { ...r, async: !0 } : { async: !0 },
      a = t._zod.run({ value: n, issues: [] }, i);
    return (
      a instanceof Promise && (a = await a),
      a.issues.length
        ? { success: !1, error: new e(a.issues.map((e) => C(e, i, c()))) }
        : { success: !0, data: a.value }
    );
  },
  lt = ct(T),
  ut = (e) => (t, n, r) => {
    let i = r ? { ...r, direction: `backward` } : { direction: `backward` };
    return nt(e)(t, n, i);
  },
  dt = ut(T),
  ft = (e) => (t, n, r) => nt(e)(t, n, r),
  pt = ft(T),
  mt = (e) => async (t, n, r) => {
    let i = r ? { ...r, direction: `backward` } : { direction: `backward` };
    return it(e)(t, n, i);
  },
  ht = mt(T),
  gt = (e) => async (t, n, r) => it(e)(t, n, r),
  _t = gt(T),
  vt = (e) => (t, n, r) => {
    let i = r ? { ...r, direction: `backward` } : { direction: `backward` };
    return ot(e)(t, n, i);
  },
  yt = vt(T),
  bt = (e) => (t, n, r) => ot(e)(t, n, r),
  xt = bt(T),
  St = (e) => async (t, n, r) => {
    let i = r ? { ...r, direction: `backward` } : { direction: `backward` };
    return ct(e)(t, n, i);
  },
  Ct = St(T),
  wt = (e) => async (t, n, r) => ct(e)(t, n, r),
  Tt = wt(T),
  Et = e.r({
    base64: () => $t,
    base64url: () => en,
    bigint: () => fn,
    boolean: () => hn,
    browserEmail: () => Gt,
    cidrv4: () => Zt,
    cidrv6: () => Qt,
    cuid: () => Dt,
    cuid2: () => Ot,
    date: () => sn,
    datetime: () => un,
    domain: () => nn,
    duration: () => Nt,
    e164: () => an,
    email: () => Bt,
    emoji: () => qt,
    extendedDuration: () => Pt,
    guid: () => Ft,
    hex: () => bn,
    hostname: () => tn,
    html5Email: () => Vt,
    httpProtocol: () => rn,
    idnEmail: () => Wt,
    integer: () => pn,
    ipv4: () => Jt,
    ipv6: () => Yt,
    ksuid: () => jt,
    lowercase: () => vn,
    mac: () => Xt,
    md5_base64: () => wn,
    md5_base64url: () => Tn,
    md5_hex: () => Cn,
    nanoid: () => Mt,
    null: () => gn,
    number: () => mn,
    rfc5322Email: () => Ht,
    sha1_base64: () => Dn,
    sha1_base64url: () => On,
    sha1_hex: () => En,
    sha256_base64: () => An,
    sha256_base64url: () => jn,
    sha256_hex: () => kn,
    sha384_base64: () => Nn,
    sha384_base64url: () => Pn,
    sha384_hex: () => Mn,
    sha512_base64: () => In,
    sha512_base64url: () => Ln,
    sha512_hex: () => Fn,
    string: () => dn,
    time: () => ln,
    ulid: () => kt,
    undefined: () => _n,
    unicodeEmail: () => Ut,
    uppercase: () => yn,
    uuid: () => It,
    uuid4: () => Lt,
    uuid6: () => Rt,
    uuid7: () => zt,
    xid: () => At,
  }),
  Dt = /^[cC][0-9a-z]{6,}$/,
  Ot = /^[0-9a-z]+$/,
  kt = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/,
  At = /^[0-9a-vA-V]{20}$/,
  jt = /^[A-Za-z0-9]{27}$/,
  Mt = /^[a-zA-Z0-9_-]{21}$/,
  Nt =
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  Pt =
    /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/,
  Ft =
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  It = (e) =>
    e
      ? RegExp(
          `^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`,
        )
      : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  Lt = It(4),
  Rt = It(6),
  zt = It(7),
  Bt =
    /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
  Vt =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,
  Ht =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
  Ut = /^[^\s@"]{1,64}@[^\s@]{1,255}$/u,
  Wt = Ut,
  Gt =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,
  Kt = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`;
function qt() {
  return new RegExp(Kt, `u`);
}
var Jt =
    /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
  Yt =
    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
  Xt = (e) => {
    let t = v(e ?? `:`);
    return RegExp(
      `^(?:[0-9A-F]{2}${t}){5}[0-9A-F]{2}$|^(?:[0-9a-f]{2}${t}){5}[0-9a-f]{2}$`,
    );
  },
  Zt =
    /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
  Qt =
    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
  $t =
    /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,
  en = /^[A-Za-z0-9_-]*$/,
  tn =
    /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
  nn = /^([a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/,
  rn = /^https?$/,
  an = /^\+[1-9]\d{6,14}$/,
  on = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`,
  sn = RegExp(`^${on}$`);
function cn(e) {
  let t = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  return typeof e.precision == `number`
    ? e.precision === -1
      ? `${t}`
      : e.precision === 0
        ? `${t}:[0-5]\\d`
        : `${t}:[0-5]\\d\\.\\d{${e.precision}}`
    : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function ln(e) {
  return RegExp(`^${cn(e)}$`);
}
function un(e) {
  let t = cn({ precision: e.precision }),
    n = [`Z`];
  (e.local && n.push(``),
    e.offset && n.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`));
  let r = `${t}(?:${n.join(`|`)})`;
  return RegExp(`^${on}T(?:${r})$`);
}
var dn = (e) => {
    let t = e
      ? `[\\s\\S]{${e?.minimum ?? 0},${e?.maximum ?? ``}}`
      : `[\\s\\S]*`;
    return RegExp(`^${t}$`);
  },
  fn = /^-?\d+n?$/,
  pn = /^-?\d+$/,
  mn = /^-?\d+(?:\.\d+)?$/,
  hn = /^(?:true|false)$/i,
  gn = /^null$/i,
  _n = /^undefined$/i,
  vn = /^[^A-Z]*$/,
  yn = /^[^a-z]*$/,
  bn = /^[0-9a-fA-F]*$/;
function xn(e, t) {
  return RegExp(`^[A-Za-z0-9+/]{${e}}${t}$`);
}
function Sn(e) {
  return RegExp(`^[A-Za-z0-9_-]{${e}}$`);
}
var Cn = /^[0-9a-fA-F]{32}$/,
  wn = xn(22, `==`),
  Tn = Sn(22),
  En = /^[0-9a-fA-F]{40}$/,
  Dn = xn(27, `=`),
  On = Sn(27),
  kn = /^[0-9a-fA-F]{64}$/,
  An = xn(43, `=`),
  jn = Sn(43),
  Mn = /^[0-9a-fA-F]{96}$/,
  Nn = xn(64, ``),
  Pn = Sn(64),
  Fn = /^[0-9a-fA-F]{128}$/,
  In = xn(86, `==`),
  Ln = Sn(86),
  E = r(`$ZodCheck`, (e, t) => {
    var n;
    ((e._zod ??= {}),
      (e._zod.def = t),
      (n = e._zod).onattach ?? (n.onattach = []));
  }),
  Rn = { number: `number`, bigint: `bigint`, object: `date` },
  zn = r(`$ZodCheckLessThan`, (e, t) => {
    E.init(e, t);
    let n = Rn[typeof t.value];
    (e._zod.onattach.push((e) => {
      let n = e._zod.bag,
        r = (t.inclusive ? n.maximum : n.exclusiveMaximum) ?? 1 / 0;
      t.value < r &&
        (t.inclusive ? (n.maximum = t.value) : (n.exclusiveMaximum = t.value));
    }),
      (e._zod.check = (r) => {
        (t.inclusive ? r.value <= t.value : r.value < t.value) ||
          r.issues.push({
            origin: n,
            code: `too_big`,
            maximum: typeof t.value == `object` ? t.value.getTime() : t.value,
            input: r.value,
            inclusive: t.inclusive,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  Bn = r(`$ZodCheckGreaterThan`, (e, t) => {
    E.init(e, t);
    let n = Rn[typeof t.value];
    (e._zod.onattach.push((e) => {
      let n = e._zod.bag,
        r = (t.inclusive ? n.minimum : n.exclusiveMinimum) ?? -1 / 0;
      t.value > r &&
        (t.inclusive ? (n.minimum = t.value) : (n.exclusiveMinimum = t.value));
    }),
      (e._zod.check = (r) => {
        (t.inclusive ? r.value >= t.value : r.value > t.value) ||
          r.issues.push({
            origin: n,
            code: `too_small`,
            minimum: typeof t.value == `object` ? t.value.getTime() : t.value,
            input: r.value,
            inclusive: t.inclusive,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  Vn = r(`$ZodCheckMultipleOf`, (e, t) => {
    (E.init(e, t),
      e._zod.onattach.push((e) => {
        var n;
        (n = e._zod.bag).multipleOf ?? (n.multipleOf = t.value);
      }),
      (e._zod.check = (n) => {
        if (typeof n.value != typeof t.value)
          throw Error(`Cannot mix number and bigint in multiple_of check.`);
        (typeof n.value == `bigint`
          ? n.value % t.value === BigInt(0)
          : oe(n.value, t.value) === 0) ||
          n.issues.push({
            origin: typeof n.value,
            code: `not_multiple_of`,
            divisor: t.value,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  Hn = r(`$ZodCheckNumberFormat`, (e, t) => {
    (E.init(e, t), (t.format = t.format || `float64`));
    let n = t.format?.includes(`int`),
      r = n ? `int` : `number`,
      [i, a] = Ee[t.format];
    (e._zod.onattach.push((e) => {
      let r = e._zod.bag;
      ((r.format = t.format),
        (r.minimum = i),
        (r.maximum = a),
        n && (r.pattern = pn));
    }),
      (e._zod.check = (o) => {
        let s = o.value;
        if (n) {
          if (!Number.isInteger(s)) {
            o.issues.push({
              expected: r,
              format: t.format,
              code: `invalid_type`,
              continue: !1,
              input: s,
              inst: e,
            });
            return;
          }
          if (!Number.isSafeInteger(s)) {
            s > 0
              ? o.issues.push({
                  input: s,
                  code: `too_big`,
                  maximum: 2 ** 53 - 1,
                  note: `Integers must be within the safe integer range.`,
                  inst: e,
                  origin: r,
                  inclusive: !0,
                  continue: !t.abort,
                })
              : o.issues.push({
                  input: s,
                  code: `too_small`,
                  minimum: -(2 ** 53 - 1),
                  note: `Integers must be within the safe integer range.`,
                  inst: e,
                  origin: r,
                  inclusive: !0,
                  continue: !t.abort,
                });
            return;
          }
        }
        (s < i &&
          o.issues.push({
            origin: `number`,
            input: s,
            code: `too_small`,
            minimum: i,
            inclusive: !0,
            inst: e,
            continue: !t.abort,
          }),
          s > a &&
            o.issues.push({
              origin: `number`,
              input: s,
              code: `too_big`,
              maximum: a,
              inclusive: !0,
              inst: e,
              continue: !t.abort,
            }));
      }));
  }),
  Un = r(`$ZodCheckBigIntFormat`, (e, t) => {
    E.init(e, t);
    let [n, r] = De[t.format];
    (e._zod.onattach.push((e) => {
      let i = e._zod.bag;
      ((i.format = t.format), (i.minimum = n), (i.maximum = r));
    }),
      (e._zod.check = (i) => {
        let a = i.value;
        (a < n &&
          i.issues.push({
            origin: `bigint`,
            input: a,
            code: `too_small`,
            minimum: n,
            inclusive: !0,
            inst: e,
            continue: !t.abort,
          }),
          a > r &&
            i.issues.push({
              origin: `bigint`,
              input: a,
              code: `too_big`,
              maximum: r,
              inclusive: !0,
              inst: e,
              continue: !t.abort,
            }));
      }));
  }),
  Wn = r(`$ZodCheckMaxSize`, (e, t) => {
    var n;
    (E.init(e, t),
      (n = e._zod.def).when ??
        (n.when = (e) => {
          let t = e.value;
          return !m(t) && t.size !== void 0;
        }),
      e._zod.onattach.push((e) => {
        let n = e._zod.bag.maximum ?? 1 / 0;
        t.maximum < n && (e._zod.bag.maximum = t.maximum);
      }),
      (e._zod.check = (n) => {
        let r = n.value;
        r.size <= t.maximum ||
          n.issues.push({
            origin: Re(r),
            code: `too_big`,
            maximum: t.maximum,
            inclusive: !0,
            input: r,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  Gn = r(`$ZodCheckMinSize`, (e, t) => {
    var n;
    (E.init(e, t),
      (n = e._zod.def).when ??
        (n.when = (e) => {
          let t = e.value;
          return !m(t) && t.size !== void 0;
        }),
      e._zod.onattach.push((e) => {
        let n = e._zod.bag.minimum ?? -1 / 0;
        t.minimum > n && (e._zod.bag.minimum = t.minimum);
      }),
      (e._zod.check = (n) => {
        let r = n.value;
        r.size >= t.minimum ||
          n.issues.push({
            origin: Re(r),
            code: `too_small`,
            minimum: t.minimum,
            inclusive: !0,
            input: r,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  Kn = r(`$ZodCheckSizeEquals`, (e, t) => {
    var n;
    (E.init(e, t),
      (n = e._zod.def).when ??
        (n.when = (e) => {
          let t = e.value;
          return !m(t) && t.size !== void 0;
        }),
      e._zod.onattach.push((e) => {
        let n = e._zod.bag;
        ((n.minimum = t.size), (n.maximum = t.size), (n.size = t.size));
      }),
      (e._zod.check = (n) => {
        let r = n.value,
          i = r.size;
        if (i === t.size) return;
        let a = i > t.size;
        n.issues.push({
          origin: Re(r),
          ...(a
            ? { code: `too_big`, maximum: t.size }
            : { code: `too_small`, minimum: t.size }),
          inclusive: !0,
          exact: !0,
          input: n.value,
          inst: e,
          continue: !t.abort,
        });
      }));
  }),
  qn = r(`$ZodCheckMaxLength`, (e, t) => {
    var n;
    (E.init(e, t),
      (n = e._zod.def).when ??
        (n.when = (e) => {
          let t = e.value;
          return !m(t) && t.length !== void 0;
        }),
      e._zod.onattach.push((e) => {
        let n = e._zod.bag.maximum ?? 1 / 0;
        t.maximum < n && (e._zod.bag.maximum = t.maximum);
      }),
      (e._zod.check = (n) => {
        let r = n.value;
        if (r.length <= t.maximum) return;
        let i = ze(r);
        n.issues.push({
          origin: i,
          code: `too_big`,
          maximum: t.maximum,
          inclusive: !0,
          input: r,
          inst: e,
          continue: !t.abort,
        });
      }));
  }),
  Jn = r(`$ZodCheckMinLength`, (e, t) => {
    var n;
    (E.init(e, t),
      (n = e._zod.def).when ??
        (n.when = (e) => {
          let t = e.value;
          return !m(t) && t.length !== void 0;
        }),
      e._zod.onattach.push((e) => {
        let n = e._zod.bag.minimum ?? -1 / 0;
        t.minimum > n && (e._zod.bag.minimum = t.minimum);
      }),
      (e._zod.check = (n) => {
        let r = n.value;
        if (r.length >= t.minimum) return;
        let i = ze(r);
        n.issues.push({
          origin: i,
          code: `too_small`,
          minimum: t.minimum,
          inclusive: !0,
          input: r,
          inst: e,
          continue: !t.abort,
        });
      }));
  }),
  Yn = r(`$ZodCheckLengthEquals`, (e, t) => {
    var n;
    (E.init(e, t),
      (n = e._zod.def).when ??
        (n.when = (e) => {
          let t = e.value;
          return !m(t) && t.length !== void 0;
        }),
      e._zod.onattach.push((e) => {
        let n = e._zod.bag;
        ((n.minimum = t.length), (n.maximum = t.length), (n.length = t.length));
      }),
      (e._zod.check = (n) => {
        let r = n.value,
          i = r.length;
        if (i === t.length) return;
        let a = ze(r),
          o = i > t.length;
        n.issues.push({
          origin: a,
          ...(o
            ? { code: `too_big`, maximum: t.length }
            : { code: `too_small`, minimum: t.length }),
          inclusive: !0,
          exact: !0,
          input: n.value,
          inst: e,
          continue: !t.abort,
        });
      }));
  }),
  Xn = r(`$ZodCheckStringFormat`, (e, t) => {
    var n, r;
    (E.init(e, t),
      e._zod.onattach.push((e) => {
        let n = e._zod.bag;
        ((n.format = t.format),
          t.pattern && ((n.patterns ??= new Set()), n.patterns.add(t.pattern)));
      }),
      t.pattern
        ? ((n = e._zod).check ??
          (n.check = (n) => {
            ((t.pattern.lastIndex = 0),
              !t.pattern.test(n.value) &&
                n.issues.push({
                  origin: `string`,
                  code: `invalid_format`,
                  format: t.format,
                  input: n.value,
                  ...(t.pattern ? { pattern: t.pattern.toString() } : {}),
                  inst: e,
                  continue: !t.abort,
                }));
          }))
        : ((r = e._zod).check ?? (r.check = () => {})));
  }),
  Zn = r(`$ZodCheckRegex`, (e, t) => {
    (Xn.init(e, t),
      (e._zod.check = (n) => {
        ((t.pattern.lastIndex = 0),
          !t.pattern.test(n.value) &&
            n.issues.push({
              origin: `string`,
              code: `invalid_format`,
              format: `regex`,
              input: n.value,
              pattern: t.pattern.toString(),
              inst: e,
              continue: !t.abort,
            }));
      }));
  }),
  Qn = r(`$ZodCheckLowerCase`, (e, t) => {
    ((t.pattern ??= vn), Xn.init(e, t));
  }),
  $n = r(`$ZodCheckUpperCase`, (e, t) => {
    ((t.pattern ??= yn), Xn.init(e, t));
  }),
  er = r(`$ZodCheckIncludes`, (e, t) => {
    E.init(e, t);
    let n = v(t.includes),
      r = new RegExp(
        typeof t.position == `number` ? `^.{${t.position}}${n}` : n,
      );
    ((t.pattern = r),
      e._zod.onattach.push((e) => {
        let t = e._zod.bag;
        ((t.patterns ??= new Set()), t.patterns.add(r));
      }),
      (e._zod.check = (n) => {
        n.value.includes(t.includes, t.position) ||
          n.issues.push({
            origin: `string`,
            code: `invalid_format`,
            format: `includes`,
            includes: t.includes,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  tr = r(`$ZodCheckStartsWith`, (e, t) => {
    E.init(e, t);
    let n = RegExp(`^${v(t.prefix)}.*`);
    ((t.pattern ??= n),
      e._zod.onattach.push((e) => {
        let t = e._zod.bag;
        ((t.patterns ??= new Set()), t.patterns.add(n));
      }),
      (e._zod.check = (n) => {
        n.value.startsWith(t.prefix) ||
          n.issues.push({
            origin: `string`,
            code: `invalid_format`,
            format: `starts_with`,
            prefix: t.prefix,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  nr = r(`$ZodCheckEndsWith`, (e, t) => {
    E.init(e, t);
    let n = RegExp(`.*${v(t.suffix)}$`);
    ((t.pattern ??= n),
      e._zod.onattach.push((e) => {
        let t = e._zod.bag;
        ((t.patterns ??= new Set()), t.patterns.add(n));
      }),
      (e._zod.check = (n) => {
        n.value.endsWith(t.suffix) ||
          n.issues.push({
            origin: `string`,
            code: `invalid_format`,
            format: `ends_with`,
            suffix: t.suffix,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  });
function rr(e, t, n) {
  e.issues.length && t.issues.push(...S(n, e.issues));
}
var ir = r(`$ZodCheckProperty`, (e, t) => {
    (E.init(e, t),
      (e._zod.check = (e) => {
        let n = t.schema._zod.run(
          { value: e.value[t.property], issues: [] },
          {},
        );
        if (n instanceof Promise) return n.then((n) => rr(n, e, t.property));
        rr(n, e, t.property);
      }));
  }),
  ar = r(`$ZodCheckMimeType`, (e, t) => {
    E.init(e, t);
    let n = new Set(t.mime);
    (e._zod.onattach.push((e) => {
      e._zod.bag.mime = t.mime;
    }),
      (e._zod.check = (r) => {
        n.has(r.value.type) ||
          r.issues.push({
            code: `invalid_value`,
            values: t.mime,
            input: r.value.type,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  or = r(`$ZodCheckOverwrite`, (e, t) => {
    (E.init(e, t),
      (e._zod.check = (e) => {
        e.value = t.tx(e.value);
      }));
  }),
  sr = class {
    constructor(e = []) {
      ((this.content = []), (this.indent = 0), this && (this.args = e));
    }
    indented(e) {
      ((this.indent += 1), e(this), --this.indent);
    }
    write(e) {
      if (typeof e == `function`) {
        (e(this, { execution: `sync` }), e(this, { execution: `async` }));
        return;
      }
      let t = e
          .split(
            `
`,
          )
          .filter((e) => e),
        n = Math.min(...t.map((e) => e.length - e.trimStart().length)),
        r = t
          .map((e) => e.slice(n))
          .map((e) => ` `.repeat(this.indent * 2) + e);
      for (let e of r) this.content.push(e);
    }
    compile() {
      let e = Function,
        t = this?.args,
        n = [...(this?.content ?? [``]).map((e) => `  ${e}`)];
      return new e(
        ...t,
        n.join(`
`),
      );
    }
  },
  cr = { major: 4, minor: 4, patch: 3 },
  D = r(`$ZodType`, (e, t) => {
    var n;
    ((e ??= {}),
      (e._zod.def = t),
      (e._zod.bag = e._zod.bag || {}),
      (e._zod.version = cr));
    let r = [...(e._zod.def.checks ?? [])];
    e._zod.traits.has(`$ZodCheck`) && r.unshift(e);
    for (let t of r) for (let n of t._zod.onattach) n(e);
    if (r.length === 0)
      ((n = e._zod).deferred ?? (n.deferred = []),
        e._zod.deferred?.push(() => {
          e._zod.run = e._zod.parse;
        }));
    else {
      let t = (e, t, n) => {
          let r = Fe(e),
            i;
          for (let o of t) {
            if (o._zod.def.when) {
              if (Ie(e) || !o._zod.def.when(e)) continue;
            } else if (r) continue;
            let t = e.issues.length,
              s = o._zod.check(e);
            if (s instanceof Promise && n?.async === !1) throw new a();
            if (i || s instanceof Promise)
              i = (i ?? Promise.resolve()).then(async () => {
                (await s, e.issues.length !== t && (r ||= Fe(e, t)));
              });
            else {
              if (e.issues.length === t) continue;
              r ||= Fe(e, t);
            }
          }
          return i ? i.then(() => e) : e;
        },
        n = (n, i, o) => {
          if (Fe(n)) return ((n.aborted = !0), n);
          let s = t(i, r, o);
          if (s instanceof Promise) {
            if (o.async === !1) throw new a();
            return s.then((t) => e._zod.parse(t, o));
          }
          return e._zod.parse(s, o);
        };
      e._zod.run = (i, o) => {
        if (o.skipChecks) return e._zod.parse(i, o);
        if (o.direction === `backward`) {
          let t = e._zod.parse(
            { value: i.value, issues: [] },
            { ...o, skipChecks: !0 },
          );
          return t instanceof Promise ? t.then((e) => n(e, i, o)) : n(t, i, o);
        }
        let s = e._zod.parse(i, o);
        if (s instanceof Promise) {
          if (o.async === !1) throw new a();
          return s.then((e) => t(e, r, o));
        }
        return t(s, r, o);
      };
    }
    h(e, `~standard`, () => ({
      validate: (t) => {
        try {
          let n = st(e, t);
          return n.success ? { value: n.data } : { issues: n.error?.issues };
        } catch {
          return lt(e, t).then((e) =>
            e.success ? { value: e.data } : { issues: e.error?.issues },
          );
        }
      },
      vendor: `zod`,
      version: 1,
    }));
  }),
  lr = r(`$ZodString`, (e, t) => {
    (D.init(e, t),
      (e._zod.pattern =
        [...(e?._zod.bag?.patterns ?? [])].pop() ?? dn(e._zod.bag)),
      (e._zod.parse = (n, r) => {
        if (t.coerce)
          try {
            n.value = String(n.value);
          } catch {}
        return (
          typeof n.value == `string` ||
            n.issues.push({
              expected: `string`,
              code: `invalid_type`,
              input: n.value,
              inst: e,
            }),
          n
        );
      }));
  }),
  O = r(`$ZodStringFormat`, (e, t) => {
    (Xn.init(e, t), lr.init(e, t));
  }),
  ur = r(`$ZodGUID`, (e, t) => {
    ((t.pattern ??= Ft), O.init(e, t));
  }),
  dr = r(`$ZodUUID`, (e, t) => {
    if (t.version) {
      let e = { v1: 1, v2: 2, v3: 3, v4: 4, v5: 5, v6: 6, v7: 7, v8: 8 }[
        t.version
      ];
      if (e === void 0) throw Error(`Invalid UUID version: "${t.version}"`);
      t.pattern ??= It(e);
    } else t.pattern ??= It();
    O.init(e, t);
  }),
  fr = r(`$ZodEmail`, (e, t) => {
    ((t.pattern ??= Bt), O.init(e, t));
  }),
  pr = r(`$ZodURL`, (e, t) => {
    (O.init(e, t),
      (e._zod.check = (n) => {
        try {
          let r = n.value.trim();
          if (
            !t.normalize &&
            t.protocol?.source === rn.source &&
            !/^https?:\/\//i.test(r)
          ) {
            n.issues.push({
              code: `invalid_format`,
              format: `url`,
              note: `Invalid URL format`,
              input: n.value,
              inst: e,
              continue: !t.abort,
            });
            return;
          }
          let i = new URL(r);
          (t.hostname &&
            ((t.hostname.lastIndex = 0),
            t.hostname.test(i.hostname) ||
              n.issues.push({
                code: `invalid_format`,
                format: `url`,
                note: `Invalid hostname`,
                pattern: t.hostname.source,
                input: n.value,
                inst: e,
                continue: !t.abort,
              })),
            t.protocol &&
              ((t.protocol.lastIndex = 0),
              t.protocol.test(
                i.protocol.endsWith(`:`) ? i.protocol.slice(0, -1) : i.protocol,
              ) ||
                n.issues.push({
                  code: `invalid_format`,
                  format: `url`,
                  note: `Invalid protocol`,
                  pattern: t.protocol.source,
                  input: n.value,
                  inst: e,
                  continue: !t.abort,
                })),
            (n.value = t.normalize ? i.href : r));
          return;
        } catch {
          n.issues.push({
            code: `invalid_format`,
            format: `url`,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
        }
      }));
  }),
  mr = r(`$ZodEmoji`, (e, t) => {
    ((t.pattern ??= qt()), O.init(e, t));
  }),
  hr = r(`$ZodNanoID`, (e, t) => {
    ((t.pattern ??= Mt), O.init(e, t));
  }),
  gr = r(`$ZodCUID`, (e, t) => {
    ((t.pattern ??= Dt), O.init(e, t));
  }),
  _r = r(`$ZodCUID2`, (e, t) => {
    ((t.pattern ??= Ot), O.init(e, t));
  }),
  vr = r(`$ZodULID`, (e, t) => {
    ((t.pattern ??= kt), O.init(e, t));
  }),
  yr = r(`$ZodXID`, (e, t) => {
    ((t.pattern ??= At), O.init(e, t));
  }),
  br = r(`$ZodKSUID`, (e, t) => {
    ((t.pattern ??= jt), O.init(e, t));
  }),
  xr = r(`$ZodISODateTime`, (e, t) => {
    ((t.pattern ??= un(t)), O.init(e, t));
  }),
  Sr = r(`$ZodISODate`, (e, t) => {
    ((t.pattern ??= sn), O.init(e, t));
  }),
  Cr = r(`$ZodISOTime`, (e, t) => {
    ((t.pattern ??= ln(t)), O.init(e, t));
  }),
  wr = r(`$ZodISODuration`, (e, t) => {
    ((t.pattern ??= Nt), O.init(e, t));
  }),
  Tr = r(`$ZodIPv4`, (e, t) => {
    ((t.pattern ??= Jt), O.init(e, t), (e._zod.bag.format = `ipv4`));
  }),
  Er = r(`$ZodIPv6`, (e, t) => {
    ((t.pattern ??= Yt),
      O.init(e, t),
      (e._zod.bag.format = `ipv6`),
      (e._zod.check = (n) => {
        try {
          new URL(`http://[${n.value}]`);
        } catch {
          n.issues.push({
            code: `invalid_format`,
            format: `ipv6`,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
        }
      }));
  }),
  Dr = r(`$ZodMAC`, (e, t) => {
    ((t.pattern ??= Xt(t.delimiter)),
      O.init(e, t),
      (e._zod.bag.format = `mac`));
  }),
  Or = r(`$ZodCIDRv4`, (e, t) => {
    ((t.pattern ??= Zt), O.init(e, t));
  }),
  kr = r(`$ZodCIDRv6`, (e, t) => {
    ((t.pattern ??= Qt),
      O.init(e, t),
      (e._zod.check = (n) => {
        let r = n.value.split(`/`);
        try {
          if (r.length !== 2) throw Error();
          let [e, t] = r;
          if (!t) throw Error();
          let n = Number(t);
          if (`${n}` !== t || n < 0 || n > 128) throw Error();
          new URL(`http://[${e}]`);
        } catch {
          n.issues.push({
            code: `invalid_format`,
            format: `cidrv6`,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
        }
      }));
  });
function Ar(e) {
  if (e === ``) return !0;
  if (/\s/.test(e) || e.length % 4 != 0) return !1;
  try {
    return (atob(e), !0);
  } catch {
    return !1;
  }
}
var jr = r(`$ZodBase64`, (e, t) => {
  ((t.pattern ??= $t),
    O.init(e, t),
    (e._zod.bag.contentEncoding = `base64`),
    (e._zod.check = (n) => {
      Ar(n.value) ||
        n.issues.push({
          code: `invalid_format`,
          format: `base64`,
          input: n.value,
          inst: e,
          continue: !t.abort,
        });
    }));
});
function Mr(e) {
  if (!en.test(e)) return !1;
  let t = e.replace(/[-_]/g, (e) => (e === `-` ? `+` : `/`));
  return Ar(t.padEnd(Math.ceil(t.length / 4) * 4, `=`));
}
var Nr = r(`$ZodBase64URL`, (e, t) => {
    ((t.pattern ??= en),
      O.init(e, t),
      (e._zod.bag.contentEncoding = `base64url`),
      (e._zod.check = (n) => {
        Mr(n.value) ||
          n.issues.push({
            code: `invalid_format`,
            format: `base64url`,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  Pr = r(`$ZodE164`, (e, t) => {
    ((t.pattern ??= an), O.init(e, t));
  });
function Fr(e, t = null) {
  try {
    let n = e.split(`.`);
    if (n.length !== 3) return !1;
    let [r] = n;
    if (!r) return !1;
    let i = JSON.parse(atob(r));
    return !(
      (`typ` in i && i?.typ !== `JWT`) ||
      !i.alg ||
      (t && (!(`alg` in i) || i.alg !== t))
    );
  } catch {
    return !1;
  }
}
var Ir = r(`$ZodJWT`, (e, t) => {
    (O.init(e, t),
      (e._zod.check = (n) => {
        Fr(n.value, t.alg) ||
          n.issues.push({
            code: `invalid_format`,
            format: `jwt`,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  Lr = r(`$ZodCustomStringFormat`, (e, t) => {
    (O.init(e, t),
      (e._zod.check = (n) => {
        t.fn(n.value) ||
          n.issues.push({
            code: `invalid_format`,
            format: t.format,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  Rr = r(`$ZodNumber`, (e, t) => {
    (D.init(e, t),
      (e._zod.pattern = e._zod.bag.pattern ?? mn),
      (e._zod.parse = (n, r) => {
        if (t.coerce)
          try {
            n.value = Number(n.value);
          } catch {}
        let i = n.value;
        if (typeof i == `number` && !Number.isNaN(i) && Number.isFinite(i))
          return n;
        let a =
          typeof i == `number`
            ? Number.isNaN(i)
              ? `NaN`
              : Number.isFinite(i)
                ? void 0
                : `Infinity`
            : void 0;
        return (
          n.issues.push({
            expected: `number`,
            code: `invalid_type`,
            input: i,
            inst: e,
            ...(a ? { received: a } : {}),
          }),
          n
        );
      }));
  }),
  zr = r(`$ZodNumberFormat`, (e, t) => {
    (Hn.init(e, t), Rr.init(e, t));
  }),
  Br = r(`$ZodBoolean`, (e, t) => {
    (D.init(e, t),
      (e._zod.pattern = hn),
      (e._zod.parse = (n, r) => {
        if (t.coerce)
          try {
            n.value = !!n.value;
          } catch {}
        let i = n.value;
        return (
          typeof i == `boolean` ||
            n.issues.push({
              expected: `boolean`,
              code: `invalid_type`,
              input: i,
              inst: e,
            }),
          n
        );
      }));
  }),
  Vr = r(`$ZodBigInt`, (e, t) => {
    (D.init(e, t),
      (e._zod.pattern = fn),
      (e._zod.parse = (n, r) => {
        if (t.coerce)
          try {
            n.value = BigInt(n.value);
          } catch {}
        return (
          typeof n.value == `bigint` ||
            n.issues.push({
              expected: `bigint`,
              code: `invalid_type`,
              input: n.value,
              inst: e,
            }),
          n
        );
      }));
  }),
  Hr = r(`$ZodBigIntFormat`, (e, t) => {
    (Un.init(e, t), Vr.init(e, t));
  }),
  Ur = r(`$ZodSymbol`, (e, t) => {
    (D.init(e, t),
      (e._zod.parse = (t, n) => {
        let r = t.value;
        return (
          typeof r == `symbol` ||
            t.issues.push({
              expected: `symbol`,
              code: `invalid_type`,
              input: r,
              inst: e,
            }),
          t
        );
      }));
  }),
  Wr = r(`$ZodUndefined`, (e, t) => {
    (D.init(e, t),
      (e._zod.pattern = _n),
      (e._zod.values = new Set([void 0])),
      (e._zod.parse = (t, n) => {
        let r = t.value;
        return (
          r === void 0 ||
            t.issues.push({
              expected: `undefined`,
              code: `invalid_type`,
              input: r,
              inst: e,
            }),
          t
        );
      }));
  }),
  Gr = r(`$ZodNull`, (e, t) => {
    (D.init(e, t),
      (e._zod.pattern = gn),
      (e._zod.values = new Set([null])),
      (e._zod.parse = (t, n) => {
        let r = t.value;
        return (
          r === null ||
            t.issues.push({
              expected: `null`,
              code: `invalid_type`,
              input: r,
              inst: e,
            }),
          t
        );
      }));
  }),
  Kr = r(`$ZodAny`, (e, t) => {
    (D.init(e, t), (e._zod.parse = (e) => e));
  }),
  qr = r(`$ZodUnknown`, (e, t) => {
    (D.init(e, t), (e._zod.parse = (e) => e));
  }),
  Jr = r(`$ZodNever`, (e, t) => {
    (D.init(e, t),
      (e._zod.parse = (t, n) => (
        t.issues.push({
          expected: `never`,
          code: `invalid_type`,
          input: t.value,
          inst: e,
        }),
        t
      )));
  }),
  Yr = r(`$ZodVoid`, (e, t) => {
    (D.init(e, t),
      (e._zod.parse = (t, n) => {
        let r = t.value;
        return (
          r === void 0 ||
            t.issues.push({
              expected: `void`,
              code: `invalid_type`,
              input: r,
              inst: e,
            }),
          t
        );
      }));
  }),
  Xr = r(`$ZodDate`, (e, t) => {
    (D.init(e, t),
      (e._zod.parse = (n, r) => {
        if (t.coerce)
          try {
            n.value = new Date(n.value);
          } catch {}
        let i = n.value,
          a = i instanceof Date;
        return (
          (a && !Number.isNaN(i.getTime())) ||
            n.issues.push({
              expected: `date`,
              code: `invalid_type`,
              input: i,
              ...(a ? { received: `Invalid Date` } : {}),
              inst: e,
            }),
          n
        );
      }));
  });
function Zr(e, t, n) {
  (e.issues.length && t.issues.push(...S(n, e.issues)), (t.value[n] = e.value));
}
var Qr = r(`$ZodArray`, (e, t) => {
  (D.init(e, t),
    (e._zod.parse = (n, r) => {
      let i = n.value;
      if (!Array.isArray(i))
        return (
          n.issues.push({
            expected: `array`,
            code: `invalid_type`,
            input: i,
            inst: e,
          }),
          n
        );
      n.value = Array(i.length);
      let a = [];
      for (let e = 0; e < i.length; e++) {
        let o = i[e],
          s = t.element._zod.run({ value: o, issues: [] }, r);
        s instanceof Promise ? a.push(s.then((t) => Zr(t, n, e))) : Zr(s, n, e);
      }
      return a.length ? Promise.all(a).then(() => n) : n;
    }));
});
function $r(e, t, n, r, i, a) {
  let o = n in r;
  if (e.issues.length) {
    if (i && a && !o) return;
    t.issues.push(...S(n, e.issues));
  }
  if (!o && !i) {
    e.issues.length ||
      t.issues.push({
        code: `invalid_type`,
        expected: `nonoptional`,
        input: void 0,
        path: [n],
      });
    return;
  }
  e.value === void 0 ? o && (t.value[n] = void 0) : (t.value[n] = e.value);
}
function ei(e) {
  let t = Object.keys(e.shape);
  for (let n of t)
    if (!e.shape?.[n]?._zod?.traits?.has(`$ZodType`))
      throw Error(`Invalid element at key "${n}": expected a Zod schema`);
  let n = Te(e.shape);
  return {
    ...e,
    keys: t,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(n),
  };
}
function ti(e, t, n, r, i, a) {
  let o = [],
    s = i.keySet,
    c = i.catchall._zod,
    l = c.def.type,
    u = c.optin === `optional`,
    d = c.optout === `optional`;
  for (let i in t) {
    if (i === `__proto__` || s.has(i)) continue;
    if (l === `never`) {
      o.push(i);
      continue;
    }
    let a = c.run({ value: t[i], issues: [] }, r);
    a instanceof Promise
      ? e.push(a.then((e) => $r(e, n, i, t, u, d)))
      : $r(a, n, i, t, u, d);
  }
  return (
    o.length &&
      n.issues.push({ code: `unrecognized_keys`, keys: o, input: t, inst: a }),
    e.length ? Promise.all(e).then(() => n) : n
  );
}
var ni = r(`$ZodObject`, (e, t) => {
    if ((D.init(e, t), !Object.getOwnPropertyDescriptor(t, `shape`)?.get)) {
      let e = t.shape;
      Object.defineProperty(t, "shape", {
        get: () => {
          let n = { ...e };
          return (Object.defineProperty(t, "shape", { value: n }), n);
        },
      });
    }
    let n = ie(() => ei(t));
    h(e._zod, `propValues`, () => {
      let e = t.shape,
        n = {};
      for (let t in e) {
        let r = e[t]._zod;
        if (r.values) {
          n[t] ?? (n[t] = new Set());
          for (let e of r.values) n[t].add(e);
        }
      }
      return n;
    });
    let r = ge,
      i = t.catchall,
      a;
    e._zod.parse = (t, o) => {
      a ??= n.value;
      let s = t.value;
      if (!r(s))
        return (
          t.issues.push({
            expected: `object`,
            code: `invalid_type`,
            input: s,
            inst: e,
          }),
          t
        );
      t.value = {};
      let c = [],
        l = a.shape;
      for (let e of a.keys) {
        let n = l[e],
          r = n._zod.optin === `optional`,
          i = n._zod.optout === `optional`,
          a = n._zod.run({ value: s[e], issues: [] }, o);
        a instanceof Promise
          ? c.push(a.then((n) => $r(n, t, e, s, r, i)))
          : $r(a, t, e, s, r, i);
      }
      return i
        ? ti(c, s, t, o, n.value, e)
        : c.length
          ? Promise.all(c).then(() => t)
          : t;
    };
  }),
  ri = r(`$ZodObjectJIT`, (e, t) => {
    ni.init(e, t);
    let n = e._zod.parse,
      r = ie(() => ei(t)),
      i = (e) => {
        let t = new sr([`shape`, `payload`, `ctx`]),
          n = r.value,
          i = (e) => {
            let t = pe(e);
            return `shape[${t}]._zod.run({ value: input[${t}], issues: [] }, ctx)`;
          };
        t.write(`const input = payload.value;`);
        let a = Object.create(null),
          o = 0;
        for (let e of n.keys) a[e] = `key_${o++}`;
        t.write(`const newResult = {};`);
        for (let r of n.keys) {
          let n = a[r],
            o = pe(r),
            s = e[r],
            c = s?._zod?.optin === `optional`,
            l = s?._zod?.optout === `optional`;
          (t.write(`const ${n} = ${i(r)};`),
            c && l
              ? t.write(`
        if (${n}.issues.length) {
          if (${o} in input) {
            payload.issues = payload.issues.concat(${n}.issues.map(iss => ({
              ...iss,
              path: iss.path ? [${o}, ...iss.path] : [${o}]
            })));
          }
        }
        
        if (${n}.value === undefined) {
          if (${o} in input) {
            newResult[${o}] = undefined;
          }
        } else {
          newResult[${o}] = ${n}.value;
        }
        
      `)
              : c
                ? t.write(`
        if (${n}.issues.length) {
          payload.issues = payload.issues.concat(${n}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${o}, ...iss.path] : [${o}]
          })));
        }
        
        if (${n}.value === undefined) {
          if (${o} in input) {
            newResult[${o}] = undefined;
          }
        } else {
          newResult[${o}] = ${n}.value;
        }
        
      `)
                : t.write(`
        const ${n}_present = ${o} in input;
        if (${n}.issues.length) {
          payload.issues = payload.issues.concat(${n}.issues.map(iss => ({
            ...iss,
            path: iss.path ? [${o}, ...iss.path] : [${o}]
          })));
        }
        if (!${n}_present && !${n}.issues.length) {
          payload.issues.push({
            code: "invalid_type",
            expected: "nonoptional",
            input: undefined,
            path: [${o}]
          });
        }

        if (${n}_present) {
          if (${n}.value === undefined) {
            newResult[${o}] = undefined;
          } else {
            newResult[${o}] = ${n}.value;
          }
        }

      `));
        }
        (t.write(`payload.value = newResult;`), t.write(`return payload;`));
        let s = t.compile();
        return (t, n) => s(e, t, n);
      },
      a,
      o = ge,
      c = !s.jitless,
      l = c && _e.value,
      u = t.catchall,
      d;
    e._zod.parse = (s, f) => {
      d ??= r.value;
      let ee = s.value;
      return o(ee)
        ? c && l && f?.async === !1 && f.jitless !== !0
          ? ((a ||= i(t.shape)), (s = a(s, f)), u ? ti([], ee, s, f, d, e) : s)
          : n(s, f)
        : (s.issues.push({
            expected: `object`,
            code: `invalid_type`,
            input: ee,
            inst: e,
          }),
          s);
    };
  });
function ii(e, t, n, r) {
  for (let n of e) if (n.issues.length === 0) return ((t.value = n.value), t);
  let i = e.filter((e) => !Fe(e));
  return i.length === 1
    ? ((t.value = i[0].value), i[0])
    : (t.issues.push({
        code: `invalid_union`,
        input: t.value,
        inst: n,
        errors: e.map((e) => e.issues.map((e) => C(e, r, c()))),
      }),
      t);
}
var ai = r(`$ZodUnion`, (e, t) => {
  (D.init(e, t),
    h(e._zod, `optin`, () =>
      t.options.some((e) => e._zod.optin === `optional`) ? `optional` : void 0,
    ),
    h(e._zod, `optout`, () =>
      t.options.some((e) => e._zod.optout === `optional`) ? `optional` : void 0,
    ),
    h(e._zod, `values`, () => {
      if (t.options.every((e) => e._zod.values))
        return new Set(t.options.flatMap((e) => Array.from(e._zod.values)));
    }),
    h(e._zod, `pattern`, () => {
      if (t.options.every((e) => e._zod.pattern)) {
        let e = t.options.map((e) => e._zod.pattern);
        return RegExp(`^(${e.map((e) => ae(e.source)).join(`|`)})$`);
      }
    }));
  let n = t.options.length === 1 ? t.options[0]._zod.run : null;
  e._zod.parse = (r, i) => {
    if (n) return n(r, i);
    let a = !1,
      o = [];
    for (let e of t.options) {
      let t = e._zod.run({ value: r.value, issues: [] }, i);
      if (t instanceof Promise) (o.push(t), (a = !0));
      else {
        if (t.issues.length === 0) return t;
        o.push(t);
      }
    }
    return a ? Promise.all(o).then((t) => ii(t, r, e, i)) : ii(o, r, e, i);
  };
});
function oi(e, t, n, r) {
  let i = e.filter((e) => e.issues.length === 0);
  return i.length === 1
    ? ((t.value = i[0].value), t)
    : (i.length === 0
        ? t.issues.push({
            code: `invalid_union`,
            input: t.value,
            inst: n,
            errors: e.map((e) => e.issues.map((e) => C(e, r, c()))),
          })
        : t.issues.push({
            code: `invalid_union`,
            input: t.value,
            inst: n,
            errors: [],
            inclusive: !1,
          }),
      t);
}
var si = r(`$ZodXor`, (e, t) => {
    (ai.init(e, t), (t.inclusive = !1));
    let n = t.options.length === 1 ? t.options[0]._zod.run : null;
    e._zod.parse = (r, i) => {
      if (n) return n(r, i);
      let a = !1,
        o = [];
      for (let e of t.options) {
        let t = e._zod.run({ value: r.value, issues: [] }, i);
        t instanceof Promise ? (o.push(t), (a = !0)) : o.push(t);
      }
      return a ? Promise.all(o).then((t) => oi(t, r, e, i)) : oi(o, r, e, i);
    };
  }),
  ci = r(`$ZodDiscriminatedUnion`, (e, t) => {
    ((t.inclusive = !1), ai.init(e, t));
    let n = e._zod.parse;
    h(e._zod, `propValues`, () => {
      let e = {};
      for (let n of t.options) {
        let r = n._zod.propValues;
        if (!r || Object.keys(r).length === 0)
          throw Error(
            `Invalid discriminated union option at index "${t.options.indexOf(n)}"`,
          );
        for (let [t, n] of Object.entries(r)) {
          e[t] || (e[t] = new Set());
          for (let r of n) e[t].add(r);
        }
      }
      return e;
    });
    let r = ie(() => {
      let e = t.options,
        n = new Map();
      for (let r of e) {
        let e = r._zod.propValues?.[t.discriminator];
        if (!e || e.size === 0)
          throw Error(
            `Invalid discriminated union option at index "${t.options.indexOf(r)}"`,
          );
        for (let t of e) {
          if (n.has(t))
            throw Error(`Duplicate discriminator value "${String(t)}"`);
          n.set(t, r);
        }
      }
      return n;
    });
    e._zod.parse = (i, a) => {
      let o = i.value;
      if (!ge(o))
        return (
          i.issues.push({
            code: `invalid_type`,
            expected: `object`,
            input: o,
            inst: e,
          }),
          i
        );
      let s = r.value.get(o?.[t.discriminator]);
      return s
        ? s._zod.run(i, a)
        : t.unionFallback || a.direction === `backward`
          ? n(i, a)
          : (i.issues.push({
              code: `invalid_union`,
              errors: [],
              note: `No matching discriminator`,
              discriminator: t.discriminator,
              options: Array.from(r.value.keys()),
              input: o,
              path: [t.discriminator],
              inst: e,
            }),
            i);
    };
  }),
  li = r(`$ZodIntersection`, (e, t) => {
    (D.init(e, t),
      (e._zod.parse = (e, n) => {
        let r = e.value,
          i = t.left._zod.run({ value: r, issues: [] }, n),
          a = t.right._zod.run({ value: r, issues: [] }, n);
        return i instanceof Promise || a instanceof Promise
          ? Promise.all([i, a]).then(([t, n]) => di(e, t, n))
          : di(e, i, a);
      }));
  });
function ui(e, t) {
  if (e === t || (e instanceof Date && t instanceof Date && +e == +t))
    return { valid: !0, data: e };
  if (ve(e) && ve(t)) {
    let n = Object.keys(t),
      r = Object.keys(e).filter((e) => n.indexOf(e) !== -1),
      i = { ...e, ...t };
    for (let n of r) {
      let r = ui(e[n], t[n]);
      if (!r.valid)
        return { valid: !1, mergeErrorPath: [n, ...r.mergeErrorPath] };
      i[n] = r.data;
    }
    return { valid: !0, data: i };
  }
  if (Array.isArray(e) && Array.isArray(t)) {
    if (e.length !== t.length) return { valid: !1, mergeErrorPath: [] };
    let n = [];
    for (let r = 0; r < e.length; r++) {
      let i = e[r],
        a = t[r],
        o = ui(i, a);
      if (!o.valid)
        return { valid: !1, mergeErrorPath: [r, ...o.mergeErrorPath] };
      n.push(o.data);
    }
    return { valid: !0, data: n };
  }
  return { valid: !1, mergeErrorPath: [] };
}
function di(e, t, n) {
  let r = new Map(),
    i;
  for (let n of t.issues)
    if (n.code === `unrecognized_keys`) {
      i ??= n;
      for (let e of n.keys) (r.has(e) || r.set(e, {}), (r.get(e).l = !0));
    } else e.issues.push(n);
  for (let t of n.issues)
    if (t.code === `unrecognized_keys`)
      for (let e of t.keys) (r.has(e) || r.set(e, {}), (r.get(e).r = !0));
    else e.issues.push(t);
  let a = [...r].filter(([, e]) => e.l && e.r).map(([e]) => e);
  if ((a.length && i && e.issues.push({ ...i, keys: a }), Fe(e))) return e;
  let o = ui(t.value, n.value);
  if (!o.valid)
    throw Error(
      `Unmergable intersection. Error path: ${JSON.stringify(o.mergeErrorPath)}`,
    );
  return ((e.value = o.data), e);
}
var fi = r(`$ZodTuple`, (e, t) => {
  D.init(e, t);
  let n = t.items;
  e._zod.parse = (r, i) => {
    let a = r.value;
    if (!Array.isArray(a))
      return (
        r.issues.push({
          input: a,
          inst: e,
          expected: `tuple`,
          code: `invalid_type`,
        }),
        r
      );
    r.value = [];
    let o = [],
      s = pi(n, `optin`),
      c = pi(n, `optout`);
    if (!t.rest) {
      if (a.length < s)
        return (
          r.issues.push({
            code: `too_small`,
            minimum: s,
            inclusive: !0,
            input: a,
            inst: e,
            origin: `array`,
          }),
          r
        );
      a.length > n.length &&
        r.issues.push({
          code: `too_big`,
          maximum: n.length,
          inclusive: !0,
          input: a,
          inst: e,
          origin: `array`,
        });
    }
    let l = Array(n.length);
    for (let e = 0; e < n.length; e++) {
      let t = n[e]._zod.run({ value: a[e], issues: [] }, i);
      t instanceof Promise
        ? o.push(
            t.then((t) => {
              l[e] = t;
            }),
          )
        : (l[e] = t);
    }
    if (t.rest) {
      let e = n.length - 1,
        s = a.slice(n.length);
      for (let n of s) {
        e++;
        let a = t.rest._zod.run({ value: n, issues: [] }, i);
        a instanceof Promise ? o.push(a.then((t) => mi(t, r, e))) : mi(a, r, e);
      }
    }
    return o.length
      ? Promise.all(o).then(() => hi(l, r, n, a, c))
      : hi(l, r, n, a, c);
  };
});
function pi(e, t) {
  for (let n = e.length - 1; n >= 0; n--)
    if (e[n]._zod[t] !== `optional`) return n + 1;
  return 0;
}
function mi(e, t, n) {
  (e.issues.length && t.issues.push(...S(n, e.issues)), (t.value[n] = e.value));
}
function hi(e, t, n, r, i) {
  for (let a = 0; a < n.length; a++) {
    let n = e[a],
      o = a < r.length;
    if (n.issues.length) {
      if (!o && a >= i) {
        t.value.length = a;
        break;
      }
      t.issues.push(...S(a, n.issues));
    }
    t.value[a] = n.value;
  }
  for (
    let e = t.value.length - 1;
    e >= r.length && n[e]._zod.optout === `optional` && t.value[e] === void 0;
    e--
  )
    t.value.length = e;
  return t;
}
var gi = r(`$ZodRecord`, (e, t) => {
    (D.init(e, t),
      (e._zod.parse = (n, r) => {
        let i = n.value;
        if (!ve(i))
          return (
            n.issues.push({
              expected: `record`,
              code: `invalid_type`,
              input: i,
              inst: e,
            }),
            n
          );
        let a = [],
          o = t.keyType._zod.values;
        if (o) {
          n.value = {};
          let s = new Set();
          for (let l of o)
            if (
              typeof l == `string` ||
              typeof l == `number` ||
              typeof l == `symbol`
            ) {
              s.add(typeof l == `number` ? l.toString() : l);
              let o = t.keyType._zod.run({ value: l, issues: [] }, r);
              if (o instanceof Promise)
                throw Error(
                  `Async schemas not supported in object keys currently`,
                );
              if (o.issues.length) {
                n.issues.push({
                  code: `invalid_key`,
                  origin: `record`,
                  issues: o.issues.map((e) => C(e, r, c())),
                  input: l,
                  path: [l],
                  inst: e,
                });
                continue;
              }
              let u = o.value,
                d = t.valueType._zod.run({ value: i[l], issues: [] }, r);
              d instanceof Promise
                ? a.push(
                    d.then((e) => {
                      (e.issues.length && n.issues.push(...S(l, e.issues)),
                        (n.value[u] = e.value));
                    }),
                  )
                : (d.issues.length && n.issues.push(...S(l, d.issues)),
                  (n.value[u] = d.value));
            }
          let l;
          for (let e in i) s.has(e) || ((l ??= []), l.push(e));
          l &&
            l.length > 0 &&
            n.issues.push({
              code: `unrecognized_keys`,
              input: i,
              inst: e,
              keys: l,
            });
        } else {
          n.value = {};
          for (let o of Reflect.ownKeys(i)) {
            if (
              o === `__proto__` ||
              !Object.prototype.propertyIsEnumerable.call(i, o)
            )
              continue;
            let s = t.keyType._zod.run({ value: o, issues: [] }, r);
            if (s instanceof Promise)
              throw Error(
                `Async schemas not supported in object keys currently`,
              );
            if (typeof o == `string` && mn.test(o) && s.issues.length) {
              let e = t.keyType._zod.run({ value: Number(o), issues: [] }, r);
              if (e instanceof Promise)
                throw Error(
                  `Async schemas not supported in object keys currently`,
                );
              e.issues.length === 0 && (s = e);
            }
            if (s.issues.length) {
              t.mode === `loose`
                ? (n.value[o] = i[o])
                : n.issues.push({
                    code: `invalid_key`,
                    origin: `record`,
                    issues: s.issues.map((e) => C(e, r, c())),
                    input: o,
                    path: [o],
                    inst: e,
                  });
              continue;
            }
            let l = t.valueType._zod.run({ value: i[o], issues: [] }, r);
            l instanceof Promise
              ? a.push(
                  l.then((e) => {
                    (e.issues.length && n.issues.push(...S(o, e.issues)),
                      (n.value[s.value] = e.value));
                  }),
                )
              : (l.issues.length && n.issues.push(...S(o, l.issues)),
                (n.value[s.value] = l.value));
          }
        }
        return a.length ? Promise.all(a).then(() => n) : n;
      }));
  }),
  _i = r(`$ZodMap`, (e, t) => {
    (D.init(e, t),
      (e._zod.parse = (n, r) => {
        let i = n.value;
        if (!(i instanceof Map))
          return (
            n.issues.push({
              expected: `map`,
              code: `invalid_type`,
              input: i,
              inst: e,
            }),
            n
          );
        let a = [];
        n.value = new Map();
        for (let [o, s] of i) {
          let c = t.keyType._zod.run({ value: o, issues: [] }, r),
            l = t.valueType._zod.run({ value: s, issues: [] }, r);
          c instanceof Promise || l instanceof Promise
            ? a.push(
                Promise.all([c, l]).then(([t, a]) => {
                  vi(t, a, n, o, i, e, r);
                }),
              )
            : vi(c, l, n, o, i, e, r);
        }
        return a.length ? Promise.all(a).then(() => n) : n;
      }));
  });
function vi(e, t, n, r, i, a, o) {
  (e.issues.length &&
    (Se.has(typeof r)
      ? n.issues.push(...S(r, e.issues))
      : n.issues.push({
          code: `invalid_key`,
          origin: `map`,
          input: i,
          inst: a,
          issues: e.issues.map((e) => C(e, o, c())),
        })),
    t.issues.length &&
      (Se.has(typeof r)
        ? n.issues.push(...S(r, t.issues))
        : n.issues.push({
            origin: `map`,
            code: `invalid_element`,
            input: i,
            inst: a,
            key: r,
            issues: t.issues.map((e) => C(e, o, c())),
          })),
    n.value.set(e.value, t.value));
}
var yi = r(`$ZodSet`, (e, t) => {
  (D.init(e, t),
    (e._zod.parse = (n, r) => {
      let i = n.value;
      if (!(i instanceof Set))
        return (
          n.issues.push({
            input: i,
            inst: e,
            expected: `set`,
            code: `invalid_type`,
          }),
          n
        );
      let a = [];
      n.value = new Set();
      for (let e of i) {
        let i = t.valueType._zod.run({ value: e, issues: [] }, r);
        i instanceof Promise ? a.push(i.then((e) => bi(e, n))) : bi(i, n);
      }
      return a.length ? Promise.all(a).then(() => n) : n;
    }));
});
function bi(e, t) {
  (e.issues.length && t.issues.push(...e.issues), t.value.add(e.value));
}
var xi = r(`$ZodEnum`, (e, t) => {
    D.init(e, t);
    let n = ne(t.entries),
      r = new Set(n);
    ((e._zod.values = r),
      (e._zod.pattern = RegExp(
        `^(${n
          .filter((e) => Se.has(typeof e))
          .map((e) => (typeof e == `string` ? v(e) : e.toString()))
          .join(`|`)})$`,
      )),
      (e._zod.parse = (t, i) => {
        let a = t.value;
        return (
          r.has(a) ||
            t.issues.push({
              code: `invalid_value`,
              values: n,
              input: a,
              inst: e,
            }),
          t
        );
      }));
  }),
  Si = r(`$ZodLiteral`, (e, t) => {
    if ((D.init(e, t), t.values.length === 0))
      throw Error(`Cannot create literal schema with no valid values`);
    let n = new Set(t.values);
    ((e._zod.values = n),
      (e._zod.pattern = RegExp(
        `^(${t.values.map((e) => (typeof e == `string` ? v(e) : e ? v(e.toString()) : String(e))).join(`|`)})$`,
      )),
      (e._zod.parse = (r, i) => {
        let a = r.value;
        return (
          n.has(a) ||
            r.issues.push({
              code: `invalid_value`,
              values: t.values,
              input: a,
              inst: e,
            }),
          r
        );
      }));
  }),
  Ci = r(`$ZodFile`, (e, t) => {
    (D.init(e, t),
      (e._zod.parse = (t, n) => {
        let r = t.value;
        return (
          r instanceof File ||
            t.issues.push({
              expected: `file`,
              code: `invalid_type`,
              input: r,
              inst: e,
            }),
          t
        );
      }));
  }),
  wi = r(`$ZodTransform`, (e, t) => {
    (D.init(e, t),
      (e._zod.optin = `optional`),
      (e._zod.parse = (n, r) => {
        if (r.direction === `backward`) throw new o(e.constructor.name);
        let i = t.transform(n.value, n);
        if (r.async)
          return (i instanceof Promise ? i : Promise.resolve(i)).then(
            (e) => ((n.value = e), (n.fallback = !0), n),
          );
        if (i instanceof Promise) throw new a();
        return ((n.value = i), (n.fallback = !0), n);
      }));
  });
function Ti(e, t) {
  return t === void 0 && (e.issues.length || e.fallback)
    ? { issues: [], value: void 0 }
    : e;
}
var Ei = r(`$ZodOptional`, (e, t) => {
    (D.init(e, t),
      (e._zod.optin = `optional`),
      (e._zod.optout = `optional`),
      h(e._zod, `values`, () =>
        t.innerType._zod.values
          ? new Set([...t.innerType._zod.values, void 0])
          : void 0,
      ),
      h(e._zod, `pattern`, () => {
        let e = t.innerType._zod.pattern;
        return e ? RegExp(`^(${ae(e.source)})?$`) : void 0;
      }),
      (e._zod.parse = (e, n) => {
        if (t.innerType._zod.optin === `optional`) {
          let r = e.value,
            i = t.innerType._zod.run(e, n);
          return i instanceof Promise ? i.then((e) => Ti(e, r)) : Ti(i, r);
        }
        return e.value === void 0 ? e : t.innerType._zod.run(e, n);
      }));
  }),
  Di = r(`$ZodExactOptional`, (e, t) => {
    (Ei.init(e, t),
      h(e._zod, `values`, () => t.innerType._zod.values),
      h(e._zod, `pattern`, () => t.innerType._zod.pattern),
      (e._zod.parse = (e, n) => t.innerType._zod.run(e, n)));
  }),
  Oi = r(`$ZodNullable`, (e, t) => {
    (D.init(e, t),
      h(e._zod, `optin`, () => t.innerType._zod.optin),
      h(e._zod, `optout`, () => t.innerType._zod.optout),
      h(e._zod, `pattern`, () => {
        let e = t.innerType._zod.pattern;
        return e ? RegExp(`^(${ae(e.source)}|null)$`) : void 0;
      }),
      h(e._zod, `values`, () =>
        t.innerType._zod.values
          ? new Set([...t.innerType._zod.values, null])
          : void 0,
      ),
      (e._zod.parse = (e, n) =>
        e.value === null ? e : t.innerType._zod.run(e, n)));
  }),
  ki = r(`$ZodDefault`, (e, t) => {
    (D.init(e, t),
      (e._zod.optin = `optional`),
      h(e._zod, `values`, () => t.innerType._zod.values),
      (e._zod.parse = (e, n) => {
        if (n.direction === `backward`) return t.innerType._zod.run(e, n);
        if (e.value === void 0) return ((e.value = t.defaultValue), e);
        let r = t.innerType._zod.run(e, n);
        return r instanceof Promise ? r.then((e) => Ai(e, t)) : Ai(r, t);
      }));
  });
function Ai(e, t) {
  return (e.value === void 0 && (e.value = t.defaultValue), e);
}
var ji = r(`$ZodPrefault`, (e, t) => {
    (D.init(e, t),
      (e._zod.optin = `optional`),
      h(e._zod, `values`, () => t.innerType._zod.values),
      (e._zod.parse = (e, n) => (
        n.direction === `backward` ||
          (e.value === void 0 && (e.value = t.defaultValue)),
        t.innerType._zod.run(e, n)
      )));
  }),
  Mi = r(`$ZodNonOptional`, (e, t) => {
    (D.init(e, t),
      h(e._zod, `values`, () => {
        let e = t.innerType._zod.values;
        return e ? new Set([...e].filter((e) => e !== void 0)) : void 0;
      }),
      (e._zod.parse = (n, r) => {
        let i = t.innerType._zod.run(n, r);
        return i instanceof Promise ? i.then((t) => Ni(t, e)) : Ni(i, e);
      }));
  });
function Ni(e, t) {
  return (
    !e.issues.length &&
      e.value === void 0 &&
      e.issues.push({
        code: `invalid_type`,
        expected: `nonoptional`,
        input: e.value,
        inst: t,
      }),
    e
  );
}
var Pi = r(`$ZodSuccess`, (e, t) => {
    (D.init(e, t),
      (e._zod.parse = (e, n) => {
        if (n.direction === `backward`) throw new o(`ZodSuccess`);
        let r = t.innerType._zod.run(e, n);
        return r instanceof Promise
          ? r.then((t) => ((e.value = t.issues.length === 0), e))
          : ((e.value = r.issues.length === 0), e);
      }));
  }),
  Fi = r(`$ZodCatch`, (e, t) => {
    (D.init(e, t),
      (e._zod.optin = `optional`),
      h(e._zod, `optout`, () => t.innerType._zod.optout),
      h(e._zod, `values`, () => t.innerType._zod.values),
      (e._zod.parse = (e, n) => {
        if (n.direction === `backward`) return t.innerType._zod.run(e, n);
        let r = t.innerType._zod.run(e, n);
        return r instanceof Promise
          ? r.then(
              (r) => (
                (e.value = r.value),
                r.issues.length &&
                  ((e.value = t.catchValue({
                    ...e,
                    error: { issues: r.issues.map((e) => C(e, n, c())) },
                    input: e.value,
                  })),
                  (e.issues = []),
                  (e.fallback = !0)),
                e
              ),
            )
          : ((e.value = r.value),
            r.issues.length &&
              ((e.value = t.catchValue({
                ...e,
                error: { issues: r.issues.map((e) => C(e, n, c())) },
                input: e.value,
              })),
              (e.issues = []),
              (e.fallback = !0)),
            e);
      }));
  }),
  Ii = r(`$ZodNaN`, (e, t) => {
    (D.init(e, t),
      (e._zod.parse = (t, n) => (
        (typeof t.value != `number` || !Number.isNaN(t.value)) &&
          t.issues.push({
            input: t.value,
            inst: e,
            expected: `nan`,
            code: `invalid_type`,
          }),
        t
      )));
  }),
  Li = r(`$ZodPipe`, (e, t) => {
    (D.init(e, t),
      h(e._zod, `values`, () => t.in._zod.values),
      h(e._zod, `optin`, () => t.in._zod.optin),
      h(e._zod, `optout`, () => t.out._zod.optout),
      h(e._zod, `propValues`, () => t.in._zod.propValues),
      (e._zod.parse = (e, n) => {
        if (n.direction === `backward`) {
          let r = t.out._zod.run(e, n);
          return r instanceof Promise
            ? r.then((e) => Ri(e, t.in, n))
            : Ri(r, t.in, n);
        }
        let r = t.in._zod.run(e, n);
        return r instanceof Promise
          ? r.then((e) => Ri(e, t.out, n))
          : Ri(r, t.out, n);
      }));
  });
function Ri(e, t, n) {
  return e.issues.length
    ? ((e.aborted = !0), e)
    : t._zod.run({ value: e.value, issues: e.issues, fallback: e.fallback }, n);
}
var zi = r(`$ZodCodec`, (e, t) => {
  (D.init(e, t),
    h(e._zod, `values`, () => t.in._zod.values),
    h(e._zod, `optin`, () => t.in._zod.optin),
    h(e._zod, `optout`, () => t.out._zod.optout),
    h(e._zod, `propValues`, () => t.in._zod.propValues),
    (e._zod.parse = (e, n) => {
      if ((n.direction || `forward`) === `forward`) {
        let r = t.in._zod.run(e, n);
        return r instanceof Promise ? r.then((e) => Bi(e, t, n)) : Bi(r, t, n);
      }
      {
        let r = t.out._zod.run(e, n);
        return r instanceof Promise ? r.then((e) => Bi(e, t, n)) : Bi(r, t, n);
      }
    }));
});
function Bi(e, t, n) {
  if (e.issues.length) return ((e.aborted = !0), e);
  if ((n.direction || `forward`) === `forward`) {
    let r = t.transform(e.value, e);
    return r instanceof Promise
      ? r.then((r) => Vi(e, r, t.out, n))
      : Vi(e, r, t.out, n);
  }
  {
    let r = t.reverseTransform(e.value, e);
    return r instanceof Promise
      ? r.then((r) => Vi(e, r, t.in, n))
      : Vi(e, r, t.in, n);
  }
}
function Vi(e, t, n, r) {
  return e.issues.length
    ? ((e.aborted = !0), e)
    : n._zod.run({ value: t, issues: e.issues }, r);
}
var Hi = r(`$ZodPreprocess`, (e, t) => {
    Li.init(e, t);
  }),
  Ui = r(`$ZodReadonly`, (e, t) => {
    (D.init(e, t),
      h(e._zod, `propValues`, () => t.innerType._zod.propValues),
      h(e._zod, `values`, () => t.innerType._zod.values),
      h(e._zod, `optin`, () => t.innerType?._zod?.optin),
      h(e._zod, `optout`, () => t.innerType?._zod?.optout),
      (e._zod.parse = (e, n) => {
        if (n.direction === `backward`) return t.innerType._zod.run(e, n);
        let r = t.innerType._zod.run(e, n);
        return r instanceof Promise ? r.then(Wi) : Wi(r);
      }));
  });
function Wi(e) {
  return ((e.value = Object.freeze(e.value)), e);
}
var Gi = r(`$ZodTemplateLiteral`, (e, t) => {
    D.init(e, t);
    let n = [];
    for (let e of t.parts)
      if (typeof e == `object` && e) {
        if (!e._zod.pattern)
          throw Error(
            `Invalid template literal part, no pattern found: ${[...e._zod.traits].shift()}`,
          );
        let t =
          e._zod.pattern instanceof RegExp
            ? e._zod.pattern.source
            : e._zod.pattern;
        if (!t) throw Error(`Invalid template literal part: ${e._zod.traits}`);
        let r = +!!t.startsWith(`^`),
          i = t.endsWith(`$`) ? t.length - 1 : t.length;
        n.push(t.slice(r, i));
      } else if (e === null || Ce.has(typeof e)) n.push(v(`${e}`));
      else throw Error(`Invalid template literal part: ${e}`);
    ((e._zod.pattern = RegExp(`^${n.join(``)}$`)),
      (e._zod.parse = (n, r) =>
        typeof n.value == `string`
          ? ((e._zod.pattern.lastIndex = 0),
            e._zod.pattern.test(n.value) ||
              n.issues.push({
                input: n.value,
                inst: e,
                code: `invalid_format`,
                format: t.format ?? `template_literal`,
                pattern: e._zod.pattern.source,
              }),
            n)
          : (n.issues.push({
              input: n.value,
              inst: e,
              expected: `string`,
              code: `invalid_type`,
            }),
            n)));
  }),
  Ki = r(
    `$ZodFunction`,
    (e, t) => (
      D.init(e, t),
      (e._def = t),
      (e._zod.def = t),
      (e.implement = (t) => {
        if (typeof t != `function`)
          throw Error(`implement() must be called with a function`);
        return function (...n) {
          let r = e._def.input ? rt(e._def.input, n) : n,
            i = Reflect.apply(t, this, r);
          return e._def.output ? rt(e._def.output, i) : i;
        };
      }),
      (e.implementAsync = (t) => {
        if (typeof t != `function`)
          throw Error(`implementAsync() must be called with a function`);
        return async function (...n) {
          let r = e._def.input ? await at(e._def.input, n) : n,
            i = await Reflect.apply(t, this, r);
          return e._def.output ? await at(e._def.output, i) : i;
        };
      }),
      (e._zod.parse = (t, n) =>
        typeof t.value == `function`
          ? ((t.value =
              e._def.output && e._def.output._zod.def.type === `promise`
                ? e.implementAsync(t.value)
                : e.implement(t.value)),
            t)
          : (t.issues.push({
              code: `invalid_type`,
              expected: `function`,
              input: t.value,
              inst: e,
            }),
            t)),
      (e.input = (...t) => {
        let n = e.constructor;
        return Array.isArray(t[0])
          ? new n({
              type: `function`,
              input: new fi({ type: `tuple`, items: t[0], rest: t[1] }),
              output: e._def.output,
            })
          : new n({ type: `function`, input: t[0], output: e._def.output });
      }),
      (e.output = (t) => {
        let n = e.constructor;
        return new n({ type: `function`, input: e._def.input, output: t });
      }),
      e
    ),
  ),
  qi = r(`$ZodPromise`, (e, t) => {
    (D.init(e, t),
      (e._zod.parse = (e, n) =>
        Promise.resolve(e.value).then((e) =>
          t.innerType._zod.run({ value: e, issues: [] }, n),
        )));
  }),
  Ji = r(`$ZodLazy`, (e, t) => {
    (D.init(e, t),
      h(e._zod, `innerType`, () => {
        let e = t;
        return ((e._cachedInner ||= t.getter()), e._cachedInner);
      }),
      h(e._zod, `pattern`, () => e._zod.innerType?._zod?.pattern),
      h(e._zod, `propValues`, () => e._zod.innerType?._zod?.propValues),
      h(e._zod, `optin`, () => e._zod.innerType?._zod?.optin ?? void 0),
      h(e._zod, `optout`, () => e._zod.innerType?._zod?.optout ?? void 0),
      (e._zod.parse = (t, n) => e._zod.innerType._zod.run(t, n)));
  }),
  Yi = r(`$ZodCustom`, (e, t) => {
    (E.init(e, t),
      D.init(e, t),
      (e._zod.parse = (e, t) => e),
      (e._zod.check = (n) => {
        let r = n.value,
          i = t.fn(r);
        if (i instanceof Promise) return i.then((t) => Xi(t, n, r, e));
        Xi(i, n, r, e);
      }));
  });
function Xi(e, t, n, r) {
  if (!e) {
    let e = {
      code: `custom`,
      input: n,
      inst: r,
      path: [...(r._zod.def.path ?? [])],
      continue: !r._zod.def.abort,
    };
    (r._zod.def.params && (e.params = r._zod.def.params), t.issues.push(Be(e)));
  }
}
var Zi = () => {
  let e = {
    string: { unit: `حرف`, verb: `أن يحوي` },
    file: { unit: `بايت`, verb: `أن يحوي` },
    array: { unit: `عنصر`, verb: `أن يحوي` },
    set: { unit: `عنصر`, verb: `أن يحوي` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `مدخل`,
      email: `بريد إلكتروني`,
      url: `رابط`,
      emoji: `إيموجي`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `تاريخ ووقت بمعيار ISO`,
      date: `تاريخ بمعيار ISO`,
      time: `وقت بمعيار ISO`,
      duration: `مدة بمعيار ISO`,
      ipv4: `عنوان IPv4`,
      ipv6: `عنوان IPv6`,
      cidrv4: `مدى عناوين بصيغة IPv4`,
      cidrv6: `مدى عناوين بصيغة IPv6`,
      base64: `نَص بترميز base64-encoded`,
      base64url: `نَص بترميز base64url-encoded`,
      json_string: `نَص على هيئة JSON`,
      e164: `رقم هاتف بمعيار E.164`,
      jwt: `JWT`,
      template_literal: `مدخل`,
    },
    r = { nan: `NaN` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `مدخلات غير مقبولة: يفترض إدخال instanceof ${e.expected}، ولكن تم إدخال ${i}`
          : `مدخلات غير مقبولة: يفترض إدخال ${t}، ولكن تم إدخال ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `مدخلات غير مقبولة: يفترض إدخال ${x(e.values[0])}`
          : `اختيار غير مقبول: يتوقع انتقاء أحد هذه الخيارات: ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? ` أكبر من اللازم: يفترض أن تكون ${e.origin ?? `القيمة`} ${n} ${e.maximum.toString()} ${r.unit ?? `عنصر`}`
          : `أكبر من اللازم: يفترض أن تكون ${e.origin ?? `القيمة`} ${n} ${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `أصغر من اللازم: يفترض لـ ${e.origin} أن يكون ${n} ${e.minimum.toString()} ${r.unit}`
          : `أصغر من اللازم: يفترض لـ ${e.origin} أن يكون ${n} ${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `نَص غير مقبول: يجب أن يبدأ بـ "${e.prefix}"`
          : t.format === `ends_with`
            ? `نَص غير مقبول: يجب أن ينتهي بـ "${t.suffix}"`
            : t.format === `includes`
              ? `نَص غير مقبول: يجب أن يتضمَّن "${t.includes}"`
              : t.format === `regex`
                ? `نَص غير مقبول: يجب أن يطابق النمط ${t.pattern}`
                : `${n[t.format] ?? e.format} غير مقبول`;
      }
      case `not_multiple_of`:
        return `رقم غير مقبول: يجب أن يكون من مضاعفات ${e.divisor}`;
      case `unrecognized_keys`:
        return `معرف${e.keys.length > 1 ? `ات` : ``} غريب${e.keys.length > 1 ? `ة` : ``}: ${p(e.keys, `، `)}`;
      case `invalid_key`:
        return `معرف غير مقبول في ${e.origin}`;
      case `invalid_union`:
        return `مدخل غير مقبول`;
      case `invalid_element`:
        return `مدخل غير مقبول في ${e.origin}`;
      default:
        return `مدخل غير مقبول`;
    }
  };
};
function Qi() {
  return { localeError: Zi() };
}
var $i = () => {
  let e = {
    string: { unit: `simvol`, verb: `olmalıdır` },
    file: { unit: `bayt`, verb: `olmalıdır` },
    array: { unit: `element`, verb: `olmalıdır` },
    set: { unit: `element`, verb: `olmalıdır` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `input`,
      email: `email address`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO datetime`,
      date: `ISO date`,
      time: `ISO time`,
      duration: `ISO duration`,
      ipv4: `IPv4 address`,
      ipv6: `IPv6 address`,
      cidrv4: `IPv4 range`,
      cidrv6: `IPv6 range`,
      base64: `base64-encoded string`,
      base64url: `base64url-encoded string`,
      json_string: `JSON string`,
      e164: `E.164 number`,
      jwt: `JWT`,
      template_literal: `input`,
    },
    r = { nan: `NaN` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Yanlış dəyər: gözlənilən instanceof ${e.expected}, daxil olan ${i}`
          : `Yanlış dəyər: gözlənilən ${t}, daxil olan ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Yanlış dəyər: gözlənilən ${x(e.values[0])}`
          : `Yanlış seçim: aşağıdakılardan biri olmalıdır: ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `Çox böyük: gözlənilən ${e.origin ?? `dəyər`} ${n}${e.maximum.toString()} ${r.unit ?? `element`}`
          : `Çox böyük: gözlənilən ${e.origin ?? `dəyər`} ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `Çox kiçik: gözlənilən ${e.origin} ${n}${e.minimum.toString()} ${r.unit}`
          : `Çox kiçik: gözlənilən ${e.origin} ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Yanlış mətn: "${t.prefix}" ilə başlamalıdır`
          : t.format === `ends_with`
            ? `Yanlış mətn: "${t.suffix}" ilə bitməlidir`
            : t.format === `includes`
              ? `Yanlış mətn: "${t.includes}" daxil olmalıdır`
              : t.format === `regex`
                ? `Yanlış mətn: ${t.pattern} şablonuna uyğun olmalıdır`
                : `Yanlış ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Yanlış ədəd: ${e.divisor} ilə bölünə bilən olmalıdır`;
      case `unrecognized_keys`:
        return `Tanınmayan açar${e.keys.length > 1 ? `lar` : ``}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `${e.origin} daxilində yanlış açar`;
      case `invalid_union`:
        return `Yanlış dəyər`;
      case `invalid_element`:
        return `${e.origin} daxilində yanlış dəyər`;
      default:
        return `Yanlış dəyər`;
    }
  };
};
function ea() {
  return { localeError: $i() };
}
function ta(e, t, n, r) {
  let i = Math.abs(e),
    a = i % 10,
    o = i % 100;
  return o >= 11 && o <= 19 ? r : a === 1 ? t : a >= 2 && a <= 4 ? n : r;
}
var na = () => {
  let e = {
    string: {
      unit: { one: `сімвал`, few: `сімвалы`, many: `сімвалаў` },
      verb: `мець`,
    },
    array: {
      unit: { one: `элемент`, few: `элементы`, many: `элементаў` },
      verb: `мець`,
    },
    set: {
      unit: { one: `элемент`, few: `элементы`, many: `элементаў` },
      verb: `мець`,
    },
    file: { unit: { one: `байт`, few: `байты`, many: `байтаў` }, verb: `мець` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `увод`,
      email: `email адрас`,
      url: `URL`,
      emoji: `эмодзі`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO дата і час`,
      date: `ISO дата`,
      time: `ISO час`,
      duration: `ISO працягласць`,
      ipv4: `IPv4 адрас`,
      ipv6: `IPv6 адрас`,
      cidrv4: `IPv4 дыяпазон`,
      cidrv6: `IPv6 дыяпазон`,
      base64: `радок у фармаце base64`,
      base64url: `радок у фармаце base64url`,
      json_string: `JSON радок`,
      e164: `нумар E.164`,
      jwt: `JWT`,
      template_literal: `увод`,
    },
    r = { nan: `NaN`, number: `лік`, array: `масіў` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Няправільны ўвод: чакаўся instanceof ${e.expected}, атрымана ${i}`
          : `Няправільны ўвод: чакаўся ${t}, атрымана ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Няправільны ўвод: чакалася ${x(e.values[0])}`
          : `Няправільны варыянт: чакаўся адзін з ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        if (r) {
          let t = ta(Number(e.maximum), r.unit.one, r.unit.few, r.unit.many);
          return `Занадта вялікі: чакалася, што ${e.origin ?? `значэнне`} павінна ${r.verb} ${n}${e.maximum.toString()} ${t}`;
        }
        return `Занадта вялікі: чакалася, што ${e.origin ?? `значэнне`} павінна быць ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        if (r) {
          let t = ta(Number(e.minimum), r.unit.one, r.unit.few, r.unit.many);
          return `Занадта малы: чакалася, што ${e.origin} павінна ${r.verb} ${n}${e.minimum.toString()} ${t}`;
        }
        return `Занадта малы: чакалася, што ${e.origin} павінна быць ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Няправільны радок: павінен пачынацца з "${t.prefix}"`
          : t.format === `ends_with`
            ? `Няправільны радок: павінен заканчвацца на "${t.suffix}"`
            : t.format === `includes`
              ? `Няправільны радок: павінен змяшчаць "${t.includes}"`
              : t.format === `regex`
                ? `Няправільны радок: павінен адпавядаць шаблону ${t.pattern}`
                : `Няправільны ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Няправільны лік: павінен быць кратным ${e.divisor}`;
      case `unrecognized_keys`:
        return `Нераспазнаны ${e.keys.length > 1 ? `ключы` : `ключ`}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Няправільны ключ у ${e.origin}`;
      case `invalid_union`:
        return `Няправільны ўвод`;
      case `invalid_element`:
        return `Няправільнае значэнне ў ${e.origin}`;
      default:
        return `Няправільны ўвод`;
    }
  };
};
function ra() {
  return { localeError: na() };
}
var ia = () => {
  let e = {
    string: { unit: `символа`, verb: `да съдържа` },
    file: { unit: `байта`, verb: `да съдържа` },
    array: { unit: `елемента`, verb: `да съдържа` },
    set: { unit: `елемента`, verb: `да съдържа` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `вход`,
      email: `имейл адрес`,
      url: `URL`,
      emoji: `емоджи`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO време`,
      date: `ISO дата`,
      time: `ISO време`,
      duration: `ISO продължителност`,
      ipv4: `IPv4 адрес`,
      ipv6: `IPv6 адрес`,
      cidrv4: `IPv4 диапазон`,
      cidrv6: `IPv6 диапазон`,
      base64: `base64-кодиран низ`,
      base64url: `base64url-кодиран низ`,
      json_string: `JSON низ`,
      e164: `E.164 номер`,
      jwt: `JWT`,
      template_literal: `вход`,
    },
    r = { nan: `NaN`, number: `число`, array: `масив` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Невалиден вход: очакван instanceof ${e.expected}, получен ${i}`
          : `Невалиден вход: очакван ${t}, получен ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Невалиден вход: очакван ${x(e.values[0])}`
          : `Невалидна опция: очаквано едно от ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `Твърде голямо: очаква се ${e.origin ?? `стойност`} да съдържа ${n}${e.maximum.toString()} ${r.unit ?? `елемента`}`
          : `Твърде голямо: очаква се ${e.origin ?? `стойност`} да бъде ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `Твърде малко: очаква се ${e.origin} да съдържа ${n}${e.minimum.toString()} ${r.unit}`
          : `Твърде малко: очаква се ${e.origin} да бъде ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        if (t.format === `starts_with`)
          return `Невалиден низ: трябва да започва с "${t.prefix}"`;
        if (t.format === `ends_with`)
          return `Невалиден низ: трябва да завършва с "${t.suffix}"`;
        if (t.format === `includes`)
          return `Невалиден низ: трябва да включва "${t.includes}"`;
        if (t.format === `regex`)
          return `Невалиден низ: трябва да съвпада с ${t.pattern}`;
        let r = `Невалиден`;
        return (
          t.format === `emoji` && (r = `Невалидно`),
          t.format === `datetime` && (r = `Невалидно`),
          t.format === `date` && (r = `Невалидна`),
          t.format === `time` && (r = `Невалидно`),
          t.format === `duration` && (r = `Невалидна`),
          `${r} ${n[t.format] ?? e.format}`
        );
      }
      case `not_multiple_of`:
        return `Невалидно число: трябва да бъде кратно на ${e.divisor}`;
      case `unrecognized_keys`:
        return `Неразпознат${e.keys.length > 1 ? `и` : ``} ключ${e.keys.length > 1 ? `ове` : ``}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Невалиден ключ в ${e.origin}`;
      case `invalid_union`:
        return `Невалиден вход`;
      case `invalid_element`:
        return `Невалидна стойност в ${e.origin}`;
      default:
        return `Невалиден вход`;
    }
  };
};
function aa() {
  return { localeError: ia() };
}
var oa = () => {
  let e = {
    string: { unit: `caràcters`, verb: `contenir` },
    file: { unit: `bytes`, verb: `contenir` },
    array: { unit: `elements`, verb: `contenir` },
    set: { unit: `elements`, verb: `contenir` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `entrada`,
      email: `adreça electrònica`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `data i hora ISO`,
      date: `data ISO`,
      time: `hora ISO`,
      duration: `durada ISO`,
      ipv4: `adreça IPv4`,
      ipv6: `adreça IPv6`,
      cidrv4: `rang IPv4`,
      cidrv6: `rang IPv6`,
      base64: `cadena codificada en base64`,
      base64url: `cadena codificada en base64url`,
      json_string: `cadena JSON`,
      e164: `número E.164`,
      jwt: `JWT`,
      template_literal: `entrada`,
    },
    r = { nan: `NaN` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Tipus invàlid: s'esperava instanceof ${e.expected}, s'ha rebut ${i}`
          : `Tipus invàlid: s'esperava ${t}, s'ha rebut ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Valor invàlid: s'esperava ${x(e.values[0])}`
          : `Opció invàlida: s'esperava una de ${p(e.values, ` o `)}`;
      case `too_big`: {
        let n = e.inclusive ? `com a màxim` : `menys de`,
          r = t(e.origin);
        return r
          ? `Massa gran: s'esperava que ${e.origin ?? `el valor`} contingués ${n} ${e.maximum.toString()} ${r.unit ?? `elements`}`
          : `Massa gran: s'esperava que ${e.origin ?? `el valor`} fos ${n} ${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `com a mínim` : `més de`,
          r = t(e.origin);
        return r
          ? `Massa petit: s'esperava que ${e.origin} contingués ${n} ${e.minimum.toString()} ${r.unit}`
          : `Massa petit: s'esperava que ${e.origin} fos ${n} ${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Format invàlid: ha de començar amb "${t.prefix}"`
          : t.format === `ends_with`
            ? `Format invàlid: ha d'acabar amb "${t.suffix}"`
            : t.format === `includes`
              ? `Format invàlid: ha d'incloure "${t.includes}"`
              : t.format === `regex`
                ? `Format invàlid: ha de coincidir amb el patró ${t.pattern}`
                : `Format invàlid per a ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Número invàlid: ha de ser múltiple de ${e.divisor}`;
      case `unrecognized_keys`:
        return `Clau${e.keys.length > 1 ? `s` : ``} no reconeguda${e.keys.length > 1 ? `s` : ``}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Clau invàlida a ${e.origin}`;
      case `invalid_union`:
        return `Entrada invàlida`;
      case `invalid_element`:
        return `Element invàlid a ${e.origin}`;
      default:
        return `Entrada invàlida`;
    }
  };
};
function sa() {
  return { localeError: oa() };
}
var ca = () => {
  let e = {
    string: { unit: `znaků`, verb: `mít` },
    file: { unit: `bajtů`, verb: `mít` },
    array: { unit: `prvků`, verb: `mít` },
    set: { unit: `prvků`, verb: `mít` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `regulární výraz`,
      email: `e-mailová adresa`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `datum a čas ve formátu ISO`,
      date: `datum ve formátu ISO`,
      time: `čas ve formátu ISO`,
      duration: `doba trvání ISO`,
      ipv4: `IPv4 adresa`,
      ipv6: `IPv6 adresa`,
      cidrv4: `rozsah IPv4`,
      cidrv6: `rozsah IPv6`,
      base64: `řetězec zakódovaný ve formátu base64`,
      base64url: `řetězec zakódovaný ve formátu base64url`,
      json_string: `řetězec ve formátu JSON`,
      e164: `číslo E.164`,
      jwt: `JWT`,
      template_literal: `vstup`,
    },
    r = {
      nan: `NaN`,
      number: `číslo`,
      string: `řetězec`,
      function: `funkce`,
      array: `pole`,
    };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Neplatný vstup: očekáváno instanceof ${e.expected}, obdrženo ${i}`
          : `Neplatný vstup: očekáváno ${t}, obdrženo ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Neplatný vstup: očekáváno ${x(e.values[0])}`
          : `Neplatná možnost: očekávána jedna z hodnot ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `Hodnota je příliš velká: ${e.origin ?? `hodnota`} musí mít ${n}${e.maximum.toString()} ${r.unit ?? `prvků`}`
          : `Hodnota je příliš velká: ${e.origin ?? `hodnota`} musí být ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `Hodnota je příliš malá: ${e.origin ?? `hodnota`} musí mít ${n}${e.minimum.toString()} ${r.unit ?? `prvků`}`
          : `Hodnota je příliš malá: ${e.origin ?? `hodnota`} musí být ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Neplatný řetězec: musí začínat na "${t.prefix}"`
          : t.format === `ends_with`
            ? `Neplatný řetězec: musí končit na "${t.suffix}"`
            : t.format === `includes`
              ? `Neplatný řetězec: musí obsahovat "${t.includes}"`
              : t.format === `regex`
                ? `Neplatný řetězec: musí odpovídat vzoru ${t.pattern}`
                : `Neplatný formát ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Neplatné číslo: musí být násobkem ${e.divisor}`;
      case `unrecognized_keys`:
        return `Neznámé klíče: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Neplatný klíč v ${e.origin}`;
      case `invalid_union`:
        return `Neplatný vstup`;
      case `invalid_element`:
        return `Neplatná hodnota v ${e.origin}`;
      default:
        return `Neplatný vstup`;
    }
  };
};
function la() {
  return { localeError: ca() };
}
var ua = () => {
  let e = {
    string: { unit: `tegn`, verb: `havde` },
    file: { unit: `bytes`, verb: `havde` },
    array: { unit: `elementer`, verb: `indeholdt` },
    set: { unit: `elementer`, verb: `indeholdt` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `input`,
      email: `e-mailadresse`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO dato- og klokkeslæt`,
      date: `ISO-dato`,
      time: `ISO-klokkeslæt`,
      duration: `ISO-varighed`,
      ipv4: `IPv4-område`,
      ipv6: `IPv6-område`,
      cidrv4: `IPv4-spektrum`,
      cidrv6: `IPv6-spektrum`,
      base64: `base64-kodet streng`,
      base64url: `base64url-kodet streng`,
      json_string: `JSON-streng`,
      e164: `E.164-nummer`,
      jwt: `JWT`,
      template_literal: `input`,
    },
    r = {
      nan: `NaN`,
      string: `streng`,
      number: `tal`,
      boolean: `boolean`,
      array: `liste`,
      object: `objekt`,
      set: `sæt`,
      file: `fil`,
    };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Ugyldigt input: forventede instanceof ${e.expected}, fik ${i}`
          : `Ugyldigt input: forventede ${t}, fik ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Ugyldig værdi: forventede ${x(e.values[0])}`
          : `Ugyldigt valg: forventede en af følgende ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          i = t(e.origin),
          a = r[e.origin] ?? e.origin;
        return i
          ? `For stor: forventede ${a ?? `value`} ${i.verb} ${n} ${e.maximum.toString()} ${i.unit ?? `elementer`}`
          : `For stor: forventede ${a ?? `value`} havde ${n} ${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          i = t(e.origin),
          a = r[e.origin] ?? e.origin;
        return i
          ? `For lille: forventede ${a} ${i.verb} ${n} ${e.minimum.toString()} ${i.unit}`
          : `For lille: forventede ${a} havde ${n} ${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Ugyldig streng: skal starte med "${t.prefix}"`
          : t.format === `ends_with`
            ? `Ugyldig streng: skal ende med "${t.suffix}"`
            : t.format === `includes`
              ? `Ugyldig streng: skal indeholde "${t.includes}"`
              : t.format === `regex`
                ? `Ugyldig streng: skal matche mønsteret ${t.pattern}`
                : `Ugyldig ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Ugyldigt tal: skal være deleligt med ${e.divisor}`;
      case `unrecognized_keys`:
        return `${e.keys.length > 1 ? `Ukendte nøgler` : `Ukendt nøgle`}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Ugyldig nøgle i ${e.origin}`;
      case `invalid_union`:
        return `Ugyldigt input: matcher ingen af de tilladte typer`;
      case `invalid_element`:
        return `Ugyldig værdi i ${e.origin}`;
      default:
        return `Ugyldigt input`;
    }
  };
};
function da() {
  return { localeError: ua() };
}
var fa = () => {
  let e = {
    string: { unit: `Zeichen`, verb: `zu haben` },
    file: { unit: `Bytes`, verb: `zu haben` },
    array: { unit: `Elemente`, verb: `zu haben` },
    set: { unit: `Elemente`, verb: `zu haben` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `Eingabe`,
      email: `E-Mail-Adresse`,
      url: `URL`,
      emoji: `Emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO-Datum und -Uhrzeit`,
      date: `ISO-Datum`,
      time: `ISO-Uhrzeit`,
      duration: `ISO-Dauer`,
      ipv4: `IPv4-Adresse`,
      ipv6: `IPv6-Adresse`,
      cidrv4: `IPv4-Bereich`,
      cidrv6: `IPv6-Bereich`,
      base64: `Base64-codierter String`,
      base64url: `Base64-URL-codierter String`,
      json_string: `JSON-String`,
      e164: `E.164-Nummer`,
      jwt: `JWT`,
      template_literal: `Eingabe`,
    },
    r = { nan: `NaN`, number: `Zahl`, array: `Array` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Ungültige Eingabe: erwartet instanceof ${e.expected}, erhalten ${i}`
          : `Ungültige Eingabe: erwartet ${t}, erhalten ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Ungültige Eingabe: erwartet ${x(e.values[0])}`
          : `Ungültige Option: erwartet eine von ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `Zu groß: erwartet, dass ${e.origin ?? `Wert`} ${n}${e.maximum.toString()} ${r.unit ?? `Elemente`} hat`
          : `Zu groß: erwartet, dass ${e.origin ?? `Wert`} ${n}${e.maximum.toString()} ist`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `Zu klein: erwartet, dass ${e.origin} ${n}${e.minimum.toString()} ${r.unit} hat`
          : `Zu klein: erwartet, dass ${e.origin} ${n}${e.minimum.toString()} ist`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Ungültiger String: muss mit "${t.prefix}" beginnen`
          : t.format === `ends_with`
            ? `Ungültiger String: muss mit "${t.suffix}" enden`
            : t.format === `includes`
              ? `Ungültiger String: muss "${t.includes}" enthalten`
              : t.format === `regex`
                ? `Ungültiger String: muss dem Muster ${t.pattern} entsprechen`
                : `Ungültig: ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Ungültige Zahl: muss ein Vielfaches von ${e.divisor} sein`;
      case `unrecognized_keys`:
        return `${e.keys.length > 1 ? `Unbekannte Schlüssel` : `Unbekannter Schlüssel`}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Ungültiger Schlüssel in ${e.origin}`;
      case `invalid_union`:
        return `Ungültige Eingabe`;
      case `invalid_element`:
        return `Ungültiger Wert in ${e.origin}`;
      default:
        return `Ungültige Eingabe`;
    }
  };
};
function pa() {
  return { localeError: fa() };
}
var ma = () => {
  let e = {
    string: { unit: `χαρακτήρες`, verb: `να έχει` },
    file: { unit: `bytes`, verb: `να έχει` },
    array: { unit: `στοιχεία`, verb: `να έχει` },
    set: { unit: `στοιχεία`, verb: `να έχει` },
    map: { unit: `καταχωρήσεις`, verb: `να έχει` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `είσοδος`,
      email: `διεύθυνση email`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO ημερομηνία και ώρα`,
      date: `ISO ημερομηνία`,
      time: `ISO ώρα`,
      duration: `ISO διάρκεια`,
      ipv4: `διεύθυνση IPv4`,
      ipv6: `διεύθυνση IPv6`,
      mac: `διεύθυνση MAC`,
      cidrv4: `εύρος IPv4`,
      cidrv6: `εύρος IPv6`,
      base64: `συμβολοσειρά κωδικοποιημένη σε base64`,
      base64url: `συμβολοσειρά κωδικοποιημένη σε base64url`,
      json_string: `συμβολοσειρά JSON`,
      e164: `αριθμός E.164`,
      jwt: `JWT`,
      template_literal: `είσοδος`,
    },
    r = { nan: `NaN` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return typeof e.expected == `string` && /^[A-Z]/.test(e.expected)
          ? `Μη έγκυρη είσοδος: αναμενόταν instanceof ${e.expected}, λήφθηκε ${i}`
          : `Μη έγκυρη είσοδος: αναμενόταν ${t}, λήφθηκε ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Μη έγκυρη είσοδος: αναμενόταν ${x(e.values[0])}`
          : `Μη έγκυρη επιλογή: αναμενόταν ένα από ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `Πολύ μεγάλο: αναμενόταν ${e.origin ?? `τιμή`} να έχει ${n}${e.maximum.toString()} ${r.unit ?? `στοιχεία`}`
          : `Πολύ μεγάλο: αναμενόταν ${e.origin ?? `τιμή`} να είναι ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `Πολύ μικρό: αναμενόταν ${e.origin} να έχει ${n}${e.minimum.toString()} ${r.unit}`
          : `Πολύ μικρό: αναμενόταν ${e.origin} να είναι ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Μη έγκυρη συμβολοσειρά: πρέπει να ξεκινά με "${t.prefix}"`
          : t.format === `ends_with`
            ? `Μη έγκυρη συμβολοσειρά: πρέπει να τελειώνει με "${t.suffix}"`
            : t.format === `includes`
              ? `Μη έγκυρη συμβολοσειρά: πρέπει να περιέχει "${t.includes}"`
              : t.format === `regex`
                ? `Μη έγκυρη συμβολοσειρά: πρέπει να ταιριάζει με το μοτίβο ${t.pattern}`
                : `Μη έγκυρο: ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Μη έγκυρος αριθμός: πρέπει να είναι πολλαπλάσιο του ${e.divisor}`;
      case `unrecognized_keys`:
        return `Άγνωστ${e.keys.length > 1 ? `α` : `ο`} κλειδ${e.keys.length > 1 ? `ιά` : `ί`}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Μη έγκυρο κλειδί στο ${e.origin}`;
      case `invalid_union`:
        return `Μη έγκυρη είσοδος`;
      case `invalid_element`:
        return `Μη έγκυρη τιμή στο ${e.origin}`;
      default:
        return `Μη έγκυρη είσοδος`;
    }
  };
};
function ha() {
  return { localeError: ma() };
}
var ga = () => {
  let e = {
    string: { unit: `characters`, verb: `to have` },
    file: { unit: `bytes`, verb: `to have` },
    array: { unit: `items`, verb: `to have` },
    set: { unit: `items`, verb: `to have` },
    map: { unit: `entries`, verb: `to have` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `input`,
      email: `email address`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO datetime`,
      date: `ISO date`,
      time: `ISO time`,
      duration: `ISO duration`,
      ipv4: `IPv4 address`,
      ipv6: `IPv6 address`,
      mac: `MAC address`,
      cidrv4: `IPv4 range`,
      cidrv6: `IPv6 range`,
      base64: `base64-encoded string`,
      base64url: `base64url-encoded string`,
      json_string: `JSON string`,
      e164: `E.164 number`,
      jwt: `JWT`,
      template_literal: `input`,
    },
    r = { nan: `NaN` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input);
        return `Invalid input: expected ${t}, received ${r[n] ?? n}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Invalid input: expected ${x(e.values[0])}`
          : `Invalid option: expected one of ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `Too big: expected ${e.origin ?? `value`} to have ${n}${e.maximum.toString()} ${r.unit ?? `elements`}`
          : `Too big: expected ${e.origin ?? `value`} to be ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `Too small: expected ${e.origin} to have ${n}${e.minimum.toString()} ${r.unit}`
          : `Too small: expected ${e.origin} to be ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Invalid string: must start with "${t.prefix}"`
          : t.format === `ends_with`
            ? `Invalid string: must end with "${t.suffix}"`
            : t.format === `includes`
              ? `Invalid string: must include "${t.includes}"`
              : t.format === `regex`
                ? `Invalid string: must match pattern ${t.pattern}`
                : `Invalid ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Invalid number: must be a multiple of ${e.divisor}`;
      case `unrecognized_keys`:
        return `Unrecognized key${e.keys.length > 1 ? `s` : ``}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Invalid key in ${e.origin}`;
      case `invalid_union`:
        return e.options && Array.isArray(e.options) && e.options.length > 0
          ? `Invalid discriminator value. Expected ${e.options.map((e) => `'${e}'`).join(` | `)}`
          : `Invalid input`;
      case `invalid_element`:
        return `Invalid value in ${e.origin}`;
      default:
        return `Invalid input`;
    }
  };
};
function _a() {
  return { localeError: ga() };
}
var va = () => {
  let e = {
    string: { unit: `karaktrojn`, verb: `havi` },
    file: { unit: `bajtojn`, verb: `havi` },
    array: { unit: `elementojn`, verb: `havi` },
    set: { unit: `elementojn`, verb: `havi` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `enigo`,
      email: `retadreso`,
      url: `URL`,
      emoji: `emoĝio`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO-datotempo`,
      date: `ISO-dato`,
      time: `ISO-tempo`,
      duration: `ISO-daŭro`,
      ipv4: `IPv4-adreso`,
      ipv6: `IPv6-adreso`,
      cidrv4: `IPv4-rango`,
      cidrv6: `IPv6-rango`,
      base64: `64-ume kodita karaktraro`,
      base64url: `URL-64-ume kodita karaktraro`,
      json_string: `JSON-karaktraro`,
      e164: `E.164-nombro`,
      jwt: `JWT`,
      template_literal: `enigo`,
    },
    r = { nan: `NaN`, number: `nombro`, array: `tabelo`, null: `senvalora` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Nevalida enigo: atendiĝis instanceof ${e.expected}, riceviĝis ${i}`
          : `Nevalida enigo: atendiĝis ${t}, riceviĝis ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Nevalida enigo: atendiĝis ${x(e.values[0])}`
          : `Nevalida opcio: atendiĝis unu el ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `Tro granda: atendiĝis ke ${e.origin ?? `valoro`} havu ${n}${e.maximum.toString()} ${r.unit ?? `elementojn`}`
          : `Tro granda: atendiĝis ke ${e.origin ?? `valoro`} havu ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `Tro malgranda: atendiĝis ke ${e.origin} havu ${n}${e.minimum.toString()} ${r.unit}`
          : `Tro malgranda: atendiĝis ke ${e.origin} estu ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Nevalida karaktraro: devas komenciĝi per "${t.prefix}"`
          : t.format === `ends_with`
            ? `Nevalida karaktraro: devas finiĝi per "${t.suffix}"`
            : t.format === `includes`
              ? `Nevalida karaktraro: devas inkluzivi "${t.includes}"`
              : t.format === `regex`
                ? `Nevalida karaktraro: devas kongrui kun la modelo ${t.pattern}`
                : `Nevalida ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Nevalida nombro: devas esti oblo de ${e.divisor}`;
      case `unrecognized_keys`:
        return `Nekonata${e.keys.length > 1 ? `j` : ``} ŝlosilo${e.keys.length > 1 ? `j` : ``}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Nevalida ŝlosilo en ${e.origin}`;
      case `invalid_union`:
        return `Nevalida enigo`;
      case `invalid_element`:
        return `Nevalida valoro en ${e.origin}`;
      default:
        return `Nevalida enigo`;
    }
  };
};
function ya() {
  return { localeError: va() };
}
var ba = () => {
  let e = {
    string: { unit: `caracteres`, verb: `tener` },
    file: { unit: `bytes`, verb: `tener` },
    array: { unit: `elementos`, verb: `tener` },
    set: { unit: `elementos`, verb: `tener` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `entrada`,
      email: `dirección de correo electrónico`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `fecha y hora ISO`,
      date: `fecha ISO`,
      time: `hora ISO`,
      duration: `duración ISO`,
      ipv4: `dirección IPv4`,
      ipv6: `dirección IPv6`,
      cidrv4: `rango IPv4`,
      cidrv6: `rango IPv6`,
      base64: `cadena codificada en base64`,
      base64url: `URL codificada en base64`,
      json_string: `cadena JSON`,
      e164: `número E.164`,
      jwt: `JWT`,
      template_literal: `entrada`,
    },
    r = {
      nan: `NaN`,
      string: `texto`,
      number: `número`,
      boolean: `booleano`,
      array: `arreglo`,
      object: `objeto`,
      set: `conjunto`,
      file: `archivo`,
      date: `fecha`,
      bigint: `número grande`,
      symbol: `símbolo`,
      undefined: `indefinido`,
      null: `nulo`,
      function: `función`,
      map: `mapa`,
      record: `registro`,
      tuple: `tupla`,
      enum: `enumeración`,
      union: `unión`,
      literal: `literal`,
      promise: `promesa`,
      void: `vacío`,
      never: `nunca`,
      unknown: `desconocido`,
      any: `cualquiera`,
    };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Entrada inválida: se esperaba instanceof ${e.expected}, recibido ${i}`
          : `Entrada inválida: se esperaba ${t}, recibido ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Entrada inválida: se esperaba ${x(e.values[0])}`
          : `Opción inválida: se esperaba una de ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          i = t(e.origin),
          a = r[e.origin] ?? e.origin;
        return i
          ? `Demasiado grande: se esperaba que ${a ?? `valor`} tuviera ${n}${e.maximum.toString()} ${i.unit ?? `elementos`}`
          : `Demasiado grande: se esperaba que ${a ?? `valor`} fuera ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          i = t(e.origin),
          a = r[e.origin] ?? e.origin;
        return i
          ? `Demasiado pequeño: se esperaba que ${a} tuviera ${n}${e.minimum.toString()} ${i.unit}`
          : `Demasiado pequeño: se esperaba que ${a} fuera ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Cadena inválida: debe comenzar con "${t.prefix}"`
          : t.format === `ends_with`
            ? `Cadena inválida: debe terminar en "${t.suffix}"`
            : t.format === `includes`
              ? `Cadena inválida: debe incluir "${t.includes}"`
              : t.format === `regex`
                ? `Cadena inválida: debe coincidir con el patrón ${t.pattern}`
                : `Inválido ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Número inválido: debe ser múltiplo de ${e.divisor}`;
      case `unrecognized_keys`:
        return `Llave${e.keys.length > 1 ? `s` : ``} desconocida${e.keys.length > 1 ? `s` : ``}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Llave inválida en ${r[e.origin] ?? e.origin}`;
      case `invalid_union`:
        return `Entrada inválida`;
      case `invalid_element`:
        return `Valor inválido en ${r[e.origin] ?? e.origin}`;
      default:
        return `Entrada inválida`;
    }
  };
};
function xa() {
  return { localeError: ba() };
}
var Sa = () => {
  let e = {
    string: { unit: `کاراکتر`, verb: `داشته باشد` },
    file: { unit: `بایت`, verb: `داشته باشد` },
    array: { unit: `آیتم`, verb: `داشته باشد` },
    set: { unit: `آیتم`, verb: `داشته باشد` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `ورودی`,
      email: `آدرس ایمیل`,
      url: `URL`,
      emoji: `ایموجی`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `تاریخ و زمان ایزو`,
      date: `تاریخ ایزو`,
      time: `زمان ایزو`,
      duration: `مدت زمان ایزو`,
      ipv4: `IPv4 آدرس`,
      ipv6: `IPv6 آدرس`,
      cidrv4: `IPv4 دامنه`,
      cidrv6: `IPv6 دامنه`,
      base64: `base64-encoded رشته`,
      base64url: `base64url-encoded رشته`,
      json_string: `JSON رشته`,
      e164: `E.164 عدد`,
      jwt: `JWT`,
      template_literal: `ورودی`,
    },
    r = { nan: `NaN`, number: `عدد`, array: `آرایه` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `ورودی نامعتبر: می‌بایست instanceof ${e.expected} می‌بود، ${i} دریافت شد`
          : `ورودی نامعتبر: می‌بایست ${t} می‌بود، ${i} دریافت شد`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `ورودی نامعتبر: می‌بایست ${x(e.values[0])} می‌بود`
          : `گزینه نامعتبر: می‌بایست یکی از ${p(e.values, `|`)} می‌بود`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `خیلی بزرگ: ${e.origin ?? `مقدار`} باید ${n}${e.maximum.toString()} ${r.unit ?? `عنصر`} باشد`
          : `خیلی بزرگ: ${e.origin ?? `مقدار`} باید ${n}${e.maximum.toString()} باشد`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `خیلی کوچک: ${e.origin} باید ${n}${e.minimum.toString()} ${r.unit} باشد`
          : `خیلی کوچک: ${e.origin} باید ${n}${e.minimum.toString()} باشد`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `رشته نامعتبر: باید با "${t.prefix}" شروع شود`
          : t.format === `ends_with`
            ? `رشته نامعتبر: باید با "${t.suffix}" تمام شود`
            : t.format === `includes`
              ? `رشته نامعتبر: باید شامل "${t.includes}" باشد`
              : t.format === `regex`
                ? `رشته نامعتبر: باید با الگوی ${t.pattern} مطابقت داشته باشد`
                : `${n[t.format] ?? e.format} نامعتبر`;
      }
      case `not_multiple_of`:
        return `عدد نامعتبر: باید مضرب ${e.divisor} باشد`;
      case `unrecognized_keys`:
        return `کلید${e.keys.length > 1 ? `های` : ``} ناشناس: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `کلید ناشناس در ${e.origin}`;
      case `invalid_union`:
        return `ورودی نامعتبر`;
      case `invalid_element`:
        return `مقدار نامعتبر در ${e.origin}`;
      default:
        return `ورودی نامعتبر`;
    }
  };
};
function Ca() {
  return { localeError: Sa() };
}
var wa = () => {
  let e = {
    string: { unit: `merkkiä`, subject: `merkkijonon` },
    file: { unit: `tavua`, subject: `tiedoston` },
    array: { unit: `alkiota`, subject: `listan` },
    set: { unit: `alkiota`, subject: `joukon` },
    number: { unit: ``, subject: `luvun` },
    bigint: { unit: ``, subject: `suuren kokonaisluvun` },
    int: { unit: ``, subject: `kokonaisluvun` },
    date: { unit: ``, subject: `päivämäärän` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `säännöllinen lauseke`,
      email: `sähköpostiosoite`,
      url: `URL-osoite`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO-aikaleima`,
      date: `ISO-päivämäärä`,
      time: `ISO-aika`,
      duration: `ISO-kesto`,
      ipv4: `IPv4-osoite`,
      ipv6: `IPv6-osoite`,
      cidrv4: `IPv4-alue`,
      cidrv6: `IPv6-alue`,
      base64: `base64-koodattu merkkijono`,
      base64url: `base64url-koodattu merkkijono`,
      json_string: `JSON-merkkijono`,
      e164: `E.164-luku`,
      jwt: `JWT`,
      template_literal: `templaattimerkkijono`,
    },
    r = { nan: `NaN` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Virheellinen tyyppi: odotettiin instanceof ${e.expected}, oli ${i}`
          : `Virheellinen tyyppi: odotettiin ${t}, oli ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Virheellinen syöte: täytyy olla ${x(e.values[0])}`
          : `Virheellinen valinta: täytyy olla yksi seuraavista: ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `Liian suuri: ${r.subject} täytyy olla ${n}${e.maximum.toString()} ${r.unit}`.trim()
          : `Liian suuri: arvon täytyy olla ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `Liian pieni: ${r.subject} täytyy olla ${n}${e.minimum.toString()} ${r.unit}`.trim()
          : `Liian pieni: arvon täytyy olla ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Virheellinen syöte: täytyy alkaa "${t.prefix}"`
          : t.format === `ends_with`
            ? `Virheellinen syöte: täytyy loppua "${t.suffix}"`
            : t.format === `includes`
              ? `Virheellinen syöte: täytyy sisältää "${t.includes}"`
              : t.format === `regex`
                ? `Virheellinen syöte: täytyy vastata säännöllistä lauseketta ${t.pattern}`
                : `Virheellinen ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Virheellinen luku: täytyy olla luvun ${e.divisor} monikerta`;
      case `unrecognized_keys`:
        return `${e.keys.length > 1 ? `Tuntemattomat avaimet` : `Tuntematon avain`}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Virheellinen avain tietueessa`;
      case `invalid_union`:
        return `Virheellinen unioni`;
      case `invalid_element`:
        return `Virheellinen arvo joukossa`;
      default:
        return `Virheellinen syöte`;
    }
  };
};
function Ta() {
  return { localeError: wa() };
}
var Ea = () => {
  let e = {
    string: { unit: `caractères`, verb: `avoir` },
    file: { unit: `octets`, verb: `avoir` },
    array: { unit: `éléments`, verb: `avoir` },
    set: { unit: `éléments`, verb: `avoir` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `entrée`,
      email: `adresse e-mail`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `date et heure ISO`,
      date: `date ISO`,
      time: `heure ISO`,
      duration: `durée ISO`,
      ipv4: `adresse IPv4`,
      ipv6: `adresse IPv6`,
      cidrv4: `plage IPv4`,
      cidrv6: `plage IPv6`,
      base64: `chaîne encodée en base64`,
      base64url: `chaîne encodée en base64url`,
      json_string: `chaîne JSON`,
      e164: `numéro E.164`,
      jwt: `JWT`,
      template_literal: `entrée`,
    },
    r = {
      string: `chaîne`,
      number: `nombre`,
      int: `entier`,
      boolean: `booléen`,
      bigint: `grand entier`,
      symbol: `symbole`,
      undefined: `indéfini`,
      null: `null`,
      never: `jamais`,
      void: `vide`,
      date: `date`,
      array: `tableau`,
      object: `objet`,
      tuple: `tuple`,
      record: `enregistrement`,
      map: `carte`,
      set: `ensemble`,
      file: `fichier`,
      nonoptional: `non-optionnel`,
      nan: `NaN`,
      function: `fonction`,
    };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Entrée invalide : instanceof ${e.expected} attendu, ${i} reçu`
          : `Entrée invalide : ${t} attendu, ${i} reçu`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Entrée invalide : ${x(e.values[0])} attendu`
          : `Option invalide : une valeur parmi ${p(e.values, `|`)} attendue`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          i = t(e.origin);
        return i
          ? `Trop grand : ${r[e.origin] ?? `valeur`} doit ${i.verb} ${n}${e.maximum.toString()} ${i.unit ?? `élément(s)`}`
          : `Trop grand : ${r[e.origin] ?? `valeur`} doit être ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          i = t(e.origin);
        return i
          ? `Trop petit : ${r[e.origin] ?? `valeur`} doit ${i.verb} ${n}${e.minimum.toString()} ${i.unit}`
          : `Trop petit : ${r[e.origin] ?? `valeur`} doit être ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Chaîne invalide : doit commencer par "${t.prefix}"`
          : t.format === `ends_with`
            ? `Chaîne invalide : doit se terminer par "${t.suffix}"`
            : t.format === `includes`
              ? `Chaîne invalide : doit inclure "${t.includes}"`
              : t.format === `regex`
                ? `Chaîne invalide : doit correspondre au modèle ${t.pattern}`
                : `${n[t.format] ?? e.format} invalide`;
      }
      case `not_multiple_of`:
        return `Nombre invalide : doit être un multiple de ${e.divisor}`;
      case `unrecognized_keys`:
        return `Clé${e.keys.length > 1 ? `s` : ``} non reconnue${e.keys.length > 1 ? `s` : ``} : ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Clé invalide dans ${e.origin}`;
      case `invalid_union`:
        return `Entrée invalide`;
      case `invalid_element`:
        return `Valeur invalide dans ${e.origin}`;
      default:
        return `Entrée invalide`;
    }
  };
};
function Da() {
  return { localeError: Ea() };
}
var Oa = () => {
  let e = {
    string: { unit: `caractères`, verb: `avoir` },
    file: { unit: `octets`, verb: `avoir` },
    array: { unit: `éléments`, verb: `avoir` },
    set: { unit: `éléments`, verb: `avoir` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `entrée`,
      email: `adresse courriel`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `date-heure ISO`,
      date: `date ISO`,
      time: `heure ISO`,
      duration: `durée ISO`,
      ipv4: `adresse IPv4`,
      ipv6: `adresse IPv6`,
      cidrv4: `plage IPv4`,
      cidrv6: `plage IPv6`,
      base64: `chaîne encodée en base64`,
      base64url: `chaîne encodée en base64url`,
      json_string: `chaîne JSON`,
      e164: `numéro E.164`,
      jwt: `JWT`,
      template_literal: `entrée`,
    },
    r = { nan: `NaN` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Entrée invalide : attendu instanceof ${e.expected}, reçu ${i}`
          : `Entrée invalide : attendu ${t}, reçu ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Entrée invalide : attendu ${x(e.values[0])}`
          : `Option invalide : attendu l'une des valeurs suivantes ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `≤` : `<`,
          r = t(e.origin);
        return r
          ? `Trop grand : attendu que ${e.origin ?? `la valeur`} ait ${n}${e.maximum.toString()} ${r.unit}`
          : `Trop grand : attendu que ${e.origin ?? `la valeur`} soit ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `≥` : `>`,
          r = t(e.origin);
        return r
          ? `Trop petit : attendu que ${e.origin} ait ${n}${e.minimum.toString()} ${r.unit}`
          : `Trop petit : attendu que ${e.origin} soit ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Chaîne invalide : doit commencer par "${t.prefix}"`
          : t.format === `ends_with`
            ? `Chaîne invalide : doit se terminer par "${t.suffix}"`
            : t.format === `includes`
              ? `Chaîne invalide : doit inclure "${t.includes}"`
              : t.format === `regex`
                ? `Chaîne invalide : doit correspondre au motif ${t.pattern}`
                : `${n[t.format] ?? e.format} invalide`;
      }
      case `not_multiple_of`:
        return `Nombre invalide : doit être un multiple de ${e.divisor}`;
      case `unrecognized_keys`:
        return `Clé${e.keys.length > 1 ? `s` : ``} non reconnue${e.keys.length > 1 ? `s` : ``} : ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Clé invalide dans ${e.origin}`;
      case `invalid_union`:
        return `Entrée invalide`;
      case `invalid_element`:
        return `Valeur invalide dans ${e.origin}`;
      default:
        return `Entrée invalide`;
    }
  };
};
function ka() {
  return { localeError: Oa() };
}
var Aa = () => {
  let e = {
      string: { label: `מחרוזת`, gender: `f` },
      number: { label: `מספר`, gender: `m` },
      boolean: { label: `ערך בוליאני`, gender: `m` },
      bigint: { label: `BigInt`, gender: `m` },
      date: { label: `תאריך`, gender: `m` },
      array: { label: `מערך`, gender: `m` },
      object: { label: `אובייקט`, gender: `m` },
      null: { label: `ערך ריק (null)`, gender: `m` },
      undefined: { label: `ערך לא מוגדר (undefined)`, gender: `m` },
      symbol: { label: `סימבול (Symbol)`, gender: `m` },
      function: { label: `פונקציה`, gender: `f` },
      map: { label: `מפה (Map)`, gender: `f` },
      set: { label: `קבוצה (Set)`, gender: `f` },
      file: { label: `קובץ`, gender: `m` },
      promise: { label: `Promise`, gender: `m` },
      NaN: { label: `NaN`, gender: `m` },
      unknown: { label: `ערך לא ידוע`, gender: `m` },
      value: { label: `ערך`, gender: `m` },
    },
    t = {
      string: { unit: `תווים`, shortLabel: `קצר`, longLabel: `ארוך` },
      file: { unit: `בייטים`, shortLabel: `קטן`, longLabel: `גדול` },
      array: { unit: `פריטים`, shortLabel: `קטן`, longLabel: `גדול` },
      set: { unit: `פריטים`, shortLabel: `קטן`, longLabel: `גדול` },
      number: { unit: ``, shortLabel: `קטן`, longLabel: `גדול` },
    },
    n = (t) => (t ? e[t] : void 0),
    r = (t) => {
      let r = n(t);
      return r ? r.label : (t ?? e.unknown.label);
    },
    i = (e) => `ה${r(e)}`,
    a = (e) => ((n(e)?.gender ?? `m`) === `f` ? `צריכה להיות` : `צריך להיות`),
    o = (e) => (e ? (t[e] ?? null) : null),
    s = {
      regex: { label: `קלט`, gender: `m` },
      email: { label: `כתובת אימייל`, gender: `f` },
      url: { label: `כתובת רשת`, gender: `f` },
      emoji: { label: `אימוג'י`, gender: `m` },
      uuid: { label: `UUID`, gender: `m` },
      nanoid: { label: `nanoid`, gender: `m` },
      guid: { label: `GUID`, gender: `m` },
      cuid: { label: `cuid`, gender: `m` },
      cuid2: { label: `cuid2`, gender: `m` },
      ulid: { label: `ULID`, gender: `m` },
      xid: { label: `XID`, gender: `m` },
      ksuid: { label: `KSUID`, gender: `m` },
      datetime: { label: `תאריך וזמן ISO`, gender: `m` },
      date: { label: `תאריך ISO`, gender: `m` },
      time: { label: `זמן ISO`, gender: `m` },
      duration: { label: `משך זמן ISO`, gender: `m` },
      ipv4: { label: `כתובת IPv4`, gender: `f` },
      ipv6: { label: `כתובת IPv6`, gender: `f` },
      cidrv4: { label: `טווח IPv4`, gender: `m` },
      cidrv6: { label: `טווח IPv6`, gender: `m` },
      base64: { label: `מחרוזת בבסיס 64`, gender: `f` },
      base64url: { label: `מחרוזת בבסיס 64 לכתובות רשת`, gender: `f` },
      json_string: { label: `מחרוזת JSON`, gender: `f` },
      e164: { label: `מספר E.164`, gender: `m` },
      jwt: { label: `JWT`, gender: `m` },
      ends_with: { label: `קלט`, gender: `m` },
      includes: { label: `קלט`, gender: `m` },
      lowercase: { label: `קלט`, gender: `m` },
      starts_with: { label: `קלט`, gender: `m` },
      uppercase: { label: `קלט`, gender: `m` },
    },
    c = { nan: `NaN` };
  return (t) => {
    switch (t.code) {
      case `invalid_type`: {
        let n = t.expected,
          i = c[n ?? ``] ?? r(n),
          a = w(t.input),
          o = c[a] ?? e[a]?.label ?? a;
        return /^[A-Z]/.test(t.expected)
          ? `קלט לא תקין: צריך להיות instanceof ${t.expected}, התקבל ${o}`
          : `קלט לא תקין: צריך להיות ${i}, התקבל ${o}`;
      }
      case `invalid_value`: {
        if (t.values.length === 1)
          return `ערך לא תקין: הערך חייב להיות ${x(t.values[0])}`;
        let e = t.values.map((e) => x(e));
        if (t.values.length === 2)
          return `ערך לא תקין: האפשרויות המתאימות הן ${e[0]} או ${e[1]}`;
        let n = e[e.length - 1];
        return `ערך לא תקין: האפשרויות המתאימות הן ${e.slice(0, -1).join(`, `)} או ${n}`;
      }
      case `too_big`: {
        let e = o(t.origin),
          n = i(t.origin ?? `value`);
        if (t.origin === `string`)
          return `${e?.longLabel ?? `ארוך`} מדי: ${n} צריכה להכיל ${t.maximum.toString()} ${e?.unit ?? ``} ${t.inclusive ? `או פחות` : `לכל היותר`}`.trim();
        if (t.origin === `number`)
          return `גדול מדי: ${n} צריך להיות ${t.inclusive ? `קטן או שווה ל-${t.maximum}` : `קטן מ-${t.maximum}`}`;
        if (t.origin === `array` || t.origin === `set`)
          return `גדול מדי: ${n} ${t.origin === `set` ? `צריכה` : `צריך`} להכיל ${t.inclusive ? `${t.maximum} ${e?.unit ?? ``} או פחות` : `פחות מ-${t.maximum} ${e?.unit ?? ``}`}`.trim();
        let r = t.inclusive ? `<=` : `<`,
          s = a(t.origin ?? `value`);
        return e?.unit
          ? `${e.longLabel} מדי: ${n} ${s} ${r}${t.maximum.toString()} ${e.unit}`
          : `${e?.longLabel ?? `גדול`} מדי: ${n} ${s} ${r}${t.maximum.toString()}`;
      }
      case `too_small`: {
        let e = o(t.origin),
          n = i(t.origin ?? `value`);
        if (t.origin === `string`)
          return `${e?.shortLabel ?? `קצר`} מדי: ${n} צריכה להכיל ${t.minimum.toString()} ${e?.unit ?? ``} ${t.inclusive ? `או יותר` : `לפחות`}`.trim();
        if (t.origin === `number`)
          return `קטן מדי: ${n} צריך להיות ${t.inclusive ? `גדול או שווה ל-${t.minimum}` : `גדול מ-${t.minimum}`}`;
        if (t.origin === `array` || t.origin === `set`) {
          let r = t.origin === `set` ? `צריכה` : `צריך`;
          return t.minimum === 1 && t.inclusive
            ? `קטן מדי: ${n} ${r} להכיל ${(t.origin, `לפחות פריט אחד`)}`
            : `קטן מדי: ${n} ${r} להכיל ${t.inclusive ? `${t.minimum} ${e?.unit ?? ``} או יותר` : `יותר מ-${t.minimum} ${e?.unit ?? ``}`}`.trim();
        }
        let r = t.inclusive ? `>=` : `>`,
          s = a(t.origin ?? `value`);
        return e?.unit
          ? `${e.shortLabel} מדי: ${n} ${s} ${r}${t.minimum.toString()} ${e.unit}`
          : `${e?.shortLabel ?? `קטן`} מדי: ${n} ${s} ${r}${t.minimum.toString()}`;
      }
      case `invalid_format`: {
        let e = t;
        if (e.format === `starts_with`)
          return `המחרוזת חייבת להתחיל ב "${e.prefix}"`;
        if (e.format === `ends_with`)
          return `המחרוזת חייבת להסתיים ב "${e.suffix}"`;
        if (e.format === `includes`)
          return `המחרוזת חייבת לכלול "${e.includes}"`;
        if (e.format === `regex`)
          return `המחרוזת חייבת להתאים לתבנית ${e.pattern}`;
        let n = s[e.format];
        return `${n?.label ?? e.format} לא ${(n?.gender ?? `m`) === `f` ? `תקינה` : `תקין`}`;
      }
      case `not_multiple_of`:
        return `מספר לא תקין: חייב להיות מכפלה של ${t.divisor}`;
      case `unrecognized_keys`:
        return `מפתח${t.keys.length > 1 ? `ות` : ``} לא מזוה${t.keys.length > 1 ? `ים` : `ה`}: ${p(t.keys, `, `)}`;
      case `invalid_key`:
        return `שדה לא תקין באובייקט`;
      case `invalid_union`:
        return `קלט לא תקין`;
      case `invalid_element`:
        return `ערך לא תקין ב${i(t.origin ?? `array`)}`;
      default:
        return `קלט לא תקין`;
    }
  };
};
function ja() {
  return { localeError: Aa() };
}
var Ma = () => {
  let e = {
    string: { unit: `znakova`, verb: `imati` },
    file: { unit: `bajtova`, verb: `imati` },
    array: { unit: `stavki`, verb: `imati` },
    set: { unit: `stavki`, verb: `imati` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `unos`,
      email: `email adresa`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO datum i vrijeme`,
      date: `ISO datum`,
      time: `ISO vrijeme`,
      duration: `ISO trajanje`,
      ipv4: `IPv4 adresa`,
      ipv6: `IPv6 adresa`,
      cidrv4: `IPv4 raspon`,
      cidrv6: `IPv6 raspon`,
      base64: `base64 kodirani tekst`,
      base64url: `base64url kodirani tekst`,
      json_string: `JSON tekst`,
      e164: `E.164 broj`,
      jwt: `JWT`,
      template_literal: `unos`,
    },
    r = {
      nan: `NaN`,
      string: `tekst`,
      number: `broj`,
      boolean: `boolean`,
      array: `niz`,
      object: `objekt`,
      set: `skup`,
      file: `datoteka`,
      date: `datum`,
      bigint: `bigint`,
      symbol: `simbol`,
      undefined: `undefined`,
      null: `null`,
      function: `funkcija`,
      map: `mapa`,
    };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Neispravan unos: očekuje se instanceof ${e.expected}, a primljeno je ${i}`
          : `Neispravan unos: očekuje se ${t}, a primljeno je ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Neispravna vrijednost: očekivano ${x(e.values[0])}`
          : `Neispravna opcija: očekivano jedno od ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          i = t(e.origin),
          a = r[e.origin] ?? e.origin;
        return i
          ? `Preveliko: očekivano da ${a ?? `vrijednost`} ima ${n}${e.maximum.toString()} ${i.unit ?? `elemenata`}`
          : `Preveliko: očekivano da ${a ?? `vrijednost`} bude ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          i = t(e.origin),
          a = r[e.origin] ?? e.origin;
        return i
          ? `Premalo: očekivano da ${a} ima ${n}${e.minimum.toString()} ${i.unit}`
          : `Premalo: očekivano da ${a} bude ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Neispravan tekst: mora započinjati s "${t.prefix}"`
          : t.format === `ends_with`
            ? `Neispravan tekst: mora završavati s "${t.suffix}"`
            : t.format === `includes`
              ? `Neispravan tekst: mora sadržavati "${t.includes}"`
              : t.format === `regex`
                ? `Neispravan tekst: mora odgovarati uzorku ${t.pattern}`
                : `Neispravna ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Neispravan broj: mora biti višekratnik od ${e.divisor}`;
      case `unrecognized_keys`:
        return `Neprepoznat${e.keys.length > 1 ? `i ključevi` : ` ključ`}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Neispravan ključ u ${r[e.origin] ?? e.origin}`;
      case `invalid_union`:
        return `Neispravan unos`;
      case `invalid_element`:
        return `Neispravna vrijednost u ${r[e.origin] ?? e.origin}`;
      default:
        return `Neispravan unos`;
    }
  };
};
function Na() {
  return { localeError: Ma() };
}
var Pa = () => {
  let e = {
    string: { unit: `karakter`, verb: `legyen` },
    file: { unit: `byte`, verb: `legyen` },
    array: { unit: `elem`, verb: `legyen` },
    set: { unit: `elem`, verb: `legyen` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `bemenet`,
      email: `email cím`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO időbélyeg`,
      date: `ISO dátum`,
      time: `ISO idő`,
      duration: `ISO időintervallum`,
      ipv4: `IPv4 cím`,
      ipv6: `IPv6 cím`,
      cidrv4: `IPv4 tartomány`,
      cidrv6: `IPv6 tartomány`,
      base64: `base64-kódolt string`,
      base64url: `base64url-kódolt string`,
      json_string: `JSON string`,
      e164: `E.164 szám`,
      jwt: `JWT`,
      template_literal: `bemenet`,
    },
    r = { nan: `NaN`, number: `szám`, array: `tömb` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Érvénytelen bemenet: a várt érték instanceof ${e.expected}, a kapott érték ${i}`
          : `Érvénytelen bemenet: a várt érték ${t}, a kapott érték ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Érvénytelen bemenet: a várt érték ${x(e.values[0])}`
          : `Érvénytelen opció: valamelyik érték várt ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `Túl nagy: ${e.origin ?? `érték`} mérete túl nagy ${n}${e.maximum.toString()} ${r.unit ?? `elem`}`
          : `Túl nagy: a bemeneti érték ${e.origin ?? `érték`} túl nagy: ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `Túl kicsi: a bemeneti érték ${e.origin} mérete túl kicsi ${n}${e.minimum.toString()} ${r.unit}`
          : `Túl kicsi: a bemeneti érték ${e.origin} túl kicsi ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Érvénytelen string: "${t.prefix}" értékkel kell kezdődnie`
          : t.format === `ends_with`
            ? `Érvénytelen string: "${t.suffix}" értékkel kell végződnie`
            : t.format === `includes`
              ? `Érvénytelen string: "${t.includes}" értéket kell tartalmaznia`
              : t.format === `regex`
                ? `Érvénytelen string: ${t.pattern} mintának kell megfelelnie`
                : `Érvénytelen ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Érvénytelen szám: ${e.divisor} többszörösének kell lennie`;
      case `unrecognized_keys`:
        return `Ismeretlen kulcs${e.keys.length > 1 ? `s` : ``}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Érvénytelen kulcs ${e.origin}`;
      case `invalid_union`:
        return `Érvénytelen bemenet`;
      case `invalid_element`:
        return `Érvénytelen érték: ${e.origin}`;
      default:
        return `Érvénytelen bemenet`;
    }
  };
};
function Fa() {
  return { localeError: Pa() };
}
function Ia(e, t, n) {
  return Math.abs(e) === 1 ? t : n;
}
function La(e) {
  if (!e) return ``;
  let t = [`ա`, `ե`, `ը`, `ի`, `ո`, `ու`, `օ`],
    n = e[e.length - 1];
  return e + (t.includes(n) ? `ն` : `ը`);
}
var Ra = () => {
  let e = {
    string: { unit: { one: `նշան`, many: `նշաններ` }, verb: `ունենալ` },
    file: { unit: { one: `բայթ`, many: `բայթեր` }, verb: `ունենալ` },
    array: { unit: { one: `տարր`, many: `տարրեր` }, verb: `ունենալ` },
    set: { unit: { one: `տարր`, many: `տարրեր` }, verb: `ունենալ` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `մուտք`,
      email: `էլ. հասցե`,
      url: `URL`,
      emoji: `էմոջի`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO ամսաթիվ և ժամ`,
      date: `ISO ամսաթիվ`,
      time: `ISO ժամ`,
      duration: `ISO տևողություն`,
      ipv4: `IPv4 հասցե`,
      ipv6: `IPv6 հասցե`,
      cidrv4: `IPv4 միջակայք`,
      cidrv6: `IPv6 միջակայք`,
      base64: `base64 ձևաչափով տող`,
      base64url: `base64url ձևաչափով տող`,
      json_string: `JSON տող`,
      e164: `E.164 համար`,
      jwt: `JWT`,
      template_literal: `մուտք`,
    },
    r = { nan: `NaN`, number: `թիվ`, array: `զանգված` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Սխալ մուտքագրում․ սպասվում էր instanceof ${e.expected}, ստացվել է ${i}`
          : `Սխալ մուտքագրում․ սպասվում էր ${t}, ստացվել է ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Սխալ մուտքագրում․ սպասվում էր ${x(e.values[1])}`
          : `Սխալ տարբերակ․ սպասվում էր հետևյալներից մեկը՝ ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        if (r) {
          let t = Ia(Number(e.maximum), r.unit.one, r.unit.many);
          return `Չափազանց մեծ արժեք․ սպասվում է, որ ${La(e.origin ?? `արժեք`)} կունենա ${n}${e.maximum.toString()} ${t}`;
        }
        return `Չափազանց մեծ արժեք․ սպասվում է, որ ${La(e.origin ?? `արժեք`)} լինի ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        if (r) {
          let t = Ia(Number(e.minimum), r.unit.one, r.unit.many);
          return `Չափազանց փոքր արժեք․ սպասվում է, որ ${La(e.origin)} կունենա ${n}${e.minimum.toString()} ${t}`;
        }
        return `Չափազանց փոքր արժեք․ սպասվում է, որ ${La(e.origin)} լինի ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Սխալ տող․ պետք է սկսվի "${t.prefix}"-ով`
          : t.format === `ends_with`
            ? `Սխալ տող․ պետք է ավարտվի "${t.suffix}"-ով`
            : t.format === `includes`
              ? `Սխալ տող․ պետք է պարունակի "${t.includes}"`
              : t.format === `regex`
                ? `Սխալ տող․ պետք է համապատասխանի ${t.pattern} ձևաչափին`
                : `Սխալ ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Սխալ թիվ․ պետք է բազմապատիկ լինի ${e.divisor}-ի`;
      case `unrecognized_keys`:
        return `Չճանաչված բանալի${e.keys.length > 1 ? `ներ` : ``}. ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Սխալ բանալի ${La(e.origin)}-ում`;
      case `invalid_union`:
        return `Սխալ մուտքագրում`;
      case `invalid_element`:
        return `Սխալ արժեք ${La(e.origin)}-ում`;
      default:
        return `Սխալ մուտքագրում`;
    }
  };
};
function za() {
  return { localeError: Ra() };
}
var Ba = () => {
  let e = {
    string: { unit: `karakter`, verb: `memiliki` },
    file: { unit: `byte`, verb: `memiliki` },
    array: { unit: `item`, verb: `memiliki` },
    set: { unit: `item`, verb: `memiliki` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `input`,
      email: `alamat email`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `tanggal dan waktu format ISO`,
      date: `tanggal format ISO`,
      time: `jam format ISO`,
      duration: `durasi format ISO`,
      ipv4: `alamat IPv4`,
      ipv6: `alamat IPv6`,
      cidrv4: `rentang alamat IPv4`,
      cidrv6: `rentang alamat IPv6`,
      base64: `string dengan enkode base64`,
      base64url: `string dengan enkode base64url`,
      json_string: `string JSON`,
      e164: `angka E.164`,
      jwt: `JWT`,
      template_literal: `input`,
    },
    r = { nan: `NaN` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Input tidak valid: diharapkan instanceof ${e.expected}, diterima ${i}`
          : `Input tidak valid: diharapkan ${t}, diterima ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Input tidak valid: diharapkan ${x(e.values[0])}`
          : `Pilihan tidak valid: diharapkan salah satu dari ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `Terlalu besar: diharapkan ${e.origin ?? `value`} memiliki ${n}${e.maximum.toString()} ${r.unit ?? `elemen`}`
          : `Terlalu besar: diharapkan ${e.origin ?? `value`} menjadi ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `Terlalu kecil: diharapkan ${e.origin} memiliki ${n}${e.minimum.toString()} ${r.unit}`
          : `Terlalu kecil: diharapkan ${e.origin} menjadi ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `String tidak valid: harus dimulai dengan "${t.prefix}"`
          : t.format === `ends_with`
            ? `String tidak valid: harus berakhir dengan "${t.suffix}"`
            : t.format === `includes`
              ? `String tidak valid: harus menyertakan "${t.includes}"`
              : t.format === `regex`
                ? `String tidak valid: harus sesuai pola ${t.pattern}`
                : `${n[t.format] ?? e.format} tidak valid`;
      }
      case `not_multiple_of`:
        return `Angka tidak valid: harus kelipatan dari ${e.divisor}`;
      case `unrecognized_keys`:
        return `Kunci tidak dikenali ${e.keys.length > 1 ? `s` : ``}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Kunci tidak valid di ${e.origin}`;
      case `invalid_union`:
        return `Input tidak valid`;
      case `invalid_element`:
        return `Nilai tidak valid di ${e.origin}`;
      default:
        return `Input tidak valid`;
    }
  };
};
function Va() {
  return { localeError: Ba() };
}
var Ha = () => {
  let e = {
    string: { unit: `stafi`, verb: `að hafa` },
    file: { unit: `bæti`, verb: `að hafa` },
    array: { unit: `hluti`, verb: `að hafa` },
    set: { unit: `hluti`, verb: `að hafa` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `gildi`,
      email: `netfang`,
      url: `vefslóð`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO dagsetning og tími`,
      date: `ISO dagsetning`,
      time: `ISO tími`,
      duration: `ISO tímalengd`,
      ipv4: `IPv4 address`,
      ipv6: `IPv6 address`,
      cidrv4: `IPv4 range`,
      cidrv6: `IPv6 range`,
      base64: `base64-encoded strengur`,
      base64url: `base64url-encoded strengur`,
      json_string: `JSON strengur`,
      e164: `E.164 tölugildi`,
      jwt: `JWT`,
      template_literal: `gildi`,
    },
    r = { nan: `NaN`, number: `númer`, array: `fylki` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Rangt gildi: Þú slóst inn ${i} þar sem á að vera instanceof ${e.expected}`
          : `Rangt gildi: Þú slóst inn ${i} þar sem á að vera ${t}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Rangt gildi: gert ráð fyrir ${x(e.values[0])}`
          : `Ógilt val: má vera eitt af eftirfarandi ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `Of stórt: gert er ráð fyrir að ${e.origin ?? `gildi`} hafi ${n}${e.maximum.toString()} ${r.unit ?? `hluti`}`
          : `Of stórt: gert er ráð fyrir að ${e.origin ?? `gildi`} sé ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `Of lítið: gert er ráð fyrir að ${e.origin} hafi ${n}${e.minimum.toString()} ${r.unit}`
          : `Of lítið: gert er ráð fyrir að ${e.origin} sé ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Ógildur strengur: verður að byrja á "${t.prefix}"`
          : t.format === `ends_with`
            ? `Ógildur strengur: verður að enda á "${t.suffix}"`
            : t.format === `includes`
              ? `Ógildur strengur: verður að innihalda "${t.includes}"`
              : t.format === `regex`
                ? `Ógildur strengur: verður að fylgja mynstri ${t.pattern}`
                : `Rangt ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Röng tala: verður að vera margfeldi af ${e.divisor}`;
      case `unrecognized_keys`:
        return `Óþekkt ${e.keys.length > 1 ? `ir lyklar` : `ur lykill`}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Rangur lykill í ${e.origin}`;
      case `invalid_union`:
        return `Rangt gildi`;
      case `invalid_element`:
        return `Rangt gildi í ${e.origin}`;
      default:
        return `Rangt gildi`;
    }
  };
};
function Ua() {
  return { localeError: Ha() };
}
var Wa = () => {
  let e = {
    string: { unit: `caratteri`, verb: `avere` },
    file: { unit: `byte`, verb: `avere` },
    array: { unit: `elementi`, verb: `avere` },
    set: { unit: `elementi`, verb: `avere` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `input`,
      email: `indirizzo email`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `data e ora ISO`,
      date: `data ISO`,
      time: `ora ISO`,
      duration: `durata ISO`,
      ipv4: `indirizzo IPv4`,
      ipv6: `indirizzo IPv6`,
      cidrv4: `intervallo IPv4`,
      cidrv6: `intervallo IPv6`,
      base64: `stringa codificata in base64`,
      base64url: `URL codificata in base64`,
      json_string: `stringa JSON`,
      e164: `numero E.164`,
      jwt: `JWT`,
      template_literal: `input`,
    },
    r = { nan: `NaN`, number: `numero`, array: `vettore` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Input non valido: atteso instanceof ${e.expected}, ricevuto ${i}`
          : `Input non valido: atteso ${t}, ricevuto ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Input non valido: atteso ${x(e.values[0])}`
          : `Opzione non valida: atteso uno tra ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `Troppo grande: ${e.origin ?? `valore`} deve avere ${n}${e.maximum.toString()} ${r.unit ?? `elementi`}`
          : `Troppo grande: ${e.origin ?? `valore`} deve essere ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `Troppo piccolo: ${e.origin} deve avere ${n}${e.minimum.toString()} ${r.unit}`
          : `Troppo piccolo: ${e.origin} deve essere ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Stringa non valida: deve iniziare con "${t.prefix}"`
          : t.format === `ends_with`
            ? `Stringa non valida: deve terminare con "${t.suffix}"`
            : t.format === `includes`
              ? `Stringa non valida: deve includere "${t.includes}"`
              : t.format === `regex`
                ? `Stringa non valida: deve corrispondere al pattern ${t.pattern}`
                : `Input non valido: ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Numero non valido: deve essere un multiplo di ${e.divisor}`;
      case `unrecognized_keys`:
        return `Chiav${e.keys.length > 1 ? `i` : `e`} non riconosciut${e.keys.length > 1 ? `e` : `a`}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Chiave non valida in ${e.origin}`;
      case `invalid_union`:
        return `Input non valido`;
      case `invalid_element`:
        return `Valore non valido in ${e.origin}`;
      default:
        return `Input non valido`;
    }
  };
};
function Ga() {
  return { localeError: Wa() };
}
var Ka = () => {
  let e = {
    string: { unit: `文字`, verb: `である` },
    file: { unit: `バイト`, verb: `である` },
    array: { unit: `要素`, verb: `である` },
    set: { unit: `要素`, verb: `である` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `入力値`,
      email: `メールアドレス`,
      url: `URL`,
      emoji: `絵文字`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO日時`,
      date: `ISO日付`,
      time: `ISO時刻`,
      duration: `ISO期間`,
      ipv4: `IPv4アドレス`,
      ipv6: `IPv6アドレス`,
      cidrv4: `IPv4範囲`,
      cidrv6: `IPv6範囲`,
      base64: `base64エンコード文字列`,
      base64url: `base64urlエンコード文字列`,
      json_string: `JSON文字列`,
      e164: `E.164番号`,
      jwt: `JWT`,
      template_literal: `入力値`,
    },
    r = { nan: `NaN`, number: `数値`, array: `配列` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `無効な入力: instanceof ${e.expected}が期待されましたが、${i}が入力されました`
          : `無効な入力: ${t}が期待されましたが、${i}が入力されました`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `無効な入力: ${x(e.values[0])}が期待されました`
          : `無効な選択: ${p(e.values, `、`)}のいずれかである必要があります`;
      case `too_big`: {
        let n = e.inclusive ? `以下である` : `より小さい`,
          r = t(e.origin);
        return r
          ? `大きすぎる値: ${e.origin ?? `値`}は${e.maximum.toString()}${r.unit ?? `要素`}${n}必要があります`
          : `大きすぎる値: ${e.origin ?? `値`}は${e.maximum.toString()}${n}必要があります`;
      }
      case `too_small`: {
        let n = e.inclusive ? `以上である` : `より大きい`,
          r = t(e.origin);
        return r
          ? `小さすぎる値: ${e.origin}は${e.minimum.toString()}${r.unit}${n}必要があります`
          : `小さすぎる値: ${e.origin}は${e.minimum.toString()}${n}必要があります`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `無効な文字列: "${t.prefix}"で始まる必要があります`
          : t.format === `ends_with`
            ? `無効な文字列: "${t.suffix}"で終わる必要があります`
            : t.format === `includes`
              ? `無効な文字列: "${t.includes}"を含む必要があります`
              : t.format === `regex`
                ? `無効な文字列: パターン${t.pattern}に一致する必要があります`
                : `無効な${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `無効な数値: ${e.divisor}の倍数である必要があります`;
      case `unrecognized_keys`:
        return `認識されていないキー${e.keys.length > 1 ? `群` : ``}: ${p(e.keys, `、`)}`;
      case `invalid_key`:
        return `${e.origin}内の無効なキー`;
      case `invalid_union`:
        return `無効な入力`;
      case `invalid_element`:
        return `${e.origin}内の無効な値`;
      default:
        return `無効な入力`;
    }
  };
};
function qa() {
  return { localeError: Ka() };
}
var Ja = () => {
  let e = {
    string: { unit: `სიმბოლო`, verb: `უნდა შეიცავდეს` },
    file: { unit: `ბაიტი`, verb: `უნდა შეიცავდეს` },
    array: { unit: `ელემენტი`, verb: `უნდა შეიცავდეს` },
    set: { unit: `ელემენტი`, verb: `უნდა შეიცავდეს` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `შეყვანა`,
      email: `ელ-ფოსტის მისამართი`,
      url: `URL`,
      emoji: `ემოჯი`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `თარიღი-დრო`,
      date: `თარიღი`,
      time: `დრო`,
      duration: `ხანგრძლივობა`,
      ipv4: `IPv4 მისამართი`,
      ipv6: `IPv6 მისამართი`,
      cidrv4: `IPv4 დიაპაზონი`,
      cidrv6: `IPv6 დიაპაზონი`,
      base64: `base64-კოდირებული ველი`,
      base64url: `base64url-კოდირებული ველი`,
      json_string: `JSON ველი`,
      e164: `E.164 ნომერი`,
      jwt: `JWT`,
      template_literal: `შეყვანა`,
    },
    r = {
      nan: `NaN`,
      number: `რიცხვი`,
      string: `ველი`,
      boolean: `ბულეანი`,
      function: `ფუნქცია`,
      array: `მასივი`,
    };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `არასწორი შეყვანა: მოსალოდნელი instanceof ${e.expected}, მიღებული ${i}`
          : `არასწორი შეყვანა: მოსალოდნელი ${t}, მიღებული ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `არასწორი შეყვანა: მოსალოდნელი ${x(e.values[0])}`
          : `არასწორი ვარიანტი: მოსალოდნელია ერთ-ერთი ${p(e.values, `|`)}-დან`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `ზედმეტად დიდი: მოსალოდნელი ${e.origin ?? `მნიშვნელობა`} ${r.verb} ${n}${e.maximum.toString()} ${r.unit}`
          : `ზედმეტად დიდი: მოსალოდნელი ${e.origin ?? `მნიშვნელობა`} იყოს ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `ზედმეტად პატარა: მოსალოდნელი ${e.origin} ${r.verb} ${n}${e.minimum.toString()} ${r.unit}`
          : `ზედმეტად პატარა: მოსალოდნელი ${e.origin} იყოს ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `არასწორი ველი: უნდა იწყებოდეს "${t.prefix}"-ით`
          : t.format === `ends_with`
            ? `არასწორი ველი: უნდა მთავრდებოდეს "${t.suffix}"-ით`
            : t.format === `includes`
              ? `არასწორი ველი: უნდა შეიცავდეს "${t.includes}"-ს`
              : t.format === `regex`
                ? `არასწორი ველი: უნდა შეესაბამებოდეს შაბლონს ${t.pattern}`
                : `არასწორი ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `არასწორი რიცხვი: უნდა იყოს ${e.divisor}-ის ჯერადი`;
      case `unrecognized_keys`:
        return `უცნობი გასაღებ${e.keys.length > 1 ? `ები` : `ი`}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `არასწორი გასაღები ${e.origin}-ში`;
      case `invalid_union`:
        return `არასწორი შეყვანა`;
      case `invalid_element`:
        return `არასწორი მნიშვნელობა ${e.origin}-ში`;
      default:
        return `არასწორი შეყვანა`;
    }
  };
};
function Ya() {
  return { localeError: Ja() };
}
var Xa = () => {
  let e = {
    string: { unit: `តួអក្សរ`, verb: `គួរមាន` },
    file: { unit: `បៃ`, verb: `គួរមាន` },
    array: { unit: `ធាតុ`, verb: `គួរមាន` },
    set: { unit: `ធាតុ`, verb: `គួរមាន` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `ទិន្នន័យបញ្ចូល`,
      email: `អាសយដ្ឋានអ៊ីមែល`,
      url: `URL`,
      emoji: `សញ្ញាអារម្មណ៍`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `កាលបរិច្ឆេទ និងម៉ោង ISO`,
      date: `កាលបរិច្ឆេទ ISO`,
      time: `ម៉ោង ISO`,
      duration: `រយៈពេល ISO`,
      ipv4: `អាសយដ្ឋាន IPv4`,
      ipv6: `អាសយដ្ឋាន IPv6`,
      cidrv4: `ដែនអាសយដ្ឋាន IPv4`,
      cidrv6: `ដែនអាសយដ្ឋាន IPv6`,
      base64: `ខ្សែអក្សរអ៊ិកូដ base64`,
      base64url: `ខ្សែអក្សរអ៊ិកូដ base64url`,
      json_string: `ខ្សែអក្សរ JSON`,
      e164: `លេខ E.164`,
      jwt: `JWT`,
      template_literal: `ទិន្នន័យបញ្ចូល`,
    },
    r = {
      nan: `NaN`,
      number: `លេខ`,
      array: `អារេ (Array)`,
      null: `គ្មានតម្លៃ (null)`,
    };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `ទិន្នន័យបញ្ចូលមិនត្រឹមត្រូវ៖ ត្រូវការ instanceof ${e.expected} ប៉ុន្តែទទួលបាន ${i}`
          : `ទិន្នន័យបញ្ចូលមិនត្រឹមត្រូវ៖ ត្រូវការ ${t} ប៉ុន្តែទទួលបាន ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `ទិន្នន័យបញ្ចូលមិនត្រឹមត្រូវ៖ ត្រូវការ ${x(e.values[0])}`
          : `ជម្រើសមិនត្រឹមត្រូវ៖ ត្រូវជាមួយក្នុងចំណោម ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `ធំពេក៖ ត្រូវការ ${e.origin ?? `តម្លៃ`} ${n} ${e.maximum.toString()} ${r.unit ?? `ធាតុ`}`
          : `ធំពេក៖ ត្រូវការ ${e.origin ?? `តម្លៃ`} ${n} ${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `តូចពេក៖ ត្រូវការ ${e.origin} ${n} ${e.minimum.toString()} ${r.unit}`
          : `តូចពេក៖ ត្រូវការ ${e.origin} ${n} ${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `ខ្សែអក្សរមិនត្រឹមត្រូវ៖ ត្រូវចាប់ផ្តើមដោយ "${t.prefix}"`
          : t.format === `ends_with`
            ? `ខ្សែអក្សរមិនត្រឹមត្រូវ៖ ត្រូវបញ្ចប់ដោយ "${t.suffix}"`
            : t.format === `includes`
              ? `ខ្សែអក្សរមិនត្រឹមត្រូវ៖ ត្រូវមាន "${t.includes}"`
              : t.format === `regex`
                ? `ខ្សែអក្សរមិនត្រឹមត្រូវ៖ ត្រូវតែផ្គូផ្គងនឹងទម្រង់ដែលបានកំណត់ ${t.pattern}`
                : `មិនត្រឹមត្រូវ៖ ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `លេខមិនត្រឹមត្រូវ៖ ត្រូវតែជាពហុគុណនៃ ${e.divisor}`;
      case `unrecognized_keys`:
        return `រកឃើញសោមិនស្គាល់៖ ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `សោមិនត្រឹមត្រូវនៅក្នុង ${e.origin}`;
      case `invalid_union`:
        return `ទិន្នន័យមិនត្រឹមត្រូវ`;
      case `invalid_element`:
        return `ទិន្នន័យមិនត្រឹមត្រូវនៅក្នុង ${e.origin}`;
      default:
        return `ទិន្នន័យមិនត្រឹមត្រូវ`;
    }
  };
};
function Za() {
  return { localeError: Xa() };
}
function Qa() {
  return Za();
}
var $a = () => {
  let e = {
    string: { unit: `문자`, verb: `to have` },
    file: { unit: `바이트`, verb: `to have` },
    array: { unit: `개`, verb: `to have` },
    set: { unit: `개`, verb: `to have` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `입력`,
      email: `이메일 주소`,
      url: `URL`,
      emoji: `이모지`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO 날짜시간`,
      date: `ISO 날짜`,
      time: `ISO 시간`,
      duration: `ISO 기간`,
      ipv4: `IPv4 주소`,
      ipv6: `IPv6 주소`,
      cidrv4: `IPv4 범위`,
      cidrv6: `IPv6 범위`,
      base64: `base64 인코딩 문자열`,
      base64url: `base64url 인코딩 문자열`,
      json_string: `JSON 문자열`,
      e164: `E.164 번호`,
      jwt: `JWT`,
      template_literal: `입력`,
    },
    r = { nan: `NaN` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `잘못된 입력: 예상 타입은 instanceof ${e.expected}, 받은 타입은 ${i}입니다`
          : `잘못된 입력: 예상 타입은 ${t}, 받은 타입은 ${i}입니다`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `잘못된 입력: 값은 ${x(e.values[0])} 이어야 합니다`
          : `잘못된 옵션: ${p(e.values, `또는 `)} 중 하나여야 합니다`;
      case `too_big`: {
        let n = e.inclusive ? `이하` : `미만`,
          r = n === `미만` ? `이어야 합니다` : `여야 합니다`,
          i = t(e.origin),
          a = i?.unit ?? `요소`;
        return i
          ? `${e.origin ?? `값`}이 너무 큽니다: ${e.maximum.toString()}${a} ${n}${r}`
          : `${e.origin ?? `값`}이 너무 큽니다: ${e.maximum.toString()} ${n}${r}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `이상` : `초과`,
          r = n === `이상` ? `이어야 합니다` : `여야 합니다`,
          i = t(e.origin),
          a = i?.unit ?? `요소`;
        return i
          ? `${e.origin ?? `값`}이 너무 작습니다: ${e.minimum.toString()}${a} ${n}${r}`
          : `${e.origin ?? `값`}이 너무 작습니다: ${e.minimum.toString()} ${n}${r}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `잘못된 문자열: "${t.prefix}"(으)로 시작해야 합니다`
          : t.format === `ends_with`
            ? `잘못된 문자열: "${t.suffix}"(으)로 끝나야 합니다`
            : t.format === `includes`
              ? `잘못된 문자열: "${t.includes}"을(를) 포함해야 합니다`
              : t.format === `regex`
                ? `잘못된 문자열: 정규식 ${t.pattern} 패턴과 일치해야 합니다`
                : `잘못된 ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `잘못된 숫자: ${e.divisor}의 배수여야 합니다`;
      case `unrecognized_keys`:
        return `인식할 수 없는 키: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `잘못된 키: ${e.origin}`;
      case `invalid_union`:
        return `잘못된 입력`;
      case `invalid_element`:
        return `잘못된 값: ${e.origin}`;
      default:
        return `잘못된 입력`;
    }
  };
};
function eo() {
  return { localeError: $a() };
}
var to = (e) => e.charAt(0).toUpperCase() + e.slice(1);
function no(e) {
  let t = Math.abs(e),
    n = t % 10,
    r = t % 100;
  return (r >= 11 && r <= 19) || n === 0 ? `many` : n === 1 ? `one` : `few`;
}
var ro = () => {
  let e = {
    string: {
      unit: { one: `simbolis`, few: `simboliai`, many: `simbolių` },
      verb: {
        smaller: {
          inclusive: `turi būti ne ilgesnė kaip`,
          notInclusive: `turi būti trumpesnė kaip`,
        },
        bigger: {
          inclusive: `turi būti ne trumpesnė kaip`,
          notInclusive: `turi būti ilgesnė kaip`,
        },
      },
    },
    file: {
      unit: { one: `baitas`, few: `baitai`, many: `baitų` },
      verb: {
        smaller: {
          inclusive: `turi būti ne didesnis kaip`,
          notInclusive: `turi būti mažesnis kaip`,
        },
        bigger: {
          inclusive: `turi būti ne mažesnis kaip`,
          notInclusive: `turi būti didesnis kaip`,
        },
      },
    },
    array: {
      unit: { one: `elementą`, few: `elementus`, many: `elementų` },
      verb: {
        smaller: {
          inclusive: `turi turėti ne daugiau kaip`,
          notInclusive: `turi turėti mažiau kaip`,
        },
        bigger: {
          inclusive: `turi turėti ne mažiau kaip`,
          notInclusive: `turi turėti daugiau kaip`,
        },
      },
    },
    set: {
      unit: { one: `elementą`, few: `elementus`, many: `elementų` },
      verb: {
        smaller: {
          inclusive: `turi turėti ne daugiau kaip`,
          notInclusive: `turi turėti mažiau kaip`,
        },
        bigger: {
          inclusive: `turi turėti ne mažiau kaip`,
          notInclusive: `turi turėti daugiau kaip`,
        },
      },
    },
  };
  function t(t, n, r, i) {
    let a = e[t] ?? null;
    return a === null
      ? a
      : { unit: a.unit[n], verb: a.verb[i][r ? `inclusive` : `notInclusive`] };
  }
  let n = {
      regex: `įvestis`,
      email: `el. pašto adresas`,
      url: `URL`,
      emoji: `jaustukas`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO data ir laikas`,
      date: `ISO data`,
      time: `ISO laikas`,
      duration: `ISO trukmė`,
      ipv4: `IPv4 adresas`,
      ipv6: `IPv6 adresas`,
      cidrv4: `IPv4 tinklo prefiksas (CIDR)`,
      cidrv6: `IPv6 tinklo prefiksas (CIDR)`,
      base64: `base64 užkoduota eilutė`,
      base64url: `base64url užkoduota eilutė`,
      json_string: `JSON eilutė`,
      e164: `E.164 numeris`,
      jwt: `JWT`,
      template_literal: `įvestis`,
    },
    r = {
      nan: `NaN`,
      number: `skaičius`,
      bigint: `sveikasis skaičius`,
      string: `eilutė`,
      boolean: `loginė reikšmė`,
      undefined: `neapibrėžta reikšmė`,
      function: `funkcija`,
      symbol: `simbolis`,
      array: `masyvas`,
      object: `objektas`,
      null: `nulinė reikšmė`,
    };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Gautas tipas ${i}, o tikėtasi - instanceof ${e.expected}`
          : `Gautas tipas ${i}, o tikėtasi - ${t}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Privalo būti ${x(e.values[0])}`
          : `Privalo būti vienas iš ${p(e.values, `|`)} pasirinkimų`;
      case `too_big`: {
        let n = r[e.origin] ?? e.origin,
          i = t(e.origin, no(Number(e.maximum)), e.inclusive ?? !1, `smaller`);
        if (i?.verb)
          return `${to(n ?? e.origin ?? `reikšmė`)} ${i.verb} ${e.maximum.toString()} ${i.unit ?? `elementų`}`;
        let a = e.inclusive ? `ne didesnis kaip` : `mažesnis kaip`;
        return `${to(n ?? e.origin ?? `reikšmė`)} turi būti ${a} ${e.maximum.toString()} ${i?.unit}`;
      }
      case `too_small`: {
        let n = r[e.origin] ?? e.origin,
          i = t(e.origin, no(Number(e.minimum)), e.inclusive ?? !1, `bigger`);
        if (i?.verb)
          return `${to(n ?? e.origin ?? `reikšmė`)} ${i.verb} ${e.minimum.toString()} ${i.unit ?? `elementų`}`;
        let a = e.inclusive ? `ne mažesnis kaip` : `didesnis kaip`;
        return `${to(n ?? e.origin ?? `reikšmė`)} turi būti ${a} ${e.minimum.toString()} ${i?.unit}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Eilutė privalo prasidėti "${t.prefix}"`
          : t.format === `ends_with`
            ? `Eilutė privalo pasibaigti "${t.suffix}"`
            : t.format === `includes`
              ? `Eilutė privalo įtraukti "${t.includes}"`
              : t.format === `regex`
                ? `Eilutė privalo atitikti ${t.pattern}`
                : `Neteisingas ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Skaičius privalo būti ${e.divisor} kartotinis.`;
      case `unrecognized_keys`:
        return `Neatpažint${e.keys.length > 1 ? `i` : `as`} rakt${e.keys.length > 1 ? `ai` : `as`}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Rastas klaidingas raktas`;
      case `invalid_union`:
        return `Klaidinga įvestis`;
      case `invalid_element`:
        return `${to(r[e.origin] ?? e.origin ?? e.origin ?? `reikšmė`)} turi klaidingą įvestį`;
      default:
        return `Klaidinga įvestis`;
    }
  };
};
function io() {
  return { localeError: ro() };
}
var ao = () => {
  let e = {
    string: { unit: `знаци`, verb: `да имаат` },
    file: { unit: `бајти`, verb: `да имаат` },
    array: { unit: `ставки`, verb: `да имаат` },
    set: { unit: `ставки`, verb: `да имаат` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `внес`,
      email: `адреса на е-пошта`,
      url: `URL`,
      emoji: `емоџи`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO датум и време`,
      date: `ISO датум`,
      time: `ISO време`,
      duration: `ISO времетраење`,
      ipv4: `IPv4 адреса`,
      ipv6: `IPv6 адреса`,
      cidrv4: `IPv4 опсег`,
      cidrv6: `IPv6 опсег`,
      base64: `base64-енкодирана низа`,
      base64url: `base64url-енкодирана низа`,
      json_string: `JSON низа`,
      e164: `E.164 број`,
      jwt: `JWT`,
      template_literal: `внес`,
    },
    r = { nan: `NaN`, number: `број`, array: `низа` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Грешен внес: се очекува instanceof ${e.expected}, примено ${i}`
          : `Грешен внес: се очекува ${t}, примено ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Invalid input: expected ${x(e.values[0])}`
          : `Грешана опција: се очекува една ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `Премногу голем: се очекува ${e.origin ?? `вредноста`} да има ${n}${e.maximum.toString()} ${r.unit ?? `елементи`}`
          : `Премногу голем: се очекува ${e.origin ?? `вредноста`} да биде ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `Премногу мал: се очекува ${e.origin} да има ${n}${e.minimum.toString()} ${r.unit}`
          : `Премногу мал: се очекува ${e.origin} да биде ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Неважечка низа: мора да започнува со "${t.prefix}"`
          : t.format === `ends_with`
            ? `Неважечка низа: мора да завршува со "${t.suffix}"`
            : t.format === `includes`
              ? `Неважечка низа: мора да вклучува "${t.includes}"`
              : t.format === `regex`
                ? `Неважечка низа: мора да одгоара на патернот ${t.pattern}`
                : `Invalid ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Грешен број: мора да биде делив со ${e.divisor}`;
      case `unrecognized_keys`:
        return `${e.keys.length > 1 ? `Непрепознаени клучеви` : `Непрепознаен клуч`}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Грешен клуч во ${e.origin}`;
      case `invalid_union`:
        return `Грешен внес`;
      case `invalid_element`:
        return `Грешна вредност во ${e.origin}`;
      default:
        return `Грешен внес`;
    }
  };
};
function oo() {
  return { localeError: ao() };
}
var so = () => {
  let e = {
    string: { unit: `aksara`, verb: `mempunyai` },
    file: { unit: `bait`, verb: `mempunyai` },
    array: { unit: `elemen`, verb: `mempunyai` },
    set: { unit: `elemen`, verb: `mempunyai` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `input`,
      email: `alamat e-mel`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `tarikh masa ISO`,
      date: `tarikh ISO`,
      time: `masa ISO`,
      duration: `tempoh ISO`,
      ipv4: `alamat IPv4`,
      ipv6: `alamat IPv6`,
      cidrv4: `julat IPv4`,
      cidrv6: `julat IPv6`,
      base64: `string dikodkan base64`,
      base64url: `string dikodkan base64url`,
      json_string: `string JSON`,
      e164: `nombor E.164`,
      jwt: `JWT`,
      template_literal: `input`,
    },
    r = { nan: `NaN`, number: `nombor` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Input tidak sah: dijangka instanceof ${e.expected}, diterima ${i}`
          : `Input tidak sah: dijangka ${t}, diterima ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Input tidak sah: dijangka ${x(e.values[0])}`
          : `Pilihan tidak sah: dijangka salah satu daripada ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `Terlalu besar: dijangka ${e.origin ?? `nilai`} ${r.verb} ${n}${e.maximum.toString()} ${r.unit ?? `elemen`}`
          : `Terlalu besar: dijangka ${e.origin ?? `nilai`} adalah ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `Terlalu kecil: dijangka ${e.origin} ${r.verb} ${n}${e.minimum.toString()} ${r.unit}`
          : `Terlalu kecil: dijangka ${e.origin} adalah ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `String tidak sah: mesti bermula dengan "${t.prefix}"`
          : t.format === `ends_with`
            ? `String tidak sah: mesti berakhir dengan "${t.suffix}"`
            : t.format === `includes`
              ? `String tidak sah: mesti mengandungi "${t.includes}"`
              : t.format === `regex`
                ? `String tidak sah: mesti sepadan dengan corak ${t.pattern}`
                : `${n[t.format] ?? e.format} tidak sah`;
      }
      case `not_multiple_of`:
        return `Nombor tidak sah: perlu gandaan ${e.divisor}`;
      case `unrecognized_keys`:
        return `Kunci tidak dikenali: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Kunci tidak sah dalam ${e.origin}`;
      case `invalid_union`:
        return `Input tidak sah`;
      case `invalid_element`:
        return `Nilai tidak sah dalam ${e.origin}`;
      default:
        return `Input tidak sah`;
    }
  };
};
function co() {
  return { localeError: so() };
}
var lo = () => {
  let e = {
    string: { unit: `tekens`, verb: `heeft` },
    file: { unit: `bytes`, verb: `heeft` },
    array: { unit: `elementen`, verb: `heeft` },
    set: { unit: `elementen`, verb: `heeft` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `invoer`,
      email: `emailadres`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO datum en tijd`,
      date: `ISO datum`,
      time: `ISO tijd`,
      duration: `ISO duur`,
      ipv4: `IPv4-adres`,
      ipv6: `IPv6-adres`,
      cidrv4: `IPv4-bereik`,
      cidrv6: `IPv6-bereik`,
      base64: `base64-gecodeerde tekst`,
      base64url: `base64 URL-gecodeerde tekst`,
      json_string: `JSON string`,
      e164: `E.164-nummer`,
      jwt: `JWT`,
      template_literal: `invoer`,
    },
    r = { nan: `NaN`, number: `getal` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Ongeldige invoer: verwacht instanceof ${e.expected}, ontving ${i}`
          : `Ongeldige invoer: verwacht ${t}, ontving ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Ongeldige invoer: verwacht ${x(e.values[0])}`
          : `Ongeldige optie: verwacht één van ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin),
          i =
            e.origin === `date`
              ? `laat`
              : e.origin === `string`
                ? `lang`
                : `groot`;
        return r
          ? `Te ${i}: verwacht dat ${e.origin ?? `waarde`} ${n}${e.maximum.toString()} ${r.unit ?? `elementen`} ${r.verb}`
          : `Te ${i}: verwacht dat ${e.origin ?? `waarde`} ${n}${e.maximum.toString()} is`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin),
          i =
            e.origin === `date`
              ? `vroeg`
              : e.origin === `string`
                ? `kort`
                : `klein`;
        return r
          ? `Te ${i}: verwacht dat ${e.origin} ${n}${e.minimum.toString()} ${r.unit} ${r.verb}`
          : `Te ${i}: verwacht dat ${e.origin} ${n}${e.minimum.toString()} is`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Ongeldige tekst: moet met "${t.prefix}" beginnen`
          : t.format === `ends_with`
            ? `Ongeldige tekst: moet op "${t.suffix}" eindigen`
            : t.format === `includes`
              ? `Ongeldige tekst: moet "${t.includes}" bevatten`
              : t.format === `regex`
                ? `Ongeldige tekst: moet overeenkomen met patroon ${t.pattern}`
                : `Ongeldig: ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Ongeldig getal: moet een veelvoud van ${e.divisor} zijn`;
      case `unrecognized_keys`:
        return `Onbekende key${e.keys.length > 1 ? `s` : ``}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Ongeldige key in ${e.origin}`;
      case `invalid_union`:
        return `Ongeldige invoer`;
      case `invalid_element`:
        return `Ongeldige waarde in ${e.origin}`;
      default:
        return `Ongeldige invoer`;
    }
  };
};
function uo() {
  return { localeError: lo() };
}
var fo = () => {
  let e = {
    string: { unit: `tegn`, verb: `å ha` },
    file: { unit: `bytes`, verb: `å ha` },
    array: { unit: `elementer`, verb: `å inneholde` },
    set: { unit: `elementer`, verb: `å inneholde` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `input`,
      email: `e-postadresse`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO dato- og klokkeslett`,
      date: `ISO-dato`,
      time: `ISO-klokkeslett`,
      duration: `ISO-varighet`,
      ipv4: `IPv4-område`,
      ipv6: `IPv6-område`,
      cidrv4: `IPv4-spekter`,
      cidrv6: `IPv6-spekter`,
      base64: `base64-enkodet streng`,
      base64url: `base64url-enkodet streng`,
      json_string: `JSON-streng`,
      e164: `E.164-nummer`,
      jwt: `JWT`,
      template_literal: `input`,
    },
    r = { nan: `NaN`, number: `tall`, array: `liste` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Ugyldig input: forventet instanceof ${e.expected}, fikk ${i}`
          : `Ugyldig input: forventet ${t}, fikk ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Ugyldig verdi: forventet ${x(e.values[0])}`
          : `Ugyldig valg: forventet en av ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `For stor(t): forventet ${e.origin ?? `value`} til å ha ${n}${e.maximum.toString()} ${r.unit ?? `elementer`}`
          : `For stor(t): forventet ${e.origin ?? `value`} til å ha ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `For lite(n): forventet ${e.origin} til å ha ${n}${e.minimum.toString()} ${r.unit}`
          : `For lite(n): forventet ${e.origin} til å ha ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Ugyldig streng: må starte med "${t.prefix}"`
          : t.format === `ends_with`
            ? `Ugyldig streng: må ende med "${t.suffix}"`
            : t.format === `includes`
              ? `Ugyldig streng: må inneholde "${t.includes}"`
              : t.format === `regex`
                ? `Ugyldig streng: må matche mønsteret ${t.pattern}`
                : `Ugyldig ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Ugyldig tall: må være et multiplum av ${e.divisor}`;
      case `unrecognized_keys`:
        return `${e.keys.length > 1 ? `Ukjente nøkler` : `Ukjent nøkkel`}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Ugyldig nøkkel i ${e.origin}`;
      case `invalid_union`:
        return `Ugyldig input`;
      case `invalid_element`:
        return `Ugyldig verdi i ${e.origin}`;
      default:
        return `Ugyldig input`;
    }
  };
};
function po() {
  return { localeError: fo() };
}
var mo = () => {
  let e = {
    string: { unit: `harf`, verb: `olmalıdır` },
    file: { unit: `bayt`, verb: `olmalıdır` },
    array: { unit: `unsur`, verb: `olmalıdır` },
    set: { unit: `unsur`, verb: `olmalıdır` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `giren`,
      email: `epostagâh`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO hengâmı`,
      date: `ISO tarihi`,
      time: `ISO zamanı`,
      duration: `ISO müddeti`,
      ipv4: `IPv4 nişânı`,
      ipv6: `IPv6 nişânı`,
      cidrv4: `IPv4 menzili`,
      cidrv6: `IPv6 menzili`,
      base64: `base64-şifreli metin`,
      base64url: `base64url-şifreli metin`,
      json_string: `JSON metin`,
      e164: `E.164 sayısı`,
      jwt: `JWT`,
      template_literal: `giren`,
    },
    r = { nan: `NaN`, number: `numara`, array: `saf`, null: `gayb` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Fâsit giren: umulan instanceof ${e.expected}, alınan ${i}`
          : `Fâsit giren: umulan ${t}, alınan ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Fâsit giren: umulan ${x(e.values[0])}`
          : `Fâsit tercih: mûteberler ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `Fazla büyük: ${e.origin ?? `value`}, ${n}${e.maximum.toString()} ${r.unit ?? `elements`} sahip olmalıydı.`
          : `Fazla büyük: ${e.origin ?? `value`}, ${n}${e.maximum.toString()} olmalıydı.`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `Fazla küçük: ${e.origin}, ${n}${e.minimum.toString()} ${r.unit} sahip olmalıydı.`
          : `Fazla küçük: ${e.origin}, ${n}${e.minimum.toString()} olmalıydı.`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Fâsit metin: "${t.prefix}" ile başlamalı.`
          : t.format === `ends_with`
            ? `Fâsit metin: "${t.suffix}" ile bitmeli.`
            : t.format === `includes`
              ? `Fâsit metin: "${t.includes}" ihtivâ etmeli.`
              : t.format === `regex`
                ? `Fâsit metin: ${t.pattern} nakşına uymalı.`
                : `Fâsit ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Fâsit sayı: ${e.divisor} katı olmalıydı.`;
      case `unrecognized_keys`:
        return `Tanınmayan anahtar ${e.keys.length > 1 ? `s` : ``}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `${e.origin} için tanınmayan anahtar var.`;
      case `invalid_union`:
        return `Giren tanınamadı.`;
      case `invalid_element`:
        return `${e.origin} için tanınmayan kıymet var.`;
      default:
        return `Kıymet tanınamadı.`;
    }
  };
};
function ho() {
  return { localeError: mo() };
}
var go = () => {
  let e = {
    string: { unit: `توکي`, verb: `ولري` },
    file: { unit: `بایټس`, verb: `ولري` },
    array: { unit: `توکي`, verb: `ولري` },
    set: { unit: `توکي`, verb: `ولري` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `ورودي`,
      email: `بریښنالیک`,
      url: `یو آر ال`,
      emoji: `ایموجي`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `نیټه او وخت`,
      date: `نېټه`,
      time: `وخت`,
      duration: `موده`,
      ipv4: `د IPv4 پته`,
      ipv6: `د IPv6 پته`,
      cidrv4: `د IPv4 ساحه`,
      cidrv6: `د IPv6 ساحه`,
      base64: `base64-encoded متن`,
      base64url: `base64url-encoded متن`,
      json_string: `JSON متن`,
      e164: `د E.164 شمېره`,
      jwt: `JWT`,
      template_literal: `ورودي`,
    },
    r = { nan: `NaN`, number: `عدد`, array: `ارې` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `ناسم ورودي: باید instanceof ${e.expected} وای, مګر ${i} ترلاسه شو`
          : `ناسم ورودي: باید ${t} وای, مګر ${i} ترلاسه شو`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `ناسم ورودي: باید ${x(e.values[0])} وای`
          : `ناسم انتخاب: باید یو له ${p(e.values, `|`)} څخه وای`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `ډیر لوی: ${e.origin ?? `ارزښت`} باید ${n}${e.maximum.toString()} ${r.unit ?? `عنصرونه`} ولري`
          : `ډیر لوی: ${e.origin ?? `ارزښت`} باید ${n}${e.maximum.toString()} وي`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `ډیر کوچنی: ${e.origin} باید ${n}${e.minimum.toString()} ${r.unit} ولري`
          : `ډیر کوچنی: ${e.origin} باید ${n}${e.minimum.toString()} وي`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `ناسم متن: باید د "${t.prefix}" سره پیل شي`
          : t.format === `ends_with`
            ? `ناسم متن: باید د "${t.suffix}" سره پای ته ورسيږي`
            : t.format === `includes`
              ? `ناسم متن: باید "${t.includes}" ولري`
              : t.format === `regex`
                ? `ناسم متن: باید د ${t.pattern} سره مطابقت ولري`
                : `${n[t.format] ?? e.format} ناسم دی`;
      }
      case `not_multiple_of`:
        return `ناسم عدد: باید د ${e.divisor} مضرب وي`;
      case `unrecognized_keys`:
        return `ناسم ${e.keys.length > 1 ? `کلیډونه` : `کلیډ`}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `ناسم کلیډ په ${e.origin} کې`;
      case `invalid_union`:
        return `ناسمه ورودي`;
      case `invalid_element`:
        return `ناسم عنصر په ${e.origin} کې`;
      default:
        return `ناسمه ورودي`;
    }
  };
};
function _o() {
  return { localeError: go() };
}
var vo = () => {
  let e = {
    string: { unit: `znaków`, verb: `mieć` },
    file: { unit: `bajtów`, verb: `mieć` },
    array: { unit: `elementów`, verb: `mieć` },
    set: { unit: `elementów`, verb: `mieć` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `wyrażenie`,
      email: `adres email`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `data i godzina w formacie ISO`,
      date: `data w formacie ISO`,
      time: `godzina w formacie ISO`,
      duration: `czas trwania ISO`,
      ipv4: `adres IPv4`,
      ipv6: `adres IPv6`,
      cidrv4: `zakres IPv4`,
      cidrv6: `zakres IPv6`,
      base64: `ciąg znaków zakodowany w formacie base64`,
      base64url: `ciąg znaków zakodowany w formacie base64url`,
      json_string: `ciąg znaków w formacie JSON`,
      e164: `liczba E.164`,
      jwt: `JWT`,
      template_literal: `wejście`,
    },
    r = { nan: `NaN`, number: `liczba`, array: `tablica` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Nieprawidłowe dane wejściowe: oczekiwano instanceof ${e.expected}, otrzymano ${i}`
          : `Nieprawidłowe dane wejściowe: oczekiwano ${t}, otrzymano ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Nieprawidłowe dane wejściowe: oczekiwano ${x(e.values[0])}`
          : `Nieprawidłowa opcja: oczekiwano jednej z wartości ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `Za duża wartość: oczekiwano, że ${e.origin ?? `wartość`} będzie mieć ${n}${e.maximum.toString()} ${r.unit ?? `elementów`}`
          : `Zbyt duż(y/a/e): oczekiwano, że ${e.origin ?? `wartość`} będzie wynosić ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `Za mała wartość: oczekiwano, że ${e.origin ?? `wartość`} będzie mieć ${n}${e.minimum.toString()} ${r.unit ?? `elementów`}`
          : `Zbyt mał(y/a/e): oczekiwano, że ${e.origin ?? `wartość`} będzie wynosić ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Nieprawidłowy ciąg znaków: musi zaczynać się od "${t.prefix}"`
          : t.format === `ends_with`
            ? `Nieprawidłowy ciąg znaków: musi kończyć się na "${t.suffix}"`
            : t.format === `includes`
              ? `Nieprawidłowy ciąg znaków: musi zawierać "${t.includes}"`
              : t.format === `regex`
                ? `Nieprawidłowy ciąg znaków: musi odpowiadać wzorcowi ${t.pattern}`
                : `Nieprawidłow(y/a/e) ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Nieprawidłowa liczba: musi być wielokrotnością ${e.divisor}`;
      case `unrecognized_keys`:
        return `Nierozpoznane klucze${e.keys.length > 1 ? `s` : ``}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Nieprawidłowy klucz w ${e.origin}`;
      case `invalid_union`:
        return `Nieprawidłowe dane wejściowe`;
      case `invalid_element`:
        return `Nieprawidłowa wartość w ${e.origin}`;
      default:
        return `Nieprawidłowe dane wejściowe`;
    }
  };
};
function yo() {
  return { localeError: vo() };
}
var bo = () => {
  let e = {
    string: { unit: `caracteres`, verb: `ter` },
    file: { unit: `bytes`, verb: `ter` },
    array: { unit: `itens`, verb: `ter` },
    set: { unit: `itens`, verb: `ter` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `padrão`,
      email: `endereço de e-mail`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `data e hora ISO`,
      date: `data ISO`,
      time: `hora ISO`,
      duration: `duração ISO`,
      ipv4: `endereço IPv4`,
      ipv6: `endereço IPv6`,
      cidrv4: `faixa de IPv4`,
      cidrv6: `faixa de IPv6`,
      base64: `texto codificado em base64`,
      base64url: `URL codificada em base64`,
      json_string: `texto JSON`,
      e164: `número E.164`,
      jwt: `JWT`,
      template_literal: `entrada`,
    },
    r = { nan: `NaN`, number: `número`, null: `nulo` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Tipo inválido: esperado instanceof ${e.expected}, recebido ${i}`
          : `Tipo inválido: esperado ${t}, recebido ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Entrada inválida: esperado ${x(e.values[0])}`
          : `Opção inválida: esperada uma das ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `Muito grande: esperado que ${e.origin ?? `valor`} tivesse ${n}${e.maximum.toString()} ${r.unit ?? `elementos`}`
          : `Muito grande: esperado que ${e.origin ?? `valor`} fosse ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `Muito pequeno: esperado que ${e.origin} tivesse ${n}${e.minimum.toString()} ${r.unit}`
          : `Muito pequeno: esperado que ${e.origin} fosse ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Texto inválido: deve começar com "${t.prefix}"`
          : t.format === `ends_with`
            ? `Texto inválido: deve terminar com "${t.suffix}"`
            : t.format === `includes`
              ? `Texto inválido: deve incluir "${t.includes}"`
              : t.format === `regex`
                ? `Texto inválido: deve corresponder ao padrão ${t.pattern}`
                : `${n[t.format] ?? e.format} inválido`;
      }
      case `not_multiple_of`:
        return `Número inválido: deve ser múltiplo de ${e.divisor}`;
      case `unrecognized_keys`:
        return `Chave${e.keys.length > 1 ? `s` : ``} desconhecida${e.keys.length > 1 ? `s` : ``}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Chave inválida em ${e.origin}`;
      case `invalid_union`:
        return `Entrada inválida`;
      case `invalid_element`:
        return `Valor inválido em ${e.origin}`;
      default:
        return `Campo inválido`;
    }
  };
};
function xo() {
  return { localeError: bo() };
}
var So = () => {
  let e = {
    string: { unit: `caractere`, verb: `să aibă` },
    file: { unit: `octeți`, verb: `să aibă` },
    array: { unit: `elemente`, verb: `să aibă` },
    set: { unit: `elemente`, verb: `să aibă` },
    map: { unit: `intrări`, verb: `să aibă` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `intrare`,
      email: `adresă de email`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `dată și oră ISO`,
      date: `dată ISO`,
      time: `oră ISO`,
      duration: `durată ISO`,
      ipv4: `adresă IPv4`,
      ipv6: `adresă IPv6`,
      mac: `adresă MAC`,
      cidrv4: `interval IPv4`,
      cidrv6: `interval IPv6`,
      base64: `șir codat base64`,
      base64url: `șir codat base64url`,
      json_string: `șir JSON`,
      e164: `număr E.164`,
      jwt: `JWT`,
      template_literal: `intrare`,
    },
    r = {
      nan: `NaN`,
      string: `șir`,
      number: `număr`,
      boolean: `boolean`,
      function: `funcție`,
      array: `matrice`,
      object: `obiect`,
      undefined: `nedefinit`,
      symbol: `simbol`,
      bigint: `număr mare`,
      void: `void`,
      never: `never`,
      map: `hartă`,
      set: `set`,
    };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input);
        return `Intrare invalidă: așteptat ${t}, primit ${r[n] ?? n}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Intrare invalidă: așteptat ${x(e.values[0])}`
          : `Opțiune invalidă: așteptat una dintre ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `Prea mare: așteptat ca ${e.origin ?? `valoarea`} ${r.verb} ${n}${e.maximum.toString()} ${r.unit ?? `elemente`}`
          : `Prea mare: așteptat ca ${e.origin ?? `valoarea`} să fie ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `Prea mic: așteptat ca ${e.origin} ${r.verb} ${n}${e.minimum.toString()} ${r.unit}`
          : `Prea mic: așteptat ca ${e.origin} să fie ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Șir invalid: trebuie să înceapă cu "${t.prefix}"`
          : t.format === `ends_with`
            ? `Șir invalid: trebuie să se termine cu "${t.suffix}"`
            : t.format === `includes`
              ? `Șir invalid: trebuie să includă "${t.includes}"`
              : t.format === `regex`
                ? `Șir invalid: trebuie să se potrivească cu modelul ${t.pattern}`
                : `Format invalid: ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Număr invalid: trebuie să fie multiplu de ${e.divisor}`;
      case `unrecognized_keys`:
        return `Chei nerecunoscute: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Cheie invalidă în ${e.origin}`;
      case `invalid_union`:
        return `Intrare invalidă`;
      case `invalid_element`:
        return `Valoare invalidă în ${e.origin}`;
      default:
        return `Intrare invalidă`;
    }
  };
};
function Co() {
  return { localeError: So() };
}
function wo(e, t, n, r) {
  let i = Math.abs(e),
    a = i % 10,
    o = i % 100;
  return o >= 11 && o <= 19 ? r : a === 1 ? t : a >= 2 && a <= 4 ? n : r;
}
var To = () => {
  let e = {
    string: {
      unit: { one: `символ`, few: `символа`, many: `символов` },
      verb: `иметь`,
    },
    file: { unit: { one: `байт`, few: `байта`, many: `байт` }, verb: `иметь` },
    array: {
      unit: { one: `элемент`, few: `элемента`, many: `элементов` },
      verb: `иметь`,
    },
    set: {
      unit: { one: `элемент`, few: `элемента`, many: `элементов` },
      verb: `иметь`,
    },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `ввод`,
      email: `email адрес`,
      url: `URL`,
      emoji: `эмодзи`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO дата и время`,
      date: `ISO дата`,
      time: `ISO время`,
      duration: `ISO длительность`,
      ipv4: `IPv4 адрес`,
      ipv6: `IPv6 адрес`,
      cidrv4: `IPv4 диапазон`,
      cidrv6: `IPv6 диапазон`,
      base64: `строка в формате base64`,
      base64url: `строка в формате base64url`,
      json_string: `JSON строка`,
      e164: `номер E.164`,
      jwt: `JWT`,
      template_literal: `ввод`,
    },
    r = { nan: `NaN`, number: `число`, array: `массив` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Неверный ввод: ожидалось instanceof ${e.expected}, получено ${i}`
          : `Неверный ввод: ожидалось ${t}, получено ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Неверный ввод: ожидалось ${x(e.values[0])}`
          : `Неверный вариант: ожидалось одно из ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        if (r) {
          let t = wo(Number(e.maximum), r.unit.one, r.unit.few, r.unit.many);
          return `Слишком большое значение: ожидалось, что ${e.origin ?? `значение`} будет иметь ${n}${e.maximum.toString()} ${t}`;
        }
        return `Слишком большое значение: ожидалось, что ${e.origin ?? `значение`} будет ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        if (r) {
          let t = wo(Number(e.minimum), r.unit.one, r.unit.few, r.unit.many);
          return `Слишком маленькое значение: ожидалось, что ${e.origin} будет иметь ${n}${e.minimum.toString()} ${t}`;
        }
        return `Слишком маленькое значение: ожидалось, что ${e.origin} будет ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Неверная строка: должна начинаться с "${t.prefix}"`
          : t.format === `ends_with`
            ? `Неверная строка: должна заканчиваться на "${t.suffix}"`
            : t.format === `includes`
              ? `Неверная строка: должна содержать "${t.includes}"`
              : t.format === `regex`
                ? `Неверная строка: должна соответствовать шаблону ${t.pattern}`
                : `Неверный ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Неверное число: должно быть кратным ${e.divisor}`;
      case `unrecognized_keys`:
        return `Нераспознанн${e.keys.length > 1 ? `ые` : `ый`} ключ${e.keys.length > 1 ? `и` : ``}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Неверный ключ в ${e.origin}`;
      case `invalid_union`:
        return `Неверные входные данные`;
      case `invalid_element`:
        return `Неверное значение в ${e.origin}`;
      default:
        return `Неверные входные данные`;
    }
  };
};
function Eo() {
  return { localeError: To() };
}
var Do = () => {
  let e = {
    string: { unit: `znakov`, verb: `imeti` },
    file: { unit: `bajtov`, verb: `imeti` },
    array: { unit: `elementov`, verb: `imeti` },
    set: { unit: `elementov`, verb: `imeti` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `vnos`,
      email: `e-poštni naslov`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO datum in čas`,
      date: `ISO datum`,
      time: `ISO čas`,
      duration: `ISO trajanje`,
      ipv4: `IPv4 naslov`,
      ipv6: `IPv6 naslov`,
      cidrv4: `obseg IPv4`,
      cidrv6: `obseg IPv6`,
      base64: `base64 kodiran niz`,
      base64url: `base64url kodiran niz`,
      json_string: `JSON niz`,
      e164: `E.164 številka`,
      jwt: `JWT`,
      template_literal: `vnos`,
    },
    r = { nan: `NaN`, number: `število`, array: `tabela` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Neveljaven vnos: pričakovano instanceof ${e.expected}, prejeto ${i}`
          : `Neveljaven vnos: pričakovano ${t}, prejeto ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Neveljaven vnos: pričakovano ${x(e.values[0])}`
          : `Neveljavna možnost: pričakovano eno izmed ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `Preveliko: pričakovano, da bo ${e.origin ?? `vrednost`} imelo ${n}${e.maximum.toString()} ${r.unit ?? `elementov`}`
          : `Preveliko: pričakovano, da bo ${e.origin ?? `vrednost`} ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `Premajhno: pričakovano, da bo ${e.origin} imelo ${n}${e.minimum.toString()} ${r.unit}`
          : `Premajhno: pričakovano, da bo ${e.origin} ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Neveljaven niz: mora se začeti z "${t.prefix}"`
          : t.format === `ends_with`
            ? `Neveljaven niz: mora se končati z "${t.suffix}"`
            : t.format === `includes`
              ? `Neveljaven niz: mora vsebovati "${t.includes}"`
              : t.format === `regex`
                ? `Neveljaven niz: mora ustrezati vzorcu ${t.pattern}`
                : `Neveljaven ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Neveljavno število: mora biti večkratnik ${e.divisor}`;
      case `unrecognized_keys`:
        return `Neprepoznan${e.keys.length > 1 ? `i ključi` : ` ključ`}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Neveljaven ključ v ${e.origin}`;
      case `invalid_union`:
        return `Neveljaven vnos`;
      case `invalid_element`:
        return `Neveljavna vrednost v ${e.origin}`;
      default:
        return `Neveljaven vnos`;
    }
  };
};
function Oo() {
  return { localeError: Do() };
}
var ko = () => {
  let e = {
    string: { unit: `tecken`, verb: `att ha` },
    file: { unit: `bytes`, verb: `att ha` },
    array: { unit: `objekt`, verb: `att innehålla` },
    set: { unit: `objekt`, verb: `att innehålla` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `reguljärt uttryck`,
      email: `e-postadress`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO-datum och tid`,
      date: `ISO-datum`,
      time: `ISO-tid`,
      duration: `ISO-varaktighet`,
      ipv4: `IPv4-intervall`,
      ipv6: `IPv6-intervall`,
      cidrv4: `IPv4-spektrum`,
      cidrv6: `IPv6-spektrum`,
      base64: `base64-kodad sträng`,
      base64url: `base64url-kodad sträng`,
      json_string: `JSON-sträng`,
      e164: `E.164-nummer`,
      jwt: `JWT`,
      template_literal: `mall-literal`,
    },
    r = { nan: `NaN`, number: `antal`, array: `lista` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Ogiltig inmatning: förväntat instanceof ${e.expected}, fick ${i}`
          : `Ogiltig inmatning: förväntat ${t}, fick ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Ogiltig inmatning: förväntat ${x(e.values[0])}`
          : `Ogiltigt val: förväntade en av ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `För stor(t): förväntade ${e.origin ?? `värdet`} att ha ${n}${e.maximum.toString()} ${r.unit ?? `element`}`
          : `För stor(t): förväntat ${e.origin ?? `värdet`} att ha ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `För lite(t): förväntade ${e.origin ?? `värdet`} att ha ${n}${e.minimum.toString()} ${r.unit}`
          : `För lite(t): förväntade ${e.origin ?? `värdet`} att ha ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Ogiltig sträng: måste börja med "${t.prefix}"`
          : t.format === `ends_with`
            ? `Ogiltig sträng: måste sluta med "${t.suffix}"`
            : t.format === `includes`
              ? `Ogiltig sträng: måste innehålla "${t.includes}"`
              : t.format === `regex`
                ? `Ogiltig sträng: måste matcha mönstret "${t.pattern}"`
                : `Ogiltig(t) ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Ogiltigt tal: måste vara en multipel av ${e.divisor}`;
      case `unrecognized_keys`:
        return `${e.keys.length > 1 ? `Okända nycklar` : `Okänd nyckel`}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Ogiltig nyckel i ${e.origin ?? `värdet`}`;
      case `invalid_union`:
        return `Ogiltig input`;
      case `invalid_element`:
        return `Ogiltigt värde i ${e.origin ?? `värdet`}`;
      default:
        return `Ogiltig input`;
    }
  };
};
function Ao() {
  return { localeError: ko() };
}
var jo = () => {
  let e = {
    string: { unit: `எழுத்துக்கள்`, verb: `கொண்டிருக்க வேண்டும்` },
    file: { unit: `பைட்டுகள்`, verb: `கொண்டிருக்க வேண்டும்` },
    array: { unit: `உறுப்புகள்`, verb: `கொண்டிருக்க வேண்டும்` },
    set: { unit: `உறுப்புகள்`, verb: `கொண்டிருக்க வேண்டும்` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `உள்ளீடு`,
      email: `மின்னஞ்சல் முகவரி`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO தேதி நேரம்`,
      date: `ISO தேதி`,
      time: `ISO நேரம்`,
      duration: `ISO கால அளவு`,
      ipv4: `IPv4 முகவரி`,
      ipv6: `IPv6 முகவரி`,
      cidrv4: `IPv4 வரம்பு`,
      cidrv6: `IPv6 வரம்பு`,
      base64: `base64-encoded சரம்`,
      base64url: `base64url-encoded சரம்`,
      json_string: `JSON சரம்`,
      e164: `E.164 எண்`,
      jwt: `JWT`,
      template_literal: `input`,
    },
    r = { nan: `NaN`, number: `எண்`, array: `அணி`, null: `வெறுமை` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `தவறான உள்ளீடு: எதிர்பார்க்கப்பட்டது instanceof ${e.expected}, பெறப்பட்டது ${i}`
          : `தவறான உள்ளீடு: எதிர்பார்க்கப்பட்டது ${t}, பெறப்பட்டது ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `தவறான உள்ளீடு: எதிர்பார்க்கப்பட்டது ${x(e.values[0])}`
          : `தவறான விருப்பம்: எதிர்பார்க்கப்பட்டது ${p(e.values, `|`)} இல் ஒன்று`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `மிக பெரியது: எதிர்பார்க்கப்பட்டது ${e.origin ?? `மதிப்பு`} ${n}${e.maximum.toString()} ${r.unit ?? `உறுப்புகள்`} ஆக இருக்க வேண்டும்`
          : `மிக பெரியது: எதிர்பார்க்கப்பட்டது ${e.origin ?? `மதிப்பு`} ${n}${e.maximum.toString()} ஆக இருக்க வேண்டும்`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `மிகச் சிறியது: எதிர்பார்க்கப்பட்டது ${e.origin} ${n}${e.minimum.toString()} ${r.unit} ஆக இருக்க வேண்டும்`
          : `மிகச் சிறியது: எதிர்பார்க்கப்பட்டது ${e.origin} ${n}${e.minimum.toString()} ஆக இருக்க வேண்டும்`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `தவறான சரம்: "${t.prefix}" இல் தொடங்க வேண்டும்`
          : t.format === `ends_with`
            ? `தவறான சரம்: "${t.suffix}" இல் முடிவடைய வேண்டும்`
            : t.format === `includes`
              ? `தவறான சரம்: "${t.includes}" ஐ உள்ளடக்க வேண்டும்`
              : t.format === `regex`
                ? `தவறான சரம்: ${t.pattern} முறைபாட்டுடன் பொருந்த வேண்டும்`
                : `தவறான ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `தவறான எண்: ${e.divisor} இன் பலமாக இருக்க வேண்டும்`;
      case `unrecognized_keys`:
        return `அடையாளம் தெரியாத விசை${e.keys.length > 1 ? `கள்` : ``}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `${e.origin} இல் தவறான விசை`;
      case `invalid_union`:
        return `தவறான உள்ளீடு`;
      case `invalid_element`:
        return `${e.origin} இல் தவறான மதிப்பு`;
      default:
        return `தவறான உள்ளீடு`;
    }
  };
};
function Mo() {
  return { localeError: jo() };
}
var No = () => {
  let e = {
    string: { unit: `ตัวอักษร`, verb: `ควรมี` },
    file: { unit: `ไบต์`, verb: `ควรมี` },
    array: { unit: `รายการ`, verb: `ควรมี` },
    set: { unit: `รายการ`, verb: `ควรมี` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `ข้อมูลที่ป้อน`,
      email: `ที่อยู่อีเมล`,
      url: `URL`,
      emoji: `อิโมจิ`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `วันที่เวลาแบบ ISO`,
      date: `วันที่แบบ ISO`,
      time: `เวลาแบบ ISO`,
      duration: `ช่วงเวลาแบบ ISO`,
      ipv4: `ที่อยู่ IPv4`,
      ipv6: `ที่อยู่ IPv6`,
      cidrv4: `ช่วง IP แบบ IPv4`,
      cidrv6: `ช่วง IP แบบ IPv6`,
      base64: `ข้อความแบบ Base64`,
      base64url: `ข้อความแบบ Base64 สำหรับ URL`,
      json_string: `ข้อความแบบ JSON`,
      e164: `เบอร์โทรศัพท์ระหว่างประเทศ (E.164)`,
      jwt: `โทเคน JWT`,
      template_literal: `ข้อมูลที่ป้อน`,
    },
    r = {
      nan: `NaN`,
      number: `ตัวเลข`,
      array: `อาร์เรย์ (Array)`,
      null: `ไม่มีค่า (null)`,
    };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `ประเภทข้อมูลไม่ถูกต้อง: ควรเป็น instanceof ${e.expected} แต่ได้รับ ${i}`
          : `ประเภทข้อมูลไม่ถูกต้อง: ควรเป็น ${t} แต่ได้รับ ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `ค่าไม่ถูกต้อง: ควรเป็น ${x(e.values[0])}`
          : `ตัวเลือกไม่ถูกต้อง: ควรเป็นหนึ่งใน ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `ไม่เกิน` : `น้อยกว่า`,
          r = t(e.origin);
        return r
          ? `เกินกำหนด: ${e.origin ?? `ค่า`} ควรมี${n} ${e.maximum.toString()} ${r.unit ?? `รายการ`}`
          : `เกินกำหนด: ${e.origin ?? `ค่า`} ควรมี${n} ${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `อย่างน้อย` : `มากกว่า`,
          r = t(e.origin);
        return r
          ? `น้อยกว่ากำหนด: ${e.origin} ควรมี${n} ${e.minimum.toString()} ${r.unit}`
          : `น้อยกว่ากำหนด: ${e.origin} ควรมี${n} ${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `รูปแบบไม่ถูกต้อง: ข้อความต้องขึ้นต้นด้วย "${t.prefix}"`
          : t.format === `ends_with`
            ? `รูปแบบไม่ถูกต้อง: ข้อความต้องลงท้ายด้วย "${t.suffix}"`
            : t.format === `includes`
              ? `รูปแบบไม่ถูกต้อง: ข้อความต้องมี "${t.includes}" อยู่ในข้อความ`
              : t.format === `regex`
                ? `รูปแบบไม่ถูกต้อง: ต้องตรงกับรูปแบบที่กำหนด ${t.pattern}`
                : `รูปแบบไม่ถูกต้อง: ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `ตัวเลขไม่ถูกต้อง: ต้องเป็นจำนวนที่หารด้วย ${e.divisor} ได้ลงตัว`;
      case `unrecognized_keys`:
        return `พบคีย์ที่ไม่รู้จัก: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `คีย์ไม่ถูกต้องใน ${e.origin}`;
      case `invalid_union`:
        return `ข้อมูลไม่ถูกต้อง: ไม่ตรงกับรูปแบบยูเนียนที่กำหนดไว้`;
      case `invalid_element`:
        return `ข้อมูลไม่ถูกต้องใน ${e.origin}`;
      default:
        return `ข้อมูลไม่ถูกต้อง`;
    }
  };
};
function Po() {
  return { localeError: No() };
}
var Fo = () => {
  let e = {
    string: { unit: `karakter`, verb: `olmalı` },
    file: { unit: `bayt`, verb: `olmalı` },
    array: { unit: `öğe`, verb: `olmalı` },
    set: { unit: `öğe`, verb: `olmalı` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `girdi`,
      email: `e-posta adresi`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO tarih ve saat`,
      date: `ISO tarih`,
      time: `ISO saat`,
      duration: `ISO süre`,
      ipv4: `IPv4 adresi`,
      ipv6: `IPv6 adresi`,
      cidrv4: `IPv4 aralığı`,
      cidrv6: `IPv6 aralığı`,
      base64: `base64 ile şifrelenmiş metin`,
      base64url: `base64url ile şifrelenmiş metin`,
      json_string: `JSON dizesi`,
      e164: `E.164 sayısı`,
      jwt: `JWT`,
      template_literal: `Şablon dizesi`,
    },
    r = { nan: `NaN` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Geçersiz değer: beklenen instanceof ${e.expected}, alınan ${i}`
          : `Geçersiz değer: beklenen ${t}, alınan ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Geçersiz değer: beklenen ${x(e.values[0])}`
          : `Geçersiz seçenek: aşağıdakilerden biri olmalı: ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `Çok büyük: beklenen ${e.origin ?? `değer`} ${n}${e.maximum.toString()} ${r.unit ?? `öğe`}`
          : `Çok büyük: beklenen ${e.origin ?? `değer`} ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `Çok küçük: beklenen ${e.origin} ${n}${e.minimum.toString()} ${r.unit}`
          : `Çok küçük: beklenen ${e.origin} ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Geçersiz metin: "${t.prefix}" ile başlamalı`
          : t.format === `ends_with`
            ? `Geçersiz metin: "${t.suffix}" ile bitmeli`
            : t.format === `includes`
              ? `Geçersiz metin: "${t.includes}" içermeli`
              : t.format === `regex`
                ? `Geçersiz metin: ${t.pattern} desenine uymalı`
                : `Geçersiz ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Geçersiz sayı: ${e.divisor} ile tam bölünebilmeli`;
      case `unrecognized_keys`:
        return `Tanınmayan anahtar${e.keys.length > 1 ? `lar` : ``}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `${e.origin} içinde geçersiz anahtar`;
      case `invalid_union`:
        return `Geçersiz değer`;
      case `invalid_element`:
        return `${e.origin} içinde geçersiz değer`;
      default:
        return `Geçersiz değer`;
    }
  };
};
function Io() {
  return { localeError: Fo() };
}
var Lo = () => {
  let e = {
    string: { unit: `символів`, verb: `матиме` },
    file: { unit: `байтів`, verb: `матиме` },
    array: { unit: `елементів`, verb: `матиме` },
    set: { unit: `елементів`, verb: `матиме` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `вхідні дані`,
      email: `адреса електронної пошти`,
      url: `URL`,
      emoji: `емодзі`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `дата та час ISO`,
      date: `дата ISO`,
      time: `час ISO`,
      duration: `тривалість ISO`,
      ipv4: `адреса IPv4`,
      ipv6: `адреса IPv6`,
      cidrv4: `діапазон IPv4`,
      cidrv6: `діапазон IPv6`,
      base64: `рядок у кодуванні base64`,
      base64url: `рядок у кодуванні base64url`,
      json_string: `рядок JSON`,
      e164: `номер E.164`,
      jwt: `JWT`,
      template_literal: `вхідні дані`,
    },
    r = { nan: `NaN`, number: `число`, array: `масив` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Неправильні вхідні дані: очікується instanceof ${e.expected}, отримано ${i}`
          : `Неправильні вхідні дані: очікується ${t}, отримано ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Неправильні вхідні дані: очікується ${x(e.values[0])}`
          : `Неправильна опція: очікується одне з ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `Занадто велике: очікується, що ${e.origin ?? `значення`} ${r.verb} ${n}${e.maximum.toString()} ${r.unit ?? `елементів`}`
          : `Занадто велике: очікується, що ${e.origin ?? `значення`} буде ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `Занадто мале: очікується, що ${e.origin} ${r.verb} ${n}${e.minimum.toString()} ${r.unit}`
          : `Занадто мале: очікується, що ${e.origin} буде ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Неправильний рядок: повинен починатися з "${t.prefix}"`
          : t.format === `ends_with`
            ? `Неправильний рядок: повинен закінчуватися на "${t.suffix}"`
            : t.format === `includes`
              ? `Неправильний рядок: повинен містити "${t.includes}"`
              : t.format === `regex`
                ? `Неправильний рядок: повинен відповідати шаблону ${t.pattern}`
                : `Неправильний ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Неправильне число: повинно бути кратним ${e.divisor}`;
      case `unrecognized_keys`:
        return `Нерозпізнаний ключ${e.keys.length > 1 ? `і` : ``}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Неправильний ключ у ${e.origin}`;
      case `invalid_union`:
        return `Неправильні вхідні дані`;
      case `invalid_element`:
        return `Неправильне значення у ${e.origin}`;
      default:
        return `Неправильні вхідні дані`;
    }
  };
};
function Ro() {
  return { localeError: Lo() };
}
function zo() {
  return Ro();
}
var Bo = () => {
  let e = {
    string: { unit: `حروف`, verb: `ہونا` },
    file: { unit: `بائٹس`, verb: `ہونا` },
    array: { unit: `آئٹمز`, verb: `ہونا` },
    set: { unit: `آئٹمز`, verb: `ہونا` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `ان پٹ`,
      email: `ای میل ایڈریس`,
      url: `یو آر ایل`,
      emoji: `ایموجی`,
      uuid: `یو یو آئی ڈی`,
      uuidv4: `یو یو آئی ڈی وی 4`,
      uuidv6: `یو یو آئی ڈی وی 6`,
      nanoid: `نینو آئی ڈی`,
      guid: `جی یو آئی ڈی`,
      cuid: `سی یو آئی ڈی`,
      cuid2: `سی یو آئی ڈی 2`,
      ulid: `یو ایل آئی ڈی`,
      xid: `ایکس آئی ڈی`,
      ksuid: `کے ایس یو آئی ڈی`,
      datetime: `آئی ایس او ڈیٹ ٹائم`,
      date: `آئی ایس او تاریخ`,
      time: `آئی ایس او وقت`,
      duration: `آئی ایس او مدت`,
      ipv4: `آئی پی وی 4 ایڈریس`,
      ipv6: `آئی پی وی 6 ایڈریس`,
      cidrv4: `آئی پی وی 4 رینج`,
      cidrv6: `آئی پی وی 6 رینج`,
      base64: `بیس 64 ان کوڈڈ سٹرنگ`,
      base64url: `بیس 64 یو آر ایل ان کوڈڈ سٹرنگ`,
      json_string: `جے ایس او این سٹرنگ`,
      e164: `ای 164 نمبر`,
      jwt: `جے ڈبلیو ٹی`,
      template_literal: `ان پٹ`,
    },
    r = { nan: `NaN`, number: `نمبر`, array: `آرے`, null: `نل` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `غلط ان پٹ: instanceof ${e.expected} متوقع تھا، ${i} موصول ہوا`
          : `غلط ان پٹ: ${t} متوقع تھا، ${i} موصول ہوا`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `غلط ان پٹ: ${x(e.values[0])} متوقع تھا`
          : `غلط آپشن: ${p(e.values, `|`)} میں سے ایک متوقع تھا`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `بہت بڑا: ${e.origin ?? `ویلیو`} کے ${n}${e.maximum.toString()} ${r.unit ?? `عناصر`} ہونے متوقع تھے`
          : `بہت بڑا: ${e.origin ?? `ویلیو`} کا ${n}${e.maximum.toString()} ہونا متوقع تھا`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `بہت چھوٹا: ${e.origin} کے ${n}${e.minimum.toString()} ${r.unit} ہونے متوقع تھے`
          : `بہت چھوٹا: ${e.origin} کا ${n}${e.minimum.toString()} ہونا متوقع تھا`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `غلط سٹرنگ: "${t.prefix}" سے شروع ہونا چاہیے`
          : t.format === `ends_with`
            ? `غلط سٹرنگ: "${t.suffix}" پر ختم ہونا چاہیے`
            : t.format === `includes`
              ? `غلط سٹرنگ: "${t.includes}" شامل ہونا چاہیے`
              : t.format === `regex`
                ? `غلط سٹرنگ: پیٹرن ${t.pattern} سے میچ ہونا چاہیے`
                : `غلط ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `غلط نمبر: ${e.divisor} کا مضاعف ہونا چاہیے`;
      case `unrecognized_keys`:
        return `غیر تسلیم شدہ کی${e.keys.length > 1 ? `ز` : ``}: ${p(e.keys, `، `)}`;
      case `invalid_key`:
        return `${e.origin} میں غلط کی`;
      case `invalid_union`:
        return `غلط ان پٹ`;
      case `invalid_element`:
        return `${e.origin} میں غلط ویلیو`;
      default:
        return `غلط ان پٹ`;
    }
  };
};
function Vo() {
  return { localeError: Bo() };
}
var Ho = () => {
  let e = {
    string: { unit: `belgi`, verb: `bo‘lishi kerak` },
    file: { unit: `bayt`, verb: `bo‘lishi kerak` },
    array: { unit: `element`, verb: `bo‘lishi kerak` },
    set: { unit: `element`, verb: `bo‘lishi kerak` },
    map: { unit: `yozuv`, verb: `bo‘lishi kerak` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `kirish`,
      email: `elektron pochta manzili`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO sana va vaqti`,
      date: `ISO sana`,
      time: `ISO vaqt`,
      duration: `ISO davomiylik`,
      ipv4: `IPv4 manzil`,
      ipv6: `IPv6 manzil`,
      mac: `MAC manzil`,
      cidrv4: `IPv4 diapazon`,
      cidrv6: `IPv6 diapazon`,
      base64: `base64 kodlangan satr`,
      base64url: `base64url kodlangan satr`,
      json_string: `JSON satr`,
      e164: `E.164 raqam`,
      jwt: `JWT`,
      template_literal: `kirish`,
    },
    r = { nan: `NaN`, number: `raqam`, array: `massiv` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Noto‘g‘ri kirish: kutilgan instanceof ${e.expected}, qabul qilingan ${i}`
          : `Noto‘g‘ri kirish: kutilgan ${t}, qabul qilingan ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Noto‘g‘ri kirish: kutilgan ${x(e.values[0])}`
          : `Noto‘g‘ri variant: quyidagilardan biri kutilgan ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `Juda katta: kutilgan ${e.origin ?? `qiymat`} ${n}${e.maximum.toString()} ${r.unit} ${r.verb}`
          : `Juda katta: kutilgan ${e.origin ?? `qiymat`} ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `Juda kichik: kutilgan ${e.origin} ${n}${e.minimum.toString()} ${r.unit} ${r.verb}`
          : `Juda kichik: kutilgan ${e.origin} ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Noto‘g‘ri satr: "${t.prefix}" bilan boshlanishi kerak`
          : t.format === `ends_with`
            ? `Noto‘g‘ri satr: "${t.suffix}" bilan tugashi kerak`
            : t.format === `includes`
              ? `Noto‘g‘ri satr: "${t.includes}" ni o‘z ichiga olishi kerak`
              : t.format === `regex`
                ? `Noto‘g‘ri satr: ${t.pattern} shabloniga mos kelishi kerak`
                : `Noto‘g‘ri ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Noto‘g‘ri raqam: ${e.divisor} ning karralisi bo‘lishi kerak`;
      case `unrecognized_keys`:
        return `Noma’lum kalit${e.keys.length > 1 ? `lar` : ``}: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `${e.origin} dagi kalit noto‘g‘ri`;
      case `invalid_union`:
        return `Noto‘g‘ri kirish`;
      case `invalid_element`:
        return `${e.origin} da noto‘g‘ri qiymat`;
      default:
        return `Noto‘g‘ri kirish`;
    }
  };
};
function Uo() {
  return { localeError: Ho() };
}
var Wo = () => {
  let e = {
    string: { unit: `ký tự`, verb: `có` },
    file: { unit: `byte`, verb: `có` },
    array: { unit: `phần tử`, verb: `có` },
    set: { unit: `phần tử`, verb: `có` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `đầu vào`,
      email: `địa chỉ email`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ngày giờ ISO`,
      date: `ngày ISO`,
      time: `giờ ISO`,
      duration: `khoảng thời gian ISO`,
      ipv4: `địa chỉ IPv4`,
      ipv6: `địa chỉ IPv6`,
      cidrv4: `dải IPv4`,
      cidrv6: `dải IPv6`,
      base64: `chuỗi mã hóa base64`,
      base64url: `chuỗi mã hóa base64url`,
      json_string: `chuỗi JSON`,
      e164: `số E.164`,
      jwt: `JWT`,
      template_literal: `đầu vào`,
    },
    r = { nan: `NaN`, number: `số`, array: `mảng` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Đầu vào không hợp lệ: mong đợi instanceof ${e.expected}, nhận được ${i}`
          : `Đầu vào không hợp lệ: mong đợi ${t}, nhận được ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Đầu vào không hợp lệ: mong đợi ${x(e.values[0])}`
          : `Tùy chọn không hợp lệ: mong đợi một trong các giá trị ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `Quá lớn: mong đợi ${e.origin ?? `giá trị`} ${r.verb} ${n}${e.maximum.toString()} ${r.unit ?? `phần tử`}`
          : `Quá lớn: mong đợi ${e.origin ?? `giá trị`} ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `Quá nhỏ: mong đợi ${e.origin} ${r.verb} ${n}${e.minimum.toString()} ${r.unit}`
          : `Quá nhỏ: mong đợi ${e.origin} ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Chuỗi không hợp lệ: phải bắt đầu bằng "${t.prefix}"`
          : t.format === `ends_with`
            ? `Chuỗi không hợp lệ: phải kết thúc bằng "${t.suffix}"`
            : t.format === `includes`
              ? `Chuỗi không hợp lệ: phải bao gồm "${t.includes}"`
              : t.format === `regex`
                ? `Chuỗi không hợp lệ: phải khớp với mẫu ${t.pattern}`
                : `${n[t.format] ?? e.format} không hợp lệ`;
      }
      case `not_multiple_of`:
        return `Số không hợp lệ: phải là bội số của ${e.divisor}`;
      case `unrecognized_keys`:
        return `Khóa không được nhận dạng: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Khóa không hợp lệ trong ${e.origin}`;
      case `invalid_union`:
        return `Đầu vào không hợp lệ`;
      case `invalid_element`:
        return `Giá trị không hợp lệ trong ${e.origin}`;
      default:
        return `Đầu vào không hợp lệ`;
    }
  };
};
function Go() {
  return { localeError: Wo() };
}
var Ko = () => {
  let e = {
    string: { unit: `字符`, verb: `包含` },
    file: { unit: `字节`, verb: `包含` },
    array: { unit: `项`, verb: `包含` },
    set: { unit: `项`, verb: `包含` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `输入`,
      email: `电子邮件`,
      url: `URL`,
      emoji: `表情符号`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO日期时间`,
      date: `ISO日期`,
      time: `ISO时间`,
      duration: `ISO时长`,
      ipv4: `IPv4地址`,
      ipv6: `IPv6地址`,
      cidrv4: `IPv4网段`,
      cidrv6: `IPv6网段`,
      base64: `base64编码字符串`,
      base64url: `base64url编码字符串`,
      json_string: `JSON字符串`,
      e164: `E.164号码`,
      jwt: `JWT`,
      template_literal: `输入`,
    },
    r = { nan: `NaN`, number: `数字`, array: `数组`, null: `空值(null)` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `无效输入：期望 instanceof ${e.expected}，实际接收 ${i}`
          : `无效输入：期望 ${t}，实际接收 ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `无效输入：期望 ${x(e.values[0])}`
          : `无效选项：期望以下之一 ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `数值过大：期望 ${e.origin ?? `值`} ${n}${e.maximum.toString()} ${r.unit ?? `个元素`}`
          : `数值过大：期望 ${e.origin ?? `值`} ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `数值过小：期望 ${e.origin} ${n}${e.minimum.toString()} ${r.unit}`
          : `数值过小：期望 ${e.origin} ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `无效字符串：必须以 "${t.prefix}" 开头`
          : t.format === `ends_with`
            ? `无效字符串：必须以 "${t.suffix}" 结尾`
            : t.format === `includes`
              ? `无效字符串：必须包含 "${t.includes}"`
              : t.format === `regex`
                ? `无效字符串：必须满足正则表达式 ${t.pattern}`
                : `无效${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `无效数字：必须是 ${e.divisor} 的倍数`;
      case `unrecognized_keys`:
        return `出现未知的键(key): ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `${e.origin} 中的键(key)无效`;
      case `invalid_union`:
        return `无效输入`;
      case `invalid_element`:
        return `${e.origin} 中包含无效值(value)`;
      default:
        return `无效输入`;
    }
  };
};
function qo() {
  return { localeError: Ko() };
}
var Jo = () => {
  let e = {
    string: { unit: `字元`, verb: `擁有` },
    file: { unit: `位元組`, verb: `擁有` },
    array: { unit: `項目`, verb: `擁有` },
    set: { unit: `項目`, verb: `擁有` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `輸入`,
      email: `郵件地址`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `ISO 日期時間`,
      date: `ISO 日期`,
      time: `ISO 時間`,
      duration: `ISO 期間`,
      ipv4: `IPv4 位址`,
      ipv6: `IPv6 位址`,
      cidrv4: `IPv4 範圍`,
      cidrv6: `IPv6 範圍`,
      base64: `base64 編碼字串`,
      base64url: `base64url 編碼字串`,
      json_string: `JSON 字串`,
      e164: `E.164 數值`,
      jwt: `JWT`,
      template_literal: `輸入`,
    },
    r = { nan: `NaN` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `無效的輸入值：預期為 instanceof ${e.expected}，但收到 ${i}`
          : `無效的輸入值：預期為 ${t}，但收到 ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `無效的輸入值：預期為 ${x(e.values[0])}`
          : `無效的選項：預期為以下其中之一 ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `數值過大：預期 ${e.origin ?? `值`} 應為 ${n}${e.maximum.toString()} ${r.unit ?? `個元素`}`
          : `數值過大：預期 ${e.origin ?? `值`} 應為 ${n}${e.maximum.toString()}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `數值過小：預期 ${e.origin} 應為 ${n}${e.minimum.toString()} ${r.unit}`
          : `數值過小：預期 ${e.origin} 應為 ${n}${e.minimum.toString()}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `無效的字串：必須以 "${t.prefix}" 開頭`
          : t.format === `ends_with`
            ? `無效的字串：必須以 "${t.suffix}" 結尾`
            : t.format === `includes`
              ? `無效的字串：必須包含 "${t.includes}"`
              : t.format === `regex`
                ? `無效的字串：必須符合格式 ${t.pattern}`
                : `無效的 ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `無效的數字：必須為 ${e.divisor} 的倍數`;
      case `unrecognized_keys`:
        return `無法識別的鍵值${e.keys.length > 1 ? `們` : ``}：${p(e.keys, `、`)}`;
      case `invalid_key`:
        return `${e.origin} 中有無效的鍵值`;
      case `invalid_union`:
        return `無效的輸入值`;
      case `invalid_element`:
        return `${e.origin} 中有無效的值`;
      default:
        return `無效的輸入值`;
    }
  };
};
function Yo() {
  return { localeError: Jo() };
}
var Xo = () => {
  let e = {
    string: { unit: `àmi`, verb: `ní` },
    file: { unit: `bytes`, verb: `ní` },
    array: { unit: `nkan`, verb: `ní` },
    set: { unit: `nkan`, verb: `ní` },
  };
  function t(t) {
    return e[t] ?? null;
  }
  let n = {
      regex: `ẹ̀rọ ìbáwọlé`,
      email: `àdírẹ́sì ìmẹ́lì`,
      url: `URL`,
      emoji: `emoji`,
      uuid: `UUID`,
      uuidv4: `UUIDv4`,
      uuidv6: `UUIDv6`,
      nanoid: `nanoid`,
      guid: `GUID`,
      cuid: `cuid`,
      cuid2: `cuid2`,
      ulid: `ULID`,
      xid: `XID`,
      ksuid: `KSUID`,
      datetime: `àkókò ISO`,
      date: `ọjọ́ ISO`,
      time: `àkókò ISO`,
      duration: `àkókò tó pé ISO`,
      ipv4: `àdírẹ́sì IPv4`,
      ipv6: `àdírẹ́sì IPv6`,
      cidrv4: `àgbègbè IPv4`,
      cidrv6: `àgbègbè IPv6`,
      base64: `ọ̀rọ̀ tí a kọ́ ní base64`,
      base64url: `ọ̀rọ̀ base64url`,
      json_string: `ọ̀rọ̀ JSON`,
      e164: `nọ́mbà E.164`,
      jwt: `JWT`,
      template_literal: `ẹ̀rọ ìbáwọlé`,
    },
    r = { nan: `NaN`, number: `nọ́mbà`, array: `akopọ` };
  return (e) => {
    switch (e.code) {
      case `invalid_type`: {
        let t = r[e.expected] ?? e.expected,
          n = w(e.input),
          i = r[n] ?? n;
        return /^[A-Z]/.test(e.expected)
          ? `Ìbáwọlé aṣìṣe: a ní láti fi instanceof ${e.expected}, àmọ̀ a rí ${i}`
          : `Ìbáwọlé aṣìṣe: a ní láti fi ${t}, àmọ̀ a rí ${i}`;
      }
      case `invalid_value`:
        return e.values.length === 1
          ? `Ìbáwọlé aṣìṣe: a ní láti fi ${x(e.values[0])}`
          : `Àṣàyàn aṣìṣe: yan ọ̀kan lára ${p(e.values, `|`)}`;
      case `too_big`: {
        let n = e.inclusive ? `<=` : `<`,
          r = t(e.origin);
        return r
          ? `Tó pọ̀ jù: a ní láti jẹ́ pé ${e.origin ?? `iye`} ${r.verb} ${n}${e.maximum} ${r.unit}`
          : `Tó pọ̀ jù: a ní láti jẹ́ ${n}${e.maximum}`;
      }
      case `too_small`: {
        let n = e.inclusive ? `>=` : `>`,
          r = t(e.origin);
        return r
          ? `Kéré ju: a ní láti jẹ́ pé ${e.origin} ${r.verb} ${n}${e.minimum} ${r.unit}`
          : `Kéré ju: a ní láti jẹ́ ${n}${e.minimum}`;
      }
      case `invalid_format`: {
        let t = e;
        return t.format === `starts_with`
          ? `Ọ̀rọ̀ aṣìṣe: gbọ́dọ̀ bẹ̀rẹ̀ pẹ̀lú "${t.prefix}"`
          : t.format === `ends_with`
            ? `Ọ̀rọ̀ aṣìṣe: gbọ́dọ̀ parí pẹ̀lú "${t.suffix}"`
            : t.format === `includes`
              ? `Ọ̀rọ̀ aṣìṣe: gbọ́dọ̀ ní "${t.includes}"`
              : t.format === `regex`
                ? `Ọ̀rọ̀ aṣìṣe: gbọ́dọ̀ bá àpẹẹrẹ mu ${t.pattern}`
                : `Aṣìṣe: ${n[t.format] ?? e.format}`;
      }
      case `not_multiple_of`:
        return `Nọ́mbà aṣìṣe: gbọ́dọ̀ jẹ́ èyà pípín ti ${e.divisor}`;
      case `unrecognized_keys`:
        return `Bọtìnì àìmọ̀: ${p(e.keys, `, `)}`;
      case `invalid_key`:
        return `Bọtìnì aṣìṣe nínú ${e.origin}`;
      case `invalid_union`:
        return `Ìbáwọlé aṣìṣe`;
      case `invalid_element`:
        return `Iye aṣìṣe nínú ${e.origin}`;
      default:
        return `Ìbáwọlé aṣìṣe`;
    }
  };
};
function Zo() {
  return { localeError: Xo() };
}
var Qo = e.r({
    ar: () => Qi,
    az: () => ea,
    be: () => ra,
    bg: () => aa,
    ca: () => sa,
    cs: () => la,
    da: () => da,
    de: () => pa,
    el: () => ha,
    en: () => _a,
    eo: () => ya,
    es: () => xa,
    fa: () => Ca,
    fi: () => Ta,
    fr: () => Da,
    frCA: () => ka,
    he: () => ja,
    hr: () => Na,
    hu: () => Fa,
    hy: () => za,
    id: () => Va,
    is: () => Ua,
    it: () => Ga,
    ja: () => qa,
    ka: () => Ya,
    kh: () => Qa,
    km: () => Za,
    ko: () => eo,
    lt: () => io,
    mk: () => oo,
    ms: () => co,
    nl: () => uo,
    no: () => po,
    ota: () => ho,
    pl: () => yo,
    ps: () => _o,
    pt: () => xo,
    ro: () => Co,
    ru: () => Eo,
    sl: () => Oo,
    sv: () => Ao,
    ta: () => Mo,
    th: () => Po,
    tr: () => Io,
    ua: () => zo,
    uk: () => Ro,
    ur: () => Vo,
    uz: () => Uo,
    vi: () => Go,
    yo: () => Zo,
    zhCN: () => qo,
    zhTW: () => Yo,
  }),
  $o,
  es = Symbol(`ZodOutput`),
  ts = Symbol(`ZodInput`),
  ns = class {
    constructor() {
      ((this._map = new WeakMap()), (this._idmap = new Map()));
    }
    add(e, ...t) {
      let n = t[0];
      return (
        this._map.set(e, n),
        n && typeof n == `object` && `id` in n && this._idmap.set(n.id, e),
        this
      );
    }
    clear() {
      return ((this._map = new WeakMap()), (this._idmap = new Map()), this);
    }
    remove(e) {
      let t = this._map.get(e);
      return (
        t && typeof t == `object` && `id` in t && this._idmap.delete(t.id),
        this._map.delete(e),
        this
      );
    }
    get(e) {
      let t = e._zod.parent;
      if (t) {
        let n = { ...(this.get(t) ?? {}) };
        delete n.id;
        let r = { ...n, ...this._map.get(e) };
        return Object.keys(r).length ? r : void 0;
      }
      return this._map.get(e);
    }
    has(e) {
      return this._map.has(e);
    }
  };
function rs() {
  return new ns();
}
($o = globalThis).__zod_globalRegistry ?? ($o.__zod_globalRegistry = rs());
var k = globalThis.__zod_globalRegistry;
function is(e, t) {
  return new e({ type: `string`, ...b(t) });
}
function as(e, t) {
  return new e({ type: `string`, coerce: !0, ...b(t) });
}
function os(e, t) {
  return new e({
    type: `string`,
    format: `email`,
    check: `string_format`,
    abort: !1,
    ...b(t),
  });
}
function ss(e, t) {
  return new e({
    type: `string`,
    format: `guid`,
    check: `string_format`,
    abort: !1,
    ...b(t),
  });
}
function cs(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    ...b(t),
  });
}
function ls(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    version: `v4`,
    ...b(t),
  });
}
function us(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    version: `v6`,
    ...b(t),
  });
}
function ds(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    version: `v7`,
    ...b(t),
  });
}
function fs(e, t) {
  return new e({
    type: `string`,
    format: `url`,
    check: `string_format`,
    abort: !1,
    ...b(t),
  });
}
function ps(e, t) {
  return new e({
    type: `string`,
    format: `emoji`,
    check: `string_format`,
    abort: !1,
    ...b(t),
  });
}
function ms(e, t) {
  return new e({
    type: `string`,
    format: `nanoid`,
    check: `string_format`,
    abort: !1,
    ...b(t),
  });
}
function hs(e, t) {
  return new e({
    type: `string`,
    format: `cuid`,
    check: `string_format`,
    abort: !1,
    ...b(t),
  });
}
function gs(e, t) {
  return new e({
    type: `string`,
    format: `cuid2`,
    check: `string_format`,
    abort: !1,
    ...b(t),
  });
}
function _s(e, t) {
  return new e({
    type: `string`,
    format: `ulid`,
    check: `string_format`,
    abort: !1,
    ...b(t),
  });
}
function vs(e, t) {
  return new e({
    type: `string`,
    format: `xid`,
    check: `string_format`,
    abort: !1,
    ...b(t),
  });
}
function ys(e, t) {
  return new e({
    type: `string`,
    format: `ksuid`,
    check: `string_format`,
    abort: !1,
    ...b(t),
  });
}
function bs(e, t) {
  return new e({
    type: `string`,
    format: `ipv4`,
    check: `string_format`,
    abort: !1,
    ...b(t),
  });
}
function xs(e, t) {
  return new e({
    type: `string`,
    format: `ipv6`,
    check: `string_format`,
    abort: !1,
    ...b(t),
  });
}
function Ss(e, t) {
  return new e({
    type: `string`,
    format: `mac`,
    check: `string_format`,
    abort: !1,
    ...b(t),
  });
}
function Cs(e, t) {
  return new e({
    type: `string`,
    format: `cidrv4`,
    check: `string_format`,
    abort: !1,
    ...b(t),
  });
}
function ws(e, t) {
  return new e({
    type: `string`,
    format: `cidrv6`,
    check: `string_format`,
    abort: !1,
    ...b(t),
  });
}
function Ts(e, t) {
  return new e({
    type: `string`,
    format: `base64`,
    check: `string_format`,
    abort: !1,
    ...b(t),
  });
}
function Es(e, t) {
  return new e({
    type: `string`,
    format: `base64url`,
    check: `string_format`,
    abort: !1,
    ...b(t),
  });
}
function Ds(e, t) {
  return new e({
    type: `string`,
    format: `e164`,
    check: `string_format`,
    abort: !1,
    ...b(t),
  });
}
function Os(e, t) {
  return new e({
    type: `string`,
    format: `jwt`,
    check: `string_format`,
    abort: !1,
    ...b(t),
  });
}
var ks = { Any: null, Minute: -1, Second: 0, Millisecond: 3, Microsecond: 6 };
function As(e, t) {
  return new e({
    type: `string`,
    format: `datetime`,
    check: `string_format`,
    offset: !1,
    local: !1,
    precision: null,
    ...b(t),
  });
}
function js(e, t) {
  return new e({
    type: `string`,
    format: `date`,
    check: `string_format`,
    ...b(t),
  });
}
function Ms(e, t) {
  return new e({
    type: `string`,
    format: `time`,
    check: `string_format`,
    precision: null,
    ...b(t),
  });
}
function Ns(e, t) {
  return new e({
    type: `string`,
    format: `duration`,
    check: `string_format`,
    ...b(t),
  });
}
function Ps(e, t) {
  return new e({ type: `number`, checks: [], ...b(t) });
}
function Fs(e, t) {
  return new e({ type: `number`, coerce: !0, checks: [], ...b(t) });
}
function Is(e, t) {
  return new e({
    type: `number`,
    check: `number_format`,
    abort: !1,
    format: `safeint`,
    ...b(t),
  });
}
function Ls(e, t) {
  return new e({
    type: `number`,
    check: `number_format`,
    abort: !1,
    format: `float32`,
    ...b(t),
  });
}
function Rs(e, t) {
  return new e({
    type: `number`,
    check: `number_format`,
    abort: !1,
    format: `float64`,
    ...b(t),
  });
}
function zs(e, t) {
  return new e({
    type: `number`,
    check: `number_format`,
    abort: !1,
    format: `int32`,
    ...b(t),
  });
}
function Bs(e, t) {
  return new e({
    type: `number`,
    check: `number_format`,
    abort: !1,
    format: `uint32`,
    ...b(t),
  });
}
function Vs(e, t) {
  return new e({ type: `boolean`, ...b(t) });
}
function Hs(e, t) {
  return new e({ type: `boolean`, coerce: !0, ...b(t) });
}
function Us(e, t) {
  return new e({ type: `bigint`, ...b(t) });
}
function Ws(e, t) {
  return new e({ type: `bigint`, coerce: !0, ...b(t) });
}
function Gs(e, t) {
  return new e({
    type: `bigint`,
    check: `bigint_format`,
    abort: !1,
    format: `int64`,
    ...b(t),
  });
}
function Ks(e, t) {
  return new e({
    type: `bigint`,
    check: `bigint_format`,
    abort: !1,
    format: `uint64`,
    ...b(t),
  });
}
function qs(e, t) {
  return new e({ type: `symbol`, ...b(t) });
}
function Js(e, t) {
  return new e({ type: `undefined`, ...b(t) });
}
function Ys(e, t) {
  return new e({ type: `null`, ...b(t) });
}
function Xs(e) {
  return new e({ type: `any` });
}
function Zs(e) {
  return new e({ type: `unknown` });
}
function Qs(e, t) {
  return new e({ type: `never`, ...b(t) });
}
function $s(e, t) {
  return new e({ type: `void`, ...b(t) });
}
function ec(e, t) {
  return new e({ type: `date`, ...b(t) });
}
function tc(e, t) {
  return new e({ type: `date`, coerce: !0, ...b(t) });
}
function nc(e, t) {
  return new e({ type: `nan`, ...b(t) });
}
function A(e, t) {
  return new zn({ check: `less_than`, ...b(t), value: e, inclusive: !1 });
}
function j(e, t) {
  return new zn({ check: `less_than`, ...b(t), value: e, inclusive: !0 });
}
function M(e, t) {
  return new Bn({ check: `greater_than`, ...b(t), value: e, inclusive: !1 });
}
function N(e, t) {
  return new Bn({ check: `greater_than`, ...b(t), value: e, inclusive: !0 });
}
function rc(e) {
  return M(0, e);
}
function ic(e) {
  return A(0, e);
}
function ac(e) {
  return j(0, e);
}
function oc(e) {
  return N(0, e);
}
function P(e, t) {
  return new Vn({ check: `multiple_of`, ...b(t), value: e });
}
function F(e, t) {
  return new Wn({ check: `max_size`, ...b(t), maximum: e });
}
function I(e, t) {
  return new Gn({ check: `min_size`, ...b(t), minimum: e });
}
function sc(e, t) {
  return new Kn({ check: `size_equals`, ...b(t), size: e });
}
function cc(e, t) {
  return new qn({ check: `max_length`, ...b(t), maximum: e });
}
function L(e, t) {
  return new Jn({ check: `min_length`, ...b(t), minimum: e });
}
function lc(e, t) {
  return new Yn({ check: `length_equals`, ...b(t), length: e });
}
function uc(e, t) {
  return new Zn({
    check: `string_format`,
    format: `regex`,
    ...b(t),
    pattern: e,
  });
}
function dc(e) {
  return new Qn({ check: `string_format`, format: `lowercase`, ...b(e) });
}
function fc(e) {
  return new $n({ check: `string_format`, format: `uppercase`, ...b(e) });
}
function pc(e, t) {
  return new er({
    check: `string_format`,
    format: `includes`,
    ...b(t),
    includes: e,
  });
}
function mc(e, t) {
  return new tr({
    check: `string_format`,
    format: `starts_with`,
    ...b(t),
    prefix: e,
  });
}
function hc(e, t) {
  return new nr({
    check: `string_format`,
    format: `ends_with`,
    ...b(t),
    suffix: e,
  });
}
function gc(e, t, n) {
  return new ir({ check: `property`, property: e, schema: t, ...b(n) });
}
function _c(e, t) {
  return new ar({ check: `mime_type`, mime: e, ...b(t) });
}
function R(e) {
  return new or({ check: `overwrite`, tx: e });
}
function vc(e) {
  return R((t) => t.normalize(e));
}
function yc() {
  return R((e) => e.trim());
}
function bc() {
  return R((e) => e.toLowerCase());
}
function xc() {
  return R((e) => e.toUpperCase());
}
function Sc() {
  return R((e) => me(e));
}
function Cc(e, t, n) {
  return new e({ type: `array`, element: t, ...b(n) });
}
function wc(e, t, n) {
  return new e({ type: `union`, options: t, ...b(n) });
}
function Tc(e, t, n) {
  return new e({ type: `union`, options: t, inclusive: !1, ...b(n) });
}
function Ec(e, t, n, r) {
  return new e({ type: `union`, options: n, discriminator: t, ...b(r) });
}
function Dc(e, t, n) {
  return new e({ type: `intersection`, left: t, right: n });
}
function Oc(e, t, n, r) {
  let i = n instanceof D;
  return new e({
    type: `tuple`,
    items: t,
    rest: i ? n : null,
    ...b(i ? r : n),
  });
}
function kc(e, t, n, r) {
  return new e({ type: `record`, keyType: t, valueType: n, ...b(r) });
}
function Ac(e, t, n, r) {
  return new e({ type: `map`, keyType: t, valueType: n, ...b(r) });
}
function jc(e, t, n) {
  return new e({ type: `set`, valueType: t, ...b(n) });
}
function Mc(e, t, n) {
  return new e({
    type: `enum`,
    entries: Array.isArray(t) ? Object.fromEntries(t.map((e) => [e, e])) : t,
    ...b(n),
  });
}
function Nc(e, t, n) {
  return new e({ type: `enum`, entries: t, ...b(n) });
}
function Pc(e, t, n) {
  return new e({
    type: `literal`,
    values: Array.isArray(t) ? t : [t],
    ...b(n),
  });
}
function Fc(e, t) {
  return new e({ type: `file`, ...b(t) });
}
function Ic(e, t) {
  return new e({ type: `transform`, transform: t });
}
function Lc(e, t) {
  return new e({ type: `optional`, innerType: t });
}
function Rc(e, t) {
  return new e({ type: `nullable`, innerType: t });
}
function zc(e, t, n) {
  return new e({
    type: `default`,
    innerType: t,
    get defaultValue() {
      return typeof n == `function` ? n() : ye(n);
    },
  });
}
function Bc(e, t, n) {
  return new e({ type: `nonoptional`, innerType: t, ...b(n) });
}
function Vc(e, t) {
  return new e({ type: `success`, innerType: t });
}
function Hc(e, t, n) {
  return new e({
    type: `catch`,
    innerType: t,
    catchValue: typeof n == `function` ? n : () => n,
  });
}
function Uc(e, t, n) {
  return new e({ type: `pipe`, in: t, out: n });
}
function Wc(e, t) {
  return new e({ type: `readonly`, innerType: t });
}
function Gc(e, t, n) {
  return new e({ type: `template_literal`, parts: t, ...b(n) });
}
function Kc(e, t) {
  return new e({ type: `lazy`, getter: t });
}
function qc(e, t) {
  return new e({ type: `promise`, innerType: t });
}
function Jc(e, t, n) {
  let r = b(n);
  return (
    (r.abort ??= !0),
    new e({ type: `custom`, check: `custom`, fn: t, ...r })
  );
}
function Yc(e, t, n) {
  return new e({ type: `custom`, check: `custom`, fn: t, ...b(n) });
}
function Xc(e, t) {
  let n = Zc(
    (t) => (
      (t.addIssue = (e) => {
        if (typeof e == `string`) t.issues.push(Be(e, t.value, n._zod.def));
        else {
          let r = e;
          (r.fatal && (r.continue = !1),
            (r.code ??= `custom`),
            (r.input ??= t.value),
            (r.inst ??= n),
            (r.continue ??= !n._zod.def.abort),
            t.issues.push(Be(r)));
        }
      }),
      e(t.value, t)
    ),
    t,
  );
  return n;
}
function Zc(e, t) {
  let n = new E({ check: `custom`, ...b(t) });
  return ((n._zod.check = e), n);
}
function Qc(e) {
  let t = new E({ check: `describe` });
  return (
    (t._zod.onattach = [
      (t) => {
        let n = k.get(t) ?? {};
        k.add(t, { ...n, description: e });
      },
    ]),
    (t._zod.check = () => {}),
    t
  );
}
function $c(e) {
  let t = new E({ check: `meta` });
  return (
    (t._zod.onattach = [
      (t) => {
        let n = k.get(t) ?? {};
        k.add(t, { ...n, ...e });
      },
    ]),
    (t._zod.check = () => {}),
    t
  );
}
function el(e, t) {
  let n = b(t),
    r = n.truthy ?? [`true`, `1`, `yes`, `on`, `y`, `enabled`],
    i = n.falsy ?? [`false`, `0`, `no`, `off`, `n`, `disabled`];
  n.case !== `sensitive` &&
    ((r = r.map((e) => (typeof e == `string` ? e.toLowerCase() : e))),
    (i = i.map((e) => (typeof e == `string` ? e.toLowerCase() : e))));
  let a = new Set(r),
    o = new Set(i),
    s = e.Codec ?? zi,
    c = e.Boolean ?? Br,
    l = new s({
      type: `pipe`,
      in: new (e.String ?? lr)({ type: `string`, error: n.error }),
      out: new c({ type: `boolean`, error: n.error }),
      transform: (e, t) => {
        let r = e;
        return (
          n.case !== `sensitive` && (r = r.toLowerCase()),
          a.has(r)
            ? !0
            : !o.has(r) &&
              (t.issues.push({
                code: `invalid_value`,
                expected: `stringbool`,
                values: [...a, ...o],
                input: t.value,
                inst: l,
                continue: !1,
              }),
              {})
        );
      },
      reverseTransform: (e, t) => (e === !0 ? r[0] || `true` : i[0] || `false`),
      error: n.error,
    });
  return l;
}
function tl(e, t, n, r = {}) {
  let i = b(r),
    a = {
      ...b(r),
      check: `string_format`,
      type: `string`,
      format: t,
      fn: typeof n == `function` ? n : (e) => n.test(e),
      ...i,
    };
  return (n instanceof RegExp && (a.pattern = n), new e(a));
}
function nl(e) {
  let t = e?.target ?? `draft-2020-12`;
  return (
    t === `draft-4` && (t = `draft-04`),
    t === `draft-7` && (t = `draft-07`),
    {
      processors: e.processors ?? {},
      metadataRegistry: e?.metadata ?? k,
      target: t,
      unrepresentable: e?.unrepresentable ?? `throw`,
      override: e?.override ?? (() => {}),
      io: e?.io ?? `output`,
      counter: 0,
      seen: new Map(),
      cycles: e?.cycles ?? `ref`,
      reused: e?.reused ?? `inline`,
      external: e?.external ?? void 0,
    }
  );
}
function z(e, t, n = { path: [], schemaPath: [] }) {
  var r;
  let i = e._zod.def,
    a = t.seen.get(e);
  if (a)
    return (
      a.count++,
      n.schemaPath.includes(e) && (a.cycle = n.path),
      a.schema
    );
  let o = { schema: {}, count: 1, cycle: void 0, path: n.path };
  t.seen.set(e, o);
  let s = e._zod.toJSONSchema?.();
  if (s) o.schema = s;
  else {
    let r = { ...n, schemaPath: [...n.schemaPath, e], path: n.path };
    if (e._zod.processJSONSchema) e._zod.processJSONSchema(t, o.schema, r);
    else {
      let n = o.schema,
        a = t.processors[i.type];
      if (!a)
        throw Error(
          `[toJSONSchema]: Non-representable type encountered: ${i.type}`,
        );
      a(e, t, n, r);
    }
    let a = e._zod.parent;
    a && ((o.ref ||= a), z(a, t, r), (t.seen.get(a).isParent = !0));
  }
  let c = t.metadataRegistry.get(e);
  return (
    c && Object.assign(o.schema, c),
    t.io === `input` &&
      B(e) &&
      (delete o.schema.examples, delete o.schema.default),
    t.io === `input` &&
      `_prefault` in o.schema &&
      ((r = o.schema).default ?? (r.default = o.schema._prefault)),
    delete o.schema._prefault,
    t.seen.get(e).schema
  );
}
function rl(e, t) {
  let n = e.seen.get(t);
  if (!n) throw Error(`Unprocessed schema. This is a bug in Zod.`);
  let r = new Map();
  for (let t of e.seen.entries()) {
    let n = e.metadataRegistry.get(t[0])?.id;
    if (n) {
      let e = r.get(n);
      if (e && e !== t[0])
        throw Error(
          `Duplicate schema id "${n}" detected during JSON Schema conversion. Two different schemas cannot share the same id when converted together.`,
        );
      r.set(n, t[0]);
    }
  }
  let i = (t) => {
      let r = e.target === `draft-2020-12` ? `$defs` : `definitions`;
      if (e.external) {
        let n = e.external.registry.get(t[0])?.id,
          i = e.external.uri ?? ((e) => e);
        if (n) return { ref: i(n) };
        let a = t[1].defId ?? t[1].schema.id ?? `schema${e.counter++}`;
        return (
          (t[1].defId = a),
          { defId: a, ref: `${i(`__shared`)}#/${r}/${a}` }
        );
      }
      if (t[1] === n) return { ref: `#` };
      let i = `#/${r}/`,
        a = t[1].schema.id ?? `__schema${e.counter++}`;
      return { defId: a, ref: i + a };
    },
    a = (e) => {
      if (e[1].schema.$ref) return;
      let t = e[1],
        { ref: n, defId: r } = i(e);
      ((t.def = { ...t.schema }), r && (t.defId = r));
      let a = t.schema;
      for (let e in a) delete a[e];
      a.$ref = n;
    };
  if (e.cycles === `throw`)
    for (let t of e.seen.entries()) {
      let e = t[1];
      if (e.cycle)
        throw Error(`Cycle detected: #/${e.cycle?.join(`/`)}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
    }
  for (let n of e.seen.entries()) {
    let r = n[1];
    if (t === n[0]) {
      a(n);
      continue;
    }
    if (e.external) {
      let r = e.external.registry.get(n[0])?.id;
      if (t !== n[0] && r) {
        a(n);
        continue;
      }
    }
    if (e.metadataRegistry.get(n[0])?.id) {
      a(n);
      continue;
    }
    if (r.cycle) {
      a(n);
      continue;
    }
    if (r.count > 1 && e.reused === `ref`) {
      a(n);
      continue;
    }
  }
}
function il(e, t) {
  let n = e.seen.get(t);
  if (!n) throw Error(`Unprocessed schema. This is a bug in Zod.`);
  let r = (t) => {
    let n = e.seen.get(t);
    if (n.ref === null) return;
    let i = n.def ?? n.schema,
      a = { ...i },
      o = n.ref;
    if (((n.ref = null), o)) {
      r(o);
      let n = e.seen.get(o),
        s = n.schema;
      if (
        (s.$ref &&
        (e.target === `draft-07` ||
          e.target === `draft-04` ||
          e.target === `openapi-3.0`)
          ? ((i.allOf = i.allOf ?? []), i.allOf.push(s))
          : Object.assign(i, s),
        Object.assign(i, a),
        t._zod.parent === o)
      )
        for (let e in i)
          e !== `$ref` && e !== `allOf` && (e in a || delete i[e]);
      if (s.$ref && n.def)
        for (let e in i)
          e !== `$ref` &&
            e !== `allOf` &&
            e in n.def &&
            JSON.stringify(i[e]) === JSON.stringify(n.def[e]) &&
            delete i[e];
    }
    let s = t._zod.parent;
    if (s && s !== o) {
      r(s);
      let t = e.seen.get(s);
      if (t?.schema.$ref && ((i.$ref = t.schema.$ref), t.def))
        for (let e in i)
          e !== `$ref` &&
            e !== `allOf` &&
            e in t.def &&
            JSON.stringify(i[e]) === JSON.stringify(t.def[e]) &&
            delete i[e];
    }
    e.override({ zodSchema: t, jsonSchema: i, path: n.path ?? [] });
  };
  for (let t of [...e.seen.entries()].reverse()) r(t[0]);
  let i = {};
  if (
    (e.target === `draft-2020-12`
      ? (i.$schema = `https://json-schema.org/draft/2020-12/schema`)
      : e.target === `draft-07`
        ? (i.$schema = `http://json-schema.org/draft-07/schema#`)
        : e.target === `draft-04`
          ? (i.$schema = `http://json-schema.org/draft-04/schema#`)
          : e.target,
    e.external?.uri)
  ) {
    let n = e.external.registry.get(t)?.id;
    if (!n) throw Error("Schema is missing an `id` property");
    i.$id = e.external.uri(n);
  }
  Object.assign(i, n.def ?? n.schema);
  let a = e.metadataRegistry.get(t)?.id;
  a !== void 0 && i.id === a && delete i.id;
  let o = e.external?.defs ?? {};
  for (let t of e.seen.entries()) {
    let e = t[1];
    e.def &&
      e.defId &&
      (e.def.id === e.defId && delete e.def.id, (o[e.defId] = e.def));
  }
  e.external ||
    (Object.keys(o).length > 0 &&
      (e.target === `draft-2020-12` ? (i.$defs = o) : (i.definitions = o)));
  try {
    let n = JSON.parse(JSON.stringify(i));
    return (
      Object.defineProperty(n, "~standard", {
        value: {
          ...t[`~standard`],
          jsonSchema: {
            input: ol(t, `input`, e.processors),
            output: ol(t, `output`, e.processors),
          },
        },
        enumerable: !1,
        writable: !1,
      }),
      n
    );
  } catch {
    throw Error(`Error converting schema to JSON.`);
  }
}
function B(e, t) {
  let n = t ?? { seen: new Set() };
  if (n.seen.has(e)) return !1;
  n.seen.add(e);
  let r = e._zod.def;
  if (r.type === `transform`) return !0;
  if (r.type === `array`) return B(r.element, n);
  if (r.type === `set`) return B(r.valueType, n);
  if (r.type === `lazy`) return B(r.getter(), n);
  if (
    r.type === `promise` ||
    r.type === `optional` ||
    r.type === `nonoptional` ||
    r.type === `nullable` ||
    r.type === `readonly` ||
    r.type === "default" ||
    r.type === `prefault`
  )
    return B(r.innerType, n);
  if (r.type === `intersection`) return B(r.left, n) || B(r.right, n);
  if (r.type === `record` || r.type === `map`)
    return B(r.keyType, n) || B(r.valueType, n);
  if (r.type === `pipe`)
    return e._zod.traits.has(`$ZodCodec`) ? !0 : B(r.in, n) || B(r.out, n);
  if (r.type === `object`) {
    for (let e in r.shape) if (B(r.shape[e], n)) return !0;
    return !1;
  }
  if (r.type === `union`) {
    for (let e of r.options) if (B(e, n)) return !0;
    return !1;
  }
  if (r.type === `tuple`) {
    for (let e of r.items) if (B(e, n)) return !0;
    return !!(r.rest && B(r.rest, n));
  }
  return !1;
}
var al =
    (e, t = {}) =>
    (n) => {
      let r = nl({ ...n, processors: t });
      return (z(e, r), rl(r, e), il(r, e));
    },
  ol =
    (e, t, n = {}) =>
    (r) => {
      let { libraryOptions: i, target: a } = r ?? {},
        o = nl({ ...(i ?? {}), target: a, io: t, processors: n });
      return (z(e, o), rl(o, e), il(o, e));
    },
  sl = {
    guid: `uuid`,
    url: `uri`,
    datetime: `date-time`,
    json_string: `json-string`,
    regex: ``,
  },
  cl = (e, t, n, r) => {
    let i = n;
    i.type = `string`;
    let {
      minimum: a,
      maximum: o,
      format: s,
      patterns: c,
      contentEncoding: l,
    } = e._zod.bag;
    if (
      (typeof a == `number` && (i.minLength = a),
      typeof o == `number` && (i.maxLength = o),
      s &&
        ((i.format = sl[s] ?? s),
        i.format === `` && delete i.format,
        s === `time` && delete i.format),
      l && (i.contentEncoding = l),
      c && c.size > 0)
    ) {
      let e = [...c];
      e.length === 1
        ? (i.pattern = e[0].source)
        : e.length > 1 &&
          (i.allOf = [
            ...e.map((e) => ({
              ...(t.target === `draft-07` ||
              t.target === `draft-04` ||
              t.target === `openapi-3.0`
                ? { type: `string` }
                : {}),
              pattern: e.source,
            })),
          ]);
    }
  },
  ll = (e, t, n, r) => {
    let i = n,
      {
        minimum: a,
        maximum: o,
        format: s,
        multipleOf: c,
        exclusiveMaximum: l,
        exclusiveMinimum: u,
      } = e._zod.bag;
    i.type = typeof s == `string` && s.includes(`int`) ? `integer` : `number`;
    let d = typeof u == `number` && u >= (a ?? -1 / 0),
      f = typeof l == `number` && l <= (o ?? 1 / 0),
      ee = t.target === `draft-04` || t.target === `openapi-3.0`;
    (d
      ? ee
        ? ((i.minimum = u), (i.exclusiveMinimum = !0))
        : (i.exclusiveMinimum = u)
      : typeof a == `number` && (i.minimum = a),
      f
        ? ee
          ? ((i.maximum = l), (i.exclusiveMaximum = !0))
          : (i.exclusiveMaximum = l)
        : typeof o == `number` && (i.maximum = o),
      typeof c == `number` && (i.multipleOf = c));
  },
  ul = (e, t, n, r) => {
    n.type = `boolean`;
  },
  dl = (e, t, n, r) => {
    if (t.unrepresentable === `throw`)
      throw Error(`BigInt cannot be represented in JSON Schema`);
  },
  fl = (e, t, n, r) => {
    if (t.unrepresentable === `throw`)
      throw Error(`Symbols cannot be represented in JSON Schema`);
  },
  pl = (e, t, n, r) => {
    t.target === `openapi-3.0`
      ? ((n.type = `string`), (n.nullable = !0), (n.enum = [null]))
      : (n.type = `null`);
  },
  ml = (e, t, n, r) => {
    if (t.unrepresentable === `throw`)
      throw Error(`Undefined cannot be represented in JSON Schema`);
  },
  hl = (e, t, n, r) => {
    if (t.unrepresentable === `throw`)
      throw Error(`Void cannot be represented in JSON Schema`);
  },
  gl = (e, t, n, r) => {
    n.not = {};
  },
  _l = (e, t, n, r) => {},
  vl = (e, t, n, r) => {},
  yl = (e, t, n, r) => {
    if (t.unrepresentable === `throw`)
      throw Error(`Date cannot be represented in JSON Schema`);
  },
  bl = (e, t, n, r) => {
    let i = e._zod.def,
      a = ne(i.entries);
    (a.every((e) => typeof e == `number`) && (n.type = `number`),
      a.every((e) => typeof e == `string`) && (n.type = `string`),
      (n.enum = a));
  },
  xl = (e, t, n, r) => {
    let i = e._zod.def,
      a = [];
    for (let e of i.values)
      if (e === void 0) {
        if (t.unrepresentable === `throw`)
          throw Error(
            "Literal `undefined` cannot be represented in JSON Schema",
          );
      } else if (typeof e == `bigint`) {
        if (t.unrepresentable === `throw`)
          throw Error(`BigInt literals cannot be represented in JSON Schema`);
        a.push(Number(e));
      } else a.push(e);
    if (a.length !== 0) {
      if (a.length === 1) {
        let e = a[0];
        ((n.type = e === null ? `null` : typeof e),
          t.target === `draft-04` || t.target === `openapi-3.0`
            ? (n.enum = [e])
            : (n.const = e));
      } else
        (a.every((e) => typeof e == `number`) && (n.type = `number`),
          a.every((e) => typeof e == `string`) && (n.type = `string`),
          a.every((e) => typeof e == `boolean`) && (n.type = `boolean`),
          a.every((e) => e === null) && (n.type = `null`),
          (n.enum = a));
    }
  },
  Sl = (e, t, n, r) => {
    if (t.unrepresentable === `throw`)
      throw Error(`NaN cannot be represented in JSON Schema`);
  },
  Cl = (e, t, n, r) => {
    let i = n,
      a = e._zod.pattern;
    if (!a) throw Error(`Pattern not found in template literal`);
    ((i.type = `string`), (i.pattern = a.source));
  },
  wl = (e, t, n, r) => {
    let i = n,
      a = { type: `string`, format: `binary`, contentEncoding: `binary` },
      { minimum: o, maximum: s, mime: c } = e._zod.bag;
    (o !== void 0 && (a.minLength = o),
      s !== void 0 && (a.maxLength = s),
      c
        ? c.length === 1
          ? ((a.contentMediaType = c[0]), Object.assign(i, a))
          : (Object.assign(i, a),
            (i.anyOf = c.map((e) => ({ contentMediaType: e }))))
        : Object.assign(i, a));
  },
  Tl = (e, t, n, r) => {
    n.type = `boolean`;
  },
  El = (e, t, n, r) => {
    if (t.unrepresentable === `throw`)
      throw Error(`Custom types cannot be represented in JSON Schema`);
  },
  Dl = (e, t, n, r) => {
    if (t.unrepresentable === `throw`)
      throw Error(`Function types cannot be represented in JSON Schema`);
  },
  Ol = (e, t, n, r) => {
    if (t.unrepresentable === `throw`)
      throw Error(`Transforms cannot be represented in JSON Schema`);
  },
  kl = (e, t, n, r) => {
    if (t.unrepresentable === `throw`)
      throw Error(`Map cannot be represented in JSON Schema`);
  },
  Al = (e, t, n, r) => {
    if (t.unrepresentable === `throw`)
      throw Error(`Set cannot be represented in JSON Schema`);
  },
  jl = (e, t, n, r) => {
    let i = n,
      a = e._zod.def,
      { minimum: o, maximum: s } = e._zod.bag;
    (typeof o == `number` && (i.minItems = o),
      typeof s == `number` && (i.maxItems = s),
      (i.type = `array`),
      (i.items = z(a.element, t, { ...r, path: [...r.path, `items`] })));
  },
  Ml = (e, t, n, r) => {
    let i = n,
      a = e._zod.def;
    ((i.type = `object`), (i.properties = {}));
    let o = a.shape;
    for (let e in o)
      i.properties[e] = z(o[e], t, {
        ...r,
        path: [...r.path, `properties`, e],
      });
    let s = new Set(Object.keys(o)),
      c = new Set(
        [...s].filter((e) => {
          let n = a.shape[e]._zod;
          return t.io === `input` ? n.optin === void 0 : n.optout === void 0;
        }),
      );
    (c.size > 0 && (i.required = Array.from(c)),
      a.catchall?._zod.def.type === `never`
        ? (i.additionalProperties = !1)
        : a.catchall
          ? a.catchall &&
            (i.additionalProperties = z(a.catchall, t, {
              ...r,
              path: [...r.path, `additionalProperties`],
            }))
          : t.io === `output` && (i.additionalProperties = !1));
  },
  Nl = (e, t, n, r) => {
    let i = e._zod.def,
      a = i.inclusive === !1,
      o = i.options.map((e, n) =>
        z(e, t, { ...r, path: [...r.path, a ? `oneOf` : `anyOf`, n] }),
      );
    a ? (n.oneOf = o) : (n.anyOf = o);
  },
  Pl = (e, t, n, r) => {
    let i = e._zod.def,
      a = z(i.left, t, { ...r, path: [...r.path, `allOf`, 0] }),
      o = z(i.right, t, { ...r, path: [...r.path, `allOf`, 1] }),
      s = (e) => `allOf` in e && Object.keys(e).length === 1;
    n.allOf = [...(s(a) ? a.allOf : [a]), ...(s(o) ? o.allOf : [o])];
  },
  Fl = (e, t, n, r) => {
    let i = n,
      a = e._zod.def;
    i.type = `array`;
    let o = t.target === `draft-2020-12` ? `prefixItems` : `items`,
      s =
        t.target === `draft-2020-12` || t.target === `openapi-3.0`
          ? `items`
          : `additionalItems`,
      c = a.items.map((e, n) => z(e, t, { ...r, path: [...r.path, o, n] })),
      l = a.rest
        ? z(a.rest, t, {
            ...r,
            path: [
              ...r.path,
              s,
              ...(t.target === `openapi-3.0` ? [a.items.length] : []),
            ],
          })
        : null;
    t.target === `draft-2020-12`
      ? ((i.prefixItems = c), l && (i.items = l))
      : t.target === `openapi-3.0`
        ? ((i.items = { anyOf: c }),
          l && i.items.anyOf.push(l),
          (i.minItems = c.length),
          l || (i.maxItems = c.length))
        : ((i.items = c), l && (i.additionalItems = l));
    let { minimum: u, maximum: d } = e._zod.bag;
    (typeof u == `number` && (i.minItems = u),
      typeof d == `number` && (i.maxItems = d));
  },
  Il = (e, t, n, r) => {
    let i = n,
      a = e._zod.def;
    i.type = `object`;
    let o = a.keyType,
      s = o._zod.bag?.patterns;
    if (a.mode === `loose` && s && s.size > 0) {
      let e = z(a.valueType, t, {
        ...r,
        path: [...r.path, `patternProperties`, `*`],
      });
      i.patternProperties = {};
      for (let t of s) i.patternProperties[t.source] = e;
    } else
      ((t.target === `draft-07` || t.target === `draft-2020-12`) &&
        (i.propertyNames = z(a.keyType, t, {
          ...r,
          path: [...r.path, `propertyNames`],
        })),
        (i.additionalProperties = z(a.valueType, t, {
          ...r,
          path: [...r.path, `additionalProperties`],
        })));
    let c = o._zod.values;
    if (c) {
      let e = [...c].filter(
        (e) => typeof e == `string` || typeof e == `number`,
      );
      e.length > 0 && (i.required = e);
    }
  },
  Ll = (e, t, n, r) => {
    let i = e._zod.def,
      a = z(i.innerType, t, r),
      o = t.seen.get(e);
    t.target === `openapi-3.0`
      ? ((o.ref = i.innerType), (n.nullable = !0))
      : (n.anyOf = [a, { type: `null` }]);
  },
  Rl = (e, t, n, r) => {
    let i = e._zod.def;
    z(i.innerType, t, r);
    let a = t.seen.get(e);
    a.ref = i.innerType;
  },
  zl = (e, t, n, r) => {
    let i = e._zod.def;
    z(i.innerType, t, r);
    let a = t.seen.get(e);
    ((a.ref = i.innerType),
      (n.default = JSON.parse(JSON.stringify(i.defaultValue))));
  },
  Bl = (e, t, n, r) => {
    let i = e._zod.def;
    z(i.innerType, t, r);
    let a = t.seen.get(e);
    ((a.ref = i.innerType),
      t.io === `input` &&
        (n._prefault = JSON.parse(JSON.stringify(i.defaultValue))));
  },
  Vl = (e, t, n, r) => {
    let i = e._zod.def;
    z(i.innerType, t, r);
    let a = t.seen.get(e);
    a.ref = i.innerType;
    let o;
    try {
      o = i.catchValue(void 0);
    } catch {
      throw Error(`Dynamic catch values are not supported in JSON Schema`);
    }
    n.default = o;
  },
  Hl = (e, t, n, r) => {
    let i = e._zod.def,
      a = i.in._zod.traits.has(`$ZodTransform`),
      o = t.io === `input` ? (a ? i.out : i.in) : i.out;
    z(o, t, r);
    let s = t.seen.get(e);
    s.ref = o;
  },
  Ul = (e, t, n, r) => {
    let i = e._zod.def;
    z(i.innerType, t, r);
    let a = t.seen.get(e);
    ((a.ref = i.innerType), (n.readOnly = !0));
  },
  Wl = (e, t, n, r) => {
    let i = e._zod.def;
    z(i.innerType, t, r);
    let a = t.seen.get(e);
    a.ref = i.innerType;
  },
  Gl = (e, t, n, r) => {
    let i = e._zod.def;
    z(i.innerType, t, r);
    let a = t.seen.get(e);
    a.ref = i.innerType;
  },
  Kl = (e, t, n, r) => {
    let i = e._zod.innerType;
    z(i, t, r);
    let a = t.seen.get(e);
    a.ref = i;
  },
  ql = {
    string: cl,
    number: ll,
    boolean: ul,
    bigint: dl,
    symbol: fl,
    null: pl,
    undefined: ml,
    void: hl,
    never: gl,
    any: _l,
    unknown: vl,
    date: yl,
    enum: bl,
    literal: xl,
    nan: Sl,
    template_literal: Cl,
    file: wl,
    success: Tl,
    custom: El,
    function: Dl,
    transform: Ol,
    map: kl,
    set: Al,
    array: jl,
    object: Ml,
    union: Nl,
    intersection: Pl,
    tuple: Fl,
    record: Il,
    nullable: Ll,
    nonoptional: Rl,
    default: zl,
    prefault: Bl,
    catch: Vl,
    pipe: Hl,
    readonly: Ul,
    promise: Wl,
    optional: Gl,
    lazy: Kl,
  };
function Jl(e, t) {
  if (`_idmap` in e) {
    let n = e,
      r = nl({ ...t, processors: ql }),
      i = {};
    for (let e of n._idmap.entries()) {
      let [t, n] = e;
      z(n, r);
    }
    let a = {};
    r.external = { registry: n, uri: t?.uri, defs: i };
    for (let e of n._idmap.entries()) {
      let [t, n] = e;
      (rl(r, n), (a[t] = il(r, n)));
    }
    return (
      Object.keys(i).length > 0 &&
        (a.__shared = {
          [r.target === `draft-2020-12` ? `$defs` : `definitions`]: i,
        }),
      { schemas: a }
    );
  }
  let n = nl({ ...t, processors: ql });
  return (z(e, n), rl(n, e), il(n, e));
}
var Yl = class {
    get metadataRegistry() {
      return this.ctx.metadataRegistry;
    }
    get target() {
      return this.ctx.target;
    }
    get unrepresentable() {
      return this.ctx.unrepresentable;
    }
    get override() {
      return this.ctx.override;
    }
    get io() {
      return this.ctx.io;
    }
    get counter() {
      return this.ctx.counter;
    }
    set counter(e) {
      this.ctx.counter = e;
    }
    get seen() {
      return this.ctx.seen;
    }
    constructor(e) {
      let t = e?.target ?? `draft-2020-12`;
      (t === `draft-4` && (t = `draft-04`),
        t === `draft-7` && (t = `draft-07`),
        (this.ctx = nl({
          processors: ql,
          target: t,
          ...(e?.metadata && { metadata: e.metadata }),
          ...(e?.unrepresentable && { unrepresentable: e.unrepresentable }),
          ...(e?.override && { override: e.override }),
          ...(e?.io && { io: e.io }),
        })));
    }
    process(e, t = { path: [], schemaPath: [] }) {
      return z(e, this.ctx, t);
    }
    emit(e, t) {
      (t &&
        (t.cycles && (this.ctx.cycles = t.cycles),
        t.reused && (this.ctx.reused = t.reused),
        t.external && (this.ctx.external = t.external)),
        rl(this.ctx, e));
      let { "~standard": n, ...r } = il(this.ctx, e);
      return r;
    }
  },
  Xl = e.r({}),
  Zl = e.r({
    $ZodAny: () => Kr,
    $ZodArray: () => Qr,
    $ZodAsyncError: () => a,
    $ZodBase64: () => jr,
    $ZodBase64URL: () => Nr,
    $ZodBigInt: () => Vr,
    $ZodBigIntFormat: () => Hr,
    $ZodBoolean: () => Br,
    $ZodCIDRv4: () => Or,
    $ZodCIDRv6: () => kr,
    $ZodCUID: () => gr,
    $ZodCUID2: () => _r,
    $ZodCatch: () => Fi,
    $ZodCheck: () => E,
    $ZodCheckBigIntFormat: () => Un,
    $ZodCheckEndsWith: () => nr,
    $ZodCheckGreaterThan: () => Bn,
    $ZodCheckIncludes: () => er,
    $ZodCheckLengthEquals: () => Yn,
    $ZodCheckLessThan: () => zn,
    $ZodCheckLowerCase: () => Qn,
    $ZodCheckMaxLength: () => qn,
    $ZodCheckMaxSize: () => Wn,
    $ZodCheckMimeType: () => ar,
    $ZodCheckMinLength: () => Jn,
    $ZodCheckMinSize: () => Gn,
    $ZodCheckMultipleOf: () => Vn,
    $ZodCheckNumberFormat: () => Hn,
    $ZodCheckOverwrite: () => or,
    $ZodCheckProperty: () => ir,
    $ZodCheckRegex: () => Zn,
    $ZodCheckSizeEquals: () => Kn,
    $ZodCheckStartsWith: () => tr,
    $ZodCheckStringFormat: () => Xn,
    $ZodCheckUpperCase: () => $n,
    $ZodCodec: () => zi,
    $ZodCustom: () => Yi,
    $ZodCustomStringFormat: () => Lr,
    $ZodDate: () => Xr,
    $ZodDefault: () => ki,
    $ZodDiscriminatedUnion: () => ci,
    $ZodE164: () => Pr,
    $ZodEmail: () => fr,
    $ZodEmoji: () => mr,
    $ZodEncodeError: () => o,
    $ZodEnum: () => xi,
    $ZodError: () => Xe,
    $ZodExactOptional: () => Di,
    $ZodFile: () => Ci,
    $ZodFunction: () => Ki,
    $ZodGUID: () => ur,
    $ZodIPv4: () => Tr,
    $ZodIPv6: () => Er,
    $ZodISODate: () => Sr,
    $ZodISODateTime: () => xr,
    $ZodISODuration: () => wr,
    $ZodISOTime: () => Cr,
    $ZodIntersection: () => li,
    $ZodJWT: () => Ir,
    $ZodKSUID: () => br,
    $ZodLazy: () => Ji,
    $ZodLiteral: () => Si,
    $ZodMAC: () => Dr,
    $ZodMap: () => _i,
    $ZodNaN: () => Ii,
    $ZodNanoID: () => hr,
    $ZodNever: () => Jr,
    $ZodNonOptional: () => Mi,
    $ZodNull: () => Gr,
    $ZodNullable: () => Oi,
    $ZodNumber: () => Rr,
    $ZodNumberFormat: () => zr,
    $ZodObject: () => ni,
    $ZodObjectJIT: () => ri,
    $ZodOptional: () => Ei,
    $ZodPipe: () => Li,
    $ZodPrefault: () => ji,
    $ZodPreprocess: () => Hi,
    $ZodPromise: () => qi,
    $ZodReadonly: () => Ui,
    $ZodRealError: () => T,
    $ZodRecord: () => gi,
    $ZodRegistry: () => ns,
    $ZodSet: () => yi,
    $ZodString: () => lr,
    $ZodStringFormat: () => O,
    $ZodSuccess: () => Pi,
    $ZodSymbol: () => Ur,
    $ZodTemplateLiteral: () => Gi,
    $ZodTransform: () => wi,
    $ZodTuple: () => fi,
    $ZodType: () => D,
    $ZodULID: () => vr,
    $ZodURL: () => pr,
    $ZodUUID: () => dr,
    $ZodUndefined: () => Wr,
    $ZodUnion: () => ai,
    $ZodUnknown: () => qr,
    $ZodVoid: () => Yr,
    $ZodXID: () => yr,
    $ZodXor: () => si,
    $brand: () => i,
    $constructor: () => r,
    $input: () => ts,
    $output: () => es,
    Doc: () => sr,
    JSONSchema: () => Xl,
    JSONSchemaGenerator: () => Yl,
    NEVER: () => n,
    TimePrecision: () => ks,
    _any: () => Xs,
    _array: () => Cc,
    _base64: () => Ts,
    _base64url: () => Es,
    _bigint: () => Us,
    _boolean: () => Vs,
    _catch: () => Hc,
    _check: () => Zc,
    _cidrv4: () => Cs,
    _cidrv6: () => ws,
    _coercedBigint: () => Ws,
    _coercedBoolean: () => Hs,
    _coercedDate: () => tc,
    _coercedNumber: () => Fs,
    _coercedString: () => as,
    _cuid: () => hs,
    _cuid2: () => gs,
    _custom: () => Jc,
    _date: () => ec,
    _decode: () => ft,
    _decodeAsync: () => gt,
    _default: () => zc,
    _discriminatedUnion: () => Ec,
    _e164: () => Ds,
    _email: () => os,
    _emoji: () => ps,
    _encode: () => ut,
    _encodeAsync: () => mt,
    _endsWith: () => hc,
    _enum: () => Mc,
    _file: () => Fc,
    _float32: () => Ls,
    _float64: () => Rs,
    _gt: () => M,
    _gte: () => N,
    _guid: () => ss,
    _includes: () => pc,
    _int: () => Is,
    _int32: () => zs,
    _int64: () => Gs,
    _intersection: () => Dc,
    _ipv4: () => bs,
    _ipv6: () => xs,
    _isoDate: () => js,
    _isoDateTime: () => As,
    _isoDuration: () => Ns,
    _isoTime: () => Ms,
    _jwt: () => Os,
    _ksuid: () => ys,
    _lazy: () => Kc,
    _length: () => lc,
    _literal: () => Pc,
    _lowercase: () => dc,
    _lt: () => A,
    _lte: () => j,
    _mac: () => Ss,
    _map: () => Ac,
    _max: () => j,
    _maxLength: () => cc,
    _maxSize: () => F,
    _mime: () => _c,
    _min: () => N,
    _minLength: () => L,
    _minSize: () => I,
    _multipleOf: () => P,
    _nan: () => nc,
    _nanoid: () => ms,
    _nativeEnum: () => Nc,
    _negative: () => ic,
    _never: () => Qs,
    _nonnegative: () => oc,
    _nonoptional: () => Bc,
    _nonpositive: () => ac,
    _normalize: () => vc,
    _null: () => Ys,
    _nullable: () => Rc,
    _number: () => Ps,
    _optional: () => Lc,
    _overwrite: () => R,
    _parse: () => nt,
    _parseAsync: () => it,
    _pipe: () => Uc,
    _positive: () => rc,
    _promise: () => qc,
    _property: () => gc,
    _readonly: () => Wc,
    _record: () => kc,
    _refine: () => Yc,
    _regex: () => uc,
    _safeDecode: () => bt,
    _safeDecodeAsync: () => wt,
    _safeEncode: () => vt,
    _safeEncodeAsync: () => St,
    _safeParse: () => ot,
    _safeParseAsync: () => ct,
    _set: () => jc,
    _size: () => sc,
    _slugify: () => Sc,
    _startsWith: () => mc,
    _string: () => is,
    _stringFormat: () => tl,
    _stringbool: () => el,
    _success: () => Vc,
    _superRefine: () => Xc,
    _symbol: () => qs,
    _templateLiteral: () => Gc,
    _toLowerCase: () => bc,
    _toUpperCase: () => xc,
    _transform: () => Ic,
    _trim: () => yc,
    _tuple: () => Oc,
    _uint32: () => Bs,
    _uint64: () => Ks,
    _ulid: () => _s,
    _undefined: () => Js,
    _union: () => wc,
    _unknown: () => Zs,
    _uppercase: () => fc,
    _url: () => fs,
    _uuid: () => cs,
    _uuidv4: () => ls,
    _uuidv6: () => us,
    _uuidv7: () => ds,
    _void: () => $s,
    _xid: () => vs,
    _xor: () => Tc,
    clone: () => y,
    config: () => c,
    createStandardJSONSchemaMethod: () => ol,
    createToJSONSchemaMethod: () => al,
    decode: () => pt,
    decodeAsync: () => _t,
    describe: () => Qc,
    encode: () => dt,
    encodeAsync: () => ht,
    extractDefs: () => rl,
    finalize: () => il,
    flattenError: () => Ze,
    formatError: () => Qe,
    globalConfig: () => s,
    globalRegistry: () => k,
    initializeContext: () => nl,
    isValidBase64: () => Ar,
    isValidBase64URL: () => Mr,
    isValidJWT: () => Fr,
    locales: () => Qo,
    meta: () => $c,
    parse: () => rt,
    parseAsync: () => at,
    prettifyError: () => tt,
    process: () => z,
    regexes: () => Et,
    registry: () => rs,
    safeDecode: () => xt,
    safeDecodeAsync: () => Tt,
    safeEncode: () => yt,
    safeEncodeAsync: () => Ct,
    safeParse: () => st,
    safeParseAsync: () => lt,
    toDotPath: () => et,
    toJSONSchema: () => Jl,
    treeifyError: () => $e,
    util: () => l,
    version: () => cr,
  }),
  Ql = e.r({
    endsWith: () => hc,
    gt: () => M,
    gte: () => N,
    includes: () => pc,
    length: () => lc,
    lowercase: () => dc,
    lt: () => A,
    lte: () => j,
    maxLength: () => cc,
    maxSize: () => F,
    mime: () => _c,
    minLength: () => L,
    minSize: () => I,
    multipleOf: () => P,
    negative: () => ic,
    nonnegative: () => oc,
    nonpositive: () => ac,
    normalize: () => vc,
    overwrite: () => R,
    positive: () => rc,
    property: () => gc,
    regex: () => uc,
    size: () => sc,
    slugify: () => Sc,
    startsWith: () => mc,
    toLowerCase: () => bc,
    toUpperCase: () => xc,
    trim: () => yc,
    uppercase: () => fc,
  }),
  $l = e.r({
    ZodISODate: () => nu,
    ZodISODateTime: () => eu,
    ZodISODuration: () => ou,
    ZodISOTime: () => iu,
    date: () => ru,
    datetime: () => tu,
    duration: () => su,
    time: () => au,
  }),
  eu = r(`ZodISODateTime`, (e, t) => {
    (xr.init(e, t), W.init(e, t));
  });
function tu(e) {
  return As(eu, e);
}
var nu = r(`ZodISODate`, (e, t) => {
  (Sr.init(e, t), W.init(e, t));
});
function ru(e) {
  return js(nu, e);
}
var iu = r(`ZodISOTime`, (e, t) => {
  (Cr.init(e, t), W.init(e, t));
});
function au(e) {
  return Ms(iu, e);
}
var ou = r(`ZodISODuration`, (e, t) => {
  (wr.init(e, t), W.init(e, t));
});
function su(e) {
  return Ns(ou, e);
}
var cu = (e, t) => {
    (Xe.init(e, t),
      (e.name = `ZodError`),
      Object.defineProperties(e, {
        format: { value: (t) => Qe(e, t) },
        flatten: { value: (t) => Ze(e, t) },
        addIssue: {
          value: (t) => {
            (e.issues.push(t), (e.message = JSON.stringify(e.issues, re, 2)));
          },
        },
        addIssues: {
          value: (t) => {
            (e.issues.push(...t),
              (e.message = JSON.stringify(e.issues, re, 2)));
          },
        },
        isEmpty: {
          get() {
            return e.issues.length === 0;
          },
        },
      }));
  },
  lu = r(`ZodError`, cu),
  V = r(`ZodError`, cu, { Parent: Error }),
  uu = nt(V),
  du = it(V),
  fu = ot(V),
  pu = ct(V),
  mu = ut(V),
  hu = ft(V),
  gu = mt(V),
  _u = gt(V),
  vu = vt(V),
  yu = bt(V),
  bu = St(V),
  xu = wt(V),
  Su = e.r({
    ZodAny: () => Bd,
    ZodArray: () => Yd,
    ZodBase64: () => cd,
    ZodBase64URL: () => ud,
    ZodBigInt: () => kd,
    ZodBigIntFormat: () => jd,
    ZodBoolean: () => Dd,
    ZodCIDRv4: () => id,
    ZodCIDRv6: () => od,
    ZodCUID: () => Hu,
    ZodCUID2: () => Wu,
    ZodCatch: () => Hf,
    ZodCodec: () => Jf,
    ZodCustom: () => cp,
    ZodCustomStringFormat: () => K,
    ZodDate: () => qd,
    ZodDefault: () => Pf,
    ZodDiscriminatedUnion: () => of,
    ZodE164: () => fd,
    ZodEmail: () => Du,
    ZodEmoji: () => Ru,
    ZodEnum: () => Z,
    ZodExactOptional: () => kf,
    ZodFile: () => Cf,
    ZodFunction: () => op,
    ZodGUID: () => ku,
    ZodIPv4: () => Qu,
    ZodIPv6: () => nd,
    ZodIntersection: () => cf,
    ZodJWT: () => md,
    ZodKSUID: () => Xu,
    ZodLazy: () => np,
    ZodLiteral: () => xf,
    ZodMAC: () => ed,
    ZodMap: () => hf,
    ZodNaN: () => Wf,
    ZodNanoID: () => Bu,
    ZodNever: () => Ud,
    ZodNonOptional: () => Rf,
    ZodNull: () => Rd,
    ZodNullable: () => jf,
    ZodNumber: () => bd,
    ZodNumberFormat: () => q,
    ZodObject: () => Zd,
    ZodOptional: () => Df,
    ZodPipe: () => Kf,
    ZodPrefault: () => If,
    ZodPreprocess: () => Zf,
    ZodPromise: () => ip,
    ZodReadonly: () => Qf,
    ZodRecord: () => X,
    ZodSet: () => _f,
    ZodString: () => Eu,
    ZodStringFormat: () => W,
    ZodSuccess: () => Bf,
    ZodSymbol: () => Pd,
    ZodTemplateLiteral: () => ep,
    ZodTransform: () => Tf,
    ZodTuple: () => uf,
    ZodType: () => H,
    ZodULID: () => Ku,
    ZodURL: () => Fu,
    ZodUUID: () => G,
    ZodUndefined: () => Id,
    ZodUnion: () => tf,
    ZodUnknown: () => Hd,
    ZodVoid: () => Gd,
    ZodXID: () => Ju,
    ZodXor: () => rf,
    _ZodString: () => Tu,
    _default: () => Ff,
    _function: () => sp,
    any: () => Vd,
    array: () => Y,
    base64: () => ld,
    base64url: () => dd,
    bigint: () => Ad,
    boolean: () => Od,
    catch: () => Uf,
    check: () => lp,
    cidrv4: () => ad,
    cidrv6: () => sd,
    codec: () => Yf,
    cuid: () => Uu,
    cuid2: () => Gu,
    custom: () => up,
    date: () => Jd,
    describe: () => pp,
    discriminatedUnion: () => sf,
    e164: () => pd,
    email: () => Ou,
    emoji: () => zu,
    enum: () => yf,
    exactOptional: () => Af,
    file: () => wf,
    float32: () => Cd,
    float64: () => wd,
    function: () => sp,
    guid: () => Au,
    hash: () => yd,
    hex: () => vd,
    hostname: () => _d,
    httpUrl: () => Lu,
    instanceof: () => hp,
    int: () => Sd,
    int32: () => Td,
    int64: () => Md,
    intersection: () => lf,
    invertCodec: () => Xf,
    ipv4: () => $u,
    ipv6: () => rd,
    json: () => _p,
    jwt: () => hd,
    keyof: () => Xd,
    ksuid: () => Zu,
    lazy: () => rp,
    literal: () => Sf,
    looseObject: () => ef,
    looseRecord: () => mf,
    mac: () => td,
    map: () => gf,
    meta: () => mp,
    nan: () => Gf,
    nanoid: () => Vu,
    nativeEnum: () => bf,
    never: () => Wd,
    nonoptional: () => zf,
    null: () => zd,
    nullable: () => Mf,
    nullish: () => Nf,
    number: () => xd,
    object: () => Qd,
    optional: () => Of,
    partialRecord: () => pf,
    pipe: () => qf,
    prefault: () => Lf,
    preprocess: () => vp,
    promise: () => ap,
    readonly: () => $f,
    record: () => ff,
    refine: () => dp,
    set: () => vf,
    strictObject: () => $d,
    string: () => U,
    stringFormat: () => gd,
    stringbool: () => gp,
    success: () => Vf,
    superRefine: () => fp,
    symbol: () => Fd,
    templateLiteral: () => tp,
    transform: () => Ef,
    tuple: () => df,
    uint32: () => Ed,
    uint64: () => Nd,
    ulid: () => qu,
    undefined: () => Ld,
    union: () => nf,
    unknown: () => J,
    url: () => Iu,
    uuid: () => ju,
    uuidv4: () => Mu,
    uuidv6: () => Nu,
    uuidv7: () => Pu,
    void: () => Kd,
    xid: () => Yu,
    xor: () => af,
  }),
  Cu = new WeakMap();
function wu(e, t, n) {
  let r = Object.getPrototypeOf(e),
    i = Cu.get(r);
  if ((i || ((i = new Set()), Cu.set(r, i)), !i.has(t))) {
    i.add(t);
    for (let e in n) {
      let t = n[e];
      Object.defineProperty(r, e, {
        configurable: !0,
        enumerable: !1,
        get() {
          let n = t.bind(this);
          return (
            Object.defineProperty(this, e, {
              configurable: !0,
              writable: !0,
              enumerable: !0,
              value: n,
            }),
            n
          );
        },
        set(t) {
          Object.defineProperty(this, e, {
            configurable: !0,
            writable: !0,
            enumerable: !0,
            value: t,
          });
        },
      });
    }
  }
}
var H = r(
    `ZodType`,
    (e, t) => (
      D.init(e, t),
      Object.assign(e[`~standard`], {
        jsonSchema: { input: ol(e, `input`), output: ol(e, `output`) },
      }),
      (e.toJSONSchema = al(e, {})),
      (e.def = t),
      (e.type = t.type),
      Object.defineProperty(e, "_def", { value: t }),
      (e.parse = (t, n) => uu(e, t, n, { callee: e.parse })),
      (e.safeParse = (t, n) => fu(e, t, n)),
      (e.parseAsync = async (t, n) => du(e, t, n, { callee: e.parseAsync })),
      (e.safeParseAsync = async (t, n) => pu(e, t, n)),
      (e.spa = e.safeParseAsync),
      (e.encode = (t, n) => mu(e, t, n)),
      (e.decode = (t, n) => hu(e, t, n)),
      (e.encodeAsync = async (t, n) => gu(e, t, n)),
      (e.decodeAsync = async (t, n) => _u(e, t, n)),
      (e.safeEncode = (t, n) => vu(e, t, n)),
      (e.safeDecode = (t, n) => yu(e, t, n)),
      (e.safeEncodeAsync = async (t, n) => bu(e, t, n)),
      (e.safeDecodeAsync = async (t, n) => xu(e, t, n)),
      wu(e, `ZodType`, {
        check(...e) {
          let t = this.def;
          return this.clone(
            _(t, {
              checks: [
                ...(t.checks ?? []),
                ...e.map((e) =>
                  typeof e == `function`
                    ? {
                        _zod: {
                          check: e,
                          def: { check: `custom` },
                          onattach: [],
                        },
                      }
                    : e,
                ),
              ],
            }),
            { parent: !0 },
          );
        },
        with(...e) {
          return this.check(...e);
        },
        clone(e, t) {
          return y(this, e, t);
        },
        brand() {
          return this;
        },
        register(e, t) {
          return (e.add(this, t), this);
        },
        refine(e, t) {
          return this.check(dp(e, t));
        },
        superRefine(e, t) {
          return this.check(fp(e, t));
        },
        overwrite(e) {
          return this.check(R(e));
        },
        optional() {
          return Of(this);
        },
        exactOptional() {
          return Af(this);
        },
        nullable() {
          return Mf(this);
        },
        nullish() {
          return Of(Mf(this));
        },
        nonoptional(e) {
          return zf(this, e);
        },
        array() {
          return Y(this);
        },
        or(e) {
          return nf([this, e]);
        },
        and(e) {
          return lf(this, e);
        },
        transform(e) {
          return qf(this, Ef(e));
        },
        default(e) {
          return Ff(this, e);
        },
        prefault(e) {
          return Lf(this, e);
        },
        catch(e) {
          return Uf(this, e);
        },
        pipe(e) {
          return qf(this, e);
        },
        readonly() {
          return $f(this);
        },
        describe(e) {
          let t = this.clone();
          return (k.add(t, { description: e }), t);
        },
        meta(...e) {
          if (e.length === 0) return k.get(this);
          let t = this.clone();
          return (k.add(t, e[0]), t);
        },
        isOptional() {
          return this.safeParse(void 0).success;
        },
        isNullable() {
          return this.safeParse(null).success;
        },
        apply(e) {
          return e(this);
        },
      }),
      Object.defineProperty(e, "description", {
        get() {
          return k.get(e)?.description;
        },
        configurable: !0,
      }),
      e
    ),
  ),
  Tu = r(`_ZodString`, (e, t) => {
    (lr.init(e, t),
      H.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) => cl(e, t, n, r)));
    let n = e._zod.bag;
    ((e.format = n.format ?? null),
      (e.minLength = n.minimum ?? null),
      (e.maxLength = n.maximum ?? null),
      wu(e, `_ZodString`, {
        regex(...e) {
          return this.check(uc(...e));
        },
        includes(...e) {
          return this.check(pc(...e));
        },
        startsWith(...e) {
          return this.check(mc(...e));
        },
        endsWith(...e) {
          return this.check(hc(...e));
        },
        min(...e) {
          return this.check(L(...e));
        },
        max(...e) {
          return this.check(cc(...e));
        },
        length(...e) {
          return this.check(lc(...e));
        },
        nonempty(...e) {
          return this.check(L(1, ...e));
        },
        lowercase(e) {
          return this.check(dc(e));
        },
        uppercase(e) {
          return this.check(fc(e));
        },
        trim() {
          return this.check(yc());
        },
        normalize(...e) {
          return this.check(vc(...e));
        },
        toLowerCase() {
          return this.check(bc());
        },
        toUpperCase() {
          return this.check(xc());
        },
        slugify() {
          return this.check(Sc());
        },
      }));
  }),
  Eu = r(`ZodString`, (e, t) => {
    (lr.init(e, t),
      Tu.init(e, t),
      (e.email = (t) => e.check(os(Du, t))),
      (e.url = (t) => e.check(fs(Fu, t))),
      (e.jwt = (t) => e.check(Os(md, t))),
      (e.emoji = (t) => e.check(ps(Ru, t))),
      (e.guid = (t) => e.check(ss(ku, t))),
      (e.uuid = (t) => e.check(cs(G, t))),
      (e.uuidv4 = (t) => e.check(ls(G, t))),
      (e.uuidv6 = (t) => e.check(us(G, t))),
      (e.uuidv7 = (t) => e.check(ds(G, t))),
      (e.nanoid = (t) => e.check(ms(Bu, t))),
      (e.guid = (t) => e.check(ss(ku, t))),
      (e.cuid = (t) => e.check(hs(Hu, t))),
      (e.cuid2 = (t) => e.check(gs(Wu, t))),
      (e.ulid = (t) => e.check(_s(Ku, t))),
      (e.base64 = (t) => e.check(Ts(cd, t))),
      (e.base64url = (t) => e.check(Es(ud, t))),
      (e.xid = (t) => e.check(vs(Ju, t))),
      (e.ksuid = (t) => e.check(ys(Xu, t))),
      (e.ipv4 = (t) => e.check(bs(Qu, t))),
      (e.ipv6 = (t) => e.check(xs(nd, t))),
      (e.cidrv4 = (t) => e.check(Cs(id, t))),
      (e.cidrv6 = (t) => e.check(ws(od, t))),
      (e.e164 = (t) => e.check(Ds(fd, t))),
      (e.datetime = (t) => e.check(tu(t))),
      (e.date = (t) => e.check(ru(t))),
      (e.time = (t) => e.check(au(t))),
      (e.duration = (t) => e.check(su(t))));
  });
function U(e) {
  return is(Eu, e);
}
var W = r(`ZodStringFormat`, (e, t) => {
    (O.init(e, t), Tu.init(e, t));
  }),
  Du = r(`ZodEmail`, (e, t) => {
    (fr.init(e, t), W.init(e, t));
  });
function Ou(e) {
  return os(Du, e);
}
var ku = r(`ZodGUID`, (e, t) => {
  (ur.init(e, t), W.init(e, t));
});
function Au(e) {
  return ss(ku, e);
}
var G = r(`ZodUUID`, (e, t) => {
  (dr.init(e, t), W.init(e, t));
});
function ju(e) {
  return cs(G, e);
}
function Mu(e) {
  return ls(G, e);
}
function Nu(e) {
  return us(G, e);
}
function Pu(e) {
  return ds(G, e);
}
var Fu = r(`ZodURL`, (e, t) => {
  (pr.init(e, t), W.init(e, t));
});
function Iu(e) {
  return fs(Fu, e);
}
function Lu(e) {
  return fs(Fu, { protocol: rn, hostname: nn, ...b(e) });
}
var Ru = r(`ZodEmoji`, (e, t) => {
  (mr.init(e, t), W.init(e, t));
});
function zu(e) {
  return ps(Ru, e);
}
var Bu = r(`ZodNanoID`, (e, t) => {
  (hr.init(e, t), W.init(e, t));
});
function Vu(e) {
  return ms(Bu, e);
}
var Hu = r(`ZodCUID`, (e, t) => {
  (gr.init(e, t), W.init(e, t));
});
function Uu(e) {
  return hs(Hu, e);
}
var Wu = r(`ZodCUID2`, (e, t) => {
  (_r.init(e, t), W.init(e, t));
});
function Gu(e) {
  return gs(Wu, e);
}
var Ku = r(`ZodULID`, (e, t) => {
  (vr.init(e, t), W.init(e, t));
});
function qu(e) {
  return _s(Ku, e);
}
var Ju = r(`ZodXID`, (e, t) => {
  (yr.init(e, t), W.init(e, t));
});
function Yu(e) {
  return vs(Ju, e);
}
var Xu = r(`ZodKSUID`, (e, t) => {
  (br.init(e, t), W.init(e, t));
});
function Zu(e) {
  return ys(Xu, e);
}
var Qu = r(`ZodIPv4`, (e, t) => {
  (Tr.init(e, t), W.init(e, t));
});
function $u(e) {
  return bs(Qu, e);
}
var ed = r(`ZodMAC`, (e, t) => {
  (Dr.init(e, t), W.init(e, t));
});
function td(e) {
  return Ss(ed, e);
}
var nd = r(`ZodIPv6`, (e, t) => {
  (Er.init(e, t), W.init(e, t));
});
function rd(e) {
  return xs(nd, e);
}
var id = r(`ZodCIDRv4`, (e, t) => {
  (Or.init(e, t), W.init(e, t));
});
function ad(e) {
  return Cs(id, e);
}
var od = r(`ZodCIDRv6`, (e, t) => {
  (kr.init(e, t), W.init(e, t));
});
function sd(e) {
  return ws(od, e);
}
var cd = r(`ZodBase64`, (e, t) => {
  (jr.init(e, t), W.init(e, t));
});
function ld(e) {
  return Ts(cd, e);
}
var ud = r(`ZodBase64URL`, (e, t) => {
  (Nr.init(e, t), W.init(e, t));
});
function dd(e) {
  return Es(ud, e);
}
var fd = r(`ZodE164`, (e, t) => {
  (Pr.init(e, t), W.init(e, t));
});
function pd(e) {
  return Ds(fd, e);
}
var md = r(`ZodJWT`, (e, t) => {
  (Ir.init(e, t), W.init(e, t));
});
function hd(e) {
  return Os(md, e);
}
var K = r(`ZodCustomStringFormat`, (e, t) => {
  (Lr.init(e, t), W.init(e, t));
});
function gd(e, t, n = {}) {
  return tl(K, e, t, n);
}
function _d(e) {
  return tl(K, `hostname`, tn, e);
}
function vd(e) {
  return tl(K, `hex`, bn, e);
}
function yd(e, t) {
  let n = `${e}_${t?.enc ?? `hex`}`,
    r = Et[n];
  if (!r) throw Error(`Unrecognized hash format: ${n}`);
  return tl(K, n, r, t);
}
var bd = r(`ZodNumber`, (e, t) => {
  (Rr.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => ll(e, t, n, r)),
    wu(e, `ZodNumber`, {
      gt(e, t) {
        return this.check(M(e, t));
      },
      gte(e, t) {
        return this.check(N(e, t));
      },
      min(e, t) {
        return this.check(N(e, t));
      },
      lt(e, t) {
        return this.check(A(e, t));
      },
      lte(e, t) {
        return this.check(j(e, t));
      },
      max(e, t) {
        return this.check(j(e, t));
      },
      int(e) {
        return this.check(Sd(e));
      },
      safe(e) {
        return this.check(Sd(e));
      },
      positive(e) {
        return this.check(M(0, e));
      },
      nonnegative(e) {
        return this.check(N(0, e));
      },
      negative(e) {
        return this.check(A(0, e));
      },
      nonpositive(e) {
        return this.check(j(0, e));
      },
      multipleOf(e, t) {
        return this.check(P(e, t));
      },
      step(e, t) {
        return this.check(P(e, t));
      },
      finite() {
        return this;
      },
    }));
  let n = e._zod.bag;
  ((e.minValue =
    Math.max(n.minimum ?? -1 / 0, n.exclusiveMinimum ?? -1 / 0) ?? null),
    (e.maxValue =
      Math.min(n.maximum ?? 1 / 0, n.exclusiveMaximum ?? 1 / 0) ?? null),
    (e.isInt =
      (n.format ?? ``).includes(`int`) ||
      Number.isSafeInteger(n.multipleOf ?? 0.5)),
    (e.isFinite = !0),
    (e.format = n.format ?? null));
});
function xd(e) {
  return Ps(bd, e);
}
var q = r(`ZodNumberFormat`, (e, t) => {
  (zr.init(e, t), bd.init(e, t));
});
function Sd(e) {
  return Is(q, e);
}
function Cd(e) {
  return Ls(q, e);
}
function wd(e) {
  return Rs(q, e);
}
function Td(e) {
  return zs(q, e);
}
function Ed(e) {
  return Bs(q, e);
}
var Dd = r(`ZodBoolean`, (e, t) => {
  (Br.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => ul(e, t, n, r)));
});
function Od(e) {
  return Vs(Dd, e);
}
var kd = r(`ZodBigInt`, (e, t) => {
  (Vr.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => dl(e, t, n, r)),
    (e.gte = (t, n) => e.check(N(t, n))),
    (e.min = (t, n) => e.check(N(t, n))),
    (e.gt = (t, n) => e.check(M(t, n))),
    (e.gte = (t, n) => e.check(N(t, n))),
    (e.min = (t, n) => e.check(N(t, n))),
    (e.lt = (t, n) => e.check(A(t, n))),
    (e.lte = (t, n) => e.check(j(t, n))),
    (e.max = (t, n) => e.check(j(t, n))),
    (e.positive = (t) => e.check(M(BigInt(0), t))),
    (e.negative = (t) => e.check(A(BigInt(0), t))),
    (e.nonpositive = (t) => e.check(j(BigInt(0), t))),
    (e.nonnegative = (t) => e.check(N(BigInt(0), t))),
    (e.multipleOf = (t, n) => e.check(P(t, n))));
  let n = e._zod.bag;
  ((e.minValue = n.minimum ?? null),
    (e.maxValue = n.maximum ?? null),
    (e.format = n.format ?? null));
});
function Ad(e) {
  return Us(kd, e);
}
var jd = r(`ZodBigIntFormat`, (e, t) => {
  (Hr.init(e, t), kd.init(e, t));
});
function Md(e) {
  return Gs(jd, e);
}
function Nd(e) {
  return Ks(jd, e);
}
var Pd = r(`ZodSymbol`, (e, t) => {
  (Ur.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => fl(e, t, n, r)));
});
function Fd(e) {
  return qs(Pd, e);
}
var Id = r(`ZodUndefined`, (e, t) => {
  (Wr.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => ml(e, t, n, r)));
});
function Ld(e) {
  return Js(Id, e);
}
var Rd = r(`ZodNull`, (e, t) => {
  (Gr.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => pl(e, t, n, r)));
});
function zd(e) {
  return Ys(Rd, e);
}
var Bd = r(`ZodAny`, (e, t) => {
  (Kr.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (e, t, n) => void 0));
});
function Vd() {
  return Xs(Bd);
}
var Hd = r(`ZodUnknown`, (e, t) => {
  (qr.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (e, t, n) => void 0));
});
function J() {
  return Zs(Hd);
}
var Ud = r(`ZodNever`, (e, t) => {
  (Jr.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => gl(e, t, n, r)));
});
function Wd(e) {
  return Qs(Ud, e);
}
var Gd = r(`ZodVoid`, (e, t) => {
  (Yr.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => hl(e, t, n, r)));
});
function Kd(e) {
  return $s(Gd, e);
}
var qd = r(`ZodDate`, (e, t) => {
  (Xr.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => yl(e, t, n, r)),
    (e.min = (t, n) => e.check(N(t, n))),
    (e.max = (t, n) => e.check(j(t, n))));
  let n = e._zod.bag;
  ((e.minDate = n.minimum ? new Date(n.minimum) : null),
    (e.maxDate = n.maximum ? new Date(n.maximum) : null));
});
function Jd(e) {
  return ec(qd, e);
}
var Yd = r(`ZodArray`, (e, t) => {
  (Qr.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => jl(e, t, n, r)),
    (e.element = t.element),
    wu(e, `ZodArray`, {
      min(e, t) {
        return this.check(L(e, t));
      },
      nonempty(e) {
        return this.check(L(1, e));
      },
      max(e, t) {
        return this.check(cc(e, t));
      },
      length(e, t) {
        return this.check(lc(e, t));
      },
      unwrap() {
        return this.element;
      },
    }));
});
function Y(e, t) {
  return Cc(Yd, e, t);
}
function Xd(e) {
  let t = e._zod.def.shape;
  return yf(Object.keys(t));
}
var Zd = r(`ZodObject`, (e, t) => {
  (ri.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Ml(e, t, n, r)),
    h(e, `shape`, () => t.shape),
    wu(e, `ZodObject`, {
      keyof() {
        return yf(Object.keys(this._zod.def.shape));
      },
      catchall(e) {
        return this.clone({ ...this._zod.def, catchall: e });
      },
      passthrough() {
        return this.clone({ ...this._zod.def, catchall: J() });
      },
      loose() {
        return this.clone({ ...this._zod.def, catchall: J() });
      },
      strict() {
        return this.clone({ ...this._zod.def, catchall: Wd() });
      },
      strip() {
        return this.clone({ ...this._zod.def, catchall: void 0 });
      },
      extend(e) {
        return Ae(this, e);
      },
      safeExtend(e) {
        return je(this, e);
      },
      merge(e) {
        return Me(this, e);
      },
      pick(e) {
        return Oe(this, e);
      },
      omit(e) {
        return ke(this, e);
      },
      partial(...e) {
        return Ne(Df, this, e[0]);
      },
      required(...e) {
        return Pe(Rf, this, e[0]);
      },
    }));
});
function Qd(e, t) {
  return new Zd({ type: `object`, shape: e ?? {}, ...b(t) });
}
function $d(e, t) {
  return new Zd({ type: `object`, shape: e, catchall: Wd(), ...b(t) });
}
function ef(e, t) {
  return new Zd({ type: `object`, shape: e, catchall: J(), ...b(t) });
}
var tf = r(`ZodUnion`, (e, t) => {
  (ai.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Nl(e, t, n, r)),
    (e.options = t.options));
});
function nf(e, t) {
  return new tf({ type: `union`, options: e, ...b(t) });
}
var rf = r(`ZodXor`, (e, t) => {
  (tf.init(e, t),
    si.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Nl(e, t, n, r)),
    (e.options = t.options));
});
function af(e, t) {
  return new rf({ type: `union`, options: e, inclusive: !1, ...b(t) });
}
var of = r(`ZodDiscriminatedUnion`, (e, t) => {
  (tf.init(e, t), ci.init(e, t));
});
function sf(e, t, n) {
  return new of({ type: `union`, options: t, discriminator: e, ...b(n) });
}
var cf = r(`ZodIntersection`, (e, t) => {
  (li.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Pl(e, t, n, r)));
});
function lf(e, t) {
  return new cf({ type: `intersection`, left: e, right: t });
}
var uf = r(`ZodTuple`, (e, t) => {
  (fi.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Fl(e, t, n, r)),
    (e.rest = (t) => e.clone({ ...e._zod.def, rest: t })));
});
function df(e, t, n) {
  let r = t instanceof D;
  return new uf({
    type: `tuple`,
    items: e,
    rest: r ? t : null,
    ...b(r ? n : t),
  });
}
var X = r(`ZodRecord`, (e, t) => {
  (gi.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Il(e, t, n, r)),
    (e.keyType = t.keyType),
    (e.valueType = t.valueType));
});
function ff(e, t, n) {
  return !t || !t._zod
    ? new X({ type: `record`, keyType: U(), valueType: e, ...b(t) })
    : new X({ type: `record`, keyType: e, valueType: t, ...b(n) });
}
function pf(e, t, n) {
  let r = y(e);
  return (
    (r._zod.values = void 0),
    new X({ type: `record`, keyType: r, valueType: t, ...b(n) })
  );
}
function mf(e, t, n) {
  return new X({
    type: `record`,
    keyType: e,
    valueType: t,
    mode: `loose`,
    ...b(n),
  });
}
var hf = r(`ZodMap`, (e, t) => {
  (_i.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => kl(e, t, n, r)),
    (e.keyType = t.keyType),
    (e.valueType = t.valueType),
    (e.min = (...t) => e.check(I(...t))),
    (e.nonempty = (t) => e.check(I(1, t))),
    (e.max = (...t) => e.check(F(...t))),
    (e.size = (...t) => e.check(sc(...t))));
});
function gf(e, t, n) {
  return new hf({ type: `map`, keyType: e, valueType: t, ...b(n) });
}
var _f = r(`ZodSet`, (e, t) => {
  (yi.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Al(e, t, n, r)),
    (e.min = (...t) => e.check(I(...t))),
    (e.nonempty = (t) => e.check(I(1, t))),
    (e.max = (...t) => e.check(F(...t))),
    (e.size = (...t) => e.check(sc(...t))));
});
function vf(e, t) {
  return new _f({ type: `set`, valueType: e, ...b(t) });
}
var Z = r(`ZodEnum`, (e, t) => {
  (xi.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => bl(e, t, n, r)),
    (e.enum = t.entries),
    (e.options = Object.values(t.entries)));
  let n = new Set(Object.keys(t.entries));
  ((e.extract = (e, r) => {
    let i = {};
    for (let r of e)
      if (n.has(r)) i[r] = t.entries[r];
      else throw Error(`Key ${r} not found in enum`);
    return new Z({ ...t, checks: [], ...b(r), entries: i });
  }),
    (e.exclude = (e, r) => {
      let i = { ...t.entries };
      for (let t of e)
        if (n.has(t)) delete i[t];
        else throw Error(`Key ${t} not found in enum`);
      return new Z({ ...t, checks: [], ...b(r), entries: i });
    }));
});
function yf(e, t) {
  return new Z({
    type: `enum`,
    entries: Array.isArray(e) ? Object.fromEntries(e.map((e) => [e, e])) : e,
    ...b(t),
  });
}
function bf(e, t) {
  return new Z({ type: `enum`, entries: e, ...b(t) });
}
var xf = r(`ZodLiteral`, (e, t) => {
  (Si.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => xl(e, t, n, r)),
    (e.values = new Set(t.values)),
    Object.defineProperty(e, "value", {
      get() {
        if (t.values.length > 1)
          throw Error(
            "This schema contains multiple valid literal values. Use `.values` instead.",
          );
        return t.values[0];
      },
    }));
});
function Sf(e, t) {
  return new xf({
    type: `literal`,
    values: Array.isArray(e) ? e : [e],
    ...b(t),
  });
}
var Cf = r(`ZodFile`, (e, t) => {
  (Ci.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => wl(e, t, n, r)),
    (e.min = (t, n) => e.check(I(t, n))),
    (e.max = (t, n) => e.check(F(t, n))),
    (e.mime = (t, n) => e.check(_c(Array.isArray(t) ? t : [t], n))));
});
function wf(e) {
  return Fc(Cf, e);
}
var Tf = r(`ZodTransform`, (e, t) => {
  (wi.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Ol(e, t, n, r)),
    (e._zod.parse = (n, r) => {
      if (r.direction === `backward`) throw new o(e.constructor.name);
      n.addIssue = (r) => {
        if (typeof r == `string`) n.issues.push(Be(r, n.value, t));
        else {
          let t = r;
          (t.fatal && (t.continue = !1),
            (t.code ??= `custom`),
            (t.input ??= n.value),
            (t.inst ??= e),
            n.issues.push(Be(t)));
        }
      };
      let i = t.transform(n.value, n);
      return i instanceof Promise
        ? i.then((e) => ((n.value = e), (n.fallback = !0), n))
        : ((n.value = i), (n.fallback = !0), n);
    }));
});
function Ef(e) {
  return new Tf({ type: `transform`, transform: e });
}
var Df = r(`ZodOptional`, (e, t) => {
  (Ei.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Gl(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function Of(e) {
  return new Df({ type: `optional`, innerType: e });
}
var kf = r(`ZodExactOptional`, (e, t) => {
  (Di.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Gl(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function Af(e) {
  return new kf({ type: `optional`, innerType: e });
}
var jf = r(`ZodNullable`, (e, t) => {
  (Oi.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Ll(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function Mf(e) {
  return new jf({ type: `nullable`, innerType: e });
}
function Nf(e) {
  return Of(Mf(e));
}
var Pf = r(`ZodDefault`, (e, t) => {
  (ki.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => zl(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType),
    (e.removeDefault = e.unwrap));
});
function Ff(e, t) {
  return new Pf({
    type: `default`,
    innerType: e,
    get defaultValue() {
      return typeof t == `function` ? t() : ye(t);
    },
  });
}
var If = r(`ZodPrefault`, (e, t) => {
  (ji.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Bl(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function Lf(e, t) {
  return new If({
    type: `prefault`,
    innerType: e,
    get defaultValue() {
      return typeof t == `function` ? t() : ye(t);
    },
  });
}
var Rf = r(`ZodNonOptional`, (e, t) => {
  (Mi.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Rl(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function zf(e, t) {
  return new Rf({ type: `nonoptional`, innerType: e, ...b(t) });
}
var Bf = r(`ZodSuccess`, (e, t) => {
  (Pi.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Tl(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function Vf(e) {
  return new Bf({ type: `success`, innerType: e });
}
var Hf = r(`ZodCatch`, (e, t) => {
  (Fi.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Vl(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType),
    (e.removeCatch = e.unwrap));
});
function Uf(e, t) {
  return new Hf({
    type: `catch`,
    innerType: e,
    catchValue: typeof t == `function` ? t : () => t,
  });
}
var Wf = r(`ZodNaN`, (e, t) => {
  (Ii.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Sl(e, t, n, r)));
});
function Gf(e) {
  return nc(Wf, e);
}
var Kf = r(`ZodPipe`, (e, t) => {
  (Li.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Hl(e, t, n, r)),
    (e.in = t.in),
    (e.out = t.out));
});
function qf(e, t) {
  return new Kf({ type: `pipe`, in: e, out: t });
}
var Jf = r(`ZodCodec`, (e, t) => {
  (Kf.init(e, t), zi.init(e, t));
});
function Yf(e, t, n) {
  return new Jf({
    type: `pipe`,
    in: e,
    out: t,
    transform: n.decode,
    reverseTransform: n.encode,
  });
}
function Xf(e) {
  let t = e._zod.def;
  return new Jf({
    type: `pipe`,
    in: t.out,
    out: t.in,
    transform: t.reverseTransform,
    reverseTransform: t.transform,
  });
}
var Zf = r(`ZodPreprocess`, (e, t) => {
    (Kf.init(e, t), Hi.init(e, t));
  }),
  Qf = r(`ZodReadonly`, (e, t) => {
    (Ui.init(e, t),
      H.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) => Ul(e, t, n, r)),
      (e.unwrap = () => e._zod.def.innerType));
  });
function $f(e) {
  return new Qf({ type: `readonly`, innerType: e });
}
var ep = r(`ZodTemplateLiteral`, (e, t) => {
  (Gi.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Cl(e, t, n, r)));
});
function tp(e, t) {
  return new ep({ type: `template_literal`, parts: e, ...b(t) });
}
var np = r(`ZodLazy`, (e, t) => {
  (Ji.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Kl(e, t, n, r)),
    (e.unwrap = () => e._zod.def.getter()));
});
function rp(e) {
  return new np({ type: `lazy`, getter: e });
}
var ip = r(`ZodPromise`, (e, t) => {
  (qi.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Wl(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function ap(e) {
  return new ip({ type: `promise`, innerType: e });
}
var op = r(`ZodFunction`, (e, t) => {
  (Ki.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Dl(e, t, n, r)));
});
function sp(e) {
  return new op({
    type: `function`,
    input: Array.isArray(e?.input) ? df(e?.input) : (e?.input ?? Y(J())),
    output: e?.output ?? J(),
  });
}
var cp = r(`ZodCustom`, (e, t) => {
  (Yi.init(e, t),
    H.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => El(e, t, n, r)));
});
function lp(e) {
  let t = new E({ check: `custom` });
  return ((t._zod.check = e), t);
}
function up(e, t) {
  return Jc(cp, e ?? (() => !0), t);
}
function dp(e, t = {}) {
  return Yc(cp, e, t);
}
function fp(e, t) {
  return Xc(e, t);
}
var pp = Qc,
  mp = $c;
function hp(e, t = {}) {
  let n = new cp({
    type: `custom`,
    check: `custom`,
    fn: (t) => t instanceof e,
    abort: !0,
    ...b(t),
  });
  return (
    (n._zod.bag.Class = e),
    (n._zod.check = (t) => {
      t.value instanceof e ||
        t.issues.push({
          code: `invalid_type`,
          expected: e.name,
          input: t.value,
          inst: n,
          path: [...(n._zod.def.path ?? [])],
        });
    }),
    n
  );
}
var gp = (...e) => el({ Codec: Jf, Boolean: Dd, String: Eu }, ...e);
function _p(e) {
  let t = rp(() => nf([U(e), xd(), Od(), zd(), Y(t), ff(U(), t)]));
  return t;
}
function vp(e, t) {
  return new Zf({ type: `pipe`, in: Ef(e), out: t });
}
var yp = {
  invalid_type: `invalid_type`,
  too_big: `too_big`,
  too_small: `too_small`,
  invalid_format: `invalid_format`,
  not_multiple_of: `not_multiple_of`,
  unrecognized_keys: `unrecognized_keys`,
  invalid_union: `invalid_union`,
  invalid_key: `invalid_key`,
  invalid_element: `invalid_element`,
  invalid_value: `invalid_value`,
  custom: `custom`,
};
function bp(e) {
  c({ customError: e });
}
function xp() {
  return c().customError;
}
var Sp;
Sp ||= {};
var Q = { ...Su, ...Ql, iso: $l },
  Cp = new Set(
    `$schema.$ref.$defs.definitions.$id.id.$comment.$anchor.$vocabulary.$dynamicRef.$dynamicAnchor.type.enum.const.anyOf.oneOf.allOf.not.properties.required.additionalProperties.patternProperties.propertyNames.minProperties.maxProperties.items.prefixItems.additionalItems.minItems.maxItems.uniqueItems.contains.minContains.maxContains.minLength.maxLength.pattern.format.minimum.maximum.exclusiveMinimum.exclusiveMaximum.multipleOf.description.default.contentEncoding.contentMediaType.contentSchema.unevaluatedItems.unevaluatedProperties.if.then.else.dependentSchemas.dependentRequired.nullable.readOnly`.split(
      `.`,
    ),
  );
function wp(e, t) {
  let n = e.$schema;
  return n === `https://json-schema.org/draft/2020-12/schema`
    ? `draft-2020-12`
    : n === `http://json-schema.org/draft-07/schema#`
      ? `draft-7`
      : n === `http://json-schema.org/draft-04/schema#`
        ? `draft-4`
        : (t ?? `draft-2020-12`);
}
function Tp(e, t) {
  if (!e.startsWith(`#`))
    throw Error(
      `External $ref is not supported, only local refs (#/...) are allowed`,
    );
  let n = e.slice(1).split(`/`).filter(Boolean);
  if (n.length === 0) return t.rootSchema;
  let r = t.version === `draft-2020-12` ? `$defs` : `definitions`;
  if (n[0] === r) {
    let r = n[1];
    if (!r || !t.defs[r]) throw Error(`Reference not found: ${e}`);
    return t.defs[r];
  }
  throw Error(`Reference not found: ${e}`);
}
function Ep(e, t) {
  if (e.not !== void 0) {
    if (typeof e.not == `object` && Object.keys(e.not).length === 0)
      return Q.never();
    throw Error(`not is not supported in Zod (except { not: {} } for never)`);
  }
  if (e.unevaluatedItems !== void 0)
    throw Error(`unevaluatedItems is not supported`);
  if (e.unevaluatedProperties !== void 0)
    throw Error(`unevaluatedProperties is not supported`);
  if (e.if !== void 0 || e.then !== void 0 || e.else !== void 0)
    throw Error(`Conditional schemas (if/then/else) are not supported`);
  if (e.dependentSchemas !== void 0 || e.dependentRequired !== void 0)
    throw Error(`dependentSchemas and dependentRequired are not supported`);
  if (e.$ref) {
    let n = e.$ref;
    if (t.refs.has(n)) return t.refs.get(n);
    if (t.processing.has(n))
      return Q.lazy(() => {
        if (!t.refs.has(n))
          throw Error(`Circular reference not resolved: ${n}`);
        return t.refs.get(n);
      });
    t.processing.add(n);
    let r = $(Tp(n, t), t);
    return (t.refs.set(n, r), t.processing.delete(n), r);
  }
  if (e.enum !== void 0) {
    let n = e.enum;
    if (
      t.version === `openapi-3.0` &&
      e.nullable === !0 &&
      n.length === 1 &&
      n[0] === null
    )
      return Q.null();
    if (n.length === 0) return Q.never();
    if (n.length === 1) return Q.literal(n[0]);
    if (n.every((e) => typeof e == `string`)) return Q.enum(n);
    let r = n.map((e) => Q.literal(e));
    return r.length < 2 ? r[0] : Q.union([r[0], r[1], ...r.slice(2)]);
  }
  if (e.const !== void 0) return Q.literal(e.const);
  let n = e.type;
  if (Array.isArray(n)) {
    let r = n.map((n) => Ep({ ...e, type: n }, t));
    return r.length === 0 ? Q.never() : r.length === 1 ? r[0] : Q.union(r);
  }
  if (!n) return Q.any();
  let r;
  switch (n) {
    case `string`: {
      let t = Q.string();
      if (e.format) {
        let n = e.format;
        n === `email`
          ? (t = t.check(Q.email()))
          : n === `uri` || n === `uri-reference`
            ? (t = t.check(Q.url()))
            : n === `uuid` || n === `guid`
              ? (t = t.check(Q.uuid()))
              : n === `date-time`
                ? (t = t.check(Q.iso.datetime()))
                : n === `date`
                  ? (t = t.check(Q.iso.date()))
                  : n === `time`
                    ? (t = t.check(Q.iso.time()))
                    : n === `duration`
                      ? (t = t.check(Q.iso.duration()))
                      : n === `ipv4`
                        ? (t = t.check(Q.ipv4()))
                        : n === `ipv6`
                          ? (t = t.check(Q.ipv6()))
                          : n === `mac`
                            ? (t = t.check(Q.mac()))
                            : n === `cidr`
                              ? (t = t.check(Q.cidrv4()))
                              : n === `cidr-v6`
                                ? (t = t.check(Q.cidrv6()))
                                : n === `base64`
                                  ? (t = t.check(Q.base64()))
                                  : n === `base64url`
                                    ? (t = t.check(Q.base64url()))
                                    : n === `e164`
                                      ? (t = t.check(Q.e164()))
                                      : n === `jwt`
                                        ? (t = t.check(Q.jwt()))
                                        : n === `emoji`
                                          ? (t = t.check(Q.emoji()))
                                          : n === `nanoid`
                                            ? (t = t.check(Q.nanoid()))
                                            : n === `cuid`
                                              ? (t = t.check(Q.cuid()))
                                              : n === `cuid2`
                                                ? (t = t.check(Q.cuid2()))
                                                : n === `ulid`
                                                  ? (t = t.check(Q.ulid()))
                                                  : n === `xid`
                                                    ? (t = t.check(Q.xid()))
                                                    : n === `ksuid` &&
                                                      (t = t.check(Q.ksuid()));
      }
      (typeof e.minLength == `number` && (t = t.min(e.minLength)),
        typeof e.maxLength == `number` && (t = t.max(e.maxLength)),
        e.pattern && (t = t.regex(new RegExp(e.pattern))),
        (r = t));
      break;
    }
    case `number`:
    case `integer`: {
      let t = n === `integer` ? Q.number().int() : Q.number();
      (typeof e.minimum == `number` && (t = t.min(e.minimum)),
        typeof e.maximum == `number` && (t = t.max(e.maximum)),
        typeof e.exclusiveMinimum == `number`
          ? (t = t.gt(e.exclusiveMinimum))
          : e.exclusiveMinimum === !0 &&
            typeof e.minimum == `number` &&
            (t = t.gt(e.minimum)),
        typeof e.exclusiveMaximum == `number`
          ? (t = t.lt(e.exclusiveMaximum))
          : e.exclusiveMaximum === !0 &&
            typeof e.maximum == `number` &&
            (t = t.lt(e.maximum)),
        typeof e.multipleOf == `number` && (t = t.multipleOf(e.multipleOf)),
        (r = t));
      break;
    }
    case `boolean`:
      r = Q.boolean();
      break;
    case `null`:
      r = Q.null();
      break;
    case `object`: {
      let n = {},
        i = e.properties || {},
        a = new Set(e.required || []);
      for (let [e, r] of Object.entries(i)) {
        let i = $(r, t);
        n[e] = a.has(e) ? i : i.optional();
      }
      if (e.propertyNames) {
        let i = $(e.propertyNames, t),
          a =
            e.additionalProperties && typeof e.additionalProperties == `object`
              ? $(e.additionalProperties, t)
              : Q.any();
        if (Object.keys(n).length === 0) {
          r = Q.record(i, a);
          break;
        }
        let o = Q.object(n).passthrough(),
          s = Q.looseRecord(i, a);
        r = Q.intersection(o, s);
        break;
      }
      if (e.patternProperties) {
        let i = e.patternProperties,
          a = Object.keys(i),
          o = [];
        for (let e of a) {
          let n = $(i[e], t),
            r = Q.string().regex(new RegExp(e));
          o.push(Q.looseRecord(r, n));
        }
        let s = [];
        if (
          (Object.keys(n).length > 0 && s.push(Q.object(n).passthrough()),
          s.push(...o),
          s.length === 0)
        )
          r = Q.object({}).passthrough();
        else if (s.length === 1) r = s[0];
        else {
          let e = Q.intersection(s[0], s[1]);
          for (let t = 2; t < s.length; t++) e = Q.intersection(e, s[t]);
          r = e;
        }
        break;
      }
      let o = Q.object(n);
      r =
        e.additionalProperties === !1
          ? o.strict()
          : typeof e.additionalProperties == `object`
            ? o.catchall($(e.additionalProperties, t))
            : o.passthrough();
      break;
    }
    case `array`: {
      let n = e.prefixItems,
        i = e.items;
      if (n && Array.isArray(n)) {
        let a = n.map((e) => $(e, t)),
          o = i && typeof i == `object` && !Array.isArray(i) ? $(i, t) : void 0;
        ((r = o ? Q.tuple(a).rest(o) : Q.tuple(a)),
          typeof e.minItems == `number` &&
            (r = r.check(Q.minLength(e.minItems))),
          typeof e.maxItems == `number` &&
            (r = r.check(Q.maxLength(e.maxItems))));
      } else if (Array.isArray(i)) {
        let n = i.map((e) => $(e, t)),
          a =
            e.additionalItems && typeof e.additionalItems == `object`
              ? $(e.additionalItems, t)
              : void 0;
        ((r = a ? Q.tuple(n).rest(a) : Q.tuple(n)),
          typeof e.minItems == `number` &&
            (r = r.check(Q.minLength(e.minItems))),
          typeof e.maxItems == `number` &&
            (r = r.check(Q.maxLength(e.maxItems))));
      } else if (i !== void 0) {
        let n = $(i, t),
          a = Q.array(n);
        (typeof e.minItems == `number` && (a = a.min(e.minItems)),
          typeof e.maxItems == `number` && (a = a.max(e.maxItems)),
          (r = a));
      } else r = Q.array(Q.any());
      break;
    }
    default:
      throw Error(`Unsupported type: ${n}`);
  }
  return r;
}
function $(e, t) {
  if (typeof e == `boolean`) return e ? Q.any() : Q.never();
  let n = Ep(e, t),
    r = e.type || e.enum !== void 0 || e.const !== void 0;
  if (e.anyOf && Array.isArray(e.anyOf)) {
    let i = e.anyOf.map((e) => $(e, t)),
      a = Q.union(i);
    n = r ? Q.intersection(n, a) : a;
  }
  if (e.oneOf && Array.isArray(e.oneOf)) {
    let i = e.oneOf.map((e) => $(e, t)),
      a = Q.xor(i);
    n = r ? Q.intersection(n, a) : a;
  }
  if (e.allOf && Array.isArray(e.allOf)) {
    if (e.allOf.length === 0) n = r ? n : Q.any();
    else {
      let i = r ? n : $(e.allOf[0], t),
        a = +!r;
      for (let n = a; n < e.allOf.length; n++)
        i = Q.intersection(i, $(e.allOf[n], t));
      n = i;
    }
  }
  (e.nullable === !0 && t.version === `openapi-3.0` && (n = Q.nullable(n)),
    e.readOnly === !0 && (n = Q.readonly(n)),
    e.default !== void 0 && (n = n.default(e.default)));
  let i = {};
  for (let t of [
    `$id`,
    `id`,
    `$comment`,
    `$anchor`,
    `$vocabulary`,
    `$dynamicRef`,
    `$dynamicAnchor`,
  ])
    t in e && (i[t] = e[t]);
  for (let t of [`contentEncoding`, `contentMediaType`, `contentSchema`])
    t in e && (i[t] = e[t]);
  for (let t of Object.keys(e)) Cp.has(t) || (i[t] = e[t]);
  return (
    Object.keys(i).length > 0 && t.registry.add(n, i),
    e.description && (n = n.describe(e.description)),
    n
  );
}
function Dp(e, t) {
  if (typeof e == `boolean`) return e ? Q.any() : Q.never();
  let n;
  try {
    n = JSON.parse(JSON.stringify(e));
  } catch {
    throw Error(
      `fromJSONSchema input is not valid JSON (possibly cyclic); use $defs/$ref for recursive schemas`,
    );
  }
  let r = {
    version: wp(n, t?.defaultTarget),
    defs: n.$defs || n.definitions || {},
    refs: new Map(),
    processing: new Set(),
    rootSchema: n,
    registry: t?.registry ?? k,
  };
  return $(n, r);
}
var Op = e.r({
  bigint: () => Mp,
  boolean: () => jp,
  date: () => Np,
  number: () => Ap,
  string: () => kp,
});
function kp(e) {
  return as(Eu, e);
}
function Ap(e) {
  return Fs(bd, e);
}
function jp(e) {
  return Hs(Dd, e);
}
function Mp(e) {
  return Ws(kd, e);
}
function Np(e) {
  return tc(qd, e);
}
var Pp = e.r({
  $brand: () => i,
  $input: () => ts,
  $output: () => es,
  NEVER: () => n,
  TimePrecision: () => ks,
  ZodAny: () => Bd,
  ZodArray: () => Yd,
  ZodBase64: () => cd,
  ZodBase64URL: () => ud,
  ZodBigInt: () => kd,
  ZodBigIntFormat: () => jd,
  ZodBoolean: () => Dd,
  ZodCIDRv4: () => id,
  ZodCIDRv6: () => od,
  ZodCUID: () => Hu,
  ZodCUID2: () => Wu,
  ZodCatch: () => Hf,
  ZodCodec: () => Jf,
  ZodCustom: () => cp,
  ZodCustomStringFormat: () => K,
  ZodDate: () => qd,
  ZodDefault: () => Pf,
  ZodDiscriminatedUnion: () => of,
  ZodE164: () => fd,
  ZodEmail: () => Du,
  ZodEmoji: () => Ru,
  ZodEnum: () => Z,
  ZodError: () => lu,
  ZodExactOptional: () => kf,
  ZodFile: () => Cf,
  ZodFirstPartyTypeKind: () => Sp,
  ZodFunction: () => op,
  ZodGUID: () => ku,
  ZodIPv4: () => Qu,
  ZodIPv6: () => nd,
  ZodISODate: () => nu,
  ZodISODateTime: () => eu,
  ZodISODuration: () => ou,
  ZodISOTime: () => iu,
  ZodIntersection: () => cf,
  ZodIssueCode: () => yp,
  ZodJWT: () => md,
  ZodKSUID: () => Xu,
  ZodLazy: () => np,
  ZodLiteral: () => xf,
  ZodMAC: () => ed,
  ZodMap: () => hf,
  ZodNaN: () => Wf,
  ZodNanoID: () => Bu,
  ZodNever: () => Ud,
  ZodNonOptional: () => Rf,
  ZodNull: () => Rd,
  ZodNullable: () => jf,
  ZodNumber: () => bd,
  ZodNumberFormat: () => q,
  ZodObject: () => Zd,
  ZodOptional: () => Df,
  ZodPipe: () => Kf,
  ZodPrefault: () => If,
  ZodPreprocess: () => Zf,
  ZodPromise: () => ip,
  ZodReadonly: () => Qf,
  ZodRealError: () => V,
  ZodRecord: () => X,
  ZodSet: () => _f,
  ZodString: () => Eu,
  ZodStringFormat: () => W,
  ZodSuccess: () => Bf,
  ZodSymbol: () => Pd,
  ZodTemplateLiteral: () => ep,
  ZodTransform: () => Tf,
  ZodTuple: () => uf,
  ZodType: () => H,
  ZodULID: () => Ku,
  ZodURL: () => Fu,
  ZodUUID: () => G,
  ZodUndefined: () => Id,
  ZodUnion: () => tf,
  ZodUnknown: () => Hd,
  ZodVoid: () => Gd,
  ZodXID: () => Ju,
  ZodXor: () => rf,
  _ZodString: () => Tu,
  _default: () => Ff,
  _function: () => sp,
  any: () => Vd,
  array: () => Y,
  base64: () => ld,
  base64url: () => dd,
  bigint: () => Ad,
  boolean: () => Od,
  catch: () => Uf,
  check: () => lp,
  cidrv4: () => ad,
  cidrv6: () => sd,
  clone: () => y,
  codec: () => Yf,
  coerce: () => Op,
  config: () => c,
  core: () => Zl,
  cuid: () => Uu,
  cuid2: () => Gu,
  custom: () => up,
  date: () => Jd,
  decode: () => hu,
  decodeAsync: () => _u,
  describe: () => pp,
  discriminatedUnion: () => sf,
  e164: () => pd,
  email: () => Ou,
  emoji: () => zu,
  encode: () => mu,
  encodeAsync: () => gu,
  endsWith: () => hc,
  enum: () => yf,
  exactOptional: () => Af,
  file: () => wf,
  flattenError: () => Ze,
  float32: () => Cd,
  float64: () => wd,
  formatError: () => Qe,
  fromJSONSchema: () => Dp,
  function: () => sp,
  getErrorMap: () => xp,
  globalRegistry: () => k,
  gt: () => M,
  gte: () => N,
  guid: () => Au,
  hash: () => yd,
  hex: () => vd,
  hostname: () => _d,
  httpUrl: () => Lu,
  includes: () => pc,
  instanceof: () => hp,
  int: () => Sd,
  int32: () => Td,
  int64: () => Md,
  intersection: () => lf,
  invertCodec: () => Xf,
  ipv4: () => $u,
  ipv6: () => rd,
  iso: () => $l,
  json: () => _p,
  jwt: () => hd,
  keyof: () => Xd,
  ksuid: () => Zu,
  lazy: () => rp,
  length: () => lc,
  literal: () => Sf,
  locales: () => Qo,
  looseObject: () => ef,
  looseRecord: () => mf,
  lowercase: () => dc,
  lt: () => A,
  lte: () => j,
  mac: () => td,
  map: () => gf,
  maxLength: () => cc,
  maxSize: () => F,
  meta: () => mp,
  mime: () => _c,
  minLength: () => L,
  minSize: () => I,
  multipleOf: () => P,
  nan: () => Gf,
  nanoid: () => Vu,
  nativeEnum: () => bf,
  negative: () => ic,
  never: () => Wd,
  nonnegative: () => oc,
  nonoptional: () => zf,
  nonpositive: () => ac,
  normalize: () => vc,
  null: () => zd,
  nullable: () => Mf,
  nullish: () => Nf,
  number: () => xd,
  object: () => Qd,
  optional: () => Of,
  overwrite: () => R,
  parse: () => uu,
  parseAsync: () => du,
  partialRecord: () => pf,
  pipe: () => qf,
  positive: () => rc,
  prefault: () => Lf,
  preprocess: () => vp,
  prettifyError: () => tt,
  promise: () => ap,
  property: () => gc,
  readonly: () => $f,
  record: () => ff,
  refine: () => dp,
  regex: () => uc,
  regexes: () => Et,
  registry: () => rs,
  safeDecode: () => yu,
  safeDecodeAsync: () => xu,
  safeEncode: () => vu,
  safeEncodeAsync: () => bu,
  safeParse: () => fu,
  safeParseAsync: () => pu,
  set: () => vf,
  setErrorMap: () => bp,
  size: () => sc,
  slugify: () => Sc,
  startsWith: () => mc,
  strictObject: () => $d,
  string: () => U,
  stringFormat: () => gd,
  stringbool: () => gp,
  success: () => Vf,
  superRefine: () => fp,
  symbol: () => Fd,
  templateLiteral: () => tp,
  toJSONSchema: () => Jl,
  toLowerCase: () => bc,
  toUpperCase: () => xc,
  transform: () => Ef,
  treeifyError: () => $e,
  trim: () => yc,
  tuple: () => df,
  uint32: () => Ed,
  uint64: () => Nd,
  ulid: () => qu,
  undefined: () => Ld,
  union: () => nf,
  unknown: () => J,
  uppercase: () => fc,
  url: () => Iu,
  util: () => l,
  uuid: () => ju,
  uuidv4: () => Mu,
  uuidv6: () => Nu,
  uuidv7: () => Pu,
  void: () => Kd,
  xid: () => Yu,
  xor: () => af,
});
c(_a());
var Fp = e.r({
    $brand: () => i,
    $input: () => ts,
    $output: () => es,
    NEVER: () => n,
    TimePrecision: () => ks,
    ZodAny: () => Bd,
    ZodArray: () => Yd,
    ZodBase64: () => cd,
    ZodBase64URL: () => ud,
    ZodBigInt: () => kd,
    ZodBigIntFormat: () => jd,
    ZodBoolean: () => Dd,
    ZodCIDRv4: () => id,
    ZodCIDRv6: () => od,
    ZodCUID: () => Hu,
    ZodCUID2: () => Wu,
    ZodCatch: () => Hf,
    ZodCodec: () => Jf,
    ZodCustom: () => cp,
    ZodCustomStringFormat: () => K,
    ZodDate: () => qd,
    ZodDefault: () => Pf,
    ZodDiscriminatedUnion: () => of,
    ZodE164: () => fd,
    ZodEmail: () => Du,
    ZodEmoji: () => Ru,
    ZodEnum: () => Z,
    ZodError: () => lu,
    ZodExactOptional: () => kf,
    ZodFile: () => Cf,
    ZodFirstPartyTypeKind: () => Sp,
    ZodFunction: () => op,
    ZodGUID: () => ku,
    ZodIPv4: () => Qu,
    ZodIPv6: () => nd,
    ZodISODate: () => nu,
    ZodISODateTime: () => eu,
    ZodISODuration: () => ou,
    ZodISOTime: () => iu,
    ZodIntersection: () => cf,
    ZodIssueCode: () => yp,
    ZodJWT: () => md,
    ZodKSUID: () => Xu,
    ZodLazy: () => np,
    ZodLiteral: () => xf,
    ZodMAC: () => ed,
    ZodMap: () => hf,
    ZodNaN: () => Wf,
    ZodNanoID: () => Bu,
    ZodNever: () => Ud,
    ZodNonOptional: () => Rf,
    ZodNull: () => Rd,
    ZodNullable: () => jf,
    ZodNumber: () => bd,
    ZodNumberFormat: () => q,
    ZodObject: () => Zd,
    ZodOptional: () => Df,
    ZodPipe: () => Kf,
    ZodPrefault: () => If,
    ZodPreprocess: () => Zf,
    ZodPromise: () => ip,
    ZodReadonly: () => Qf,
    ZodRealError: () => V,
    ZodRecord: () => X,
    ZodSet: () => _f,
    ZodString: () => Eu,
    ZodStringFormat: () => W,
    ZodSuccess: () => Bf,
    ZodSymbol: () => Pd,
    ZodTemplateLiteral: () => ep,
    ZodTransform: () => Tf,
    ZodTuple: () => uf,
    ZodType: () => H,
    ZodULID: () => Ku,
    ZodURL: () => Fu,
    ZodUUID: () => G,
    ZodUndefined: () => Id,
    ZodUnion: () => tf,
    ZodUnknown: () => Hd,
    ZodVoid: () => Gd,
    ZodXID: () => Ju,
    ZodXor: () => rf,
    _ZodString: () => Tu,
    _default: () => Ff,
    _function: () => sp,
    any: () => Vd,
    array: () => Y,
    base64: () => ld,
    base64url: () => dd,
    bigint: () => Ad,
    boolean: () => Od,
    catch: () => Uf,
    check: () => lp,
    cidrv4: () => ad,
    cidrv6: () => sd,
    clone: () => y,
    codec: () => Yf,
    coerce: () => Op,
    config: () => c,
    core: () => Zl,
    cuid: () => Uu,
    cuid2: () => Gu,
    custom: () => up,
    date: () => Jd,
    decode: () => hu,
    decodeAsync: () => _u,
    default: () => Ip,
    describe: () => pp,
    discriminatedUnion: () => sf,
    e164: () => pd,
    email: () => Ou,
    emoji: () => zu,
    encode: () => mu,
    encodeAsync: () => gu,
    endsWith: () => hc,
    enum: () => yf,
    exactOptional: () => Af,
    file: () => wf,
    flattenError: () => Ze,
    float32: () => Cd,
    float64: () => wd,
    formatError: () => Qe,
    fromJSONSchema: () => Dp,
    function: () => sp,
    getErrorMap: () => xp,
    globalRegistry: () => k,
    gt: () => M,
    gte: () => N,
    guid: () => Au,
    hash: () => yd,
    hex: () => vd,
    hostname: () => _d,
    httpUrl: () => Lu,
    includes: () => pc,
    instanceof: () => hp,
    int: () => Sd,
    int32: () => Td,
    int64: () => Md,
    intersection: () => lf,
    invertCodec: () => Xf,
    ipv4: () => $u,
    ipv6: () => rd,
    iso: () => $l,
    json: () => _p,
    jwt: () => hd,
    keyof: () => Xd,
    ksuid: () => Zu,
    lazy: () => rp,
    length: () => lc,
    literal: () => Sf,
    locales: () => Qo,
    looseObject: () => ef,
    looseRecord: () => mf,
    lowercase: () => dc,
    lt: () => A,
    lte: () => j,
    mac: () => td,
    map: () => gf,
    maxLength: () => cc,
    maxSize: () => F,
    meta: () => mp,
    mime: () => _c,
    minLength: () => L,
    minSize: () => I,
    multipleOf: () => P,
    nan: () => Gf,
    nanoid: () => Vu,
    nativeEnum: () => bf,
    negative: () => ic,
    never: () => Wd,
    nonnegative: () => oc,
    nonoptional: () => zf,
    nonpositive: () => ac,
    normalize: () => vc,
    null: () => zd,
    nullable: () => Mf,
    nullish: () => Nf,
    number: () => xd,
    object: () => Qd,
    optional: () => Of,
    overwrite: () => R,
    parse: () => uu,
    parseAsync: () => du,
    partialRecord: () => pf,
    pipe: () => qf,
    positive: () => rc,
    prefault: () => Lf,
    preprocess: () => vp,
    prettifyError: () => tt,
    promise: () => ap,
    property: () => gc,
    readonly: () => $f,
    record: () => ff,
    refine: () => dp,
    regex: () => uc,
    regexes: () => Et,
    registry: () => rs,
    safeDecode: () => yu,
    safeDecodeAsync: () => xu,
    safeEncode: () => vu,
    safeEncodeAsync: () => bu,
    safeParse: () => fu,
    safeParseAsync: () => pu,
    set: () => vf,
    setErrorMap: () => bp,
    size: () => sc,
    slugify: () => Sc,
    startsWith: () => mc,
    strictObject: () => $d,
    string: () => U,
    stringFormat: () => gd,
    stringbool: () => gp,
    success: () => Vf,
    superRefine: () => fp,
    symbol: () => Fd,
    templateLiteral: () => tp,
    toJSONSchema: () => Jl,
    toLowerCase: () => bc,
    toUpperCase: () => xc,
    transform: () => Ef,
    treeifyError: () => $e,
    trim: () => yc,
    tuple: () => df,
    uint32: () => Ed,
    uint64: () => Nd,
    ulid: () => qu,
    undefined: () => Ld,
    union: () => nf,
    unknown: () => J,
    uppercase: () => fc,
    url: () => Iu,
    util: () => l,
    uuid: () => ju,
    uuidv4: () => Mu,
    uuidv6: () => Nu,
    uuidv7: () => Pu,
    void: () => Kd,
    xid: () => Yu,
    xor: () => af,
    z: () => Pp,
  }),
  Ip = Pp;
(Object.defineProperty(exports, "A", {
  enumerable: !0,
  get: function () {
    return vp;
  },
}),
  Object.defineProperty(exports, "B", {
    enumerable: !0,
    get: function () {
      return lu;
    },
  }),
  Object.defineProperty(exports, "C", {
    enumerable: !0,
    get: function () {
      return rp;
    },
  }),
  Object.defineProperty(exports, "D", {
    enumerable: !0,
    get: function () {
      return xd;
    },
  }),
  Object.defineProperty(exports, "E", {
    enumerable: !0,
    get: function () {
      return Wd;
    },
  }),
  Object.defineProperty(exports, "F", {
    enumerable: !0,
    get: function () {
      return df;
    },
  }),
  Object.defineProperty(exports, "H", {
    enumerable: !0,
    get: function () {
      return tu;
    },
  }),
  Object.defineProperty(exports, "I", {
    enumerable: !0,
    get: function () {
      return nf;
    },
  }),
  Object.defineProperty(exports, "L", {
    enumerable: !0,
    get: function () {
      return J;
    },
  }),
  Object.defineProperty(exports, "M", {
    enumerable: !0,
    get: function () {
      return $d;
    },
  }),
  Object.defineProperty(exports, "N", {
    enumerable: !0,
    get: function () {
      return U;
    },
  }),
  Object.defineProperty(exports, "O", {
    enumerable: !0,
    get: function () {
      return Qd;
    },
  }),
  Object.defineProperty(exports, "P", {
    enumerable: !0,
    get: function () {
      return tp;
    },
  }),
  Object.defineProperty(exports, "R", {
    enumerable: !0,
    get: function () {
      return Iu;
    },
  }),
  Object.defineProperty(exports, "S", {
    enumerable: !0,
    get: function () {
      return _p;
    },
  }),
  Object.defineProperty(exports, "T", {
    enumerable: !0,
    get: function () {
      return ef;
    },
  }),
  Object.defineProperty(exports, "U", {
    enumerable: !0,
    get: function () {
      return Jl;
    },
  }),
  Object.defineProperty(exports, "V", {
    enumerable: !0,
    get: function () {
      return ru;
    },
  }),
  Object.defineProperty(exports, "W", {
    enumerable: !0,
    get: function () {
      return n;
    },
  }),
  Object.defineProperty(exports, "_", {
    enumerable: !0,
    get: function () {
      return Od;
    },
  }),
  Object.defineProperty(exports, "a", {
    enumerable: !0,
    get: function () {
      return Yd;
    },
  }),
  Object.defineProperty(exports, "b", {
    enumerable: !0,
    get: function () {
      return lf;
    },
  }),
  Object.defineProperty(exports, "c", {
    enumerable: !0,
    get: function () {
      return Zd;
    },
  }),
  Object.defineProperty(exports, "d", {
    enumerable: !0,
    get: function () {
      return yf;
    },
  }),
  Object.defineProperty(exports, "f", {
    enumerable: !0,
    get: function () {
      return hp;
    },
  }),
  Object.defineProperty(exports, "g", {
    enumerable: !0,
    get: function () {
      return ld;
    },
  }),
  Object.defineProperty(exports, "h", {
    enumerable: !0,
    get: function () {
      return Y;
    },
  }),
  Object.defineProperty(exports, "i", {
    enumerable: !0,
    get: function () {
      return kp;
    },
  }),
  Object.defineProperty(exports, "j", {
    enumerable: !0,
    get: function () {
      return ff;
    },
  }),
  Object.defineProperty(exports, "k", {
    enumerable: !0,
    get: function () {
      return Of;
    },
  }),
  Object.defineProperty(exports, "l", {
    enumerable: !0,
    get: function () {
      return Df;
    },
  }),
  Object.defineProperty(exports, "m", {
    enumerable: !0,
    get: function () {
      return Ld;
    },
  }),
  Object.defineProperty(exports, "n", {
    enumerable: !0,
    get: function () {
      return Fp;
    },
  }),
  Object.defineProperty(exports, "o", {
    enumerable: !0,
    get: function () {
      return Pf;
    },
  }),
  Object.defineProperty(exports, "p", {
    enumerable: !0,
    get: function () {
      return zd;
    },
  }),
  Object.defineProperty(exports, "r", {
    enumerable: !0,
    get: function () {
      return Ap;
    },
  }),
  Object.defineProperty(exports, "s", {
    enumerable: !0,
    get: function () {
      return jf;
    },
  }),
  Object.defineProperty(exports, "t", {
    enumerable: !0,
    get: function () {
      return Ip;
    },
  }),
  Object.defineProperty(exports, "u", {
    enumerable: !0,
    get: function () {
      return X;
    },
  }),
  Object.defineProperty(exports, "v", {
    enumerable: !0,
    get: function () {
      return up;
    },
  }),
  Object.defineProperty(exports, "w", {
    enumerable: !0,
    get: function () {
      return Sf;
    },
  }),
  Object.defineProperty(exports, "x", {
    enumerable: !0,
    get: function () {
      return $u;
    },
  }),
  Object.defineProperty(exports, "y", {
    enumerable: !0,
    get: function () {
      return sf;
    },
  }),
  Object.defineProperty(exports, "z", {
    enumerable: !0,
    get: function () {
      return ju;
    },
  }));
//# sourceMappingURL=zod-ClKgiFhi.js.map
