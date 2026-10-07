import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e) {
  if (
    typeof e != `object` ||
    !e ||
    Array.isArray(e) ||
    !(`staticRejoinCheckoutBehavior` in e)
  )
    return;
  let t = e[r];
  return i.find((e) => e === t);
}
var n, r, i;
function a() {
  return (a = e(() => {
    ((n = `checkoutOnboardingReturnLocation`),
      (r = `staticRejoinCheckoutBehavior`),
      (i = [`pricing_after_cancellation`, `direct_checkout_once`]));
  }))();
}
var o, s, c, l;
function u() {
  return (u = e(() => {
    ((function (e) {
      e.assertEqual = (e) => {};
      function t(e) {}
      e.assertIs = t;
      function n(e) {
        throw Error();
      }
      ((e.assertNever = n),
        (e.arrayToEnum = (e) => {
          let t = {};
          for (let n of e) t[n] = n;
          return t;
        }),
        (e.getValidEnumValues = (t) => {
          let n = e.objectKeys(t).filter((e) => typeof t[t[e]] != `number`),
            r = {};
          for (let e of n) r[e] = t[e];
          return e.objectValues(r);
        }),
        (e.objectValues = (t) =>
          e.objectKeys(t).map(function (e) {
            return t[e];
          })),
        (e.objectKeys =
          typeof Object.keys == `function`
            ? (e) => Object.keys(e)
            : (e) => {
                let t = [];
                for (let n in e)
                  Object.prototype.hasOwnProperty.call(e, n) && t.push(n);
                return t;
              }),
        (e.find = (e, t) => {
          for (let n of e) if (t(n)) return n;
        }),
        (e.isInteger =
          typeof Number.isInteger == `function`
            ? (e) => Number.isInteger(e)
            : (e) =>
                typeof e == `number` &&
                Number.isFinite(e) &&
                Math.floor(e) === e));
      function r(e, t = ` | `) {
        return e.map((e) => (typeof e == `string` ? `'${e}'` : e)).join(t);
      }
      ((e.joinValues = r),
        (e.jsonStringifyReplacer = (e, t) =>
          typeof t == `bigint` ? t.toString() : t));
    })((o ||= {})),
      (function (e) {
        e.mergeShapes = (e, t) => ({ ...e, ...t });
      })((s ||= {})),
      (c = o.arrayToEnum([
        `string`,
        `nan`,
        `number`,
        `integer`,
        `float`,
        `boolean`,
        `date`,
        `bigint`,
        `symbol`,
        `function`,
        `undefined`,
        `null`,
        `array`,
        `object`,
        `unknown`,
        `promise`,
        `void`,
        `never`,
        `map`,
        `set`,
      ])),
      (l = (e) => {
        switch (typeof e) {
          case `undefined`:
            return c.undefined;
          case `string`:
            return c.string;
          case `number`:
            return Number.isNaN(e) ? c.nan : c.number;
          case `boolean`:
            return c.boolean;
          case `function`:
            return c.function;
          case `bigint`:
            return c.bigint;
          case `symbol`:
            return c.symbol;
          case `object`:
            return Array.isArray(e)
              ? c.array
              : e === null
                ? c.null
                : e.then &&
                    typeof e.then == `function` &&
                    e.catch &&
                    typeof e.catch == `function`
                  ? c.promise
                  : typeof Map < `u` && e instanceof Map
                    ? c.map
                    : typeof Set < `u` && e instanceof Set
                      ? c.set
                      : typeof Date < `u` && e instanceof Date
                        ? c.date
                        : c.object;
          default:
            return c.unknown;
        }
      }));
  }))();
}
var d, f;
function ee() {
  return (ee = e(() => {
    (u(),
      (d = o.arrayToEnum([
        `invalid_type`,
        `invalid_literal`,
        `custom`,
        `invalid_union`,
        `invalid_union_discriminator`,
        `invalid_enum_value`,
        `unrecognized_keys`,
        `invalid_arguments`,
        `invalid_return_type`,
        `invalid_date`,
        `invalid_string`,
        `too_small`,
        `too_big`,
        `invalid_intersection_types`,
        `not_multiple_of`,
        `not_finite`,
      ])),
      (f = class e extends Error {
        get errors() {
          return this.issues;
        }
        constructor(e) {
          (super(),
            (this.issues = []),
            (this.addIssue = (e) => {
              this.issues = [...this.issues, e];
            }),
            (this.addIssues = (e = []) => {
              this.issues = [...this.issues, ...e];
            }));
          let t = new.target.prototype;
          (Object.setPrototypeOf
            ? Object.setPrototypeOf(this, t)
            : (this.__proto__ = t),
            (this.name = `ZodError`),
            (this.issues = e));
        }
        format(e) {
          let t =
              e ||
              function (e) {
                return e.message;
              },
            n = { _errors: [] },
            r = (e) => {
              for (let i of e.issues)
                if (i.code === `invalid_union`) i.unionErrors.map(r);
                else if (i.code === `invalid_return_type`) r(i.returnTypeError);
                else if (i.code === `invalid_arguments`) r(i.argumentsError);
                else if (i.path.length === 0) n._errors.push(t(i));
                else {
                  let e = n,
                    r = 0;
                  for (; r < i.path.length; ) {
                    let n = i.path[r];
                    (r === i.path.length - 1
                      ? ((e[n] = e[n] || { _errors: [] }),
                        e[n]._errors.push(t(i)))
                      : (e[n] = e[n] || { _errors: [] }),
                      (e = e[n]),
                      r++);
                  }
                }
            };
          return (r(this), n);
        }
        static assert(t) {
          if (!(t instanceof e)) throw Error(`Not a ZodError: ${t}`);
        }
        toString() {
          return this.message;
        }
        get message() {
          return JSON.stringify(this.issues, o.jsonStringifyReplacer, 2);
        }
        get isEmpty() {
          return this.issues.length === 0;
        }
        flatten(e = (e) => e.message) {
          let t = {},
            n = [];
          for (let r of this.issues)
            if (r.path.length > 0) {
              let n = r.path[0];
              ((t[n] = t[n] || []), t[n].push(e(r)));
            } else n.push(e(r));
          return { formErrors: n, fieldErrors: t };
        }
        get formErrors() {
          return this.flatten();
        }
      }),
      (f.create = (e) => new f(e)));
  }))();
}
var p;
function te() {
  return (te = e(() => {
    (ee(),
      u(),
      (p = (e, t) => {
        let n;
        switch (e.code) {
          case d.invalid_type:
            n =
              e.received === c.undefined
                ? `Required`
                : `Expected ${e.expected}, received ${e.received}`;
            break;
          case d.invalid_literal:
            n = `Invalid literal value, expected ${JSON.stringify(e.expected, o.jsonStringifyReplacer)}`;
            break;
          case d.unrecognized_keys:
            n = `Unrecognized key(s) in object: ${o.joinValues(e.keys, `, `)}`;
            break;
          case d.invalid_union:
            n = `Invalid input`;
            break;
          case d.invalid_union_discriminator:
            n = `Invalid discriminator value. Expected ${o.joinValues(e.options)}`;
            break;
          case d.invalid_enum_value:
            n = `Invalid enum value. Expected ${o.joinValues(e.options)}, received '${e.received}'`;
            break;
          case d.invalid_arguments:
            n = `Invalid function arguments`;
            break;
          case d.invalid_return_type:
            n = `Invalid function return type`;
            break;
          case d.invalid_date:
            n = `Invalid date`;
            break;
          case d.invalid_string:
            typeof e.validation == `object`
              ? `includes` in e.validation
                ? ((n = `Invalid input: must include "${e.validation.includes}"`),
                  typeof e.validation.position == `number` &&
                    (n = `${n} at one or more positions greater than or equal to ${e.validation.position}`))
                : `startsWith` in e.validation
                  ? (n = `Invalid input: must start with "${e.validation.startsWith}"`)
                  : `endsWith` in e.validation
                    ? (n = `Invalid input: must end with "${e.validation.endsWith}"`)
                    : o.assertNever(e.validation)
              : (n =
                  e.validation === `regex`
                    ? `Invalid`
                    : `Invalid ${e.validation}`);
            break;
          case d.too_small:
            n =
              e.type === `array`
                ? `Array must contain ${e.exact ? `exactly` : e.inclusive ? `at least` : `more than`} ${e.minimum} element(s)`
                : e.type === `string`
                  ? `String must contain ${e.exact ? `exactly` : e.inclusive ? `at least` : `over`} ${e.minimum} character(s)`
                  : e.type === `number` || e.type === `bigint`
                    ? `Number must be ${e.exact ? `exactly equal to ` : e.inclusive ? `greater than or equal to ` : `greater than `}${e.minimum}`
                    : e.type === `date`
                      ? `Date must be ${e.exact ? `exactly equal to ` : e.inclusive ? `greater than or equal to ` : `greater than `}${new Date(Number(e.minimum))}`
                      : `Invalid input`;
            break;
          case d.too_big:
            n =
              e.type === `array`
                ? `Array must contain ${e.exact ? `exactly` : e.inclusive ? `at most` : `less than`} ${e.maximum} element(s)`
                : e.type === `string`
                  ? `String must contain ${e.exact ? `exactly` : e.inclusive ? `at most` : `under`} ${e.maximum} character(s)`
                  : e.type === `number`
                    ? `Number must be ${e.exact ? `exactly` : e.inclusive ? `less than or equal to` : `less than`} ${e.maximum}`
                    : e.type === `bigint`
                      ? `BigInt must be ${e.exact ? `exactly` : e.inclusive ? `less than or equal to` : `less than`} ${e.maximum}`
                      : e.type === `date`
                        ? `Date must be ${e.exact ? `exactly` : e.inclusive ? `smaller than or equal to` : `smaller than`} ${new Date(Number(e.maximum))}`
                        : `Invalid input`;
            break;
          case d.custom:
            n = `Invalid input`;
            break;
          case d.invalid_intersection_types:
            n = `Intersection results could not be merged`;
            break;
          case d.not_multiple_of:
            n = `Number must be a multiple of ${e.multipleOf}`;
            break;
          case d.not_finite:
            n = `Number must be finite`;
            break;
          default:
            ((n = t.defaultError), o.assertNever(e));
        }
        return { message: n };
      }));
  }))();
}
function ne() {
  return re;
}
var re;
function ie() {
  return (ie = e(() => {
    (te(), (re = p));
  }))();
}
function m(e, t) {
  let n = ne(),
    r = h({
      issueData: t,
      data: e.data,
      path: e.path,
      errorMaps: [
        e.common.contextualErrorMap,
        e.schemaErrorMap,
        n,
        n === p ? void 0 : p,
      ].filter((e) => !!e),
    });
  e.common.issues.push(r);
}
var h, g, _, v, y, ae, oe, b, x;
function se() {
  return (se = e(() => {
    (ie(),
      te(),
      (h = (e) => {
        let { data: t, path: n, errorMaps: r, issueData: i } = e,
          a = [...n, ...(i.path || [])],
          o = { ...i, path: a };
        if (i.message !== void 0) return { ...i, path: a, message: i.message };
        let s = ``,
          c = r
            .filter((e) => !!e)
            .slice()
            .reverse();
        for (let e of c) s = e(o, { data: t, defaultError: s }).message;
        return { ...i, path: a, message: s };
      }),
      (g = class e {
        constructor() {
          this.value = `valid`;
        }
        dirty() {
          this.value === `valid` && (this.value = `dirty`);
        }
        abort() {
          this.value !== `aborted` && (this.value = `aborted`);
        }
        static mergeArray(e, t) {
          let n = [];
          for (let r of t) {
            if (r.status === `aborted`) return _;
            (r.status === `dirty` && e.dirty(), n.push(r.value));
          }
          return { status: e.value, value: n };
        }
        static async mergeObjectAsync(t, n) {
          let r = [];
          for (let e of n) {
            let t = await e.key,
              n = await e.value;
            r.push({ key: t, value: n });
          }
          return e.mergeObjectSync(t, r);
        }
        static mergeObjectSync(e, t) {
          let n = {};
          for (let r of t) {
            let { key: t, value: i } = r;
            if (t.status === `aborted` || i.status === `aborted`) return _;
            (t.status === `dirty` && e.dirty(),
              i.status === `dirty` && e.dirty(),
              t.value !== `__proto__` &&
                (i.value !== void 0 || r.alwaysSet) &&
                (n[t.value] = i.value));
          }
          return { status: e.value, value: n };
        }
      }),
      (_ = Object.freeze({ status: `aborted` })),
      (v = (e) => ({ status: `dirty`, value: e })),
      (y = (e) => ({ status: `valid`, value: e })),
      (ae = (e) => e.status === `aborted`),
      (oe = (e) => e.status === `dirty`),
      (b = (e) => e.status === `valid`),
      (x = (e) => typeof Promise < `u` && e instanceof Promise));
  }))();
}
var S;
function ce() {
  return (ce = e(() => {
    (function (e) {
      ((e.errToObj = (e) => (typeof e == `string` ? { message: e } : e || {})),
        (e.toString = (e) => (typeof e == `string` ? e : e?.message)));
    })((S ||= {}));
  }))();
}
function C(e) {
  if (!e) return {};
  let {
    errorMap: t,
    invalid_type_error: n,
    required_error: r,
    description: i,
  } = e;
  if (t && (n || r))
    throw Error(
      `Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`,
    );
  return t
    ? { errorMap: t, description: i }
    : {
        errorMap: (t, i) => {
          let { message: a } = e;
          return t.code === `invalid_enum_value`
            ? { message: a ?? i.defaultError }
            : i.data === void 0
              ? { message: a ?? r ?? i.defaultError }
              : t.code === `invalid_type`
                ? { message: a ?? n ?? i.defaultError }
                : { message: i.defaultError };
        },
        description: i,
      };
}
function le(e) {
  let t = `[0-5]\\d`;
  e.precision
    ? (t = `${t}\\.\\d{${e.precision}}`)
    : (e.precision ?? (t = `${t}(\\.\\d+)?`));
  let n = e.precision ? `+` : `?`;
  return `([01]\\d|2[0-3]):[0-5]\\d(:${t})${n}`;
}
function ue(e) {
  return RegExp(`^${le(e)}$`);
}
function de(e) {
  let t = `${Fe}T${le(e)}`,
    n = [];
  return (
    n.push(e.local ? `Z?` : `Z`),
    e.offset && n.push(`([+-]\\d{2}:?\\d{2})`),
    (t = `${t}(${n.join(`|`)})`),
    RegExp(`^${t}$`)
  );
}
function fe(e, t) {
  return !(
    ((t !== `v4` && t) || !ke.test(e)) &&
    ((t !== `v6` && t) || !je.test(e))
  );
}
function pe(e, t) {
  if (!we.test(e)) return !1;
  try {
    let [n] = e.split(`.`);
    if (!n) return !1;
    let r = n
        .replace(/-/g, `+`)
        .replace(/_/g, `/`)
        .padEnd(n.length + ((4 - (n.length % 4)) % 4), `=`),
      i = JSON.parse(atob(r));
    return !(
      typeof i != `object` ||
      !i ||
      (`typ` in i && i?.typ !== `JWT`) ||
      !i.alg ||
      (t && i.alg !== t)
    );
  } catch {
    return !1;
  }
}
function me(e, t) {
  return !(
    ((t !== `v4` && t) || !Ae.test(e)) &&
    ((t !== `v6` && t) || !Me.test(e))
  );
}
function he(e, t) {
  let n = (e.toString().split(`.`)[1] || ``).length,
    r = (t.toString().split(`.`)[1] || ``).length,
    i = n > r ? n : r;
  return (
    (Number.parseInt(e.toFixed(i).replace(`.`, ``)) %
      Number.parseInt(t.toFixed(i).replace(`.`, ``))) /
    10 ** i
  );
}
function w(e) {
  if (e instanceof F) {
    let t = {};
    for (let n in e.shape) {
      let r = e.shape[n];
      t[n] = J.create(w(r));
    }
    return new F({ ...e._def, shape: () => t });
  }
  return e instanceof P
    ? new P({ ...e._def, type: w(e.element) })
    : e instanceof J
      ? J.create(w(e.unwrap()))
      : e instanceof Y
        ? Y.create(w(e.unwrap()))
        : e instanceof z
          ? z.create(e.items.map((e) => w(e)))
          : e;
}
function ge(e, t) {
  let n = l(e),
    r = l(t);
  if (e === t) return { valid: !0, data: e };
  if (n === c.object && r === c.object) {
    let n = o.objectKeys(t),
      r = o.objectKeys(e).filter((e) => n.indexOf(e) !== -1),
      i = { ...e, ...t };
    for (let n of r) {
      let r = ge(e[n], t[n]);
      if (!r.valid) return { valid: !1 };
      i[n] = r.data;
    }
    return { valid: !0, data: i };
  }
  if (n === c.array && r === c.array) {
    if (e.length !== t.length) return { valid: !1 };
    let n = [];
    for (let r = 0; r < e.length; r++) {
      let i = e[r],
        a = t[r],
        o = ge(i, a);
      if (!o.valid) return { valid: !1 };
      n.push(o.data);
    }
    return { valid: !0, data: n };
  }
  return n === c.date && r === c.date && +e == +t
    ? { valid: !0, data: e }
    : { valid: !1 };
}
function _e(e, t) {
  return new W({ values: e, typeName: $.ZodEnum, ...C(t) });
}
var T,
  ve,
  E,
  ye,
  be,
  xe,
  Se,
  Ce,
  we,
  Te,
  Ee,
  De,
  Oe,
  ke,
  Ae,
  je,
  Me,
  Ne,
  Pe,
  Fe,
  Ie,
  D,
  Le,
  Re,
  ze,
  Be,
  Ve,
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
  He,
  R,
  z,
  Ue,
  B,
  V,
  We,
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
  Ge,
  Ke,
  qe,
  Q,
  $,
  Je,
  Ye,
  Xe,
  Ze,
  Qe,
  $e,
  et;
