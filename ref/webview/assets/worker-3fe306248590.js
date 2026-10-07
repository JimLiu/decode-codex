var e = Object.create,
  t = Object.defineProperty,
  n = Object.getOwnPropertyDescriptor,
  r = Object.getOwnPropertyNames,
  i = Object.getPrototypeOf,
  a = Object.prototype.hasOwnProperty,
  o = (e, t) => () => (
    t || (e((t = { exports: {} }).exports, t), (e = null)),
    t.exports
  ),
  s = (e, i, o, s) => {
    if ((i && typeof i == `object`) || typeof i == `function`)
      for (var c = r(i), l = 0, u = c.length, d; l < u; l++)
        ((d = c[l]),
          !a.call(e, d) &&
            d !== o &&
            t(e, d, {
              get: ((e) => i[e]).bind(null, d),
              enumerable: !(s = n(i, d)) || s.enumerable,
            }));
    return e;
  },
  c = (n, r, o) => (
    (o = n == null ? {} : e(i(n))),
    s(
      r || !n || !n.__esModule || !a.call(n, `default`)
        ? t(o, `default`, { value: n, enumerable: !0 })
        : o,
      n,
    )
  ),
  l;
function u(e, t, n) {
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
var d = class extends Error {
    constructor() {
      super(
        `Encountered Promise during synchronous parse. Use .parseAsync() instead.`,
      );
    }
  },
  f = class extends Error {
    constructor(e) {
      (super(`Encountered unidirectional transform during encode: ${e}`),
        (this.name = `ZodEncodeError`));
    }
  };
(l = globalThis).__zod_globalConfig ?? (l.__zod_globalConfig = {});
const p = globalThis.__zod_globalConfig;
function m(e) {
  return (e && Object.assign(p, e), p);
}
function h(e) {
  let t = Object.values(e).filter((e) => typeof e == `number`);
  return Object.entries(e)
    .filter(([e, n]) => t.indexOf(+e) === -1)
    .map(([e, t]) => t);
}
function g(e, t) {
  return typeof t == `bigint` ? t.toString() : t;
}
function _(e) {
  return {
    get value() {
      {
        let t = e();
        return (Object.defineProperty(this, "value", { value: t }), t);
      }
    },
  };
}
function v(e) {
  return e == null;
}
function y(e) {
  let t = +!!e.startsWith(`^`),
    n = e.endsWith(`$`) ? e.length - 1 : e.length;
  return e.slice(t, n);
}
function b(e, t) {
  let n = e / t,
    r = Math.round(n),
    i = 2 ** -52 * Math.max(Math.abs(n), 1);
  return Math.abs(n - r) < i ? 0 : n - r;
}
const x = Symbol(`evaluating`);
function S(e, t, n) {
  let r;
  Object.defineProperty(e, t, {
    get() {
      if (r !== x) return (r === void 0 && ((r = x), (r = n())), r);
    },
    set(n) {
      Object.defineProperty(e, t, { value: n });
    },
    configurable: !0,
  });
}
function C(e, t, n) {
  Object.defineProperty(e, t, {
    value: n,
    writable: !0,
    enumerable: !0,
    configurable: !0,
  });
}
function ee(...e) {
  let t = {};
  for (let n of e) {
    let e = Object.getOwnPropertyDescriptors(n);
    Object.assign(t, e);
  }
  return Object.defineProperties({}, t);
}
function te(e) {
  return JSON.stringify(e);
}
function ne(e) {
  return e
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, ``)
    .replace(/[\s_-]+/g, `-`)
    .replace(/^-+|-+$/g, ``);
}
const re =
  `captureStackTrace` in Error ? Error.captureStackTrace : (...e) => {};
function ie(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
const ae = _(() => {
  if (
    p.jitless ||
    (typeof navigator < `u` && navigator?.userAgent?.includes(`Cloudflare`))
  )
    return !1;
  try {
    return (Function(``), !0);
  } catch {
    return !1;
  }
});
function oe(e) {
  if (ie(e) === !1) return !1;
  let t = e.constructor;
  if (t === void 0 || typeof t != `function`) return !0;
  let n = t.prototype;
  return (
    ie(n) !== !1 &&
    Object.prototype.hasOwnProperty.call(n, `isPrototypeOf`) !== !1
  );
}
function se(e) {
  return oe(e)
    ? { ...e }
    : Array.isArray(e)
      ? [...e]
      : e instanceof Map
        ? new Map(e)
        : e instanceof Set
          ? new Set(e)
          : e;
}
const ce = new Set([`string`, `number`, `symbol`]);
function le(e) {
  return e.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`);
}
function w(e, t, n) {
  let r = new e._zod.constr(t ?? e._zod.def);
  return ((!t || n?.parent) && (r._zod.parent = e), r);
}
function T(e) {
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
function ue(e) {
  return Object.keys(e).filter(
    (t) => e[t]._zod.optin === `optional` && e[t]._zod.optout === `optional`,
  );
}
const E = {
  safeint: [-(2 ** 53 - 1), 2 ** 53 - 1],
  int32: [-2147483648, 2147483647],
  uint32: [0, 4294967295],
  float32: [-34028234663852886e22, 34028234663852886e22],
  float64: [-Number.MAX_VALUE, Number.MAX_VALUE],
};
function de(e, t) {
  let n = e._zod.def,
    r = n.checks;
  if (r && r.length > 0)
    throw Error(
      `.pick() cannot be used on object schemas containing refinements`,
    );
  return w(
    e,
    ee(e._zod.def, {
      get shape() {
        let e = {};
        for (let r in t) {
          if (!(r in n.shape)) throw Error(`Unrecognized key: "${r}"`);
          t[r] && (e[r] = n.shape[r]);
        }
        return (C(this, `shape`, e), e);
      },
      checks: [],
    }),
  );
}
function fe(e, t) {
  let n = e._zod.def,
    r = n.checks;
  if (r && r.length > 0)
    throw Error(
      `.omit() cannot be used on object schemas containing refinements`,
    );
  return w(
    e,
    ee(e._zod.def, {
      get shape() {
        let r = { ...e._zod.def.shape };
        for (let e in t) {
          if (!(e in n.shape)) throw Error(`Unrecognized key: "${e}"`);
          t[e] && delete r[e];
        }
        return (C(this, `shape`, r), r);
      },
      checks: [],
    }),
  );
}
function pe(e, t) {
  if (!oe(t)) throw Error(`Invalid input to extend: expected a plain object`);
  let n = e._zod.def.checks;
  if (n && n.length > 0) {
    let n = e._zod.def.shape;
    for (let e in t)
      if (Object.getOwnPropertyDescriptor(n, e) !== void 0)
        throw Error(
          "Cannot overwrite keys on object schemas containing refinements. Use `.safeExtend()` instead.",
        );
  }
  return w(
    e,
    ee(e._zod.def, {
      get shape() {
        let n = { ...e._zod.def.shape, ...t };
        return (C(this, `shape`, n), n);
      },
    }),
  );
}
function me(e, t) {
  if (!oe(t))
    throw Error(`Invalid input to safeExtend: expected a plain object`);
  return w(
    e,
    ee(e._zod.def, {
      get shape() {
        let n = { ...e._zod.def.shape, ...t };
        return (C(this, `shape`, n), n);
      },
    }),
  );
}
function he(e, t) {
  if (e._zod.def.checks?.length)
    throw Error(
      `.merge() cannot be used on object schemas containing refinements. Use .safeExtend() instead.`,
    );
  return w(
    e,
    ee(e._zod.def, {
      get shape() {
        let n = { ...e._zod.def.shape, ...t._zod.def.shape };
        return (C(this, `shape`, n), n);
      },
      get catchall() {
        return t._zod.def.catchall;
      },
      checks: t._zod.def.checks ?? [],
    }),
  );
}
function ge(e, t, n) {
  let r = t._zod.def.checks;
  if (r && r.length > 0)
    throw Error(
      `.partial() cannot be used on object schemas containing refinements`,
    );
  return w(
    t,
    ee(t._zod.def, {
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
        return (C(this, `shape`, i), i);
      },
      checks: [],
    }),
  );
}
function _e(e, t, n) {
  return w(
    t,
    ee(t._zod.def, {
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
        return (C(this, `shape`, i), i);
      },
    }),
  );
}
function D(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let n = t; n < e.issues.length; n++)
    if (e.issues[n]?.continue !== !0) return !0;
  return !1;
}
function ve(e, t = 0) {
  if (e.aborted === !0) return !0;
  for (let n = t; n < e.issues.length; n++)
    if (e.issues[n]?.continue === !1) return !0;
  return !1;
}
function O(e, t) {
  return t.map((t) => {
    var n;
    return ((n = t).path ?? (n.path = []), t.path.unshift(e), t);
  });
}
function ye(e) {
  return typeof e == `string` ? e : e?.message;
}
function be(e, t, n) {
  let r = e.message
      ? e.message
      : (ye(e.inst?._zod.def?.error?.(e)) ??
        ye(t?.error?.(e)) ??
        ye(n.customError?.(e)) ??
        ye(n.localeError?.(e)) ??
        `Invalid input`),
    { inst: i, continue: a, input: o, ...s } = e;
  return ((s.path ??= []), (s.message = r), t?.reportInput && (s.input = o), s);
}
function xe(e) {
  return Array.isArray(e)
    ? `array`
    : typeof e == `string`
      ? `string`
      : `unknown`;
}
function Se(...e) {
  let [t, n, r] = e;
  return typeof t == `string`
    ? { message: t, code: `custom`, input: n, inst: r }
    : { ...t };
}
const Ce = (e, t) => {
    ((e.name = `$ZodError`),
      Object.defineProperty(e, "_zod", { value: e._zod, enumerable: !1 }),
      Object.defineProperty(e, "issues", { value: t, enumerable: !1 }),
      (e.message = JSON.stringify(t, g, 2)),
      Object.defineProperty(e, "toString", {
        value: () => e.message,
        enumerable: !1,
      }));
  },
  we = u(`$ZodError`, Ce),
  Te = u(`$ZodError`, Ce, { Parent: Error });
function Ee(e, t = (e) => e.message) {
  let n = {},
    r = [];
  for (let i of e.issues)
    i.path.length > 0
      ? ((n[i.path[0]] = n[i.path[0]] || []), n[i.path[0]].push(t(i)))
      : r.push(t(i));
  return { formErrors: r, fieldErrors: n };
}
function De(e, t = (e) => e.message) {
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
const Oe = (e) => (t, n, r, i) => {
    let a = r ? { ...r, async: !1 } : { async: !1 },
      o = t._zod.run({ value: n, issues: [] }, a);
    if (o instanceof Promise) throw new d();
    if (o.issues.length) {
      let t = new (i?.Err ?? e)(o.issues.map((e) => be(e, a, m())));
      throw (re(t, i?.callee), t);
    }
    return o.value;
  },
  ke = (e) => async (t, n, r, i) => {
    let a = r ? { ...r, async: !0 } : { async: !0 },
      o = t._zod.run({ value: n, issues: [] }, a);
    if ((o instanceof Promise && (o = await o), o.issues.length)) {
      let t = new (i?.Err ?? e)(o.issues.map((e) => be(e, a, m())));
      throw (re(t, i?.callee), t);
    }
    return o.value;
  },
  Ae = (e) => (t, n, r) => {
    let i = r ? { ...r, async: !1 } : { async: !1 },
      a = t._zod.run({ value: n, issues: [] }, i);
    if (a instanceof Promise) throw new d();
    return a.issues.length
      ? {
          success: !1,
          error: new (e ?? we)(a.issues.map((e) => be(e, i, m()))),
        }
      : { success: !0, data: a.value };
  },
  je = Ae(Te),
  Me = (e) => async (t, n, r) => {
    let i = r ? { ...r, async: !0 } : { async: !0 },
      a = t._zod.run({ value: n, issues: [] }, i);
    return (
      a instanceof Promise && (a = await a),
      a.issues.length
        ? { success: !1, error: new e(a.issues.map((e) => be(e, i, m()))) }
        : { success: !0, data: a.value }
    );
  },
  Ne = Me(Te),
  Pe = (e) => (t, n, r) => {
    let i = r ? { ...r, direction: `backward` } : { direction: `backward` };
    return Oe(e)(t, n, i);
  },
  Fe = (e) => (t, n, r) => Oe(e)(t, n, r),
  Ie = (e) => async (t, n, r) => {
    let i = r ? { ...r, direction: `backward` } : { direction: `backward` };
    return ke(e)(t, n, i);
  },
  Le = (e) => async (t, n, r) => ke(e)(t, n, r),
  Re = (e) => (t, n, r) => {
    let i = r ? { ...r, direction: `backward` } : { direction: `backward` };
    return Ae(e)(t, n, i);
  },
  ze = (e) => (t, n, r) => Ae(e)(t, n, r),
  Be = (e) => async (t, n, r) => {
    let i = r ? { ...r, direction: `backward` } : { direction: `backward` };
    return Me(e)(t, n, i);
  },
  Ve = (e) => async (t, n, r) => Me(e)(t, n, r),
  k = /^[cC][0-9a-z]{6,}$/,
  He = /^[0-9a-z]+$/,
  Ue = /^[0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{26}$/,
  We = /^[0-9a-vA-V]{20}$/,
  A = /^[A-Za-z0-9]{27}$/,
  Ge = /^[a-zA-Z0-9_-]{21}$/,
  Ke =
    /^P(?:(\d+W)|(?!.*W)(?=\d|T\d)(\d+Y)?(\d+M)?(\d+D)?(T(?=\d)(\d+H)?(\d+M)?(\d+([.,]\d+)?S)?)?)$/,
  qe =
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$/,
  Je = (e) =>
    e
      ? RegExp(
          `^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-${e}[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$`,
        )
      : /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  Ye =
    /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/;
function Xe() {
  return RegExp(`^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`, `u`);
}
const Ze =
    /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
  Qe =
    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:))$/,
  $e =
    /^((25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/([0-9]|[1-2][0-9]|3[0-2])$/,
  et =
    /^(([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}|::|([0-9a-fA-F]{1,4})?::([0-9a-fA-F]{1,4}:?){0,6})\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/,
  tt =
    /^$|^(?:[0-9a-zA-Z+/]{4})*(?:(?:[0-9a-zA-Z+/]{2}==)|(?:[0-9a-zA-Z+/]{3}=))?$/,
  j = /^[A-Za-z0-9_-]*$/,
  M = /^https?$/,
  nt = /^\+[1-9]\d{6,14}$/,
  rt = `(?:(?:\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\\d|30)|(?:02)-(?:0[1-9]|1\\d|2[0-8])))`,
  it = RegExp(`^${rt}$`);
function at(e) {
  let t = `(?:[01]\\d|2[0-3]):[0-5]\\d`;
  return typeof e.precision == `number`
    ? e.precision === -1
      ? `${t}`
      : e.precision === 0
        ? `${t}:[0-5]\\d`
        : `${t}:[0-5]\\d\\.\\d{${e.precision}}`
    : `${t}(?::[0-5]\\d(?:\\.\\d+)?)?`;
}
function ot(e) {
  return RegExp(`^${at(e)}$`);
}
function st(e) {
  let t = at({ precision: e.precision }),
    n = [`Z`];
  (e.local && n.push(``),
    e.offset && n.push(`([+-](?:[01]\\d|2[0-3]):[0-5]\\d)`));
  let r = `${t}(?:${n.join(`|`)})`;
  return RegExp(`^${rt}T(?:${r})$`);
}
const ct = (e) => {
    let t = e
      ? `[\\s\\S]{${e?.minimum ?? 0},${e?.maximum ?? ``}}`
      : `[\\s\\S]*`;
    return RegExp(`^${t}$`);
  },
  lt = /^-?\d+$/,
  ut = /^-?\d+(?:\.\d+)?$/,
  dt = /^(?:true|false)$/i,
  ft = /^[^A-Z]*$/,
  pt = /^[^a-z]*$/,
  N = u(`$ZodCheck`, (e, t) => {
    var n;
    ((e._zod ??= {}),
      (e._zod.def = t),
      (n = e._zod).onattach ?? (n.onattach = []));
  }),
  mt = { number: `number`, bigint: `bigint`, object: `date` },
  ht = u(`$ZodCheckLessThan`, (e, t) => {
    N.init(e, t);
    let n = mt[typeof t.value];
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
  P = u(`$ZodCheckGreaterThan`, (e, t) => {
    N.init(e, t);
    let n = mt[typeof t.value];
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
  gt = u(`$ZodCheckMultipleOf`, (e, t) => {
    (N.init(e, t),
      e._zod.onattach.push((e) => {
        var n;
        (n = e._zod.bag).multipleOf ?? (n.multipleOf = t.value);
      }),
      (e._zod.check = (n) => {
        if (typeof n.value != typeof t.value)
          throw Error(`Cannot mix number and bigint in multiple_of check.`);
        (typeof n.value == `bigint`
          ? n.value % t.value === BigInt(0)
          : b(n.value, t.value) === 0) ||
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
  _t = u(`$ZodCheckNumberFormat`, (e, t) => {
    (N.init(e, t), (t.format = t.format || `float64`));
    let n = t.format?.includes(`int`),
      r = n ? `int` : `number`,
      [i, a] = E[t.format];
    (e._zod.onattach.push((e) => {
      let r = e._zod.bag;
      ((r.format = t.format),
        (r.minimum = i),
        (r.maximum = a),
        n && (r.pattern = lt));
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
  vt = u(`$ZodCheckMaxLength`, (e, t) => {
    var n;
    (N.init(e, t),
      (n = e._zod.def).when ??
        (n.when = (e) => {
          let t = e.value;
          return !v(t) && t.length !== void 0;
        }),
      e._zod.onattach.push((e) => {
        let n = e._zod.bag.maximum ?? 1 / 0;
        t.maximum < n && (e._zod.bag.maximum = t.maximum);
      }),
      (e._zod.check = (n) => {
        let r = n.value;
        if (r.length <= t.maximum) return;
        let i = xe(r);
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
  yt = u(`$ZodCheckMinLength`, (e, t) => {
    var n;
    (N.init(e, t),
      (n = e._zod.def).when ??
        (n.when = (e) => {
          let t = e.value;
          return !v(t) && t.length !== void 0;
        }),
      e._zod.onattach.push((e) => {
        let n = e._zod.bag.minimum ?? -1 / 0;
        t.minimum > n && (e._zod.bag.minimum = t.minimum);
      }),
      (e._zod.check = (n) => {
        let r = n.value;
        if (r.length >= t.minimum) return;
        let i = xe(r);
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
  bt = u(`$ZodCheckLengthEquals`, (e, t) => {
    var n;
    (N.init(e, t),
      (n = e._zod.def).when ??
        (n.when = (e) => {
          let t = e.value;
          return !v(t) && t.length !== void 0;
        }),
      e._zod.onattach.push((e) => {
        let n = e._zod.bag;
        ((n.minimum = t.length), (n.maximum = t.length), (n.length = t.length));
      }),
      (e._zod.check = (n) => {
        let r = n.value,
          i = r.length;
        if (i === t.length) return;
        let a = xe(r),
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
  xt = u(`$ZodCheckStringFormat`, (e, t) => {
    var n, r;
    (N.init(e, t),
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
  St = u(`$ZodCheckRegex`, (e, t) => {
    (xt.init(e, t),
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
  Ct = u(`$ZodCheckLowerCase`, (e, t) => {
    ((t.pattern ??= ft), xt.init(e, t));
  }),
  wt = u(`$ZodCheckUpperCase`, (e, t) => {
    ((t.pattern ??= pt), xt.init(e, t));
  }),
  Tt = u(`$ZodCheckIncludes`, (e, t) => {
    N.init(e, t);
    let n = le(t.includes),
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
  F = u(`$ZodCheckStartsWith`, (e, t) => {
    N.init(e, t);
    let n = RegExp(`^${le(t.prefix)}.*`);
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
  Et = u(`$ZodCheckEndsWith`, (e, t) => {
    N.init(e, t);
    let n = RegExp(`.*${le(t.suffix)}$`);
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
  }),
  Dt = u(`$ZodCheckOverwrite`, (e, t) => {
    (N.init(e, t),
      (e._zod.check = (e) => {
        e.value = t.tx(e.value);
      }));
  });
var Ot = class {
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
      r = t.map((e) => e.slice(n)).map((e) => ` `.repeat(this.indent * 2) + e);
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
};
const kt = { major: 4, minor: 4, patch: 3 },
  I = u(`$ZodType`, (e, t) => {
    var n;
    ((e ??= {}),
      (e._zod.def = t),
      (e._zod.bag = e._zod.bag || {}),
      (e._zod.version = kt));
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
          let r = D(e),
            i;
          for (let a of t) {
            if (a._zod.def.when) {
              if (ve(e) || !a._zod.def.when(e)) continue;
            } else if (r) continue;
            let t = e.issues.length,
              o = a._zod.check(e);
            if (o instanceof Promise && n?.async === !1) throw new d();
            if (i || o instanceof Promise)
              i = (i ?? Promise.resolve()).then(async () => {
                (await o, e.issues.length !== t && (r ||= D(e, t)));
              });
            else {
              if (e.issues.length === t) continue;
              r ||= D(e, t);
            }
          }
          return i ? i.then(() => e) : e;
        },
        n = (n, i, a) => {
          if (D(n)) return ((n.aborted = !0), n);
          let o = t(i, r, a);
          if (o instanceof Promise) {
            if (a.async === !1) throw new d();
            return o.then((t) => e._zod.parse(t, a));
          }
          return e._zod.parse(o, a);
        };
      e._zod.run = (i, a) => {
        if (a.skipChecks) return e._zod.parse(i, a);
        if (a.direction === `backward`) {
          let t = e._zod.parse(
            { value: i.value, issues: [] },
            { ...a, skipChecks: !0 },
          );
          return t instanceof Promise ? t.then((e) => n(e, i, a)) : n(t, i, a);
        }
        let o = e._zod.parse(i, a);
        if (o instanceof Promise) {
          if (a.async === !1) throw new d();
          return o.then((e) => t(e, r, a));
        }
        return t(o, r, a);
      };
    }
    S(e, `~standard`, () => ({
      validate: (t) => {
        try {
          let n = je(e, t);
          return n.success ? { value: n.data } : { issues: n.error?.issues };
        } catch {
          return Ne(e, t).then((e) =>
            e.success ? { value: e.data } : { issues: e.error?.issues },
          );
        }
      },
      vendor: `zod`,
      version: 1,
    }));
  }),
  At = u(`$ZodString`, (e, t) => {
    (I.init(e, t),
      (e._zod.pattern =
        [...(e?._zod.bag?.patterns ?? [])].pop() ?? ct(e._zod.bag)),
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
  L = u(`$ZodStringFormat`, (e, t) => {
    (xt.init(e, t), At.init(e, t));
  }),
  R = u(`$ZodGUID`, (e, t) => {
    ((t.pattern ??= qe), L.init(e, t));
  }),
  jt = u(`$ZodUUID`, (e, t) => {
    if (t.version) {
      let e = { v1: 1, v2: 2, v3: 3, v4: 4, v5: 5, v6: 6, v7: 7, v8: 8 }[
        t.version
      ];
      if (e === void 0) throw Error(`Invalid UUID version: "${t.version}"`);
      t.pattern ??= Je(e);
    } else t.pattern ??= Je();
    L.init(e, t);
  }),
  Mt = u(`$ZodEmail`, (e, t) => {
    ((t.pattern ??= Ye), L.init(e, t));
  }),
  Nt = u(`$ZodURL`, (e, t) => {
    (L.init(e, t),
      (e._zod.check = (n) => {
        try {
          let r = n.value.trim();
          if (
            !t.normalize &&
            t.protocol?.source === M.source &&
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
  Pt = u(`$ZodEmoji`, (e, t) => {
    ((t.pattern ??= Xe()), L.init(e, t));
  }),
  Ft = u(`$ZodNanoID`, (e, t) => {
    ((t.pattern ??= Ge), L.init(e, t));
  }),
  It = u(`$ZodCUID`, (e, t) => {
    ((t.pattern ??= k), L.init(e, t));
  }),
  Lt = u(`$ZodCUID2`, (e, t) => {
    ((t.pattern ??= He), L.init(e, t));
  }),
  Rt = u(`$ZodULID`, (e, t) => {
    ((t.pattern ??= Ue), L.init(e, t));
  }),
  zt = u(`$ZodXID`, (e, t) => {
    ((t.pattern ??= We), L.init(e, t));
  }),
  Bt = u(`$ZodKSUID`, (e, t) => {
    ((t.pattern ??= A), L.init(e, t));
  }),
  z = u(`$ZodISODateTime`, (e, t) => {
    ((t.pattern ??= st(t)), L.init(e, t));
  }),
  Vt = u(`$ZodISODate`, (e, t) => {
    ((t.pattern ??= it), L.init(e, t));
  }),
  Ht = u(`$ZodISOTime`, (e, t) => {
    ((t.pattern ??= ot(t)), L.init(e, t));
  }),
  Ut = u(`$ZodISODuration`, (e, t) => {
    ((t.pattern ??= Ke), L.init(e, t));
  }),
  B = u(`$ZodIPv4`, (e, t) => {
    ((t.pattern ??= Ze), L.init(e, t), (e._zod.bag.format = `ipv4`));
  }),
  Wt = u(`$ZodIPv6`, (e, t) => {
    ((t.pattern ??= Qe),
      L.init(e, t),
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
  Gt = u(`$ZodCIDRv4`, (e, t) => {
    ((t.pattern ??= $e), L.init(e, t));
  }),
  Kt = u(`$ZodCIDRv6`, (e, t) => {
    ((t.pattern ??= et),
      L.init(e, t),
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
function qt(e) {
  if (e === ``) return !0;
  if (/\s/.test(e) || e.length % 4 != 0) return !1;
  try {
    return (atob(e), !0);
  } catch {
    return !1;
  }
}
const Jt = u(`$ZodBase64`, (e, t) => {
  ((t.pattern ??= tt),
    L.init(e, t),
    (e._zod.bag.contentEncoding = `base64`),
    (e._zod.check = (n) => {
      qt(n.value) ||
        n.issues.push({
          code: `invalid_format`,
          format: `base64`,
          input: n.value,
          inst: e,
          continue: !t.abort,
        });
    }));
});
function V(e) {
  if (!j.test(e)) return !1;
  let t = e.replace(/[-_]/g, (e) => (e === `-` ? `+` : `/`));
  return qt(t.padEnd(Math.ceil(t.length / 4) * 4, `=`));
}
const Yt = u(`$ZodBase64URL`, (e, t) => {
    ((t.pattern ??= j),
      L.init(e, t),
      (e._zod.bag.contentEncoding = `base64url`),
      (e._zod.check = (n) => {
        V(n.value) ||
          n.issues.push({
            code: `invalid_format`,
            format: `base64url`,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  Xt = u(`$ZodE164`, (e, t) => {
    ((t.pattern ??= nt), L.init(e, t));
  });
function Zt(e, t = null) {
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
const Qt = u(`$ZodJWT`, (e, t) => {
    (L.init(e, t),
      (e._zod.check = (n) => {
        Zt(n.value, t.alg) ||
          n.issues.push({
            code: `invalid_format`,
            format: `jwt`,
            input: n.value,
            inst: e,
            continue: !t.abort,
          });
      }));
  }),
  $t = u(`$ZodNumber`, (e, t) => {
    (I.init(e, t),
      (e._zod.pattern = e._zod.bag.pattern ?? ut),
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
  en = u(`$ZodNumberFormat`, (e, t) => {
    (_t.init(e, t), $t.init(e, t));
  }),
  tn = u(`$ZodBoolean`, (e, t) => {
    (I.init(e, t),
      (e._zod.pattern = dt),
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
  nn = u(`$ZodUnknown`, (e, t) => {
    (I.init(e, t), (e._zod.parse = (e) => e));
  }),
  rn = u(`$ZodNever`, (e, t) => {
    (I.init(e, t),
      (e._zod.parse = (t, n) => (
        t.issues.push({
          expected: `never`,
          code: `invalid_type`,
          input: t.value,
          inst: e,
        }),
        t
      )));
  });
function an(e, t, n) {
  (e.issues.length && t.issues.push(...O(n, e.issues)), (t.value[n] = e.value));
}
const on = u(`$ZodArray`, (e, t) => {
  (I.init(e, t),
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
        s instanceof Promise ? a.push(s.then((t) => an(t, n, e))) : an(s, n, e);
      }
      return a.length ? Promise.all(a).then(() => n) : n;
    }));
});
function sn(e, t, n, r, i, a) {
  let o = n in r;
  if (e.issues.length) {
    if (i && a && !o) return;
    t.issues.push(...O(n, e.issues));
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
function cn(e) {
  let t = Object.keys(e.shape);
  for (let n of t)
    if (!e.shape?.[n]?._zod?.traits?.has(`$ZodType`))
      throw Error(`Invalid element at key "${n}": expected a Zod schema`);
  let n = ue(e.shape);
  return {
    ...e,
    keys: t,
    keySet: new Set(t),
    numKeys: t.length,
    optionalKeys: new Set(n),
  };
}
function ln(e, t, n, r, i, a) {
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
      ? e.push(a.then((e) => sn(e, n, i, t, u, d)))
      : sn(a, n, i, t, u, d);
  }
  return (
    o.length &&
      n.issues.push({ code: `unrecognized_keys`, keys: o, input: t, inst: a }),
    e.length ? Promise.all(e).then(() => n) : n
  );
}
const un = u(`$ZodObject`, (e, t) => {
    if ((I.init(e, t), !Object.getOwnPropertyDescriptor(t, `shape`)?.get)) {
      let e = t.shape;
      Object.defineProperty(t, "shape", {
        get: () => {
          let n = { ...e };
          return (Object.defineProperty(t, "shape", { value: n }), n);
        },
      });
    }
    let n = _(() => cn(t));
    S(e._zod, `propValues`, () => {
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
    let r = ie,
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
          ? c.push(a.then((n) => sn(n, t, e, s, r, i)))
          : sn(a, t, e, s, r, i);
      }
      return i
        ? ln(c, s, t, o, n.value, e)
        : c.length
          ? Promise.all(c).then(() => t)
          : t;
    };
  }),
  dn = u(`$ZodObjectJIT`, (e, t) => {
    un.init(e, t);
    let n = e._zod.parse,
      r = _(() => cn(t)),
      i = (e) => {
        let t = new Ot([`shape`, `payload`, `ctx`]),
          n = r.value,
          i = (e) => {
            let t = te(e);
            return `shape[${t}]._zod.run({ value: input[${t}], issues: [] }, ctx)`;
          };
        t.write(`const input = payload.value;`);
        let a = Object.create(null),
          o = 0;
        for (let e of n.keys) a[e] = `key_${o++}`;
        t.write(`const newResult = {};`);
        for (let r of n.keys) {
          let n = a[r],
            o = te(r),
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
      o = ie,
      s = !p.jitless,
      c = s && ae.value,
      l = t.catchall,
      u;
    e._zod.parse = (d, f) => {
      u ??= r.value;
      let p = d.value;
      return o(p)
        ? s && c && f?.async === !1 && f.jitless !== !0
          ? ((a ||= i(t.shape)), (d = a(d, f)), l ? ln([], p, d, f, u, e) : d)
          : n(d, f)
        : (d.issues.push({
            expected: `object`,
            code: `invalid_type`,
            input: p,
            inst: e,
          }),
          d);
    };
  });
function fn(e, t, n, r) {
  for (let n of e) if (n.issues.length === 0) return ((t.value = n.value), t);
  let i = e.filter((e) => !D(e));
  return i.length === 1
    ? ((t.value = i[0].value), i[0])
    : (t.issues.push({
        code: `invalid_union`,
        input: t.value,
        inst: n,
        errors: e.map((e) => e.issues.map((e) => be(e, r, m()))),
      }),
      t);
}
const pn = u(`$ZodUnion`, (e, t) => {
    (I.init(e, t),
      S(e._zod, `optin`, () =>
        t.options.some((e) => e._zod.optin === `optional`)
          ? `optional`
          : void 0,
      ),
      S(e._zod, `optout`, () =>
        t.options.some((e) => e._zod.optout === `optional`)
          ? `optional`
          : void 0,
      ),
      S(e._zod, `values`, () => {
        if (t.options.every((e) => e._zod.values))
          return new Set(t.options.flatMap((e) => Array.from(e._zod.values)));
      }),
      S(e._zod, `pattern`, () => {
        if (t.options.every((e) => e._zod.pattern)) {
          let e = t.options.map((e) => e._zod.pattern);
          return RegExp(`^(${e.map((e) => y(e.source)).join(`|`)})$`);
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
      return a ? Promise.all(o).then((t) => fn(t, r, e, i)) : fn(o, r, e, i);
    };
  }),
  mn = u(`$ZodIntersection`, (e, t) => {
    (I.init(e, t),
      (e._zod.parse = (e, n) => {
        let r = e.value,
          i = t.left._zod.run({ value: r, issues: [] }, n),
          a = t.right._zod.run({ value: r, issues: [] }, n);
        return i instanceof Promise || a instanceof Promise
          ? Promise.all([i, a]).then(([t, n]) => gn(e, t, n))
          : gn(e, i, a);
      }));
  });
function hn(e, t) {
  if (e === t || (e instanceof Date && t instanceof Date && +e == +t))
    return { valid: !0, data: e };
  if (oe(e) && oe(t)) {
    let n = Object.keys(t),
      r = Object.keys(e).filter((e) => n.indexOf(e) !== -1),
      i = { ...e, ...t };
    for (let n of r) {
      let r = hn(e[n], t[n]);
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
        o = hn(i, a);
      if (!o.valid)
        return { valid: !1, mergeErrorPath: [r, ...o.mergeErrorPath] };
      n.push(o.data);
    }
    return { valid: !0, data: n };
  }
  return { valid: !1, mergeErrorPath: [] };
}
function gn(e, t, n) {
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
  if ((a.length && i && e.issues.push({ ...i, keys: a }), D(e))) return e;
  let o = hn(t.value, n.value);
  if (!o.valid)
    throw Error(
      `Unmergable intersection. Error path: ${JSON.stringify(o.mergeErrorPath)}`,
    );
  return ((e.value = o.data), e);
}
const _n = u(`$ZodRecord`, (e, t) => {
    (I.init(e, t),
      (e._zod.parse = (n, r) => {
        let i = n.value;
        if (!oe(i))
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
          for (let c of o)
            if (
              typeof c == `string` ||
              typeof c == `number` ||
              typeof c == `symbol`
            ) {
              s.add(typeof c == `number` ? c.toString() : c);
              let o = t.keyType._zod.run({ value: c, issues: [] }, r);
              if (o instanceof Promise)
                throw Error(
                  `Async schemas not supported in object keys currently`,
                );
              if (o.issues.length) {
                n.issues.push({
                  code: `invalid_key`,
                  origin: `record`,
                  issues: o.issues.map((e) => be(e, r, m())),
                  input: c,
                  path: [c],
                  inst: e,
                });
                continue;
              }
              let l = o.value,
                u = t.valueType._zod.run({ value: i[c], issues: [] }, r);
              u instanceof Promise
                ? a.push(
                    u.then((e) => {
                      (e.issues.length && n.issues.push(...O(c, e.issues)),
                        (n.value[l] = e.value));
                    }),
                  )
                : (u.issues.length && n.issues.push(...O(c, u.issues)),
                  (n.value[l] = u.value));
            }
          let c;
          for (let e in i) s.has(e) || ((c ??= []), c.push(e));
          c &&
            c.length > 0 &&
            n.issues.push({
              code: `unrecognized_keys`,
              input: i,
              inst: e,
              keys: c,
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
            if (typeof o == `string` && ut.test(o) && s.issues.length) {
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
                    issues: s.issues.map((e) => be(e, r, m())),
                    input: o,
                    path: [o],
                    inst: e,
                  });
              continue;
            }
            let c = t.valueType._zod.run({ value: i[o], issues: [] }, r);
            c instanceof Promise
              ? a.push(
                  c.then((e) => {
                    (e.issues.length && n.issues.push(...O(o, e.issues)),
                      (n.value[s.value] = e.value));
                  }),
                )
              : (c.issues.length && n.issues.push(...O(o, c.issues)),
                (n.value[s.value] = c.value));
          }
        }
        return a.length ? Promise.all(a).then(() => n) : n;
      }));
  }),
  vn = u(`$ZodEnum`, (e, t) => {
    I.init(e, t);
    let n = h(t.entries),
      r = new Set(n);
    ((e._zod.values = r),
      (e._zod.pattern = RegExp(
        `^(${n
          .filter((e) => ce.has(typeof e))
          .map((e) => (typeof e == `string` ? le(e) : e.toString()))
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
  yn = u(`$ZodTransform`, (e, t) => {
    (I.init(e, t),
      (e._zod.optin = `optional`),
      (e._zod.parse = (n, r) => {
        if (r.direction === `backward`) throw new f(e.constructor.name);
        let i = t.transform(n.value, n);
        if (r.async)
          return (i instanceof Promise ? i : Promise.resolve(i)).then(
            (e) => ((n.value = e), (n.fallback = !0), n),
          );
        if (i instanceof Promise) throw new d();
        return ((n.value = i), (n.fallback = !0), n);
      }));
  });
function bn(e, t) {
  return t === void 0 && (e.issues.length || e.fallback)
    ? { issues: [], value: void 0 }
    : e;
}
const xn = u(`$ZodOptional`, (e, t) => {
    (I.init(e, t),
      (e._zod.optin = `optional`),
      (e._zod.optout = `optional`),
      S(e._zod, `values`, () =>
        t.innerType._zod.values
          ? new Set([...t.innerType._zod.values, void 0])
          : void 0,
      ),
      S(e._zod, `pattern`, () => {
        let e = t.innerType._zod.pattern;
        return e ? RegExp(`^(${y(e.source)})?$`) : void 0;
      }),
      (e._zod.parse = (e, n) => {
        if (t.innerType._zod.optin === `optional`) {
          let r = e.value,
            i = t.innerType._zod.run(e, n);
          return i instanceof Promise ? i.then((e) => bn(e, r)) : bn(i, r);
        }
        return e.value === void 0 ? e : t.innerType._zod.run(e, n);
      }));
  }),
  Sn = u(`$ZodExactOptional`, (e, t) => {
    (xn.init(e, t),
      S(e._zod, `values`, () => t.innerType._zod.values),
      S(e._zod, `pattern`, () => t.innerType._zod.pattern),
      (e._zod.parse = (e, n) => t.innerType._zod.run(e, n)));
  }),
  Cn = u(`$ZodNullable`, (e, t) => {
    (I.init(e, t),
      S(e._zod, `optin`, () => t.innerType._zod.optin),
      S(e._zod, `optout`, () => t.innerType._zod.optout),
      S(e._zod, `pattern`, () => {
        let e = t.innerType._zod.pattern;
        return e ? RegExp(`^(${y(e.source)}|null)$`) : void 0;
      }),
      S(e._zod, `values`, () =>
        t.innerType._zod.values
          ? new Set([...t.innerType._zod.values, null])
          : void 0,
      ),
      (e._zod.parse = (e, n) =>
        e.value === null ? e : t.innerType._zod.run(e, n)));
  }),
  wn = u(`$ZodDefault`, (e, t) => {
    (I.init(e, t),
      (e._zod.optin = `optional`),
      S(e._zod, `values`, () => t.innerType._zod.values),
      (e._zod.parse = (e, n) => {
        if (n.direction === `backward`) return t.innerType._zod.run(e, n);
        if (e.value === void 0) return ((e.value = t.defaultValue), e);
        let r = t.innerType._zod.run(e, n);
        return r instanceof Promise ? r.then((e) => Tn(e, t)) : Tn(r, t);
      }));
  });
function Tn(e, t) {
  return (e.value === void 0 && (e.value = t.defaultValue), e);
}
const En = u(`$ZodPrefault`, (e, t) => {
    (I.init(e, t),
      (e._zod.optin = `optional`),
      S(e._zod, `values`, () => t.innerType._zod.values),
      (e._zod.parse = (e, n) => (
        n.direction === `backward` ||
          (e.value === void 0 && (e.value = t.defaultValue)),
        t.innerType._zod.run(e, n)
      )));
  }),
  Dn = u(`$ZodNonOptional`, (e, t) => {
    (I.init(e, t),
      S(e._zod, `values`, () => {
        let e = t.innerType._zod.values;
        return e ? new Set([...e].filter((e) => e !== void 0)) : void 0;
      }),
      (e._zod.parse = (n, r) => {
        let i = t.innerType._zod.run(n, r);
        return i instanceof Promise ? i.then((t) => On(t, e)) : On(i, e);
      }));
  });
function On(e, t) {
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
const kn = u(`$ZodCatch`, (e, t) => {
    (I.init(e, t),
      (e._zod.optin = `optional`),
      S(e._zod, `optout`, () => t.innerType._zod.optout),
      S(e._zod, `values`, () => t.innerType._zod.values),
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
                    error: { issues: r.issues.map((e) => be(e, n, m())) },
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
                error: { issues: r.issues.map((e) => be(e, n, m())) },
                input: e.value,
              })),
              (e.issues = []),
              (e.fallback = !0)),
            e);
      }));
  }),
  An = u(`$ZodPipe`, (e, t) => {
    (I.init(e, t),
      S(e._zod, `values`, () => t.in._zod.values),
      S(e._zod, `optin`, () => t.in._zod.optin),
      S(e._zod, `optout`, () => t.out._zod.optout),
      S(e._zod, `propValues`, () => t.in._zod.propValues),
      (e._zod.parse = (e, n) => {
        if (n.direction === `backward`) {
          let r = t.out._zod.run(e, n);
          return r instanceof Promise
            ? r.then((e) => jn(e, t.in, n))
            : jn(r, t.in, n);
        }
        let r = t.in._zod.run(e, n);
        return r instanceof Promise
          ? r.then((e) => jn(e, t.out, n))
          : jn(r, t.out, n);
      }));
  });
function jn(e, t, n) {
  return e.issues.length
    ? ((e.aborted = !0), e)
    : t._zod.run({ value: e.value, issues: e.issues, fallback: e.fallback }, n);
}
const Mn = u(`$ZodReadonly`, (e, t) => {
  (I.init(e, t),
    S(e._zod, `propValues`, () => t.innerType._zod.propValues),
    S(e._zod, `values`, () => t.innerType._zod.values),
    S(e._zod, `optin`, () => t.innerType?._zod?.optin),
    S(e._zod, `optout`, () => t.innerType?._zod?.optout),
    (e._zod.parse = (e, n) => {
      if (n.direction === `backward`) return t.innerType._zod.run(e, n);
      let r = t.innerType._zod.run(e, n);
      return r instanceof Promise ? r.then(H) : H(r);
    }));
});
function H(e) {
  return ((e.value = Object.freeze(e.value)), e);
}
const Nn = u(`$ZodCustom`, (e, t) => {
  (N.init(e, t),
    I.init(e, t),
    (e._zod.parse = (e, t) => e),
    (e._zod.check = (n) => {
      let r = n.value,
        i = t.fn(r);
      if (i instanceof Promise) return i.then((t) => Pn(t, n, r, e));
      Pn(i, n, r, e);
    }));
});
function Pn(e, t, n, r) {
  if (!e) {
    let e = {
      code: `custom`,
      input: n,
      inst: r,
      path: [...(r._zod.def.path ?? [])],
      continue: !r._zod.def.abort,
    };
    (r._zod.def.params && (e.params = r._zod.def.params), t.issues.push(Se(e)));
  }
}
var Fn,
  In = class {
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
function Ln() {
  return new In();
}
(Fn = globalThis).__zod_globalRegistry ?? (Fn.__zod_globalRegistry = Ln());
const Rn = globalThis.__zod_globalRegistry;
function zn(e, t) {
  return new e({ type: `string`, ...T(t) });
}
function Bn(e, t) {
  return new e({
    type: `string`,
    format: `email`,
    check: `string_format`,
    abort: !1,
    ...T(t),
  });
}
function Vn(e, t) {
  return new e({
    type: `string`,
    format: `guid`,
    check: `string_format`,
    abort: !1,
    ...T(t),
  });
}
function Hn(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    ...T(t),
  });
}
function Un(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    version: `v4`,
    ...T(t),
  });
}
function Wn(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    version: `v6`,
    ...T(t),
  });
}
function Gn(e, t) {
  return new e({
    type: `string`,
    format: `uuid`,
    check: `string_format`,
    abort: !1,
    version: `v7`,
    ...T(t),
  });
}
function Kn(e, t) {
  return new e({
    type: `string`,
    format: `url`,
    check: `string_format`,
    abort: !1,
    ...T(t),
  });
}
function qn(e, t) {
  return new e({
    type: `string`,
    format: `emoji`,
    check: `string_format`,
    abort: !1,
    ...T(t),
  });
}
function Jn(e, t) {
  return new e({
    type: `string`,
    format: `nanoid`,
    check: `string_format`,
    abort: !1,
    ...T(t),
  });
}
function Yn(e, t) {
  return new e({
    type: `string`,
    format: `cuid`,
    check: `string_format`,
    abort: !1,
    ...T(t),
  });
}
function Xn(e, t) {
  return new e({
    type: `string`,
    format: `cuid2`,
    check: `string_format`,
    abort: !1,
    ...T(t),
  });
}
function Zn(e, t) {
  return new e({
    type: `string`,
    format: `ulid`,
    check: `string_format`,
    abort: !1,
    ...T(t),
  });
}
function Qn(e, t) {
  return new e({
    type: `string`,
    format: `xid`,
    check: `string_format`,
    abort: !1,
    ...T(t),
  });
}
function $n(e, t) {
  return new e({
    type: `string`,
    format: `ksuid`,
    check: `string_format`,
    abort: !1,
    ...T(t),
  });
}
function er(e, t) {
  return new e({
    type: `string`,
    format: `ipv4`,
    check: `string_format`,
    abort: !1,
    ...T(t),
  });
}
function tr(e, t) {
  return new e({
    type: `string`,
    format: `ipv6`,
    check: `string_format`,
    abort: !1,
    ...T(t),
  });
}
function nr(e, t) {
  return new e({
    type: `string`,
    format: `cidrv4`,
    check: `string_format`,
    abort: !1,
    ...T(t),
  });
}
function rr(e, t) {
  return new e({
    type: `string`,
    format: `cidrv6`,
    check: `string_format`,
    abort: !1,
    ...T(t),
  });
}
function ir(e, t) {
  return new e({
    type: `string`,
    format: `base64`,
    check: `string_format`,
    abort: !1,
    ...T(t),
  });
}
function ar(e, t) {
  return new e({
    type: `string`,
    format: `base64url`,
    check: `string_format`,
    abort: !1,
    ...T(t),
  });
}
function or(e, t) {
  return new e({
    type: `string`,
    format: `e164`,
    check: `string_format`,
    abort: !1,
    ...T(t),
  });
}
function sr(e, t) {
  return new e({
    type: `string`,
    format: `jwt`,
    check: `string_format`,
    abort: !1,
    ...T(t),
  });
}
function cr(e, t) {
  return new e({
    type: `string`,
    format: `datetime`,
    check: `string_format`,
    offset: !1,
    local: !1,
    precision: null,
    ...T(t),
  });
}
function lr(e, t) {
  return new e({
    type: `string`,
    format: `date`,
    check: `string_format`,
    ...T(t),
  });
}
function ur(e, t) {
  return new e({
    type: `string`,
    format: `time`,
    check: `string_format`,
    precision: null,
    ...T(t),
  });
}
function dr(e, t) {
  return new e({
    type: `string`,
    format: `duration`,
    check: `string_format`,
    ...T(t),
  });
}
function fr(e, t) {
  return new e({ type: `number`, checks: [], ...T(t) });
}
function pr(e, t) {
  return new e({
    type: `number`,
    check: `number_format`,
    abort: !1,
    format: `safeint`,
    ...T(t),
  });
}
function U(e, t) {
  return new e({ type: `boolean`, ...T(t) });
}
function mr(e) {
  return new e({ type: `unknown` });
}
function hr(e, t) {
  return new e({ type: `never`, ...T(t) });
}
function gr(e, t) {
  return new ht({ check: `less_than`, ...T(t), value: e, inclusive: !1 });
}
function _r(e, t) {
  return new ht({ check: `less_than`, ...T(t), value: e, inclusive: !0 });
}
function vr(e, t) {
  return new P({ check: `greater_than`, ...T(t), value: e, inclusive: !1 });
}
function yr(e, t) {
  return new P({ check: `greater_than`, ...T(t), value: e, inclusive: !0 });
}
function br(e, t) {
  return new gt({ check: `multiple_of`, ...T(t), value: e });
}
function xr(e, t) {
  return new vt({ check: `max_length`, ...T(t), maximum: e });
}
function Sr(e, t) {
  return new yt({ check: `min_length`, ...T(t), minimum: e });
}
function Cr(e, t) {
  return new bt({ check: `length_equals`, ...T(t), length: e });
}
function wr(e, t) {
  return new St({
    check: `string_format`,
    format: `regex`,
    ...T(t),
    pattern: e,
  });
}
function Tr(e) {
  return new Ct({ check: `string_format`, format: `lowercase`, ...T(e) });
}
function Er(e) {
  return new wt({ check: `string_format`, format: `uppercase`, ...T(e) });
}
function Dr(e, t) {
  return new Tt({
    check: `string_format`,
    format: `includes`,
    ...T(t),
    includes: e,
  });
}
function Or(e, t) {
  return new F({
    check: `string_format`,
    format: `starts_with`,
    ...T(t),
    prefix: e,
  });
}
function kr(e, t) {
  return new Et({
    check: `string_format`,
    format: `ends_with`,
    ...T(t),
    suffix: e,
  });
}
function Ar(e) {
  return new Dt({ check: `overwrite`, tx: e });
}
function jr(e) {
  return Ar((t) => t.normalize(e));
}
function Mr() {
  return Ar((e) => e.trim());
}
function Nr() {
  return Ar((e) => e.toLowerCase());
}
function Pr() {
  return Ar((e) => e.toUpperCase());
}
function Fr() {
  return Ar((e) => ne(e));
}
function Ir(e, t, n) {
  return new e({ type: `array`, element: t, ...T(n) });
}
function Lr(e, t, n) {
  return new e({ type: `custom`, check: `custom`, fn: t, ...T(n) });
}
function Rr(e, t) {
  let n = zr(
    (t) => (
      (t.addIssue = (e) => {
        if (typeof e == `string`) t.issues.push(Se(e, t.value, n._zod.def));
        else {
          let r = e;
          (r.fatal && (r.continue = !1),
            (r.code ??= `custom`),
            (r.input ??= t.value),
            (r.inst ??= n),
            (r.continue ??= !n._zod.def.abort),
            t.issues.push(Se(r)));
        }
      }),
      e(t.value, t)
    ),
    t,
  );
  return n;
}
function zr(e, t) {
  let n = new N({ check: `custom`, ...T(t) });
  return ((n._zod.check = e), n);
}
function Br(e) {
  let t = e?.target ?? `draft-2020-12`;
  return (
    t === `draft-4` && (t = `draft-04`),
    t === `draft-7` && (t = `draft-07`),
    {
      processors: e.processors ?? {},
      metadataRegistry: e?.metadata ?? Rn,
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
function W(e, t, n = { path: [], schemaPath: [] }) {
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
    a && ((o.ref ||= a), W(a, t, r), (t.seen.get(a).isParent = !0));
  }
  let c = t.metadataRegistry.get(e);
  return (
    c && Object.assign(o.schema, c),
    t.io === `input` &&
      G(e) &&
      (delete o.schema.examples, delete o.schema.default),
    t.io === `input` &&
      `_prefault` in o.schema &&
      ((r = o.schema).default ?? (r.default = o.schema._prefault)),
    delete o.schema._prefault,
    t.seen.get(e).schema
  );
}
function Vr(e, t) {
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
function Hr(e, t) {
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
            input: Wr(t, `input`, e.processors),
            output: Wr(t, `output`, e.processors),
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
function G(e, t) {
  let n = t ?? { seen: new Set() };
  if (n.seen.has(e)) return !1;
  n.seen.add(e);
  let r = e._zod.def;
  if (r.type === `transform`) return !0;
  if (r.type === `array`) return G(r.element, n);
  if (r.type === `set`) return G(r.valueType, n);
  if (r.type === `lazy`) return G(r.getter(), n);
  if (
    r.type === `promise` ||
    r.type === `optional` ||
    r.type === `nonoptional` ||
    r.type === `nullable` ||
    r.type === `readonly` ||
    r.type === "default" ||
    r.type === `prefault`
  )
    return G(r.innerType, n);
  if (r.type === `intersection`) return G(r.left, n) || G(r.right, n);
  if (r.type === `record` || r.type === `map`)
    return G(r.keyType, n) || G(r.valueType, n);
  if (r.type === `pipe`)
    return e._zod.traits.has(`$ZodCodec`) ? !0 : G(r.in, n) || G(r.out, n);
  if (r.type === `object`) {
    for (let e in r.shape) if (G(r.shape[e], n)) return !0;
    return !1;
  }
  if (r.type === `union`) {
    for (let e of r.options) if (G(e, n)) return !0;
    return !1;
  }
  if (r.type === `tuple`) {
    for (let e of r.items) if (G(e, n)) return !0;
    return !!(r.rest && G(r.rest, n));
  }
  return !1;
}
const Ur =
    (e, t = {}) =>
    (n) => {
      let r = Br({ ...n, processors: t });
      return (W(e, r), Vr(r, e), Hr(r, e));
    },
  Wr =
    (e, t, n = {}) =>
    (r) => {
      let { libraryOptions: i, target: a } = r ?? {},
        o = Br({ ...(i ?? {}), target: a, io: t, processors: n });
      return (W(e, o), Vr(o, e), Hr(o, e));
    },
  Gr = {
    guid: `uuid`,
    url: `uri`,
    datetime: `date-time`,
    json_string: `json-string`,
    regex: ``,
  },
  Kr = (e, t, n, r) => {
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
        ((i.format = Gr[s] ?? s),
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
  qr = (e, t, n, r) => {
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
      p = t.target === `draft-04` || t.target === `openapi-3.0`;
    (d
      ? p
        ? ((i.minimum = u), (i.exclusiveMinimum = !0))
        : (i.exclusiveMinimum = u)
      : typeof a == `number` && (i.minimum = a),
      f
        ? p
          ? ((i.maximum = l), (i.exclusiveMaximum = !0))
          : (i.exclusiveMaximum = l)
        : typeof o == `number` && (i.maximum = o),
      typeof c == `number` && (i.multipleOf = c));
  },
  Jr = (e, t, n, r) => {
    n.type = `boolean`;
  },
  Yr = (e, t, n, r) => {
    n.not = {};
  },
  Xr = (e, t, n, r) => {
    let i = e._zod.def,
      a = h(i.entries);
    (a.every((e) => typeof e == `number`) && (n.type = `number`),
      a.every((e) => typeof e == `string`) && (n.type = `string`),
      (n.enum = a));
  },
  Zr = (e, t, n, r) => {
    if (t.unrepresentable === `throw`)
      throw Error(`Custom types cannot be represented in JSON Schema`);
  },
  Qr = (e, t, n, r) => {
    if (t.unrepresentable === `throw`)
      throw Error(`Transforms cannot be represented in JSON Schema`);
  },
  $r = (e, t, n, r) => {
    let i = n,
      a = e._zod.def,
      { minimum: o, maximum: s } = e._zod.bag;
    (typeof o == `number` && (i.minItems = o),
      typeof s == `number` && (i.maxItems = s),
      (i.type = `array`),
      (i.items = W(a.element, t, { ...r, path: [...r.path, `items`] })));
  },
  ei = (e, t, n, r) => {
    let i = n,
      a = e._zod.def;
    ((i.type = `object`), (i.properties = {}));
    let o = a.shape;
    for (let e in o)
      i.properties[e] = W(o[e], t, {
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
            (i.additionalProperties = W(a.catchall, t, {
              ...r,
              path: [...r.path, `additionalProperties`],
            }))
          : t.io === `output` && (i.additionalProperties = !1));
  },
  ti = (e, t, n, r) => {
    let i = e._zod.def,
      a = i.inclusive === !1,
      o = i.options.map((e, n) =>
        W(e, t, { ...r, path: [...r.path, a ? `oneOf` : `anyOf`, n] }),
      );
    a ? (n.oneOf = o) : (n.anyOf = o);
  },
  ni = (e, t, n, r) => {
    let i = e._zod.def,
      a = W(i.left, t, { ...r, path: [...r.path, `allOf`, 0] }),
      o = W(i.right, t, { ...r, path: [...r.path, `allOf`, 1] }),
      s = (e) => `allOf` in e && Object.keys(e).length === 1;
    n.allOf = [...(s(a) ? a.allOf : [a]), ...(s(o) ? o.allOf : [o])];
  },
  ri = (e, t, n, r) => {
    let i = n,
      a = e._zod.def;
    i.type = `object`;
    let o = a.keyType,
      s = o._zod.bag?.patterns;
    if (a.mode === `loose` && s && s.size > 0) {
      let e = W(a.valueType, t, {
        ...r,
        path: [...r.path, `patternProperties`, `*`],
      });
      i.patternProperties = {};
      for (let t of s) i.patternProperties[t.source] = e;
    } else
      ((t.target === `draft-07` || t.target === `draft-2020-12`) &&
        (i.propertyNames = W(a.keyType, t, {
          ...r,
          path: [...r.path, `propertyNames`],
        })),
        (i.additionalProperties = W(a.valueType, t, {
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
  ii = (e, t, n, r) => {
    let i = e._zod.def,
      a = W(i.innerType, t, r),
      o = t.seen.get(e);
    t.target === `openapi-3.0`
      ? ((o.ref = i.innerType), (n.nullable = !0))
      : (n.anyOf = [a, { type: `null` }]);
  },
  ai = (e, t, n, r) => {
    let i = e._zod.def;
    W(i.innerType, t, r);
    let a = t.seen.get(e);
    a.ref = i.innerType;
  },
  oi = (e, t, n, r) => {
    let i = e._zod.def;
    W(i.innerType, t, r);
    let a = t.seen.get(e);
    ((a.ref = i.innerType),
      (n.default = JSON.parse(JSON.stringify(i.defaultValue))));
  },
  si = (e, t, n, r) => {
    let i = e._zod.def;
    W(i.innerType, t, r);
    let a = t.seen.get(e);
    ((a.ref = i.innerType),
      t.io === `input` &&
        (n._prefault = JSON.parse(JSON.stringify(i.defaultValue))));
  },
  ci = (e, t, n, r) => {
    let i = e._zod.def;
    W(i.innerType, t, r);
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
  li = (e, t, n, r) => {
    let i = e._zod.def,
      a = i.in._zod.traits.has(`$ZodTransform`),
      o = t.io === `input` ? (a ? i.out : i.in) : i.out;
    W(o, t, r);
    let s = t.seen.get(e);
    s.ref = o;
  },
  ui = (e, t, n, r) => {
    let i = e._zod.def;
    W(i.innerType, t, r);
    let a = t.seen.get(e);
    ((a.ref = i.innerType), (n.readOnly = !0));
  },
  di = (e, t, n, r) => {
    let i = e._zod.def;
    W(i.innerType, t, r);
    let a = t.seen.get(e);
    a.ref = i.innerType;
  };
let fi = Symbol(`workers-module`);
(Symbol.dispose || (Symbol.dispose = Symbol.for(`dispose`)),
  Symbol.asyncDispose || (Symbol.asyncDispose = Symbol.for(`asyncDispose`)),
  Promise.withResolvers ||
    (Promise.withResolvers = function () {
      let e, t;
      return {
        promise: new Promise((n, r) => {
          ((e = n), (t = r));
        }),
        resolve: e,
        reject: t,
      };
    }));
let pi = globalThis[fi],
  mi = pi ? pi.RpcTarget : class {};
const hi = async function () {}.constructor;
let gi = typeof Buffer < `u` ? Buffer.prototype : void 0;
function _i(e) {
  switch (typeof e) {
    case `boolean`:
    case `number`:
    case `string`:
      return `primitive`;
    case `undefined`:
      return `undefined`;
    case `object`:
    case `function`:
      break;
    case `bigint`:
      return `bigint`;
    default:
      return `unsupported`;
  }
  if (e === null) return `primitive`;
  let t = Object.getPrototypeOf(e);
  switch (t) {
    case Object.prototype:
      return `object`;
    case Function.prototype:
    case hi.prototype:
      return `function`;
    case Array.prototype:
      return `array`;
    case Date.prototype:
      return `date`;
    case Uint8Array.prototype:
    case gi:
    case ArrayBuffer.prototype:
    case DataView.prototype:
    case Int8Array.prototype:
    case Uint8ClampedArray.prototype:
    case Int16Array.prototype:
    case Uint16Array.prototype:
    case Int32Array.prototype:
    case Uint32Array.prototype:
    case BigInt64Array.prototype:
    case BigUint64Array.prototype:
    case Float32Array.prototype:
    case Float64Array.prototype:
      return `bytes`;
    case WritableStream.prototype:
      return `writable`;
    case ReadableStream.prototype:
      return `readable`;
    case URL.prototype:
      return `url`;
    case Headers.prototype:
      return `headers`;
    case Request.prototype:
      return `request`;
    case Response.prototype:
      return `response`;
    case Blob.prototype:
      return `blob`;
    case Di.prototype:
      return `stub`;
    case J.prototype:
      return `rpc-promise`;
    default:
      if (pi) {
        if (t == pi.RpcStub.prototype || e instanceof pi.ServiceStub)
          return `rpc-target`;
        if (t == pi.RpcPromise.prototype || t == pi.RpcProperty.prototype)
          return `rpc-thenable`;
      }
      return e instanceof mi
        ? `rpc-target`
        : e instanceof Error
          ? `error`
          : `unsupported`;
  }
}
function vi() {
  throw Error(`RPC map() implementation was not loaded.`);
}
let yi = { applyMap: vi, sendMap: vi };
function bi() {
  throw Error(`Stream implementation was not loaded.`);
}
let K = {
  createWritableStreamHook: bi,
  createWritableStreamFromHook: bi,
  createReadableStreamHook: bi,
};
var xi = class {
    stream(e, t) {
      let n = this.call(e, t).pull(),
        r;
      return (
        n instanceof Promise
          ? (r = n.then((e) => {
              e.dispose();
            }))
          : (n.dispose(), (r = Promise.resolve())),
        { promise: r }
      );
    }
  },
  q = class extends xi {
    error;
    constructor(e) {
      (super(), (this.error = e));
    }
    call(e, t) {
      return this;
    }
    map(e, t, n) {
      return this;
    }
    get(e) {
      return this;
    }
    dup() {
      return this;
    }
    pull() {
      return Promise.reject(this.error);
    }
    ignoreUnhandledRejections() {}
    dispose() {}
    onBroken(e) {
      try {
        e(this.error);
      } catch (e) {
        Promise.resolve(e);
      }
    }
  };
const Si = new q(
  Error(`Attempted to use RPC stub after it has been disposed.`),
);
let Ci = (e, t, n) => e.call(t, n);
function wi(e, t) {
  let n = Ci;
  Ci = e;
  try {
    return t();
  } finally {
    Ci = n;
  }
}
let Ti = Symbol(`realStub`);
const Ei = {
  apply(e, t, n) {
    let r = e.raw;
    return new J(Ci(r.hook, r.pathIfPromise || [], Y.fromAppParams(n)), []);
  },
  get(e, t, n) {
    let r = e.raw;
    if (t === Ti) return r;
    if (t in J.prototype) return r[t];
    if (typeof t == `string`)
      return new J(r.hook, r.pathIfPromise ? [...r.pathIfPromise, t] : [t]);
    if (
      t === Symbol.dispose &&
      (!r.pathIfPromise || r.pathIfPromise.length == 0)
    )
      return () => {
        (r.hook.dispose(), (r.hook = Si));
      };
  },
  has(e, t) {
    let n = e.raw;
    return t === Ti
      ? !0
      : t in J.prototype
        ? t in n
        : typeof t == `string` ||
          !(
            t !== Symbol.dispose ||
            (n.pathIfPromise && n.pathIfPromise.length != 0)
          );
  },
  construct(e, t) {
    throw Error(`An RPC stub cannot be used as a constructor.`);
  },
  defineProperty(e, t, n) {
    throw Error(`Can't define properties on RPC stubs.`);
  },
  deleteProperty(e, t) {
    throw Error(`Can't delete properties on RPC stubs.`);
  },
  getOwnPropertyDescriptor(e, t) {},
  getPrototypeOf(e) {
    return Object.getPrototypeOf(e.raw);
  },
  isExtensible(e) {
    return !1;
  },
  ownKeys(e) {
    return [];
  },
  preventExtensions(e) {
    return !0;
  },
  set(e, t, n, r) {
    throw Error(`Can't assign properties on RPC stubs.`);
  },
  setPrototypeOf(e, t) {
    throw Error(`Can't override prototype of RPC stubs.`);
  },
};
var Di = class e extends mi {
    constructor(e, t) {
      if ((super(), !(e instanceof xi))) {
        let n = e;
        if (
          ((e =
            n instanceof mi || n instanceof Function
              ? Li.create(n, void 0)
              : new X(Y.fromAppReturn(n))),
          t)
        )
          throw TypeError(
            `RpcStub constructor expected one argument, received two.`,
          );
      }
      ((this.hook = e), (this.pathIfPromise = t));
      let n = () => {};
      return ((n.raw = this), new Proxy(n, Ei));
    }
    hook;
    pathIfPromise;
    dup() {
      let t = this[Ti];
      return t.pathIfPromise
        ? new e(t.hook.get(t.pathIfPromise))
        : new e(t.hook.dup());
    }
    onRpcBroken(e) {
      this[Ti].hook.onBroken(e);
    }
    map(e) {
      let { hook: t, pathIfPromise: n } = this[Ti];
      return yi.sendMap(t, n || [], e);
    }
    toString() {
      return `[object RpcStub]`;
    }
  },
  J = class extends Di {
    constructor(e, t) {
      super(e, t);
    }
    then(e, t) {
      return Ni(this).then(...arguments);
    }
    catch(e) {
      return Ni(this).catch(...arguments);
    }
    finally(e) {
      return Ni(this).finally(...arguments);
    }
    toString() {
      return `[object RpcPromise]`;
    }
  };
function Oi(e) {
  let { hook: t, pathIfPromise: n } = e[Ti];
  return n && n.length > 0 ? t.get(n) : t;
}
function ki(e) {
  let { hook: t, pathIfPromise: n } = e[Ti];
  return n ? t.get(n) : t.dup();
}
function Ai(e) {
  let { hook: t, pathIfPromise: n } = e[Ti];
  if (!(n && n.length > 0)) return t;
}
function ji(e) {
  return e[Ti].hook;
}
function Mi(e) {
  return e[Ti];
}
async function Ni(e) {
  let { hook: t, pathIfPromise: n } = e[Ti];
  return (n.length > 0 && (t = t.get(n)), (await t.pull()).deliverResolve());
}
var Y = class e {
  value;
  source;
  hooks;
  promises;
  static fromAppParams(t) {
    return new e(t, `params`);
  }
  static fromAppReturn(t) {
    return new e(t, `return`);
  }
  static fromArray(t) {
    let n = [],
      r = [],
      i = [];
    for (let e of t) {
      e.ensureDeepCopied();
      for (let t of e.hooks) n.push(t);
      for (let t of e.promises)
        (t.parent === e &&
          (t = { parent: i, property: i.length, promise: t.promise }),
          r.push(t));
      i.push(e.value);
    }
    return new e(i, `owned`, n, r);
  }
  static forEvaluate(t, n) {
    return new e(null, `owned`, t, n);
  }
  static deepCopyFrom(t, n, r) {
    let i = new e(null, `owned`, [], []);
    return ((i.value = i.deepCopy(t, n, `value`, i, !0, r)), i);
  }
  constructor(e, t, n, r) {
    ((this.value = e),
      (this.source = t),
      (this.hooks = n),
      (this.promises = r));
  }
  rpcTargets;
  getHookForRpcTarget(e, t, n = !0) {
    if (this.source === `params`) {
      if (n) {
        let t = e;
        typeof t.dup == `function` && (e = t.dup());
      }
      return Li.create(e, t);
    }
    if (this.source === `return`) {
      let r = this.rpcTargets?.get(e);
      return r
        ? n
          ? r.dup()
          : (this.rpcTargets?.delete(e), r)
        : ((r = Li.create(e, t)),
          n
            ? ((this.rpcTargets ||= new Map()),
              this.rpcTargets.set(e, r),
              r.dup())
            : r);
    }
    throw Error(`owned payload shouldn't contain raw RpcTargets`);
  }
  getHookForWritableStream(e, t, n = !0) {
    if (this.source === `params`) return K.createWritableStreamHook(e);
    if (this.source === `return`) {
      let t = this.rpcTargets?.get(e);
      return t
        ? n
          ? t.dup()
          : (this.rpcTargets?.delete(e), t)
        : ((t = K.createWritableStreamHook(e)),
          n
            ? ((this.rpcTargets ||= new Map()),
              this.rpcTargets.set(e, t),
              t.dup())
            : t);
    }
    throw Error(`owned payload shouldn't contain raw WritableStreams`);
  }
  getHookForReadableStream(e, t, n = !0) {
    if (this.source === `params`) return K.createReadableStreamHook(e);
    if (this.source === `return`) {
      let t = this.rpcTargets?.get(e);
      return t
        ? n
          ? t.dup()
          : (this.rpcTargets?.delete(e), t)
        : ((t = K.createReadableStreamHook(e)),
          n
            ? ((this.rpcTargets ||= new Map()),
              this.rpcTargets.set(e, t),
              t.dup())
            : t);
    }
    throw Error(`owned payload shouldn't contain raw ReadableStreams`);
  }
  deepCopy(e, t, n, r, i, a) {
    switch (_i(e)) {
      case `unsupported`:
        return e;
      case `primitive`:
      case `bigint`:
      case `date`:
      case `bytes`:
      case `blob`:
      case `url`:
      case `error`:
      case `undefined`:
        return e;
      case `array`: {
        let t = e,
          n = t.length,
          r = Array(n);
        for (let e = 0; e < n; e++) r[e] = this.deepCopy(t[e], t, e, r, i, a);
        return r;
      }
      case `object`: {
        let t = {},
          n = e;
        for (let e in n) t[e] = this.deepCopy(n[e], n, e, t, i, a);
        return t;
      }
      case `stub`:
      case `rpc-promise`: {
        let t = e,
          a;
        if (((a = i ? ki(t) : Oi(t)), t instanceof J)) {
          let e = new J(a, []);
          return (
            this.promises.push({ parent: r, property: n, promise: e }),
            e
          );
        }
        return (this.hooks.push(a), new Di(a));
      }
      case `function`:
      case `rpc-target`: {
        let n = e,
          r;
        return (
          (r = a ? a.getHookForRpcTarget(n, t, i) : Li.create(n, t)),
          this.hooks.push(r),
          new Di(r)
        );
      }
      case `rpc-thenable`: {
        let o = e,
          s;
        return (
          (s = a
            ? new J(a.getHookForRpcTarget(o, t, i), [])
            : new J(Li.create(o, t), [])),
          this.promises.push({ parent: r, property: n, promise: s }),
          s
        );
      }
      case `writable`: {
        let n = e,
          r;
        return (
          (r = a
            ? a.getHookForWritableStream(n, t, i)
            : K.createWritableStreamHook(n)),
          this.hooks.push(r),
          n
        );
      }
      case `readable`: {
        let n = e,
          r;
        return (
          (r = a
            ? a.getHookForReadableStream(n, t, i)
            : K.createReadableStreamHook(n)),
          this.hooks.push(r),
          n
        );
      }
      case `headers`:
        return new Headers(e);
      case `request`: {
        let t = e;
        return (
          t.body && this.deepCopy(t.body, t, `body`, t, i, a),
          new Request(t)
        );
      }
      case `response`: {
        let t = e;
        return (
          t.body && this.deepCopy(t.body, t, `body`, t, i, a),
          new Response(t.body, t)
        );
      }
      default:
        throw Error(`unreachable`);
    }
  }
  ensureDeepCopied() {
    if (this.source !== `owned`) {
      let e = this.source === `params`;
      ((this.hooks = []), (this.promises = []));
      try {
        this.value = this.deepCopy(this.value, void 0, `value`, this, e, this);
      } catch (e) {
        throw ((this.hooks = void 0), (this.promises = void 0), e);
      }
      if (
        ((this.source = `owned`), this.rpcTargets && this.rpcTargets.size > 0)
      )
        throw Error(`Not all rpcTargets were accounted for in deep-copy?`);
      this.rpcTargets = void 0;
    }
  }
  deliverTo(t, n, r) {
    if ((this.ensureDeepCopied(), this.value instanceof J))
      e.deliverRpcPromiseTo(this.value, t, n, r);
    else {
      t[n] = this.value;
      for (let t of this.promises)
        e.deliverRpcPromiseTo(t.promise, t.parent, t.property, r);
    }
  }
  static deliverRpcPromiseTo(t, n, r, i) {
    let a = Ai(t);
    if (!a) throw Error(`property promises should have been resolved earlier`);
    let o = a.pull();
    o instanceof e
      ? o.deliverTo(n, r, i)
      : i.push(
          o.then((e) => {
            let t = [];
            if ((e.deliverTo(n, r, t), t.length > 0)) return Promise.all(t);
          }),
        );
  }
  async deliverCall(t, n) {
    try {
      let r = [];
      (this.deliverTo(this, `value`, r),
        r.length > 0 && (await Promise.all(r)));
      let i = Function.prototype.apply.call(t, n, this.value);
      return i instanceof J ? e.fromAppReturn(i) : e.fromAppReturn(await i);
    } finally {
      this.dispose();
    }
  }
  async deliverStreamWrite(t) {
    try {
      let n = [];
      (this.deliverTo(this, `value`, n),
        n.length > 0 && (await Promise.all(n)));
      let r = this.value[0];
      return (this.hooks.length > 0 || this.promises.length > 0) &&
        r instanceof Object
        ? (Symbol.dispose in r ||
            Object.defineProperty(r, Symbol.dispose, {
              value: () => this.dispose(),
              writable: !0,
              enumerable: !1,
              configurable: !0,
            }),
          await t.write(r),
          e.fromAppReturn(void 0))
        : (await t.write(r), this.dispose(), e.fromAppReturn(void 0));
    } catch (e) {
      throw (this.dispose(), e);
    }
  }
  async deliverResolve() {
    try {
      let e = [];
      (this.deliverTo(this, `value`, e),
        e.length > 0 && (await Promise.all(e)));
      let t = this.value;
      return (
        t instanceof Object &&
          (Symbol.dispose in t ||
            Object.defineProperty(t, Symbol.dispose, {
              value: () => this.dispose(),
              writable: !0,
              enumerable: !1,
              configurable: !0,
            })),
        t
      );
    } catch (e) {
      throw (this.dispose(), e);
    }
  }
  dispose() {
    if (this.source === `owned`)
      (this.hooks.forEach((e) => e.dispose()),
        this.promises.forEach((e) => e.promise[Symbol.dispose]()));
    else if (
      this.source === `return` &&
      (this.disposeImpl(this.value, void 0),
      this.rpcTargets && this.rpcTargets.size > 0)
    )
      throw Error(`Not all rpcTargets were accounted for in disposeImpl()?`);
    ((this.source = `owned`), (this.hooks = []), (this.promises = []));
  }
  disposeImpl(e, t) {
    switch (_i(e)) {
      case `unsupported`:
      case `primitive`:
      case `bigint`:
      case `bytes`:
      case `blob`:
      case `date`:
      case `url`:
      case `error`:
      case `undefined`:
        return;
      case `array`: {
        let t = e,
          n = t.length;
        for (let e = 0; e < n; e++) this.disposeImpl(t[e], t);
        return;
      }
      case `object`: {
        let t = e;
        for (let e in t) this.disposeImpl(t[e], t);
        return;
      }
      case `stub`:
      case `rpc-promise`: {
        let t = Ai(e);
        t && t.dispose();
        return;
      }
      case `function`:
      case `rpc-target`: {
        let t = e,
          n = this.rpcTargets?.get(t);
        n ? (n.dispose(), this.rpcTargets.delete(t)) : Ii(t);
        return;
      }
      case `rpc-thenable`:
        return;
      case `headers`:
        return;
      case `request`: {
        let t = e;
        t.body && this.disposeImpl(t.body, t);
        return;
      }
      case `response`: {
        let t = e;
        t.body && this.disposeImpl(t.body, t);
        return;
      }
      case `writable`: {
        let t = e,
          n = this.rpcTargets?.get(t);
        (n ? this.rpcTargets.delete(t) : (n = K.createWritableStreamHook(t)),
          n.dispose());
        return;
      }
      case `readable`: {
        let t = e,
          n = this.rpcTargets?.get(t);
        (n ? this.rpcTargets.delete(t) : (n = K.createReadableStreamHook(t)),
          n.dispose());
        return;
      }
      default:
        return;
    }
  }
  ignoreUnhandledRejections() {
    this.hooks
      ? (this.hooks.forEach((e) => {
          e.ignoreUnhandledRejections();
        }),
        this.promises.forEach((e) => ji(e.promise).ignoreUnhandledRejections()))
      : this.ignoreUnhandledRejectionsImpl(this.value);
  }
  ignoreUnhandledRejectionsImpl(e) {
    switch (_i(e)) {
      case `unsupported`:
      case `primitive`:
      case `bigint`:
      case `bytes`:
      case `blob`:
      case `date`:
      case `error`:
      case `undefined`:
      case `function`:
      case `rpc-target`:
      case `writable`:
      case `readable`:
      case `url`:
      case `headers`:
      case `request`:
      case `response`:
        return;
      case `array`: {
        let t = e,
          n = t.length;
        for (let e = 0; e < n; e++) this.ignoreUnhandledRejectionsImpl(t[e]);
        return;
      }
      case `object`: {
        let t = e;
        for (let e in t) this.ignoreUnhandledRejectionsImpl(t[e]);
        return;
      }
      case `stub`:
      case `rpc-promise`:
        ji(e).ignoreUnhandledRejections();
        return;
      case `rpc-thenable`:
        e.then(
          (e) => {},
          (e) => {},
        );
        return;
      default:
        return;
    }
  }
};
function Pi(e, t, n, r) {
  for (let i = 0; i < n.length; i++) {
    t = e;
    let a = n[i];
    if (a in Object.prototype) {
      e = void 0;
      continue;
    }
    switch (_i(e)) {
      case `object`:
      case `function`:
        e = Object.hasOwn(e, a) ? e[a] : void 0;
        break;
      case `array`:
        e = Number.isInteger(a) && a >= 0 ? e[a] : void 0;
        break;
      case `rpc-target`:
      case `rpc-thenable`:
        if (Object.hasOwn(e, a))
          throw TypeError(
            `Attempted to access property '${a}', which is an instance property of the RpcTarget. To avoid leaking private internals, instance properties cannot be accessed over RPC. If you want to make this property available over RPC, define it as a method or getter on the class, instead of an instance property.`,
          );
        ((e = e[a]), (r = null));
        break;
      case `stub`:
      case `rpc-promise`: {
        let { hook: t, pathIfPromise: r } = Mi(e);
        return {
          hook: t,
          remainingPath: r ? r.concat(n.slice(i)) : n.slice(i),
        };
      }
      case `writable`:
        e = void 0;
        break;
      case `readable`:
        e = void 0;
        break;
      case `primitive`:
      case `bigint`:
      case `bytes`:
      case `blob`:
      case `date`:
      case `error`:
      case `url`:
      case `headers`:
      case `request`:
      case `response`:
        e = void 0;
        break;
      case `undefined`:
        e = e[a];
        break;
      case `unsupported`:
        if (i === 0)
          throw TypeError(`RPC stub points at a non-serializable type.`);
        {
          let e = n.slice(0, i).join(`.`),
            t = n.slice(0, i).join(`.`);
          throw TypeError(
            `'${e}' is not a serializable type, so property ${t} cannot be accessed.`,
          );
        }
      default:
        throw TypeError(`unreachable`);
    }
  }
  if (e instanceof J) {
    let { hook: t, pathIfPromise: n } = Mi(e);
    return { hook: t, remainingPath: n || [] };
  }
  return { value: e, parent: t, owner: r };
}
var Fi = class extends xi {
    call(e, t) {
      try {
        let { value: n, owner: r } = this.getValue(),
          i = Pi(n, void 0, e, r);
        if (i.hook) return i.hook.call(i.remainingPath, t);
        if (typeof i.value != `function`)
          throw TypeError(`'${e.join(`.`)}' is not a function.`);
        return new Ri(t.deliverCall(i.value, i.parent).then((e) => new X(e)));
      } catch (e) {
        return new q(e);
      }
    }
    map(e, t, n) {
      try {
        let r;
        try {
          let { value: t, owner: n } = this.getValue();
          r = Pi(t, void 0, e, n);
        } catch (e) {
          for (let e of t) e.dispose();
          throw e;
        }
        return r.hook
          ? r.hook.map(r.remainingPath, t, n)
          : yi.applyMap(r.value, r.parent, r.owner, t, n);
      } catch (e) {
        return new q(e);
      }
    }
    get(e) {
      try {
        let { value: t, owner: n } = this.getValue();
        if (e.length === 0 && n === null)
          throw Error(`Can't dup an RpcTarget stub as a promise.`);
        let r = Pi(t, void 0, e, n);
        return r.hook
          ? r.hook.get(r.remainingPath)
          : new X(Y.deepCopyFrom(r.value, r.parent, r.owner));
      } catch (e) {
        return new q(e);
      }
    }
  },
  X = class e extends Fi {
    constructor(e) {
      (super(), (this.payload = e));
    }
    payload;
    getPayload() {
      if (this.payload) return this.payload;
      throw Error(`Attempted to use an RPC StubHook after it was disposed.`);
    }
    getValue() {
      let e = this.getPayload();
      return { value: e.value, owner: e };
    }
    dup() {
      let t = this.getPayload();
      return new e(Y.deepCopyFrom(t.value, void 0, t));
    }
    pull() {
      return this.getPayload();
    }
    ignoreUnhandledRejections() {
      this.payload && this.payload.ignoreUnhandledRejections();
    }
    dispose() {
      this.payload &&= (this.payload.dispose(), void 0);
    }
    onBroken(e) {
      this.payload &&
        this.payload.value instanceof Di &&
        this.payload.value.onRpcBroken(e);
    }
  };
function Ii(e) {
  if (Symbol.dispose in e)
    try {
      e[Symbol.dispose]();
    } catch (e) {
      Promise.reject(e);
    }
}
var Li = class e extends Fi {
    static create(t, n) {
      return (typeof t != `function` && (n = void 0), new e(t, n));
    }
    constructor(e, t, n) {
      (super(),
        (this.target = e),
        (this.parent = t),
        n
          ? n.refcount && ((this.refcount = n.refcount), ++this.refcount.count)
          : Symbol.dispose in e && (this.refcount = { count: 1 }));
    }
    target;
    parent;
    refcount;
    getTarget() {
      if (this.target) return this.target;
      throw Error(`Attempted to use an RPC StubHook after it was disposed.`);
    }
    getValue() {
      return { value: this.getTarget(), owner: null };
    }
    dup() {
      return new e(this.getTarget(), this.parent, this);
    }
    pull() {
      let e = this.getTarget();
      return `then` in e
        ? Promise.resolve(e).then((e) => Y.fromAppReturn(e))
        : Promise.reject(Error(`Tried to resolve a non-promise stub.`));
    }
    ignoreUnhandledRejections() {}
    dispose() {
      this.target &&=
        (this.refcount && --this.refcount.count == 0 && Ii(this.target),
        void 0);
    }
    onBroken(e) {}
  },
  Ri = class e extends xi {
    promise;
    resolution;
    constructor(e) {
      (super(), (this.promise = e.then((e) => ((this.resolution = e), e))));
    }
    call(t, n) {
      return (
        n.ensureDeepCopied(),
        new e(this.promise.then((e) => e.call(t, n)))
      );
    }
    stream(e, t) {
      return (
        t.ensureDeepCopied(),
        { promise: this.promise.then((n) => n.stream(e, t).promise) }
      );
    }
    map(t, n, r) {
      return new e(
        this.promise.then(
          (e) => e.map(t, n, r),
          (e) => {
            for (let e of n) e.dispose();
            throw e;
          },
        ),
      );
    }
    get(t) {
      return new e(this.promise.then((e) => e.get(t)));
    }
    dup() {
      return this.resolution
        ? this.resolution.dup()
        : new e(this.promise.then((e) => e.dup()));
    }
    pull() {
      return this.resolution
        ? this.resolution.pull()
        : this.promise.then((e) => e.pull());
    }
    ignoreUnhandledRejections() {
      this.resolution
        ? this.resolution.ignoreUnhandledRejections()
        : this.promise.then(
            (e) => {
              e.ignoreUnhandledRejections();
            },
            (e) => {},
          );
    }
    dispose() {
      this.resolution
        ? this.resolution.dispose()
        : this.promise.then(
            (e) => {
              e.dispose();
            },
            (e) => {},
          );
    }
    onBroken(e) {
      this.resolution
        ? this.resolution.onBroken(e)
        : this.promise.then((t) => {
            t.onBroken(e);
          }, e);
    }
  };
const zi = { maxBigIntDigits: 16384, maxDepth: 256, maxMessageSize: 33554432 },
  Bi = new Uint8Array(new Uint16Array([1]).buffer)[0] === 1,
  Vi = [
    `ArrayBuffer`,
    `DataView`,
    `Int8Array`,
    `Uint8Array`,
    `Uint8ClampedArray`,
    `Int16Array`,
    `Uint16Array`,
    `Int32Array`,
    `Uint32Array`,
    `BigInt64Array`,
    `BigUint64Array`,
    `Float32Array`,
    `Float64Array`,
  ];
function Hi(e) {
  return Vi.includes(e);
}
const Ui = {
    ArrayBuffer: void 0,
    DataView: void 0,
    Int8Array: void 0,
    Uint8Array: void 0,
    Uint8ClampedArray: void 0,
    Int16Array: 2,
    Uint16Array: 2,
    Int32Array: 4,
    Uint32Array: 4,
    BigInt64Array: 8,
    BigUint64Array: 8,
    Float32Array: 4,
    Float64Array: 8,
  },
  Wi = {
    ArrayBuffer: ArrayBuffer.prototype,
    DataView: DataView.prototype,
    Int8Array: Int8Array.prototype,
    Uint8ClampedArray: Uint8ClampedArray.prototype,
    Int16Array: Int16Array.prototype,
    Uint16Array: Uint16Array.prototype,
    Int32Array: Int32Array.prototype,
    Uint32Array: Uint32Array.prototype,
    BigInt64Array: BigInt64Array.prototype,
    BigUint64Array: BigUint64Array.prototype,
    Float32Array: Float32Array.prototype,
    Float64Array: Float64Array.prototype,
  },
  Gi = new Map();
for (let e of Object.keys(Wi)) Gi.set(Wi[e], e);
function Ki(e, t) {
  if (t !== 2 && t !== 4 && t !== 8)
    throw RangeError(`Unsupported element size: ${t}`);
  let n = new DataView(e.buffer, e.byteOffset, e.byteLength);
  for (let r = 0; r < e.byteLength; r += t)
    switch (t) {
      case 2:
        n.setUint16(r, n.getUint16(r, !1), !0);
        break;
      case 4:
        n.setUint32(r, n.getUint32(r, !1), !0);
        break;
      case 8:
        n.setBigUint64(r, n.getBigUint64(r, !1), !0);
    }
}
const qi = new (class {
  exportStub(e) {
    throw Error(`Cannot serialize RPC stubs without an RPC session.`);
  }
  exportPromise(e) {
    throw Error(`Cannot serialize RPC stubs without an RPC session.`);
  }
  getImport(e) {}
  unexport(e) {}
  createPipe(e) {
    throw Error(`Cannot create pipes without an RPC session.`);
  }
  onSendError(e) {}
})();
async function Ji(e, t) {
  let n = await new Response(e).blob();
  return n.type === t ? n : n.slice(0, n.size, t);
}
const Yi = {
  __proto__: null,
  Error,
  EvalError,
  RangeError,
  ReferenceError,
  SyntaxError,
  TypeError,
  URIError,
  AggregateError,
};
var Xi = class e {
  exporter;
  source;
  encodingLevel;
  constructor(e, t, n) {
    ((this.exporter = e), (this.source = t), (this.encodingLevel = n));
  }
  static devaluate(t, n, r = qi, i, a = `string`) {
    let o = new e(r, i, a);
    try {
      return o.devaluateImpl(t, n, 0);
    } catch (e) {
      if (o.exports)
        try {
          r.unexport(o.exports);
        } catch {}
      throw e;
    }
  }
  exports;
  devaluateImpl(e, t, n) {
    if (n >= 256)
      throw Error(
        `Serialization exceeded maximum allowed depth. (Does the message contain cycles?)`,
      );
    switch (_i(e)) {
      case `unsupported`: {
        let t;
        try {
          t = `Cannot serialize value: ${e}`;
        } catch {
          t = `Cannot serialize value: (couldn't stringify value)`;
        }
        throw TypeError(t);
      }
      case `primitive`:
        return typeof e == `number` && !isFinite(e)
          ? this.encodingLevel === `structuredClonable`
            ? e
            : e === 1 / 0
              ? [`inf`]
              : e === -1 / 0
                ? [`-inf`]
                : [`nan`]
          : e;
      case `object`: {
        let t = e,
          r = {};
        for (let e in t) r[e] = this.devaluateImpl(t[e], t, n + 1);
        return r;
      }
      case `array`: {
        let t = e,
          r = t.length,
          i = Array(r);
        for (let e = 0; e < r; e++) i[e] = this.devaluateImpl(t[e], t, n + 1);
        return [i];
      }
      case `bigint`:
        return this.encodingLevel === `structuredClonable`
          ? e
          : [`bigint`, e.toString()];
      case `date`: {
        if (this.encodingLevel === `structuredClonable`) return e;
        let t = e.getTime();
        return [`date`, Number.isNaN(t) ? null : t];
      }
      case `bytes`: {
        let t = Gi.get(Object.getPrototypeOf(e)),
          n;
        if (t === `ArrayBuffer`) n = new Uint8Array(e);
        else if (t === void 0) n = e;
        else {
          let r = e;
          n = new Uint8Array(r.buffer, r.byteOffset, r.byteLength);
          let i = Ui[t];
          !Bi && i && ((n = n.slice()), Ki(n, i));
        }
        if (
          this.encodingLevel === `structuredClonable` ||
          this.encodingLevel === `jsonCompatibleWithBytes`
        )
          return t === void 0 ? [`bytes`, n] : [`bytes`, n, t];
        let r;
        if (n.toBase64) r = n.toBase64({ omitPadding: !0 });
        else if (typeof Buffer < `u`)
          r = (
            n instanceof Buffer
              ? n
              : Buffer.from(n.buffer, n.byteOffset, n.byteLength)
          ).toString(`base64`);
        else {
          let e = ``;
          for (let t = 0; t < n.length; t++) e += String.fromCharCode(n[t]);
          r = btoa(e);
        }
        return (
          (r = r.replace(/=+$/, ``)),
          t === void 0 ? [`bytes`, r] : [`bytes`, r, t]
        );
      }
      case `url`:
        return [`url`, e.href];
      case `headers`:
        return [`headers`, [...e]];
      case `request`: {
        let t = e,
          r = {};
        t.method !== `GET` && (r.method = t.method);
        let i = [...t.headers];
        if ((i.length > 0 && (r.headers = i), t.body))
          ((r.body = this.devaluateImpl(t.body, t, n + 1)),
            (r.duplex = t.duplex || `half`));
        else if (
          t.body === void 0 &&
          ![`GET`, `HEAD`, `OPTIONS`, `TRACE`, `DELETE`].includes(t.method)
        ) {
          let e = t.arrayBuffer(),
            n = new ReadableStream({
              async start(t) {
                try {
                  (t.enqueue(new Uint8Array(await e)), t.close());
                } catch (e) {
                  t.error(e);
                }
              },
            }),
            i = K.createReadableStreamHook(n);
          ((r.body = [`readable`, this.exporter.createPipe(n, i)]),
            (r.duplex = t.duplex || `half`));
        }
        (t.cache && t.cache !== "default" && (r.cache = t.cache),
          t.redirect !== `follow` && (r.redirect = t.redirect),
          t.integrity && (r.integrity = t.integrity),
          t.mode && t.mode !== `cors` && (r.mode = t.mode),
          t.credentials &&
            t.credentials !== `same-origin` &&
            (r.credentials = t.credentials),
          t.referrer &&
            t.referrer !== `about:client` &&
            (r.referrer = t.referrer),
          t.referrerPolicy && (r.referrerPolicy = t.referrerPolicy),
          t.keepalive && (r.keepalive = t.keepalive));
        let a = t;
        return (
          a.cf && (r.cf = a.cf),
          a.encodeResponseBody &&
            a.encodeResponseBody !== `automatic` &&
            (r.encodeResponseBody = a.encodeResponseBody),
          [`request`, t.url, r]
        );
      }
      case `response`: {
        let t = e,
          r = this.devaluateImpl(t.body, t, n + 1),
          i = {};
        (t.status !== 200 && (i.status = t.status),
          t.statusText && (i.statusText = t.statusText));
        let a = [...t.headers];
        a.length > 0 && (i.headers = a);
        let o = t;
        if (
          (o.cf && (i.cf = o.cf),
          o.encodeBody &&
            o.encodeBody !== `automatic` &&
            (i.encodeBody = o.encodeBody),
          o.webSocket)
        )
          throw TypeError(`Can't serialize a Response containing a webSocket.`);
        return [`response`, r, i];
      }
      case `blob`: {
        let t = e,
          n = t.stream(),
          r = K.createReadableStreamHook(n),
          i = this.exporter.createPipe(n, r);
        return [`blob`, t.type, [`readable`, i]];
      }
      case `error`: {
        let t = e,
          r = this.exporter.onSendError(t);
        r && (t = r);
        let i = t,
          a,
          o = (e, r) => {
            let i = this.exports?.length ?? 0;
            try {
              let i = this.devaluateImpl(r, t, n + 1);
              ((a ||= {}), (a[e] = i));
            } catch {
              if (this.exports && this.exports.length > i) {
                let e = this.exports.splice(i);
                try {
                  this.exporter.unexport(e);
                } catch {}
              }
            }
          };
        for (let e of Object.keys(t))
          e !== `name` && e !== `message` && e !== `stack` && o(e, i[e]);
        (`cause` in t && o(`cause`, i.cause),
          t instanceof AggregateError && o(`errors`, t.errors));
        let s = [`error`, t.name, t.message];
        return (
          a
            ? (s.push(r && r.stack ? r.stack : null), s.push(a))
            : r && r.stack && s.push(r.stack),
          s
        );
      }
      case `undefined`:
        return this.encodingLevel === `structuredClonable`
          ? void 0
          : [`undefined`];
      case `stub`:
      case `rpc-promise`: {
        if (!this.source)
          throw Error(`Can't serialize RPC stubs in this context.`);
        let { hook: t, pathIfPromise: n } = Mi(e),
          r = this.exporter.getImport(t);
        return r === void 0
          ? ((t = n ? t.get(n) : t.dup()),
            this.devaluateHook(n ? `promise` : `export`, t))
          : n
            ? n.length > 0
              ? [`pipeline`, r, n]
              : [`pipeline`, r]
            : [`import`, r];
      }
      case `function`:
      case `rpc-target`: {
        if (!this.source)
          throw Error(`Can't serialize RPC stubs in this context.`);
        let n = this.source.getHookForRpcTarget(e, t);
        return this.devaluateHook(`export`, n);
      }
      case `rpc-thenable`: {
        if (!this.source)
          throw Error(`Can't serialize RPC stubs in this context.`);
        let n = this.source.getHookForRpcTarget(e, t);
        return this.devaluateHook(`promise`, n);
      }
      case `writable`: {
        if (!this.source)
          throw Error(`Can't serialize WritableStream in this context.`);
        let n = this.source.getHookForWritableStream(e, t);
        return this.devaluateHook(`writable`, n);
      }
      case `readable`: {
        if (!this.source)
          throw Error(`Can't serialize ReadableStream in this context.`);
        let n = e,
          r = this.source.getHookForReadableStream(n, t);
        return [`readable`, this.exporter.createPipe(n, r)];
      }
      default:
        throw Error(`unreachable`);
    }
  }
  devaluateHook(e, t) {
    this.exports ||= [];
    let n =
      e === `promise`
        ? this.exporter.exportPromise(t)
        : this.exporter.exportStub(t);
    return (this.exports.push(n), [e, n]);
  }
};
new (class {
  importStub(e) {
    throw Error(`Cannot deserialize RPC stubs without an RPC session.`);
  }
  importPromise(e) {
    throw Error(`Cannot deserialize RPC stubs without an RPC session.`);
  }
  getExport(e) {}
  getPipeReadable(e) {
    throw Error(`Cannot retrieve pipe readable without an RPC session.`);
  }
  getLimits() {
    return zi;
  }
})();
function Zi(e, t) {
  return new J(
    new Ri(
      new Response(t).arrayBuffer().then((t) => {
        let n = new Uint8Array(t),
          r = new Request(e, { body: n });
        return new X(Y.fromAppReturn(r));
      }),
    ),
    [],
  );
}
function Qi(e, t) {
  return new J(new Ri(Ji(e, t).then((e) => new X(Y.fromAppReturn(e)))), []);
}
var $i = class e {
  importer;
  encodingLevel;
  limits;
  constructor(e, t = `string`) {
    ((this.importer = e),
      (this.encodingLevel = t),
      (this.limits = e.getLimits()));
  }
  hooks = [];
  promises = [];
  evaluate(e) {
    return this.evaluateWithDepth(e, 0);
  }
  evaluateWithDepth(e, t) {
    let n = Y.forEvaluate(this.hooks, this.promises);
    try {
      return ((n.value = this.evaluateImpl(e, n, `value`, t)), n);
    } catch (e) {
      throw (n.dispose(), e);
    }
  }
  evaluateCopy(e) {
    return this.evaluate(structuredClone(e));
  }
  evaluateImpl(t, n, r, i) {
    let a = this.limits.maxDepth;
    if (i >= a)
      throw TypeError(
        `Deserialization exceeded maximum allowed message depth of ${a}.`,
      );
    if (
      this.encodingLevel === `structuredClonable` &&
      (t instanceof Date || typeof t == `bigint`)
    )
      return t;
    if (t instanceof Array) {
      if (t.length == 1 && t[0] instanceof Array) {
        let e = t[0];
        for (let t = 0; t < e.length; t++)
          e[t] = this.evaluateImpl(e[t], e, t, i + 1);
        return e;
      }
      switch (t[0]) {
        case `bigint`:
          if (typeof t[1] == `string`) {
            let e = t[1],
              n = this.limits.maxBigIntDigits;
            if (e.length > n)
              throw TypeError(
                `Deserialized bigint exceeds maximum length of ${n} digits.`,
              );
            return BigInt(e);
          }
          break;
        case `date`:
          if (t[1] === null) return new Date(NaN);
          if (typeof t[1] == `number`) return new Date(t[1]);
          break;
        case `bytes`: {
          let e;
          if (t[1] instanceof Uint8Array) e = t[1];
          else if (typeof t[1] == `string`) {
            if (typeof Buffer < `u`) e = Buffer.from(t[1], `base64`);
            else if (Uint8Array.fromBase64) e = Uint8Array.fromBase64(t[1]);
            else {
              let n = atob(t[1]),
                r = n.length;
              e = new Uint8Array(r);
              for (let t = 0; t < r; t++) e[t] = n.charCodeAt(t);
            }
          } else break;
          if (t.length === 2) return e;
          if (typeof t[2] != `string`)
            throw TypeError(`Unknown bytes type marker type: ${typeof t[2]}`);
          if (!Hi(t[2])) {
            let e = t[2].slice(0, 64);
            throw TypeError(`Unknown bytes type marker: ${e}`);
          }
          let n = t[2],
            r = Ui[n];
          if (r !== void 0 && e.byteLength % r !== 0)
            throw TypeError(
              `Invalid byte length ${e.byteLength} for ${n}; expected a multiple of ${r}`,
            );
          let i = e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength);
          switch ((!Bi && r !== void 0 && Ki(new Uint8Array(i), r), n)) {
            case `ArrayBuffer`:
              return i;
            case `DataView`:
              return new DataView(i);
            case `Int8Array`:
              return new Int8Array(i);
            case `Uint8Array`:
              return new Uint8Array(i);
            case `Uint8ClampedArray`:
              return new Uint8ClampedArray(i);
            case `Int16Array`:
              return new Int16Array(i);
            case `Uint16Array`:
              return new Uint16Array(i);
            case `Int32Array`:
              return new Int32Array(i);
            case `Uint32Array`:
              return new Uint32Array(i);
            case `BigInt64Array`:
              return new BigInt64Array(i);
            case `BigUint64Array`:
              return new BigUint64Array(i);
            case `Float32Array`:
              return new Float32Array(i);
            case `Float64Array`:
              return new Float64Array(i);
          }
        }
        case `error`:
          if (
            t.length >= 3 &&
            typeof t[1] == `string` &&
            typeof t[2] == `string`
          ) {
            let e = Yi[t[1]] || Error,
              n = e === AggregateError ? new e([], t[2]) : new e(t[2]);
            if ((typeof t[3] == `string` && (n.stack = t[3]), t.length >= 5)) {
              let e = t[4];
              if (!e || typeof e != `object` || Array.isArray(e)) break;
              let r = n,
                a = e;
              for (let e of Object.keys(a))
                if (e !== `name` && e !== `message` && e !== `stack`) {
                  if (e in Object.prototype || e === `toJSON`) {
                    this.evaluateImpl(a[e], n, e, i + 1);
                    continue;
                  }
                  r[e] = this.evaluateImpl(a[e], n, e, i + 1);
                }
            }
            return n;
          }
          break;
        case `undefined`:
          if (t.length === 1) return;
          break;
        case `inf`:
          return 1 / 0;
        case `-inf`:
          return -1 / 0;
        case `nan`:
          return NaN;
        case `url`:
          if (t.length === 2 && typeof t[1] == `string`) return new URL(t[1]);
          break;
        case `headers`:
          if (t.length === 2 && t[1] instanceof Array) return new Headers(t[1]);
          break;
        case `request`: {
          if (t.length !== 3 || typeof t[1] != `string`) break;
          let e = t[1],
            a = t[2];
          if (typeof a != `object` || !a) break;
          if (
            a.body &&
            ((a.body = this.evaluateImpl(a.body, a, `body`, i + 1)),
            !(
              a.body === null ||
              typeof a.body == `string` ||
              a.body instanceof Uint8Array ||
              a.body instanceof ReadableStream
            ))
          )
            throw TypeError(`Request body must be of type ReadableStream.`);
          if (
            a.signal &&
            ((a.signal = this.evaluateImpl(a.signal, a, `signal`, i + 1)),
            !(a.signal instanceof AbortSignal))
          )
            throw TypeError(`Request siganl must be of type AbortSignal.`);
          if (a.headers && !(a.headers instanceof Array))
            throw TypeError(
              `Request headers must be serialized as an array of pairs.`,
            );
          let o = new Request(e, a);
          if (a.body instanceof ReadableStream && o.body === void 0) {
            let e = Zi(o, a.body);
            return (
              this.promises.push({ promise: e, parent: n, property: r }),
              e
            );
          }
          return o;
        }
        case `response`: {
          if (t.length !== 3) break;
          let e = this.evaluateImpl(t[1], n, r, i + 1);
          if (
            !(
              e === null ||
              typeof e == `string` ||
              e instanceof Uint8Array ||
              e instanceof ReadableStream
            )
          )
            throw TypeError(`Response body must be of type ReadableStream.`);
          let a = t[2];
          if (typeof a != `object` || !a) break;
          if (a.webSocket)
            throw TypeError(
              `Can't deserialize a Response containing a webSocket.`,
            );
          if (a.headers && !(a.headers instanceof Array))
            throw TypeError(
              `Request headers must be serialized as an array of pairs.`,
            );
          return new Response(e, a);
        }
        case `blob`: {
          if (t.length !== 3 || typeof t[1] != `string`) break;
          let e = t[1],
            a = this.evaluateImpl(t[2], n, r, i + 1);
          if (!(a instanceof ReadableStream))
            throw TypeError(
              `Blob content must be serialized as a ReadableStream.`,
            );
          let o = Qi(a, e);
          return (
            this.promises.push({ promise: o, parent: n, property: r }),
            o
          );
        }
        case `import`:
        case `pipeline`: {
          if (t.length < 2 || t.length > 4 || typeof t[1] != `number`) break;
          let a = this.importer.getExport(t[1]);
          if (!a) throw Error(`no such entry on exports table: ${t[1]}`);
          let o = t[0] == `pipeline`,
            s = (e) => {
              if (o) {
                let t = new J(e, []);
                return (
                  this.promises.push({ promise: t, parent: n, property: r }),
                  t
                );
              }
              return (this.hooks.push(e), new J(e, []));
            };
          if (t.length == 2) return s(o ? a.get([]) : a.dup());
          let c = t[2];
          if (
            !(c instanceof Array) ||
            !c.every((e) => typeof e == `string` || typeof e == `number`)
          )
            break;
          if (t.length == 3) return s(a.get(c));
          let l = t[3];
          if (!(l instanceof Array)) break;
          return (
            (l = new e(this.importer).evaluateWithDepth([l], i)),
            s(a.call(c, l))
          );
        }
        case `remap`: {
          if (
            t.length !== 5 ||
            typeof t[1] != `number` ||
            !(t[2] instanceof Array) ||
            !(t[3] instanceof Array) ||
            !(t[4] instanceof Array)
          )
            break;
          let e = this.importer.getExport(t[1]);
          if (!e) throw Error(`no such entry on exports table: ${t[1]}`);
          let i = t[2];
          if (!i.every((e) => typeof e == `string` || typeof e == `number`))
            break;
          let a = t[3].map((e) => {
              if (
                !(e instanceof Array) ||
                e.length !== 2 ||
                (e[0] !== `import` && e[0] !== `export`) ||
                typeof e[1] != `number`
              )
                throw TypeError(`unknown map capture: ${JSON.stringify(e)}`);
              if (e[0] === `export`) return this.importer.importStub(e[1]);
              {
                let t = this.importer.getExport(e[1]);
                if (!t) throw Error(`no such entry on exports table: ${e[1]}`);
                return t.dup();
              }
            }),
            o = t[4],
            s = new J(e.map(i, a, o), []);
          return (
            this.promises.push({ promise: s, parent: n, property: r }),
            s
          );
        }
        case `export`:
        case `promise`:
          if (typeof t[1] == `number`) {
            if (t[0] == `promise`) {
              let e = new J(this.importer.importPromise(t[1]), []);
              return (
                this.promises.push({ parent: n, property: r, promise: e }),
                e
              );
            }
            {
              let e = this.importer.importStub(t[1]);
              return (this.hooks.push(e), new Di(e));
            }
          }
          break;
        case `writable`:
          if (typeof t[1] == `number`) {
            let e = this.importer.importStub(t[1]),
              n = K.createWritableStreamFromHook(e);
            return (this.hooks.push(e), n);
          }
          break;
        case `readable`:
          if (typeof t[1] == `number`) {
            let e = this.importer.getPipeReadable(t[1]),
              n = K.createReadableStreamHook(e);
            return (this.hooks.push(n), e);
          }
      }
      throw TypeError(`unknown special value: ${JSON.stringify(t)}`);
    }
    if (t instanceof Object) {
      let e = t;
      for (let t in e)
        t in Object.prototype || t === `toJSON`
          ? (this.evaluateImpl(e[t], e, t, i + 1), delete e[t])
          : (e[t] = this.evaluateImpl(e[t], e, t, i + 1));
      return e;
    }
    return t;
  }
};
function ea(e) {
  return 2 + e.length * 3;
}
function ta(e, t, n = 0) {
  if (n >= 64) return 8;
  switch (typeof e) {
    case `string`:
      return ea(e);
    case `number`:
      return 16;
    case `bigint`:
      return 16;
    case `boolean`:
      return 8;
    case `undefined`:
      return 16;
    case `object`: {
      if (e === null) return 8;
      if (ArrayBuffer.isView(e) || e instanceof ArrayBuffer)
        return 16 + e.byteLength;
      if (typeof Blob < `u` && e instanceof Blob) return 16 + e.size;
      if (e instanceof Date) return 16;
      if (((t ??= new WeakSet()), t.has(e))) return 8;
      if ((t.add(e), e instanceof Array)) {
        let r = 16;
        for (let i of e) r += 8 + ta(i, t, n + 1);
        return r;
      }
      if (e instanceof Error) {
        let r = 16 + ea(e.name) + ea(e.message) + ea(e.stack ?? ``);
        for (let i of Object.keys(e)) r += 8 + ea(i) + ta(e[i], t, n + 1);
        return r;
      }
      let r = 16;
      for (let i of Object.keys(e)) r += 8 + ea(i) + ta(e[i], t, n + 1);
      return r;
    }
    default:
      return 16;
  }
}
var na = class {
    session;
    importId;
    constructor(e, t, n) {
      ((this.session = e),
        (this.importId = t),
        n && (this.activePull = Promise.withResolvers()));
    }
    localRefcount = 0;
    remoteRefcount = 1;
    activePull;
    resolution;
    onBrokenRegistrations;
    resolve(e) {
      if (this.localRefcount == 0) {
        e.dispose();
        return;
      }
      if (
        ((this.resolution = e), this.sendRelease(), this.onBrokenRegistrations)
      ) {
        for (let t of this.onBrokenRegistrations) {
          let n = this.session.onBrokenCallbacks[t],
            r = this.session.onBrokenCallbacks.length;
          (e.onBroken(n),
            this.session.onBrokenCallbacks[r] === n
              ? delete this.session.onBrokenCallbacks[r]
              : delete this.session.onBrokenCallbacks[t]);
        }
        this.onBrokenRegistrations = void 0;
      }
      this.activePull &&= (this.activePull.resolve(), void 0);
    }
    async awaitResolution() {
      return (
        (this.activePull ||=
          (this.session.sendPull(this.importId), Promise.withResolvers())),
        await this.activePull.promise,
        this.resolution.pull()
      );
    }
    dispose() {
      this.resolution
        ? this.resolution.dispose()
        : (this.abort(
            Error(`RPC was canceled because the RpcPromise was disposed.`),
          ),
          this.sendRelease());
    }
    abort(e) {
      this.resolution ||
        ((this.resolution = new q(e)),
        (this.activePull &&= (this.activePull.reject(e), void 0)),
        (this.onBrokenRegistrations = void 0));
    }
    onBroken(e) {
      if (this.resolution) this.resolution.onBroken(e);
      else {
        let t = this.session.onBrokenCallbacks.length;
        (this.session.onBrokenCallbacks.push(e),
          (this.onBrokenRegistrations ||= []),
          this.onBrokenRegistrations.push(t));
      }
    }
    sendRelease() {
      this.remoteRefcount > 0 &&
        (this.session.sendRelease(this.importId, this.remoteRefcount),
        (this.remoteRefcount = 0));
    }
  },
  ra = class e extends xi {
    isPromise;
    entry;
    constructor(e, t) {
      (super(), (this.isPromise = e), ++t.localRefcount, (this.entry = t));
    }
    collectPath(e) {
      return this;
    }
    getEntry() {
      if (this.entry) return this.entry;
      throw Error(`This RpcImportHook was already disposed.`);
    }
    call(e, t) {
      let n = this.getEntry();
      return n.resolution
        ? n.resolution.call(e, t)
        : n.session.sendCall(n.importId, e, t);
    }
    stream(e, t) {
      let n = this.getEntry();
      return n.resolution
        ? n.resolution.stream(e, t)
        : n.session.sendStream(n.importId, e, t);
    }
    map(e, t, n) {
      let r;
      try {
        r = this.getEntry();
      } catch (e) {
        for (let e of t) e.dispose();
        throw e;
      }
      return r.resolution
        ? r.resolution.map(e, t, n)
        : r.session.sendMap(r.importId, e, t, n);
    }
    get(e) {
      let t = this.getEntry();
      return t.resolution
        ? t.resolution.get(e)
        : t.session.sendCall(t.importId, e);
    }
    dup() {
      return new e(!1, this.getEntry());
    }
    pull() {
      let e = this.getEntry();
      if (!this.isPromise)
        throw Error(`Can't pull this hook because it's not a promise hook.`);
      return e.resolution ? e.resolution.pull() : e.awaitResolution();
    }
    ignoreUnhandledRejections() {}
    dispose() {
      let e = this.entry;
      ((this.entry = void 0), e && --e.localRefcount === 0 && e.dispose());
    }
    onBroken(e) {
      this.entry && this.entry.onBroken(e);
    }
  },
  ia = class extends ra {
    session;
    constructor(e) {
      (super(!1, e), (this.session = e.session));
    }
    dispose() {
      if (this.session) {
        let e = this.session;
        ((this.session = void 0), e.shutdown());
      }
    }
  },
  aa = class {
    transport;
    options;
    exports = [];
    reverseExports = new Map();
    imports = [];
    abortReason;
    cancelReadLoop;
    nextExportId = -1;
    onBatchDone;
    pullCount = 0;
    onBrokenCallbacks = [];
    encodingLevel;
    limits;
    constructor(e, t, n) {
      ((this.transport = e), (this.options = n));
      let r = `string`;
      if (`encodingLevel` in e) {
        let t = e.encodingLevel;
        if (t !== void 0) {
          if (
            t !== `string` &&
            t !== `jsonCompatible` &&
            t !== `jsonCompatibleWithBytes` &&
            t !== `structuredClonable`
          )
            throw TypeError(`Unknown transport encodingLevel: ${String(t)}`);
          r = t;
        }
      }
      ((this.encodingLevel = r),
        (this.limits = { ...zi, ...n.limits }),
        this.exports.push({ hook: t, refcount: 1 }),
        this.imports.push(new na(this, 0, !1)),
        this.readLoop().catch((e) => this.abort(e)));
    }
    getMainImport() {
      return new ia(this.imports[0]);
    }
    shutdown() {
      this.abort(
        Error(`RPC session was shut down by disposing the main stub`),
        !1,
      );
    }
    exportStub(e) {
      if (this.abortReason) throw this.abortReason;
      let t = this.reverseExports.get(e);
      if (t !== void 0) return (++this.exports[t].refcount, t);
      {
        let t = this.nextExportId--;
        return (
          (this.exports[t] = { hook: e, refcount: 1 }),
          this.reverseExports.set(e, t),
          t
        );
      }
    }
    exportPromise(e) {
      if (this.abortReason) throw this.abortReason;
      let t = this.nextExportId--;
      return (
        (this.exports[t] = { hook: e, refcount: 1 }),
        this.reverseExports.set(e, t),
        this.ensureResolvingExport(t),
        t
      );
    }
    unexport(e) {
      for (let t of e) this.releaseExport(t, 1);
    }
    releaseExport(e, t) {
      let n = this.exports[e];
      if (!n) throw Error(`no such export ID: ${e}`);
      if (n.refcount < t)
        throw Error(`refcount would go negative: ${n.refcount} < ${t}`);
      ((n.refcount -= t),
        n.refcount === 0 &&
          (delete this.exports[e],
          this.reverseExports.delete(n.hook),
          n.hook.dispose()));
    }
    onSendError(e) {
      if (this.options.onSendError) return this.options.onSendError(e);
    }
    ensureResolvingExport(e) {
      let t = this.exports[e];
      if (!t) throw Error(`no such export ID: ${e}`);
      if (!t.pull) {
        let n = async () => {
            let e = t.hook;
            for (;;) {
              let t = await e.pull();
              if (t.value instanceof Di) {
                let { hook: n, pathIfPromise: r } = Mi(t.value);
                if (r && r.length == 0 && this.getImport(e) === void 0) {
                  e = n;
                  continue;
                }
              }
              return t;
            }
          },
          r = t.autoRelease;
        (++this.pullCount,
          (t.pull = n()
            .then(
              (t) => {
                let n = Xi.devaluate(
                  t.value,
                  void 0,
                  this,
                  t,
                  this.encodingLevel,
                );
                (this.send([`resolve`, e, n]), r && this.releaseExport(e, 1));
              },
              (t) => {
                (this.send([
                  `reject`,
                  e,
                  Xi.devaluate(t, void 0, this, void 0, this.encodingLevel),
                ]),
                  r && this.releaseExport(e, 1));
              },
            )
            .catch((t) => {
              try {
                (this.send([
                  `reject`,
                  e,
                  Xi.devaluate(t, void 0, this, void 0, this.encodingLevel),
                ]),
                  r && this.releaseExport(e, 1));
              } catch (e) {
                this.abort(e);
              }
            })
            .finally(() => {
              --this.pullCount === 0 &&
                this.onBatchDone &&
                this.onBatchDone.resolve();
            })));
      }
    }
    getImport(e) {
      if (e instanceof ra && e.entry && e.entry.session === this)
        return e.entry.importId;
    }
    importStub(e) {
      if (this.abortReason) throw this.abortReason;
      let t = this.imports[e];
      return (
        t || ((t = new na(this, e, !1)), (this.imports[e] = t)),
        new ra(!1, t)
      );
    }
    importPromise(e) {
      if (this.abortReason) throw this.abortReason;
      if (this.imports[e])
        return new q(
          Error(
            `Bug in RPC system: The peer sent a promise reusing an existing export ID.`,
          ),
        );
      let t = new na(this, e, !0);
      return ((this.imports[e] = t), new ra(!0, t));
    }
    getExport(e) {
      return this.exports[e]?.hook;
    }
    getPipeReadable(e) {
      let t = this.exports[e];
      if (!t || !t.pipeReadable)
        throw Error(
          `Export ${e} is not a pipe or its readable end was already consumed.`,
        );
      let n = t.pipeReadable;
      return ((t.pipeReadable = void 0), n);
    }
    getLimits() {
      return this.limits;
    }
    createPipe(e, t) {
      if (this.abortReason) throw this.abortReason;
      this.send([`pipe`]);
      let n = this.imports.length,
        r = new na(this, n, !1);
      this.imports.push(r);
      let i = new ra(!1, r),
        a = K.createWritableStreamFromHook(i);
      return (
        e
          .pipeTo(a)
          .catch(() => {})
          .finally(() => t.dispose()),
        n
      );
    }
    send(e) {
      if (this.abortReason !== void 0) return 0;
      if (this.encodingLevel === `string`) {
        let t;
        try {
          t = JSON.stringify(e);
        } catch (e) {
          try {
            this.abort(e);
          } catch {}
          throw e;
        }
        try {
          let e = this.transport.send(t);
          e !== void 0 &&
            typeof e.catch == `function` &&
            e.catch((e) => this.abort(e, !1));
        } catch (e) {
          queueMicrotask(() => this.abort(e, !1));
        }
        return t.length;
      }
      try {
        let t = this.transport.send(e);
        if (typeof t == `number`) return t;
        let n = t;
        n &&
          typeof n.then == `function` &&
          Promise.resolve(n).catch((e) => this.abort(e, !1));
        return;
      } catch (e) {
        queueMicrotask(() => this.abort(e, !1));
        return;
      }
    }
    sendCall(e, t, n) {
      if (this.abortReason) throw this.abortReason;
      let r = [`pipeline`, e, t];
      if (n) {
        let e = Xi.devaluate(n.value, void 0, this, n, this.encodingLevel);
        r.push(e[0]);
      }
      this.send([`push`, r]);
      let i = new na(this, this.imports.length, !1);
      return (this.imports.push(i), new ra(!0, i));
    }
    sendStream(e, t, n) {
      if (this.abortReason) throw this.abortReason;
      let r = [`pipeline`, e, t],
        i = Xi.devaluate(n.value, void 0, this, n, this.encodingLevel);
      r.push(i[0]);
      let a = [`stream`, r],
        o = this.send(a);
      o === void 0 && (o = ta(a));
      let s = this.imports.length,
        c = new na(this, s, !0);
      return (
        (c.remoteRefcount = 0),
        (c.localRefcount = 1),
        this.imports.push(c),
        {
          promise: c.awaitResolution().then(
            (e) => {
              (e.dispose(), delete this.imports[s]);
            },
            (e) => {
              throw (delete this.imports[s], e);
            },
          ),
          size: o,
        }
      );
    }
    sendMap(e, t, n, r) {
      if (this.abortReason) {
        for (let e of n) e.dispose();
        throw this.abortReason;
      }
      let i = [
        `remap`,
        e,
        t,
        n.map((e) => {
          let t = this.getImport(e);
          return t === void 0 ? [`export`, this.exportStub(e)] : [`import`, t];
        }),
        r,
      ];
      this.send([`push`, i]);
      let a = new na(this, this.imports.length, !1);
      return (this.imports.push(a), new ra(!0, a));
    }
    sendPull(e) {
      if (this.abortReason) throw this.abortReason;
      this.send([`pull`, e]);
    }
    sendRelease(e, t) {
      this.abortReason ||
        (this.send([`release`, e, t]), delete this.imports[e]);
    }
    abort(e, t = !0) {
      if (this.abortReason === void 0) {
        if ((this.cancelReadLoop?.(e), (this.cancelReadLoop = void 0), t))
          try {
            let t = [
              `abort`,
              Xi.devaluate(e, void 0, this, void 0, this.encodingLevel),
            ];
            if (this.encodingLevel === `string`) {
              let e = this.transport.send(JSON.stringify(t));
              e !== void 0 &&
                typeof e.catch == `function` &&
                e.catch((e) => {});
            } else {
              let e = this.transport.send(t);
              e &&
                typeof e.then == `function` &&
                Promise.resolve(e).catch((e) => {});
            }
          } catch {}
        if (
          (e === void 0 && (e = `undefined`),
          (this.abortReason = e),
          this.onBatchDone && this.onBatchDone.reject(e),
          this.transport.abort)
        )
          try {
            this.transport.abort(e);
          } catch (e) {
            Promise.resolve(e);
          }
        for (let t in this.onBrokenCallbacks)
          try {
            this.onBrokenCallbacks[t](e);
          } catch (e) {
            Promise.resolve(e);
          }
        for (let t in this.imports) this.imports[t].abort(e);
        for (let e in this.exports) this.exports[e].hook.dispose();
      }
    }
    async readLoop() {
      for (; !this.abortReason; ) {
        let e = Promise.withResolvers();
        this.cancelReadLoop = e.reject;
        let t;
        try {
          t = await Promise.race([this.transport.receive(), e.promise]);
        } finally {
          this.cancelReadLoop === e.reject && (this.cancelReadLoop = void 0);
        }
        if (
          this.encodingLevel === `string` &&
          t.length > this.limits.maxMessageSize
        )
          throw TypeError(
            `Incoming message exceeds maximum size of ${this.limits.maxMessageSize} UTF-16 code units.`,
          );
        if (this.abortReason) break;
        let n = this.encodingLevel === `string` ? JSON.parse(t) : t;
        if (n instanceof Array)
          switch (n[0]) {
            case `push`:
              if (n.length > 1) {
                let e = new X(new $i(this, this.encodingLevel).evaluate(n[1]));
                (e.ignoreUnhandledRejections(),
                  this.exports.push({ hook: e, refcount: 1 }));
                continue;
              }
              break;
            case `stream`:
              if (n.length > 1) {
                let e = new X(new $i(this, this.encodingLevel).evaluate(n[1]));
                e.ignoreUnhandledRejections();
                let t = this.exports.length;
                (this.exports.push({ hook: e, refcount: 1, autoRelease: !0 }),
                  this.ensureResolvingExport(t));
                continue;
              }
              break;
            case `pipe`: {
              let { readable: e, writable: t } = new TransformStream(),
                n = K.createWritableStreamHook(t);
              this.exports.push({ hook: n, refcount: 1, pipeReadable: e });
              continue;
            }
            case `pull`: {
              let e = n[1];
              if (typeof e == `number`) {
                this.ensureResolvingExport(e);
                continue;
              }
              break;
            }
            case `resolve`:
            case `reject`: {
              let e = n[1];
              if (typeof e == `number` && n.length > 2) {
                let t = this.imports[e];
                if (t) {
                  if (n[0] == `resolve`)
                    t.resolve(
                      new X(new $i(this, this.encodingLevel).evaluate(n[2])),
                    );
                  else {
                    let e = new $i(this, this.encodingLevel).evaluate(n[2]);
                    (e.dispose(), t.resolve(new q(e.value)));
                  }
                } else
                  n[0] == `resolve` &&
                    new $i(this, this.encodingLevel).evaluate(n[2]).dispose();
                continue;
              }
              break;
            }
            case `release`: {
              let e = n[1],
                t = n[2];
              if (typeof e == `number` && typeof t == `number`) {
                this.releaseExport(e, t);
                continue;
              }
              break;
            }
            case `abort`: {
              let e = new $i(this, this.encodingLevel).evaluate(n[1]);
              (e.dispose(), this.abort(e.value, !1));
              break;
            }
          }
        throw Error(`bad RPC message: ${JSON.stringify(n)}`);
      }
    }
    async drain() {
      if (this.abortReason) throw this.abortReason;
      if (this.pullCount > 0) {
        let { promise: e, resolve: t, reject: n } = Promise.withResolvers();
        ((this.onBatchDone = { resolve: t, reject: n }), await e);
      }
    }
    getStats() {
      let e = { imports: 0, exports: 0 };
      for (let t in this.imports) ++e.imports;
      for (let t in this.exports) ++e.exports;
      return e;
    }
  },
  oa = class {
    #e;
    #t;
    constructor(e, t, n = {}) {
      let r;
      ((r = t
        ? new X(Y.fromAppReturn(t))
        : new q(Error(`This connection has no main object.`))),
        (this.#e = new aa(e, r, n)),
        (this.#t = new Di(this.#e.getMainImport())));
    }
    getRemoteMain() {
      return this.#t;
    }
    getStats() {
      return this.#e.getStats();
    }
    drain() {
      return this.#e.drain();
    }
  };
function sa(e, t, n) {
  return new oa(new ca(e), t, n).getRemoteMain();
}
var ca = class {
  encodingLevel = `structuredClonable`;
  constructor(e) {
    ((this.#e = e),
      e.start(),
      e.addEventListener(`message`, (e) => {
        this.#i ||
          (e.data === null
            ? this.#a(Error(`Peer closed MessagePort connection.`))
            : this.#t
              ? (this.#t(e.data), (this.#t = void 0), (this.#n = void 0))
              : this.#r.push(e.data));
      }),
      e.addEventListener(`messageerror`, (e) => {
        this.#a(Error(`MessagePort message error.`));
      }));
  }
  #e;
  #t;
  #n;
  #r = [];
  #i;
  send(e) {
    if (this.#i) throw this.#i;
    this.#e.postMessage(e);
  }
  async receive() {
    if (this.#r.length > 0) return this.#r.shift();
    if (this.#i) throw this.#i;
    return new Promise((e, t) => {
      ((this.#t = e), (this.#n = t));
    });
  }
  abort(e) {
    try {
      this.#e.postMessage(null);
    } catch {}
    (this.#e.close(), (this.#i ||= e));
  }
  #a(e) {
    this.#i ||
      ((this.#i = e), (this.#n &&= (this.#n(e), (this.#t = void 0), void 0)));
  }
};
let la;
var ua = class {
  context;
  captureMap = new Map();
  instructions = [];
  constructor(e, t) {
    ((this.context = la
      ? { parent: la, captures: [], subject: la.capture(e), path: t }
      : { parent: void 0, captures: [], subject: e, path: t }),
      (la = this));
  }
  unregister() {
    la = this.context.parent;
  }
  makeInput() {
    return new fa(this, 0);
  }
  makeOutput(e) {
    let t;
    try {
      t = Xi.devaluate(e.value, void 0, this, e);
    } finally {
      e.dispose();
    }
    return (
      this.instructions.push(t),
      this.context.parent
        ? (this.context.parent.instructions.push([
            `remap`,
            this.context.subject,
            this.context.path,
            this.context.captures.map((e) => [`import`, e]),
            this.instructions,
          ]),
          new fa(this.context.parent, this.context.parent.instructions.length))
        : this.context.subject.map(
            this.context.path,
            this.context.captures,
            this.instructions,
          )
    );
  }
  pushCall(e, t, n) {
    let r = Xi.devaluate(n.value, void 0, this, n);
    r = r[0];
    let i = this.capture(e.dup());
    return (
      this.instructions.push([`pipeline`, i, t, r]),
      new fa(this, this.instructions.length)
    );
  }
  pushGet(e, t) {
    let n = this.capture(e.dup());
    return (
      this.instructions.push([`pipeline`, n, t]),
      new fa(this, this.instructions.length)
    );
  }
  capture(e) {
    if (e instanceof fa && e.mapper === this) return e.idx;
    let t = this.captureMap.get(e);
    if (t === void 0) {
      if (this.context.parent) {
        let t = this.context.parent.capture(e);
        this.context.captures.push(t);
      } else this.context.captures.push(e);
      ((t = -this.context.captures.length), this.captureMap.set(e, t));
    }
    return t;
  }
  exportStub(e) {
    throw Error(
      `Can't construct an RpcTarget or RPC callback inside a mapper function. Try creating a new RpcStub outside the callback first, then using it inside the callback.`,
    );
  }
  exportPromise(e) {
    return this.exportStub(e);
  }
  getImport(e) {
    return this.capture(e);
  }
  unexport(e) {}
  createPipe(e) {
    throw Error(`Cannot send ReadableStream inside a mapper function.`);
  }
  onSendError(e) {}
};
yi.sendMap = (e, t, n) => {
  let r = new ua(e, t),
    i;
  try {
    i = Y.fromAppReturn(
      wi(r.pushCall.bind(r), () => n(new J(r.makeInput(), []))),
    );
  } finally {
    r.unregister();
  }
  if (i instanceof Promise)
    throw (i.catch((e) => {}), Error(`RPC map() callbacks cannot be async.`));
  return new J(r.makeOutput(i), []);
};
function da() {
  throw Error(
    `Attempted to use an abstract placeholder from a mapper function. Please make sure your map function has no side effects.`,
  );
}
var fa = class extends xi {
    mapper;
    idx;
    constructor(e, t) {
      (super(), (this.mapper = e), (this.idx = t));
    }
    dup() {
      return this;
    }
    dispose() {}
    get(e) {
      if (e.length == 0) return this;
      if (la) return la.pushGet(this, e);
      da();
    }
    call(e, t) {
      da();
    }
    map(e, t, n) {
      da();
    }
    pull() {
      da();
    }
    ignoreUnhandledRejections() {}
    onBroken(e) {
      da();
    }
  },
  pa = class {
    captures;
    variables;
    constructor(e, t) {
      ((this.captures = e), (this.variables = [t]));
    }
    dispose() {
      for (let e of this.variables) e.dispose();
    }
    apply(e) {
      try {
        if (e.length < 1) throw Error(`Invalid empty mapper function.`);
        for (let t of e.slice(0, -1)) {
          let e = new $i(this).evaluateCopy(t);
          if (e.value instanceof Di) {
            let t = Ai(e.value);
            if (t) {
              this.variables.push(t);
              continue;
            }
          }
          this.variables.push(new X(e));
        }
        return new $i(this).evaluateCopy(e[e.length - 1]);
      } finally {
        for (let e of this.variables) e.dispose();
      }
    }
    importStub(e) {
      throw Error(`A mapper function cannot refer to exports.`);
    }
    importPromise(e) {
      return this.importStub(e);
    }
    getExport(e) {
      return e < 0 ? this.captures[-e - 1] : this.variables[e];
    }
    getPipeReadable(e) {
      throw Error(`A mapper function cannot use pipe readables.`);
    }
    getLimits() {
      return zi;
    }
  };
function ma(e, t, n, r, i) {
  let a = new pa(r, new X(Y.deepCopyFrom(e, t, n)));
  try {
    return a.apply(i);
  } finally {
    a.dispose();
  }
}
yi.applyMap = (e, t, n, r, i) => {
  try {
    let a;
    if (e instanceof J) throw Error(`applyMap() can't be called on RpcPromise`);
    if (e instanceof Array) {
      let t = [];
      try {
        for (let a of e) t.push(ma(a, e, n, r, i));
      } catch (e) {
        for (let e of t) e.dispose();
        throw e;
      }
      a = Y.fromArray(t);
    } else a = e == null ? Y.fromAppReturn(e) : ma(e, t, n, r, i);
    return new X(a);
  } finally {
    for (let e of r) e.dispose();
  }
};
var ha = class e extends xi {
  state;
  static create(t) {
    return new e({ refcount: 1, writer: t.getWriter(), closed: !1 });
  }
  constructor(e, t) {
    (super(), (this.state = e), t && ++e.refcount);
  }
  getState() {
    if (this.state) return this.state;
    throw Error(
      `Attempted to use a WritableStreamStubHook after it was disposed.`,
    );
  }
  call(e, t) {
    try {
      let n = this.getState();
      if (e.length !== 1 || typeof e[0] != `string`)
        throw Error(`WritableStream stub only supports direct method calls`);
      let r = e[0];
      if (r !== `write` && r !== `close` && r !== `abort`)
        throw (t.dispose(), Error(`Unknown WritableStream method: ${r}`));
      return (
        (r === `close` || r === `abort`) && (n.closed = !0),
        new Ri(
          (r === `write`
            ? t.deliverStreamWrite(n.writer)
            : t.deliverCall(n.writer[r], n.writer)
          ).then((e) => new X(e)),
        )
      );
    } catch (e) {
      return new q(e);
    }
  }
  map(e, t, n) {
    for (let e of t) e.dispose();
    return new q(Error(`Cannot use map() on a WritableStream`));
  }
  get(e) {
    return new q(Error(`Cannot access properties on a WritableStream stub`));
  }
  dup() {
    return new e(this.getState(), this);
  }
  pull() {
    return Promise.reject(Error(`Cannot pull a WritableStream stub`));
  }
  ignoreUnhandledRejections() {}
  dispose() {
    let e = this.state;
    ((this.state = void 0),
      e &&
        --e.refcount === 0 &&
        (e.closed ||
          e.writer
            .abort(
              Error(
                `WritableStream RPC stub was disposed without calling close()`,
              ),
            )
            .catch(() => {}),
        e.writer.releaseLock()));
  }
  onBroken(e) {}
};
const ga = 1.25;
var _a = class {
  now;
  window = 262144;
  bytesInFlight = 0;
  inStartupPhase = !0;
  delivered = 0;
  deliveredTime = 0;
  firstAckTime = 0;
  firstAckDelivered = 0;
  minRtt = 1 / 0;
  roundsWithoutIncrease = 0;
  lastRoundWindow = 0;
  roundStartTime = 0;
  constructor(e) {
    this.now = e;
  }
  onSend(e) {
    this.bytesInFlight += e;
    let t = {
      sentTime: this.now(),
      size: e,
      deliveredAtSend: this.delivered,
      deliveredTimeAtSend: this.deliveredTime,
      windowAtSend: this.window,
      windowFullAtSend: this.bytesInFlight >= this.window,
    };
    return { token: t, shouldBlock: t.windowFullAtSend };
  }
  onError(e) {
    this.bytesInFlight -= e.size;
  }
  onAck(e) {
    let t = this.now();
    ((this.delivered += e.size),
      (this.deliveredTime = t),
      (this.bytesInFlight -= e.size));
    let n = t - e.sentTime;
    if (((this.minRtt = Math.min(this.minRtt, n)), this.firstAckTime === 0))
      ((this.firstAckTime = t), (this.firstAckDelivered = this.delivered));
    else {
      let n, r;
      e.deliveredTimeAtSend === 0
        ? ((n = this.firstAckTime), (r = this.firstAckDelivered))
        : ((n = e.deliveredTimeAtSend), (r = e.deliveredAtSend));
      let i = t - n,
        a = (this.delivered - r) / i,
        o = this.inStartupPhase ? 2 : ga,
        s = a * this.minRtt * o;
      ((s = Math.min(s, e.windowAtSend * o)),
        (s = e.windowFullAtSend
          ? Math.max(s, e.windowAtSend * 0.9)
          : Math.max(s, this.window)),
        (this.window = Math.max(Math.min(s, 1073741824), 65536)),
        this.inStartupPhase &&
          e.sentTime >= this.roundStartTime &&
          (this.window > this.lastRoundWindow * ga
            ? (this.roundsWithoutIncrease = 0)
            : ++this.roundsWithoutIncrease >= 3 && (this.inStartupPhase = !1),
          (this.roundStartTime = t),
          (this.lastRoundWindow = this.window)));
    }
    return this.bytesInFlight < this.window;
  }
};
function va(e) {
  let t,
    n = !1,
    r = new _a(() => performance.now()),
    i,
    a,
    o = () => {
      n || ((n = !0), e.dispose());
    };
  return new WritableStream({
    write(n, s) {
      if (t !== void 0) throw t;
      let c = Y.fromAppParams([n]),
        { promise: l, size: u } = e.stream([`write`], c);
      if (u === void 0)
        return l.catch((e) => {
          throw (t === void 0 && (t = e), e);
        });
      {
        let { token: e, shouldBlock: n } = r.onSend(u);
        if (
          (l.then(
            () => {
              r.onAck(e) && i && (i(), (i = void 0), (a = void 0));
            },
            (n) => {
              (r.onError(e),
                t === void 0 && ((t = n), s.error(n), o()),
                (a &&= (a(n), (i = void 0), void 0)));
            },
          ),
          n)
        )
          return new Promise((e, t) => {
            ((i = e), (a = t));
          });
      }
    },
    async close() {
      if (t !== void 0) throw (o(), t);
      let { promise: n } = e.stream([`close`], Y.fromAppParams([]));
      try {
        await n;
      } catch (e) {
        throw t ?? e;
      } finally {
        o();
      }
    },
    abort(n) {
      if (t !== void 0) return;
      ((t = n ?? Error(`WritableStream was aborted`)),
        (a &&= (a(t), (i = void 0), void 0)));
      let { promise: r } = e.stream([`abort`], Y.fromAppParams([n]));
      r.then(
        () => o(),
        () => o(),
      );
    },
  });
}
var ya = class e extends xi {
  state;
  static create(t) {
    return new e({ refcount: 1, stream: t, canceled: !1 });
  }
  constructor(e, t) {
    (super(), (this.state = e), t && ++e.refcount);
  }
  call(e, t) {
    return (
      t.dispose(),
      new q(Error(`Cannot call methods on a ReadableStream stub`))
    );
  }
  map(e, t, n) {
    for (let e of t) e.dispose();
    return new q(Error(`Cannot use map() on a ReadableStream`));
  }
  get(e) {
    return new q(Error(`Cannot access properties on a ReadableStream stub`));
  }
  dup() {
    let t = this.state;
    if (!t)
      throw Error(
        `Attempted to dup a ReadableStreamStubHook after it was disposed.`,
      );
    return new e(t, this);
  }
  pull() {
    return Promise.reject(Error(`Cannot pull a ReadableStream stub`));
  }
  ignoreUnhandledRejections() {}
  dispose() {
    let e = this.state;
    ((this.state = void 0),
      e &&
        --e.refcount === 0 &&
        (e.canceled ||
          ((e.canceled = !0),
          e.stream.locked ||
            e.stream
              .cancel(
                Error(
                  `ReadableStream RPC stub was disposed without being consumed`,
                ),
              )
              .catch(() => {}))));
  }
  onBroken(e) {}
};
((K.createWritableStreamHook = ha.create),
  (K.createWritableStreamFromHook = va),
  (K.createReadableStreamHook = ya.create));
const ba = mi;
let xa = sa;
var Sa = c(
  o((e, t) => {
    ((n, r) => {
      typeof e == `object` && t !== void 0
        ? (t.exports = r())
        : typeof define == `function` && define.amd
          ? define(r)
          : ((n = typeof globalThis < `u` ? globalThis : n || self).Dexie =
              r());
    })(e, function () {
      var e = function (t, n) {
          return (e =
            Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array
              ? function (e, t) {
                  e.__proto__ = t;
                }
              : function (e, t) {
                  for (var n in t)
                    Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
                }))(t, n);
        },
        t = function () {
          return (t =
            Object.assign ||
            function (e) {
              for (var t, n = 1, r = arguments.length; n < r; n++)
                for (var i in (t = arguments[n]))
                  Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
              return e;
            }).apply(this, arguments);
        };
      function n(e, t, n) {
        if (n || arguments.length === 2)
          for (var r, i = 0, a = t.length; i < a; i++)
            (!r && i in t) ||
              ((r ||= Array.prototype.slice.call(t, 0, i))[i] = t[i]);
        return e.concat(r || Array.prototype.slice.call(t));
      }
      var r =
          typeof globalThis < `u`
            ? globalThis
            : typeof self < `u`
              ? self
              : typeof window < `u`
                ? window
                : global,
        i = Object.keys,
        a = Array.isArray;
      function o(e, t) {
        return (
          typeof t == `object` &&
            i(t).forEach(function (n) {
              e[n] = t[n];
            }),
          e
        );
      }
      typeof Promise > `u` || r.Promise || (r.Promise = Promise);
      var s = Object.getPrototypeOf,
        c = {}.hasOwnProperty;
      function l(e, t) {
        return c.call(e, t);
      }
      function u(e, t) {
        (typeof t == `function` && (t = t(s(e))),
          (typeof Reflect > `u` ? i : Reflect.ownKeys)(t).forEach(function (n) {
            f(e, n, t[n]);
          }));
      }
      var d = Object.defineProperty;
      function f(e, t, n, r) {
        d(
          e,
          t,
          o(
            n && l(n, `get`) && typeof n.get == `function`
              ? { get: n.get, set: n.set, configurable: !0 }
              : { value: n, configurable: !0, writable: !0 },
            r,
          ),
        );
      }
      function p(e) {
        return {
          from: function (t) {
            return (
              (e.prototype = Object.create(t.prototype)),
              f(e.prototype, `constructor`, e),
              { extend: u.bind(null, e.prototype) }
            );
          },
        };
      }
      var m = Object.getOwnPropertyDescriptor,
        h = [].slice;
      function g(e, t, n) {
        return h.call(e, t, n);
      }
      function _(e, t) {
        return t(e);
      }
      function v(e) {
        if (!e) throw Error(`Assertion Failed`);
      }
      function y(e) {
        r.setImmediate ? setImmediate(e) : setTimeout(e, 0);
      }
      function b(e, t) {
        if (typeof t == `string` && l(e, t)) return e[t];
        if (!t) return e;
        if (typeof t != `string`) {
          for (var n = [], r = 0, i = t.length; r < i; ++r) {
            var a = b(e, t[r]);
            n.push(a);
          }
          return n;
        }
        var o,
          s = t.indexOf(`.`);
        return s === -1 || (o = e[t.substr(0, s)]) == null
          ? void 0
          : b(o, t.substr(s + 1));
      }
      function x(e, t, n) {
        if (
          e &&
          t !== void 0 &&
          !(`isFrozen` in Object && Object.isFrozen(e))
        ) {
          if (typeof t != `string` && `length` in t) {
            v(typeof n != `string` && `length` in n);
            for (var r = 0, i = t.length; r < i; ++r) x(e, t[r], n[r]);
          } else {
            var o = t.indexOf(`.`);
            if (o !== -1) {
              var s = t.substr(0, o),
                o = t.substr(o + 1);
              if (o === ``)
                n === void 0
                  ? a(e) && !isNaN(parseInt(s))
                    ? e.splice(s, 1)
                    : delete e[s]
                  : (e[s] = n);
              else {
                var c = e[s];
                if (!c || !l(e, s)) {
                  if (n === void 0) return;
                  c = e[s] = {};
                }
                x(c, o, n);
              }
            } else
              n === void 0
                ? a(e) && !isNaN(parseInt(t))
                  ? e.splice(t, 1)
                  : delete e[t]
                : (e[t] = n);
          }
        }
      }
      function S(e) {
        var t,
          n = {};
        for (t in e) l(e, t) && (n[t] = e[t]);
        return n;
      }
      var C = [].concat;
      function ee(e) {
        return C.apply([], e);
      }
      var te =
          `BigUint64Array,BigInt64Array,Array,Boolean,String,Date,RegExp,Blob,File,FileList,FileSystemFileHandle,FileSystemDirectoryHandle,ArrayBuffer,DataView,Uint8ClampedArray,ImageBitmap,ImageData,Map,Set,CryptoKey`
            .split(`,`)
            .concat(
              ee(
                [8, 16, 32, 64].map(function (e) {
                  return [`Int`, `Uint`, `Float`].map(function (t) {
                    return t + e + `Array`;
                  });
                }),
              ),
            )
            .filter(function (e) {
              return r[e];
            }),
        ne = new Set(
          te.map(function (e) {
            return r[e];
          }),
        ),
        re = null;
      function ie(e) {
        return (
          (re = new WeakMap()),
          (e = (function e(t) {
            if (!t || typeof t != `object`) return t;
            var n = re.get(t);
            if (n) return n;
            if (a(t)) {
              ((n = []), re.set(t, n));
              for (var r = 0, i = t.length; r < i; ++r) n.push(e(t[r]));
            } else if (ne.has(t.constructor)) n = t;
            else {
              var o,
                c = s(t);
              for (o in ((n = c === Object.prototype ? {} : Object.create(c)),
              re.set(t, n),
              t))
                l(t, o) && (n[o] = e(t[o]));
            }
            return n;
          })(e)),
          (re = null),
          e
        );
      }
      var ae = {}.toString;
      function oe(e) {
        return ae.call(e).slice(8, -1);
      }
      var se = typeof Symbol < `u` ? Symbol.iterator : `@@iterator`,
        ce =
          typeof se == `symbol`
            ? function (e) {
                var t;
                return e != null && (t = e[se]) && t.apply(e);
              }
            : function () {
                return null;
              };
      function le(e, t) {
        ((t = e.indexOf(t)), 0 <= t && e.splice(t, 1));
      }
      var w = {};
      function T(e) {
        var t, n, r, i;
        if (arguments.length === 1) {
          if (a(e)) return e.slice();
          if (this === w && typeof e == `string`) return [e];
          if ((i = ce(e))) for (n = []; !(r = i.next()).done; ) n.push(r.value);
          else {
            if (e == null || typeof (t = e.length) != `number`) return [e];
            for (n = Array(t); t--; ) n[t] = e[t];
          }
        } else
          for (t = arguments.length, n = Array(t); t--; ) n[t] = arguments[t];
        return n;
      }
      var ue =
          typeof Symbol < `u`
            ? function (e) {
                return e[Symbol.toStringTag] === `AsyncFunction`;
              }
            : function () {
                return !1;
              },
        te = [
          `Unknown`,
          `Constraint`,
          `Data`,
          `TransactionInactive`,
          `ReadOnly`,
          `Version`,
          `NotFound`,
          `InvalidState`,
          `InvalidAccess`,
          `Abort`,
          `Timeout`,
          `QuotaExceeded`,
          `Syntax`,
          `DataClone`,
        ],
        E = [
          `Modify`,
          `Bulk`,
          `OpenFailed`,
          `VersionChange`,
          `Schema`,
          `Upgrade`,
          `InvalidTable`,
          `MissingAPI`,
          `NoSuchDatabase`,
          `InvalidArgument`,
          `SubTransaction`,
          `Unsupported`,
          `Internal`,
          `DatabaseClosed`,
          `PrematureCommit`,
          `ForeignAwait`,
        ].concat(te),
        de = {
          VersionChanged: `Database version changed by other database connection`,
          DatabaseClosed: `Database has been closed`,
          Abort: `Transaction aborted`,
          TransactionInactive: `Transaction has already completed or failed`,
          MissingAPI: `IndexedDB API missing. Please visit https://tinyurl.com/y2uuvskb`,
        };
      function fe(e, t) {
        ((this.name = e), (this.message = t));
      }
      function pe(e, t) {
        return (
          e +
          `. Errors: ` +
          Object.keys(t)
            .map(function (e) {
              return t[e].toString();
            })
            .filter(function (e, t, n) {
              return n.indexOf(e) === t;
            }).join(`
`)
        );
      }
      function me(e, t, n, r) {
        ((this.failures = t),
          (this.failedKeys = r),
          (this.successCount = n),
          (this.message = pe(e, t)));
      }
      function he(e, t) {
        ((this.name = `BulkError`),
          (this.failures = Object.keys(t).map(function (e) {
            return t[e];
          })),
          (this.failuresByPos = t),
          (this.message = pe(e, this.failures)));
      }
      (p(fe)
        .from(Error)
        .extend({
          toString: function () {
            return this.name + `: ` + this.message;
          },
        }),
        p(me).from(fe),
        p(he).from(fe));
      var ge = E.reduce(function (e, t) {
          return ((e[t] = t + `Error`), e);
        }, {}),
        _e = fe,
        D = E.reduce(function (e, t) {
          var n = t + `Error`;
          function r(e, r) {
            ((this.name = n),
              e
                ? typeof e == `string`
                  ? ((this.message = `${e}${
                      r
                        ? `
 ` + r
                        : ``
                    }`),
                    (this.inner = r || null))
                  : typeof e == `object` &&
                    ((this.message = `${e.name} ${e.message}`),
                    (this.inner = e))
                : ((this.message = de[t] || n), (this.inner = null)));
          }
          return (p(r).from(_e), (e[t] = r), e);
        }, {}),
        ve =
          ((D.Syntax = SyntaxError),
          (D.Type = TypeError),
          (D.Range = RangeError),
          te.reduce(function (e, t) {
            return ((e[t + `Error`] = D[t]), e);
          }, {}));
      te = E.reduce(function (e, t) {
        return (
          [`Syntax`, `Type`, `Range`].indexOf(t) === -1 &&
            (e[t + `Error`] = D[t]),
          e
        );
      }, {});
      function O() {}
      function ye(e) {
        return e;
      }
      function be(e, t) {
        return e == null || e === ye
          ? t
          : function (n) {
              return t(e(n));
            };
      }
      function xe(e, t) {
        return function () {
          (e.apply(this, arguments), t.apply(this, arguments));
        };
      }
      function Se(e, t) {
        return e === O
          ? t
          : function () {
              var n = e.apply(this, arguments),
                r = (n !== void 0 && (arguments[0] = n), this.onsuccess),
                i = this.onerror,
                a =
                  ((this.onsuccess = null),
                  (this.onerror = null),
                  t.apply(this, arguments));
              return (
                r &&
                  (this.onsuccess = this.onsuccess ? xe(r, this.onsuccess) : r),
                i && (this.onerror = this.onerror ? xe(i, this.onerror) : i),
                a === void 0 ? n : a
              );
            };
      }
      function Ce(e, t) {
        return e === O
          ? t
          : function () {
              e.apply(this, arguments);
              var n = this.onsuccess,
                r = this.onerror;
              ((this.onsuccess = this.onerror = null),
                t.apply(this, arguments),
                n &&
                  (this.onsuccess = this.onsuccess ? xe(n, this.onsuccess) : n),
                r && (this.onerror = this.onerror ? xe(r, this.onerror) : r));
            };
      }
      function we(e, t) {
        return e === O
          ? t
          : function (n) {
              var r = e.apply(this, arguments),
                n = (o(n, r), this.onsuccess),
                i = this.onerror,
                a =
                  ((this.onsuccess = null),
                  (this.onerror = null),
                  t.apply(this, arguments));
              return (
                n &&
                  (this.onsuccess = this.onsuccess ? xe(n, this.onsuccess) : n),
                i && (this.onerror = this.onerror ? xe(i, this.onerror) : i),
                r === void 0 ? (a === void 0 ? void 0 : a) : o(r, a)
              );
            };
      }
      function Te(e, t) {
        return e === O
          ? t
          : function () {
              return (
                !1 !== t.apply(this, arguments) && e.apply(this, arguments)
              );
            };
      }
      function Ee(e, t) {
        return e === O
          ? t
          : function () {
              var n = e.apply(this, arguments);
              if (n && typeof n.then == `function`) {
                for (var r = this, i = arguments.length, a = Array(i); i--; )
                  a[i] = arguments[i];
                return n.then(function () {
                  return t.apply(r, a);
                });
              }
              return t.apply(this, arguments);
            };
      }
      ((te.ModifyError = me), (te.DexieError = fe), (te.BulkError = he));
      var De =
        typeof location < `u` &&
        /^(http|https):\/\/(localhost|127\.0\.0\.1)/.test(location.href);
      function Oe(e) {
        De = e;
      }
      var ke = {},
        Ae = 100,
        je =
          typeof Promise > `u`
            ? []
            : ((E = Promise.resolve()),
              typeof crypto < `u` && crypto.subtle
                ? [
                    (je = crypto.subtle.digest(`SHA-512`, new Uint8Array([0]))),
                    s(je),
                    E,
                  ]
                : [E, s(E), E]),
        E = je[0],
        Me = je[1],
        Me = Me && Me.then,
        Ne = E && E.constructor,
        Pe = !!je[2],
        Fe = function (e, t) {
          (He.push([e, t]), (Le &&= (queueMicrotask(Ze), !1)));
        },
        Ie = !0,
        Le = !0,
        Re = [],
        ze = [],
        Be = ye,
        Ve = {
          id: `global`,
          global: !0,
          ref: 0,
          unhandleds: [],
          onunhandled: O,
          pgp: !1,
          env: {},
          finalize: O,
        },
        k = Ve,
        He = [],
        Ue = 0,
        We = [];
      function A(e) {
        if (typeof this != `object`)
          throw TypeError(`Promises must be constructed via new`);
        ((this._listeners = []), (this._lib = !1));
        var t = (this._PSD = k);
        if (typeof e != `function`) {
          if (e !== ke) throw TypeError(`Not a function`);
          ((this._state = arguments[1]),
            (this._value = arguments[2]),
            !1 === this._state && qe(this, this._value));
        } else
          ((this._state = null),
            (this._value = null),
            ++t.ref,
            (function e(t, n) {
              try {
                n(
                  function (n) {
                    if (t._state === null) {
                      if (n === t)
                        throw TypeError(
                          `A promise cannot be resolved with itself.`,
                        );
                      var r = t._lib && Qe();
                      (n && typeof n.then == `function`
                        ? e(t, function (e, t) {
                            n instanceof A ? n._then(e, t) : n.then(e, t);
                          })
                        : ((t._state = !0), (t._value = n), Je(t)),
                        r && $e());
                    }
                  },
                  qe.bind(null, t),
                );
              } catch (e) {
                qe(t, e);
              }
            })(this, e));
      }
      var Ge = {
        get: function () {
          var e = k,
            t = at;
          function n(n, r) {
            var i = this,
              a = !e.global && (e !== k || t !== at),
              o = a && !lt(),
              s = new A(function (t, s) {
                Ye(i, new Ke(mt(n, e, a, o), mt(r, e, a, o), t, s, e));
              });
            return (
              this._consoleTask && (s._consoleTask = this._consoleTask),
              s
            );
          }
          return ((n.prototype = ke), n);
        },
        set: function (e) {
          f(
            this,
            `then`,
            e && e.prototype === ke
              ? Ge
              : {
                  get: function () {
                    return e;
                  },
                  set: Ge.set,
                },
          );
        },
      };
      function Ke(e, t, n, r, i) {
        ((this.onFulfilled = typeof e == `function` ? e : null),
          (this.onRejected = typeof t == `function` ? t : null),
          (this.resolve = n),
          (this.reject = r),
          (this.psd = i));
      }
      function qe(e, t) {
        var n, r;
        (ze.push(t),
          e._state === null &&
            ((n = e._lib && Qe()),
            (t = Be(t)),
            (e._state = !1),
            (e._value = t),
            (r = e),
            Re.some(function (e) {
              return e._value === r._value;
            }) || Re.push(r),
            Je(e),
            n) &&
            $e());
      }
      function Je(e) {
        var t = e._listeners;
        e._listeners = [];
        for (var n = 0, r = t.length; n < r; ++n) Ye(e, t[n]);
        var i = e._PSD;
        (--i.ref || i.finalize(),
          Ue === 0 &&
            (++Ue,
            Fe(function () {
              --Ue == 0 && et();
            }, [])));
      }
      function Ye(e, t) {
        if (e._state === null) e._listeners.push(t);
        else {
          var n = e._state ? t.onFulfilled : t.onRejected;
          if (n === null) return (e._state ? t.resolve : t.reject)(e._value);
          (++t.psd.ref, ++Ue, Fe(Xe, [n, e, t]));
        }
      }
      function Xe(e, t, n) {
        try {
          var r,
            i = t._value;
          (!t._state && ze.length && (ze = []),
            (r =
              De && t._consoleTask
                ? t._consoleTask.run(function () {
                    return e(i);
                  })
                : e(i)),
            t._state ||
              ze.indexOf(i) !== -1 ||
              ((e) => {
                for (var t = Re.length; t; )
                  if (Re[--t]._value === e._value) return Re.splice(t, 1);
              })(t),
            n.resolve(r));
        } catch (e) {
          n.reject(e);
        } finally {
          (--Ue == 0 && et(), --n.psd.ref || n.psd.finalize());
        }
      }
      function Ze() {
        N(Ve, function () {
          Qe() && $e();
        });
      }
      function Qe() {
        var e = Ie;
        return ((Le = Ie = !1), e);
      }
      function $e() {
        var e, t, n;
        do
          for (; 0 < He.length; )
            for (e = He, He = [], n = e.length, t = 0; t < n; ++t) {
              var r = e[t];
              r[0].apply(null, r[1]);
            }
        while (0 < He.length);
        Le = Ie = !0;
      }
      function et() {
        for (
          var e = Re,
            t =
              ((Re = []),
              e.forEach(function (e) {
                e._PSD.onunhandled.call(null, e._value, e);
              }),
              We.slice(0)),
            n = t.length;
          n;

        )
          t[--n]();
      }
      function tt(e) {
        return new A(ke, !1, e);
      }
      function j(e, t) {
        var n = k;
        return function () {
          var r = Qe(),
            i = k;
          try {
            return (ft(n, !0), e.apply(this, arguments));
          } catch (e) {
            t && t(e);
          } finally {
            (ft(i, !1), r && $e());
          }
        };
      }
      (u(A.prototype, {
        then: Ge,
        _then: function (e, t) {
          Ye(this, new Ke(null, null, e, t, k));
        },
        catch: function (e) {
          var t, n;
          return arguments.length === 1
            ? this.then(null, e)
            : ((t = e),
              (n = arguments[1]),
              typeof t == `function`
                ? this.then(null, function (e) {
                    return (e instanceof t ? n : tt)(e);
                  })
                : this.then(null, function (e) {
                    return (e && e.name === t ? n : tt)(e);
                  }));
        },
        finally: function (e) {
          return this.then(
            function (t) {
              return A.resolve(e()).then(function () {
                return t;
              });
            },
            function (t) {
              return A.resolve(e()).then(function () {
                return tt(t);
              });
            },
          );
        },
        timeout: function (e, t) {
          var n = this;
          return e < 1 / 0
            ? new A(function (r, i) {
                var a = setTimeout(function () {
                  return i(new D.Timeout(t));
                }, e);
                n.then(r, i).finally(clearTimeout.bind(null, a));
              })
            : this;
        },
      }),
        typeof Symbol < `u` &&
          Symbol.toStringTag &&
          f(A.prototype, Symbol.toStringTag, `Dexie.Promise`),
        (Ve.env = pt()),
        u(A, {
          all: function () {
            var e = T.apply(null, arguments).map(ut);
            return new A(function (t, n) {
              e.length === 0 && t([]);
              var r = e.length;
              e.forEach(function (i, a) {
                return A.resolve(i).then(function (n) {
                  ((e[a] = n), --r || t(e));
                }, n);
              });
            });
          },
          resolve: function (e) {
            return e instanceof A
              ? e
              : e && typeof e.then == `function`
                ? new A(function (t, n) {
                    e.then(t, n);
                  })
                : new A(ke, !0, e);
          },
          reject: tt,
          race: function () {
            var e = T.apply(null, arguments).map(ut);
            return new A(function (t, n) {
              e.map(function (e) {
                return A.resolve(e).then(t, n);
              });
            });
          },
          PSD: {
            get: function () {
              return k;
            },
            set: function (e) {
              return (k = e);
            },
          },
          totalEchoes: {
            get: function () {
              return at;
            },
          },
          newPSD: st,
          usePSD: N,
          scheduler: {
            get: function () {
              return Fe;
            },
            set: function (e) {
              Fe = e;
            },
          },
          rejectionMapper: {
            get: function () {
              return Be;
            },
            set: function (e) {
              Be = e;
            },
          },
          follow: function (e, t) {
            return new A(function (n, r) {
              return st(
                function (t, n) {
                  var r = k;
                  ((r.unhandleds = []),
                    (r.onunhandled = n),
                    (r.finalize = xe(function () {
                      var e,
                        r = this;
                      ((e = function () {
                        r.unhandleds.length === 0 ? t() : n(r.unhandleds[0]);
                      }),
                        We.push(function t() {
                          (e(), We.splice(We.indexOf(t), 1));
                        }),
                        ++Ue,
                        Fe(function () {
                          --Ue == 0 && et();
                        }, []));
                    }, r.finalize)),
                    e());
                },
                t,
                n,
                r,
              );
            });
          },
        }),
        Ne &&
          (Ne.allSettled &&
            f(A, `allSettled`, function () {
              var e = T.apply(null, arguments).map(ut);
              return new A(function (t) {
                e.length === 0 && t([]);
                var n = e.length,
                  r = Array(n);
                e.forEach(function (e, i) {
                  return A.resolve(e)
                    .then(
                      function (e) {
                        return (r[i] = { status: `fulfilled`, value: e });
                      },
                      function (e) {
                        return (r[i] = { status: `rejected`, reason: e });
                      },
                    )
                    .then(function () {
                      return --n || t(r);
                    });
                });
              });
            }),
          Ne.any &&
            typeof AggregateError < `u` &&
            f(A, `any`, function () {
              var e = T.apply(null, arguments).map(ut);
              return new A(function (t, n) {
                e.length === 0 && n(AggregateError([]));
                var r = e.length,
                  i = Array(r);
                e.forEach(function (e, a) {
                  return A.resolve(e).then(
                    function (e) {
                      return t(e);
                    },
                    function (e) {
                      ((i[a] = e), --r || n(AggregateError(i)));
                    },
                  );
                });
              });
            }),
          Ne.withResolvers) &&
          (A.withResolvers = Ne.withResolvers));
      var M = { awaits: 0, echoes: 0, id: 0 },
        nt = 0,
        rt = [],
        it = 0,
        at = 0,
        ot = 0;
      function st(e, t, n, r) {
        var i = k,
          a = Object.create(i),
          t =
            ((a.parent = i),
            (a.ref = 0),
            (a.global = !1),
            (a.id = ++ot),
            Ve.env,
            (a.env = Pe
              ? {
                  Promise: A,
                  PromiseProp: { value: A, configurable: !0, writable: !0 },
                  all: A.all,
                  race: A.race,
                  allSettled: A.allSettled,
                  any: A.any,
                  resolve: A.resolve,
                  reject: A.reject,
                }
              : {}),
            t && o(a, t),
            ++i.ref,
            (a.finalize = function () {
              --this.parent.ref || this.parent.finalize();
            }),
            N(a, e, n, r));
        return (a.ref === 0 && a.finalize(), t);
      }
      function ct() {
        return ((M.id ||= ++nt), ++M.awaits, (M.echoes += Ae), M.id);
      }
      function lt() {
        return (
          !!M.awaits &&
          (--M.awaits == 0 && (M.id = 0), (M.echoes = M.awaits * Ae), !0)
        );
      }
      function ut(e) {
        return M.echoes && e && e.constructor === Ne
          ? (ct(),
            e.then(
              function (e) {
                return (lt(), e);
              },
              function (e) {
                return (lt(), P(e));
              },
            ))
          : e;
      }
      function dt() {
        var e = rt[rt.length - 1];
        (rt.pop(), ft(e, !1));
      }
      function ft(e, t) {
        var n,
          i,
          a = k;
        ((t ? !M.echoes || (it++ && e === k) : !it || (--it && e === k)) ||
          queueMicrotask(
            t
              ? function (e) {
                  (++at,
                    (M.echoes && --M.echoes != 0) ||
                      (M.echoes = M.awaits = M.id = 0),
                    rt.push(k),
                    ft(e, !0));
                }.bind(null, e)
              : dt,
          ),
          e !== k &&
            ((k = e), a === Ve && (Ve.env = pt()), Pe) &&
            ((n = Ve.env.Promise), (i = e.env), a.global || e.global) &&
            (Object.defineProperty(r, "Promise", i.PromiseProp),
            (n.all = i.all),
            (n.race = i.race),
            (n.resolve = i.resolve),
            (n.reject = i.reject),
            i.allSettled && (n.allSettled = i.allSettled),
            i.any) &&
            (n.any = i.any));
      }
      function pt() {
        var e = r.Promise;
        return Pe
          ? {
              Promise: e,
              PromiseProp: Object.getOwnPropertyDescriptor(r, `Promise`),
              all: e.all,
              race: e.race,
              allSettled: e.allSettled,
              any: e.any,
              resolve: e.resolve,
              reject: e.reject,
            }
          : {};
      }
      function N(e, t, n, r, i) {
        var a = k;
        try {
          return (ft(e, !0), t(n, r, i));
        } finally {
          ft(a, !1);
        }
      }
      function mt(e, t, n, r) {
        return typeof e == `function`
          ? function () {
              var i = k;
              (n && ct(), ft(t, !0));
              try {
                return e.apply(this, arguments);
              } finally {
                (ft(i, !1), r && queueMicrotask(lt));
              }
            }
          : e;
      }
      function ht(e) {
        Promise === Ne && M.echoes === 0
          ? it === 0
            ? e()
            : enqueueNativeMicroTask(e)
          : setTimeout(e, 0);
      }
      (`` + Me).indexOf(`[native code]`) === -1 && (ct = lt = O);
      var P = A.reject,
        gt = `￿`,
        _t = `Invalid key provided. Keys must be of type string, number, Date or Array<string | number | Date>.`,
        vt = `String expected.`,
        yt = `__dbnames`,
        bt = `readonly`,
        xt = `readwrite`;
      function St(e, t) {
        return e
          ? t
            ? function () {
                return e.apply(this, arguments) && t.apply(this, arguments);
              }
            : e
          : t;
      }
      var Ct = {
        type: 3,
        lower: -1 / 0,
        lowerOpen: !1,
        upper: [[]],
        upperOpen: !1,
      };
      function wt(e) {
        return typeof e != `string` || /\./.test(e)
          ? function (e) {
              return e;
            }
          : function (t) {
              return (t[e] === void 0 && e in t && delete (t = ie(t))[e], t);
            };
      }
      function Tt() {
        throw D.Type(
          `Entity instances must never be new:ed. Instances are generated by the framework bypassing the constructor.`,
        );
      }
      function F(e, t) {
        try {
          var n = Et(e),
            r = Et(t);
          if (n !== r)
            return n === `Array`
              ? 1
              : r === `Array`
                ? -1
                : n === `binary`
                  ? 1
                  : r === `binary`
                    ? -1
                    : n === `string`
                      ? 1
                      : r === `string`
                        ? -1
                        : n === `Date`
                          ? 1
                          : r === `Date`
                            ? -1
                            : NaN;
          switch (n) {
            case `number`:
            case `Date`:
            case `string`:
              return t < e ? 1 : e < t ? -1 : 0;
            case `binary`:
              for (
                var i = Dt(e),
                  a = Dt(t),
                  o = i.length,
                  s = a.length,
                  c = o < s ? o : s,
                  l = 0;
                l < c;
                ++l
              )
                if (i[l] !== a[l]) return i[l] < a[l] ? -1 : 1;
              return o === s ? 0 : o < s ? -1 : 1;
            case `Array`:
              for (
                var u = e,
                  d = t,
                  f = u.length,
                  p = d.length,
                  m = f < p ? f : p,
                  h = 0;
                h < m;
                ++h
              ) {
                var g = F(u[h], d[h]);
                if (g !== 0) return g;
              }
              return f === p ? 0 : f < p ? -1 : 1;
          }
        } catch {}
        return NaN;
      }
      function Et(e) {
        var t = typeof e;
        return t == `object` &&
          (ArrayBuffer.isView(e) || (t = oe(e)) === `ArrayBuffer`)
          ? `binary`
          : t;
      }
      function Dt(e) {
        return e instanceof Uint8Array
          ? e
          : ArrayBuffer.isView(e)
            ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength)
            : new Uint8Array(e);
      }
      function Ot(e, t, n) {
        var r = e.schema.yProps;
        return r
          ? (t &&
              0 < n.numFailures &&
              (t = t.filter(function (e, t) {
                return !n.failures[t];
              })),
            Promise.all(
              r.map(function (n) {
                return (
                  (n = n.updatesTable),
                  t
                    ? e.db.table(n).where(`k`).anyOf(t).delete()
                    : e.db.table(n).clear()
                );
              }),
            ).then(function () {
              return n;
            }))
          : n;
      }
      I.prototype.execute = function (e) {
        var t = this[`@@propmod`];
        if (t.add !== void 0) {
          var r = t.add;
          if (a(r)) return n(n([], a(e) ? e : [], !0), r, !0).sort();
          if (typeof r == `number`) return (Number(e) || 0) + r;
          if (typeof r == `bigint`)
            try {
              return BigInt(e) + r;
            } catch {
              return BigInt(0) + r;
            }
          throw TypeError(`Invalid term ${r}`);
        }
        if (t.remove !== void 0) {
          var i = t.remove;
          if (a(i))
            return a(e)
              ? e
                  .filter(function (e) {
                    return !i.includes(e);
                  })
                  .sort()
              : [];
          if (typeof i == `number`) return Number(e) - i;
          if (typeof i == `bigint`)
            try {
              return BigInt(e) - i;
            } catch {
              return BigInt(0) - i;
            }
          throw TypeError(`Invalid subtrahend ${i}`);
        }
        return (
          (r = (r = t.replacePrefix)?.[0]),
          r && typeof e == `string` && e.startsWith(r)
            ? t.replacePrefix[1] + e.substring(r.length)
            : e
        );
      };
      var kt = I;
      function I(e) {
        this[`@@propmod`] = e;
      }
      function At(e, t) {
        for (var n = i(t), r = n.length, a = !1, o = 0; o < r; ++o) {
          var s = n[o],
            c = t[s],
            l = b(e, s);
          c instanceof kt
            ? (x(e, s, c.execute(l)), (a = !0))
            : l !== c && (x(e, s, c), (a = !0));
        }
        return a;
      }
      ((R.prototype._trans = function (e, t, n) {
        var r = this._tx || k.trans,
          i = this.name,
          a =
            De &&
            typeof console < `u` &&
            console.createTask &&
            console.createTask(
              `Dexie: ${e === `readonly` ? `read` : `write`} ${this.name}`,
            );
        function o(e, n, r) {
          if (r.schema[i]) return t(r.idbtrans, r);
          throw new D.NotFound(`Table ` + i + ` not part of transaction`);
        }
        var s = Qe();
        try {
          var c =
            r && r.db._novip === this.db._novip
              ? r === k.trans
                ? r._promise(e, o, n)
                : st(
                    function () {
                      return r._promise(e, o, n);
                    },
                    { trans: r, transless: k.transless || k },
                  )
              : (function e(t, n, r, i) {
                  if (
                    t.idbdb &&
                    (t._state.openComplete || k.letThrough || t._vip)
                  ) {
                    var a = t._createTransaction(n, r, t._dbSchema);
                    try {
                      (a.create(), (t._state.PR1398_maxLoop = 3));
                    } catch (a) {
                      return a.name === ge.InvalidState &&
                        t.isOpen() &&
                        0 < --t._state.PR1398_maxLoop
                        ? (console.warn(`Dexie: Need to reopen db`),
                          t.close({ disableAutoOpen: !1 }),
                          t.open().then(function () {
                            return e(t, n, r, i);
                          }))
                        : P(a);
                    }
                    return a
                      ._promise(n, function (e, t) {
                        return st(function () {
                          return ((k.trans = a), i(e, t, a));
                        });
                      })
                      .then(function (e) {
                        if (n === `readwrite`)
                          try {
                            a.idbtrans.commit();
                          } catch {}
                        return n === `readonly`
                          ? e
                          : a._completion.then(function () {
                              return e;
                            });
                      });
                  }
                  if (t._state.openComplete)
                    return P(new D.DatabaseClosed(t._state.dbOpenError));
                  if (!t._state.isBeingOpened) {
                    if (!t._state.autoOpen) return P(new D.DatabaseClosed());
                    t.open().catch(O);
                  }
                  return t._state.dbReadyPromise.then(function () {
                    return e(t, n, r, i);
                  });
                })(this.db, e, [this.name], o);
          return (
            a &&
              ((c._consoleTask = a),
              (c = c.catch(function (e) {
                return (console.trace(e), P(e));
              }))),
            c
          );
        } finally {
          s && $e();
        }
      }),
        (R.prototype.get = function (e, t) {
          var n = this;
          return e && e.constructor === Object
            ? this.where(e).first(t)
            : e == null
              ? P(new D.Type(`Invalid argument to Table.get()`))
              : this._trans(`readonly`, function (t) {
                  return n.core.get({ trans: t, key: e }).then(function (e) {
                    return n.hook.reading.fire(e);
                  });
                }).then(t);
        }),
        (R.prototype.where = function (e) {
          if (typeof e == `string`) return new this.db.WhereClause(this, e);
          if (a(e)) return new this.db.WhereClause(this, `[${e.join(`+`)}]`);
          var t = i(e);
          if (t.length === 1) return this.where(t[0]).equals(e[t[0]]);
          var n = this.schema.indexes
            .concat(this.schema.primKey)
            .filter(function (e) {
              if (
                e.compound &&
                t.every(function (t) {
                  return 0 <= e.keyPath.indexOf(t);
                })
              ) {
                for (var n = 0; n < t.length; ++n)
                  if (t.indexOf(e.keyPath[n]) === -1) return !1;
                return !0;
              }
              return !1;
            })
            .sort(function (e, t) {
              return e.keyPath.length - t.keyPath.length;
            })[0];
          if (n && this.db._maxKey !== gt)
            return (
              (s = n.keyPath.slice(0, t.length)),
              this.where(s).equals(
                s.map(function (t) {
                  return e[t];
                }),
              )
            );
          !n &&
            De &&
            console.warn(
              `The query ${JSON.stringify(e)} on ${this.name} would benefit from a compound index [${t.join(`+`)}]`,
            );
          var r = this.schema.idxByName;
          function o(e, t) {
            return F(e, t) === 0;
          }
          var s = t.reduce(
              function (t, n) {
                var i = t[0],
                  t = t[1],
                  s = r[n],
                  c = e[n];
                return [
                  i || s,
                  i || !s
                    ? St(
                        t,
                        s && s.multi
                          ? function (e) {
                              return (
                                (e = b(e, n)),
                                a(e) &&
                                  e.some(function (e) {
                                    return o(c, e);
                                  })
                              );
                            }
                          : function (e) {
                              return o(c, b(e, n));
                            },
                      )
                    : t,
                ];
              },
              [null, null],
            ),
            c = s[0],
            s = s[1];
          return c
            ? this.where(c.name).equals(e[c.keyPath]).filter(s)
            : n
              ? this.filter(s)
              : this.where(t).equals(``);
        }),
        (R.prototype.filter = function (e) {
          return this.toCollection().and(e);
        }),
        (R.prototype.count = function (e) {
          return this.toCollection().count(e);
        }),
        (R.prototype.offset = function (e) {
          return this.toCollection().offset(e);
        }),
        (R.prototype.limit = function (e) {
          return this.toCollection().limit(e);
        }),
        (R.prototype.each = function (e) {
          return this.toCollection().each(e);
        }),
        (R.prototype.toArray = function (e) {
          return this.toCollection().toArray(e);
        }),
        (R.prototype.toCollection = function () {
          return new this.db.Collection(new this.db.WhereClause(this));
        }),
        (R.prototype.orderBy = function (e) {
          return new this.db.Collection(
            new this.db.WhereClause(this, a(e) ? `[${e.join(`+`)}]` : e),
          );
        }),
        (R.prototype.reverse = function () {
          return this.toCollection().reverse();
        }),
        (R.prototype.mapToClass = function (t) {
          for (
            var n = this.db,
              r = this.name,
              i =
                ((this.schema.mappedClass = t).prototype instanceof Tt &&
                  (t = ((t) => {
                    var i = s,
                      a = t;
                    if (typeof a != `function` && a !== null)
                      throw TypeError(
                        `Class extends value ` +
                          String(a) +
                          ` is not a constructor or null`,
                      );
                    function o() {
                      this.constructor = i;
                    }
                    function s() {
                      return (t !== null && t.apply(this, arguments)) || this;
                    }
                    return (
                      e(i, a),
                      (i.prototype =
                        a === null
                          ? Object.create(a)
                          : ((o.prototype = a.prototype), new o())),
                      Object.defineProperty(s.prototype, "db", {
                        get: function () {
                          return n;
                        },
                        enumerable: !1,
                        configurable: !0,
                      }),
                      (s.prototype.table = function () {
                        return r;
                      }),
                      s
                    );
                  })(t)),
                new Set()),
              a = t.prototype;
            a;
            a = s(a)
          )
            Object.getOwnPropertyNames(a).forEach(function (e) {
              return i.add(e);
            });
          function o(e) {
            if (!e) return e;
            var n,
              r = Object.create(t.prototype);
            for (n in e)
              if (!i.has(n))
                try {
                  r[n] = e[n];
                } catch {}
            return r;
          }
          return (
            this.schema.readHook &&
              this.hook.reading.unsubscribe(this.schema.readHook),
            (this.schema.readHook = o),
            this.hook(`reading`, o),
            t
          );
        }),
        (R.prototype.defineClass = function () {
          return this.mapToClass(function (e) {
            o(this, e);
          });
        }),
        (R.prototype.add = function (e, t) {
          var n = this,
            r = this.schema.primKey,
            i = r.auto,
            a = r.keyPath,
            o = e;
          return (
            a && i && (o = wt(a)(e)),
            this._trans(`readwrite`, function (e) {
              return n.core.mutate({
                trans: e,
                type: `add`,
                keys: t == null ? null : [t],
                values: [o],
              });
            })
              .then(function (e) {
                return e.numFailures ? A.reject(e.failures[0]) : e.lastResult;
              })
              .then(function (t) {
                if (a)
                  try {
                    x(e, a, t);
                  } catch {}
                return t;
              })
          );
        }),
        (R.prototype.upsert = function (e, t) {
          var n = this,
            r = this.schema.primKey.keyPath;
          return this._trans(`readwrite`, function (i) {
            return n.core.get({ trans: i, key: e }).then(function (a) {
              var o = a ?? {};
              return (
                At(o, t),
                r && x(o, r, e),
                n.core
                  .mutate({
                    trans: i,
                    type: `put`,
                    values: [o],
                    keys: [e],
                    upsert: !0,
                    updates: { keys: [e], changeSpecs: [t] },
                  })
                  .then(function (e) {
                    return e.numFailures ? A.reject(e.failures[0]) : !!a;
                  })
              );
            });
          });
        }),
        (R.prototype.update = function (e, t) {
          return typeof e != `object` || a(e)
            ? this.where(`:id`).equals(e).modify(t)
            : (e = b(e, this.schema.primKey.keyPath)) === void 0
              ? P(
                  new D.InvalidArgument(
                    `Given object does not contain its primary key`,
                  ),
                )
              : this.where(`:id`).equals(e).modify(t);
        }),
        (R.prototype.put = function (e, t) {
          var n = this,
            r = this.schema.primKey,
            i = r.auto,
            a = r.keyPath,
            o = e;
          return (
            a && i && (o = wt(a)(e)),
            this._trans(`readwrite`, function (e) {
              return n.core.mutate({
                trans: e,
                type: `put`,
                values: [o],
                keys: t == null ? null : [t],
              });
            })
              .then(function (e) {
                return e.numFailures ? A.reject(e.failures[0]) : e.lastResult;
              })
              .then(function (t) {
                if (a)
                  try {
                    x(e, a, t);
                  } catch {}
                return t;
              })
          );
        }),
        (R.prototype.delete = function (e) {
          var t = this;
          return this._trans(`readwrite`, function (n) {
            return t.core
              .mutate({ trans: n, type: `delete`, keys: [e] })
              .then(function (n) {
                return Ot(t, [e], n);
              })
              .then(function (e) {
                return e.numFailures ? A.reject(e.failures[0]) : void 0;
              });
          });
        }),
        (R.prototype.clear = function () {
          var e = this;
          return this._trans(`readwrite`, function (t) {
            return e.core
              .mutate({ trans: t, type: `deleteRange`, range: Ct })
              .then(function (t) {
                return Ot(e, null, t);
              });
          }).then(function (e) {
            return e.numFailures ? A.reject(e.failures[0]) : void 0;
          });
        }),
        (R.prototype.bulkGet = function (e) {
          var t = this;
          return this._trans(`readonly`, function (n) {
            return t.core.getMany({ keys: e, trans: n }).then(function (e) {
              return e.map(function (e) {
                return t.hook.reading.fire(e);
              });
            });
          });
        }),
        (R.prototype.bulkAdd = function (e, t, n) {
          var r = this,
            i = Array.isArray(t) ? t : void 0,
            a = (n ||= i ? void 0 : t) ? n.allKeys : void 0;
          return this._trans(`readwrite`, function (t) {
            var n = r.schema.primKey,
              o = n.auto,
              n = n.keyPath;
            if (n && i)
              throw new D.InvalidArgument(
                `bulkAdd(): keys argument invalid on tables with inbound keys`,
              );
            if (i && i.length !== e.length)
              throw new D.InvalidArgument(
                `Arguments objects and keys must have the same length`,
              );
            var s = e.length,
              o = n && o ? e.map(wt(n)) : e;
            return r.core
              .mutate({
                trans: t,
                type: `add`,
                keys: i,
                values: o,
                wantResults: a,
              })
              .then(function (e) {
                var t = e.numFailures,
                  n = e.failures;
                if (t === 0) return a ? e.results : e.lastResult;
                throw new he(
                  `${r.name}.bulkAdd(): ${t} of ${s} operations failed`,
                  n,
                );
              });
          });
        }),
        (R.prototype.bulkPut = function (e, t, n) {
          var r = this,
            i = Array.isArray(t) ? t : void 0,
            a = (n ||= i ? void 0 : t) ? n.allKeys : void 0;
          return this._trans(`readwrite`, function (t) {
            var n = r.schema.primKey,
              o = n.auto,
              n = n.keyPath;
            if (n && i)
              throw new D.InvalidArgument(
                `bulkPut(): keys argument invalid on tables with inbound keys`,
              );
            if (i && i.length !== e.length)
              throw new D.InvalidArgument(
                `Arguments objects and keys must have the same length`,
              );
            var s = e.length,
              o = n && o ? e.map(wt(n)) : e;
            return r.core
              .mutate({
                trans: t,
                type: `put`,
                keys: i,
                values: o,
                wantResults: a,
              })
              .then(function (e) {
                var t = e.numFailures,
                  n = e.failures;
                if (t === 0) return a ? e.results : e.lastResult;
                throw new he(
                  `${r.name}.bulkPut(): ${t} of ${s} operations failed`,
                  n,
                );
              });
          });
        }),
        (R.prototype.bulkUpdate = function (e) {
          var t = this,
            n = this.core,
            r = e.map(function (e) {
              return e.key;
            }),
            i = e.map(function (e) {
              return e.changes;
            }),
            a = [];
          return this._trans(`readwrite`, function (o) {
            return n
              .getMany({ trans: o, keys: r, cache: `clone` })
              .then(function (s) {
                var c = [],
                  l = [],
                  u =
                    (e.forEach(function (e, n) {
                      var r = e.key,
                        i = e.changes,
                        o = s[n];
                      if (o) {
                        for (var u = 0, d = Object.keys(i); u < d.length; u++) {
                          var f = d[u],
                            p = i[f];
                          if (f === t.schema.primKey.keyPath) {
                            if (F(p, r) !== 0)
                              throw new D.Constraint(
                                `Cannot update primary key in bulkUpdate()`,
                              );
                          } else x(o, f, p);
                        }
                        (a.push(n), c.push(r), l.push(o));
                      }
                    }),
                    c.length);
                return n
                  .mutate({
                    trans: o,
                    type: `put`,
                    keys: c,
                    values: l,
                    updates: { keys: r, changeSpecs: i },
                  })
                  .then(function (e) {
                    var n = e.numFailures,
                      r = e.failures;
                    if (n === 0) return u;
                    for (var i = 0, o = Object.keys(r); i < o.length; i++) {
                      var s,
                        c = o[i],
                        l = a[Number(c)];
                      l != null && ((s = r[c]), delete r[c], (r[l] = s));
                    }
                    throw new he(
                      `${t.name}.bulkUpdate(): ${n} of ${u} operations failed`,
                      r,
                    );
                  });
              });
          });
        }),
        (R.prototype.bulkDelete = function (e) {
          var t = this,
            n = e.length;
          return this._trans(`readwrite`, function (n) {
            return t.core
              .mutate({ trans: n, type: `delete`, keys: e })
              .then(function (n) {
                return Ot(t, e, n);
              });
          }).then(function (e) {
            var r = e.numFailures,
              i = e.failures;
            if (r === 0) return e.lastResult;
            throw new he(
              `${t.name}.bulkDelete(): ${r} of ${n} operations failed`,
              i,
            );
          });
        }));
      var L = R;
      function R() {}
      function jt(e) {
        function t(t, r) {
          if (r) {
            for (var i = arguments.length, a = Array(i - 1); --i; )
              a[i - 1] = arguments[i];
            return (n[t].subscribe.apply(null, a), e);
          }
          if (typeof t == `string`) return n[t];
        }
        var n = {};
        t.addEventType = s;
        for (var r = 1, o = arguments.length; r < o; ++r) s(arguments[r]);
        return t;
        function s(e, r, o) {
          var c, l;
          if (typeof e != `object`)
            return (
              (r ||= Te),
              (l = {
                subscribers: [],
                fire: (o ||= O),
                subscribe: function (e) {
                  l.subscribers.indexOf(e) === -1 &&
                    (l.subscribers.push(e), (l.fire = r(l.fire, e)));
                },
                unsubscribe: function (e) {
                  ((l.subscribers = l.subscribers.filter(function (t) {
                    return t !== e;
                  })),
                    (l.fire = l.subscribers.reduce(r, o)));
                },
              }),
              (n[e] = t[e] = l)
            );
          i((c = e)).forEach(function (e) {
            var t = c[e];
            if (a(t)) s(e, c[e][0], c[e][1]);
            else {
              if (t !== `asap`)
                throw new D.InvalidArgument(`Invalid event config`);
              var n = s(e, ye, function () {
                for (var e = arguments.length, t = Array(e); e--; )
                  t[e] = arguments[e];
                n.subscribers.forEach(function (e) {
                  y(function () {
                    e.apply(null, t);
                  });
                });
              });
            }
          });
        }
      }
      function Mt(e, t) {
        return (p(t).from({ prototype: e }), t);
      }
      function Nt(e, t) {
        return (
          !(e.filter || e.algorithm || e.or) &&
          (t ? e.justLimit : !e.replayFilter)
        );
      }
      function Pt(e, t) {
        e.filter = St(e.filter, t);
      }
      function Ft(e, t, n) {
        var r = e.replayFilter;
        ((e.replayFilter = r
          ? function () {
              return St(r(), t());
            }
          : t),
          (e.justLimit = n && !r));
      }
      function It(e, t) {
        if (e.isPrimKey) return t.primaryKey;
        var n = t.getIndexByKeyPath(e.index);
        if (n) return n;
        throw new D.Schema(
          `KeyPath ` +
            e.index +
            ` on object store ` +
            t.name +
            ` is not indexed`,
        );
      }
      function Lt(e, t, n) {
        var r = It(e, t.schema);
        return t.openCursor({
          trans: n,
          values: !e.keysOnly,
          reverse: e.dir === `prev`,
          unique: !!e.unique,
          query: { index: r, range: e.range },
        });
      }
      function Rt(e, t, n, r) {
        var i,
          a,
          o = e.replayFilter ? St(e.filter, e.replayFilter()) : e.filter;
        return e.or
          ? ((i = {}),
            (a = function (e, n, r) {
              var a, s;
              (o &&
                !o(
                  n,
                  r,
                  function (e) {
                    return n.stop(e);
                  },
                  function (e) {
                    return n.fail(e);
                  },
                )) ||
                ((s = `` + (a = n.primaryKey)) == `[object ArrayBuffer]` &&
                  (s = `` + new Uint8Array(a)),
                l(i, s)) ||
                ((i[s] = !0), t(e, n, r));
            }),
            Promise.all([
              e.or._iterate(a, n),
              zt(Lt(e, r, n), e.algorithm, a, !e.keysOnly && e.valueMapper),
            ]))
          : zt(
              Lt(e, r, n),
              St(e.algorithm, o),
              t,
              !e.keysOnly && e.valueMapper,
            );
      }
      function zt(e, t, n, r) {
        var i = j(
          r
            ? function (e, t, i) {
                return n(r(e), t, i);
              }
            : n,
        );
        return e.then(function (e) {
          if (e)
            return e.start(function () {
              var n = function () {
                return e.continue();
              };
              ((t &&
                !t(
                  e,
                  function (e) {
                    return (n = e);
                  },
                  function (t) {
                    (e.stop(t), (n = O));
                  },
                  function (t) {
                    (e.fail(t), (n = O));
                  },
                )) ||
                i(e.value, e, function (e) {
                  return (n = e);
                }),
                n());
            });
        });
      }
      ((z.prototype._read = function (e, t) {
        var n = this._ctx;
        return n.error
          ? n.table._trans(null, P.bind(null, n.error))
          : n.table._trans(`readonly`, e).then(t);
      }),
        (z.prototype._write = function (e) {
          var t = this._ctx;
          return t.error
            ? t.table._trans(null, P.bind(null, t.error))
            : t.table._trans(`readwrite`, e, `locked`);
        }),
        (z.prototype._addAlgorithm = function (e) {
          var t = this._ctx;
          t.algorithm = St(t.algorithm, e);
        }),
        (z.prototype._iterate = function (e, t) {
          return Rt(this._ctx, e, t, this._ctx.table.core);
        }),
        (z.prototype.clone = function (e) {
          var t = Object.create(this.constructor.prototype),
            n = Object.create(this._ctx);
          return (e && o(n, e), (t._ctx = n), t);
        }),
        (z.prototype.raw = function () {
          return ((this._ctx.valueMapper = null), this);
        }),
        (z.prototype.each = function (e) {
          var t = this._ctx;
          return this._read(function (n) {
            return Rt(t, e, n, t.table.core);
          });
        }),
        (z.prototype.count = function (e) {
          var t = this;
          return this._read(function (e) {
            var n,
              r = t._ctx,
              i = r.table.core;
            return Nt(r, !0)
              ? i
                  .count({
                    trans: e,
                    query: { index: It(r, i.schema), range: r.range },
                  })
                  .then(function (e) {
                    return Math.min(e, r.limit);
                  })
              : ((n = 0),
                Rt(
                  r,
                  function () {
                    return (++n, !1);
                  },
                  e,
                  i,
                ).then(function () {
                  return n;
                }));
          }).then(e);
        }),
        (z.prototype.sortBy = function (e, t) {
          var n = e.split(`.`).reverse(),
            r = n[0],
            i = n.length - 1;
          function a(e, t) {
            return t ? a(e[n[t]], t - 1) : e[r];
          }
          var o = this._ctx.dir === `next` ? 1 : -1;
          function s(e, t) {
            return F(a(e, i), a(t, i)) * o;
          }
          return this.toArray(function (e) {
            return e.slice().sort(s);
          }).then(t);
        }),
        (z.prototype.toArray = function (e) {
          var t = this;
          return this._read(function (e) {
            var n,
              r,
              i,
              a = t._ctx;
            return Nt(a, !0) && 0 < a.limit
              ? ((n = a.valueMapper),
                (r = It(a, a.table.core.schema)),
                a.table.core
                  .query({
                    trans: e,
                    limit: a.limit,
                    values: !0,
                    direction: a.dir === `prev` ? `prev` : void 0,
                    query: { index: r, range: a.range },
                  })
                  .then(function (e) {
                    return ((e = e.result), n ? e.map(n) : e);
                  }))
              : ((i = []),
                Rt(
                  a,
                  function (e) {
                    return i.push(e);
                  },
                  e,
                  a.table.core,
                ).then(function () {
                  return i;
                }));
          }, e);
        }),
        (z.prototype.offset = function (e) {
          var t = this._ctx;
          return (
            e <= 0 ||
              ((t.offset += e),
              Nt(t)
                ? Ft(t, function () {
                    var t = e;
                    return function (e, n) {
                      return (
                        t === 0 ||
                        (t === 1
                          ? --t
                          : n(function () {
                              (e.advance(t), (t = 0));
                            }),
                        !1)
                      );
                    };
                  })
                : Ft(t, function () {
                    var t = e;
                    return function () {
                      return --t < 0;
                    };
                  })),
            this
          );
        }),
        (z.prototype.limit = function (e) {
          return (
            (this._ctx.limit = Math.min(this._ctx.limit, e)),
            Ft(
              this._ctx,
              function () {
                var t = e;
                return function (e, n, r) {
                  return (--t <= 0 && n(r), 0 <= t);
                };
              },
              !0,
            ),
            this
          );
        }),
        (z.prototype.until = function (e, t) {
          return (
            Pt(this._ctx, function (n, r, i) {
              return !e(n.value) || (r(i), t);
            }),
            this
          );
        }),
        (z.prototype.first = function (e) {
          return this.limit(1)
            .toArray(function (e) {
              return e[0];
            })
            .then(e);
        }),
        (z.prototype.last = function (e) {
          return this.reverse().first(e);
        }),
        (z.prototype.filter = function (e) {
          var t;
          return (
            Pt(this._ctx, function (t) {
              return e(t.value);
            }),
            ((t = this._ctx).isMatch = St(t.isMatch, e)),
            this
          );
        }),
        (z.prototype.and = function (e) {
          return this.filter(e);
        }),
        (z.prototype.or = function (e) {
          return new this.db.WhereClause(this._ctx.table, e, this);
        }),
        (z.prototype.reverse = function () {
          return (
            (this._ctx.dir = this._ctx.dir === `prev` ? `next` : `prev`),
            this._ondirectionchange && this._ondirectionchange(this._ctx.dir),
            this
          );
        }),
        (z.prototype.desc = function () {
          return this.reverse();
        }),
        (z.prototype.eachKey = function (e) {
          var t = this._ctx;
          return (
            (t.keysOnly = !t.isMatch),
            this.each(function (t, n) {
              e(n.key, n);
            })
          );
        }),
        (z.prototype.eachUniqueKey = function (e) {
          return ((this._ctx.unique = `unique`), this.eachKey(e));
        }),
        (z.prototype.eachPrimaryKey = function (e) {
          var t = this._ctx;
          return (
            (t.keysOnly = !t.isMatch),
            this.each(function (t, n) {
              e(n.primaryKey, n);
            })
          );
        }),
        (z.prototype.keys = function (e) {
          var t = this._ctx,
            n = ((t.keysOnly = !t.isMatch), []);
          return this.each(function (e, t) {
            n.push(t.key);
          })
            .then(function () {
              return n;
            })
            .then(e);
        }),
        (z.prototype.primaryKeys = function (e) {
          var t = this._ctx;
          if (Nt(t, !0) && 0 < t.limit)
            return this._read(function (e) {
              var n = It(t, t.table.core.schema);
              return t.table.core.query({
                trans: e,
                values: !1,
                limit: t.limit,
                direction: t.dir === `prev` ? `prev` : void 0,
                query: { index: n, range: t.range },
              });
            })
              .then(function (e) {
                return e.result;
              })
              .then(e);
          t.keysOnly = !t.isMatch;
          var n = [];
          return this.each(function (e, t) {
            n.push(t.primaryKey);
          })
            .then(function () {
              return n;
            })
            .then(e);
        }),
        (z.prototype.uniqueKeys = function (e) {
          return ((this._ctx.unique = `unique`), this.keys(e));
        }),
        (z.prototype.firstKey = function (e) {
          return this.limit(1)
            .keys(function (e) {
              return e[0];
            })
            .then(e);
        }),
        (z.prototype.lastKey = function (e) {
          return this.reverse().firstKey(e);
        }),
        (z.prototype.distinct = function () {
          var e,
            t = this._ctx,
            t = t.index && t.table.schema.idxByName[t.index];
          return (
            t &&
              t.multi &&
              ((e = {}),
              Pt(this._ctx, function (t) {
                var t = t.primaryKey.toString(),
                  n = l(e, t);
                return ((e[t] = !0), !n);
              })),
            this
          );
        }),
        (z.prototype.modify = function (e) {
          var t = this,
            n = this._ctx;
          return this._write(function (r) {
            function a(e, t) {
              var n = t.failures;
              p += e - t.numFailures;
              for (var r = 0, a = i(n); r < a.length; r++) {
                var o = a[r];
                f.push(n[o]);
              }
            }
            var o =
                typeof e == `function`
                  ? e
                  : function (t) {
                      return At(t, e);
                    },
              s = n.table.core,
              c = s.schema.primaryKey,
              l = c.outbound,
              u = c.extractKey,
              d = 200,
              c = t.db._options.modifyChunkSize,
              f =
                (c &&
                  (d = typeof c == `object` ? c[s.name] || c[`*`] || 200 : c),
                []),
              p = 0,
              m = [],
              h = e === Vt;
            return t
              .clone()
              .primaryKeys()
              .then(function (t) {
                function i(f) {
                  var p = Math.min(d, t.length - f),
                    m = t.slice(f, f + p);
                  return (
                    h
                      ? Promise.resolve([])
                      : s.getMany({ trans: r, keys: m, cache: `immutable` })
                  ).then(function (g) {
                    var _ = [],
                      v = [],
                      y = l ? [] : null,
                      b = h ? m : [];
                    if (!h)
                      for (var x = 0; x < p; ++x) {
                        var S = g[x],
                          C = { value: ie(S), primKey: t[f + x] };
                        !1 !== o.call(C, C.value, C) &&
                          (C.value == null
                            ? b.push(t[f + x])
                            : l || F(u(S), u(C.value)) === 0
                              ? (v.push(C.value), l && y.push(t[f + x]))
                              : (b.push(t[f + x]), _.push(C.value)));
                      }
                    return Promise.resolve(
                      0 < _.length &&
                        s
                          .mutate({ trans: r, type: `add`, values: _ })
                          .then(function (e) {
                            for (var t in e.failures) b.splice(parseInt(t), 1);
                            a(_.length, e);
                          }),
                    )
                      .then(function () {
                        return (
                          (0 < v.length || (c && typeof e == `object`)) &&
                          s
                            .mutate({
                              trans: r,
                              type: `put`,
                              keys: y,
                              values: v,
                              criteria: c,
                              changeSpec: typeof e != `function` && e,
                              isAdditionalChunk: 0 < f,
                            })
                            .then(function (e) {
                              return a(v.length, e);
                            })
                        );
                      })
                      .then(function () {
                        return (
                          (0 < b.length || (c && h)) &&
                          s
                            .mutate({
                              trans: r,
                              type: `delete`,
                              keys: b,
                              criteria: c,
                              isAdditionalChunk: 0 < f,
                            })
                            .then(function (e) {
                              return Ot(n.table, b, e);
                            })
                            .then(function (e) {
                              return a(b.length, e);
                            })
                        );
                      })
                      .then(function () {
                        return t.length > f + p && i(f + d);
                      });
                  });
                }
                var c = Nt(n) &&
                  n.limit === 1 / 0 &&
                  (typeof e != `function` || h) && {
                    index: n.index,
                    range: n.range,
                  };
                return i(0).then(function () {
                  if (0 < f.length)
                    throw new me(
                      `Error modifying one or more objects`,
                      f,
                      p,
                      m,
                    );
                  return t.length;
                });
              });
          });
        }),
        (z.prototype.delete = function () {
          var e = this._ctx,
            t = e.range;
          return !Nt(e) ||
            e.table.schema.yProps ||
            (!e.isPrimKey && t.type !== 3)
            ? this.modify(Vt)
            : this._write(function (n) {
                var r = e.table.core.schema.primaryKey,
                  i = t;
                return e.table.core
                  .count({ trans: n, query: { index: r, range: i } })
                  .then(function (t) {
                    return e.table.core
                      .mutate({ trans: n, type: `deleteRange`, range: i })
                      .then(function (e) {
                        var n = e.failures,
                          e = e.numFailures;
                        if (e)
                          throw new me(
                            `Could not delete some values`,
                            Object.keys(n).map(function (e) {
                              return n[e];
                            }),
                            t - e,
                          );
                        return t - e;
                      });
                  });
              });
        }));
      var Bt = z;
      function z() {}
      var Vt = function (e, t) {
        return (t.value = null);
      };
      function Ht(e, t) {
        return e < t ? -1 : e === t ? 0 : 1;
      }
      function Ut(e, t) {
        return t < e ? -1 : e === t ? 0 : 1;
      }
      function B(e, t, n) {
        return (
          (e = e instanceof Jt ? new e.Collection(e) : e),
          (e._ctx.error = new (n || TypeError)(t)),
          e
        );
      }
      function Wt(e) {
        return new e.Collection(e, function () {
          return qt(``);
        }).limit(0);
      }
      function Gt(e, t, n, r) {
        var i,
          a,
          o,
          s,
          c,
          l,
          u,
          d = n.length;
        if (
          !n.every(function (e) {
            return typeof e == `string`;
          })
        )
          return B(e, vt);
        function f(e) {
          ((i =
            e === `next`
              ? function (e) {
                  return e.toUpperCase();
                }
              : function (e) {
                  return e.toLowerCase();
                }),
            (a =
              e === `next`
                ? function (e) {
                    return e.toLowerCase();
                  }
                : function (e) {
                    return e.toUpperCase();
                  }),
            (o = e === `next` ? Ht : Ut));
          var t = n
            .map(function (e) {
              return { lower: a(e), upper: i(e) };
            })
            .sort(function (e, t) {
              return o(e.lower, t.lower);
            });
          ((s = t.map(function (e) {
            return e.upper;
          })),
            (c = t.map(function (e) {
              return e.lower;
            })),
            (u = (l = e) === `next` ? `` : r));
        }
        f(`next`);
        var e = new e.Collection(e, function () {
            return Kt(s[0], c[d - 1] + r);
          }),
          p =
            ((e._ondirectionchange = function (e) {
              f(e);
            }),
            0);
        return (
          e._addAlgorithm(function (e, n, r) {
            var i = e.key;
            if (typeof i == `string`) {
              var f = a(i);
              if (t(f, c, p)) return !0;
              for (var m = null, h = p; h < d; ++h) {
                var g = ((e, t, n, r, i, a) => {
                  for (
                    var o = Math.min(e.length, r.length), s = -1, c = 0;
                    c < o;
                    ++c
                  ) {
                    var l = t[c];
                    if (l !== r[c])
                      return i(e[c], n[c]) < 0
                        ? e.substr(0, c) + n[c] + n.substr(c + 1)
                        : i(e[c], r[c]) < 0
                          ? e.substr(0, c) + r[c] + n.substr(c + 1)
                          : 0 <= s
                            ? e.substr(0, s) + t[s] + n.substr(s + 1)
                            : null;
                    i(e[c], l) < 0 && (s = c);
                  }
                  return o < r.length && a === `next`
                    ? e + n.substr(e.length)
                    : o < e.length && a === `prev`
                      ? e.substr(0, n.length)
                      : s < 0
                        ? null
                        : e.substr(0, s) + r[s] + n.substr(s + 1);
                })(i, f, s[h], c[h], o, l);
                g === null && m === null
                  ? (p = h + 1)
                  : (m === null || 0 < o(m, g)) && (m = g);
              }
              n(
                m === null
                  ? r
                  : function () {
                      e.continue(m + u);
                    },
              );
            }
            return !1;
          }),
          e
        );
      }
      function Kt(e, t, n, r) {
        return { type: 2, lower: e, upper: t, lowerOpen: n, upperOpen: r };
      }
      function qt(e) {
        return { type: 1, lower: e, upper: e };
      }
      (Object.defineProperty(V.prototype, "Collection", {
        get: function () {
          return this._ctx.table.db.Collection;
        },
        enumerable: !1,
        configurable: !0,
      }),
        (V.prototype.between = function (e, t, n, r) {
          ((n = !1 !== n), (r = !0 === r));
          try {
            return 0 < this._cmp(e, t) ||
              (this._cmp(e, t) === 0 && (n || r) && (!n || !r))
              ? Wt(this)
              : new this.Collection(this, function () {
                  return Kt(e, t, !n, !r);
                });
          } catch {
            return B(this, _t);
          }
        }),
        (V.prototype.equals = function (e) {
          return e == null
            ? B(this, _t)
            : new this.Collection(this, function () {
                return qt(e);
              });
        }),
        (V.prototype.above = function (e) {
          return e == null
            ? B(this, _t)
            : new this.Collection(this, function () {
                return Kt(e, void 0, !0);
              });
        }),
        (V.prototype.aboveOrEqual = function (e) {
          return e == null
            ? B(this, _t)
            : new this.Collection(this, function () {
                return Kt(e, void 0, !1);
              });
        }),
        (V.prototype.below = function (e) {
          return e == null
            ? B(this, _t)
            : new this.Collection(this, function () {
                return Kt(void 0, e, !1, !0);
              });
        }),
        (V.prototype.belowOrEqual = function (e) {
          return e == null
            ? B(this, _t)
            : new this.Collection(this, function () {
                return Kt(void 0, e);
              });
        }),
        (V.prototype.startsWith = function (e) {
          return typeof e == `string`
            ? this.between(e, e + gt, !0, !0)
            : B(this, vt);
        }),
        (V.prototype.startsWithIgnoreCase = function (e) {
          return e === ``
            ? this.startsWith(e)
            : Gt(
                this,
                function (e, t) {
                  return e.indexOf(t[0]) === 0;
                },
                [e],
                gt,
              );
        }),
        (V.prototype.equalsIgnoreCase = function (e) {
          return Gt(
            this,
            function (e, t) {
              return e === t[0];
            },
            [e],
            ``,
          );
        }),
        (V.prototype.anyOfIgnoreCase = function () {
          var e = T.apply(w, arguments);
          return e.length === 0
            ? Wt(this)
            : Gt(
                this,
                function (e, t) {
                  return t.indexOf(e) !== -1;
                },
                e,
                ``,
              );
        }),
        (V.prototype.startsWithAnyOfIgnoreCase = function () {
          var e = T.apply(w, arguments);
          return e.length === 0
            ? Wt(this)
            : Gt(
                this,
                function (e, t) {
                  return t.some(function (t) {
                    return e.indexOf(t) === 0;
                  });
                },
                e,
                gt,
              );
        }),
        (V.prototype.anyOf = function () {
          var e,
            t,
            n = this,
            r = T.apply(w, arguments),
            i = this._cmp;
          try {
            r.sort(i);
          } catch {
            return B(this, _t);
          }
          return r.length === 0
            ? Wt(this)
            : (((e = new this.Collection(this, function () {
                return Kt(r[0], r[r.length - 1]);
              }))._ondirectionchange = function (e) {
                ((i = e === `next` ? n._ascending : n._descending), r.sort(i));
              }),
              (t = 0),
              e._addAlgorithm(function (e, n, a) {
                for (var o = e.key; 0 < i(o, r[t]); )
                  if (++t === r.length) return (n(a), !1);
                return (
                  i(o, r[t]) === 0 ||
                  (n(function () {
                    e.continue(r[t]);
                  }),
                  !1)
                );
              }),
              e);
        }),
        (V.prototype.notEqual = function (e) {
          return this.inAnyRange(
            [
              [-1 / 0, e],
              [e, this.db._maxKey],
            ],
            { includeLowers: !1, includeUppers: !1 },
          );
        }),
        (V.prototype.noneOf = function () {
          var e = T.apply(w, arguments);
          if (e.length === 0) return new this.Collection(this);
          try {
            e.sort(this._ascending);
          } catch {
            return B(this, _t);
          }
          var t = e.reduce(function (e, t) {
            return e ? e.concat([[e[e.length - 1][1], t]]) : [[-1 / 0, t]];
          }, null);
          return (
            t.push([e[e.length - 1], this.db._maxKey]),
            this.inAnyRange(t, { includeLowers: !1, includeUppers: !1 })
          );
        }),
        (V.prototype.inAnyRange = function (e, t) {
          var n = this,
            r = this._cmp,
            i = this._ascending,
            a = this._descending,
            o = this._min,
            s = this._max;
          if (e.length === 0) return Wt(this);
          if (
            !e.every(function (e) {
              return e[0] !== void 0 && e[1] !== void 0 && i(e[0], e[1]) <= 0;
            })
          )
            return B(
              this,
              `First argument to inAnyRange() must be an Array of two-value Arrays [lower,upper] where upper must not be lower than lower`,
              D.InvalidArgument,
            );
          var c = !t || !1 !== t.includeLowers,
            l = t && !0 === t.includeUppers,
            u,
            d = i;
          function f(e, t) {
            return d(e[0], t[0]);
          }
          try {
            (u = e.reduce(function (e, t) {
              for (var n = 0, i = e.length; n < i; ++n) {
                var a = e[n];
                if (r(t[0], a[1]) < 0 && 0 < r(t[1], a[0])) {
                  ((a[0] = o(a[0], t[0])), (a[1] = s(a[1], t[1])));
                  break;
                }
              }
              return (n === i && e.push(t), e);
            }, [])).sort(f);
          } catch {
            return B(this, _t);
          }
          var p = 0,
            m = l
              ? function (e) {
                  return 0 < i(e, u[p][1]);
                }
              : function (e) {
                  return 0 <= i(e, u[p][1]);
                },
            h = c
              ? function (e) {
                  return 0 < a(e, u[p][0]);
                }
              : function (e) {
                  return 0 <= a(e, u[p][0]);
                },
            g = m,
            t = new this.Collection(this, function () {
              return Kt(u[0][0], u[u.length - 1][1], !c, !l);
            });
          return (
            (t._ondirectionchange = function (e) {
              ((d = e === `next` ? ((g = m), i) : ((g = h), a)), u.sort(f));
            }),
            t._addAlgorithm(function (e, t, r) {
              for (var a, o = e.key; g(o); )
                if (++p === u.length) return (t(r), !1);
              return (
                (!m((a = o)) && !h(a)) ||
                (n._cmp(o, u[p][1]) === 0 ||
                  n._cmp(o, u[p][0]) === 0 ||
                  t(function () {
                    d === i ? e.continue(u[p][0]) : e.continue(u[p][1]);
                  }),
                !1)
              );
            }),
            t
          );
        }),
        (V.prototype.startsWithAnyOf = function () {
          var e = T.apply(w, arguments);
          return e.every(function (e) {
            return typeof e == `string`;
          })
            ? e.length === 0
              ? Wt(this)
              : this.inAnyRange(
                  e.map(function (e) {
                    return [e, e + gt];
                  }),
                )
            : B(this, `startsWithAnyOf() only works with strings`);
        }));
      var Jt = V;
      function V() {}
      function Yt(e) {
        return j(function (t) {
          return (Xt(t), e(t.target.error), !1);
        });
      }
      function Xt(e) {
        (e.stopPropagation && e.stopPropagation(),
          e.preventDefault && e.preventDefault());
      }
      var Zt = `storagemutated`,
        Qt = `x-storagemutated-1`,
        $t = jt(null, Zt),
        en =
          ((tn.prototype._lock = function () {
            return (
              v(!k.global),
              ++this._reculock,
              this._reculock !== 1 || k.global || (k.lockOwnerFor = this),
              this
            );
          }),
          (tn.prototype._unlock = function () {
            if ((v(!k.global), --this._reculock == 0))
              for (
                k.global || (k.lockOwnerFor = null);
                0 < this._blockedFuncs.length && !this._locked();

              ) {
                var e = this._blockedFuncs.shift();
                try {
                  N(e[1], e[0]);
                } catch {}
              }
            return this;
          }),
          (tn.prototype._locked = function () {
            return this._reculock && k.lockOwnerFor !== this;
          }),
          (tn.prototype.create = function (e) {
            var t = this;
            if (this.mode) {
              var n = this.db.idbdb,
                r = this.db._state.dbOpenError;
              if ((v(!this.idbtrans), !e && !n))
                switch (r && r.name) {
                  case `DatabaseClosedError`:
                    throw new D.DatabaseClosed(r);
                  case `MissingAPIError`:
                    throw new D.MissingAPI(r.message, r);
                  default:
                    throw new D.OpenFailed(r);
                }
              if (!this.active) throw new D.TransactionInactive();
              (v(this._completion._state === null),
                ((e = this.idbtrans =
                  e ||
                  (this.db.core || n).transaction(this.storeNames, this.mode, {
                    durability: this.chromeTransactionDurability,
                  })).onerror = j(function (n) {
                  (Xt(n), t._reject(e.error));
                })),
                (e.onabort = j(function (n) {
                  (Xt(n),
                    t.active && t._reject(new D.Abort(e.error)),
                    (t.active = !1),
                    t.on(`abort`).fire(n));
                })),
                (e.oncomplete = j(function () {
                  ((t.active = !1),
                    t._resolve(),
                    `mutatedParts` in e &&
                      $t.storagemutated.fire(e.mutatedParts));
                })));
            }
            return this;
          }),
          (tn.prototype._promise = function (e, t, n) {
            var r,
              i = this;
            return e === `readwrite` && this.mode !== `readwrite`
              ? P(new D.ReadOnly(`Transaction is readonly`))
              : this.active
                ? this._locked()
                  ? new A(function (r, a) {
                      i._blockedFuncs.push([
                        function () {
                          i._promise(e, t, n).then(r, a);
                        },
                        k,
                      ]);
                    })
                  : n
                    ? st(function () {
                        var e = new A(function (e, n) {
                          i._lock();
                          var r = t(e, n, i);
                          r && r.then && r.then(e, n);
                        });
                        return (
                          e.finally(function () {
                            return i._unlock();
                          }),
                          (e._lib = !0),
                          e
                        );
                      })
                    : (((r = new A(function (e, n) {
                        var r = t(e, n, i);
                        r && r.then && r.then(e, n);
                      }))._lib = !0),
                      r)
                : P(new D.TransactionInactive());
          }),
          (tn.prototype._root = function () {
            return this.parent ? this.parent._root() : this;
          }),
          (tn.prototype.waitFor = function (e) {
            var t,
              n = this._root(),
              r = A.resolve(e),
              i =
                (n._waitingFor
                  ? (n._waitingFor = n._waitingFor.then(function () {
                      return r;
                    }))
                  : ((n._waitingFor = r),
                    (n._waitingQueue = []),
                    (t = n.idbtrans.objectStore(n.storeNames[0])),
                    (function e() {
                      for (++n._spinCount; n._waitingQueue.length; )
                        n._waitingQueue.shift()();
                      n._waitingFor && (t.get(-1 / 0).onsuccess = e);
                    })()),
                n._waitingFor);
            return new A(function (e, t) {
              r.then(
                function (t) {
                  return n._waitingQueue.push(j(e.bind(null, t)));
                },
                function (e) {
                  return n._waitingQueue.push(j(t.bind(null, e)));
                },
              ).finally(function () {
                n._waitingFor === i && (n._waitingFor = null);
              });
            });
          }),
          (tn.prototype.abort = function () {
            this.active &&
              ((this.active = !1),
              this.idbtrans && this.idbtrans.abort(),
              this._reject(new D.Abort()));
          }),
          (tn.prototype.table = function (e) {
            var t = (this._memoizedTables ||= {});
            if (l(t, e)) return t[e];
            var n = this.schema[e];
            if (n)
              return (
                ((n = new this.db.Table(e, n, this)).core =
                  this.db.core.table(e)),
                (t[e] = n)
              );
            throw new D.NotFound(`Table ` + e + ` not part of transaction`);
          }),
          tn);
      function tn() {}
      function nn(e, t, n, r, i, a, o, s) {
        return {
          name: e,
          keyPath: t,
          unique: n,
          multi: r,
          auto: i,
          compound: a,
          src: (n && !o ? `&` : ``) + (r ? `*` : ``) + (i ? `++` : ``) + rn(t),
          type: s,
        };
      }
      function rn(e) {
        return typeof e == `string`
          ? e
          : e
            ? `[` + [].join.call(e, `+`) + `]`
            : ``;
      }
      function an(e, t, n) {
        return {
          name: e,
          primKey: t,
          indexes: n,
          mappedClass: null,
          idxByName:
            ((r = function (e) {
              return [e.name, e];
            }),
            n.reduce(function (e, t, n) {
              return ((t = r(t, n)), t && (e[t[0]] = t[1]), e);
            }, {})),
        };
        var r;
      }
      var on = function (e) {
        try {
          return (
            e.only([[]]),
            (on = function () {
              return [[]];
            }),
            [[]]
          );
        } catch {
          return (
            (on = function () {
              return gt;
            }),
            gt
          );
        }
      };
      function sn(e) {
        return e == null
          ? function () {}
          : typeof e == `string`
            ? (t = e).split(`.`).length === 1
              ? function (e) {
                  return e[t];
                }
              : function (e) {
                  return b(e, t);
                }
            : function (t) {
                return b(t, e);
              };
        var t;
      }
      function cn(e) {
        return [].slice.call(e);
      }
      var ln = 0;
      function un(e) {
        return e == null
          ? `:id`
          : typeof e == `string`
            ? e
            : `[${e.join(`+`)}]`;
      }
      function dn(e, t, n) {
        function r(e) {
          if (e.type === 3) return null;
          if (e.type === 4)
            throw Error(`Cannot convert never type to IDBKeyRange`);
          var n = e.lower,
            r = e.upper,
            i = e.lowerOpen,
            e = e.upperOpen;
          return n === void 0
            ? r === void 0
              ? null
              : t.upperBound(r, !!e)
            : r === void 0
              ? t.lowerBound(n, !!i)
              : t.bound(n, r, !!i, !!e);
        }
        function i(e) {
          var t,
            n,
            i = e.name;
          return {
            name: i,
            schema: e,
            mutate: function (e) {
              var t = e.trans,
                n = e.type,
                a = e.keys,
                o = e.values,
                s = e.range;
              return new Promise(function (e, c) {
                e = j(e);
                var l = t.objectStore(i),
                  u = l.keyPath == null,
                  d = n === `put` || n === `add`;
                if (!d && n !== `delete` && n !== `deleteRange`)
                  throw Error(`Invalid operation type: ` + n);
                var f,
                  p = (a || o || { length: 1 }).length;
                if (a && o && a.length !== o.length)
                  throw Error(
                    `Given keys array must have same length as given values array.`,
                  );
                if (p === 0)
                  return e({
                    numFailures: 0,
                    failures: {},
                    results: [],
                    lastResult: void 0,
                  });
                function m(e) {
                  (++_, Xt(e));
                }
                var h = [],
                  g = [],
                  _ = 0;
                if (n === `deleteRange`) {
                  if (s.type === 4)
                    return e({
                      numFailures: _,
                      failures: g,
                      results: [],
                      lastResult: void 0,
                    });
                  s.type === 3
                    ? h.push((f = l.clear()))
                    : h.push((f = l.delete(r(s))));
                } else {
                  var u = d ? (u ? [o, a] : [o, null]) : [a, null],
                    v = u[0],
                    y = u[1];
                  if (d)
                    for (var b = 0; b < p; ++b)
                      (h.push(
                        (f =
                          y && y[b] !== void 0 ? l[n](v[b], y[b]) : l[n](v[b])),
                      ),
                        (f.onerror = m));
                  else
                    for (b = 0; b < p; ++b)
                      (h.push((f = l[n](v[b]))), (f.onerror = m));
                }
                function x(t) {
                  ((t = t.target.result),
                    h.forEach(function (e, t) {
                      return e.error != null && (g[t] = e.error);
                    }),
                    e({
                      numFailures: _,
                      failures: g,
                      results:
                        n === `delete`
                          ? a
                          : h.map(function (e) {
                              return e.result;
                            }),
                      lastResult: t,
                    }));
                }
                ((f.onerror = function (e) {
                  (m(e), x(e));
                }),
                  (f.onsuccess = x));
              });
            },
            getMany: function (e) {
              var t = e.trans,
                n = e.keys;
              return new Promise(function (e, r) {
                e = j(e);
                for (
                  var a,
                    o = t.objectStore(i),
                    s = n.length,
                    c = Array(s),
                    l = 0,
                    u = 0,
                    d = function (t) {
                      ((t = t.target),
                        (c[t._pos] = t.result),
                        ++u === l && e(c));
                    },
                    f = Yt(r),
                    p = 0;
                  p < s;
                  ++p
                )
                  n[p] != null &&
                    (((a = o.get(n[p]))._pos = p),
                    (a.onsuccess = d),
                    (a.onerror = f),
                    ++l);
                l === 0 && e(c);
              });
            },
            get: function (e) {
              var t = e.trans,
                n = e.key;
              return new Promise(function (e, r) {
                e = j(e);
                var a = t.objectStore(i).get(n);
                ((a.onsuccess = function (t) {
                  return e(t.target.result);
                }),
                  (a.onerror = Yt(r)));
              });
            },
            query:
              ((t = c),
              (n = l),
              function (e) {
                return new Promise(function (a, o) {
                  a = j(a);
                  var s,
                    c,
                    l,
                    u,
                    d = e.trans,
                    f = e.values,
                    p = e.limit,
                    m = e.query,
                    h = (h = e.direction) ?? `next`,
                    g = p === 1 / 0 ? void 0 : p,
                    _ = m.index,
                    m = m.range,
                    d = d.objectStore(i),
                    d = _.isPrimaryKey ? d : d.index(_.name),
                    _ = r(m);
                  if (p === 0) return a({ result: [] });
                  n
                    ? ((m = { query: _, count: g, direction: h }),
                      ((s = f ? d.getAll(m) : d.getAllKeys(m)).onsuccess =
                        function (e) {
                          return a({ result: e.target.result });
                        }),
                      (s.onerror = Yt(o)))
                    : t && h === `next`
                      ? (((s = f
                          ? d.getAll(_, g)
                          : d.getAllKeys(_, g)).onsuccess = function (e) {
                          return a({ result: e.target.result });
                        }),
                        (s.onerror = Yt(o)))
                      : ((c = 0),
                        (l =
                          !f && `openKeyCursor` in d
                            ? d.openKeyCursor(_, h)
                            : d.openCursor(_, h)),
                        (u = []),
                        (l.onsuccess = function () {
                          var e = l.result;
                          return !e ||
                            (u.push(f ? e.value : e.primaryKey), ++c === p)
                            ? a({ result: u })
                            : void e.continue();
                        }),
                        (l.onerror = Yt(o)));
                });
              }),
            openCursor: function (e) {
              var t = e.trans,
                n = e.values,
                a = e.query,
                o = e.reverse,
                s = e.unique;
              return new Promise(function (e, c) {
                e = j(e);
                var l = a.index,
                  u = a.range,
                  d = t.objectStore(i),
                  d = l.isPrimaryKey ? d : d.index(l.name),
                  l = o
                    ? s
                      ? `prevunique`
                      : `prev`
                    : s
                      ? `nextunique`
                      : `next`,
                  f =
                    !n && `openKeyCursor` in d
                      ? d.openKeyCursor(r(u), l)
                      : d.openCursor(r(u), l);
                ((f.onerror = Yt(c)),
                  (f.onsuccess = j(function (n) {
                    var r,
                      i,
                      a,
                      o,
                      s = f.result;
                    s
                      ? ((s.___id = ++ln),
                        (s.done = !1),
                        (r = s.continue.bind(s)),
                        (i = (i = s.continuePrimaryKey) && i.bind(s)),
                        (a = s.advance.bind(s)),
                        (o = function () {
                          throw Error(`Cursor not stopped`);
                        }),
                        (s.trans = t),
                        (s.stop =
                          s.continue =
                          s.continuePrimaryKey =
                          s.advance =
                            function () {
                              throw Error(`Cursor not started`);
                            }),
                        (s.fail = j(c)),
                        (s.next = function () {
                          var e = this,
                            t = 1;
                          return this.start(function () {
                            return t-- ? e.continue() : e.stop();
                          }).then(function () {
                            return e;
                          });
                        }),
                        (s.start = function (e) {
                          function t() {
                            if (f.result)
                              try {
                                e();
                              } catch (e) {
                                s.fail(e);
                              }
                            else
                              ((s.done = !0),
                                (s.start = function () {
                                  throw Error(`Cursor behind last entry`);
                                }),
                                s.stop());
                          }
                          var n = new Promise(function (e, t) {
                            ((e = j(e)),
                              (f.onerror = Yt(t)),
                              (s.fail = t),
                              (s.stop = function (t) {
                                ((s.stop =
                                  s.continue =
                                  s.continuePrimaryKey =
                                  s.advance =
                                    o),
                                  e(t));
                              }));
                          });
                          return (
                            (f.onsuccess = j(function (e) {
                              ((f.onsuccess = t), t());
                            })),
                            (s.continue = r),
                            (s.continuePrimaryKey = i),
                            (s.advance = a),
                            t(),
                            n
                          );
                        }),
                        e(s))
                      : e(null);
                  }, c)));
              });
            },
            count: function (e) {
              var t = e.query,
                n = e.trans,
                a = t.index,
                o = t.range;
              return new Promise(function (e, t) {
                var s = n.objectStore(i),
                  s = a.isPrimaryKey ? s : s.index(a.name),
                  c = r(o),
                  c = c ? s.count(c) : s.count();
                ((c.onsuccess = j(function (t) {
                  return e(t.target.result);
                })),
                  (c.onerror = Yt(t)));
              });
            },
          };
        }
        ((o = n),
          (s = cn((n = e).objectStoreNames)),
          (u = 0 < s.length ? o.objectStore(s[0]) : {}));
        var o,
          n = {
            schema: {
              name: n.name,
              tables: s
                .map(function (e) {
                  return o.objectStore(e);
                })
                .map(function (e) {
                  var t = e.keyPath,
                    n = e.autoIncrement,
                    r = a(t),
                    i = {},
                    r = {
                      name: e.name,
                      primaryKey: {
                        name: null,
                        isPrimaryKey: !0,
                        outbound: t == null,
                        compound: r,
                        keyPath: t,
                        autoIncrement: n,
                        unique: !0,
                        extractKey: sn(t),
                      },
                      indexes: cn(e.indexNames)
                        .map(function (t) {
                          return e.index(t);
                        })
                        .map(function (e) {
                          var t = e.name,
                            n = e.unique,
                            r = e.multiEntry,
                            e = e.keyPath,
                            t = {
                              name: t,
                              compound: a(e),
                              keyPath: e,
                              unique: n,
                              multiEntry: r,
                              extractKey: sn(e),
                            };
                          return (i[un(e)] = t);
                        }),
                      getIndexByKeyPath: function (e) {
                        return i[un(e)];
                      },
                    };
                  return (
                    (i[`:id`] = r.primaryKey),
                    t != null && (i[un(t)] = r.primaryKey),
                    r
                  );
                }),
            },
            hasGetAll:
              0 < s.length &&
              `getAll` in u &&
              !(
                typeof navigator < `u` &&
                /Safari/.test(navigator.userAgent) &&
                !/(Chrome\/|Edge\/)/.test(navigator.userAgent) &&
                [].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1] < 604
              ),
            hasIdb3Features: `getAllRecords` in u,
          },
          s = n.schema,
          c = n.hasGetAll,
          l = n.hasIdb3Features,
          u = s.tables.map(i),
          d = {};
        return (
          u.forEach(function (e) {
            return (d[e.name] = e);
          }),
          {
            stack: `dbcore`,
            transaction: e.transaction.bind(e),
            table: function (e) {
              if (d[e]) return d[e];
              throw Error(`Table '${e}' not found`);
            },
            MIN_KEY: -1 / 0,
            MAX_KEY: on(t),
            schema: s,
          }
        );
      }
      function fn(e, n, r, i) {
        return (
          (r = r.IDBKeyRange),
          (n = dn(n, r, i)),
          {
            dbcore: e.dbcore.reduce(function (e, n) {
              return ((n = n.create), t(t({}, e), n(e)));
            }, n),
          }
        );
      }
      function pn(e, t) {
        var n = t.db,
          n = fn(e._middlewares, n, e._deps, t);
        ((e.core = n.dbcore),
          e.tables.forEach(function (t) {
            var n = t.name;
            e.core.schema.tables.some(function (e) {
              return e.name === n;
            }) &&
              ((t.core = e.core.table(n)), e[n] instanceof e.Table) &&
              (e[n].core = t.core);
          }));
      }
      function mn(e, t, n, r) {
        n.forEach(function (n) {
          var i = r[n];
          t.forEach(function (t) {
            var r = (function e(t, n) {
              return m(t, n) || ((t = s(t)) && e(t, n));
            })(t, n);
            (!r || (`value` in r && r.value === void 0)) &&
              (t === e.Transaction.prototype || t instanceof e.Transaction
                ? f(t, n, {
                    get: function () {
                      return this.table(n);
                    },
                    set: function (e) {
                      d(this, n, {
                        value: e,
                        writable: !0,
                        configurable: !0,
                        enumerable: !0,
                      });
                    },
                  })
                : (t[n] = new e.Table(n, i)));
          });
        });
      }
      function hn(e, t) {
        t.forEach(function (t) {
          for (var n in t) t[n] instanceof e.Table && delete t[n];
        });
      }
      function gn(e, t) {
        return e._cfg.version - t._cfg.version;
      }
      function _n(e, t, n, r) {
        var a = e._dbSchema,
          o =
            (n.objectStoreNames.contains(`$meta`) &&
              !a.$meta &&
              ((a.$meta = an(`$meta`, Tn(``)[0], [])),
              e._storeNames.push(`$meta`)),
            e._createTransaction(`readwrite`, e._storeNames, a)),
          s = (o.create(n), o._completion.catch(r), o._reject.bind(o)),
          c = k.transless || k;
        st(function () {
          if (((k.trans = o), (k.transless = c), t !== 0))
            return (
              pn(e, n),
              (l = t),
              ((r = o).storeNames.includes(`$meta`)
                ? r
                    .table(`$meta`)
                    .get(`version`)
                    .then(function (e) {
                      return e ?? l;
                    })
                : A.resolve(l)
              )
                .then(function (t) {
                  var r = e,
                    a = t,
                    s = o,
                    c = n,
                    l = [],
                    t = r._versions,
                    u = (r._dbSchema = Cn(0, r.idbdb, c));
                  return (t = t.filter(function (e) {
                    return e._cfg.version >= a;
                  })).length === 0
                    ? A.resolve()
                    : (t.forEach(function (e) {
                        (l.push(function () {
                          var t,
                            n,
                            o,
                            l = u,
                            d = e._cfg.dbschema,
                            f =
                              (wn(r, l, c),
                              wn(r, d, c),
                              (u = r._dbSchema = d),
                              yn(l, d)),
                            p =
                              (f.add.forEach(function (e) {
                                bn(c, e[0], e[1].primKey, e[1].indexes);
                              }),
                              f.change.forEach(function (e) {
                                if (e.recreate)
                                  throw new D.Upgrade(
                                    `Not yet support for changing primary key`,
                                  );
                                var t = c.objectStore(e.name);
                                (e.add.forEach(function (e) {
                                  return Sn(t, e);
                                }),
                                  e.change.forEach(function (e) {
                                    (t.deleteIndex(e.name), Sn(t, e));
                                  }),
                                  e.del.forEach(function (e) {
                                    return t.deleteIndex(e);
                                  }));
                              }),
                              e._cfg.contentUpgrade);
                          if (p && e._cfg.version > a)
                            return (
                              pn(r, c),
                              (s._memoizedTables = {}),
                              (t = S(d)),
                              f.del.forEach(function (e) {
                                t[e] = l[e];
                              }),
                              hn(r, [r.Transaction.prototype]),
                              mn(r, [r.Transaction.prototype], i(t), t),
                              (s.schema = t),
                              (n = ue(p)) && ct(),
                              (d = A.follow(function () {
                                var e;
                                (o = p(s)) &&
                                  n &&
                                  ((e = lt.bind(null, null)), o.then(e, e));
                              })),
                              o && typeof o.then == `function`
                                ? A.resolve(o)
                                : d.then(function () {
                                    return o;
                                  })
                            );
                        }),
                          l.push(function (t) {
                            var n = e._cfg.dbschema,
                              i = t;
                            ([].slice
                              .call(i.db.objectStoreNames)
                              .forEach(function (e) {
                                return (
                                  n[e] == null && i.db.deleteObjectStore(e)
                                );
                              }),
                              hn(r, [r.Transaction.prototype]),
                              mn(
                                r,
                                [r.Transaction.prototype],
                                r._storeNames,
                                r._dbSchema,
                              ),
                              (s.schema = r._dbSchema));
                          }),
                          l.push(function (t) {
                            r.idbdb.objectStoreNames.contains(`$meta`) &&
                              (Math.ceil(r.idbdb.version / 10) ===
                              e._cfg.version
                                ? (r.idbdb.deleteObjectStore(`$meta`),
                                  delete r._dbSchema.$meta,
                                  (r._storeNames = r._storeNames.filter(
                                    function (e) {
                                      return e !== `$meta`;
                                    },
                                  )))
                                : t
                                    .objectStore(`$meta`)
                                    .put(e._cfg.version, `version`));
                          }));
                      }),
                      (function e() {
                        return l.length
                          ? A.resolve(l.shift()(s.idbtrans)).then(e)
                          : A.resolve();
                      })().then(function () {
                        xn(u, c);
                      }));
                })
                .catch(s)
            );
          var r, l;
          (i(a).forEach(function (e) {
            bn(n, e, a[e].primKey, a[e].indexes);
          }),
            pn(e, n),
            A.follow(function () {
              return e.on.populate.fire(o);
            }).catch(s));
        });
      }
      function vn(e, t) {
        (xn(e._dbSchema, t),
          t.db.version % 10 != 0 ||
            t.objectStoreNames.contains(`$meta`) ||
            t.db
              .createObjectStore(`$meta`)
              .add(Math.ceil(t.db.version / 10 - 1), `version`));
        var n = Cn(0, e.idbdb, t);
        wn(e, e._dbSchema, t);
        for (var r = 0, i = yn(n, e._dbSchema).change; r < i.length; r++) {
          var a = ((e) => {
            if (e.change.length || e.recreate)
              return (
                console.warn(
                  `Unable to patch indexes of table ${e.name} because it has changes on the type of index or primary key.`,
                ),
                { value: void 0 }
              );
            var n = t.objectStore(e.name);
            e.add.forEach(function (t) {
              (De &&
                console.debug(
                  `Dexie upgrade patch: Creating missing index ${e.name}.${t.src}`,
                ),
                Sn(n, t));
            });
          })(i[r]);
          if (typeof a == `object`) return a.value;
        }
      }
      function yn(e, t) {
        var n,
          r = { del: [], add: [], change: [] };
        for (n in e) t[n] || r.del.push(n);
        for (n in t) {
          var i = e[n],
            a = t[n];
          if (i) {
            var o = {
              name: n,
              def: a,
              recreate: !1,
              del: [],
              add: [],
              change: [],
            };
            if (
              `` + (i.primKey.keyPath || ``) !=
                `` + (a.primKey.keyPath || ``) ||
              i.primKey.auto !== a.primKey.auto
            )
              ((o.recreate = !0), r.change.push(o));
            else {
              var s = i.idxByName,
                c = a.idxByName,
                l = void 0;
              for (l in s) c[l] || o.del.push(l);
              for (l in c) {
                var u = s[l],
                  d = c[l];
                u ? u.src !== d.src && o.change.push(d) : o.add.push(d);
              }
              (0 < o.del.length || 0 < o.add.length || 0 < o.change.length) &&
                r.change.push(o);
            }
          } else r.add.push([n, a]);
        }
        return r;
      }
      function bn(e, t, n, r) {
        var i = e.db.createObjectStore(
          t,
          n.keyPath
            ? { keyPath: n.keyPath, autoIncrement: n.auto }
            : { autoIncrement: n.auto },
        );
        r.forEach(function (e) {
          return Sn(i, e);
        });
      }
      function xn(e, t) {
        i(e).forEach(function (n) {
          t.db.objectStoreNames.contains(n) ||
            (De && console.debug(`Dexie: Creating missing table`, n),
            bn(t, n, e[n].primKey, e[n].indexes));
        });
      }
      function Sn(e, t) {
        e.createIndex(t.name, t.keyPath, {
          unique: t.unique,
          multiEntry: t.multi,
        });
      }
      function Cn(e, t, n) {
        var r = {};
        return (
          g(t.objectStoreNames, 0).forEach(function (e) {
            for (
              var t = n.objectStore(e),
                i = nn(
                  rn((c = t.keyPath)),
                  c || ``,
                  !0,
                  !1,
                  !!t.autoIncrement,
                  c && typeof c != `string`,
                  !0,
                ),
                a = [],
                o = 0;
              o < t.indexNames.length;
              ++o
            ) {
              var s = t.index(t.indexNames[o]),
                c = s.keyPath,
                s = nn(
                  s.name,
                  c,
                  !!s.unique,
                  !!s.multiEntry,
                  !1,
                  c && typeof c != `string`,
                  !1,
                );
              a.push(s);
            }
            r[e] = an(e, i, a);
          }),
          r
        );
      }
      function wn(e, t, n) {
        for (var i = n.db.objectStoreNames, a = 0; a < i.length; ++a) {
          var o = i[a],
            s = n.objectStore(o);
          e._hasGetAll = `getAll` in s;
          for (var c = 0; c < s.indexNames.length; ++c) {
            var l,
              u = s.indexNames[c],
              d = s.index(u).keyPath,
              d = typeof d == `string` ? d : `[` + g(d).join(`+`) + `]`;
            t[o] &&
              (l = t[o].idxByName[d]) &&
              ((l.name = u), delete t[o].idxByName[d], (t[o].idxByName[u] = l));
          }
        }
        typeof navigator < `u` &&
          /Safari/.test(navigator.userAgent) &&
          !/(Chrome\/|Edge\/)/.test(navigator.userAgent) &&
          r.WorkerGlobalScope &&
          r instanceof r.WorkerGlobalScope &&
          [].concat(navigator.userAgent.match(/Safari\/(\d*)/))[1] < 604 &&
          (e._hasGetAll = !1);
      }
      function Tn(e) {
        return e.split(`,`).map(function (e, t) {
          var n = e.split(`:`),
            r = (r = n[1])?.trim(),
            n = (e = n[0].trim()).replace(/([&*]|\+\+)/g, ``),
            i = /^\[/.test(n) ? n.match(/^\[(.*)\]$/)[1].split(`+`) : n;
          return nn(
            n,
            i || null,
            /\&/.test(e),
            /\*/.test(e),
            /\+\+/.test(e),
            a(i),
            t === 0,
            r,
          );
        });
      }
      ((Dn.prototype._createTableSchema = an),
        (Dn.prototype._parseIndexSyntax = Tn),
        (Dn.prototype._parseStoresSpec = function (e, t) {
          var n = this;
          i(e).forEach(function (r) {
            if (e[r] !== null) {
              var i = n._parseIndexSyntax(e[r]),
                a = i.shift();
              if (!a)
                throw new D.Schema(
                  `Invalid schema for table ` + r + `: ` + e[r],
                );
              if (((a.unique = !0), a.multi))
                throw new D.Schema(`Primary key cannot be multiEntry*`);
              (i.forEach(function (e) {
                if (e.auto)
                  throw new D.Schema(
                    `Only primary key can be marked as autoIncrement (++)`,
                  );
                if (!e.keyPath)
                  throw new D.Schema(
                    `Index must have a name and cannot be an empty string`,
                  );
              }),
                (a = n._createTableSchema(r, a, i)),
                (t[r] = a));
            }
          });
        }),
        (Dn.prototype.stores = function (e) {
          var t = this.db,
            e =
              ((this._cfg.storesSource = this._cfg.storesSource
                ? o(this._cfg.storesSource, e)
                : e),
              t._versions),
            n = {},
            r = {};
          return (
            e.forEach(function (e) {
              (o(n, e._cfg.storesSource),
                (r = e._cfg.dbschema = {}),
                e._parseStoresSpec(n, r));
            }),
            (t._dbSchema = r),
            hn(t, [t._allTables, t, t.Transaction.prototype]),
            mn(
              t,
              [t._allTables, t, t.Transaction.prototype, this._cfg.tables],
              i(r),
              r,
            ),
            (t._storeNames = i(r)),
            this
          );
        }),
        (Dn.prototype.upgrade = function (e) {
          return (
            (this._cfg.contentUpgrade = Ee(this._cfg.contentUpgrade || O, e)),
            this
          );
        }));
      var En = Dn;
      function Dn() {}
      var On = (() => {
        var e, t, n;
        return typeof FinalizationRegistry < `u` && typeof WeakRef < `u`
          ? ((e = new Set()),
            (t = new FinalizationRegistry(function (t) {
              e.delete(t);
            })),
            {
              toArray: function () {
                return Array.from(e)
                  .map(function (e) {
                    return e.deref();
                  })
                  .filter(function (e) {
                    return e !== void 0;
                  });
              },
              add: function (n) {
                var r = new WeakRef(n._novip);
                (e.add(r),
                  t.register(n._novip, r, r),
                  e.size > n._options.maxConnections &&
                    ((r = e.values().next().value),
                    e.delete(r),
                    t.unregister(r)));
              },
              remove: function (n) {
                if (n)
                  for (var r = e.values(), i = r.next(); !i.done; ) {
                    var a = i.value;
                    if (a.deref() === n._novip)
                      return (e.delete(a), void t.unregister(a));
                    i = r.next();
                  }
              },
            })
          : ((n = []),
            {
              toArray: function () {
                return n;
              },
              add: function (e) {
                n.push(e._novip);
              },
              remove: function (e) {
                e && (e = n.indexOf(e._novip)) !== -1 && n.splice(e, 1);
              },
            });
      })();
      function kn(e, t) {
        var n = e._dbNamesDB;
        return (
          n ||
            (n = e._dbNamesDB =
              new pr(yt, { addons: [], indexedDB: e, IDBKeyRange: t }))
              .version(1)
              .stores({ dbnames: `name` }),
          n.table(`dbnames`)
        );
      }
      function An(e) {
        return e && typeof e.databases == `function`;
      }
      function jn(e) {
        return st(function () {
          return ((k.letThrough = !0), e());
        });
      }
      function Mn(e) {
        return !(`from` in e);
      }
      var H = function (e, t) {
        var n;
        if (!this) return ((n = new H()), e && `d` in e && o(n, e), n);
        o(
          this,
          arguments.length
            ? { d: 1, from: e, to: 1 < arguments.length ? t : e }
            : { d: 0 },
        );
      };
      function Nn(e, t, n) {
        var r = F(t, n);
        if (!isNaN(r)) {
          if (0 < r) throw RangeError();
          if (Mn(e)) return o(e, { from: t, to: n, d: 1 });
          var r = e.l,
            i = e.r;
          if (F(n, e.from) < 0)
            return (
              r
                ? Nn(r, t, n)
                : (e.l = { from: t, to: n, d: 1, l: null, r: null }),
              Ln(e)
            );
          if (0 < F(t, e.to))
            return (
              i
                ? Nn(i, t, n)
                : (e.r = { from: t, to: n, d: 1, l: null, r: null }),
              Ln(e)
            );
          (F(t, e.from) < 0 &&
            ((e.from = t), (e.l = null), (e.d = i ? i.d + 1 : 1)),
            0 < F(n, e.to) &&
              ((e.to = n), (e.r = null), (e.d = e.l ? e.l.d + 1 : 1)),
            (t = !e.r),
            r && !e.l && Pn(e, r),
            i && t && Pn(e, i));
        }
      }
      function Pn(e, t) {
        Mn(t) ||
          (function e(t, n) {
            var r = n.from,
              i = n.l,
              a = n.r;
            (Nn(t, r, n.to), i && e(t, i), a && e(t, a));
          })(e, t);
      }
      function Fn(e, t) {
        var n = In(t),
          r = n.next();
        if (!r.done)
          for (
            var i = r.value, a = In(e), o = a.next(i.from), s = o.value;
            !r.done && !o.done;

          ) {
            if (F(s.from, i.to) <= 0 && 0 <= F(s.to, i.from)) return !0;
            F(i.from, s.from) < 0
              ? (i = (r = n.next(s.from)).value)
              : (s = (o = a.next(i.from)).value);
          }
        return !1;
      }
      function In(e) {
        var t = Mn(e) ? null : { s: 0, n: e };
        return {
          next: function (e) {
            for (var n = 0 < arguments.length; t; )
              switch (t.s) {
                case 0:
                  if (((t.s = 1), n))
                    for (; t.n.l && F(e, t.n.from) < 0; )
                      t = { up: t, n: t.n.l, s: 1 };
                  else for (; t.n.l; ) t = { up: t, n: t.n.l, s: 1 };
                case 1:
                  if (((t.s = 2), !n || F(e, t.n.to) <= 0))
                    return { value: t.n, done: !1 };
                case 2:
                  if (t.n.r) {
                    ((t.s = 3), (t = { up: t, n: t.n.r, s: 0 }));
                    continue;
                  }
                case 3:
                  t = t.up;
              }
            return { done: !0 };
          },
        };
      }
      function Ln(e) {
        var n,
          r,
          i,
          a = ((a = e.r)?.d || 0) - ((a = e.l)?.d || 0),
          a = 1 < a ? `r` : a < -1 ? `l` : ``;
        (a &&
          ((n = a == `r` ? `l` : `r`),
          (r = t({}, e)),
          (i = e[a]),
          (e.from = i.from),
          (e.to = i.to),
          (e[a] = i[a]),
          (r[a] = i[n]),
          ((e[n] = r).d = Rn(r))),
          (e.d = Rn(e)));
      }
      function Rn(e) {
        var t = e.r,
          e = e.l;
        return (t ? (e ? Math.max(t.d, e.d) : t.d) : e ? e.d : 0) + 1;
      }
      function zn(e, t) {
        return (
          i(t).forEach(function (n) {
            e[n]
              ? Pn(e[n], t[n])
              : (e[n] = (function e(t) {
                  var n,
                    r,
                    i = {};
                  for (n in t)
                    l(t, n) &&
                      ((r = t[n]),
                      (i[n] =
                        !r || typeof r != `object` || ne.has(r.constructor)
                          ? r
                          : e(r)));
                  return i;
                })(t[n]));
          }),
          e
        );
      }
      function Bn(e, t) {
        return (
          e.all ||
          t.all ||
          Object.keys(e).some(function (n) {
            return t[n] && Fn(t[n], e[n]);
          })
        );
      }
      u(
        H.prototype,
        (((E = {
          add: function (e) {
            return (Pn(this, e), this);
          },
          addKey: function (e) {
            return (Nn(this, e, e), this);
          },
          addKeys: function (e) {
            var t = this;
            return (
              e.forEach(function (e) {
                return Nn(t, e, e);
              }),
              this
            );
          },
          hasKey: function (e) {
            var t = In(this).next(e).value;
            return t && F(t.from, e) <= 0 && 0 <= F(t.to, e);
          },
        })[se] = function () {
          return In(this);
        }),
        E),
      );
      var Vn = {},
        Hn = {},
        Un = !1;
      function Wn(e) {
        (zn(Hn, e),
          Un ||
            ((Un = !0),
            setTimeout(function () {
              ((Un = !1), Gn(Hn, !(Hn = {})));
            }, 0)));
      }
      function Gn(e, t) {
        t === void 0 && (t = !1);
        var n = new Set();
        if (e.all)
          for (var r = 0, i = Object.values(Vn); r < i.length; r++)
            Kn((s = i[r]), e, n, t);
        else
          for (var a in e) {
            var o,
              s,
              a = /^idb\:\/\/(.*)\/(.*)\//.exec(a);
            a &&
              ((o = a[1]), (a = a[2]), (s = Vn[`idb://${o}/${a}`])) &&
              Kn(s, e, n, t);
          }
        n.forEach(function (e) {
          return e();
        });
      }
      function Kn(e, t, n, r) {
        for (
          var i = [], a = 0, o = Object.entries(e.queries.query);
          a < o.length;
          a++
        ) {
          for (
            var s = o[a], c = s[0], l = [], u = 0, d = s[1];
            u < d.length;
            u++
          ) {
            var f = d[u];
            Bn(t, f.obsSet)
              ? f.subscribers.forEach(function (e) {
                  return n.add(e);
                })
              : r && l.push(f);
          }
          r && i.push([c, l]);
        }
        if (r)
          for (var p = 0, m = i; p < m.length; p++) {
            var h = m[p],
              c = h[0],
              l = h[1];
            e.queries.query[c] = l;
          }
      }
      function qn(e) {
        var t = e._state,
          n = e._deps.indexedDB;
        if (t.isBeingOpened || e.idbdb)
          return t.dbReadyPromise.then(function () {
            return t.dbOpenError ? P(t.dbOpenError) : e;
          });
        ((t.isBeingOpened = !0), (t.dbOpenError = null), (t.openComplete = !1));
        var r = t.openCanceller,
          a = Math.round(10 * e.verno),
          o = !1;
        function s() {
          if (t.openCanceller !== r)
            throw new D.DatabaseClosed(`db.open() was cancelled`);
        }
        function c() {
          return new A(function (r, l) {
            if ((s(), !n)) throw new D.MissingAPI();
            var u = e.name,
              p = t.autoSchema || !a ? n.open(u) : n.open(u, a);
            if (!p) throw new D.MissingAPI();
            ((p.onerror = Yt(l)),
              (p.onblocked = j(e._fireOnBlocked)),
              (p.onupgradeneeded = j(function (r) {
                var i;
                ((d = p.transaction),
                  t.autoSchema && !e._options.allowEmptyDB
                    ? ((p.onerror = Xt),
                      d.abort(),
                      p.result.close(),
                      ((i = n.deleteDatabase(u)).onsuccess = i.onerror =
                        j(function () {
                          l(new D.NoSuchDatabase(`Database ${u} doesnt exist`));
                        })))
                    : ((d.onerror = Yt(l)),
                      (i = r.oldVersion > 2 ** 62 ? 0 : r.oldVersion),
                      (f = i < 1),
                      (e.idbdb = p.result),
                      o && vn(e, d),
                      _n(e, i / 10, d, l)));
              }, l)),
              (p.onsuccess = j(function () {
                d = null;
                var n,
                  s,
                  l,
                  m,
                  h,
                  _,
                  v = (e.idbdb = p.result),
                  y = g(v.objectStoreNames);
                if (0 < y.length)
                  try {
                    var b = v.transaction(
                      (h = y).length === 1 ? h[0] : h,
                      `readonly`,
                    );
                    if (t.autoSchema)
                      ((_ = v),
                        (m = b),
                        ((l = e).verno = _.version / 10),
                        (m = l._dbSchema = Cn(0, _, m)),
                        (l._storeNames = g(_.objectStoreNames, 0)),
                        mn(l, [l._allTables], i(m), m));
                    else if (
                      (wn(e, e._dbSchema, b),
                      (s = b),
                      ((s = yn(Cn(0, (n = e).idbdb, s), n._dbSchema)).add
                        .length ||
                        s.change.some(function (e) {
                          return e.add.length || e.change.length;
                        })) &&
                        !o)
                    )
                      return (
                        console.warn(
                          `Dexie SchemaDiff: Schema was extended without increasing the number passed to db.version(). Dexie will add missing parts and increment native version number to workaround this.`,
                        ),
                        v.close(),
                        (a = v.version + 1),
                        (o = !0),
                        r(c())
                      );
                    pn(e, b);
                  } catch {}
                (On.add(e),
                  (v.onversionchange = j(function (n) {
                    ((t.vcFired = !0), e.on(`versionchange`).fire(n));
                  })),
                  (v.onclose = j(function () {
                    e.close({ disableAutoOpen: !1 });
                  })),
                  f &&
                    ((y = e._deps),
                    (h = u),
                    An((_ = y.indexedDB)) ||
                      h === yt ||
                      kn(_, y.IDBKeyRange).put({ name: h }).catch(O)),
                  r());
              }, l)));
          }).catch(function (e) {
            switch (e?.name) {
              case `UnknownError`:
                if (0 < t.PR1398_maxLoop)
                  return (
                    t.PR1398_maxLoop--,
                    console.warn(
                      `Dexie: Workaround for Chrome UnknownError on open()`,
                    ),
                    c()
                  );
                break;
              case `VersionError`:
                if (0 < a) return ((a = 0), c());
            }
            return A.reject(e);
          });
        }
        var l,
          u = t.dbReadyResolve,
          d = null,
          f = !1;
        return A.race([
          r,
          (typeof navigator > `u`
            ? A.resolve()
            : !navigator.userAgentData &&
                /Safari\//.test(navigator.userAgent) &&
                !/Chrom(e|ium)\//.test(navigator.userAgent) &&
                indexedDB.databases
              ? new Promise(function (e) {
                  function t() {
                    return indexedDB.databases().finally(e);
                  }
                  ((l = setInterval(t, 100)), t());
                }).finally(function () {
                  return clearInterval(l);
                })
              : Promise.resolve()
          ).then(c),
        ])
          .then(function () {
            return (
              s(),
              (t.onReadyBeingFired = []),
              A.resolve(
                jn(function () {
                  return e.on.ready.fire(e.vip);
                }),
              ).then(function n() {
                var r;
                if (0 < t.onReadyBeingFired.length)
                  return (
                    (r = t.onReadyBeingFired.reduce(Ee, O)),
                    (t.onReadyBeingFired = []),
                    A.resolve(
                      jn(function () {
                        return r(e.vip);
                      }),
                    ).then(n)
                  );
              })
            );
          })
          .finally(function () {
            t.openCanceller === r &&
              ((t.onReadyBeingFired = null), (t.isBeingOpened = !1));
          })
          .catch(function (n) {
            t.dbOpenError = n;
            try {
              d && d.abort();
            } catch {}
            return (r === t.openCanceller && e._close(), P(n));
          })
          .finally(function () {
            ((t.openComplete = !0), u());
          })
          .then(function () {
            var t;
            return (
              f &&
                ((t = {}),
                e.tables.forEach(function (n) {
                  (n.schema.indexes.forEach(function (r) {
                    r.name &&
                      (t[`idb://${e.name}/${n.name}/${r.name}`] = new H(
                        -1 / 0,
                        [[[]]],
                      ));
                  }),
                    (t[`idb://${e.name}/${n.name}/`] = t[
                      `idb://${e.name}/${n.name}/:dels`
                    ] =
                      new H(-1 / 0, [[[]]])));
                }),
                $t(Zt).fire(t),
                Gn(t, !0)),
              e
            );
          });
      }
      function Jn(e) {
        function t(t) {
          return e.next(t);
        }
        var n = i(t),
          r = i(function (t) {
            return e.throw(t);
          });
        function i(e) {
          return function (t) {
            var t = e(t),
              i = t.value;
            return t.done
              ? i
              : i && typeof i.then == `function`
                ? i.then(n, r)
                : a(i)
                  ? Promise.all(i).then(n, r)
                  : n(i);
          };
        }
        return i(t)();
      }
      function Yn(e, t, n) {
        for (var r = a(e) ? e.slice() : [e], i = 0; i < n; ++i) r.push(t);
        return r;
      }
      var Xn = {
        stack: `dbcore`,
        name: `VirtualIndexMiddleware`,
        level: 1,
        create: function (e) {
          return t(t({}, e), {
            table: function (n) {
              var r = e.table(n),
                n = r.schema,
                i = Object.create(null),
                a = [];
              function o(e, n, r) {
                var s = un(e),
                  c = (i[s] = i[s] || []),
                  l = e == null ? 0 : typeof e == `string` ? 1 : e.length,
                  u = 0 < n,
                  s = t(t({}, r), {
                    name: u ? `${s}(virtual-from:${r.name})` : r.name,
                    lowLevelIndex: r,
                    isVirtual: u,
                    keyTail: n,
                    keyLength: l,
                    extractKey: sn(e),
                    unique: !u && r.unique,
                  });
                return (
                  c.push(s),
                  s.isPrimaryKey || a.push(s),
                  1 < l && o(l === 2 ? e[0] : e.slice(0, l - 1), n + 1, r),
                  c.sort(function (e, t) {
                    return e.keyTail - t.keyTail;
                  }),
                  s
                );
              }
              var s = o(n.primaryKey.keyPath, 0, n.primaryKey);
              i[`:id`] = [s];
              for (var c = 0, l = n.indexes; c < l.length; c++) {
                var u = l[c];
                o(u.keyPath, 0, u);
              }
              function d(n) {
                var r,
                  i = n.query.index;
                return i.isVirtual
                  ? t(t({}, n), {
                      query: {
                        index: i.lowLevelIndex,
                        range:
                          ((r = n.query.range),
                          (i = i.keyTail),
                          {
                            type: r.type === 1 ? 2 : r.type,
                            lower: Yn(
                              r.lower,
                              r.lowerOpen ? e.MAX_KEY : e.MIN_KEY,
                              i,
                            ),
                            lowerOpen: !0,
                            upper: Yn(
                              r.upper,
                              r.upperOpen ? e.MIN_KEY : e.MAX_KEY,
                              i,
                            ),
                            upperOpen: !0,
                          }),
                      },
                    })
                  : n;
              }
              return t(t({}, r), {
                schema: t(t({}, n), {
                  primaryKey: s,
                  indexes: a,
                  getIndexByKeyPath: function (e) {
                    return (e = i[un(e)]) && e[0];
                  },
                }),
                count: function (e) {
                  return r.count(d(e));
                },
                query: function (e) {
                  return r.query(d(e));
                },
                openCursor: function (t) {
                  var n = t.query.index,
                    i = n.keyTail,
                    a = n.keyLength;
                  return n.isVirtual
                    ? r.openCursor(d(t)).then(function (e) {
                        return e && o(e);
                      })
                    : r.openCursor(t);
                  function o(n) {
                    return Object.create(n, {
                      continue: {
                        value: function (r) {
                          r == null
                            ? t.unique
                              ? n.continue(
                                  n.key
                                    .slice(0, a)
                                    .concat(
                                      t.reverse ? e.MIN_KEY : e.MAX_KEY,
                                      i,
                                    ),
                                )
                              : n.continue()
                            : n.continue(
                                Yn(r, t.reverse ? e.MAX_KEY : e.MIN_KEY, i),
                              );
                        },
                      },
                      continuePrimaryKey: {
                        value: function (t, r) {
                          n.continuePrimaryKey(Yn(t, e.MAX_KEY, i), r);
                        },
                      },
                      primaryKey: {
                        get: function () {
                          return n.primaryKey;
                        },
                      },
                      key: {
                        get: function () {
                          var e = n.key;
                          return a === 1 ? e[0] : e.slice(0, a);
                        },
                      },
                      value: {
                        get: function () {
                          return n.value;
                        },
                      },
                    });
                  }
                },
              });
            },
          });
        },
      };
      function Zn(e, t, n, r) {
        return (
          (n ||= {}),
          (r ||= ``),
          i(e).forEach(function (i) {
            var a, o, s;
            l(t, i)
              ? ((a = e[i]),
                (o = t[i]),
                typeof a == `object` && typeof o == `object` && a && o
                  ? (s = oe(a)) === oe(o)
                    ? s === `Object`
                      ? Zn(a, o, n, r + i + `.`)
                      : a !== o && (n[r + i] = t[i])
                    : (n[r + i] = t[i])
                  : a !== o && (n[r + i] = t[i]))
              : (n[r + i] = void 0);
          }),
          i(t).forEach(function (i) {
            l(e, i) || (n[r + i] = t[i]);
          }),
          n
        );
      }
      function Qn(e, t) {
        return t.type === `delete`
          ? t.keys
          : t.keys || t.values.map(e.extractKey);
      }
      var $n = {
        stack: `dbcore`,
        name: `HooksMiddleware`,
        level: 2,
        create: function (e) {
          return t(t({}, e), {
            table: function (r) {
              var i = e.table(r),
                a = i.schema.primaryKey;
              return t(t({}, i), {
                mutate: function (e) {
                  var o = k.trans,
                    s = o.table(r).hook,
                    c = s.deleting,
                    u = s.creating,
                    d = s.updating;
                  switch (e.type) {
                    case `add`:
                      if (u.fire === O) break;
                      return o._promise(
                        `readwrite`,
                        function () {
                          return f(e);
                        },
                        !0,
                      );
                    case `put`:
                      if (u.fire === O && d.fire === O) break;
                      return o._promise(
                        `readwrite`,
                        function () {
                          return f(e);
                        },
                        !0,
                      );
                    case `delete`:
                      if (c.fire === O) break;
                      return o._promise(
                        `readwrite`,
                        function () {
                          return f(e);
                        },
                        !0,
                      );
                    case `deleteRange`:
                      if (c.fire === O) break;
                      return o._promise(
                        `readwrite`,
                        function () {
                          return (function e(n, r, o) {
                            return i
                              .query({
                                trans: n,
                                values: !1,
                                query: { index: a, range: r },
                                limit: o,
                              })
                              .then(function (i) {
                                var a = i.result;
                                return f({
                                  type: `delete`,
                                  keys: a,
                                  trans: n,
                                }).then(function (i) {
                                  return 0 < i.numFailures
                                    ? Promise.reject(i.failures[0])
                                    : a.length < o
                                      ? {
                                          failures: [],
                                          numFailures: 0,
                                          lastResult: void 0,
                                        }
                                      : e(
                                          n,
                                          t(t({}, r), {
                                            lower: a[a.length - 1],
                                            lowerOpen: !0,
                                          }),
                                          o,
                                        );
                                });
                              });
                          })(e.trans, e.range, 1e4);
                        },
                        !0,
                      );
                  }
                  return i.mutate(e);
                  function f(e) {
                    var r,
                      o,
                      s,
                      f = k.trans,
                      p = e.keys || Qn(a, e);
                    if (p)
                      return (
                        (e =
                          e.type === `add` || e.type === `put`
                            ? t(t({}, e), { keys: p })
                            : t({}, e)).type !== `delete` &&
                          (e.values = n([], e.values, !0)),
                        e.keys && (e.keys = n([], e.keys, !0)),
                        (r = i),
                        (s = p),
                        ((o = e).type === `add`
                          ? Promise.resolve([])
                          : r.getMany({
                              trans: o.trans,
                              keys: s,
                              cache: `immutable`,
                            })
                        ).then(function (t) {
                          var n = p.map(function (n, r) {
                            var i,
                              o,
                              s,
                              p = t[r],
                              m = { onerror: null, onsuccess: null };
                            return (
                              e.type === `delete`
                                ? c.fire.call(m, n, p, f)
                                : e.type === `add` || p === void 0
                                  ? ((i = u.fire.call(m, n, e.values[r], f)),
                                    n == null &&
                                      i != null &&
                                      ((e.keys[r] = n = i),
                                      a.outbound ||
                                        x(e.values[r], a.keyPath, n)))
                                  : ((i = Zn(p, e.values[r])),
                                    (o = d.fire.call(m, i, n, p, f)) &&
                                      ((s = e.values[r]),
                                      Object.keys(o).forEach(function (e) {
                                        l(s, e) ? (s[e] = o[e]) : x(s, e, o[e]);
                                      }))),
                              m
                            );
                          });
                          return i
                            .mutate(e)
                            .then(function (r) {
                              for (
                                var i = r.failures,
                                  a = r.results,
                                  o = r.numFailures,
                                  r = r.lastResult,
                                  s = 0;
                                s < p.length;
                                ++s
                              ) {
                                var c = (a || p)[s],
                                  l = n[s];
                                c == null
                                  ? l.onerror && l.onerror(i[s])
                                  : l.onsuccess &&
                                    l.onsuccess(
                                      e.type === `put` && t[s]
                                        ? e.values[s]
                                        : c,
                                    );
                              }
                              return {
                                failures: i,
                                results: a,
                                numFailures: o,
                                lastResult: r,
                              };
                            })
                            .catch(function (e) {
                              return (
                                n.forEach(function (t) {
                                  return t.onerror && t.onerror(e);
                                }),
                                Promise.reject(e)
                              );
                            });
                        })
                      );
                    throw Error(`Keys missing`);
                  }
                },
              });
            },
          });
        },
      };
      function er(e, t, n) {
        try {
          if (!t || t.keys.length < e.length) return null;
          for (var r = [], i = 0, a = 0; i < t.keys.length && a < e.length; ++i)
            F(t.keys[i], e[a]) === 0 &&
              (r.push(n ? ie(t.values[i]) : t.values[i]), ++a);
          return r.length === e.length ? r : null;
        } catch {
          return null;
        }
      }
      var tr = {
        stack: `dbcore`,
        level: -1,
        create: function (e) {
          return {
            table: function (n) {
              var r = e.table(n);
              return t(t({}, r), {
                getMany: function (e) {
                  var t;
                  return e.cache
                    ? (t = er(e.keys, e.trans._cache, e.cache === `clone`))
                      ? A.resolve(t)
                      : r.getMany(e).then(function (t) {
                          return (
                            (e.trans._cache = {
                              keys: e.keys,
                              values: e.cache === `clone` ? ie(t) : t,
                            }),
                            t
                          );
                        })
                    : r.getMany(e);
                },
                mutate: function (e) {
                  return (
                    e.type !== `add` && (e.trans._cache = null),
                    r.mutate(e)
                  );
                },
              });
            },
          };
        },
      };
      function nr(e, t) {
        return (
          e.trans.mode === `readonly` &&
          !!e.subscr &&
          !e.trans.explicit &&
          e.trans.db._options.cache !== `disabled` &&
          !t.schema.primaryKey.outbound
        );
      }
      function rr(e, t) {
        switch (e) {
          case `query`:
            return t.values && !t.unique;
          case `get`:
          case `getMany`:
          case `count`:
          case `openCursor`:
            return !1;
        }
      }
      var ir = {
        stack: `dbcore`,
        level: 0,
        name: `Observability`,
        create: function (e) {
          var n = e.schema.name,
            r = new H(e.MIN_KEY, e.MAX_KEY);
          return t(t({}, e), {
            transaction: function (t, n, r) {
              if (k.subscr && n !== `readonly`)
                throw new D.ReadOnly(
                  `Readwrite transaction in liveQuery context. Querier source: ${k.querier}`,
                );
              return e.transaction(t, n, r);
            },
            table: function (o) {
              function s(t) {
                var t = t.query;
                return [
                  t.index,
                  new H((t = t.range).lower ?? e.MIN_KEY, t.upper ?? e.MAX_KEY),
                ];
              }
              var c = e.table(o),
                l = c.schema,
                u = l.primaryKey,
                d = l.indexes,
                f = u.extractKey,
                p = u.outbound,
                m =
                  u.autoIncrement &&
                  d.filter(function (e) {
                    return e.compound && e.keyPath.includes(u.keyPath);
                  }),
                h = t(t({}, c), {
                  mutate: function (t) {
                    function i(e) {
                      return (
                        (e = `idb://${n}/${o}/${e}`),
                        h[e] || (h[e] = new H())
                      );
                    }
                    var s,
                      d,
                      f,
                      p = t.trans,
                      h = (t.mutatedParts ||= {}),
                      g = i(``),
                      _ = i(`:dels`),
                      v = t.type,
                      y =
                        t.type === `deleteRange`
                          ? [t.range]
                          : t.type === `delete`
                            ? [t.keys]
                            : t.values.length < 50
                              ? [
                                  Qn(u, t).filter(function (e) {
                                    return e;
                                  }),
                                  t.values,
                                ]
                              : [],
                      b = y[0],
                      y = y[1],
                      x = t.trans._cache;
                    return (
                      a(b)
                        ? (g.addKeys(b),
                          (v =
                            v === `delete` || b.length === y.length
                              ? er(b, x)
                              : null) || _.addKeys(b),
                          (v || y) &&
                            ((s = i),
                            (d = v),
                            (f = y),
                            l.indexes.forEach(function (e) {
                              var t = s(e.name || ``);
                              function n(t) {
                                return t == null ? null : e.extractKey(t);
                              }
                              function r(n) {
                                e.multiEntry && a(n)
                                  ? n.forEach(function (e) {
                                      return t.addKey(e);
                                    })
                                  : t.addKey(n);
                              }
                              (d || f).forEach(function (e, t) {
                                var i = d && n(d[t]),
                                  t = f && n(f[t]);
                                F(i, t) !== 0 &&
                                  (i != null && r(i), t != null) &&
                                  r(t);
                              });
                            })))
                        : b
                          ? ((y = {
                              from: (x = b.lower) ?? e.MIN_KEY,
                              to: (v = b.upper) ?? e.MAX_KEY,
                            }),
                            _.add(y),
                            g.add(y))
                          : (g.add(r),
                            _.add(r),
                            l.indexes.forEach(function (e) {
                              return i(e.name).add(r);
                            })),
                      c.mutate(t).then(function (e) {
                        return (
                          !b ||
                            (t.type !== `add` && t.type !== `put`) ||
                            (g.addKeys(e.results),
                            m &&
                              m.forEach(function (n) {
                                for (
                                  var r = t.values.map(function (e) {
                                      return n.extractKey(e);
                                    }),
                                    a = n.keyPath.findIndex(function (e) {
                                      return e === u.keyPath;
                                    }),
                                    o = 0,
                                    s = e.results.length;
                                  o < s;
                                  ++o
                                )
                                  r[o][a] = e.results[o];
                                i(n.name).addKeys(r);
                              })),
                          (p.mutatedParts = zn(p.mutatedParts || {}, h)),
                          e
                        );
                      })
                    );
                  },
                }),
                g = {
                  get: function (e) {
                    return [u, new H(e.key)];
                  },
                  getMany: function (e) {
                    return [u, new H().addKeys(e.keys)];
                  },
                  count: s,
                  query: s,
                  openCursor: s,
                };
              return (
                i(g).forEach(function (e) {
                  h[e] = function (i) {
                    var a = k.subscr,
                      s = !!a,
                      l = nr(k, c) && rr(e, i) ? (i.obsSet = {}) : a;
                    if (s) {
                      var u,
                        a = function (e) {
                          return (
                            (e = `idb://${n}/${o}/${e}`),
                            l[e] || (l[e] = new H())
                          );
                        },
                        d = a(``),
                        m = a(`:dels`),
                        s = g[e](i),
                        h = s[0],
                        s = s[1];
                      if (
                        ((e === `query` && h.isPrimaryKey && !i.values
                          ? m
                          : a(h.name || ``)
                        ).add(s),
                        !h.isPrimaryKey)
                      ) {
                        if (e !== `count`)
                          return (
                            (u =
                              e === `query` &&
                              p &&
                              i.values &&
                              c.query(t(t({}, i), { values: !1 }))),
                            c[e].apply(this, arguments).then(function (t) {
                              if (e === `query`) {
                                if (p && i.values)
                                  return u.then(function (e) {
                                    return ((e = e.result), d.addKeys(e), t);
                                  });
                                var n = i.values ? t.result.map(f) : t.result;
                                (i.values ? d : m).addKeys(n);
                              } else {
                                var r, a;
                                if (e === `openCursor`)
                                  return (
                                    (a = i.values),
                                    (r = t) &&
                                      Object.create(r, {
                                        key: {
                                          get: function () {
                                            return (
                                              m.addKey(r.primaryKey),
                                              r.key
                                            );
                                          },
                                        },
                                        primaryKey: {
                                          get: function () {
                                            var e = r.primaryKey;
                                            return (m.addKey(e), e);
                                          },
                                        },
                                        value: {
                                          get: function () {
                                            return (
                                              a && d.addKey(r.primaryKey),
                                              r.value
                                            );
                                          },
                                        },
                                      })
                                  );
                              }
                              return t;
                            })
                          );
                        m.add(r);
                      }
                    }
                    return c[e].apply(this, arguments);
                  };
                }),
                h
              );
            },
          });
        },
      };
      function ar(e, n, r) {
        var i;
        return r.numFailures === 0
          ? n
          : n.type === `deleteRange` ||
              ((i = n.keys
                ? n.keys.length
                : `values` in n && n.values
                  ? n.values.length
                  : 1),
              r.numFailures === i)
            ? null
            : ((i = t({}, n)),
              a(i.keys) &&
                (i.keys = i.keys.filter(function (e, t) {
                  return !(t in r.failures);
                })),
              `values` in i &&
                a(i.values) &&
                (i.values = i.values.filter(function (e, t) {
                  return !(t in r.failures);
                })),
              i);
      }
      function or(e, t) {
        return (
          (n = e),
          ((r = t).lower === void 0 ||
            (r.lowerOpen ? 0 < F(n, r.lower) : 0 <= F(n, r.lower))) &&
            ((n = e),
            (r = t).upper === void 0 ||
              (r.upperOpen ? F(n, r.upper) < 0 : F(n, r.upper) <= 0))
        );
        var n, r;
      }
      function sr(e, t, n, r, i, o) {
        var s, c, l, u, d, f, p;
        return !n ||
          n.length === 0 ||
          ((s = t.query.index),
          (c = s.multiEntry),
          (l = t.query.range),
          (u = r.schema.primaryKey.extractKey),
          (d = s.extractKey),
          (f = (s.lowLevelIndex || s).extractKey),
          (r = n.reduce(function (e, n) {
            var r = e,
              i = [];
            if (n.type === `add` || n.type === `put`)
              for (var o = new H(), s = n.values.length - 1; 0 <= s; --s) {
                var f,
                  p = n.values[s],
                  m = u(p);
                !o.hasKey(m) &&
                  ((f = d(p)),
                  c && a(f)
                    ? f.some(function (e) {
                        return or(e, l);
                      })
                    : or(f, l)) &&
                  (o.addKey(m), i.push(p));
              }
            switch (n.type) {
              case `add`:
                var h = new H().addKeys(
                    t.values
                      ? e.map(function (e) {
                          return u(e);
                        })
                      : e,
                  ),
                  r = e.concat(
                    t.values
                      ? i.filter(function (e) {
                          return (
                            (e = u(e)),
                            !h.hasKey(e) && (h.addKey(e), !0)
                          );
                        })
                      : i
                          .map(function (e) {
                            return u(e);
                          })
                          .filter(function (e) {
                            return !h.hasKey(e) && (h.addKey(e), !0);
                          }),
                  );
                break;
              case `put`:
                var g = new H().addKeys(
                  n.values.map(function (e) {
                    return u(e);
                  }),
                );
                r = e
                  .filter(function (e) {
                    return !g.hasKey(t.values ? u(e) : e);
                  })
                  .concat(
                    t.values
                      ? i
                      : i.map(function (e) {
                          return u(e);
                        }),
                  );
                break;
              case `delete`:
                var _ = new H().addKeys(n.keys);
                r = e.filter(function (e) {
                  return !_.hasKey(t.values ? u(e) : e);
                });
                break;
              case `deleteRange`:
                var v = n.range;
                r = e.filter(function (e) {
                  return !or(u(e), v);
                });
            }
            return r;
          }, e)) === e)
          ? e
          : ((p = function (e, t) {
              return F(f(e), f(t)) || F(u(e), u(t));
            }),
            r.sort(
              t.direction === `prev` || t.direction === `prevunique`
                ? function (e, t) {
                    return p(t, e);
                  }
                : p,
            ),
            t.limit &&
              t.limit < 1 / 0 &&
              (r.length > t.limit
                ? (r.length = t.limit)
                : e.length === t.limit && r.length < t.limit && (i.dirty = !0)),
            o ? Object.freeze(r) : r);
      }
      function cr(e, t) {
        return (
          F(e.lower, t.lower) === 0 &&
          F(e.upper, t.upper) === 0 &&
          !!e.lowerOpen == !!t.lowerOpen &&
          !!e.upperOpen == !!t.upperOpen
        );
      }
      function lr(e, t) {
        return (
          ((e, t, n, r) => {
            if (e === void 0) return t === void 0 ? 0 : -1;
            if (t === void 0) return 1;
            if ((e = F(e, t)) === 0) {
              if (n && r) return 0;
              if (n) return 1;
              if (r) return -1;
            }
            return e;
          })(e.lower, t.lower, e.lowerOpen, t.lowerOpen) <= 0 &&
          0 <=
            ((e, t, n, r) => {
              if (e === void 0) return t === void 0 ? 0 : 1;
              if (t === void 0) return -1;
              if ((e = F(e, t)) === 0) {
                if (n && r) return 0;
                if (n) return -1;
                if (r) return 1;
              }
              return e;
            })(e.upper, t.upper, e.upperOpen, t.upperOpen)
        );
      }
      function ur(e, t, n, r) {
        (e.subscribers.add(n),
          r.addEventListener(`abort`, function () {
            var r, i;
            (e.subscribers.delete(n),
              e.subscribers.size === 0 &&
                ((r = e),
                (i = t),
                setTimeout(function () {
                  r.subscribers.size === 0 && le(i, r);
                }, 3e3)));
          }));
      }
      var dr = {
        stack: `dbcore`,
        level: 0,
        name: `Cache`,
        create: function (e) {
          var n = e.schema.name;
          return t(t({}, e), {
            transaction: function (t, r, i) {
              var a,
                o,
                s = e.transaction(t, r, i);
              return (
                r === `readwrite` &&
                  ((i = (a = new AbortController()).signal),
                  s.addEventListener(
                    `abort`,
                    (o = function (i) {
                      return function () {
                        if ((a.abort(), r === `readwrite`)) {
                          for (
                            var o = new Set(), c = 0, l = t;
                            c < l.length;
                            c++
                          ) {
                            var u = l[c],
                              d = Vn[`idb://${n}/${u}`];
                            if (d) {
                              var f = e.table(u),
                                p = d.optimisticOps.filter(function (e) {
                                  return e.trans === s;
                                });
                              if (s._explicit && i && s.mutatedParts)
                                for (
                                  var m = 0, h = Object.values(d.queries.query);
                                  m < h.length;
                                  m++
                                )
                                  for (
                                    var g = 0, _ = (b = h[m]).slice();
                                    g < _.length;
                                    g++
                                  )
                                    Bn((x = _[g]).obsSet, s.mutatedParts) &&
                                      (le(b, x),
                                      x.subscribers.forEach(function (e) {
                                        return o.add(e);
                                      }));
                              else if (0 < p.length) {
                                d.optimisticOps = d.optimisticOps.filter(
                                  function (e) {
                                    return e.trans !== s;
                                  },
                                );
                                for (
                                  var v = 0, y = Object.values(d.queries.query);
                                  v < y.length;
                                  v++
                                )
                                  for (
                                    var b, x, S, C = 0, ee = (b = y[v]).slice();
                                    C < ee.length;
                                    C++
                                  )
                                    (x = ee[C]).res != null &&
                                      s.mutatedParts &&
                                      (i && !x.dirty
                                        ? ((S = Object.isFrozen(x.res)),
                                          (S = sr(x.res, x.req, p, f, x, S)),
                                          x.dirty
                                            ? (le(b, x),
                                              x.subscribers.forEach(
                                                function (e) {
                                                  return o.add(e);
                                                },
                                              ))
                                            : S !== x.res &&
                                              ((x.res = S),
                                              (x.promise = A.resolve({
                                                result: S,
                                              }))))
                                        : (x.dirty && le(b, x),
                                          x.subscribers.forEach(function (e) {
                                            return o.add(e);
                                          })));
                              }
                            }
                          }
                          o.forEach(function (e) {
                            return e();
                          });
                        }
                      };
                    })(!1),
                    { signal: i },
                  ),
                  s.addEventListener(`error`, o(!1), { signal: i }),
                  s.addEventListener(`complete`, o(!0), { signal: i })),
                s
              );
            },
            table: function (r) {
              var i = e.table(r),
                a = i.schema.primaryKey;
              return t(t({}, i), {
                mutate: function (e) {
                  var o,
                    s = k.trans;
                  return !a.outbound &&
                    s.db._options.cache !== `disabled` &&
                    !s.explicit &&
                    s.idbtrans.mode === `readwrite` &&
                    (o = Vn[`idb://${n}/${r}`])
                    ? ((s = i.mutate(e)),
                      (e.type !== `add` && e.type !== `put`) ||
                      !(
                        50 <= e.values.length ||
                        Qn(a, e).some(function (e) {
                          return e == null;
                        })
                      )
                        ? (o.optimisticOps.push(e),
                          e.mutatedParts && Wn(e.mutatedParts),
                          s.then(function (t) {
                            0 < t.numFailures &&
                              (le(o.optimisticOps, e),
                              (t = ar(0, e, t)) && o.optimisticOps.push(t),
                              e.mutatedParts) &&
                              Wn(e.mutatedParts);
                          }),
                          s.catch(function () {
                            (le(o.optimisticOps, e),
                              e.mutatedParts && Wn(e.mutatedParts));
                          }))
                        : s.then(function (n) {
                            var r = ar(
                              0,
                              t(t({}, e), {
                                values: e.values.map(function (e, r) {
                                  var i;
                                  return n.failures[r]
                                    ? e
                                    : (x(
                                        (i =
                                          (i = a.keyPath) != null &&
                                          i.includes(`.`)
                                            ? ie(e)
                                            : t({}, e)),
                                        a.keyPath,
                                        n.results[r],
                                      ),
                                      i);
                                }),
                              }),
                              n,
                            );
                            (o.optimisticOps.push(r),
                              queueMicrotask(function () {
                                return e.mutatedParts && Wn(e.mutatedParts);
                              }));
                          }),
                      s)
                    : i.mutate(e);
                },
                query: function (e) {
                  var t, a, o, s, c, l, u;
                  return nr(k, i) && rr(`query`, e)
                    ? ((t = (o = k.trans)?.db._options.cache === `immutable`),
                      (a = (o = k).requery),
                      (o = o.signal),
                      (l = ((e, t, n, r) => {
                        var i = Vn[`idb://${e}/${t}`];
                        if (!i) return [];
                        if (!(e = i.queries[n])) return [null, !1, i, null];
                        var a = e[(r.query ? r.query.index.name : null) || ``];
                        if (!a) return [null, !1, i, null];
                        switch (n) {
                          case `query`:
                            var o = (s = r.direction) ?? `next`,
                              s = a.find(function (e) {
                                return (
                                  e.req.limit === r.limit &&
                                  e.req.values === r.values &&
                                  (e.req.direction ?? `next`) === o &&
                                  cr(e.req.query.range, r.query.range)
                                );
                              });
                            return s
                              ? [s, !0, i, a]
                              : [
                                  a.find(function (e) {
                                    return (
                                      (`limit` in e.req
                                        ? e.req.limit
                                        : 1 / 0) >= r.limit &&
                                      (e.req.direction ?? `next`) === o &&
                                      (!r.values || e.req.values) &&
                                      lr(e.req.query.range, r.query.range)
                                    );
                                  }),
                                  !1,
                                  i,
                                  a,
                                ];
                          case `count`:
                            return (
                              (s = a.find(function (e) {
                                return cr(e.req.query.range, r.query.range);
                              })),
                              [s, !!s, i, a]
                            );
                        }
                      })(n, r, `query`, e)),
                      (u = l[0]),
                      (s = l[2]),
                      (c = l[3]),
                      u && l[1]
                        ? (u.obsSet = e.obsSet)
                        : ((l = i
                            .query(e)
                            .then(function (e) {
                              var n = e.result;
                              if ((u && (u.res = n), t)) {
                                for (var r = 0, i = n.length; r < i; ++r)
                                  Object.freeze(n[r]);
                                Object.freeze(n);
                              }
                              return e;
                            })
                            .catch(function (e) {
                              return (c && u && le(c, u), Promise.reject(e));
                            })),
                          (u = {
                            obsSet: e.obsSet,
                            promise: l,
                            subscribers: new Set(),
                            type: `query`,
                            req: e,
                            dirty: !1,
                          }),
                          c
                            ? c.push(u)
                            : ((c = [u]),
                              ((s ||= Vn[`idb://${n}/${r}`] =
                                {
                                  queries: { query: {}, count: {} },
                                  objs: new Map(),
                                  optimisticOps: [],
                                  unsignaledParts: {},
                                }).queries.query[e.query.index.name || ``] =
                                c))),
                      ur(u, c, a, o),
                      u.promise.then(function (n) {
                        return (
                          (n = sr(n.result, e, s?.optimisticOps, i, u, t)),
                          { result: t ? n : ie(n) }
                        );
                      }))
                    : i.query(e);
                },
              });
            },
          });
        },
      };
      function fr(e, t) {
        return new Proxy(e, {
          get: function (e, n, r) {
            return n === `db` ? t : Reflect.get(e, n, r);
          },
        });
      }
      ((U.prototype.version = function (e) {
        if (isNaN(e) || e < 0.1)
          throw new D.Type(`Given version is not a positive number`);
        if (
          ((e = Math.round(10 * e) / 10),
          this.idbdb || this._state.isBeingOpened)
        )
          throw new D.Schema(`Cannot add version when database is open`);
        this.verno = Math.max(this.verno, e);
        var t = this._versions,
          n = t.filter(function (t) {
            return t._cfg.version === e;
          })[0];
        return (
          n ||
            ((n = new this.Version(e)),
            t.push(n),
            t.sort(gn),
            n.stores({}),
            (this._state.autoSchema = !1)),
          n
        );
      }),
        (U.prototype._whenReady = function (e) {
          var t = this;
          return this.idbdb &&
            (this._state.openComplete || k.letThrough || this._vip)
            ? e()
            : new A(function (e, n) {
                if (t._state.openComplete)
                  return n(new D.DatabaseClosed(t._state.dbOpenError));
                if (!t._state.isBeingOpened) {
                  if (!t._state.autoOpen) return void n(new D.DatabaseClosed());
                  t.open().catch(O);
                }
                t._state.dbReadyPromise.then(e, n);
              }).then(e);
        }),
        (U.prototype.use = function (e) {
          var t = e.stack,
            n = e.create,
            r = e.level,
            e = e.name,
            i =
              (e && this.unuse({ stack: t, name: e }),
              this._middlewares[t] || (this._middlewares[t] = []));
          return (
            i.push({ stack: t, create: n, level: r ?? 10, name: e }),
            i.sort(function (e, t) {
              return e.level - t.level;
            }),
            this
          );
        }),
        (U.prototype.unuse = function (e) {
          var t = e.stack,
            n = e.name,
            r = e.create;
          return (
            t &&
              this._middlewares[t] &&
              (this._middlewares[t] = this._middlewares[t].filter(function (e) {
                return r ? e.create !== r : !!n && e.name !== n;
              })),
            this
          );
        }),
        (U.prototype.open = function () {
          var e = this;
          return N(Ve, function () {
            return qn(e);
          });
        }),
        (U.prototype._close = function () {
          this.on.close.fire(new CustomEvent(`close`));
          var e = this._state;
          if ((On.remove(this), this.idbdb)) {
            try {
              this.idbdb.close();
            } catch {}
            this.idbdb = null;
          }
          e.isBeingOpened ||
            ((e.dbReadyPromise = new A(function (t) {
              e.dbReadyResolve = t;
            })),
            (e.openCanceller = new A(function (t, n) {
              e.cancelOpen = n;
            })));
        }),
        (U.prototype.close = function (e) {
          var e = (e === void 0 ? { disableAutoOpen: !0 } : e).disableAutoOpen,
            t = this._state;
          e
            ? (t.isBeingOpened && t.cancelOpen(new D.DatabaseClosed()),
              this._close(),
              (t.autoOpen = !1),
              (t.dbOpenError = new D.DatabaseClosed()))
            : (this._close(),
              (t.autoOpen = this._options.autoOpen || t.isBeingOpened),
              (t.openComplete = !1),
              (t.dbOpenError = null));
        }),
        (U.prototype.delete = function (e) {
          var t = this,
            n =
              (e === void 0 && (e = { disableAutoOpen: !0 }),
              0 < arguments.length && typeof arguments[0] != `object`),
            r = this._state;
          return new A(function (i, a) {
            function o() {
              t.close(e);
              var n = t._deps.indexedDB.deleteDatabase(t.name);
              ((n.onsuccess = j(function () {
                var e = t._deps,
                  n = t.name,
                  r;
                (An((r = e.indexedDB)) ||
                  n === yt ||
                  kn(r, e.IDBKeyRange).delete(n).catch(O),
                  i());
              })),
                (n.onerror = Yt(a)),
                (n.onblocked = t._fireOnBlocked));
            }
            if (n)
              throw new D.InvalidArgument(
                `Invalid closeOptions argument to db.delete()`,
              );
            r.isBeingOpened ? r.dbReadyPromise.then(o) : o();
          });
        }),
        (U.prototype.backendDB = function () {
          return this.idbdb;
        }),
        (U.prototype.isOpen = function () {
          return this.idbdb !== null;
        }),
        (U.prototype.hasBeenClosed = function () {
          var e = this._state.dbOpenError;
          return e && e.name === `DatabaseClosed`;
        }),
        (U.prototype.hasFailed = function () {
          return this._state.dbOpenError !== null;
        }),
        (U.prototype.dynamicallyOpened = function () {
          return this._state.autoSchema;
        }),
        Object.defineProperty(U.prototype, "tables", {
          get: function () {
            var e = this;
            return i(this._allTables).map(function (t) {
              return e._allTables[t];
            });
          },
          enumerable: !1,
          configurable: !0,
        }),
        (U.prototype.transaction = function () {
          var e = function (e, t, n) {
            var r = arguments.length;
            if (r < 2) throw new D.InvalidArgument(`Too few arguments`);
            for (var i = Array(r - 1); --r; ) i[r - 1] = arguments[r];
            return ((n = i.pop()), [e, ee(i), n]);
          }.apply(this, arguments);
          return this._transaction.apply(this, e);
        }),
        (U.prototype._transaction = function (e, t, n) {
          var r,
            i,
            a = this,
            o = k.trans,
            s =
              ((o && o.db === this && e.indexOf(`!`) === -1) || (o = null),
              e.indexOf(`?`) !== -1);
          e = e.replace(`!`, ``).replace(`?`, ``);
          try {
            if (
              ((i = t.map(function (e) {
                if (
                  ((e = e instanceof a.Table ? e.name : e),
                  typeof e != `string`)
                )
                  throw TypeError(
                    `Invalid table argument to Dexie.transaction(). Only Table or String are allowed`,
                  );
                return e;
              })),
              e == `r` || e === bt)
            )
              r = bt;
            else {
              if (e != `rw` && e != xt)
                throw new D.InvalidArgument(`Invalid transaction mode: ` + e);
              r = xt;
            }
            if (o) {
              if (o.mode === bt && r === xt) {
                if (!s)
                  throw new D.SubTransaction(
                    `Cannot enter a sub-transaction with READWRITE mode when parent transaction is READONLY`,
                  );
                o = null;
              }
              (o &&
                i.forEach(function (e) {
                  if (o && o.storeNames.indexOf(e) === -1) {
                    if (!s)
                      throw new D.SubTransaction(
                        `Table ` + e + ` not included in parent transaction.`,
                      );
                    o = null;
                  }
                }),
                s && o && !o.active && (o = null));
            }
          } catch (e) {
            return o
              ? o._promise(null, function (t, n) {
                  n(e);
                })
              : P(e);
          }
          var c = function e(t, n, r, i, a) {
            return A.resolve().then(function () {
              var o = k.transless || k,
                s = t._createTransaction(n, r, t._dbSchema, i),
                o = ((s.explicit = !0), { trans: s, transless: o });
              if (i) s.idbtrans = i.idbtrans;
              else
                try {
                  (s.create(),
                    (s.idbtrans._explicit = !0),
                    (t._state.PR1398_maxLoop = 3));
                } catch (i) {
                  return i.name === ge.InvalidState &&
                    t.isOpen() &&
                    0 < --t._state.PR1398_maxLoop
                    ? (console.warn(`Dexie: Need to reopen db`),
                      t.close({ disableAutoOpen: !1 }),
                      t.open().then(function () {
                        return e(t, n, r, null, a);
                      }))
                    : P(i);
                }
              var c,
                l = ue(a),
                o =
                  (l && ct(),
                  A.follow(function () {
                    var e;
                    (c = a.call(s, s)) &&
                      (l
                        ? ((e = lt.bind(null, null)), c.then(e, e))
                        : typeof c.next == `function` &&
                          typeof c.throw == `function` &&
                          (c = Jn(c)));
                  }, o));
              return (
                c && typeof c.then == `function`
                  ? A.resolve(c).then(function (e) {
                      return s.active
                        ? e
                        : P(
                            new D.PrematureCommit(
                              `Transaction committed too early. See http://bit.ly/2kdckMn`,
                            ),
                          );
                    })
                  : o.then(function () {
                      return c;
                    })
              )
                .then(function (e) {
                  return (
                    i && s._resolve(),
                    s._completion.then(function () {
                      return e;
                    })
                  );
                })
                .catch(function (e) {
                  return (s._reject(e), P(e));
                });
            });
          }.bind(null, this, r, i, o, n);
          return o
            ? o._promise(r, c, `lock`)
            : k.trans
              ? N(k.transless, function () {
                  return a._whenReady(c);
                })
              : this._whenReady(c);
        }),
        (U.prototype.table = function (e) {
          if (l(this._allTables, e)) return this._allTables[e];
          throw new D.InvalidTable(`Table ${e} does not exist`);
        }));
      var pr = U;
      function U(e, n) {
        var r,
          i,
          a,
          o,
          s,
          c = this,
          l = ((this._middlewares = {}), (this.verno = 0), U.dependencies),
          l =
            ((this._options = n =
              t(
                {
                  addons: U.addons,
                  autoOpen: !0,
                  indexedDB: l.indexedDB,
                  IDBKeyRange: l.IDBKeyRange,
                  cache: `cloned`,
                  maxConnections: 1e3,
                },
                n,
              )),
            (this._deps = {
              indexedDB: n.indexedDB,
              IDBKeyRange: n.IDBKeyRange,
            }),
            n.addons),
          u =
            ((this._dbSchema = {}),
            (this._versions = []),
            (this._storeNames = []),
            (this._allTables = {}),
            (this.idbdb = null),
            (this._novip = this),
            {
              dbOpenError: null,
              isBeingOpened: !1,
              onReadyBeingFired: null,
              openComplete: !1,
              dbReadyResolve: O,
              dbReadyPromise: null,
              cancelOpen: O,
              openCanceller: null,
              autoSchema: !0,
              PR1398_maxLoop: 3,
              autoOpen: n.autoOpen,
            }),
          d =
            ((u.dbReadyPromise = new A(function (e) {
              u.dbReadyResolve = e;
            })),
            (u.openCanceller = new A(function (e, t) {
              u.cancelOpen = t;
            })),
            (this._state = u),
            (this.name = e),
            (this.on = jt(
              this,
              `populate`,
              `blocked`,
              `versionchange`,
              `close`,
              { ready: [Ee, O] },
            )),
            (this.once = function (e, t) {
              var n = function () {
                var r = [...arguments];
                (c.on(e).unsubscribe(n), t.apply(c, r));
              };
              return c.on(e, n);
            }),
            (this.on.ready.subscribe = _(this.on.ready.subscribe, function (e) {
              return function (t, n) {
                U.vip(function () {
                  var r,
                    i = c._state;
                  i.openComplete
                    ? (i.dbOpenError || A.resolve().then(t), n && e(t))
                    : i.onReadyBeingFired
                      ? (i.onReadyBeingFired.push(t), n && e(t))
                      : (e(t),
                        (r = c),
                        n ||
                          e(function e() {
                            (r.on.ready.unsubscribe(t),
                              r.on.ready.unsubscribe(e));
                          }));
                });
              };
            })),
            (this.Collection =
              ((r = this),
              Mt(Bt.prototype, function (e, t) {
                this.db = r;
                var n = Ct,
                  i = null;
                if (t)
                  try {
                    n = t();
                  } catch (e) {
                    i = e;
                  }
                var t = e._ctx,
                  e = t.table,
                  a = e.hook.reading.fire;
                this._ctx = {
                  table: e,
                  index: t.index,
                  isPrimKey:
                    !t.index ||
                    (e.schema.primKey.keyPath &&
                      t.index === e.schema.primKey.name),
                  range: n,
                  keysOnly: !1,
                  dir: `next`,
                  unique: ``,
                  algorithm: null,
                  filter: null,
                  replayFilter: null,
                  justLimit: !0,
                  isMatch: null,
                  offset: 0,
                  limit: 1 / 0,
                  error: i,
                  or: t.or,
                  valueMapper: a === ye ? null : a,
                };
              }))),
            (this.Table =
              ((i = this),
              Mt(L.prototype, function (e, t, n) {
                ((this.db = i),
                  (this._tx = n),
                  (this.name = e),
                  (this.schema = t),
                  (this.hook = i._allTables[e]
                    ? i._allTables[e].hook
                    : jt(null, {
                        creating: [Se, O],
                        reading: [be, ye],
                        updating: [we, O],
                        deleting: [Ce, O],
                      })));
              }))),
            (this.Transaction =
              ((a = this),
              Mt(en.prototype, function (e, t, n, r, i) {
                var o = this;
                (e !== `readonly` &&
                  t.forEach(function (e) {
                    ((e = (e = n[e])?.yProps),
                      e &&
                        (t = t.concat(
                          e.map(function (e) {
                            return e.updatesTable;
                          }),
                        )));
                  }),
                  (this.db = a),
                  (this.mode = e),
                  (this.storeNames = t),
                  (this.schema = n),
                  (this.chromeTransactionDurability = r),
                  (this.idbtrans = null),
                  (this.on = jt(this, `complete`, `error`, `abort`)),
                  (this.parent = i || null),
                  (this.active = !0),
                  (this._reculock = 0),
                  (this._blockedFuncs = []),
                  (this._resolve = null),
                  (this._reject = null),
                  (this._waitingFor = null),
                  (this._waitingQueue = null),
                  (this._spinCount = 0),
                  (this._completion = new A(function (e, t) {
                    ((o._resolve = e), (o._reject = t));
                  })),
                  this._completion.then(
                    function () {
                      ((o.active = !1), o.on.complete.fire());
                    },
                    function (e) {
                      var t = o.active;
                      return (
                        (o.active = !1),
                        o.on.error.fire(e),
                        o.parent
                          ? o.parent._reject(e)
                          : t && o.idbtrans && o.idbtrans.abort(),
                        P(e)
                      );
                    },
                  ));
              }))),
            (this.Version =
              ((o = this),
              Mt(En.prototype, function (e) {
                ((this.db = o),
                  (this._cfg = {
                    version: e,
                    storesSource: null,
                    dbschema: {},
                    tables: {},
                    contentUpgrade: null,
                  }));
              }))),
            (this.WhereClause =
              ((s = this),
              Mt(Jt.prototype, function (e, t, n) {
                if (
                  ((this.db = s),
                  (this._ctx = {
                    table: e,
                    index: t === `:id` ? null : t,
                    or: n,
                  }),
                  (this._cmp = this._ascending = F),
                  (this._descending = function (e, t) {
                    return F(t, e);
                  }),
                  (this._max = function (e, t) {
                    return 0 < F(e, t) ? e : t;
                  }),
                  (this._min = function (e, t) {
                    return F(e, t) < 0 ? e : t;
                  }),
                  (this._IDBKeyRange = s._deps.IDBKeyRange),
                  !this._IDBKeyRange)
                )
                  throw new D.MissingAPI();
              }))),
            this.on(`versionchange`, function (e) {
              (0 < e.newVersion
                ? console.warn(
                    `Another connection wants to upgrade database '${c.name}'. Closing db now to resume the upgrade.`,
                  )
                : console.warn(
                    `Another connection wants to delete database '${c.name}'. Closing db now to resume the delete request.`,
                  ),
                c.close({ disableAutoOpen: !1 }));
            }),
            this.on(`blocked`, function (e) {
              !e.newVersion || e.newVersion < e.oldVersion
                ? console.warn(`Dexie.delete('${c.name}') was blocked`)
                : console.warn(
                    `Upgrade '${c.name}' blocked by other connection holding version ${e.oldVersion / 10}`,
                  );
            }),
            (this._maxKey = on(n.IDBKeyRange)),
            (this._createTransaction = function (e, t, n, r) {
              return new c.Transaction(
                e,
                t,
                n,
                c._options.chromeTransactionDurability,
                r,
              );
            }),
            (this._fireOnBlocked = function (e) {
              (c.on(`blocked`).fire(e),
                On.toArray()
                  .filter(function (e) {
                    return e.name === c.name && e !== c && !e._state.vcFired;
                  })
                  .map(function (t) {
                    return t.on(`versionchange`).fire(e);
                  }));
            }),
            this.use(tr),
            this.use(dr),
            this.use(ir),
            this.use(Xn),
            this.use($n),
            new Proxy(this, {
              get: function (e, t, n) {
                var r;
                return (
                  t === `_vip` ||
                  (t === `table`
                    ? function (e) {
                        return fr(c.table(e), d);
                      }
                    : (r = Reflect.get(e, t, n)) instanceof L
                      ? fr(r, d)
                      : t === `tables`
                        ? r.map(function (e) {
                            return fr(e, d);
                          })
                        : t === `_createTransaction`
                          ? function () {
                              return fr(r.apply(this, arguments), d);
                            }
                          : r)
                );
              },
            }));
        ((this.vip = d),
          l.forEach(function (e) {
            return e(c);
          }));
      }
      var mr,
        Me =
          typeof Symbol < `u` && `observable` in Symbol
            ? Symbol.observable
            : `@@observable`,
        hr =
          ((gr.prototype.subscribe = function (e, t, n) {
            return this._subscribe(
              e && typeof e != `function`
                ? e
                : { next: e, error: t, complete: n },
            );
          }),
          (gr.prototype[Me] = function () {
            return this;
          }),
          gr);
      function gr(e) {
        this._subscribe = e;
      }
      try {
        mr = {
          indexedDB:
            r.indexedDB || r.mozIndexedDB || r.webkitIndexedDB || r.msIndexedDB,
          IDBKeyRange: r.IDBKeyRange || r.webkitIDBKeyRange,
        };
      } catch {
        mr = { indexedDB: null, IDBKeyRange: null };
      }
      function _r(e) {
        var t,
          n = !1,
          r = new hr(function (r) {
            var i = ue(e),
              a,
              o = !1,
              s = {},
              c = {},
              l = {
                get closed() {
                  return o;
                },
                unsubscribe: function () {
                  o ||
                    ((o = !0),
                    a && a.abort(),
                    u && $t.storagemutated.unsubscribe(p));
                },
              },
              u = (r.start && r.start(l), !1),
              d = function () {
                return ht(m);
              };
            function f() {
              return Bn(c, s);
            }
            var p = function (e) {
                (zn(s, e), f() && d());
              },
              m = function () {
                var l, m, h;
                !o &&
                  mr.indexedDB &&
                  ((s = {}),
                  (l = {}),
                  a && a.abort(),
                  (a = new AbortController()),
                  (h = ((t) => {
                    var n = Qe();
                    try {
                      i && ct();
                      var r = st(e, t);
                      return (r = i ? r.finally(lt) : r);
                    } finally {
                      n && $e();
                    }
                  })(
                    (m = {
                      subscr: l,
                      signal: a.signal,
                      requery: d,
                      querier: e,
                      trans: null,
                    }),
                  )),
                  (u ||= ($t.storagemutated.subscribe(p), !0)),
                  Promise.resolve(h).then(
                    function (e) {
                      ((n = !0),
                        (t = e),
                        o ||
                          m.signal.aborted ||
                          (f() || ((c = l), f())
                            ? d()
                            : ((s = {}),
                              ht(function () {
                                return !o && r.next && r.next(e);
                              }))));
                    },
                    function (e) {
                      ((n = !1),
                        [`DatabaseClosedError`, `AbortError`].includes(
                          e?.name,
                        ) ||
                          o ||
                          ht(function () {
                            o || (r.error && r.error(e));
                          }));
                    },
                  ));
              };
            return (setTimeout(d, 0), l);
          });
        return (
          (r.hasValue = function () {
            return n;
          }),
          (r.getValue = function () {
            return t;
          }),
          r
        );
      }
      var vr = pr;
      function yr(e) {
        var t = xr;
        try {
          ((xr = !0), $t.storagemutated.fire(e), Gn(e, !0));
        } finally {
          xr = t;
        }
      }
      (u(
        vr,
        t(t({}, te), {
          delete: function (e) {
            return new vr(e, { addons: [] }).delete();
          },
          exists: function (e) {
            return new vr(e, { addons: [] })
              .open()
              .then(function (e) {
                return (e.close(), !0);
              })
              .catch(`NoSuchDatabaseError`, function () {
                return !1;
              });
          },
          getDatabaseNames: function (e) {
            try {
              return (
                (t = vr.dependencies),
                (n = t.indexedDB),
                (t = t.IDBKeyRange),
                (An(n)
                  ? Promise.resolve(n.databases()).then(function (e) {
                      return e
                        .map(function (e) {
                          return e.name;
                        })
                        .filter(function (e) {
                          return e !== yt;
                        });
                    })
                  : kn(n, t).toCollection().primaryKeys()
                ).then(e)
              );
            } catch {
              return P(new D.MissingAPI());
            }
            var t, n;
          },
          defineClass: function () {
            return function (e) {
              o(this, e);
            };
          },
          ignoreTransaction: function (e) {
            return k.trans ? N(k.transless || Ve, e) : e();
          },
          vip: jn,
          async: function (e) {
            return function () {
              try {
                var t = Jn(e.apply(this, arguments));
                return t && typeof t.then == `function` ? t : A.resolve(t);
              } catch (e) {
                return P(e);
              }
            };
          },
          spawn: function (e, t, n) {
            try {
              var r = Jn(e.apply(n, t || []));
              return r && typeof r.then == `function` ? r : A.resolve(r);
            } catch (e) {
              return P(e);
            }
          },
          currentTransaction: {
            get: function () {
              return k.trans || null;
            },
          },
          waitFor: function (e, t) {
            return (
              (e = A.resolve(
                typeof e == `function` ? vr.ignoreTransaction(e) : e,
              ).timeout(t || 6e4)),
              k.trans ? k.trans.waitFor(e) : e
            );
          },
          Promise: A,
          debug: {
            get: function () {
              return De;
            },
            set: function (e) {
              Oe(e);
            },
          },
          derive: p,
          extend: o,
          props: u,
          override: _,
          Events: jt,
          on: $t,
          liveQuery: _r,
          extendObservabilitySet: zn,
          getByKeyPath: b,
          setByKeyPath: x,
          delByKeyPath: function (e, t) {
            typeof t == `string`
              ? x(e, t, void 0)
              : `length` in t &&
                [].map.call(t, function (t) {
                  x(e, t, void 0);
                });
          },
          shallowClone: S,
          deepClone: ie,
          getObjectDiff: Zn,
          cmp: F,
          asap: y,
          minKey: -1 / 0,
          addons: [],
          connections: { get: On.toArray },
          errnames: ge,
          dependencies: mr,
          cache: Vn,
          semVer: `4.4.5`,
          version: `4.4.5`
            .split(`.`)
            .map(function (e) {
              return parseInt(e);
            })
            .reduce(function (e, t, n) {
              return e + t / 10 ** (2 * n);
            }),
        }),
      ),
        (vr.maxKey = on(vr.dependencies.IDBKeyRange)),
        typeof dispatchEvent < `u` &&
          typeof addEventListener < `u` &&
          ($t(Zt, function (e) {
            xr ||=
              ((e = new CustomEvent(Qt, { detail: e })),
              (xr = !0),
              dispatchEvent(e),
              !1);
          }),
          addEventListener(Qt, function (e) {
            ((e = e.detail), xr || yr(e));
          })));
      var br,
        xr = !1,
        Sr = function () {};
      return (
        typeof BroadcastChannel < `u` &&
          ((Sr = function () {
            (br = new BroadcastChannel(Qt)).onmessage = function (e) {
              return e.data && yr(e.data);
            };
          })(),
          typeof br.unref == `function` && br.unref(),
          $t(Zt, function (e) {
            xr || br.postMessage(e);
          })),
        typeof addEventListener < `u` &&
          (addEventListener(`pagehide`, function (e) {
            if (!pr.disableBfCache && e.persisted) {
              (De && console.debug(`Dexie: handling persisted pagehide`),
                br?.close());
              for (var t = 0, n = On.toArray(); t < n.length; t++)
                n[t].close({ disableAutoOpen: !1 });
            }
          }),
          addEventListener(`pageshow`, function (e) {
            !pr.disableBfCache &&
              e.persisted &&
              (De && console.debug(`Dexie: handling persisted pageshow`),
              Sr(),
              yr({ all: new H(-1 / 0, [[]]) }));
          })),
        (A.rejectionMapper = function (e, t) {
          return !e ||
            e instanceof fe ||
            e instanceof TypeError ||
            e instanceof SyntaxError ||
            !e.name ||
            !ve[e.name]
            ? e
            : ((t = new ve[e.name](t || e.message, e)),
              `stack` in e &&
                f(t, `stack`, {
                  get: function () {
                    return this.inner.stack;
                  },
                }),
              t);
        }),
        Oe(De),
        t(
          pr,
          Object.freeze({
            __proto__: null,
            DEFAULT_MAX_CONNECTIONS: 1e3,
            Dexie: pr,
            Entity: Tt,
            PropModification: kt,
            RangeSet: H,
            add: function (e) {
              return new kt({ add: e });
            },
            cmp: F,
            default: pr,
            liveQuery: _r,
            mergeRanges: Pn,
            rangesOverlap: Fn,
            remove: function (e) {
              return new kt({ remove: e });
            },
            replacePrefix: function (e, t) {
              return new kt({ replacePrefix: [e, t] });
            },
          }),
          { default: pr },
        ),
        pr
      );
    });
  })(),
  1,
);
const Ca = Symbol.for(`Dexie`),
  wa = globalThis[Ca] || (globalThis[Ca] = Sa.default);
if (Sa.default.semVer !== wa.semVer)
  throw Error(
    `Two different versions of Dexie loaded in the same app: ${Sa.default.semVer} and ${wa.semVer}`,
  );
const {
    liveQuery: Ta,
    mergeRanges: Ea,
    rangesOverlap: Da,
    RangeSet: Oa,
    cmp: ka,
    Entity: Aa,
    PropModification: ja,
    replacePrefix: Ma,
    add: Na,
    remove: Pa,
    DexieYProvider: Fa,
  } = wa,
  Ia = { maxBytesPerEntry: 2097152, maxEntries: 20 },
  La = u(`ZodISODateTime`, (e, t) => {
    (z.init(e, t), $.init(e, t));
  });
function Ra(e) {
  return cr(La, e);
}
const za = u(`ZodISODate`, (e, t) => {
  (Vt.init(e, t), $.init(e, t));
});
function Ba(e) {
  return lr(za, e);
}
const Va = u(`ZodISOTime`, (e, t) => {
  (Ht.init(e, t), $.init(e, t));
});
function Ha(e) {
  return ur(Va, e);
}
const Ua = u(`ZodISODuration`, (e, t) => {
  (Ut.init(e, t), $.init(e, t));
});
function Wa(e) {
  return dr(Ua, e);
}
const Ga = u(
    `ZodError`,
    (e, t) => {
      (we.init(e, t),
        (e.name = `ZodError`),
        Object.defineProperties(e, {
          format: { value: (t) => De(e, t) },
          flatten: { value: (t) => Ee(e, t) },
          addIssue: {
            value: (t) => {
              (e.issues.push(t), (e.message = JSON.stringify(e.issues, g, 2)));
            },
          },
          addIssues: {
            value: (t) => {
              (e.issues.push(...t),
                (e.message = JSON.stringify(e.issues, g, 2)));
            },
          },
          isEmpty: {
            get() {
              return e.issues.length === 0;
            },
          },
        }));
    },
    { Parent: Error },
  ),
  Ka = Oe(Ga),
  qa = ke(Ga),
  Ja = Ae(Ga),
  Ya = Me(Ga),
  Xa = Pe(Ga),
  Za = Fe(Ga),
  Qa = Ie(Ga),
  $a = Le(Ga),
  eo = Re(Ga),
  to = ze(Ga),
  no = Be(Ga),
  ro = Ve(Ga),
  io = new WeakMap();
function ao(e, t, n) {
  let r = Object.getPrototypeOf(e),
    i = io.get(r);
  if ((i || ((i = new Set()), io.set(r, i)), !i.has(t))) {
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
const Z = u(
    `ZodType`,
    (e, t) => (
      I.init(e, t),
      Object.assign(e[`~standard`], {
        jsonSchema: { input: Wr(e, `input`), output: Wr(e, `output`) },
      }),
      (e.toJSONSchema = Ur(e, {})),
      (e.def = t),
      (e.type = t.type),
      Object.defineProperty(e, "_def", { value: t }),
      (e.parse = (t, n) => Ka(e, t, n, { callee: e.parse })),
      (e.safeParse = (t, n) => Ja(e, t, n)),
      (e.parseAsync = async (t, n) => qa(e, t, n, { callee: e.parseAsync })),
      (e.safeParseAsync = async (t, n) => Ya(e, t, n)),
      (e.spa = e.safeParseAsync),
      (e.encode = (t, n) => Xa(e, t, n)),
      (e.decode = (t, n) => Za(e, t, n)),
      (e.encodeAsync = async (t, n) => Qa(e, t, n)),
      (e.decodeAsync = async (t, n) => $a(e, t, n)),
      (e.safeEncode = (t, n) => eo(e, t, n)),
      (e.safeDecode = (t, n) => to(e, t, n)),
      (e.safeEncodeAsync = async (t, n) => no(e, t, n)),
      (e.safeDecodeAsync = async (t, n) => ro(e, t, n)),
      ao(e, `ZodType`, {
        check(...e) {
          let t = this.def;
          return this.clone(
            ee(t, {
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
          return w(this, e, t);
        },
        brand() {
          return this;
        },
        register(e, t) {
          return (e.add(this, t), this);
        },
        refine(e, t) {
          return this.check(_s(e, t));
        },
        superRefine(e, t) {
          return this.check(vs(e, t));
        },
        overwrite(e) {
          return this.check(Ar(e));
        },
        optional() {
          return $o(this);
        },
        exactOptional() {
          return ts(this);
        },
        nullable() {
          return rs(this);
        },
        nullish() {
          return $o(rs(this));
        },
        nonoptional(e) {
          return ls(this, e);
        },
        array() {
          return zo(this);
        },
        or(e) {
          return Uo([this, e]);
        },
        and(e) {
          return Go(this, e);
        },
        transform(e) {
          return ps(this, Zo(e));
        },
        default(e) {
          return as(this, e);
        },
        prefault(e) {
          return ss(this, e);
        },
        catch(e) {
          return ds(this, e);
        },
        pipe(e) {
          return ps(this, e);
        },
        readonly() {
          return hs(this);
        },
        describe(e) {
          let t = this.clone();
          return (Rn.add(t, { description: e }), t);
        },
        meta(...e) {
          if (e.length === 0) return Rn.get(this);
          let t = this.clone();
          return (Rn.add(t, e[0]), t);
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
          return Rn.get(e)?.description;
        },
        configurable: !0,
      }),
      e
    ),
  ),
  oo = u(`_ZodString`, (e, t) => {
    (At.init(e, t),
      Z.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) => Kr(e, t, n, r)));
    let n = e._zod.bag;
    ((e.format = n.format ?? null),
      (e.minLength = n.minimum ?? null),
      (e.maxLength = n.maximum ?? null),
      ao(e, `_ZodString`, {
        regex(...e) {
          return this.check(wr(...e));
        },
        includes(...e) {
          return this.check(Dr(...e));
        },
        startsWith(...e) {
          return this.check(Or(...e));
        },
        endsWith(...e) {
          return this.check(kr(...e));
        },
        min(...e) {
          return this.check(Sr(...e));
        },
        max(...e) {
          return this.check(xr(...e));
        },
        length(...e) {
          return this.check(Cr(...e));
        },
        nonempty(...e) {
          return this.check(Sr(1, ...e));
        },
        lowercase(e) {
          return this.check(Tr(e));
        },
        uppercase(e) {
          return this.check(Er(e));
        },
        trim() {
          return this.check(Mr());
        },
        normalize(...e) {
          return this.check(jr(...e));
        },
        toLowerCase() {
          return this.check(Nr());
        },
        toUpperCase() {
          return this.check(Pr());
        },
        slugify() {
          return this.check(Fr());
        },
      }));
  }),
  so = u(`ZodString`, (e, t) => {
    (At.init(e, t),
      oo.init(e, t),
      (e.email = (t) => e.check(Bn(co, t))),
      (e.url = (t) => e.check(Kn(fo, t))),
      (e.jwt = (t) => e.check(sr(Do, t))),
      (e.emoji = (t) => e.check(qn(po, t))),
      (e.guid = (t) => e.check(Vn(lo, t))),
      (e.uuid = (t) => e.check(Hn(uo, t))),
      (e.uuidv4 = (t) => e.check(Un(uo, t))),
      (e.uuidv6 = (t) => e.check(Wn(uo, t))),
      (e.uuidv7 = (t) => e.check(Gn(uo, t))),
      (e.nanoid = (t) => e.check(Jn(mo, t))),
      (e.guid = (t) => e.check(Vn(lo, t))),
      (e.cuid = (t) => e.check(Yn(ho, t))),
      (e.cuid2 = (t) => e.check(Xn(go, t))),
      (e.ulid = (t) => e.check(Zn(_o, t))),
      (e.base64 = (t) => e.check(ir(wo, t))),
      (e.base64url = (t) => e.check(ar(To, t))),
      (e.xid = (t) => e.check(Qn(vo, t))),
      (e.ksuid = (t) => e.check($n(yo, t))),
      (e.ipv4 = (t) => e.check(er(bo, t))),
      (e.ipv6 = (t) => e.check(tr(xo, t))),
      (e.cidrv4 = (t) => e.check(nr(So, t))),
      (e.cidrv6 = (t) => e.check(rr(Co, t))),
      (e.e164 = (t) => e.check(or(Eo, t))),
      (e.datetime = (t) => e.check(Ra(t))),
      (e.date = (t) => e.check(Ba(t))),
      (e.time = (t) => e.check(Ha(t))),
      (e.duration = (t) => e.check(Wa(t))));
  });
function Q(e) {
  return zn(so, e);
}
const $ = u(`ZodStringFormat`, (e, t) => {
    (L.init(e, t), oo.init(e, t));
  }),
  co = u(`ZodEmail`, (e, t) => {
    (Mt.init(e, t), $.init(e, t));
  }),
  lo = u(`ZodGUID`, (e, t) => {
    (R.init(e, t), $.init(e, t));
  }),
  uo = u(`ZodUUID`, (e, t) => {
    (jt.init(e, t), $.init(e, t));
  }),
  fo = u(`ZodURL`, (e, t) => {
    (Nt.init(e, t), $.init(e, t));
  }),
  po = u(`ZodEmoji`, (e, t) => {
    (Pt.init(e, t), $.init(e, t));
  }),
  mo = u(`ZodNanoID`, (e, t) => {
    (Ft.init(e, t), $.init(e, t));
  }),
  ho = u(`ZodCUID`, (e, t) => {
    (It.init(e, t), $.init(e, t));
  }),
  go = u(`ZodCUID2`, (e, t) => {
    (Lt.init(e, t), $.init(e, t));
  }),
  _o = u(`ZodULID`, (e, t) => {
    (Rt.init(e, t), $.init(e, t));
  }),
  vo = u(`ZodXID`, (e, t) => {
    (zt.init(e, t), $.init(e, t));
  }),
  yo = u(`ZodKSUID`, (e, t) => {
    (Bt.init(e, t), $.init(e, t));
  }),
  bo = u(`ZodIPv4`, (e, t) => {
    (B.init(e, t), $.init(e, t));
  }),
  xo = u(`ZodIPv6`, (e, t) => {
    (Wt.init(e, t), $.init(e, t));
  }),
  So = u(`ZodCIDRv4`, (e, t) => {
    (Gt.init(e, t), $.init(e, t));
  }),
  Co = u(`ZodCIDRv6`, (e, t) => {
    (Kt.init(e, t), $.init(e, t));
  }),
  wo = u(`ZodBase64`, (e, t) => {
    (Jt.init(e, t), $.init(e, t));
  }),
  To = u(`ZodBase64URL`, (e, t) => {
    (Yt.init(e, t), $.init(e, t));
  }),
  Eo = u(`ZodE164`, (e, t) => {
    (Xt.init(e, t), $.init(e, t));
  }),
  Do = u(`ZodJWT`, (e, t) => {
    (Qt.init(e, t), $.init(e, t));
  }),
  Oo = u(`ZodNumber`, (e, t) => {
    ($t.init(e, t),
      Z.init(e, t),
      (e._zod.processJSONSchema = (t, n, r) => qr(e, t, n, r)),
      ao(e, `ZodNumber`, {
        gt(e, t) {
          return this.check(vr(e, t));
        },
        gte(e, t) {
          return this.check(yr(e, t));
        },
        min(e, t) {
          return this.check(yr(e, t));
        },
        lt(e, t) {
          return this.check(gr(e, t));
        },
        lte(e, t) {
          return this.check(_r(e, t));
        },
        max(e, t) {
          return this.check(_r(e, t));
        },
        int(e) {
          return this.check(jo(e));
        },
        safe(e) {
          return this.check(jo(e));
        },
        positive(e) {
          return this.check(vr(0, e));
        },
        nonnegative(e) {
          return this.check(yr(0, e));
        },
        negative(e) {
          return this.check(gr(0, e));
        },
        nonpositive(e) {
          return this.check(_r(0, e));
        },
        multipleOf(e, t) {
          return this.check(br(e, t));
        },
        step(e, t) {
          return this.check(br(e, t));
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
function ko(e) {
  return fr(Oo, e);
}
const Ao = u(`ZodNumberFormat`, (e, t) => {
  (en.init(e, t), Oo.init(e, t));
});
function jo(e) {
  return pr(Ao, e);
}
const Mo = u(`ZodBoolean`, (e, t) => {
  (tn.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Jr(e, t, n, r)));
});
function No(e) {
  return U(Mo, e);
}
const Po = u(`ZodUnknown`, (e, t) => {
  (nn.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (e, t, n) => void 0));
});
function Fo() {
  return mr(Po);
}
const Io = u(`ZodNever`, (e, t) => {
  (rn.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Yr(e, t, n, r)));
});
function Lo(e) {
  return hr(Io, e);
}
const Ro = u(`ZodArray`, (e, t) => {
  (on.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => $r(e, t, n, r)),
    (e.element = t.element),
    ao(e, `ZodArray`, {
      min(e, t) {
        return this.check(Sr(e, t));
      },
      nonempty(e) {
        return this.check(Sr(1, e));
      },
      max(e, t) {
        return this.check(xr(e, t));
      },
      length(e, t) {
        return this.check(Cr(e, t));
      },
      unwrap() {
        return this.element;
      },
    }));
});
function zo(e, t) {
  return Ir(Ro, e, t);
}
const Bo = u(`ZodObject`, (e, t) => {
  (dn.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => ei(e, t, n, r)),
    S(e, `shape`, () => t.shape),
    ao(e, `ZodObject`, {
      keyof() {
        return Yo(Object.keys(this._zod.def.shape));
      },
      catchall(e) {
        return this.clone({ ...this._zod.def, catchall: e });
      },
      passthrough() {
        return this.clone({ ...this._zod.def, catchall: Fo() });
      },
      loose() {
        return this.clone({ ...this._zod.def, catchall: Fo() });
      },
      strict() {
        return this.clone({ ...this._zod.def, catchall: Lo() });
      },
      strip() {
        return this.clone({ ...this._zod.def, catchall: void 0 });
      },
      extend(e) {
        return pe(this, e);
      },
      safeExtend(e) {
        return me(this, e);
      },
      merge(e) {
        return he(this, e);
      },
      pick(e) {
        return de(this, e);
      },
      omit(e) {
        return fe(this, e);
      },
      partial(...e) {
        return ge(Qo, this, e[0]);
      },
      required(...e) {
        return _e(cs, this, e[0]);
      },
    }));
});
function Vo(e, t) {
  return new Bo({ type: `object`, shape: e, catchall: Fo(), ...T(t) });
}
const Ho = u(`ZodUnion`, (e, t) => {
  (pn.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => ti(e, t, n, r)),
    (e.options = t.options));
});
function Uo(e, t) {
  return new Ho({ type: `union`, options: e, ...T(t) });
}
const Wo = u(`ZodIntersection`, (e, t) => {
  (mn.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => ni(e, t, n, r)));
});
function Go(e, t) {
  return new Wo({ type: `intersection`, left: e, right: t });
}
const Ko = u(`ZodRecord`, (e, t) => {
  (_n.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => ri(e, t, n, r)),
    (e.keyType = t.keyType),
    (e.valueType = t.valueType));
});
function qo(e, t, n) {
  return !t || !t._zod
    ? new Ko({ type: `record`, keyType: Q(), valueType: e, ...T(t) })
    : new Ko({ type: `record`, keyType: e, valueType: t, ...T(n) });
}
const Jo = u(`ZodEnum`, (e, t) => {
  (vn.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Xr(e, t, n, r)),
    (e.enum = t.entries),
    (e.options = Object.values(t.entries)));
  let n = new Set(Object.keys(t.entries));
  ((e.extract = (e, r) => {
    let i = {};
    for (let r of e)
      if (n.has(r)) i[r] = t.entries[r];
      else throw Error(`Key ${r} not found in enum`);
    return new Jo({ ...t, checks: [], ...T(r), entries: i });
  }),
    (e.exclude = (e, r) => {
      let i = { ...t.entries };
      for (let t of e)
        if (n.has(t)) delete i[t];
        else throw Error(`Key ${t} not found in enum`);
      return new Jo({ ...t, checks: [], ...T(r), entries: i });
    }));
});
function Yo(e, t) {
  let n = Array.isArray(e) ? Object.fromEntries(e.map((e) => [e, e])) : e;
  return new Jo({ type: `enum`, entries: n, ...T(t) });
}
const Xo = u(`ZodTransform`, (e, t) => {
  (yn.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Qr(e, t, n, r)),
    (e._zod.parse = (n, r) => {
      if (r.direction === `backward`) throw new f(e.constructor.name);
      n.addIssue = (r) => {
        if (typeof r == `string`) n.issues.push(Se(r, n.value, t));
        else {
          let t = r;
          (t.fatal && (t.continue = !1),
            (t.code ??= `custom`),
            (t.input ??= n.value),
            (t.inst ??= e),
            n.issues.push(Se(t)));
        }
      };
      let i = t.transform(n.value, n);
      return i instanceof Promise
        ? i.then((e) => ((n.value = e), (n.fallback = !0), n))
        : ((n.value = i), (n.fallback = !0), n);
    }));
});
function Zo(e) {
  return new Xo({ type: `transform`, transform: e });
}
const Qo = u(`ZodOptional`, (e, t) => {
  (xn.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => di(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function $o(e) {
  return new Qo({ type: `optional`, innerType: e });
}
const es = u(`ZodExactOptional`, (e, t) => {
  (Sn.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => di(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function ts(e) {
  return new es({ type: `optional`, innerType: e });
}
const ns = u(`ZodNullable`, (e, t) => {
  (Cn.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => ii(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function rs(e) {
  return new ns({ type: `nullable`, innerType: e });
}
const is = u(`ZodDefault`, (e, t) => {
  (wn.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => oi(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType),
    (e.removeDefault = e.unwrap));
});
function as(e, t) {
  return new is({
    type: `default`,
    innerType: e,
    get defaultValue() {
      return typeof t == `function` ? t() : se(t);
    },
  });
}
const os = u(`ZodPrefault`, (e, t) => {
  (En.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => si(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function ss(e, t) {
  return new os({
    type: `prefault`,
    innerType: e,
    get defaultValue() {
      return typeof t == `function` ? t() : se(t);
    },
  });
}
const cs = u(`ZodNonOptional`, (e, t) => {
  (Dn.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => ai(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function ls(e, t) {
  return new cs({ type: `nonoptional`, innerType: e, ...T(t) });
}
const us = u(`ZodCatch`, (e, t) => {
  (kn.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => ci(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType),
    (e.removeCatch = e.unwrap));
});
function ds(e, t) {
  return new us({
    type: `catch`,
    innerType: e,
    catchValue: typeof t == `function` ? t : () => t,
  });
}
const fs = u(`ZodPipe`, (e, t) => {
  (An.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => li(e, t, n, r)),
    (e.in = t.in),
    (e.out = t.out));
});
function ps(e, t) {
  return new fs({ type: `pipe`, in: e, out: t });
}
const ms = u(`ZodReadonly`, (e, t) => {
  (Mn.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => ui(e, t, n, r)),
    (e.unwrap = () => e._zod.def.innerType));
});
function hs(e) {
  return new ms({ type: `readonly`, innerType: e });
}
const gs = u(`ZodCustom`, (e, t) => {
  (Nn.init(e, t),
    Z.init(e, t),
    (e._zod.processJSONSchema = (t, n, r) => Zr(e, t, n, r)));
});
function _s(e, t = {}) {
  return Lr(gs, e, t);
}
function vs(e, t) {
  return Rr(e, t);
}
const ys = Vo({
    id: Q(),
    parent: Q().nullish(),
    children: zo(Q()),
    message: Vo({ id: Q(), author: Vo({ role: Q() }) }).nullish(),
  }).refine(({ id: e, parent: t, message: n }) => !t || n?.id === e),
  bs = Vo({
    conversation_id: Q(),
    current_node: Q(),
    mapping: qo(Q(), ys),
    gizmo_id: Q().nullish(),
    context_scopes: zo(Q()).nullish(),
    is_do_not_remember: No().nullish(),
    is_temporary_chat: No().nullish(),
    moderation_results: zo(
      Vo({ message_id: Q(), blocked: No(), flagged: No() }),
    ).nullish(),
    title: Q().nullish(),
    safe_urls: zo(Q()).nullish(),
    blocked_urls: zo(Q()).nullish(),
    is_archived: No().nullish(),
    is_read_only: No().nullish(),
    default_model_slug: Q().nullish(),
    disabled_tool_ids: zo(Q()).nullish(),
    conversation_origin: Q().nullish(),
    update_time: ko().nullish(),
  }).refine(({ current_node: e, mapping: t }) => {
    let n = new Set(),
      r = e;
    for (; r; ) {
      let e = t[r];
      if (e == null || e.id !== r || n.has(r)) return !1;
      if ((n.add(r), !e.parent)) return e.message == null;
      if (!t[e.parent]?.children.includes(r)) return !1;
      r = e.parent;
    }
    return !1;
  });
function xs(e) {
  return bs.safeParse(e).success;
}
const Ss = new TextEncoder(),
  Cs = new TextDecoder(),
  ws = 12096e5,
  Ts = new Map(),
  Es = new Map();
let Ds,
  Os,
  ks = Promise.resolve(),
  As = 0,
  js = !1;
var Ms = class extends ba {
  #e;
  #t;
  [Symbol.dispose]() {
    let e = this.#t;
    ((this.#t = void 0), e != null && (Es.delete(e), e[Symbol.dispose]()));
  }
  request(e, t) {
    e.type === `activateScope` &&
      this.#e == null &&
      ((this.#e = Is(e.scope)),
      t != null &&
        ((this.#t = t.dup()),
        Es.set(this.#t, this.#e),
        this.#t.onRpcBroken(() => this[Symbol.dispose]())));
    let n = ks.then(async () => {
      if (
        e.type !== `activateScope` &&
        this.#e != null &&
        this.#e !== Os?.scopeKey
      )
        return {
          status: e.type === `readSnapshot` ? `miss` : `rejected`,
          reason: `inactive`,
        };
      switch (e.type) {
        case `activateScope`:
          return Bs(e.scope, e.limits);
        case `readSnapshot`:
          return Vs(e.artifactId, e.includePayload);
        case `writeSnapshot`:
          return Hs(e);
        case `deleteSnapshot`:
          (Ts.set(e.artifactId, Date.now()),
            Ps(Os?.scopeKey, e.artifactId),
            await Ds?.snapshots.delete(e.artifactId));
          return;
        case `clearDatabase`:
          return (Ps(Os?.scopeKey, void 0), Us());
      }
    });
    return (
      (e.type !== `readSnapshot` || e.includePayload) &&
        (ks = n.then(
          () => void 0,
          () => void 0,
        )),
      n
    );
  }
};
`onconnect` in self &&
  (self.onconnect = (e) => {
    let t = e.ports[0];
    t != null && xa(t, new Ms());
  });
var Ns = class extends wa {
  snapshots;
  keys;
  constructor() {
    (super(`codex-conversation-snapshot-cache`),
      this.version(1).stores({
        snapshots: `artifactId, writtenAt`,
        keys: `id`,
      }));
  }
};
function Ps(e, t) {
  for (let [n, r] of Es)
    r === e &&
      n(t).catch(() => {
        (Es.delete(n), n[Symbol.dispose]());
      });
}
function Fs() {
  return ((Ds ??= new Ns()), Ds);
}
function Is(e) {
  return JSON.stringify([e.authUserId, e.accountUserId, e.accountId]);
}
function Ls(e, t) {
  return Ss.encode(JSON.stringify([e, t, `legacy`]));
}
function Rs() {
  let e = globalThis.crypto;
  return e?.subtle != null && typeof e.getRandomValues == `function`
    ? e
    : void 0;
}
function zs(e, t) {
  return (
    e.conversation_id === t &&
    typeof e.current_node == `string` &&
    e.mapping != null &&
    (e.gizmo_id == null || e.gizmo_id.startsWith(`g-p-`)) &&
    e.owner == null &&
    e.is_do_not_remember !== !0 &&
    e.is_temporary_chat !== !0 &&
    e.context_truncation_continuation == null &&
    !e.context_scopes?.some((e) => e !== `GLOBAL`)
  );
}
async function Bs(e, t) {
  let n = Is(e);
  if (Os?.scopeKey === n) return;
  Ps(Os?.scopeKey, void 0);
  let r = (e, t) => (Number.isSafeInteger(e) && e > 0 ? Math.min(e, t) : t),
    i = {
      maxBytesPerEntry: r(t.maxBytesPerEntry, Ia.maxBytesPerEntry),
      maxEntries: r(t.maxEntries, Ia.maxEntries),
    };
  if (
    !(
      Ds != null ||
      typeof indexedDB.databases != `function` ||
      (await indexedDB.databases()).some(
        (e) => e.name === `codex-conversation-snapshot-cache`,
      )
    )
  ) {
    Os = { scopeKey: n, limits: i };
    return;
  }
  let a = Fs(),
    o = await a.transaction(`rw`, a.snapshots, a.keys, async () => {
      let e = await a.keys.get(`active`);
      if (e?.scopeKey === n) return e.key;
      (await a.snapshots.clear(), await a.keys.clear());
    });
  ((Os = { scopeKey: n, limits: i, key: o }), o != null && Ws(n));
}
async function Vs(e, t = !1) {
  let n = Os;
  if (n == null || Ds == null) return { status: `miss`, reason: `missing` };
  let r = Rs();
  if (r == null) return { status: `miss`, reason: `crypto_unavailable` };
  let i = Ts.get(e),
    a = await Ds.snapshots.get(e);
  if (a == null) return { status: `miss`, reason: `missing` };
  let o = Date.now() - a.writtenAt;
  if (o >= ws) return (Ws(n.scopeKey), { status: `miss`, reason: `expired` });
  if (
    !ArrayBuffer.isView(a.payloadBytes) ||
    a.payloadBytes.byteLength > n.limits.maxBytesPerEntry ||
    a.payloadBytes.byteLength <= 28
  )
    return { status: `miss`, reason: `corrupt` };
  if (n.key == null) return { status: `miss`, reason: `missing_key` };
  let s = performance.now(),
    c;
  try {
    let t = await r.subtle.decrypt(
        {
          name: `AES-GCM`,
          iv: a.payloadBytes.slice(0, 12),
          additionalData: Ls(n.scopeKey, e),
        },
        n.key,
        a.payloadBytes.slice(12),
      ),
      i = new Uint8Array(t);
    if (i[0] === 31 && i[1] === 139) {
      let e = new Response(i).body;
      if (e == null) return { status: `miss`, reason: `corrupt` };
      t = await new Response(
        e.pipeThrough(new DecompressionStream(`gzip`)),
      ).arrayBuffer();
    }
    c = JSON.parse(Cs.decode(t));
  } catch {
    return { status: `miss`, reason: `corrupt` };
  }
  return !xs(c) || !zs(c, e)
    ? { status: `miss`, reason: `invalid_payload` }
    : n !== Os || Ts.get(e) !== i
      ? { status: `miss`, reason: `missing` }
      : {
          status: `hit`,
          ageMs: o,
          byteLength: a.payloadBytes.byteLength,
          decodeDurationMs: performance.now() - s,
          payload: t ? c : void 0,
        };
}
async function Hs({ artifactId: e, payload: t, requestStartedAt: n }) {
  let r = Os;
  if (r == null) return { status: `rejected`, reason: `inactive` };
  let i = Ts.get(e);
  if (n <= As || (i != null && n <= i))
    return { status: `rejected`, reason: `invalidated` };
  if (!zs(t, e)) return { status: `rejected`, reason: `invalid_payload` };
  let a = Rs();
  if (a == null) return { status: `rejected`, reason: `crypto_unavailable` };
  let o = performance.now(),
    s = Ss.encode(JSON.stringify(t));
  if (
    s.byteLength > 1048576 &&
    typeof CompressionStream < `u` &&
    typeof DecompressionStream < `u`
  ) {
    let e = new Response(s).body;
    e != null &&
      (s = new Uint8Array(
        await new Response(
          e.pipeThrough(new CompressionStream(`gzip`)),
        ).arrayBuffer(),
      ));
  }
  if (s.byteLength + 12 + 16 > r.limits.maxBytesPerEntry)
    return { status: `rejected`, reason: `oversize` };
  let c = performance.now() - o,
    l =
      r.key == null
        ? await a.subtle.generateKey({ name: `AES-GCM`, length: 256 }, !1, [
            `encrypt`,
            `decrypt`,
          ])
        : void 0,
    u = Fs(),
    d = await u.transaction(`rw`, u.snapshots, u.keys, async () => {
      let n = await u.keys.get(`active`);
      if (
        (n == null &&
          l != null &&
          ((n = { id: `active`, scopeKey: r.scopeKey, key: l }),
          await u.keys.put(n)),
        n?.scopeKey !== r.scopeKey)
      )
        return { status: `rejected`, reason: `inactive` };
      r.key = n.key;
      let i = await u.snapshots.get(e);
      if (
        t.update_time != null &&
        i?.update_time != null &&
        t.update_time < i.update_time
      )
        return { status: `rejected`, reason: `stale` };
      let o = performance.now(),
        d = a.getRandomValues(new Uint8Array(12)),
        f = new Uint8Array(
          await wa.waitFor(
            a.subtle.encrypt(
              { name: `AES-GCM`, iv: d, additionalData: Ls(r.scopeKey, e) },
              n.key,
              s,
            ),
          ),
        ),
        p = new Uint8Array(d.length + f.length);
      (p.set(d), p.set(f, d.length));
      let m = c + performance.now() - o;
      await u.snapshots.put({
        artifactId: e,
        update_time: t.update_time,
        writtenAt: Date.now(),
        payloadBytes: p,
      });
      let h = (await u.snapshots.count()) - r.limits.maxEntries;
      if (h > 0) {
        let e = await u.snapshots.orderBy(`writtenAt`).limit(h).primaryKeys();
        await u.snapshots.bulkDelete(e);
      }
      return { status: `written`, byteLength: p.length, encodeDurationMs: m };
    });
  return (d.status === `written` && Ws(r.scopeKey), d);
}
async function Us() {
  let e = Os;
  (await Fs().delete({ disableAutoOpen: !0 }),
    (Ds = void 0),
    (Os = e == null ? void 0 : { scopeKey: e.scopeKey, limits: e.limits }),
    (As = Date.now()),
    Ts.clear());
}
function Ws(e) {
  js ||
    ((js = !0),
    (ks = ks
      .then(async () => {
        let t = Ds;
        t != null &&
          (await t.transaction(`rw`, t.snapshots, t.keys, async () => {
            (await t.keys.get(`active`))?.scopeKey === e &&
              (await t.snapshots
                .where(`writtenAt`)
                .belowOrEqual(Date.now() - ws)
                .delete());
          }));
      })
      .then(
        () => {
          js = !1;
        },
        () => {
          js = !1;
        },
      )));
}
//# sourceMappingURL=worker-3fe306248590.js.map