function tt() {
  return (tt = e(() => {
    (ee(),
      ie(),
      ce(),
      se(),
      u(),
      (T = class {
        constructor(e, t, n, r) {
          ((this._cachedPath = []),
            (this.parent = e),
            (this.data = t),
            (this._path = n),
            (this._key = r));
        }
        get path() {
          return (
            this._cachedPath.length ||
              (Array.isArray(this._key)
                ? this._cachedPath.push(...this._path, ...this._key)
                : this._cachedPath.push(...this._path, this._key)),
            this._cachedPath
          );
        }
      }),
      (ve = (e, t) => {
        if (b(t)) return { success: !0, data: t.value };
        if (!e.common.issues.length)
          throw Error(`Validation failed but no issues detected.`);
        return {
          success: !1,
          get error() {
            if (this._error) return this._error;
            let t = new f(e.common.issues);
            return ((this._error = t), this._error);
          },
        };
      }),
      (E = class {
        get description() {
          return this._def.description;
        }
        _getType(e) {
          return l(e.data);
        }
        _getOrReturnCtx(e, t) {
          return (
            t || {
              common: e.parent.common,
              data: e.data,
              parsedType: l(e.data),
              schemaErrorMap: this._def.errorMap,
              path: e.path,
              parent: e.parent,
            }
          );
        }
        _processInputParams(e) {
          return {
            status: new g(),
            ctx: {
              common: e.parent.common,
              data: e.data,
              parsedType: l(e.data),
              schemaErrorMap: this._def.errorMap,
              path: e.path,
              parent: e.parent,
            },
          };
        }
        _parseSync(e) {
          let t = this._parse(e);
          if (x(t)) throw Error(`Synchronous parse encountered promise.`);
          return t;
        }
        _parseAsync(e) {
          let t = this._parse(e);
          return Promise.resolve(t);
        }
        parse(e, t) {
          let n = this.safeParse(e, t);
          if (n.success) return n.data;
          throw n.error;
        }
        safeParse(e, t) {
          let n = {
              common: {
                issues: [],
                async: t?.async ?? !1,
                contextualErrorMap: t?.errorMap,
              },
              path: t?.path || [],
              schemaErrorMap: this._def.errorMap,
              parent: null,
              data: e,
              parsedType: l(e),
            },
            r = this._parseSync({ data: e, path: n.path, parent: n });
          return ve(n, r);
        }
        "~validate"(e) {
          let t = {
            common: { issues: [], async: !!this[`~standard`].async },
            path: [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: e,
            parsedType: l(e),
          };
          if (!this[`~standard`].async)
            try {
              let n = this._parseSync({ data: e, path: [], parent: t });
              return b(n) ? { value: n.value } : { issues: t.common.issues };
            } catch (e) {
              (e?.message?.toLowerCase()?.includes(`encountered`) &&
                (this[`~standard`].async = !0),
                (t.common = { issues: [], async: !0 }));
            }
          return this._parseAsync({ data: e, path: [], parent: t }).then((e) =>
            b(e) ? { value: e.value } : { issues: t.common.issues },
          );
        }
        async parseAsync(e, t) {
          let n = await this.safeParseAsync(e, t);
          if (n.success) return n.data;
          throw n.error;
        }
        async safeParseAsync(e, t) {
          let n = {
              common: {
                issues: [],
                contextualErrorMap: t?.errorMap,
                async: !0,
              },
              path: t?.path || [],
              schemaErrorMap: this._def.errorMap,
              parent: null,
              data: e,
              parsedType: l(e),
            },
            r = this._parse({ data: e, path: n.path, parent: n }),
            i = await (x(r) ? r : Promise.resolve(r));
          return ve(n, i);
        }
        refine(e, t) {
          let n = (e) =>
            typeof t == `string` || t === void 0
              ? { message: t }
              : typeof t == `function`
                ? t(e)
                : t;
          return this._refinement((t, r) => {
            let i = e(t),
              a = () => r.addIssue({ code: d.custom, ...n(t) });
            return typeof Promise < `u` && i instanceof Promise
              ? i.then((e) => (e ? !0 : (a(), !1)))
              : i
                ? !0
                : (a(), !1);
          });
        }
        refinement(e, t) {
          return this._refinement((n, r) =>
            e(n) ? !0 : (r.addIssue(typeof t == `function` ? t(n, r) : t), !1),
          );
        }
        _refinement(e) {
          return new q({
            schema: this,
            typeName: $.ZodEffects,
            effect: { type: `refinement`, refinement: e },
          });
        }
        superRefine(e) {
          return this._refinement(e);
        }
        constructor(e) {
          ((this.spa = this.safeParseAsync),
            (this._def = e),
            (this.parse = this.parse.bind(this)),
            (this.safeParse = this.safeParse.bind(this)),
            (this.parseAsync = this.parseAsync.bind(this)),
            (this.safeParseAsync = this.safeParseAsync.bind(this)),
            (this.spa = this.spa.bind(this)),
            (this.refine = this.refine.bind(this)),
            (this.refinement = this.refinement.bind(this)),
            (this.superRefine = this.superRefine.bind(this)),
            (this.optional = this.optional.bind(this)),
            (this.nullable = this.nullable.bind(this)),
            (this.nullish = this.nullish.bind(this)),
            (this.array = this.array.bind(this)),
            (this.promise = this.promise.bind(this)),
            (this.or = this.or.bind(this)),
            (this.and = this.and.bind(this)),
            (this.transform = this.transform.bind(this)),
            (this.brand = this.brand.bind(this)),
            (this.default = this.default.bind(this)),
            (this.catch = this.catch.bind(this)),
            (this.describe = this.describe.bind(this)),
            (this.pipe = this.pipe.bind(this)),
            (this.readonly = this.readonly.bind(this)),
            (this.isNullable = this.isNullable.bind(this)),
            (this.isOptional = this.isOptional.bind(this)),
            (this[`~standard`] = {
              version: 1,
              vendor: `zod`,
              validate: (e) => this[`~validate`](e),
            }));
        }
        optional() {
          return J.create(this, this._def);
        }
        nullable() {
          return Y.create(this, this._def);
        }
        nullish() {
          return this.nullable().optional();
        }
        array() {
          return P.create(this);
        }
        promise() {
          return K.create(this, this._def);
        }
        or(e) {
          return I.create([this, e], this._def);
        }
        and(e) {
          return R.create(this, e, this._def);
        }
        transform(e) {
          return new q({
            ...C(this._def),
            schema: this,
            typeName: $.ZodEffects,
            effect: { type: `transform`, transform: e },
          });
        }
        default(e) {
          let t = typeof e == `function` ? e : () => e;
          return new X({
            ...C(this._def),
            innerType: this,
            defaultValue: t,
            typeName: $.ZodDefault,
          });
        }
        brand() {
          return new Ke({
            typeName: $.ZodBranded,
            type: this,
            ...C(this._def),
          });
        }
        catch(e) {
          let t = typeof e == `function` ? e : () => e;
          return new Z({
            ...C(this._def),
            innerType: this,
            catchValue: t,
            typeName: $.ZodCatch,
          });
        }
        describe(e) {
          let t = this.constructor;
          return new t({ ...this._def, description: e });
        }
        pipe(e) {
          return qe.create(this, e);
        }
        readonly() {
          return Q.create(this);
        }
        isOptional() {
          return this.safeParse(void 0).success;
        }
        isNullable() {
          return this.safeParse(null).success;
        }
      }),
      (ye = /^c[^\s-]{8,}$/i),
      (be = /^[0-9a-z]+$/),
      (xe = /^[0-9A-HJKMNP-TV-Z]{26}$/i),
      (Se =
        /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i),
      (Ce = /^[a-z0-9_-]{21}$/i),
      (we = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/),
      (Te =
        /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/),
      (Ee =
        /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i),
      (De = `^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$`),
      (ke =
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/),
      (Ae =
        /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/),
      (je =
        /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/),
      (Me =
        /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/),
      (Ne = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/),
      (Pe =
        /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/),
      (Fe = `((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))`),
      (Ie = RegExp(`^${Fe}$`)),
      (D = class e extends E {
        _parse(e) {
          if (
            (this._def.coerce && (e.data = String(e.data)),
            this._getType(e) !== c.string)
          ) {
            let t = this._getOrReturnCtx(e);
            return (
              m(t, {
                code: d.invalid_type,
                expected: c.string,
                received: t.parsedType,
              }),
              _
            );
          }
          let t = new g(),
            n;
          for (let r of this._def.checks)
            if (r.kind === `min`)
              e.data.length < r.value &&
                ((n = this._getOrReturnCtx(e, n)),
                m(n, {
                  code: d.too_small,
                  minimum: r.value,
                  type: `string`,
                  inclusive: !0,
                  exact: !1,
                  message: r.message,
                }),
                t.dirty());
            else if (r.kind === `max`)
              e.data.length > r.value &&
                ((n = this._getOrReturnCtx(e, n)),
                m(n, {
                  code: d.too_big,
                  maximum: r.value,
                  type: `string`,
                  inclusive: !0,
                  exact: !1,
                  message: r.message,
                }),
                t.dirty());
            else if (r.kind === `length`) {
              let i = e.data.length > r.value,
                a = e.data.length < r.value;
              (i || a) &&
                ((n = this._getOrReturnCtx(e, n)),
                i
                  ? m(n, {
                      code: d.too_big,
                      maximum: r.value,
                      type: `string`,
                      inclusive: !0,
                      exact: !0,
                      message: r.message,
                    })
                  : a &&
                    m(n, {
                      code: d.too_small,
                      minimum: r.value,
                      type: `string`,
                      inclusive: !0,
                      exact: !0,
                      message: r.message,
                    }),
                t.dirty());
            } else if (r.kind === `email`)
              Ee.test(e.data) ||
                ((n = this._getOrReturnCtx(e, n)),
                m(n, {
                  validation: `email`,
                  code: d.invalid_string,
                  message: r.message,
                }),
                t.dirty());
            else if (r.kind === `emoji`)
              ((Oe ||= new RegExp(De, `u`)),
                Oe.test(e.data) ||
                  ((n = this._getOrReturnCtx(e, n)),
                  m(n, {
                    validation: `emoji`,
                    code: d.invalid_string,
                    message: r.message,
                  }),
                  t.dirty()));
            else if (r.kind === `uuid`)
              Se.test(e.data) ||
                ((n = this._getOrReturnCtx(e, n)),
                m(n, {
                  validation: `uuid`,
                  code: d.invalid_string,
                  message: r.message,
                }),
                t.dirty());
            else if (r.kind === `nanoid`)
              Ce.test(e.data) ||
                ((n = this._getOrReturnCtx(e, n)),
                m(n, {
                  validation: `nanoid`,
                  code: d.invalid_string,
                  message: r.message,
                }),
                t.dirty());
            else if (r.kind === `cuid`)
              ye.test(e.data) ||
                ((n = this._getOrReturnCtx(e, n)),
                m(n, {
                  validation: `cuid`,
                  code: d.invalid_string,
                  message: r.message,
                }),
                t.dirty());
            else if (r.kind === `cuid2`)
              be.test(e.data) ||
                ((n = this._getOrReturnCtx(e, n)),
                m(n, {
                  validation: `cuid2`,
                  code: d.invalid_string,
                  message: r.message,
                }),
                t.dirty());
            else if (r.kind === `ulid`)
              xe.test(e.data) ||
                ((n = this._getOrReturnCtx(e, n)),
                m(n, {
                  validation: `ulid`,
                  code: d.invalid_string,
                  message: r.message,
                }),
                t.dirty());
            else if (r.kind === `url`)
              try {
                new URL(e.data);
              } catch {
                ((n = this._getOrReturnCtx(e, n)),
                  m(n, {
                    validation: `url`,
                    code: d.invalid_string,
                    message: r.message,
                  }),
                  t.dirty());
              }
            else
              r.kind === `regex`
                ? ((r.regex.lastIndex = 0),
                  r.regex.test(e.data) ||
                    ((n = this._getOrReturnCtx(e, n)),
                    m(n, {
                      validation: `regex`,
                      code: d.invalid_string,
                      message: r.message,
                    }),
                    t.dirty()))
                : r.kind === `trim`
                  ? (e.data = e.data.trim())
                  : r.kind === `includes`
                    ? e.data.includes(r.value, r.position) ||
                      ((n = this._getOrReturnCtx(e, n)),
                      m(n, {
                        code: d.invalid_string,
                        validation: { includes: r.value, position: r.position },
                        message: r.message,
                      }),
                      t.dirty())
                    : r.kind === `toLowerCase`
                      ? (e.data = e.data.toLowerCase())
                      : r.kind === `toUpperCase`
                        ? (e.data = e.data.toUpperCase())
                        : r.kind === `startsWith`
                          ? e.data.startsWith(r.value) ||
                            ((n = this._getOrReturnCtx(e, n)),
                            m(n, {
                              code: d.invalid_string,
                              validation: { startsWith: r.value },
                              message: r.message,
                            }),
                            t.dirty())
                          : r.kind === `endsWith`
                            ? e.data.endsWith(r.value) ||
                              ((n = this._getOrReturnCtx(e, n)),
                              m(n, {
                                code: d.invalid_string,
                                validation: { endsWith: r.value },
                                message: r.message,
                              }),
                              t.dirty())
                            : r.kind === `datetime`
                              ? de(r).test(e.data) ||
                                ((n = this._getOrReturnCtx(e, n)),
                                m(n, {
                                  code: d.invalid_string,
                                  validation: `datetime`,
                                  message: r.message,
                                }),
                                t.dirty())
                              : r.kind === `date`
                                ? Ie.test(e.data) ||
                                  ((n = this._getOrReturnCtx(e, n)),
                                  m(n, {
                                    code: d.invalid_string,
                                    validation: `date`,
                                    message: r.message,
                                  }),
                                  t.dirty())
                                : r.kind === `time`
                                  ? ue(r).test(e.data) ||
                                    ((n = this._getOrReturnCtx(e, n)),
                                    m(n, {
                                      code: d.invalid_string,
                                      validation: `time`,
                                      message: r.message,
                                    }),
                                    t.dirty())
                                  : r.kind === `duration`
                                    ? Te.test(e.data) ||
                                      ((n = this._getOrReturnCtx(e, n)),
                                      m(n, {
                                        validation: `duration`,
                                        code: d.invalid_string,
                                        message: r.message,
                                      }),
                                      t.dirty())
                                    : r.kind === `ip`
                                      ? fe(e.data, r.version) ||
                                        ((n = this._getOrReturnCtx(e, n)),
                                        m(n, {
                                          validation: `ip`,
                                          code: d.invalid_string,
                                          message: r.message,
                                        }),
                                        t.dirty())
                                      : r.kind === `jwt`
                                        ? pe(e.data, r.alg) ||
                                          ((n = this._getOrReturnCtx(e, n)),
                                          m(n, {
                                            validation: `jwt`,
                                            code: d.invalid_string,
                                            message: r.message,
                                          }),
                                          t.dirty())
                                        : r.kind === `cidr`
                                          ? me(e.data, r.version) ||
                                            ((n = this._getOrReturnCtx(e, n)),
                                            m(n, {
                                              validation: `cidr`,
                                              code: d.invalid_string,
                                              message: r.message,
                                            }),
                                            t.dirty())
                                          : r.kind === `base64`
                                            ? Ne.test(e.data) ||
                                              ((n = this._getOrReturnCtx(e, n)),
                                              m(n, {
                                                validation: `base64`,
                                                code: d.invalid_string,
                                                message: r.message,
                                              }),
                                              t.dirty())
                                            : r.kind === `base64url`
                                              ? Pe.test(e.data) ||
                                                ((n = this._getOrReturnCtx(
                                                  e,
                                                  n,
                                                )),
                                                m(n, {
                                                  validation: `base64url`,
                                                  code: d.invalid_string,
                                                  message: r.message,
                                                }),
                                                t.dirty())
                                              : o.assertNever(r);
          return { status: t.value, value: e.data };
        }
        _regex(e, t, n) {
          return this.refinement((t) => e.test(t), {
            validation: t,
            code: d.invalid_string,
            ...S.errToObj(n),
          });
        }
        _addCheck(t) {
          return new e({ ...this._def, checks: [...this._def.checks, t] });
        }
        email(e) {
          return this._addCheck({ kind: `email`, ...S.errToObj(e) });
        }
        url(e) {
          return this._addCheck({ kind: `url`, ...S.errToObj(e) });
        }
        emoji(e) {
          return this._addCheck({ kind: `emoji`, ...S.errToObj(e) });
        }
        uuid(e) {
          return this._addCheck({ kind: `uuid`, ...S.errToObj(e) });
        }
        nanoid(e) {
          return this._addCheck({ kind: `nanoid`, ...S.errToObj(e) });
        }
        cuid(e) {
          return this._addCheck({ kind: `cuid`, ...S.errToObj(e) });
        }
        cuid2(e) {
          return this._addCheck({ kind: `cuid2`, ...S.errToObj(e) });
        }
        ulid(e) {
          return this._addCheck({ kind: `ulid`, ...S.errToObj(e) });
        }
        base64(e) {
          return this._addCheck({ kind: `base64`, ...S.errToObj(e) });
        }
        base64url(e) {
          return this._addCheck({ kind: `base64url`, ...S.errToObj(e) });
        }
        jwt(e) {
          return this._addCheck({ kind: `jwt`, ...S.errToObj(e) });
        }
        ip(e) {
          return this._addCheck({ kind: `ip`, ...S.errToObj(e) });
        }
        cidr(e) {
          return this._addCheck({ kind: `cidr`, ...S.errToObj(e) });
        }
        datetime(e) {
          return typeof e == `string`
            ? this._addCheck({
                kind: `datetime`,
                precision: null,
                offset: !1,
                local: !1,
                message: e,
              })
            : this._addCheck({
                kind: `datetime`,
                precision: e?.precision === void 0 ? null : e?.precision,
                offset: e?.offset ?? !1,
                local: e?.local ?? !1,
                ...S.errToObj(e?.message),
              });
        }
        date(e) {
          return this._addCheck({ kind: `date`, message: e });
        }
        time(e) {
          return typeof e == `string`
            ? this._addCheck({ kind: `time`, precision: null, message: e })
            : this._addCheck({
                kind: `time`,
                precision: e?.precision === void 0 ? null : e?.precision,
                ...S.errToObj(e?.message),
              });
        }
        duration(e) {
          return this._addCheck({ kind: `duration`, ...S.errToObj(e) });
        }
        regex(e, t) {
          return this._addCheck({ kind: `regex`, regex: e, ...S.errToObj(t) });
        }
        includes(e, t) {
          return this._addCheck({
            kind: `includes`,
            value: e,
            position: t?.position,
            ...S.errToObj(t?.message),
          });
        }
        startsWith(e, t) {
          return this._addCheck({
            kind: `startsWith`,
            value: e,
            ...S.errToObj(t),
          });
        }
        endsWith(e, t) {
          return this._addCheck({
            kind: `endsWith`,
            value: e,
            ...S.errToObj(t),
          });
        }
        min(e, t) {
          return this._addCheck({ kind: `min`, value: e, ...S.errToObj(t) });
        }
        max(e, t) {
          return this._addCheck({ kind: `max`, value: e, ...S.errToObj(t) });
        }
        length(e, t) {
          return this._addCheck({ kind: `length`, value: e, ...S.errToObj(t) });
        }
        nonempty(e) {
          return this.min(1, S.errToObj(e));
        }
        trim() {
          return new e({
            ...this._def,
            checks: [...this._def.checks, { kind: `trim` }],
          });
        }
        toLowerCase() {
          return new e({
            ...this._def,
            checks: [...this._def.checks, { kind: `toLowerCase` }],
          });
        }
        toUpperCase() {
          return new e({
            ...this._def,
            checks: [...this._def.checks, { kind: `toUpperCase` }],
          });
        }
        get isDatetime() {
          return !!this._def.checks.find((e) => e.kind === `datetime`);
        }
        get isDate() {
          return !!this._def.checks.find((e) => e.kind === `date`);
        }
        get isTime() {
          return !!this._def.checks.find((e) => e.kind === `time`);
        }
        get isDuration() {
          return !!this._def.checks.find((e) => e.kind === `duration`);
        }
        get isEmail() {
          return !!this._def.checks.find((e) => e.kind === `email`);
        }
        get isURL() {
          return !!this._def.checks.find((e) => e.kind === `url`);
        }
        get isEmoji() {
          return !!this._def.checks.find((e) => e.kind === `emoji`);
        }
        get isUUID() {
          return !!this._def.checks.find((e) => e.kind === `uuid`);
        }
        get isNANOID() {
          return !!this._def.checks.find((e) => e.kind === `nanoid`);
        }
        get isCUID() {
          return !!this._def.checks.find((e) => e.kind === `cuid`);
        }
        get isCUID2() {
          return !!this._def.checks.find((e) => e.kind === `cuid2`);
        }
        get isULID() {
          return !!this._def.checks.find((e) => e.kind === `ulid`);
        }
        get isIP() {
          return !!this._def.checks.find((e) => e.kind === `ip`);
        }
        get isCIDR() {
          return !!this._def.checks.find((e) => e.kind === `cidr`);
        }
        get isBase64() {
          return !!this._def.checks.find((e) => e.kind === `base64`);
        }
        get isBase64url() {
          return !!this._def.checks.find((e) => e.kind === `base64url`);
        }
        get minLength() {
          let e = null;
          for (let t of this._def.checks)
            t.kind === `min` && (e === null || t.value > e) && (e = t.value);
          return e;
        }
        get maxLength() {
          let e = null;
          for (let t of this._def.checks)
            t.kind === `max` && (e === null || t.value < e) && (e = t.value);
          return e;
        }
      }),
      (D.create = (e) =>
        new D({
          checks: [],
          typeName: $.ZodString,
          coerce: e?.coerce ?? !1,
          ...C(e),
        })),
      (Le = class e extends E {
        constructor() {
          (super(...arguments),
            (this.min = this.gte),
            (this.max = this.lte),
            (this.step = this.multipleOf));
        }
        _parse(e) {
          if (
            (this._def.coerce && (e.data = Number(e.data)),
            this._getType(e) !== c.number)
          ) {
            let t = this._getOrReturnCtx(e);
            return (
              m(t, {
                code: d.invalid_type,
                expected: c.number,
                received: t.parsedType,
              }),
              _
            );
          }
          let t,
            n = new g();
          for (let r of this._def.checks)
            r.kind === `int`
              ? o.isInteger(e.data) ||
                ((t = this._getOrReturnCtx(e, t)),
                m(t, {
                  code: d.invalid_type,
                  expected: `integer`,
                  received: `float`,
                  message: r.message,
                }),
                n.dirty())
              : r.kind === `min`
                ? (r.inclusive ? e.data < r.value : e.data <= r.value) &&
                  ((t = this._getOrReturnCtx(e, t)),
                  m(t, {
                    code: d.too_small,
                    minimum: r.value,
                    type: `number`,
                    inclusive: r.inclusive,
                    exact: !1,
                    message: r.message,
                  }),
                  n.dirty())
                : r.kind === `max`
                  ? (r.inclusive ? e.data > r.value : e.data >= r.value) &&
                    ((t = this._getOrReturnCtx(e, t)),
                    m(t, {
                      code: d.too_big,
                      maximum: r.value,
                      type: `number`,
                      inclusive: r.inclusive,
                      exact: !1,
                      message: r.message,
                    }),
                    n.dirty())
                  : r.kind === `multipleOf`
                    ? he(e.data, r.value) !== 0 &&
                      ((t = this._getOrReturnCtx(e, t)),
                      m(t, {
                        code: d.not_multiple_of,
                        multipleOf: r.value,
                        message: r.message,
                      }),
                      n.dirty())
                    : r.kind === `finite`
                      ? Number.isFinite(e.data) ||
                        ((t = this._getOrReturnCtx(e, t)),
                        m(t, { code: d.not_finite, message: r.message }),
                        n.dirty())
                      : o.assertNever(r);
          return { status: n.value, value: e.data };
        }
        gte(e, t) {
          return this.setLimit(`min`, e, !0, S.toString(t));
        }
        gt(e, t) {
          return this.setLimit(`min`, e, !1, S.toString(t));
        }
        lte(e, t) {
          return this.setLimit(`max`, e, !0, S.toString(t));
        }
        lt(e, t) {
          return this.setLimit(`max`, e, !1, S.toString(t));
        }
        setLimit(t, n, r, i) {
          return new e({
            ...this._def,
            checks: [
              ...this._def.checks,
              { kind: t, value: n, inclusive: r, message: S.toString(i) },
            ],
          });
        }
        _addCheck(t) {
          return new e({ ...this._def, checks: [...this._def.checks, t] });
        }
        int(e) {
          return this._addCheck({ kind: `int`, message: S.toString(e) });
        }
        positive(e) {
          return this._addCheck({
            kind: `min`,
            value: 0,
            inclusive: !1,
            message: S.toString(e),
          });
        }
        negative(e) {
          return this._addCheck({
            kind: `max`,
            value: 0,
            inclusive: !1,
            message: S.toString(e),
          });
        }
        nonpositive(e) {
          return this._addCheck({
            kind: `max`,
            value: 0,
            inclusive: !0,
            message: S.toString(e),
          });
        }
        nonnegative(e) {
          return this._addCheck({
            kind: `min`,
            value: 0,
            inclusive: !0,
            message: S.toString(e),
          });
        }
        multipleOf(e, t) {
          return this._addCheck({
            kind: `multipleOf`,
            value: e,
            message: S.toString(t),
          });
        }
        finite(e) {
          return this._addCheck({ kind: `finite`, message: S.toString(e) });
        }
        safe(e) {
          return this._addCheck({
            kind: `min`,
            inclusive: !0,
            value: -(2 ** 53 - 1),
            message: S.toString(e),
          })._addCheck({
            kind: `max`,
            inclusive: !0,
            value: 2 ** 53 - 1,
            message: S.toString(e),
          });
        }
        get minValue() {
          let e = null;
          for (let t of this._def.checks)
            t.kind === `min` && (e === null || t.value > e) && (e = t.value);
          return e;
        }
        get maxValue() {
          let e = null;
          for (let t of this._def.checks)
            t.kind === `max` && (e === null || t.value < e) && (e = t.value);
          return e;
        }
        get isInt() {
          return !!this._def.checks.find(
            (e) =>
              e.kind === `int` ||
              (e.kind === `multipleOf` && o.isInteger(e.value)),
          );
        }
        get isFinite() {
          let e = null,
            t = null;
          for (let n of this._def.checks)
            if (
              n.kind === `finite` ||
              n.kind === `int` ||
              n.kind === `multipleOf`
            )
              return !0;
            else
              n.kind === `min`
                ? (t === null || n.value > t) && (t = n.value)
                : n.kind === `max` &&
                  (e === null || n.value < e) &&
                  (e = n.value);
          return Number.isFinite(t) && Number.isFinite(e);
        }
      }),
      (Le.create = (e) =>
        new Le({
          checks: [],
          typeName: $.ZodNumber,
          coerce: e?.coerce || !1,
          ...C(e),
        })),
      (Re = class e extends E {
        constructor() {
          (super(...arguments), (this.min = this.gte), (this.max = this.lte));
        }
        _parse(e) {
          if (this._def.coerce)
            try {
              e.data = BigInt(e.data);
            } catch {
              return this._getInvalidInput(e);
            }
          if (this._getType(e) !== c.bigint) return this._getInvalidInput(e);
          let t,
            n = new g();
          for (let r of this._def.checks)
            r.kind === `min`
              ? (r.inclusive ? e.data < r.value : e.data <= r.value) &&
                ((t = this._getOrReturnCtx(e, t)),
                m(t, {
                  code: d.too_small,
                  type: `bigint`,
                  minimum: r.value,
                  inclusive: r.inclusive,
                  message: r.message,
                }),
                n.dirty())
              : r.kind === `max`
                ? (r.inclusive ? e.data > r.value : e.data >= r.value) &&
                  ((t = this._getOrReturnCtx(e, t)),
                  m(t, {
                    code: d.too_big,
                    type: `bigint`,
                    maximum: r.value,
                    inclusive: r.inclusive,
                    message: r.message,
                  }),
                  n.dirty())
                : r.kind === `multipleOf`
                  ? e.data % r.value !== BigInt(0) &&
                    ((t = this._getOrReturnCtx(e, t)),
                    m(t, {
                      code: d.not_multiple_of,
                      multipleOf: r.value,
                      message: r.message,
                    }),
                    n.dirty())
                  : o.assertNever(r);
          return { status: n.value, value: e.data };
        }
        _getInvalidInput(e) {
          let t = this._getOrReturnCtx(e);
          return (
            m(t, {
              code: d.invalid_type,
              expected: c.bigint,
              received: t.parsedType,
            }),
            _
          );
        }
        gte(e, t) {
          return this.setLimit(`min`, e, !0, S.toString(t));
        }
        gt(e, t) {
          return this.setLimit(`min`, e, !1, S.toString(t));
        }
        lte(e, t) {
          return this.setLimit(`max`, e, !0, S.toString(t));
        }
        lt(e, t) {
          return this.setLimit(`max`, e, !1, S.toString(t));
        }
        setLimit(t, n, r, i) {
          return new e({
            ...this._def,
            checks: [
              ...this._def.checks,
              { kind: t, value: n, inclusive: r, message: S.toString(i) },
            ],
          });
        }
        _addCheck(t) {
          return new e({ ...this._def, checks: [...this._def.checks, t] });
        }
        positive(e) {
          return this._addCheck({
            kind: `min`,
            value: BigInt(0),
            inclusive: !1,
            message: S.toString(e),
          });
        }
        negative(e) {
          return this._addCheck({
            kind: `max`,
            value: BigInt(0),
            inclusive: !1,
            message: S.toString(e),
          });
        }
        nonpositive(e) {
          return this._addCheck({
            kind: `max`,
            value: BigInt(0),
            inclusive: !0,
            message: S.toString(e),
          });
        }
        nonnegative(e) {
          return this._addCheck({
            kind: `min`,
            value: BigInt(0),
            inclusive: !0,
            message: S.toString(e),
          });
        }
        multipleOf(e, t) {
          return this._addCheck({
            kind: `multipleOf`,
            value: e,
            message: S.toString(t),
          });
        }
        get minValue() {
          let e = null;
          for (let t of this._def.checks)
            t.kind === `min` && (e === null || t.value > e) && (e = t.value);
          return e;
        }
        get maxValue() {
          let e = null;
          for (let t of this._def.checks)
            t.kind === `max` && (e === null || t.value < e) && (e = t.value);
          return e;
        }
      }),
      (Re.create = (e) =>
        new Re({
          checks: [],
          typeName: $.ZodBigInt,
          coerce: e?.coerce ?? !1,
          ...C(e),
        })),
      (ze = class extends E {
        _parse(e) {
          if (
            (this._def.coerce && (e.data = !!e.data),
            this._getType(e) !== c.boolean)
          ) {
            let t = this._getOrReturnCtx(e);
            return (
              m(t, {
                code: d.invalid_type,
                expected: c.boolean,
                received: t.parsedType,
              }),
              _
            );
          }
          return y(e.data);
        }
      }),
      (ze.create = (e) =>
        new ze({ typeName: $.ZodBoolean, coerce: e?.coerce || !1, ...C(e) })),
      (Be = class e extends E {
        _parse(e) {
          if (
            (this._def.coerce && (e.data = new Date(e.data)),
            this._getType(e) !== c.date)
          ) {
            let t = this._getOrReturnCtx(e);
            return (
              m(t, {
                code: d.invalid_type,
                expected: c.date,
                received: t.parsedType,
              }),
              _
            );
          }
          if (Number.isNaN(e.data.getTime()))
            return (m(this._getOrReturnCtx(e), { code: d.invalid_date }), _);
          let t = new g(),
            n;
          for (let r of this._def.checks)
            r.kind === `min`
              ? e.data.getTime() < r.value &&
                ((n = this._getOrReturnCtx(e, n)),
                m(n, {
                  code: d.too_small,
                  message: r.message,
                  inclusive: !0,
                  exact: !1,
                  minimum: r.value,
                  type: `date`,
                }),
                t.dirty())
              : r.kind === `max`
                ? e.data.getTime() > r.value &&
                  ((n = this._getOrReturnCtx(e, n)),
                  m(n, {
                    code: d.too_big,
                    message: r.message,
                    inclusive: !0,
                    exact: !1,
                    maximum: r.value,
                    type: `date`,
                  }),
                  t.dirty())
                : o.assertNever(r);
          return { status: t.value, value: new Date(e.data.getTime()) };
        }
        _addCheck(t) {
          return new e({ ...this._def, checks: [...this._def.checks, t] });
        }
        min(e, t) {
          return this._addCheck({
            kind: `min`,
            value: e.getTime(),
            message: S.toString(t),
          });
        }
        max(e, t) {
          return this._addCheck({
            kind: `max`,
            value: e.getTime(),
            message: S.toString(t),
          });
        }
        get minDate() {
          let e = null;
          for (let t of this._def.checks)
            t.kind === `min` && (e === null || t.value > e) && (e = t.value);
          return e == null ? null : new Date(e);
        }
        get maxDate() {
          let e = null;
          for (let t of this._def.checks)
            t.kind === `max` && (e === null || t.value < e) && (e = t.value);
          return e == null ? null : new Date(e);
        }
      }),
      (Be.create = (e) =>
        new Be({
          checks: [],
          coerce: e?.coerce || !1,
          typeName: $.ZodDate,
          ...C(e),
        })),
      (Ve = class extends E {
        _parse(e) {
          if (this._getType(e) !== c.symbol) {
            let t = this._getOrReturnCtx(e);
            return (
              m(t, {
                code: d.invalid_type,
                expected: c.symbol,
                received: t.parsedType,
              }),
              _
            );
          }
          return y(e.data);
        }
      }),
      (Ve.create = (e) => new Ve({ typeName: $.ZodSymbol, ...C(e) })),
      (O = class extends E {
        _parse(e) {
          if (this._getType(e) !== c.undefined) {
            let t = this._getOrReturnCtx(e);
            return (
              m(t, {
                code: d.invalid_type,
                expected: c.undefined,
                received: t.parsedType,
              }),
              _
            );
          }
          return y(e.data);
        }
      }),
      (O.create = (e) => new O({ typeName: $.ZodUndefined, ...C(e) })),
      (k = class extends E {
        _parse(e) {
          if (this._getType(e) !== c.null) {
            let t = this._getOrReturnCtx(e);
            return (
              m(t, {
                code: d.invalid_type,
                expected: c.null,
                received: t.parsedType,
              }),
              _
            );
          }
          return y(e.data);
        }
      }),
      (k.create = (e) => new k({ typeName: $.ZodNull, ...C(e) })),
      (A = class extends E {
        constructor() {
          (super(...arguments), (this._any = !0));
        }
        _parse(e) {
          return y(e.data);
        }
      }),
      (A.create = (e) => new A({ typeName: $.ZodAny, ...C(e) })),
      (j = class extends E {
        constructor() {
          (super(...arguments), (this._unknown = !0));
        }
        _parse(e) {
          return y(e.data);
        }
      }),
      (j.create = (e) => new j({ typeName: $.ZodUnknown, ...C(e) })),
      (M = class extends E {
        _parse(e) {
          let t = this._getOrReturnCtx(e);
          return (
            m(t, {
              code: d.invalid_type,
              expected: c.never,
              received: t.parsedType,
            }),
            _
          );
        }
      }),
      (M.create = (e) => new M({ typeName: $.ZodNever, ...C(e) })),
      (N = class extends E {
        _parse(e) {
          if (this._getType(e) !== c.undefined) {
            let t = this._getOrReturnCtx(e);
            return (
              m(t, {
                code: d.invalid_type,
                expected: c.void,
                received: t.parsedType,
              }),
              _
            );
          }
          return y(e.data);
        }
      }),
      (N.create = (e) => new N({ typeName: $.ZodVoid, ...C(e) })),
      (P = class e extends E {
        _parse(e) {
          let { ctx: t, status: n } = this._processInputParams(e),
            r = this._def;
          if (t.parsedType !== c.array)
            return (
              m(t, {
                code: d.invalid_type,
                expected: c.array,
                received: t.parsedType,
              }),
              _
            );
          if (r.exactLength !== null) {
            let e = t.data.length > r.exactLength.value,
              i = t.data.length < r.exactLength.value;
            (e || i) &&
              (m(t, {
                code: e ? d.too_big : d.too_small,
                minimum: i ? r.exactLength.value : void 0,
                maximum: e ? r.exactLength.value : void 0,
                type: `array`,
                inclusive: !0,
                exact: !0,
                message: r.exactLength.message,
              }),
              n.dirty());
          }
          if (
            (r.minLength !== null &&
              t.data.length < r.minLength.value &&
              (m(t, {
                code: d.too_small,
                minimum: r.minLength.value,
                type: `array`,
                inclusive: !0,
                exact: !1,
                message: r.minLength.message,
              }),
              n.dirty()),
            r.maxLength !== null &&
              t.data.length > r.maxLength.value &&
              (m(t, {
                code: d.too_big,
                maximum: r.maxLength.value,
                type: `array`,
                inclusive: !0,
                exact: !1,
                message: r.maxLength.message,
              }),
              n.dirty()),
            t.common.async)
          )
            return Promise.all(
              [...t.data].map((e, n) =>
                r.type._parseAsync(new T(t, e, t.path, n)),
              ),
            ).then((e) => g.mergeArray(n, e));
          let i = [...t.data].map((e, n) =>
            r.type._parseSync(new T(t, e, t.path, n)),
          );
          return g.mergeArray(n, i);
        }
        get element() {
          return this._def.type;
        }
        min(t, n) {
          return new e({
            ...this._def,
            minLength: { value: t, message: S.toString(n) },
          });
        }
        max(t, n) {
          return new e({
            ...this._def,
            maxLength: { value: t, message: S.toString(n) },
          });
        }
        length(t, n) {
          return new e({
            ...this._def,
            exactLength: { value: t, message: S.toString(n) },
          });
        }
        nonempty(e) {
          return this.min(1, e);
        }
      }),
      (P.create = (e, t) =>
        new P({
          type: e,
          minLength: null,
          maxLength: null,
          exactLength: null,
          typeName: $.ZodArray,
          ...C(t),
        })),
      (F = class e extends E {
        constructor() {
          (super(...arguments),
            (this._cached = null),
            (this.nonstrict = this.passthrough),
            (this.augment = this.extend));
        }
        _getCached() {
          if (this._cached !== null) return this._cached;
          let e = this._def.shape(),
            t = o.objectKeys(e);
          return ((this._cached = { shape: e, keys: t }), this._cached);
        }
        _parse(e) {
          if (this._getType(e) !== c.object) {
            let t = this._getOrReturnCtx(e);
            return (
              m(t, {
                code: d.invalid_type,
                expected: c.object,
                received: t.parsedType,
              }),
              _
            );
          }
          let { status: t, ctx: n } = this._processInputParams(e),
            { shape: r, keys: i } = this._getCached(),
            a = [];
          if (
            !(
              this._def.catchall instanceof M &&
              this._def.unknownKeys === `strip`
            )
          )
            for (let e in n.data) i.includes(e) || a.push(e);
          let o = [];
          for (let e of i) {
            let t = r[e],
              i = n.data[e];
            o.push({
              key: { status: `valid`, value: e },
              value: t._parse(new T(n, i, n.path, e)),
              alwaysSet: e in n.data,
            });
          }
          if (this._def.catchall instanceof M) {
            let e = this._def.unknownKeys;
            if (e === `passthrough`)
              for (let e of a)
                o.push({
                  key: { status: `valid`, value: e },
                  value: { status: `valid`, value: n.data[e] },
                });
            else if (e === `strict`)
              a.length > 0 &&
                (m(n, { code: d.unrecognized_keys, keys: a }), t.dirty());
            else if (e !== `strip`)
              throw Error(
                `Internal ZodObject error: invalid unknownKeys value.`,
              );
          } else {
            let e = this._def.catchall;
            for (let t of a) {
              let r = n.data[t];
              o.push({
                key: { status: `valid`, value: t },
                value: e._parse(new T(n, r, n.path, t)),
                alwaysSet: t in n.data,
              });
            }
          }
          return n.common.async
            ? Promise.resolve()
                .then(async () => {
                  let e = [];
                  for (let t of o) {
                    let n = await t.key,
                      r = await t.value;
                    e.push({ key: n, value: r, alwaysSet: t.alwaysSet });
                  }
                  return e;
                })
                .then((e) => g.mergeObjectSync(t, e))
            : g.mergeObjectSync(t, o);
        }
        get shape() {
          return this._def.shape();
        }
        strict(t) {
          return (
            S.errToObj,
            new e({
              ...this._def,
              unknownKeys: `strict`,
              ...(t === void 0
                ? {}
                : {
                    errorMap: (e, n) => {
                      let r =
                        this._def.errorMap?.(e, n).message ?? n.defaultError;
                      return e.code === `unrecognized_keys`
                        ? { message: S.errToObj(t).message ?? r }
                        : { message: r };
                    },
                  }),
            })
          );
        }
        strip() {
          return new e({ ...this._def, unknownKeys: `strip` });
        }
        passthrough() {
          return new e({ ...this._def, unknownKeys: `passthrough` });
        }
        extend(t) {
          return new e({
            ...this._def,
            shape: () => ({ ...this._def.shape(), ...t }),
          });
        }
        merge(t) {
          return new e({
            unknownKeys: t._def.unknownKeys,
            catchall: t._def.catchall,
            shape: () => ({ ...this._def.shape(), ...t._def.shape() }),
            typeName: $.ZodObject,
          });
        }
        setKey(e, t) {
          return this.augment({ [e]: t });
        }
        catchall(t) {
          return new e({ ...this._def, catchall: t });
        }
        pick(t) {
          let n = {};
          for (let e of o.objectKeys(t))
            t[e] && this.shape[e] && (n[e] = this.shape[e]);
          return new e({ ...this._def, shape: () => n });
        }
        omit(t) {
          let n = {};
          for (let e of o.objectKeys(this.shape))
            t[e] || (n[e] = this.shape[e]);
          return new e({ ...this._def, shape: () => n });
        }
        deepPartial() {
          return w(this);
        }
        partial(t) {
          let n = {};
          for (let e of o.objectKeys(this.shape)) {
            let r = this.shape[e];
            n[e] = t && !t[e] ? r : r.optional();
          }
          return new e({ ...this._def, shape: () => n });
        }
        required(t) {
          let n = {};
          for (let e of o.objectKeys(this.shape))
            if (t && !t[e]) n[e] = this.shape[e];
            else {
              let t = this.shape[e];
              for (; t instanceof J; ) t = t._def.innerType;
              n[e] = t;
            }
          return new e({ ...this._def, shape: () => n });
        }
        keyof() {
          return _e(o.objectKeys(this.shape));
        }
      }),
      (F.create = (e, t) =>
        new F({
          shape: () => e,
          unknownKeys: `strip`,
          catchall: M.create(),
          typeName: $.ZodObject,
          ...C(t),
        })),
      (F.strictCreate = (e, t) =>
        new F({
          shape: () => e,
          unknownKeys: `strict`,
          catchall: M.create(),
          typeName: $.ZodObject,
          ...C(t),
        })),
      (F.lazycreate = (e, t) =>
        new F({
          shape: e,
          unknownKeys: `strip`,
          catchall: M.create(),
          typeName: $.ZodObject,
          ...C(t),
        })),
      (I = class extends E {
        _parse(e) {
          let { ctx: t } = this._processInputParams(e),
            n = this._def.options;
          function r(e) {
            for (let t of e) if (t.result.status === `valid`) return t.result;
            for (let n of e)
              if (n.result.status === `dirty`)
                return (t.common.issues.push(...n.ctx.common.issues), n.result);
            let n = e.map((e) => new f(e.ctx.common.issues));
            return (m(t, { code: d.invalid_union, unionErrors: n }), _);
          }
          if (t.common.async)
            return Promise.all(
              n.map(async (e) => {
                let n = {
                  ...t,
                  common: { ...t.common, issues: [] },
                  parent: null,
                };
                return {
                  result: await e._parseAsync({
                    data: t.data,
                    path: t.path,
                    parent: n,
                  }),
                  ctx: n,
                };
              }),
            ).then(r);
          {
            let e,
              r = [];
            for (let i of n) {
              let n = {
                  ...t,
                  common: { ...t.common, issues: [] },
                  parent: null,
                },
                a = i._parseSync({ data: t.data, path: t.path, parent: n });
              if (a.status === `valid`) return a;
              (a.status === `dirty` && !e && (e = { result: a, ctx: n }),
                n.common.issues.length && r.push(n.common.issues));
            }
            if (e)
              return (t.common.issues.push(...e.ctx.common.issues), e.result);
            let i = r.map((e) => new f(e));
            return (m(t, { code: d.invalid_union, unionErrors: i }), _);
          }
        }
        get options() {
          return this._def.options;
        }
      }),
      (I.create = (e, t) =>
        new I({ options: e, typeName: $.ZodUnion, ...C(t) })),
      (L = (e) =>
        e instanceof H
          ? L(e.schema)
          : e instanceof q
            ? L(e.innerType())
            : e instanceof U
              ? [e.value]
              : e instanceof W
                ? e.options
                : e instanceof G
                  ? o.objectValues(e.enum)
                  : e instanceof X
                    ? L(e._def.innerType)
                    : e instanceof O
                      ? [void 0]
                      : e instanceof k
                        ? [null]
                        : e instanceof J
                          ? [void 0, ...L(e.unwrap())]
                          : e instanceof Y
                            ? [null, ...L(e.unwrap())]
                            : e instanceof Ke || e instanceof Q
                              ? L(e.unwrap())
                              : e instanceof Z
                                ? L(e._def.innerType)
                                : []),
      (He = class e extends E {
        _parse(e) {
          let { ctx: t } = this._processInputParams(e);
          if (t.parsedType !== c.object)
            return (
              m(t, {
                code: d.invalid_type,
                expected: c.object,
                received: t.parsedType,
              }),
              _
            );
          let n = this.discriminator,
            r = t.data[n],
            i = this.optionsMap.get(r);
          return i
            ? t.common.async
              ? i._parseAsync({ data: t.data, path: t.path, parent: t })
              : i._parseSync({ data: t.data, path: t.path, parent: t })
            : (m(t, {
                code: d.invalid_union_discriminator,
                options: Array.from(this.optionsMap.keys()),
                path: [n],
              }),
              _);
        }
        get discriminator() {
          return this._def.discriminator;
        }
        get options() {
          return this._def.options;
        }
        get optionsMap() {
          return this._def.optionsMap;
        }
        static create(t, n, r) {
          let i = new Map();
          for (let e of n) {
            let n = L(e.shape[t]);
            if (!n.length)
              throw Error(
                `A discriminator value for key \`${t}\` could not be extracted from all schema options`,
              );
            for (let r of n) {
              if (i.has(r))
                throw Error(
                  `Discriminator property ${String(t)} has duplicate value ${String(r)}`,
                );
              i.set(r, e);
            }
          }
          return new e({
            typeName: $.ZodDiscriminatedUnion,
            discriminator: t,
            options: n,
            optionsMap: i,
            ...C(r),
          });
        }
      }),
      (R = class extends E {
        _parse(e) {
          let { status: t, ctx: n } = this._processInputParams(e),
            r = (e, r) => {
              if (ae(e) || ae(r)) return _;
              let i = ge(e.value, r.value);
              return i.valid
                ? ((oe(e) || oe(r)) && t.dirty(),
                  { status: t.value, value: i.data })
                : (m(n, { code: d.invalid_intersection_types }), _);
            };
          return n.common.async
            ? Promise.all([
                this._def.left._parseAsync({
                  data: n.data,
                  path: n.path,
                  parent: n,
                }),
                this._def.right._parseAsync({
                  data: n.data,
                  path: n.path,
                  parent: n,
                }),
              ]).then(([e, t]) => r(e, t))
            : r(
                this._def.left._parseSync({
                  data: n.data,
                  path: n.path,
                  parent: n,
                }),
                this._def.right._parseSync({
                  data: n.data,
                  path: n.path,
                  parent: n,
                }),
              );
        }
      }),
      (R.create = (e, t, n) =>
        new R({ left: e, right: t, typeName: $.ZodIntersection, ...C(n) })),
      (z = class e extends E {
        _parse(e) {
          let { status: t, ctx: n } = this._processInputParams(e);
          if (n.parsedType !== c.array)
            return (
              m(n, {
                code: d.invalid_type,
                expected: c.array,
                received: n.parsedType,
              }),
              _
            );
          if (n.data.length < this._def.items.length)
            return (
              m(n, {
                code: d.too_small,
                minimum: this._def.items.length,
                inclusive: !0,
                exact: !1,
                type: `array`,
              }),
              _
            );
          !this._def.rest &&
            n.data.length > this._def.items.length &&
            (m(n, {
              code: d.too_big,
              maximum: this._def.items.length,
              inclusive: !0,
              exact: !1,
              type: `array`,
            }),
            t.dirty());
          let r = [...n.data]
            .map((e, t) => {
              let r = this._def.items[t] || this._def.rest;
              return r ? r._parse(new T(n, e, n.path, t)) : null;
            })
            .filter((e) => !!e);
          return n.common.async
            ? Promise.all(r).then((e) => g.mergeArray(t, e))
            : g.mergeArray(t, r);
        }
        get items() {
          return this._def.items;
        }
        rest(t) {
          return new e({ ...this._def, rest: t });
        }
      }),
      (z.create = (e, t) => {
        if (!Array.isArray(e))
          throw Error(`You must pass an array of schemas to z.tuple([ ... ])`);
        return new z({ items: e, typeName: $.ZodTuple, rest: null, ...C(t) });
      }),
      (Ue = class e extends E {
        get keySchema() {
          return this._def.keyType;
        }
        get valueSchema() {
          return this._def.valueType;
        }
        _parse(e) {
          let { status: t, ctx: n } = this._processInputParams(e);
          if (n.parsedType !== c.object)
            return (
              m(n, {
                code: d.invalid_type,
                expected: c.object,
                received: n.parsedType,
              }),
              _
            );
          let r = [],
            i = this._def.keyType,
            a = this._def.valueType;
          for (let e in n.data)
            r.push({
              key: i._parse(new T(n, e, n.path, e)),
              value: a._parse(new T(n, n.data[e], n.path, e)),
              alwaysSet: e in n.data,
            });
          return n.common.async
            ? g.mergeObjectAsync(t, r)
            : g.mergeObjectSync(t, r);
        }
        get element() {
          return this._def.valueType;
        }
        static create(t, n, r) {
          return n instanceof E
            ? new e({
                keyType: t,
                valueType: n,
                typeName: $.ZodRecord,
                ...C(r),
              })
            : new e({
                keyType: D.create(),
                valueType: t,
                typeName: $.ZodRecord,
                ...C(n),
              });
        }
      }),
      (B = class extends E {
        get keySchema() {
          return this._def.keyType;
        }
        get valueSchema() {
          return this._def.valueType;
        }
        _parse(e) {
          let { status: t, ctx: n } = this._processInputParams(e);
          if (n.parsedType !== c.map)
            return (
              m(n, {
                code: d.invalid_type,
                expected: c.map,
                received: n.parsedType,
              }),
              _
            );
          let r = this._def.keyType,
            i = this._def.valueType,
            a = [...n.data.entries()].map(([e, t], a) => ({
              key: r._parse(new T(n, e, n.path, [a, `key`])),
              value: i._parse(new T(n, t, n.path, [a, `value`])),
            }));
          if (n.common.async) {
            let e = new Map();
            return Promise.resolve().then(async () => {
              for (let n of a) {
                let r = await n.key,
                  i = await n.value;
                if (r.status === `aborted` || i.status === `aborted`) return _;
                ((r.status === `dirty` || i.status === `dirty`) && t.dirty(),
                  e.set(r.value, i.value));
              }
              return { status: t.value, value: e };
            });
          }
          {
            let e = new Map();
            for (let n of a) {
              let r = n.key,
                i = n.value;
              if (r.status === `aborted` || i.status === `aborted`) return _;
              ((r.status === `dirty` || i.status === `dirty`) && t.dirty(),
                e.set(r.value, i.value));
            }
            return { status: t.value, value: e };
          }
        }
      }),
      (B.create = (e, t, n) =>
        new B({ valueType: t, keyType: e, typeName: $.ZodMap, ...C(n) })),
      (V = class e extends E {
        _parse(e) {
          let { status: t, ctx: n } = this._processInputParams(e);
          if (n.parsedType !== c.set)
            return (
              m(n, {
                code: d.invalid_type,
                expected: c.set,
                received: n.parsedType,
              }),
              _
            );
          let r = this._def;
          (r.minSize !== null &&
            n.data.size < r.minSize.value &&
            (m(n, {
              code: d.too_small,
              minimum: r.minSize.value,
              type: `set`,
              inclusive: !0,
              exact: !1,
              message: r.minSize.message,
            }),
            t.dirty()),
            r.maxSize !== null &&
              n.data.size > r.maxSize.value &&
              (m(n, {
                code: d.too_big,
                maximum: r.maxSize.value,
                type: `set`,
                inclusive: !0,
                exact: !1,
                message: r.maxSize.message,
              }),
              t.dirty()));
          let i = this._def.valueType;
          function a(e) {
            let n = new Set();
            for (let r of e) {
              if (r.status === `aborted`) return _;
              (r.status === `dirty` && t.dirty(), n.add(r.value));
            }
            return { status: t.value, value: n };
          }
          let o = [...n.data.values()].map((e, t) =>
            i._parse(new T(n, e, n.path, t)),
          );
          return n.common.async ? Promise.all(o).then((e) => a(e)) : a(o);
        }
        min(t, n) {
          return new e({
            ...this._def,
            minSize: { value: t, message: S.toString(n) },
          });
        }
        max(t, n) {
          return new e({
            ...this._def,
            maxSize: { value: t, message: S.toString(n) },
          });
        }
        size(e, t) {
          return this.min(e, t).max(e, t);
        }
        nonempty(e) {
          return this.min(1, e);
        }
      }),
      (V.create = (e, t) =>
        new V({
          valueType: e,
          minSize: null,
          maxSize: null,
          typeName: $.ZodSet,
          ...C(t),
        })),
      (We = class e extends E {
        constructor() {
          (super(...arguments), (this.validate = this.implement));
        }
        _parse(e) {
          let { ctx: t } = this._processInputParams(e);
          if (t.parsedType !== c.function)
            return (
              m(t, {
                code: d.invalid_type,
                expected: c.function,
                received: t.parsedType,
              }),
              _
            );
          function n(e, n) {
            return h({
              data: e,
              path: t.path,
              errorMaps: [
                t.common.contextualErrorMap,
                t.schemaErrorMap,
                ne(),
                p,
              ].filter((e) => !!e),
              issueData: { code: d.invalid_arguments, argumentsError: n },
            });
          }
          function r(e, n) {
            return h({
              data: e,
              path: t.path,
              errorMaps: [
                t.common.contextualErrorMap,
                t.schemaErrorMap,
                ne(),
                p,
              ].filter((e) => !!e),
              issueData: { code: d.invalid_return_type, returnTypeError: n },
            });
          }
          let i = { errorMap: t.common.contextualErrorMap },
            a = t.data;
          if (this._def.returns instanceof K) {
            let e = this;
            return y(async function (...t) {
              let o = new f([]),
                s = await e._def.args.parseAsync(t, i).catch((e) => {
                  throw (o.addIssue(n(t, e)), o);
                }),
                c = await Reflect.apply(a, this, s);
              return await e._def.returns._def.type
                .parseAsync(c, i)
                .catch((e) => {
                  throw (o.addIssue(r(c, e)), o);
                });
            });
          }
          {
            let e = this;
            return y(function (...t) {
              let o = e._def.args.safeParse(t, i);
              if (!o.success) throw new f([n(t, o.error)]);
              let s = Reflect.apply(a, this, o.data),
                c = e._def.returns.safeParse(s, i);
              if (!c.success) throw new f([r(s, c.error)]);
              return c.data;
            });
          }
        }
        parameters() {
          return this._def.args;
        }
        returnType() {
          return this._def.returns;
        }
        args(...t) {
          return new e({ ...this._def, args: z.create(t).rest(j.create()) });
        }
        returns(t) {
          return new e({ ...this._def, returns: t });
        }
        implement(e) {
          return this.parse(e);
        }
        strictImplement(e) {
          return this.parse(e);
        }
        static create(t, n, r) {
          return new e({
            args: t || z.create([]).rest(j.create()),
            returns: n || j.create(),
            typeName: $.ZodFunction,
            ...C(r),
          });
        }
      }),
      (H = class extends E {
        get schema() {
          return this._def.getter();
        }
        _parse(e) {
          let { ctx: t } = this._processInputParams(e);
          return this._def
            .getter()
            ._parse({ data: t.data, path: t.path, parent: t });
        }
      }),
      (H.create = (e, t) => new H({ getter: e, typeName: $.ZodLazy, ...C(t) })),
      (U = class extends E {
        _parse(e) {
          if (e.data !== this._def.value) {
            let t = this._getOrReturnCtx(e);
            return (
              m(t, {
                received: t.data,
                code: d.invalid_literal,
                expected: this._def.value,
              }),
              _
            );
          }
          return { status: `valid`, value: e.data };
        }
        get value() {
          return this._def.value;
        }
      }),
      (U.create = (e, t) =>
        new U({ value: e, typeName: $.ZodLiteral, ...C(t) })),
      (W = class e extends E {
        _parse(e) {
          if (typeof e.data != `string`) {
            let t = this._getOrReturnCtx(e),
              n = this._def.values;
            return (
              m(t, {
                expected: o.joinValues(n),
                received: t.parsedType,
                code: d.invalid_type,
              }),
              _
            );
          }
          if (
            ((this._cache ||= new Set(this._def.values)),
            !this._cache.has(e.data))
          ) {
            let t = this._getOrReturnCtx(e),
              n = this._def.values;
            return (
              m(t, {
                received: t.data,
                code: d.invalid_enum_value,
                options: n,
              }),
              _
            );
          }
          return y(e.data);
        }
        get options() {
          return this._def.values;
        }
        get enum() {
          let e = {};
          for (let t of this._def.values) e[t] = t;
          return e;
        }
        get Values() {
          let e = {};
          for (let t of this._def.values) e[t] = t;
          return e;
        }
        get Enum() {
          let e = {};
          for (let t of this._def.values) e[t] = t;
          return e;
        }
        extract(t, n = this._def) {
          return e.create(t, { ...this._def, ...n });
        }
        exclude(t, n = this._def) {
          return e.create(
            this.options.filter((e) => !t.includes(e)),
            { ...this._def, ...n },
          );
        }
      }),
      (W.create = _e),
      (G = class extends E {
        _parse(e) {
          let t = o.getValidEnumValues(this._def.values),
            n = this._getOrReturnCtx(e);
          if (n.parsedType !== c.string && n.parsedType !== c.number) {
            let e = o.objectValues(t);
            return (
              m(n, {
                expected: o.joinValues(e),
                received: n.parsedType,
                code: d.invalid_type,
              }),
              _
            );
          }
          if (
            ((this._cache ||= new Set(o.getValidEnumValues(this._def.values))),
            !this._cache.has(e.data))
          ) {
            let e = o.objectValues(t);
            return (
              m(n, {
                received: n.data,
                code: d.invalid_enum_value,
                options: e,
              }),
              _
            );
          }
          return y(e.data);
        }
        get enum() {
          return this._def.values;
        }
      }),
      (G.create = (e, t) =>
        new G({ values: e, typeName: $.ZodNativeEnum, ...C(t) })),
      (K = class extends E {
        unwrap() {
          return this._def.type;
        }
        _parse(e) {
          let { ctx: t } = this._processInputParams(e);
          if (t.parsedType !== c.promise && t.common.async === !1)
            return (
              m(t, {
                code: d.invalid_type,
                expected: c.promise,
                received: t.parsedType,
              }),
              _
            );
          let n = t.parsedType === c.promise ? t.data : Promise.resolve(t.data);
          return y(
            n.then((e) =>
              this._def.type.parseAsync(e, {
                path: t.path,
                errorMap: t.common.contextualErrorMap,
              }),
            ),
          );
        }
      }),
      (K.create = (e, t) =>
        new K({ type: e, typeName: $.ZodPromise, ...C(t) })),
      (q = class extends E {
        innerType() {
          return this._def.schema;
        }
        sourceType() {
          return this._def.schema._def.typeName === $.ZodEffects
            ? this._def.schema.sourceType()
            : this._def.schema;
        }
        _parse(e) {
          let { status: t, ctx: n } = this._processInputParams(e),
            r = this._def.effect || null,
            i = {
              addIssue: (e) => {
                (m(n, e), e.fatal ? t.abort() : t.dirty());
              },
              get path() {
                return n.path;
              },
            };
          if (((i.addIssue = i.addIssue.bind(i)), r.type === `preprocess`)) {
            let e = r.transform(n.data, i);
            if (n.common.async)
              return Promise.resolve(e).then(async (e) => {
                if (t.value === `aborted`) return _;
                let r = await this._def.schema._parseAsync({
                  data: e,
                  path: n.path,
                  parent: n,
                });
                return r.status === `aborted`
                  ? _
                  : r.status === `dirty` || t.value === `dirty`
                    ? v(r.value)
                    : r;
              });
            {
              if (t.value === `aborted`) return _;
              let r = this._def.schema._parseSync({
                data: e,
                path: n.path,
                parent: n,
              });
              return r.status === `aborted`
                ? _
                : r.status === `dirty` || t.value === `dirty`
                  ? v(r.value)
                  : r;
            }
          }
          if (r.type === `refinement`) {
            let e = (e) => {
              let t = r.refinement(e, i);
              if (n.common.async) return Promise.resolve(t);
              if (t instanceof Promise)
                throw Error(
                  `Async refinement encountered during synchronous parse operation. Use .parseAsync instead.`,
                );
              return e;
            };
            if (n.common.async === !1) {
              let r = this._def.schema._parseSync({
                data: n.data,
                path: n.path,
                parent: n,
              });
              return r.status === `aborted`
                ? _
                : (r.status === `dirty` && t.dirty(),
                  e(r.value),
                  { status: t.value, value: r.value });
            }
            return this._def.schema
              ._parseAsync({ data: n.data, path: n.path, parent: n })
              .then((n) =>
                n.status === `aborted`
                  ? _
                  : (n.status === `dirty` && t.dirty(),
                    e(n.value).then(() => ({
                      status: t.value,
                      value: n.value,
                    }))),
              );
          }
          if (r.type === `transform`) {
            if (n.common.async === !1) {
              let e = this._def.schema._parseSync({
                data: n.data,
                path: n.path,
                parent: n,
              });
              if (!b(e)) return _;
              let a = r.transform(e.value, i);
              if (a instanceof Promise)
                throw Error(
                  `Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.`,
                );
              return { status: t.value, value: a };
            }
            return this._def.schema
              ._parseAsync({ data: n.data, path: n.path, parent: n })
              .then((e) =>
                b(e)
                  ? Promise.resolve(r.transform(e.value, i)).then((e) => ({
                      status: t.value,
                      value: e,
                    }))
                  : _,
              );
          }
          o.assertNever(r);
        }
      }),
      (q.create = (e, t, n) =>
        new q({ schema: e, typeName: $.ZodEffects, effect: t, ...C(n) })),
      (q.createWithPreprocess = (e, t, n) =>
        new q({
          schema: t,
          effect: { type: `preprocess`, transform: e },
          typeName: $.ZodEffects,
          ...C(n),
        })),
      (J = class extends E {
        _parse(e) {
          return this._getType(e) === c.undefined
            ? y(void 0)
            : this._def.innerType._parse(e);
        }
        unwrap() {
          return this._def.innerType;
        }
      }),
      (J.create = (e, t) =>
        new J({ innerType: e, typeName: $.ZodOptional, ...C(t) })),
      (Y = class extends E {
        _parse(e) {
          return this._getType(e) === c.null
            ? y(null)
            : this._def.innerType._parse(e);
        }
        unwrap() {
          return this._def.innerType;
        }
      }),
      (Y.create = (e, t) =>
        new Y({ innerType: e, typeName: $.ZodNullable, ...C(t) })),
      (X = class extends E {
        _parse(e) {
          let { ctx: t } = this._processInputParams(e),
            n = t.data;
          return (
            t.parsedType === c.undefined && (n = this._def.defaultValue()),
            this._def.innerType._parse({ data: n, path: t.path, parent: t })
          );
        }
        removeDefault() {
          return this._def.innerType;
        }
      }),
      (X.create = (e, t) =>
        new X({
          innerType: e,
          typeName: $.ZodDefault,
          defaultValue:
            typeof t.default == `function` ? t.default : () => t.default,
          ...C(t),
        })),
      (Z = class extends E {
        _parse(e) {
          let { ctx: t } = this._processInputParams(e),
            n = { ...t, common: { ...t.common, issues: [] } },
            r = this._def.innerType._parse({
              data: n.data,
              path: n.path,
              parent: { ...n },
            });
          return x(r)
            ? r.then((e) => ({
                status: `valid`,
                value:
                  e.status === `valid`
                    ? e.value
                    : this._def.catchValue({
                        get error() {
                          return new f(n.common.issues);
                        },
                        input: n.data,
                      }),
              }))
            : {
                status: `valid`,
                value:
                  r.status === `valid`
                    ? r.value
                    : this._def.catchValue({
                        get error() {
                          return new f(n.common.issues);
                        },
                        input: n.data,
                      }),
              };
        }
        removeCatch() {
          return this._def.innerType;
        }
      }),
      (Z.create = (e, t) =>
        new Z({
          innerType: e,
          typeName: $.ZodCatch,
          catchValue: typeof t.catch == `function` ? t.catch : () => t.catch,
          ...C(t),
        })),
      (Ge = class extends E {
        _parse(e) {
          if (this._getType(e) !== c.nan) {
            let t = this._getOrReturnCtx(e);
            return (
              m(t, {
                code: d.invalid_type,
                expected: c.nan,
                received: t.parsedType,
              }),
              _
            );
          }
          return { status: `valid`, value: e.data };
        }
      }),
      (Ge.create = (e) => new Ge({ typeName: $.ZodNaN, ...C(e) })),
      (Ke = class extends E {
        _parse(e) {
          let { ctx: t } = this._processInputParams(e),
            n = t.data;
          return this._def.type._parse({ data: n, path: t.path, parent: t });
        }
        unwrap() {
          return this._def.type;
        }
      }),
      (qe = class e extends E {
        _parse(e) {
          let { status: t, ctx: n } = this._processInputParams(e);
          if (n.common.async)
            return (async () => {
              let e = await this._def.in._parseAsync({
                data: n.data,
                path: n.path,
                parent: n,
              });
              return e.status === `aborted`
                ? _
                : e.status === `dirty`
                  ? (t.dirty(), v(e.value))
                  : this._def.out._parseAsync({
                      data: e.value,
                      path: n.path,
                      parent: n,
                    });
            })();
          {
            let e = this._def.in._parseSync({
              data: n.data,
              path: n.path,
              parent: n,
            });
            return e.status === `aborted`
              ? _
              : e.status === `dirty`
                ? (t.dirty(), { status: `dirty`, value: e.value })
                : this._def.out._parseSync({
                    data: e.value,
                    path: n.path,
                    parent: n,
                  });
          }
        }
        static create(t, n) {
          return new e({ in: t, out: n, typeName: $.ZodPipeline });
        }
      }),
      (Q = class extends E {
        _parse(e) {
          let t = this._def.innerType._parse(e),
            n = (e) => (b(e) && (e.value = Object.freeze(e.value)), e);
          return x(t) ? t.then((e) => n(e)) : n(t);
        }
        unwrap() {
          return this._def.innerType;
        }
      }),
      (Q.create = (e, t) =>
        new Q({ innerType: e, typeName: $.ZodReadonly, ...C(t) })),
      F.lazycreate,
      (function (e) {
        ((e.ZodString = `ZodString`),
          (e.ZodNumber = `ZodNumber`),
          (e.ZodNaN = `ZodNaN`),
          (e.ZodBigInt = `ZodBigInt`),
          (e.ZodBoolean = `ZodBoolean`),
          (e.ZodDate = `ZodDate`),
          (e.ZodSymbol = `ZodSymbol`),
          (e.ZodUndefined = `ZodUndefined`),
          (e.ZodNull = `ZodNull`),
          (e.ZodAny = `ZodAny`),
          (e.ZodUnknown = `ZodUnknown`),
          (e.ZodNever = `ZodNever`),
          (e.ZodVoid = `ZodVoid`),
          (e.ZodArray = `ZodArray`),
          (e.ZodObject = `ZodObject`),
          (e.ZodUnion = `ZodUnion`),
          (e.ZodDiscriminatedUnion = `ZodDiscriminatedUnion`),
          (e.ZodIntersection = `ZodIntersection`),
          (e.ZodTuple = `ZodTuple`),
          (e.ZodRecord = `ZodRecord`),
          (e.ZodMap = `ZodMap`),
          (e.ZodSet = `ZodSet`),
          (e.ZodFunction = `ZodFunction`),
          (e.ZodLazy = `ZodLazy`),
          (e.ZodLiteral = `ZodLiteral`),
          (e.ZodEnum = `ZodEnum`),
          (e.ZodEffects = `ZodEffects`),
          (e.ZodNativeEnum = `ZodNativeEnum`),
          (e.ZodOptional = `ZodOptional`),
          (e.ZodNullable = `ZodNullable`),
          (e.ZodDefault = `ZodDefault`),
          (e.ZodCatch = `ZodCatch`),
          (e.ZodPromise = `ZodPromise`),
          (e.ZodBranded = `ZodBranded`),
          (e.ZodPipeline = `ZodPipeline`),
          (e.ZodReadonly = `ZodReadonly`));
      })(($ ||= {})),
      (Je = D.create),
      (Ye = Le.create),
      Ge.create,
      Re.create,
      (Xe = ze.create),
      Be.create,
      Ve.create,
      O.create,
      k.create,
      A.create,
      j.create,
      M.create,
      N.create,
      P.create,
      (Ze = F.create),
      F.strictCreate,
      (Qe = I.create),
      He.create,
      R.create,
      z.create,
      Ue.create,
      B.create,
      V.create,
      We.create,
      H.create,
      ($e = U.create),
      (et = W.create),
      G.create,
      K.create,
      q.create,
      J.create,
      Y.create,
      q.createWithPreprocess,
      qe.create);
  }))();
}
export {
  Ye as a,
  Qe as c,
  r as d,
  t as f,
  $e as i,
  n as l,
  et as n,
  Ze as o,
  a as p,
  tt as r,
  Je as s,
  Xe as t,
  i as u,
};
//# sourceMappingURL=types-1360f01f5925.js.map
