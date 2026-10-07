import { n as e, r as t, t as n } from "./src-379c362fdf1f.js";
import {
  S as r,
  a as i,
  d as a,
  f as o,
  g as s,
  h as c,
  i as l,
  o as u,
  v as d,
  x as f,
  y as p,
} from "./chunk-ICXQ74PX-d4af8e94a853.js";
import { n as m } from "./chunk-Y2CYZVJY-ec17b93e265e.js";
import {
  $ as h,
  C as g,
  E as _,
  I as v,
  L as y,
  N as b,
  P as x,
  Q as S,
  S as C,
  T as w,
  V as ee,
  W as te,
  X as ne,
  Z as re,
  _ as ie,
  b as ae,
  c as oe,
  g as se,
  l as T,
  m as ce,
  n as le,
  p as ue,
  q as de,
  r as fe,
  s as pe,
  t as me,
  u as he,
  x as ge,
} from "./chunk-WYO6CB5R-99d91bb87f54.js";
import { r as _e } from "./chunk-HOUHSVGY-5125e754d0e0.js";
import { r as ve } from "./chunk-Q4XR5HBZ-184284005f90.js";
import "./chunk-7BUUIJ7U-f091a5411c5e.js";
import "./chunk-OGEWGWER-8ea38882d08e.js";
import "./chunk-C7G6YPKG-4b48abf2410c.js";
import { a as ye, i as be, s as xe } from "./chunk-ZGVPDNZ5-a543b8d8fd0f.js";
import {
  a as Se,
  i as Ce,
  o as we,
  r as Te,
} from "./chunk-52WLFC77-17978f34fd0f.js";
var Ee = m((e) => {
  let { securityLevel: t } = ge(),
    r = n(`body`);
  if (t === `sandbox`) {
    let t = n(`#i${e}`).node()?.contentDocument ?? document;
    r = n(t.body);
  }
  return r.select(`#${e}`);
}, `selectSvgElement`);
function De(e) {
  let t = e?.constructor;
  return e === (typeof t == `function` ? t.prototype : Object.prototype);
}
function Oe(e) {
  if (e == null) return !0;
  if (f(e))
    return typeof e.splice != `function` &&
      typeof e != `string` &&
      !r(e) &&
      !d(e) &&
      !p(e)
      ? !1
      : e.length === 0;
  if (typeof e == `object` || typeof e == `function`) {
    if (e instanceof Map || e instanceof Set) return e.size === 0;
    let t = Object.keys(e);
    return De(e)
      ? t.filter((e) => e !== `constructor`).length === 0
      : t.length === 0;
  }
  return !0;
}
var ke = {
    common: pe,
    getConfig: ae,
    insertCluster: be,
    insertEdge: Te,
    insertEdgeLabel: Ce,
    insertMarkers: Se,
    insertNode: ye,
    interpolateToCurve: a,
    labelHelper: xe,
    log: e,
    positionEdgeLabel: we,
  },
  Ae = {},
  je = m((e) => {
    for (let t of e) Ae[t.name] = t;
  }, `registerLayoutLoaders`);
m(() => {
  je([
    {
      name: `dagre`,
      loader: m(
        async () => await import(`./dagre-VKFMJZFB-d509f8e72cc8.js`),
        `loader`,
      ),
    },
    {
      name: `swimlane`,
      loader: m(
        async () => await import(`./swimlanes-5IMT3BWC-7969b224e698.js`),
        `loader`,
      ),
    },
    {
      name: `cose-bilkent`,
      loader: m(
        async () => await import(`./cose-bilkent-JH36ORCC-2aa1e67bcada.js`),
        `loader`,
      ),
    },
  ]);
}, `registerDefaultLayoutLoaders`)();
var Me = m(async (e, t, n) => {
    if (!(e.layoutAlgorithm in Ae))
      throw Error(`Unknown layout algorithm: ${e.layoutAlgorithm}`);
    if (e.diagramId)
      for (let t of e.nodes) {
        let n = t.domId || t.id;
        t.domId = `${e.diagramId}-${n}`;
      }
    let r = Ae[e.layoutAlgorithm],
      i = await r.loader(),
      { theme: a, themeVariables: o } = e.config,
      { useGradient: s, gradientStart: c, gradientStop: l } = o,
      u = t.attr(`id`);
    if (
      (t
        .append(`defs`)
        .append(`filter`)
        .attr(`id`, `${u}-drop-shadow`)
        .attr(`height`, `130%`)
        .attr(`width`, `130%`)
        .append(`feDropShadow`)
        .attr(`dx`, `4`)
        .attr(`dy`, `4`)
        .attr(`stdDeviation`, 0)
        .attr(`flood-opacity`, `0.06`)
        .attr(`flood-color`, `${a?.includes(`dark`) ? `#FFFFFF` : `#000000`}`),
      t
        .append(`defs`)
        .append(`filter`)
        .attr(`id`, `${u}-drop-shadow-small`)
        .attr(`height`, `150%`)
        .attr(`width`, `150%`)
        .append(`feDropShadow`)
        .attr(`dx`, `2`)
        .attr(`dy`, `2`)
        .attr(`stdDeviation`, 0)
        .attr(`flood-opacity`, `0.06`)
        .attr(`flood-color`, `${a?.includes(`dark`) ? `#FFFFFF` : `#000000`}`),
      s)
    ) {
      let e = t
        .append(`linearGradient`)
        .attr(`id`, t.attr(`id`) + `-gradient`)
        .attr(`gradientUnits`, `objectBoundingBox`)
        .attr(`x1`, `0%`)
        .attr(`y1`, `0%`)
        .attr(`x2`, `100%`)
        .attr(`y2`, `0%`);
      (e
        .append(`svg:stop`)
        .attr(`offset`, `0%`)
        .attr(`stop-color`, c)
        .attr(`stop-opacity`, 1),
        e
          .append(`svg:stop`)
          .attr(`offset`, `100%`)
          .attr(`stop-color`, l)
          .attr(`stop-opacity`, 1));
    }
    return i.render(e, t, ke, { algorithm: r.algorithm }, n);
  }, `render`),
  Ne = m((t = ``, { fallback: n = `dagre` } = {}) => {
    if (t in Ae) return t;
    if (n in Ae)
      return (
        e.warn(
          `Layout algorithm ${t} is not registered. Using ${n} as fallback.`,
        ),
        n
      );
    throw Error(`Both layout algorithms ${t} and ${n} are not registered.`);
  }, `getRegisteredLayoutAlgorithm`);
function Pe(e) {
  return e == null;
}
m(Pe, `isNothing`);
function Fe(e) {
  return typeof e == `object` && !!e;
}
m(Fe, `isObject`);
function Ie(e) {
  return Array.isArray(e) ? e : Pe(e) ? [] : [e];
}
m(Ie, `toArray`);
function Le(e, t) {
  var n, r, i, a;
  if (t)
    for (a = Object.keys(t), n = 0, r = a.length; n < r; n += 1)
      ((i = a[n]), (e[i] = t[i]));
  return e;
}
m(Le, `extend`);
function Re(e, t) {
  for (var n = ``, r = 0; r < t; r += 1) n += e;
  return n;
}
m(Re, `repeat`);
function ze(e) {
  return e === 0 && 1 / e == -1 / 0;
}
m(ze, `isNegativeZero`);
var E = {
  isNothing: Pe,
  isObject: Fe,
  toArray: Ie,
  repeat: Re,
  isNegativeZero: ze,
  extend: Le,
};
function Be(e, t) {
  var n = ``,
    r = e.reason || `(unknown reason)`;
  return e.mark
    ? (e.mark.name && (n += `in "` + e.mark.name + `" `),
      (n += `(` + (e.mark.line + 1) + `:` + (e.mark.column + 1) + `)`),
      !t &&
        e.mark.snippet &&
        (n +=
          `

` + e.mark.snippet),
      r + ` ` + n)
    : r;
}
m(Be, `formatError`);
function D(e, t) {
  (Error.call(this),
    (this.name = `YAMLException`),
    (this.reason = e),
    (this.mark = t),
    (this.message = Be(this, !1)),
    Error.captureStackTrace
      ? Error.captureStackTrace(this, this.constructor)
      : (this.stack = Error().stack || ``));
}
(m(D, `YAMLException$1`),
  (D.prototype = Object.create(Error.prototype)),
  (D.prototype.constructor = D),
  (D.prototype.toString = m(function (e) {
    return this.name + `: ` + Be(this, e);
  }, `toString`)));
var O = D;
function Ve(e, t, n, r, i) {
  var a = ``,
    o = ``,
    s = Math.floor(i / 2) - 1;
  return (
    r - t > s && ((a = ` ... `), (t = r - s + a.length)),
    n - r > s && ((o = ` ...`), (n = r + s - o.length)),
    { str: a + e.slice(t, n).replace(/\t/g, `→`) + o, pos: r - t + a.length }
  );
}
m(Ve, `getLine`);
function He(e, t) {
  return E.repeat(` `, t - e.length) + e;
}
m(He, `padStart`);
function Ue(e, t) {
  if (((t = Object.create(t || null)), !e.buffer)) return null;
  (t.maxLength || (t.maxLength = 79),
    typeof t.indent != `number` && (t.indent = 1),
    typeof t.linesBefore != `number` && (t.linesBefore = 3),
    typeof t.linesAfter != `number` && (t.linesAfter = 2));
  for (
    var n = /\r?\n|\r|\0/g, r = [0], i = [], a, o = -1;
    (a = n.exec(e.buffer));

  )
    (i.push(a.index),
      r.push(a.index + a[0].length),
      e.position <= a.index && o < 0 && (o = r.length - 2));
  o < 0 && (o = r.length - 1);
  var s = ``,
    c,
    l,
    u = Math.min(e.line + t.linesAfter, i.length).toString().length,
    d = t.maxLength - (t.indent + u + 3);
  for (c = 1; c <= t.linesBefore && !(o - c < 0); c++)
    ((l = Ve(e.buffer, r[o - c], i[o - c], e.position - (r[o] - r[o - c]), d)),
      (s =
        E.repeat(` `, t.indent) +
        He((e.line - c + 1).toString(), u) +
        ` | ` +
        l.str +
        `
` +
        s));
  for (
    l = Ve(e.buffer, r[o], i[o], e.position, d),
      s +=
        E.repeat(` `, t.indent) +
        He((e.line + 1).toString(), u) +
        ` | ` +
        l.str +
        `
`,
      s +=
        E.repeat(`-`, t.indent + u + 3 + l.pos) +
        `^
`,
      c = 1;
    c <= t.linesAfter && !(o + c >= i.length);
    c++
  )
    ((l = Ve(e.buffer, r[o + c], i[o + c], e.position - (r[o] - r[o + c]), d)),
      (s +=
        E.repeat(` `, t.indent) +
        He((e.line + c + 1).toString(), u) +
        ` | ` +
        l.str +
        `
`));
  return s.replace(/\n$/, ``);
}
m(Ue, `makeSnippet`);
var We = Ue,
  Ge = [
    `kind`,
    `multi`,
    `resolve`,
    `construct`,
    `instanceOf`,
    `predicate`,
    `represent`,
    `representName`,
    `defaultStyle`,
    `styleAliases`,
  ],
  Ke = [`scalar`, `sequence`, `mapping`];
function qe(e) {
  var t = {};
  return (
    e !== null &&
      Object.keys(e).forEach(function (n) {
        e[n].forEach(function (e) {
          t[String(e)] = n;
        });
      }),
    t
  );
}
m(qe, `compileStyleAliases`);
function Je(e, t) {
  if (
    ((t ||= {}),
    Object.keys(t).forEach(function (t) {
      if (Ge.indexOf(t) === -1)
        throw new O(
          `Unknown option "` +
            t +
            `" is met in definition of "` +
            e +
            `" YAML type.`,
        );
    }),
    (this.options = t),
    (this.tag = e),
    (this.kind = t.kind || null),
    (this.resolve =
      t.resolve ||
      function () {
        return !0;
      }),
    (this.construct =
      t.construct ||
      function (e) {
        return e;
      }),
    (this.instanceOf = t.instanceOf || null),
    (this.predicate = t.predicate || null),
    (this.represent = t.represent || null),
    (this.representName = t.representName || null),
    (this.defaultStyle = t.defaultStyle || null),
    (this.multi = t.multi || !1),
    (this.styleAliases = qe(t.styleAliases || null)),
    Ke.indexOf(this.kind) === -1)
  )
    throw new O(
      `Unknown kind "` +
        this.kind +
        `" is specified for "` +
        e +
        `" YAML type.`,
    );
}
m(Je, `Type$1`);
var k = Je;
function Ye(e, t) {
  var n = [];
  return (
    e[t].forEach(function (e) {
      var t = n.length;
      (n.forEach(function (n, r) {
        n.tag === e.tag && n.kind === e.kind && n.multi === e.multi && (t = r);
      }),
        (n[t] = e));
    }),
    n
  );
}
m(Ye, `compileList`);
function Xe() {
  var e = {
      scalar: {},
      sequence: {},
      mapping: {},
      fallback: {},
      multi: { scalar: [], sequence: [], mapping: [], fallback: [] },
    },
    t,
    n;
  function r(t) {
    t.multi
      ? (e.multi[t.kind].push(t), e.multi.fallback.push(t))
      : (e[t.kind][t.tag] = e.fallback[t.tag] = t);
  }
  for (m(r, `collectType`), t = 0, n = arguments.length; t < n; t += 1)
    arguments[t].forEach(r);
  return e;
}
m(Xe, `compileMap`);
function Ze(e) {
  return this.extend(e);
}
(m(Ze, `Schema$1`),
  (Ze.prototype.extend = m(function (e) {
    var t = [],
      n = [];
    if (e instanceof k) n.push(e);
    else if (Array.isArray(e)) n = n.concat(e);
    else if (e && (Array.isArray(e.implicit) || Array.isArray(e.explicit)))
      (e.implicit && (t = t.concat(e.implicit)),
        e.explicit && (n = n.concat(e.explicit)));
    else
      throw new O(
        `Schema.extend argument should be a Type, [ Type ], or a schema definition ({ implicit: [...], explicit: [...] })`,
      );
    (t.forEach(function (e) {
      if (!(e instanceof k))
        throw new O(
          `Specified list of YAML types (or a single Type object) contains a non-Type object.`,
        );
      if (e.loadKind && e.loadKind !== `scalar`)
        throw new O(
          `There is a non-scalar type in the implicit list of a schema. Implicit resolving of such types is not supported.`,
        );
      if (e.multi)
        throw new O(
          `There is a multi type in the implicit list of a schema. Multi tags can only be listed as explicit.`,
        );
    }),
      n.forEach(function (e) {
        if (!(e instanceof k))
          throw new O(
            `Specified list of YAML types (or a single Type object) contains a non-Type object.`,
          );
      }));
    var r = Object.create(Ze.prototype);
    return (
      (r.implicit = (this.implicit || []).concat(t)),
      (r.explicit = (this.explicit || []).concat(n)),
      (r.compiledImplicit = Ye(r, `implicit`)),
      (r.compiledExplicit = Ye(r, `explicit`)),
      (r.compiledTypeMap = Xe(r.compiledImplicit, r.compiledExplicit)),
      r
    );
  }, `extend`)));
var Qe = new Ze({
  explicit: [
    new k(`tag:yaml.org,2002:str`, {
      kind: `scalar`,
      construct: m(function (e) {
        return e === null ? `` : e;
      }, `construct`),
    }),
    new k(`tag:yaml.org,2002:seq`, {
      kind: `sequence`,
      construct: m(function (e) {
        return e === null ? [] : e;
      }, `construct`),
    }),
    new k(`tag:yaml.org,2002:map`, {
      kind: `mapping`,
      construct: m(function (e) {
        return e === null ? {} : e;
      }, `construct`),
    }),
  ],
});
function $e(e) {
  if (e === null) return !0;
  var t = e.length;
  return (
    (t === 1 && e === `~`) ||
    (t === 4 && (e === `null` || e === `Null` || e === `NULL`))
  );
}
m($e, `resolveYamlNull`);
function et() {
  return null;
}
m(et, `constructYamlNull`);
function tt(e) {
  return e === null;
}
m(tt, `isNull`);
var nt = new k(`tag:yaml.org,2002:null`, {
  kind: `scalar`,
  resolve: $e,
  construct: et,
  predicate: tt,
  represent: {
    canonical: m(function () {
      return `~`;
    }, `canonical`),
    lowercase: m(function () {
      return `null`;
    }, `lowercase`),
    uppercase: m(function () {
      return `NULL`;
    }, `uppercase`),
    camelcase: m(function () {
      return `Null`;
    }, `camelcase`),
    empty: m(function () {
      return ``;
    }, `empty`),
  },
  defaultStyle: `lowercase`,
});
function rt(e) {
  if (e === null) return !1;
  var t = e.length;
  return (
    (t === 4 && (e === `true` || e === `True` || e === `TRUE`)) ||
    (t === 5 && (e === `false` || e === `False` || e === `FALSE`))
  );
}
m(rt, `resolveYamlBoolean`);
function it(e) {
  return e === `true` || e === `True` || e === `TRUE`;
}
m(it, `constructYamlBoolean`);
function at(e) {
  return Object.prototype.toString.call(e) === `[object Boolean]`;
}
m(at, `isBoolean`);
var ot = new k(`tag:yaml.org,2002:bool`, {
  kind: `scalar`,
  resolve: rt,
  construct: it,
  predicate: at,
  represent: {
    lowercase: m(function (e) {
      return e ? `true` : `false`;
    }, `lowercase`),
    uppercase: m(function (e) {
      return e ? `TRUE` : `FALSE`;
    }, `uppercase`),
    camelcase: m(function (e) {
      return e ? `True` : `False`;
    }, `camelcase`),
  },
  defaultStyle: `lowercase`,
});
function st(e) {
  return (48 <= e && e <= 57) || (65 <= e && e <= 70) || (97 <= e && e <= 102);
}
m(st, `isHexCode`);
function ct(e) {
  return 48 <= e && e <= 55;
}
m(ct, `isOctCode`);
function lt(e) {
  return 48 <= e && e <= 57;
}
m(lt, `isDecCode`);
function ut(e) {
  if (e === null) return !1;
  var t = e.length,
    n = 0,
    r = !1,
    i;
  if (!t) return !1;
  if (((i = e[n]), (i === `-` || i === `+`) && (i = e[++n]), i === `0`)) {
    if (n + 1 === t) return !0;
    if (((i = e[++n]), i === `b`)) {
      for (n++; n < t; n++)
        if (((i = e[n]), i !== `_`)) {
          if (i !== `0` && i !== `1`) return !1;
          r = !0;
        }
      return r && i !== `_`;
    }
    if (i === `x`) {
      for (n++; n < t; n++)
        if (((i = e[n]), i !== `_`)) {
          if (!st(e.charCodeAt(n))) return !1;
          r = !0;
        }
      return r && i !== `_`;
    }
    if (i === `o`) {
      for (n++; n < t; n++)
        if (((i = e[n]), i !== `_`)) {
          if (!ct(e.charCodeAt(n))) return !1;
          r = !0;
        }
      return r && i !== `_`;
    }
  }
  if (i === `_`) return !1;
  for (; n < t; n++)
    if (((i = e[n]), i !== `_`)) {
      if (!lt(e.charCodeAt(n))) return !1;
      r = !0;
    }
  return !(!r || i === `_`);
}
m(ut, `resolveYamlInteger`);
function dt(e) {
  var t = e,
    n = 1,
    r;
  if (
    (t.indexOf(`_`) !== -1 && (t = t.replace(/_/g, ``)),
    (r = t[0]),
    (r === `-` || r === `+`) &&
      (r === `-` && (n = -1), (t = t.slice(1)), (r = t[0])),
    t === `0`)
  )
    return 0;
  if (r === `0`) {
    if (t[1] === `b`) return n * parseInt(t.slice(2), 2);
    if (t[1] === `x`) return n * parseInt(t.slice(2), 16);
    if (t[1] === `o`) return n * parseInt(t.slice(2), 8);
  }
  return n * parseInt(t, 10);
}
m(dt, `constructYamlInteger`);
function ft(e) {
  return (
    Object.prototype.toString.call(e) === `[object Number]` &&
    e % 1 == 0 &&
    !E.isNegativeZero(e)
  );
}
m(ft, `isInteger`);
var pt = new k(`tag:yaml.org,2002:int`, {
    kind: `scalar`,
    resolve: ut,
    construct: dt,
    predicate: ft,
    represent: {
      binary: m(function (e) {
        return e >= 0 ? `0b` + e.toString(2) : `-0b` + e.toString(2).slice(1);
      }, `binary`),
      octal: m(function (e) {
        return e >= 0 ? `0o` + e.toString(8) : `-0o` + e.toString(8).slice(1);
      }, `octal`),
      decimal: m(function (e) {
        return e.toString(10);
      }, `decimal`),
      hexadecimal: m(function (e) {
        return e >= 0
          ? `0x` + e.toString(16).toUpperCase()
          : `-0x` + e.toString(16).toUpperCase().slice(1);
      }, `hexadecimal`),
    },
    defaultStyle: `decimal`,
    styleAliases: {
      binary: [2, `bin`],
      octal: [8, `oct`],
      decimal: [10, `dec`],
      hexadecimal: [16, `hex`],
    },
  }),
  mt = RegExp(
    `^(?:[-+]?(?:[0-9][0-9_]*)(?:\\.[0-9_]*)?(?:[eE][-+]?[0-9]+)?|\\.[0-9_]+(?:[eE][-+]?[0-9]+)?|[-+]?\\.(?:inf|Inf|INF)|\\.(?:nan|NaN|NAN))$`,
  );
function ht(e) {
  return !(e === null || !mt.test(e) || e[e.length - 1] === `_`);
}
m(ht, `resolveYamlFloat`);
function gt(e) {
  var t = e.replace(/_/g, ``).toLowerCase(),
    n = t[0] === `-` ? -1 : 1;
  return (
    `+-`.indexOf(t[0]) >= 0 && (t = t.slice(1)),
    t === `.inf`
      ? n === 1
        ? 1 / 0
        : -1 / 0
      : t === `.nan`
        ? NaN
        : n * parseFloat(t, 10)
  );
}
m(gt, `constructYamlFloat`);
var _t = /^[-+]?[0-9]+e/;
function vt(e, t) {
  var n;
  if (isNaN(e))
    switch (t) {
      case `lowercase`:
        return `.nan`;
      case `uppercase`:
        return `.NAN`;
      case `camelcase`:
        return `.NaN`;
    }
  else if (e === 1 / 0)
    switch (t) {
      case `lowercase`:
        return `.inf`;
      case `uppercase`:
        return `.INF`;
      case `camelcase`:
        return `.Inf`;
    }
  else if (e === -1 / 0)
    switch (t) {
      case `lowercase`:
        return `-.inf`;
      case `uppercase`:
        return `-.INF`;
      case `camelcase`:
        return `-.Inf`;
    }
  else if (E.isNegativeZero(e)) return `-0.0`;
  return ((n = e.toString(10)), _t.test(n) ? n.replace(`e`, `.e`) : n);
}
m(vt, `representYamlFloat`);
function yt(e) {
  return (
    Object.prototype.toString.call(e) === `[object Number]` &&
    (e % 1 != 0 || E.isNegativeZero(e))
  );
}
m(yt, `isFloat`);
var bt = new k(`tag:yaml.org,2002:float`, {
    kind: `scalar`,
    resolve: ht,
    construct: gt,
    predicate: yt,
    represent: vt,
    defaultStyle: `lowercase`,
  }),
  xt = Qe.extend({ implicit: [nt, ot, pt, bt] }),
  St = xt,
  Ct = RegExp(`^([0-9][0-9][0-9][0-9])-([0-9][0-9])-([0-9][0-9])$`),
  wt = RegExp(
    `^([0-9][0-9][0-9][0-9])-([0-9][0-9]?)-([0-9][0-9]?)(?:[Tt]|[ \\t]+)([0-9][0-9]?):([0-9][0-9]):([0-9][0-9])(?:\\.([0-9]*))?(?:[ \\t]*(Z|([-+])([0-9][0-9]?)(?::([0-9][0-9]))?))?$`,
  );
function Tt(e) {
  return e === null ? !1 : Ct.exec(e) !== null || wt.exec(e) !== null;
}
m(Tt, `resolveYamlTimestamp`);
function Et(e) {
  var t,
    n,
    r,
    i,
    a,
    o,
    s,
    c = 0,
    l = null,
    u,
    d,
    f;
  if (((t = Ct.exec(e)), t === null && (t = wt.exec(e)), t === null))
    throw Error(`Date resolve error`);
  if (((n = +t[1]), (r = t[2] - 1), (i = +t[3]), !t[4]))
    return new Date(Date.UTC(n, r, i));
  if (((a = +t[4]), (o = +t[5]), (s = +t[6]), t[7])) {
    for (c = t[7].slice(0, 3); c.length < 3; ) c += `0`;
    c = +c;
  }
  return (
    t[9] &&
      ((u = +t[10]),
      (d = +(t[11] || 0)),
      (l = (u * 60 + d) * 6e4),
      t[9] === `-` && (l = -l)),
    (f = new Date(Date.UTC(n, r, i, a, o, s, c))),
    l && f.setTime(f.getTime() - l),
    f
  );
}
m(Et, `constructYamlTimestamp`);
function Dt(e) {
  return e.toISOString();
}
m(Dt, `representYamlTimestamp`);
var Ot = new k(`tag:yaml.org,2002:timestamp`, {
  kind: `scalar`,
  resolve: Tt,
  construct: Et,
  instanceOf: Date,
  represent: Dt,
});
function kt(e) {
  return e === `<<` || e === null;
}
m(kt, `resolveYamlMerge`);
var At = new k(`tag:yaml.org,2002:merge`, { kind: `scalar`, resolve: kt }),
  jt = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=
\r`;
function Mt(e) {
  if (e === null) return !1;
  var t,
    n,
    r = 0,
    i = e.length,
    a = jt;
  for (n = 0; n < i; n++)
    if (((t = a.indexOf(e.charAt(n))), !(t > 64))) {
      if (t < 0) return !1;
      r += 6;
    }
  return r % 8 == 0;
}
m(Mt, `resolveYamlBinary`);
function Nt(e) {
  var t,
    n,
    r = e.replace(/[\r\n=]/g, ``),
    i = r.length,
    a = jt,
    o = 0,
    s = [];
  for (t = 0; t < i; t++)
    (t % 4 == 0 &&
      t &&
      (s.push((o >> 16) & 255), s.push((o >> 8) & 255), s.push(o & 255)),
      (o = (o << 6) | a.indexOf(r.charAt(t))));
  return (
    (n = (i % 4) * 6),
    n === 0
      ? (s.push((o >> 16) & 255), s.push((o >> 8) & 255), s.push(o & 255))
      : n === 18
        ? (s.push((o >> 10) & 255), s.push((o >> 2) & 255))
        : n === 12 && s.push((o >> 4) & 255),
    new Uint8Array(s)
  );
}
m(Nt, `constructYamlBinary`);
function Pt(e) {
  var t = ``,
    n = 0,
    r,
    i,
    a = e.length,
    o = jt;
  for (r = 0; r < a; r++)
    (r % 3 == 0 &&
      r &&
      ((t += o[(n >> 18) & 63]),
      (t += o[(n >> 12) & 63]),
      (t += o[(n >> 6) & 63]),
      (t += o[n & 63])),
      (n = (n << 8) + e[r]));
  return (
    (i = a % 3),
    i === 0
      ? ((t += o[(n >> 18) & 63]),
        (t += o[(n >> 12) & 63]),
        (t += o[(n >> 6) & 63]),
        (t += o[n & 63]))
      : i === 2
        ? ((t += o[(n >> 10) & 63]),
          (t += o[(n >> 4) & 63]),
          (t += o[(n << 2) & 63]),
          (t += o[64]))
        : i === 1 &&
          ((t += o[(n >> 2) & 63]),
          (t += o[(n << 4) & 63]),
          (t += o[64]),
          (t += o[64])),
    t
  );
}
m(Pt, `representYamlBinary`);
function Ft(e) {
  return Object.prototype.toString.call(e) === `[object Uint8Array]`;
}
m(Ft, `isBinary`);
var It = new k(`tag:yaml.org,2002:binary`, {
    kind: `scalar`,
    resolve: Mt,
    construct: Nt,
    predicate: Ft,
    represent: Pt,
  }),
  Lt = Object.prototype.hasOwnProperty,
  Rt = Object.prototype.toString;
function zt(e) {
  if (e === null) return !0;
  var t = [],
    n,
    r,
    i,
    a,
    o,
    s = e;
  for (n = 0, r = s.length; n < r; n += 1) {
    if (((i = s[n]), (o = !1), Rt.call(i) !== `[object Object]`)) return !1;
    for (a in i)
      if (Lt.call(i, a)) {
        if (!o) o = !0;
        else return !1;
      }
    if (!o) return !1;
    if (t.indexOf(a) === -1) t.push(a);
    else return !1;
  }
  return !0;
}
m(zt, `resolveYamlOmap`);
function Bt(e) {
  return e === null ? [] : e;
}
m(Bt, `constructYamlOmap`);
var Vt = new k(`tag:yaml.org,2002:omap`, {
    kind: `sequence`,
    resolve: zt,
    construct: Bt,
  }),
  Ht = Object.prototype.toString;
function Ut(e) {
  if (e === null) return !0;
  var t,
    n,
    r,
    i,
    a,
    o = e;
  for (a = Array(o.length), t = 0, n = o.length; t < n; t += 1) {
    if (
      ((r = o[t]),
      Ht.call(r) !== `[object Object]` ||
        ((i = Object.keys(r)), i.length !== 1))
    )
      return !1;
    a[t] = [i[0], r[i[0]]];
  }
  return !0;
}
m(Ut, `resolveYamlPairs`);
function Wt(e) {
  if (e === null) return [];
  var t,
    n,
    r,
    i,
    a,
    o = e;
  for (a = Array(o.length), t = 0, n = o.length; t < n; t += 1)
    ((r = o[t]), (i = Object.keys(r)), (a[t] = [i[0], r[i[0]]]));
  return a;
}
m(Wt, `constructYamlPairs`);
var Gt = new k(`tag:yaml.org,2002:pairs`, {
    kind: `sequence`,
    resolve: Ut,
    construct: Wt,
  }),
  Kt = Object.prototype.hasOwnProperty;
function qt(e) {
  if (e === null) return !0;
  var t,
    n = e;
  for (t in n) if (Kt.call(n, t) && n[t] !== null) return !1;
  return !0;
}
m(qt, `resolveYamlSet`);
function Jt(e) {
  return e === null ? {} : e;
}
m(Jt, `constructYamlSet`);
var Yt = new k(`tag:yaml.org,2002:set`, {
    kind: `mapping`,
    resolve: qt,
    construct: Jt,
  }),
  Xt = St.extend({ implicit: [Ot, At], explicit: [It, Vt, Gt, Yt] }),
  A = Object.prototype.hasOwnProperty,
  Zt = 1,
  Qt = 2,
  $t = 3,
  en = 4,
  tn = 1,
  nn = 2,
  rn = 3,
  an =
    /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x84\x86-\x9F\uFFFE\uFFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/,
  on = /[\x85\u2028\u2029]/,
  sn = /[,\[\]\{\}]/,
  cn = /^(?:!|!!|![a-z\-]+!)$/i,
  ln =
    /^(?:!|[^,\[\]\{\}])(?:%[0-9a-f]{2}|[0-9a-z\-#;\/\?:@&=\+\$,_\.!~\*'\(\)\[\]])*$/i;
function un(e) {
  return Object.prototype.toString.call(e);
}
m(un, `_class`);
function j(e) {
  return e === 10 || e === 13;
}
m(j, `is_EOL`);
function M(e) {
  return e === 9 || e === 32;
}
m(M, `is_WHITE_SPACE`);
function N(e) {
  return e === 9 || e === 32 || e === 10 || e === 13;
}
m(N, `is_WS_OR_EOL`);
function P(e) {
  return e === 44 || e === 91 || e === 93 || e === 123 || e === 125;
}
m(P, `is_FLOW_INDICATOR`);
function dn(e) {
  var t;
  return 48 <= e && e <= 57
    ? e - 48
    : ((t = e | 32), 97 <= t && t <= 102 ? t - 97 + 10 : -1);
}
m(dn, `fromHexCode`);
function fn(e) {
  return e === 120 ? 2 : e === 117 ? 4 : e === 85 ? 8 : 0;
}
m(fn, `escapedHexLen`);
function pn(e) {
  return 48 <= e && e <= 57 ? e - 48 : -1;
}
m(pn, `fromDecimalCode`);
function mn(e) {
  return e === 48
    ? `\0`
    : e === 97
      ? `\x07`
      : e === 98
        ? `\b`
        : e === 116 || e === 9
          ? `	`
          : e === 110
            ? `
`
            : e === 118
              ? `\v`
              : e === 102
                ? `\f`
                : e === 114
                  ? `\r`
                  : e === 101
                    ? `\x1B`
                    : e === 32
                      ? ` `
                      : e === 34
                        ? `"`
                        : e === 47
                          ? `/`
                          : e === 92
                            ? `\\`
                            : e === 78
                              ? ``
                              : e === 95
                                ? `\xA0`
                                : e === 76
                                  ? `\u2028`
                                  : e === 80
                                    ? `\u2029`
                                    : ``;
}
m(mn, `simpleEscapeSequence`);
function hn(e) {
  return e <= 65535
    ? String.fromCharCode(e)
    : String.fromCharCode(
        ((e - 65536) >> 10) + 55296,
        ((e - 65536) & 1023) + 56320,
      );
}
m(hn, `charFromCodepoint`);
function gn(e, t, n) {
  t === `__proto__`
    ? Object.defineProperty(e, t, {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: n,
      })
    : (e[t] = n);
}
m(gn, `setProperty`);
var _n = Array(256),
  vn = Array(256);
for (F = 0; F < 256; F++) ((_n[F] = +!!mn(F)), (vn[F] = mn(F)));
var F;
function yn(e, t) {
  ((this.input = e),
    (this.filename = t.filename || null),
    (this.schema = t.schema || Xt),
    (this.onWarning = t.onWarning || null),
    (this.legacy = t.legacy || !1),
    (this.json = t.json || !1),
    (this.listener = t.listener || null),
    (this.implicitTypes = this.schema.compiledImplicit),
    (this.typeMap = this.schema.compiledTypeMap),
    (this.length = e.length),
    (this.position = 0),
    (this.line = 0),
    (this.lineStart = 0),
    (this.lineIndent = 0),
    (this.firstTabInLine = -1),
    (this.documents = []));
}
m(yn, `State$1`);
function bn(e, t) {
  var n = {
    name: e.filename,
    buffer: e.input.slice(0, -1),
    position: e.position,
    line: e.line,
    column: e.position - e.lineStart,
  };
  return ((n.snippet = We(n)), new O(t, n));
}
m(bn, `generateError`);
function I(e, t) {
  throw bn(e, t);
}
m(I, `throwError`);
function xn(e, t) {
  e.onWarning && e.onWarning.call(null, bn(e, t));
}
m(xn, `throwWarning`);
var Sn = {
  YAML: m(function (e, t, n) {
    var r, i, a;
    (e.version !== null && I(e, `duplication of %YAML directive`),
      n.length !== 1 && I(e, `YAML directive accepts exactly one argument`),
      (r = /^([0-9]+)\.([0-9]+)$/.exec(n[0])),
      r === null && I(e, `ill-formed argument of the YAML directive`),
      (i = parseInt(r[1], 10)),
      (a = parseInt(r[2], 10)),
      i !== 1 && I(e, `unacceptable YAML version of the document`),
      (e.version = n[0]),
      (e.checkLineBreaks = a < 2),
      a !== 1 && a !== 2 && xn(e, `unsupported YAML version of the document`));
  }, `handleYamlDirective`),
  TAG: m(function (e, t, n) {
    var r, i;
    (n.length !== 2 && I(e, `TAG directive accepts exactly two arguments`),
      (r = n[0]),
      (i = n[1]),
      cn.test(r) ||
        I(e, `ill-formed tag handle (first argument) of the TAG directive`),
      A.call(e.tagMap, r) &&
        I(
          e,
          `there is a previously declared suffix for "` + r + `" tag handle`,
        ),
      ln.test(i) ||
        I(e, `ill-formed tag prefix (second argument) of the TAG directive`));
    try {
      i = decodeURIComponent(i);
    } catch {
      I(e, `tag prefix is malformed: ` + i);
    }
    e.tagMap[r] = i;
  }, `handleTagDirective`),
};
function L(e, t, n, r) {
  var i, a, o, s;
  if (t < n) {
    if (((s = e.input.slice(t, n)), r))
      for (i = 0, a = s.length; i < a; i += 1)
        ((o = s.charCodeAt(i)),
          o === 9 ||
            (32 <= o && o <= 1114111) ||
            I(e, `expected valid JSON character`));
    else an.test(s) && I(e, `the stream contains non-printable characters`);
    e.result += s;
  }
}
m(L, `captureSegment`);
function Cn(e, t, n, r) {
  var i, a, o, s;
  for (
    E.isObject(n) ||
      I(e, `cannot merge mappings; the provided source object is unacceptable`),
      i = Object.keys(n),
      o = 0,
      s = i.length;
    o < s;
    o += 1
  )
    ((a = i[o]), A.call(t, a) || (gn(t, a, n[a]), (r[a] = !0)));
}
m(Cn, `mergeMappings`);
function R(e, t, n, r, i, a, o, s, c) {
  var l, u;
  if (Array.isArray(i))
    for (i = Array.prototype.slice.call(i), l = 0, u = i.length; l < u; l += 1)
      (Array.isArray(i[l]) &&
        I(e, `nested arrays are not supported inside keys`),
        typeof i == `object` &&
          un(i[l]) === `[object Object]` &&
          (i[l] = `[object Object]`));
  if (
    (typeof i == `object` &&
      un(i) === `[object Object]` &&
      (i = `[object Object]`),
    (i = String(i)),
    t === null && (t = {}),
    r === `tag:yaml.org,2002:merge`)
  ) {
    if (Array.isArray(a))
      for (l = 0, u = a.length; l < u; l += 1) Cn(e, t, a[l], n);
    else Cn(e, t, a, n);
  } else
    (!e.json &&
      !A.call(n, i) &&
      A.call(t, i) &&
      ((e.line = o || e.line),
      (e.lineStart = s || e.lineStart),
      (e.position = c || e.position),
      I(e, `duplicated mapping key`)),
      gn(t, i, a),
      delete n[i]);
  return t;
}
m(R, `storeMappingPair`);
function wn(e) {
  var t = e.input.charCodeAt(e.position);
  (t === 10
    ? e.position++
    : t === 13
      ? (e.position++, e.input.charCodeAt(e.position) === 10 && e.position++)
      : I(e, `a line break is expected`),
    (e.line += 1),
    (e.lineStart = e.position),
    (e.firstTabInLine = -1));
}
m(wn, `readLineBreak`);
function z(e, t, n) {
  for (var r = 0, i = e.input.charCodeAt(e.position); i !== 0; ) {
    for (; M(i); )
      (i === 9 && e.firstTabInLine === -1 && (e.firstTabInLine = e.position),
        (i = e.input.charCodeAt(++e.position)));
    if (t && i === 35)
      do i = e.input.charCodeAt(++e.position);
      while (i !== 10 && i !== 13 && i !== 0);
    if (j(i))
      for (
        wn(e), i = e.input.charCodeAt(e.position), r++, e.lineIndent = 0;
        i === 32;

      )
        (e.lineIndent++, (i = e.input.charCodeAt(++e.position)));
    else break;
  }
  return (
    n !== -1 && r !== 0 && e.lineIndent < n && xn(e, `deficient indentation`),
    r
  );
}
m(z, `skipSeparationSpace`);
function Tn(e) {
  var t = e.position,
    n = e.input.charCodeAt(t);
  return !!(
    (n === 45 || n === 46) &&
    n === e.input.charCodeAt(t + 1) &&
    n === e.input.charCodeAt(t + 2) &&
    ((t += 3), (n = e.input.charCodeAt(t)), n === 0 || N(n))
  );
}
m(Tn, `testDocumentSeparator`);
function En(e, t) {
  t === 1
    ? (e.result += ` `)
    : t > 1 &&
      (e.result += E.repeat(
        `
`,
        t - 1,
      ));
}
m(En, `writeFoldedLines`);
function Dn(e, t, n) {
  var r,
    i,
    a,
    o,
    s,
    c,
    l,
    u,
    d = e.kind,
    f = e.result,
    p = e.input.charCodeAt(e.position);
  if (
    N(p) ||
    P(p) ||
    p === 35 ||
    p === 38 ||
    p === 42 ||
    p === 33 ||
    p === 124 ||
    p === 62 ||
    p === 39 ||
    p === 34 ||
    p === 37 ||
    p === 64 ||
    p === 96 ||
    ((p === 63 || p === 45) &&
      ((i = e.input.charCodeAt(e.position + 1)), N(i) || (n && P(i))))
  )
    return !1;
  for (
    e.kind = `scalar`, e.result = ``, a = o = e.position, s = !1;
    p !== 0;

  ) {
    if (p === 58) {
      if (((i = e.input.charCodeAt(e.position + 1)), N(i) || (n && P(i))))
        break;
    } else if (p === 35) {
      if (((r = e.input.charCodeAt(e.position - 1)), N(r))) break;
    } else if ((e.position === e.lineStart && Tn(e)) || (n && P(p))) break;
    else if (j(p)) {
      if (
        ((c = e.line),
        (l = e.lineStart),
        (u = e.lineIndent),
        z(e, !1, -1),
        e.lineIndent >= t)
      ) {
        ((s = !0), (p = e.input.charCodeAt(e.position)));
        continue;
      }
      ((e.position = o), (e.line = c), (e.lineStart = l), (e.lineIndent = u));
      break;
    }
    ((s &&= (L(e, a, o, !1), En(e, e.line - c), (a = o = e.position), !1)),
      M(p) || (o = e.position + 1),
      (p = e.input.charCodeAt(++e.position)));
  }
  return (L(e, a, o, !1), e.result ? !0 : ((e.kind = d), (e.result = f), !1));
}
m(Dn, `readPlainScalar`);
function On(e, t) {
  var n = e.input.charCodeAt(e.position),
    r,
    i;
  if (n !== 39) return !1;
  for (
    e.kind = `scalar`, e.result = ``, e.position++, r = i = e.position;
    (n = e.input.charCodeAt(e.position)) !== 0;

  )
    if (n === 39) {
      if (
        (L(e, r, e.position, !0),
        (n = e.input.charCodeAt(++e.position)),
        n === 39)
      )
        ((r = e.position), e.position++, (i = e.position));
      else return !0;
    } else
      j(n)
        ? (L(e, r, i, !0), En(e, z(e, !1, t)), (r = i = e.position))
        : e.position === e.lineStart && Tn(e)
          ? I(e, `unexpected end of the document within a single quoted scalar`)
          : (e.position++, (i = e.position));
  I(e, `unexpected end of the stream within a single quoted scalar`);
}
m(On, `readSingleQuotedScalar`);
function kn(e, t) {
  var n,
    r,
    i,
    a,
    o,
    s = e.input.charCodeAt(e.position);
  if (s !== 34) return !1;
  for (
    e.kind = `scalar`, e.result = ``, e.position++, n = r = e.position;
    (s = e.input.charCodeAt(e.position)) !== 0;

  )
    if (s === 34) return (L(e, n, e.position, !0), e.position++, !0);
    else if (s === 92) {
      if (
        (L(e, n, e.position, !0), (s = e.input.charCodeAt(++e.position)), j(s))
      )
        z(e, !1, t);
      else if (s < 256 && _n[s]) ((e.result += vn[s]), e.position++);
      else if ((o = fn(s)) > 0) {
        for (i = o, a = 0; i > 0; i--)
          ((s = e.input.charCodeAt(++e.position)),
            (o = dn(s)) >= 0
              ? (a = (a << 4) + o)
              : I(e, `expected hexadecimal character`));
        ((e.result += hn(a)), e.position++);
      } else I(e, `unknown escape sequence`);
      n = r = e.position;
    } else
      j(s)
        ? (L(e, n, r, !0), En(e, z(e, !1, t)), (n = r = e.position))
        : e.position === e.lineStart && Tn(e)
          ? I(e, `unexpected end of the document within a double quoted scalar`)
          : (e.position++, (r = e.position));
  I(e, `unexpected end of the stream within a double quoted scalar`);
}
m(kn, `readDoubleQuotedScalar`);
function An(e, t) {
  var n = !0,
    r,
    i,
    a,
    o = e.tag,
    s,
    c = e.anchor,
    l,
    u,
    d,
    f,
    p,
    m = Object.create(null),
    h,
    g,
    _,
    v = e.input.charCodeAt(e.position);
  if (v === 91) ((u = 93), (p = !1), (s = []));
  else if (v === 123) ((u = 125), (p = !0), (s = {}));
  else return !1;
  for (
    e.anchor !== null && (e.anchorMap[e.anchor] = s),
      v = e.input.charCodeAt(++e.position);
    v !== 0;

  ) {
    if ((z(e, !0, t), (v = e.input.charCodeAt(e.position)), v === u))
      return (
        e.position++,
        (e.tag = o),
        (e.anchor = c),
        (e.kind = p ? `mapping` : `sequence`),
        (e.result = s),
        !0
      );
    (n
      ? v === 44 && I(e, `expected the node content, but found ','`)
      : I(e, `missed comma between flow collection entries`),
      (g = h = _ = null),
      (d = f = !1),
      v === 63 &&
        ((l = e.input.charCodeAt(e.position + 1)),
        N(l) && ((d = f = !0), e.position++, z(e, !0, t))),
      (r = e.line),
      (i = e.lineStart),
      (a = e.position),
      B(e, t, Zt, !1, !0),
      (g = e.tag),
      (h = e.result),
      z(e, !0, t),
      (v = e.input.charCodeAt(e.position)),
      (f || e.line === r) &&
        v === 58 &&
        ((d = !0),
        (v = e.input.charCodeAt(++e.position)),
        z(e, !0, t),
        B(e, t, Zt, !1, !0),
        (_ = e.result)),
      p
        ? R(e, s, m, g, h, _, r, i, a)
        : d
          ? s.push(R(e, null, m, g, h, _, r, i, a))
          : s.push(h),
      z(e, !0, t),
      (v = e.input.charCodeAt(e.position)),
      v === 44 ? ((n = !0), (v = e.input.charCodeAt(++e.position))) : (n = !1));
  }
  I(e, `unexpected end of the stream within a flow collection`);
}
m(An, `readFlowCollection`);
function jn(e, t) {
  var n,
    r,
    i = tn,
    a = !1,
    o = !1,
    s = t,
    c = 0,
    l = !1,
    u,
    d = e.input.charCodeAt(e.position);
  if (d === 124) r = !1;
  else if (d === 62) r = !0;
  else return !1;
  for (e.kind = `scalar`, e.result = ``; d !== 0; )
    if (((d = e.input.charCodeAt(++e.position)), d === 43 || d === 45))
      tn === i
        ? (i = d === 43 ? rn : nn)
        : I(e, `repeat of a chomping mode identifier`);
    else if ((u = pn(d)) >= 0)
      u === 0
        ? I(
            e,
            `bad explicit indentation width of a block scalar; it cannot be less than one`,
          )
        : o
          ? I(e, `repeat of an indentation width identifier`)
          : ((s = t + u - 1), (o = !0));
    else break;
  if (M(d)) {
    do d = e.input.charCodeAt(++e.position);
    while (M(d));
    if (d === 35)
      do d = e.input.charCodeAt(++e.position);
      while (!j(d) && d !== 0);
  }
  for (; d !== 0; ) {
    for (
      wn(e), e.lineIndent = 0, d = e.input.charCodeAt(e.position);
      (!o || e.lineIndent < s) && d === 32;

    )
      (e.lineIndent++, (d = e.input.charCodeAt(++e.position)));
    if ((!o && e.lineIndent > s && (s = e.lineIndent), j(d))) {
      c++;
      continue;
    }
    if (e.lineIndent < s) {
      i === rn
        ? (e.result += E.repeat(
            `
`,
            a ? 1 + c : c,
          ))
        : i === tn &&
          a &&
          (e.result += `
`);
      break;
    }
    for (
      r
        ? M(d)
          ? ((l = !0),
            (e.result += E.repeat(
              `
`,
              a ? 1 + c : c,
            )))
          : l
            ? ((l = !1),
              (e.result += E.repeat(
                `
`,
                c + 1,
              )))
            : c === 0
              ? a && (e.result += ` `)
              : (e.result += E.repeat(
                  `
`,
                  c,
                ))
        : (e.result += E.repeat(
            `
`,
            a ? 1 + c : c,
          )),
        a = !0,
        o = !0,
        c = 0,
        n = e.position;
      !j(d) && d !== 0;

    )
      d = e.input.charCodeAt(++e.position);
    L(e, n, e.position, !1);
  }
  return !0;
}
m(jn, `readBlockScalar`);
function Mn(e, t) {
  var n,
    r = e.tag,
    i = e.anchor,
    a = [],
    o,
    s = !1,
    c;
  if (e.firstTabInLine !== -1) return !1;
  for (
    e.anchor !== null && (e.anchorMap[e.anchor] = a),
      c = e.input.charCodeAt(e.position);
    c !== 0 &&
    (e.firstTabInLine !== -1 &&
      ((e.position = e.firstTabInLine),
      I(e, `tab characters must not be used in indentation`)),
    !(c !== 45 || ((o = e.input.charCodeAt(e.position + 1)), !N(o))));

  ) {
    if (((s = !0), e.position++, z(e, !0, -1) && e.lineIndent <= t)) {
      (a.push(null), (c = e.input.charCodeAt(e.position)));
      continue;
    }
    if (
      ((n = e.line),
      B(e, t, $t, !1, !0),
      a.push(e.result),
      z(e, !0, -1),
      (c = e.input.charCodeAt(e.position)),
      (e.line === n || e.lineIndent > t) && c !== 0)
    )
      I(e, `bad indentation of a sequence entry`);
    else if (e.lineIndent < t) break;
  }
  return s
    ? ((e.tag = r), (e.anchor = i), (e.kind = `sequence`), (e.result = a), !0)
    : !1;
}
m(Mn, `readBlockSequence`);
function Nn(e, t, n) {
  var r,
    i,
    a,
    o,
    s,
    c,
    l = e.tag,
    u = e.anchor,
    d = {},
    f = Object.create(null),
    p = null,
    m = null,
    h = null,
    g = !1,
    _ = !1,
    v;
  if (e.firstTabInLine !== -1) return !1;
  for (
    e.anchor !== null && (e.anchorMap[e.anchor] = d),
      v = e.input.charCodeAt(e.position);
    v !== 0;

  ) {
    if (
      (!g &&
        e.firstTabInLine !== -1 &&
        ((e.position = e.firstTabInLine),
        I(e, `tab characters must not be used in indentation`)),
      (r = e.input.charCodeAt(e.position + 1)),
      (a = e.line),
      (v === 63 || v === 58) && N(r))
    )
      (v === 63
        ? (g && (R(e, d, f, p, m, null, o, s, c), (p = m = h = null)),
          (_ = !0),
          (g = !0),
          (i = !0))
        : g
          ? ((g = !1), (i = !0))
          : I(
              e,
              `incomplete explicit mapping pair; a key node is missed; or followed by a non-tabulated empty line`,
            ),
        (e.position += 1),
        (v = r));
    else {
      if (
        ((o = e.line),
        (s = e.lineStart),
        (c = e.position),
        !B(e, n, Qt, !1, !0))
      )
        break;
      if (e.line === a) {
        for (v = e.input.charCodeAt(e.position); M(v); )
          v = e.input.charCodeAt(++e.position);
        if (v === 58)
          ((v = e.input.charCodeAt(++e.position)),
            N(v) ||
              I(
                e,
                `a whitespace character is expected after the key-value separator within a block mapping`,
              ),
            g && (R(e, d, f, p, m, null, o, s, c), (p = m = h = null)),
            (_ = !0),
            (g = !1),
            (i = !1),
            (p = e.tag),
            (m = e.result));
        else if (_)
          I(e, `can not read an implicit mapping pair; a colon is missed`);
        else return ((e.tag = l), (e.anchor = u), !0);
      } else if (_)
        I(
          e,
          `can not read a block mapping entry; a multiline key may not be an implicit key`,
        );
      else return ((e.tag = l), (e.anchor = u), !0);
    }
    if (
      ((e.line === a || e.lineIndent > t) &&
        (g && ((o = e.line), (s = e.lineStart), (c = e.position)),
        B(e, t, en, !0, i) && (g ? (m = e.result) : (h = e.result)),
        g || (R(e, d, f, p, m, h, o, s, c), (p = m = h = null)),
        z(e, !0, -1),
        (v = e.input.charCodeAt(e.position))),
      (e.line === a || e.lineIndent > t) && v !== 0)
    )
      I(e, `bad indentation of a mapping entry`);
    else if (e.lineIndent < t) break;
  }
  return (
    g && R(e, d, f, p, m, null, o, s, c),
    _ && ((e.tag = l), (e.anchor = u), (e.kind = `mapping`), (e.result = d)),
    _
  );
}
m(Nn, `readBlockMapping`);
function Pn(e) {
  var t,
    n = !1,
    r = !1,
    i,
    a,
    o = e.input.charCodeAt(e.position);
  if (o !== 33) return !1;
  if (
    (e.tag !== null && I(e, `duplication of a tag property`),
    (o = e.input.charCodeAt(++e.position)),
    o === 60
      ? ((n = !0), (o = e.input.charCodeAt(++e.position)))
      : o === 33
        ? ((r = !0), (i = `!!`), (o = e.input.charCodeAt(++e.position)))
        : (i = `!`),
    (t = e.position),
    n)
  ) {
    do o = e.input.charCodeAt(++e.position);
    while (o !== 0 && o !== 62);
    e.position < e.length
      ? ((a = e.input.slice(t, e.position)),
        (o = e.input.charCodeAt(++e.position)))
      : I(e, `unexpected end of the stream within a verbatim tag`);
  } else {
    for (; o !== 0 && !N(o); )
      (o === 33 &&
        (r
          ? I(e, `tag suffix cannot contain exclamation marks`)
          : ((i = e.input.slice(t - 1, e.position + 1)),
            cn.test(i) ||
              I(e, `named tag handle cannot contain such characters`),
            (r = !0),
            (t = e.position + 1))),
        (o = e.input.charCodeAt(++e.position)));
    ((a = e.input.slice(t, e.position)),
      sn.test(a) &&
        I(e, `tag suffix cannot contain flow indicator characters`));
  }
  a && !ln.test(a) && I(e, `tag name cannot contain such characters: ` + a);
  try {
    a = decodeURIComponent(a);
  } catch {
    I(e, `tag name is malformed: ` + a);
  }
  return (
    n
      ? (e.tag = a)
      : A.call(e.tagMap, i)
        ? (e.tag = e.tagMap[i] + a)
        : i === `!`
          ? (e.tag = `!` + a)
          : i === `!!`
            ? (e.tag = `tag:yaml.org,2002:` + a)
            : I(e, `undeclared tag handle "` + i + `"`),
    !0
  );
}
m(Pn, `readTagProperty`);
function Fn(e) {
  var t,
    n = e.input.charCodeAt(e.position);
  if (n !== 38) return !1;
  for (
    e.anchor !== null && I(e, `duplication of an anchor property`),
      n = e.input.charCodeAt(++e.position),
      t = e.position;
    n !== 0 && !N(n) && !P(n);

  )
    n = e.input.charCodeAt(++e.position);
  return (
    e.position === t &&
      I(e, `name of an anchor node must contain at least one character`),
    (e.anchor = e.input.slice(t, e.position)),
    !0
  );
}
m(Fn, `readAnchorProperty`);
function In(e) {
  var t,
    n,
    r = e.input.charCodeAt(e.position);
  if (r !== 42) return !1;
  for (
    r = e.input.charCodeAt(++e.position), t = e.position;
    r !== 0 && !N(r) && !P(r);

  )
    r = e.input.charCodeAt(++e.position);
  return (
    e.position === t &&
      I(e, `name of an alias node must contain at least one character`),
    (n = e.input.slice(t, e.position)),
    A.call(e.anchorMap, n) || I(e, `unidentified alias "` + n + `"`),
    (e.result = e.anchorMap[n]),
    z(e, !0, -1),
    !0
  );
}
m(In, `readAlias`);
function B(e, t, n, r, i) {
  var a,
    o,
    s,
    c = 1,
    l = !1,
    u = !1,
    d,
    f,
    p,
    m,
    h,
    g;
  if (
    (e.listener !== null && e.listener(`open`, e),
    (e.tag = null),
    (e.anchor = null),
    (e.kind = null),
    (e.result = null),
    (a = o = s = en === n || $t === n),
    r &&
      z(e, !0, -1) &&
      ((l = !0),
      e.lineIndent > t
        ? (c = 1)
        : e.lineIndent === t
          ? (c = 0)
          : e.lineIndent < t && (c = -1)),
    c === 1)
  )
    for (; Pn(e) || Fn(e); )
      z(e, !0, -1)
        ? ((l = !0),
          (s = a),
          e.lineIndent > t
            ? (c = 1)
            : e.lineIndent === t
              ? (c = 0)
              : e.lineIndent < t && (c = -1))
        : (s = !1);
  if (
    ((s &&= l || i),
    (c === 1 || en === n) &&
      ((h = Zt === n || Qt === n ? t : t + 1),
      (g = e.position - e.lineStart),
      c === 1
        ? (s && (Mn(e, g) || Nn(e, g, h))) || An(e, h)
          ? (u = !0)
          : ((o && jn(e, h)) || On(e, h) || kn(e, h)
              ? (u = !0)
              : In(e)
                ? ((u = !0),
                  (e.tag !== null || e.anchor !== null) &&
                    I(e, `alias node should not have any properties`))
                : Dn(e, h, Zt === n) &&
                  ((u = !0), e.tag === null && (e.tag = `?`)),
            e.anchor !== null && (e.anchorMap[e.anchor] = e.result))
        : c === 0 && (u = s && Mn(e, g))),
    e.tag === null)
  )
    e.anchor !== null && (e.anchorMap[e.anchor] = e.result);
  else if (e.tag === `?`) {
    for (
      e.result !== null &&
        e.kind !== `scalar` &&
        I(
          e,
          `unacceptable node kind for !<?> tag; it should be "scalar", not "` +
            e.kind +
            `"`,
        ),
        d = 0,
        f = e.implicitTypes.length;
      d < f;
      d += 1
    )
      if (((m = e.implicitTypes[d]), m.resolve(e.result))) {
        ((e.result = m.construct(e.result)),
          (e.tag = m.tag),
          e.anchor !== null && (e.anchorMap[e.anchor] = e.result));
        break;
      }
  } else if (e.tag !== `!`) {
    if (A.call(e.typeMap[e.kind || `fallback`], e.tag))
      m = e.typeMap[e.kind || `fallback`][e.tag];
    else
      for (
        m = null,
          p = e.typeMap.multi[e.kind || `fallback`],
          d = 0,
          f = p.length;
        d < f;
        d += 1
      )
        if (e.tag.slice(0, p[d].tag.length) === p[d].tag) {
          m = p[d];
          break;
        }
    (m || I(e, `unknown tag !<` + e.tag + `>`),
      e.result !== null &&
        m.kind !== e.kind &&
        I(
          e,
          `unacceptable node kind for !<` +
            e.tag +
            `> tag; it should be "` +
            m.kind +
            `", not "` +
            e.kind +
            `"`,
        ),
      m.resolve(e.result, e.tag)
        ? ((e.result = m.construct(e.result, e.tag)),
          e.anchor !== null && (e.anchorMap[e.anchor] = e.result))
        : I(e, `cannot resolve a node with !<` + e.tag + `> explicit tag`));
  }
  return (
    e.listener !== null && e.listener(`close`, e),
    e.tag !== null || e.anchor !== null || u
  );
}
m(B, `composeNode`);
function Ln(e) {
  var t = e.position,
    n,
    r,
    i,
    a = !1,
    o;
  for (
    e.version = null,
      e.checkLineBreaks = e.legacy,
      e.tagMap = Object.create(null),
      e.anchorMap = Object.create(null);
    (o = e.input.charCodeAt(e.position)) !== 0 &&
    (z(e, !0, -1),
    (o = e.input.charCodeAt(e.position)),
    !(e.lineIndent > 0 || o !== 37));

  ) {
    for (
      a = !0, o = e.input.charCodeAt(++e.position), n = e.position;
      o !== 0 && !N(o);

    )
      o = e.input.charCodeAt(++e.position);
    for (
      r = e.input.slice(n, e.position),
        i = [],
        r.length < 1 &&
          I(e, `directive name must not be less than one character in length`);
      o !== 0;

    ) {
      for (; M(o); ) o = e.input.charCodeAt(++e.position);
      if (o === 35) {
        do o = e.input.charCodeAt(++e.position);
        while (o !== 0 && !j(o));
        break;
      }
      if (j(o)) break;
      for (n = e.position; o !== 0 && !N(o); )
        o = e.input.charCodeAt(++e.position);
      i.push(e.input.slice(n, e.position));
    }
    (o !== 0 && wn(e),
      A.call(Sn, r)
        ? Sn[r](e, r, i)
        : xn(e, `unknown document directive "` + r + `"`));
  }
  if (
    (z(e, !0, -1),
    e.lineIndent === 0 &&
    e.input.charCodeAt(e.position) === 45 &&
    e.input.charCodeAt(e.position + 1) === 45 &&
    e.input.charCodeAt(e.position + 2) === 45
      ? ((e.position += 3), z(e, !0, -1))
      : a && I(e, `directives end mark is expected`),
    B(e, e.lineIndent - 1, en, !1, !0),
    z(e, !0, -1),
    e.checkLineBreaks &&
      on.test(e.input.slice(t, e.position)) &&
      xn(e, `non-ASCII line breaks are interpreted as content`),
    e.documents.push(e.result),
    e.position === e.lineStart && Tn(e))
  ) {
    e.input.charCodeAt(e.position) === 46 && ((e.position += 3), z(e, !0, -1));
    return;
  }
  if (e.position < e.length - 1)
    I(e, `end of the stream or a document separator is expected`);
  else return;
}
m(Ln, `readDocument`);
function Rn(e, t) {
  ((e = String(e)),
    (t ||= {}),
    e.length !== 0 &&
      (e.charCodeAt(e.length - 1) !== 10 &&
        e.charCodeAt(e.length - 1) !== 13 &&
        (e += `
`),
      e.charCodeAt(0) === 65279 && (e = e.slice(1))));
  var n = new yn(e, t),
    r = e.indexOf(`\0`);
  for (
    r !== -1 && ((n.position = r), I(n, `null byte is not allowed in input`)),
      n.input += `\0`;
    n.input.charCodeAt(n.position) === 32;

  )
    ((n.lineIndent += 1), (n.position += 1));
  for (; n.position < n.length - 1; ) Ln(n);
  return n.documents;
}
m(Rn, `loadDocuments`);
function zn(e, t, n) {
  typeof t == `object` && t && n === void 0 && ((n = t), (t = null));
  var r = Rn(e, n);
  if (typeof t != `function`) return r;
  for (var i = 0, a = r.length; i < a; i += 1) t(r[i]);
}
m(zn, `loadAll$1`);
function Bn(e, t) {
  var n = Rn(e, t);
  if (n.length !== 0) {
    if (n.length === 1) return n[0];
    throw new O(`expected a single document in the stream, but found more`);
  }
}
m(Bn, `load$1`);
var Vn = { loadAll: zn, load: Bn },
  Hn = Object.prototype.toString,
  Un = Object.prototype.hasOwnProperty,
  Wn = 65279,
  Gn = 9,
  Kn = 10,
  qn = 13,
  Jn = 32,
  Yn = 33,
  Xn = 34,
  Zn = 35,
  Qn = 37,
  $n = 38,
  er = 39,
  tr = 42,
  nr = 44,
  rr = 45,
  ir = 58,
  ar = 61,
  or = 62,
  sr = 63,
  cr = 64,
  lr = 91,
  ur = 93,
  dr = 96,
  fr = 123,
  pr = 124,
  mr = 125,
  V = {};
((V[0] = `\\0`),
  (V[7] = `\\a`),
  (V[8] = `\\b`),
  (V[9] = `\\t`),
  (V[10] = `\\n`),
  (V[11] = `\\v`),
  (V[12] = `\\f`),
  (V[13] = `\\r`),
  (V[27] = `\\e`),
  (V[34] = `\\"`),
  (V[92] = `\\\\`),
  (V[133] = `\\N`),
  (V[160] = `\\_`),
  (V[8232] = `\\L`),
  (V[8233] = `\\P`));
var hr = [
    `y`,
    `Y`,
    `yes`,
    `Yes`,
    `YES`,
    `on`,
    `On`,
    `ON`,
    `n`,
    `N`,
    `no`,
    `No`,
    `NO`,
    `off`,
    `Off`,
    `OFF`,
  ],
  gr = /^[-+]?[0-9_]+(?::[0-9_]+)+(?:\.[0-9_]*)?$/;
function _r(e, t) {
  var n, r, i, a, o, s, c;
  if (t === null) return {};
  for (n = {}, r = Object.keys(t), i = 0, a = r.length; i < a; i += 1)
    ((o = r[i]),
      (s = String(t[o])),
      o.slice(0, 2) === `!!` && (o = `tag:yaml.org,2002:` + o.slice(2)),
      (c = e.compiledTypeMap.fallback[o]),
      c && Un.call(c.styleAliases, s) && (s = c.styleAliases[s]),
      (n[o] = s));
  return n;
}
m(_r, `compileStyleMap`);
function vr(e) {
  var t = e.toString(16).toUpperCase(),
    n,
    r;
  if (e <= 255) ((n = `x`), (r = 2));
  else if (e <= 65535) ((n = `u`), (r = 4));
  else if (e <= 4294967295) ((n = `U`), (r = 8));
  else
    throw new O(
      `code point within a string may not be greater than 0xFFFFFFFF`,
    );
  return `\\` + n + E.repeat(`0`, r - t.length) + t;
}
m(vr, `encodeHex`);
var yr = 1,
  br = 2;
function xr(e) {
  ((this.schema = e.schema || Xt),
    (this.indent = Math.max(1, e.indent || 2)),
    (this.noArrayIndent = e.noArrayIndent || !1),
    (this.skipInvalid = e.skipInvalid || !1),
    (this.flowLevel = E.isNothing(e.flowLevel) ? -1 : e.flowLevel),
    (this.styleMap = _r(this.schema, e.styles || null)),
    (this.sortKeys = e.sortKeys || !1),
    (this.lineWidth = e.lineWidth || 80),
    (this.noRefs = e.noRefs || !1),
    (this.noCompatMode = e.noCompatMode || !1),
    (this.condenseFlow = e.condenseFlow || !1),
    (this.quotingType = e.quotingType === `"` ? br : yr),
    (this.forceQuotes = e.forceQuotes || !1),
    (this.replacer = typeof e.replacer == `function` ? e.replacer : null),
    (this.implicitTypes = this.schema.compiledImplicit),
    (this.explicitTypes = this.schema.compiledExplicit),
    (this.tag = null),
    (this.result = ``),
    (this.duplicates = []),
    (this.usedDuplicates = null));
}
m(xr, `State`);
function Sr(e, t) {
  for (
    var n = E.repeat(` `, t), r = 0, i = -1, a = ``, o, s = e.length;
    r < s;

  )
    ((i = e.indexOf(
      `
`,
      r,
    )),
      i === -1
        ? ((o = e.slice(r)), (r = s))
        : ((o = e.slice(r, i + 1)), (r = i + 1)),
      o.length &&
        o !==
          `
` &&
        (a += n),
      (a += o));
  return a;
}
m(Sr, `indentString`);
function Cr(e, t) {
  return (
    `
` + E.repeat(` `, e.indent * t)
  );
}
m(Cr, `generateNextLine`);
function wr(e, t) {
  for (var n = 0, r = e.implicitTypes.length, i; n < r; n += 1)
    if (((i = e.implicitTypes[n]), i.resolve(t))) return !0;
  return !1;
}
m(wr, `testImplicitResolving`);
function Tr(e) {
  return e === Jn || e === Gn;
}
m(Tr, `isWhitespace`);
function H(e) {
  return (
    (32 <= e && e <= 126) ||
    (161 <= e && e <= 55295 && e !== 8232 && e !== 8233) ||
    (57344 <= e && e <= 65533 && e !== Wn) ||
    (65536 <= e && e <= 1114111)
  );
}
m(H, `isPrintable`);
function Er(e) {
  return H(e) && e !== Wn && e !== qn && e !== Kn;
}
m(Er, `isNsCharOrWhitespace`);
function Dr(e, t, n) {
  var r = Er(e),
    i = r && !Tr(e);
  return (
    ((n ? r : r && e !== nr && e !== lr && e !== ur && e !== fr && e !== mr) &&
      e !== Zn &&
      !(t === ir && !i)) ||
    (Er(t) && !Tr(t) && e === Zn) ||
    (t === ir && i)
  );
}
m(Dr, `isPlainSafe`);
function Or(e) {
  return (
    H(e) &&
    e !== Wn &&
    !Tr(e) &&
    e !== rr &&
    e !== sr &&
    e !== ir &&
    e !== nr &&
    e !== lr &&
    e !== ur &&
    e !== fr &&
    e !== mr &&
    e !== Zn &&
    e !== $n &&
    e !== tr &&
    e !== Yn &&
    e !== pr &&
    e !== ar &&
    e !== or &&
    e !== er &&
    e !== Xn &&
    e !== Qn &&
    e !== cr &&
    e !== dr
  );
}
m(Or, `isPlainSafeFirst`);
function kr(e) {
  return !Tr(e) && e !== ir;
}
m(kr, `isPlainSafeLast`);
function U(e, t) {
  var n = e.charCodeAt(t),
    r;
  return n >= 55296 &&
    n <= 56319 &&
    t + 1 < e.length &&
    ((r = e.charCodeAt(t + 1)), r >= 56320 && r <= 57343)
    ? (n - 55296) * 1024 + r - 56320 + 65536
    : n;
}
m(U, `codePointAt`);
function Ar(e) {
  return /^\n* /.test(e);
}
m(Ar, `needIndentIndicator`);
var jr = 1,
  Mr = 2,
  Nr = 3,
  Pr = 4,
  W = 5;
function Fr(e, t, n, r, i, a, o, s) {
  var c,
    l = 0,
    u = null,
    d = !1,
    f = !1,
    p = r !== -1,
    m = -1,
    h = Or(U(e, 0)) && kr(U(e, e.length - 1));
  if (t || o)
    for (c = 0; c < e.length; l >= 65536 ? (c += 2) : c++) {
      if (((l = U(e, c)), !H(l))) return W;
      ((h &&= Dr(l, u, s)), (u = l));
    }
  else {
    for (c = 0; c < e.length; l >= 65536 ? (c += 2) : c++) {
      if (((l = U(e, c)), l === Kn))
        ((d = !0), p && ((f ||= c - m - 1 > r && e[m + 1] !== ` `), (m = c)));
      else if (!H(l)) return W;
      ((h &&= Dr(l, u, s)), (u = l));
    }
    f ||= p && c - m - 1 > r && e[m + 1] !== ` `;
  }
  return !d && !f
    ? h && !o && !i(e)
      ? jr
      : a === br
        ? W
        : Mr
    : n > 9 && Ar(e)
      ? W
      : o
        ? a === br
          ? W
          : Mr
        : f
          ? Pr
          : Nr;
}
m(Fr, `chooseScalarStyle`);
function Ir(e, t, n, r, i) {
  e.dump = (function () {
    if (t.length === 0) return e.quotingType === br ? `""` : `''`;
    if (!e.noCompatMode && (hr.indexOf(t) !== -1 || gr.test(t)))
      return e.quotingType === br ? `"` + t + `"` : `'` + t + `'`;
    var a = e.indent * Math.max(1, n),
      o =
        e.lineWidth === -1
          ? -1
          : Math.max(Math.min(e.lineWidth, 40), e.lineWidth - a),
      s = r || (e.flowLevel > -1 && n >= e.flowLevel);
    function c(t) {
      return wr(e, t);
    }
    switch (
      (m(c, `testAmbiguity`),
      Fr(t, s, e.indent, o, c, e.quotingType, e.forceQuotes && !r, i))
    ) {
      case jr:
        return t;
      case Mr:
        return `'` + t.replace(/'/g, `''`) + `'`;
      case Nr:
        return `|` + Lr(t, e.indent) + Rr(Sr(t, a));
      case Pr:
        return `>` + Lr(t, e.indent) + Rr(Sr(zr(t, o), a));
      case W:
        return `"` + Vr(t) + `"`;
      default:
        throw new O(`impossible error: invalid scalar style`);
    }
  })();
}
m(Ir, `writeScalar`);
function Lr(e, t) {
  var n = Ar(e) ? String(t) : ``,
    r =
      e[e.length - 1] ===
      `
`;
  return (
    n +
    (r &&
    (e[e.length - 2] ===
      `
` ||
      e ===
        `
`)
      ? `+`
      : r
        ? ``
        : `-`) +
    `
`
  );
}
m(Lr, `blockHeader`);
function Rr(e) {
  return e[e.length - 1] ===
    `
`
    ? e.slice(0, -1)
    : e;
}
m(Rr, `dropEndingNewline`);
function zr(e, t) {
  for (
    var n = /(\n+)([^\n]*)/g,
      r = (function () {
        var r = e.indexOf(`
`);
        return (
          (r = r === -1 ? e.length : r),
          (n.lastIndex = r),
          Br(e.slice(0, r), t)
        );
      })(),
      i =
        e[0] ===
          `
` || e[0] === ` `,
      a,
      o;
    (o = n.exec(e));

  ) {
    var s = o[1],
      c = o[2];
    ((a = c[0] === ` `),
      (r +=
        s +
        (!i && !a && c !== ``
          ? `
`
          : ``) +
        Br(c, t)),
      (i = a));
  }
  return r;
}
m(zr, `foldString`);
function Br(e, t) {
  if (e === `` || e[0] === ` `) return e;
  for (var n = / [^ ]/g, r, i = 0, a, o = 0, s = 0, c = ``; (r = n.exec(e)); )
    ((s = r.index),
      s - i > t &&
        ((a = o > i ? o : s),
        (c +=
          `
` + e.slice(i, a)),
        (i = a + 1)),
      (o = s));
  return (
    (c += `
`),
    e.length - i > t && o > i
      ? (c +=
          e.slice(i, o) +
          `
` +
          e.slice(o + 1))
      : (c += e.slice(i)),
    c.slice(1)
  );
}
m(Br, `foldLine`);
function Vr(e) {
  for (var t = ``, n = 0, r, i = 0; i < e.length; n >= 65536 ? (i += 2) : i++)
    ((n = U(e, i)),
      (r = V[n]),
      !r && H(n)
        ? ((t += e[i]), n >= 65536 && (t += e[i + 1]))
        : (t += r || vr(n)));
  return t;
}
m(Vr, `escapeString`);
function Hr(e, t, n) {
  for (var r = ``, i = e.tag, a = 0, o = n.length, s; a < o; a += 1)
    ((s = n[a]),
      e.replacer && (s = e.replacer.call(n, String(a), s)),
      (G(e, t, s, !1, !1) || (s === void 0 && G(e, t, null, !1, !1))) &&
        (r !== `` && (r += `,` + (e.condenseFlow ? `` : ` `)), (r += e.dump)));
  ((e.tag = i), (e.dump = `[` + r + `]`));
}
m(Hr, `writeFlowSequence`);
function Ur(e, t, n, r) {
  for (var i = ``, a = e.tag, o = 0, s = n.length, c; o < s; o += 1)
    ((c = n[o]),
      e.replacer && (c = e.replacer.call(n, String(o), c)),
      (G(e, t + 1, c, !0, !0, !1, !0) ||
        (c === void 0 && G(e, t + 1, null, !0, !0, !1, !0))) &&
        ((!r || i !== ``) && (i += Cr(e, t)),
        e.dump && Kn === e.dump.charCodeAt(0) ? (i += `-`) : (i += `- `),
        (i += e.dump)));
  ((e.tag = a), (e.dump = i || `[]`));
}
m(Ur, `writeBlockSequence`);
function Wr(e, t, n) {
  for (
    var r = ``, i = e.tag, a = Object.keys(n), o = 0, s = a.length, c, l, u;
    o < s;
    o += 1
  )
    ((u = ``),
      r !== `` && (u += `, `),
      e.condenseFlow && (u += `"`),
      (c = a[o]),
      (l = n[c]),
      e.replacer && (l = e.replacer.call(n, c, l)),
      G(e, t, c, !1, !1) &&
        (e.dump.length > 1024 && (u += `? `),
        (u +=
          e.dump +
          (e.condenseFlow ? `"` : ``) +
          `:` +
          (e.condenseFlow ? `` : ` `)),
        G(e, t, l, !1, !1) && ((u += e.dump), (r += u))));
  ((e.tag = i), (e.dump = `{` + r + `}`));
}
m(Wr, `writeFlowMapping`);
function Gr(e, t, n, r) {
  var i = ``,
    a = e.tag,
    o = Object.keys(n),
    s,
    c,
    l,
    u,
    d,
    f;
  if (e.sortKeys === !0) o.sort();
  else if (typeof e.sortKeys == `function`) o.sort(e.sortKeys);
  else if (e.sortKeys) throw new O(`sortKeys must be a boolean or a function`);
  for (s = 0, c = o.length; s < c; s += 1)
    ((f = ``),
      (!r || i !== ``) && (f += Cr(e, t)),
      (l = o[s]),
      (u = n[l]),
      e.replacer && (u = e.replacer.call(n, l, u)),
      G(e, t + 1, l, !0, !0, !0) &&
        ((d =
          (e.tag !== null && e.tag !== `?`) ||
          (e.dump && e.dump.length > 1024)),
        d && (e.dump && Kn === e.dump.charCodeAt(0) ? (f += `?`) : (f += `? `)),
        (f += e.dump),
        d && (f += Cr(e, t)),
        G(e, t + 1, u, !0, d) &&
          (e.dump && Kn === e.dump.charCodeAt(0) ? (f += `:`) : (f += `: `),
          (f += e.dump),
          (i += f))));
  ((e.tag = a), (e.dump = i || `{}`));
}
m(Gr, `writeBlockMapping`);
function Kr(e, t, n) {
  for (
    var r, i = n ? e.explicitTypes : e.implicitTypes, a = 0, o = i.length, s, c;
    a < o;
    a += 1
  )
    if (
      ((s = i[a]),
      (s.instanceOf || s.predicate) &&
        (!s.instanceOf ||
          (typeof t == `object` && t instanceof s.instanceOf)) &&
        (!s.predicate || s.predicate(t)))
    ) {
      if (
        ((e.tag = n
          ? s.multi && s.representName
            ? s.representName(t)
            : s.tag
          : `?`),
        s.represent)
      ) {
        if (
          ((c = e.styleMap[s.tag] || s.defaultStyle),
          Hn.call(s.represent) === `[object Function]`)
        )
          r = s.represent(t, c);
        else if (Un.call(s.represent, c)) r = s.represent[c](t, c);
        else
          throw new O(
            `!<` + s.tag + `> tag resolver accepts not "` + c + `" style`,
          );
        e.dump = r;
      }
      return !0;
    }
  return !1;
}
m(Kr, `detectType`);
function G(e, t, n, r, i, a, o) {
  ((e.tag = null), (e.dump = n), Kr(e, n, !1) || Kr(e, n, !0));
  var s = Hn.call(e.dump),
    c = r,
    l;
  r &&= e.flowLevel < 0 || e.flowLevel > t;
  var u = s === `[object Object]` || s === `[object Array]`,
    d,
    f;
  if (
    (u && ((d = e.duplicates.indexOf(n)), (f = d !== -1)),
    ((e.tag !== null && e.tag !== `?`) || f || (e.indent !== 2 && t > 0)) &&
      (i = !1),
    f && e.usedDuplicates[d])
  )
    e.dump = `*ref_` + d;
  else {
    if (
      (u && f && !e.usedDuplicates[d] && (e.usedDuplicates[d] = !0),
      s === `[object Object]`)
    )
      r && Object.keys(e.dump).length !== 0
        ? (Gr(e, t, e.dump, i), f && (e.dump = `&ref_` + d + e.dump))
        : (Wr(e, t, e.dump), f && (e.dump = `&ref_` + d + ` ` + e.dump));
    else if (s === `[object Array]`)
      r && e.dump.length !== 0
        ? (e.noArrayIndent && !o && t > 0
            ? Ur(e, t - 1, e.dump, i)
            : Ur(e, t, e.dump, i),
          f && (e.dump = `&ref_` + d + e.dump))
        : (Hr(e, t, e.dump), f && (e.dump = `&ref_` + d + ` ` + e.dump));
    else if (s === `[object String]`) e.tag !== `?` && Ir(e, e.dump, t, a, c);
    else if (s === `[object Undefined]`) return !1;
    else {
      if (e.skipInvalid) return !1;
      throw new O(`unacceptable kind of an object to dump ` + s);
    }
    e.tag !== null &&
      e.tag !== `?` &&
      ((l = encodeURI(e.tag[0] === `!` ? e.tag.slice(1) : e.tag).replace(
        /!/g,
        `%21`,
      )),
      (l =
        e.tag[0] === `!`
          ? `!` + l
          : l.slice(0, 18) === `tag:yaml.org,2002:`
            ? `!!` + l.slice(18)
            : `!<` + l + `>`),
      (e.dump = l + ` ` + e.dump));
  }
  return !0;
}
m(G, `writeNode`);
function qr(e, t) {
  var n = [],
    r = [],
    i,
    a;
  for (Jr(e, n, r), i = 0, a = r.length; i < a; i += 1)
    t.duplicates.push(n[r[i]]);
  t.usedDuplicates = Array(a);
}
m(qr, `getDuplicateReferences`);
function Jr(e, t, n) {
  var r, i, a;
  if (typeof e == `object` && e) {
    if (((i = t.indexOf(e)), i !== -1)) n.indexOf(i) === -1 && n.push(i);
    else if ((t.push(e), Array.isArray(e)))
      for (i = 0, a = e.length; i < a; i += 1) Jr(e[i], t, n);
    else
      for (r = Object.keys(e), i = 0, a = r.length; i < a; i += 1)
        Jr(e[r[i]], t, n);
  }
}
m(Jr, `inspectNode`);
function Yr(e, t) {
  t ||= {};
  var n = new xr(t);
  n.noRefs || qr(e, n);
  var r = e;
  return (
    n.replacer && (r = n.replacer.call({ "": r }, ``, r)),
    G(n, 0, r, !0, !0)
      ? n.dump +
        `
`
      : ``
  );
}
m(Yr, `dump$1`);
var Xr = { dump: Yr };
function Zr(e, t) {
  return function () {
    throw Error(
      `Function yaml.` +
        e +
        ` is removed in js-yaml 4. Use yaml.` +
        t +
        ` instead, which is now safe by default.`,
    );
  };
}
m(Zr, `renamed`);
var Qr = xt,
  $r = Vn.load;
(Vn.loadAll, Xr.dump);
/*! Bundled license information:

js-yaml/dist/js-yaml.mjs:
(*! js-yaml 4.1.1 https://github.com/nodeca/js-yaml @license MIT *)
*/
var ei = `comm`,
  ti = `rule`,
  ni = `decl`,
  ri = `@import`,
  ii = `@namespace`,
  ai = `@keyframes`,
  oi = `@layer`,
  si = Math.abs,
  ci = String.fromCharCode;
function li(e) {
  return e.trim();
}
function ui(e, t, n) {
  return e.replace(t, n);
}
function K(e, t) {
  return e.charCodeAt(t) | 0;
}
function di(e, t, n) {
  return e.slice(t, n);
}
function q(e) {
  return e.length;
}
function fi(e) {
  return e.length;
}
function pi(e, t) {
  return (t.push(e), e);
}
var mi = 1,
  hi = 1,
  gi = 0,
  J = 0,
  Y = 0,
  _i = ``;
function vi(e, t, n, r, i, a, o, s) {
  return {
    value: e,
    root: t,
    parent: n,
    type: r,
    props: i,
    children: a,
    line: mi,
    column: hi,
    length: o,
    return: ``,
    siblings: s,
  };
}
function yi() {
  return Y;
}
function bi() {
  return ((Y = J > 0 ? K(_i, --J) : 0), hi--, Y === 10 && ((hi = 1), mi--), Y);
}
function X() {
  return ((Y = J < gi ? K(_i, J++) : 0), hi++, Y === 10 && ((hi = 1), mi++), Y);
}
function Z() {
  return K(_i, J);
}
function xi() {
  return J;
}
function Si(e, t) {
  return di(_i, e, t);
}
function Ci(e) {
  switch (e) {
    case 0:
    case 9:
    case 10:
    case 13:
    case 32:
      return 5;
    case 33:
    case 43:
    case 44:
    case 47:
    case 62:
    case 64:
    case 126:
    case 59:
    case 123:
    case 125:
      return 4;
    case 58:
      return 3;
    case 34:
    case 39:
    case 40:
    case 91:
      return 2;
    case 41:
    case 93:
      return 1;
  }
  return 0;
}
function wi(e) {
  return ((mi = hi = 1), (gi = q((_i = e))), (J = 0), []);
}
function Ti(e) {
  return ((_i = ``), e);
}
function Ei(e) {
  return li(Si(J - 1, ki(e === 91 ? e + 2 : e === 40 ? e + 1 : e)));
}
function Di(e) {
  for (; (Y = Z()) && Y < 33; ) X();
  return Ci(e) > 2 || Ci(Y) > 3 ? `` : ` `;
}
function Oi(e, t) {
  for (
    ;
    --t &&
    X() &&
    !(Y < 48 || Y > 102 || (Y > 57 && Y < 65) || (Y > 70 && Y < 97));

  );
  return Si(e, xi() + (t < 6 && Z() == 32 && X() == 32));
}
function ki(e) {
  for (; X(); )
    switch (Y) {
      case e:
        return J;
      case 34:
      case 39:
        e !== 34 && e !== 39 && ki(Y);
        break;
      case 40:
        e === 41 && ki(e);
        break;
      case 92:
        X();
    }
  return J;
}
function Ai(e, t) {
  for (; X() && e + Y !== 57 && (e + Y !== 84 || Z() !== 47); );
  return `/*` + Si(t, J - 1) + `*` + ci(e === 47 ? e : X());
}
function ji(e) {
  for (; !Ci(Z()); ) X();
  return Si(e, J);
}
function Mi(e) {
  return Ti(Ni(``, null, null, null, [``], (e = wi(e)), 0, [0], e));
}
function Ni(e, t, n, r, i, a, o, s, c) {
  for (
    var l = 0,
      u = 0,
      d = o,
      f = 0,
      p = 0,
      m = 0,
      h = 1,
      g = 1,
      _ = 1,
      v = 0,
      y = 0,
      b = ``,
      x = i,
      S = a,
      C = r,
      w = b;
    g;

  )
    switch (((m = y), (y = X()))) {
      case 40:
        m != 108 && K(w, d - 1) == 58 ? (v++, (w += `(`)) : (w += Ei(y));
        break;
      case 41:
        (v--, (w += `)`));
        break;
      case 34:
      case 39:
      case 91:
        w += Ei(y);
        break;
      case 9:
      case 10:
      case 13:
      case 32:
        if (v > 0) {
          w += ci(y);
          break;
        }
        w += Di(m);
        break;
      case 92:
        w += Oi(xi() - 1, 7);
        continue;
      case 47:
        switch (Z()) {
          case 42:
          case 47:
            (pi(Fi(Ai(X(), xi()), t, n, c), c),
              (Ci(m || 1) == 5 || Ci(Z() || 1) == 5) &&
                q(w) &&
                di(w, -1, void 0) !== ` ` &&
                (w += ` `));
            break;
          default:
            w += `/`;
        }
        break;
      case 123 * h:
        s[l++] = q(w) * _;
      case 125 * h:
      case 59:
      case 0:
        if (v > 0 && y) {
          w += ci(y);
          break;
        }
        switch (y) {
          case 0:
          case 125:
            g = 0;
          case 59 + u:
            (_ == -1 && (w = ui(w, /\f/g, ``)),
              p > 0 &&
                (q(w) - d || h === 0) &&
                pi(
                  p > 32
                    ? Ii(w + `;`, r, n, d - 1, c)
                    : Ii(ui(w, ` `, ``) + `;`, r, n, d - 2, c),
                  c,
                ));
            break;
          case 59:
            w += `;`;
          default:
            if (
              (pi(
                (C = Pi(w, t, n, l, u, i, s, b, (x = []), (S = []), d, a)),
                a,
              ),
              y === 123)
            ) {
              if (u === 0) Ni(w, t, C, C, x, a, d, s, S);
              else {
                switch (f) {
                  case 99:
                    if (K(w, 3) === 110) break;
                  case 108:
                    if (K(w, 2) === 97) break;
                  default:
                    u = 0;
                  case 100:
                  case 109:
                  case 115:
                }
                u
                  ? Ni(
                      e,
                      C,
                      C,
                      r && pi(Pi(e, C, C, 0, 0, i, s, b, i, (x = []), d, S), S),
                      i,
                      S,
                      d,
                      s,
                      r ? x : S,
                    )
                  : Ni(w, C, C, C, [``], S, 0, s, S);
              }
            }
        }
        ((l = u = p = 0), (h = _ = 1), (b = w = ``), (d = o));
        break;
      case 58:
        ((d = 1 + q(w)), (p = m));
      default:
        if (h < 1) {
          if (y == 123) --h;
          else if (y == 125 && h++ == 0 && bi() == 125) continue;
        }
        switch (((w += ci(y)), y * h)) {
          case 38:
            _ = u > 0 ? 1 : ((w += `\f`), -1);
            break;
          case 44:
            if (v > 0) break;
            ((s[l++] = (q(w) - 1) * _), (_ = 1));
            break;
          case 64:
            (Z() === 45 && (w += Ei(X())),
              (f = Z()),
              (u = d = q((b = w += ji(xi())))),
              y++);
            break;
          case 45:
            m === 45 && q(w) == 2 && (h = 0);
        }
    }
  return a;
}
function Pi(e, t, n, r, i, a, o, s, c, l, u, d) {
  for (
    var f = i - 1, p = i === 0 ? a : [``], m = fi(p), h = 0, g = 0, _ = 0;
    h < r;
    ++h
  )
    for (var v = 0, y = di(e, f + 1, (f = si((g = o[h])))), b = e; v < m; ++v)
      (b = li(g > 0 ? p[v] + ` ` + y : ui(y, /&\f/g, p[v]))) && (c[_++] = b);
  return vi(e, t, n, i === 0 ? ti : s, c, l, u, d);
}
function Fi(e, t, n, r) {
  return vi(e, t, n, ei, ci(yi()), di(e, 2, -2), 0, r);
}
function Ii(e, t, n, r, i) {
  return vi(e, t, n, ni, di(e, 0, r), di(e, r + 1, -1), r, i);
}
function Li(e, t) {
  for (var n = ``, r = 0; r < e.length; r++) n += t(e[r], r, e, t) || ``;
  return n;
}
function Ri(e, t, n, r) {
  switch (e.type) {
    case oi:
      if (e.children.length) break;
    case ri:
    case ii:
    case ni:
      return (e.return = e.return || e.value);
    case ei:
      return ``;
    case ai:
      return (e.return = e.value + `{` + Li(e.children, r) + `}`);
    case ti:
      if (!q((e.value = e.props.join(`,`)))) return ``;
  }
  return q((n = Li(e.children, r))) ? (e.return = e.value + `{` + n + `}`) : ``;
}
function zi(e) {
  var t = fi(e);
  return function (n, r, i, a) {
    for (var o = ``, s = 0; s < t; s++) o += e[s](n, r, i, a) || ``;
    return o;
  };
}
var Bi = `c4`,
  Vi = {
    id: Bi,
    detector: m(
      (e) =>
        /^\s*C4Context|C4Container|C4Component|C4Dynamic|C4Deployment/.test(e),
      `detector`,
    ),
    loader: m(async () => {
      let { diagram: e } = await import(`./c4Diagram-LMCZKHZV-cc8293196cc1.js`);
      return { id: Bi, diagram: e };
    }, `loader`),
  },
  Hi = `flowchart`,
  Ui = {
    id: Hi,
    detector: m(
      (e, t) =>
        t?.flowchart?.defaultRenderer === `dagre-wrapper` ||
        t?.flowchart?.defaultRenderer === `elk`
          ? !1
          : /^\s*graph/.test(e),
      `detector`,
    ),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./flowDiagram-23GEKE2U-29aca52e38ca.js`
      );
      return { id: Hi, diagram: e };
    }, `loader`),
  },
  Wi = `flowchart-v2`,
  Gi = {
    id: Wi,
    detector: m(
      (e, t) =>
        t?.flowchart?.defaultRenderer !== `dagre-d3` &&
        (t?.flowchart?.defaultRenderer === `elk` && (t.layout = `elk`),
        /^\s*graph/.test(e) && t?.flowchart?.defaultRenderer === `dagre-wrapper`
          ? !0
          : /^\s*flowchart/.test(e)),
      `detector`,
    ),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./flowDiagram-23GEKE2U-29aca52e38ca.js`
      );
      return { id: Wi, diagram: e };
    }, `loader`),
  },
  Ki = `swimlane`,
  qi = {
    id: Ki,
    detector: m((e) => /^\s*swimlane-beta\b/.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./swimlanesDiagram-G3AALYLV-a75f33f50d6f.js`
      );
      return { id: Ki, diagram: e };
    }, `loader`),
  },
  Ji = `er`,
  Yi = {
    id: Ji,
    detector: m((e) => /^\s*erDiagram/.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(`./erDiagram-Q63AITRT-d005f8cbceaf.js`);
      return { id: Ji, diagram: e };
    }, `loader`),
  },
  Xi = `gitGraph`,
  Zi = {
    id: Xi,
    detector: m((e) => /^\s*gitGraph/.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./gitGraphDiagram-IHSO6WYX-838d6c85d964.js`
      );
      return { id: Xi, diagram: e };
    }, `loader`),
  },
  Qi = `gantt`,
  $i = {
    id: Qi,
    detector: m((e) => /^\s*gantt/.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./ganttDiagram-NO4QXBWP-832e3cc7f8b8.js`
      );
      return { id: Qi, diagram: e };
    }, `loader`),
  },
  ea = `info`,
  ta = {
    id: ea,
    detector: m((e) => /^\s*info/.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./infoDiagram-FWYZ7A6U-71a897ebb1e4.js`
      );
      return { id: ea, diagram: e };
    }, `loader`),
  },
  na = `pie`,
  ra = {
    id: na,
    detector: m((e) => /^\s*pie/.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./pieDiagram-ENE6RG2P-a4571d210eec.js`
      );
      return { id: na, diagram: e };
    }, `loader`),
  },
  ia = `quadrantChart`,
  aa = {
    id: ia,
    detector: m((e) => /^\s*quadrantChart/.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./quadrantDiagram-ABIIQ3AL-db91d5ff674a.js`
      );
      return { id: ia, diagram: e };
    }, `loader`),
  },
  oa = `xychart`,
  sa = {
    id: oa,
    detector: m((e) => /^\s*xychart(-beta)?/.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./xychartDiagram-FW5EYKEG-151383b94893.js`
      );
      return { id: oa, diagram: e };
    }, `loader`),
  },
  ca = `requirement`,
  la = {
    id: ca,
    detector: m((e) => /^\s*requirement(Diagram)?/.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./requirementDiagram-TGXJPOKE-ccf071d9194b.js`
      );
      return { id: ca, diagram: e };
    }, `loader`),
  },
  ua = `sequence`,
  da = {
    id: ua,
    detector: m((e) => /^\s*sequenceDiagram/.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./sequenceDiagram-DBY2YBRQ-8a99c8dd19bf.js`
      );
      return { id: ua, diagram: e };
    }, `loader`),
  },
  fa = `class`,
  pa = {
    id: fa,
    detector: m(
      (e, t) =>
        t?.class?.defaultRenderer !== `dagre-wrapper` &&
        /^\s*classDiagram/.test(e),
      `detector`,
    ),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./classDiagram-OUVF2IWQ-4baa8388f73d.js`
      );
      return { id: fa, diagram: e };
    }, `loader`),
  },
  ma = `classDiagram`,
  ha = {
    id: ma,
    detector: m(
      (e, t) =>
        /^\s*classDiagram/.test(e) &&
        t?.class?.defaultRenderer === `dagre-wrapper`
          ? !0
          : /^\s*classDiagram-v2/.test(e),
      `detector`,
    ),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./classDiagram-v2-EOCWNBFH-4baa8388f73d.js`
      );
      return { id: ma, diagram: e };
    }, `loader`),
  },
  ga = `state`,
  _a = {
    id: ga,
    detector: m(
      (e, t) =>
        t?.state?.defaultRenderer !== `dagre-wrapper` &&
        /^\s*stateDiagram/.test(e),
      `detector`,
    ),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./stateDiagram-2N3HPSRC-5f4e987ac8c6.js`
      );
      return { id: ga, diagram: e };
    }, `loader`),
  },
  va = `stateDiagram`,
  ya = {
    id: va,
    detector: m(
      (e, t) =>
        !!(
          /^\s*stateDiagram-v2/.test(e) ||
          (/^\s*stateDiagram/.test(e) &&
            t?.state?.defaultRenderer === `dagre-wrapper`)
        ),
      `detector`,
    ),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./stateDiagram-v2-6OUMAXLB-ef4ab0076e0c.js`
      );
      return { id: va, diagram: e };
    }, `loader`),
  },
  ba = `journey`,
  xa = {
    id: ba,
    detector: m((e) => /^\s*journey/.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./journeyDiagram-5HDEW3XC-c1c93bc4565f.js`
      );
      return { id: ba, diagram: e };
    }, `loader`),
  },
  Sa = {
    draw: m((t, n, r) => {
      e.debug(`rendering svg for syntax error
`);
      let i = Ee(n),
        a = i.append(`g`);
      (i.attr(`viewBox`, `0 0 2412 512`),
        oe(i, 100, 512, !0),
        a
          .append(`path`)
          .attr(`class`, `error-icon`)
          .attr(
            `d`,
            `m411.313,123.313c6.25-6.25 6.25-16.375 0-22.625s-16.375-6.25-22.625,0l-32,32-9.375,9.375-20.688-20.688c-12.484-12.5-32.766-12.5-45.25,0l-16,16c-1.261,1.261-2.304,2.648-3.31,4.051-21.739-8.561-45.324-13.426-70.065-13.426-105.867,0-192,86.133-192,192s86.133,192 192,192 192-86.133 192-192c0-24.741-4.864-48.327-13.426-70.065 1.402-1.007 2.79-2.049 4.051-3.31l16-16c12.5-12.492 12.5-32.758 0-45.25l-20.688-20.688 9.375-9.375 32.001-31.999zm-219.313,100.687c-52.938,0-96,43.063-96,96 0,8.836-7.164,16-16,16s-16-7.164-16-16c0-70.578 57.422-128 128-128 8.836,0 16,7.164 16,16s-7.164,16-16,16z`,
          ),
        a
          .append(`path`)
          .attr(`class`, `error-icon`)
          .attr(
            `d`,
            `m459.02,148.98c-6.25-6.25-16.375-6.25-22.625,0s-6.25,16.375 0,22.625l16,16c3.125,3.125 7.219,4.688 11.313,4.688 4.094,0 8.188-1.563 11.313-4.688 6.25-6.25 6.25-16.375 0-22.625l-16.001-16z`,
          ),
        a
          .append(`path`)
          .attr(`class`, `error-icon`)
          .attr(
            `d`,
            `m340.395,75.605c3.125,3.125 7.219,4.688 11.313,4.688 4.094,0 8.188-1.563 11.313-4.688 6.25-6.25 6.25-16.375 0-22.625l-16-16c-6.25-6.25-16.375-6.25-22.625,0s-6.25,16.375 0,22.625l15.999,16z`,
          ),
        a
          .append(`path`)
          .attr(`class`, `error-icon`)
          .attr(
            `d`,
            `m400,64c8.844,0 16-7.164 16-16v-32c0-8.836-7.156-16-16-16-8.844,0-16,7.164-16,16v32c0,8.836 7.156,16 16,16z`,
          ),
        a
          .append(`path`)
          .attr(`class`, `error-icon`)
          .attr(
            `d`,
            `m496,96.586h-32c-8.844,0-16,7.164-16,16 0,8.836 7.156,16 16,16h32c8.844,0 16-7.164 16-16 0-8.836-7.156-16-16-16z`,
          ),
        a
          .append(`path`)
          .attr(`class`, `error-icon`)
          .attr(
            `d`,
            `m436.98,75.605c3.125,3.125 7.219,4.688 11.313,4.688 4.094,0 8.188-1.563 11.313-4.688l32-32c6.25-6.25 6.25-16.375 0-22.625s-16.375-6.25-22.625,0l-32,32c-6.251,6.25-6.251,16.375-0.001,22.625z`,
          ),
        a
          .append(`text`)
          .attr(`class`, `error-text`)
          .attr(`x`, 1440)
          .attr(`y`, 250)
          .attr(`font-size`, `150px`)
          .style(`text-anchor`, `middle`)
          .text(`Syntax error in text`),
        a
          .append(`text`)
          .attr(`class`, `error-text`)
          .attr(`x`, 1250)
          .attr(`y`, 400)
          .attr(`font-size`, `100px`)
          .style(`text-anchor`, `middle`)
          .text(`mermaid version ${r}`));
    }, `draw`),
  },
  Ca = Sa,
  wa = { db: {}, renderer: Sa, parser: { parse: m(() => {}, `parse`) } },
  Ta = `flowchart-elk`,
  Ea = {
    id: Ta,
    detector: m(
      (e, t = {}) =>
        /^\s*flowchart-elk/.test(e) ||
        (/^\s*(flowchart|graph)/.test(e) &&
          t?.flowchart?.defaultRenderer === `elk`)
          ? ((t.layout = `elk`), !0)
          : !1,
      `detector`,
    ),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./flowDiagram-23GEKE2U-29aca52e38ca.js`
      );
      return { id: Ta, diagram: e };
    }, `loader`),
  },
  Da = `timeline`,
  Oa = {
    id: Da,
    detector: m((e) => /^\s*timeline/.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./timeline-definition-FHXFAJF6-d6de583422b9.js`
      );
      return { id: Da, diagram: e };
    }, `loader`),
  },
  ka = `mindmap`,
  Aa = {
    id: ka,
    detector: m((e) => /^\s*mindmap/.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./mindmap-definition-LN4V7U3C-b677f78dfc92.js`
      );
      return { id: ka, diagram: e };
    }, `loader`),
  },
  ja = `kanban`,
  Ma = {
    id: ja,
    detector: m((e) => /^\s*kanban/.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./kanban-definition-HUTT4EX6-cb1a3a0b5a10.js`
      );
      return { id: ja, diagram: e };
    }, `loader`),
  },
  Na = `sankey`,
  Pa = {
    id: Na,
    detector: m((e) => /^\s*sankey(-beta)?/.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./sankeyDiagram-HTMAVEWB-eadd1913ccee.js`
      );
      return { id: Na, diagram: e };
    }, `loader`),
  },
  Fa = `packet`,
  Ia = {
    id: Fa,
    detector: m((e) => /^\s*packet(-beta)?/.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(`./diagram-NH7WQ7WH-e8d1287e6306.js`);
      return { id: Fa, diagram: e };
    }, `loader`),
  },
  La = `radar`,
  Ra = {
    id: La,
    detector: m((e) => /^\s*radar-beta/.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(`./diagram-WEI45ONY-6ab18a6ed813.js`);
      return { id: La, diagram: e };
    }, `loader`),
  },
  za = `block`,
  Ba = {
    id: za,
    detector: m((e) => /^\s*block(-beta)?/.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./blockDiagram-677ZJIJ3-7e5d9831d524.js`
      );
      return { id: za, diagram: e };
    }, `loader`),
  },
  Va = `treeView`,
  Ha = {
    id: Va,
    detector: m((e) => /^\s*treeView-beta/.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(`./diagram-OA4YK3LP-c75d9ce7a2d6.js`);
      return { id: Va, diagram: e };
    }, `loader`),
  },
  Ua = `architecture`,
  Wa = {
    id: Ua,
    detector: m((e) => /^\s*architecture/.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./architectureDiagram-ZJ3FMSHR-6f7c7be31171.js`
      );
      return { id: Ua, diagram: e };
    }, `loader`),
  },
  Ga = `eventmodeling`,
  Ka = {
    id: Ga,
    detector: m((e) => /^\s*eventmodeling/.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(`./diagram-FQU43EPY-547089c7e45c.js`);
      return { id: Ga, diagram: e };
    }, `loader`),
  },
  qa = `ishikawa`,
  Ja = {
    id: qa,
    detector: m((e) => /^\s*ishikawa(-beta)?\b/i.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./ishikawaDiagram-FXEZZL3T-56db74a6697d.js`
      );
      return { id: qa, diagram: e };
    }, `loader`),
  },
  Ya = `venn`,
  Xa = {
    id: Ya,
    detector: m((e) => /^\s*venn-beta/.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./vennDiagram-L72KCM5P-fe145b1d1632.js`
      );
      return { id: Ya, diagram: e };
    }, `loader`),
  },
  Za = `treemap`,
  Qa = {
    id: Za,
    detector: m((e) => /^\s*treemap/.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(`./diagram-G47NLZAW-78e8a2d02ead.js`);
      return { id: Za, diagram: e };
    }, `loader`),
  },
  $a = `wardley`,
  eo = {
    id: $a,
    detector: m((e) => /^\s*wardley-beta/i.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./wardleyDiagram-EHGQE667-d44211ec6334.js`
      );
      return { id: $a, diagram: e };
    }, `loader`),
  },
  to = `cynefin`,
  no = {
    id: to,
    detector: m((e) => /^\s*cynefin-beta(?:[\s:]|$)/.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./cynefinDiagram-TSTJHNR4-ce5f520d930c.js`
      );
      return { id: to, diagram: e };
    }, `loader`),
  },
  ro = `railroad`,
  io = {
    id: ro,
    detector: m((e) => /^\s*railroad-beta/i.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./railroadDiagram-RFXS5EU6-d85e1922d6e5.js`
      );
      return { id: ro, diagram: e };
    }, `loader`),
  },
  ao = `railroadEbnf`,
  oo = {
    id: ao,
    detector: m((e) => /^\s*railroad-ebnf-beta/i.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./ebnfDiagram-CCIWWBDH-382b7144608f.js`
      );
      return { id: ao, diagram: e };
    }, `loader`),
  },
  so = `railroadAbnf`,
  co = {
    id: so,
    detector: m((e) => /^\s*railroad-abnf-beta/i.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./abnfDiagram-VRR7QNED-ab0ff78b3b5c.js`
      );
      return { id: so, diagram: e };
    }, `loader`),
  },
  lo = `railroadPeg`,
  uo = {
    id: lo,
    detector: m((e) => /^\s*railroad-peg-beta/i.test(e), `detector`),
    loader: m(async () => {
      let { diagram: e } = await import(
        `./pegDiagram-2B236MQR-e0136793884e.js`
      );
      return { id: lo, diagram: e };
    }, `loader`),
  },
  fo = !1,
  po = m(() => {
    fo ||
      ((fo = !0),
      b(`error`, wa, (e) => e.toLowerCase().trim() === `error`),
      b(
        `---`,
        {
          db: { clear: m(() => {}, `clear`) },
          styles: {},
          renderer: { draw: m(() => {}, `draw`) },
          parser: {
            parse: m(() => {
              throw Error(
                "Diagrams beginning with --- are not valid. If you were trying to use a YAML front-matter, please ensure that you've correctly opened and closed the YAML front-matter with un-indented `---` blocks",
              );
            }, `parse`),
          },
          init: m(() => null, `init`),
        },
        (e) => e.toLowerCase().trimStart().startsWith(`---`),
      ),
      x(Ea, Aa, Wa),
      x(
        Vi,
        Ma,
        ha,
        pa,
        Yi,
        $i,
        ta,
        ra,
        la,
        da,
        qi,
        Gi,
        Ui,
        Oa,
        Zi,
        ya,
        _a,
        xa,
        aa,
        Pa,
        Ia,
        sa,
        Ba,
        Ka,
        Ha,
        Ra,
        Ja,
        Qa,
        io,
        oo,
        co,
        uo,
        Xa,
        eo,
        no,
      ));
  }, `addDiagrams`),
  mo = m(async () => {
    e.debug(`Loading registered diagrams`);
    let t = (
      await Promise.allSettled(
        Object.entries(ce).map(async ([t, { detector: n, loader: r }]) => {
          if (r)
            try {
              C(t);
            } catch {
              try {
                let { diagram: e, id: t } = await r();
                b(t, e, n);
              } catch (n) {
                throw (
                  e.error(
                    `Failed to load external diagram with key ${t}. Removing from detectors.`,
                  ),
                  delete ce[t],
                  n
                );
              }
            }
        }),
      )
    ).filter((e) => e.status === `rejected`);
    if (t.length > 0) {
      e.error(`Failed to load ${t.length} external diagrams`);
      for (let n of t) e.error(n);
      throw Error(`Failed to load ${t.length} external diagrams`);
    }
  }, `loadRegisteredDiagrams`),
  ho = `graphics-document document`;
function go(e, t) {
  (e.attr(`role`, ho), t !== `` && e.attr(`aria-roledescription`, t));
}
m(go, `setA11yDiagramInfo`);
function _o(e, t, n, r) {
  if (e.insert !== void 0) {
    if (n) {
      let t = `chart-desc-${r}`;
      (e.attr(`aria-describedby`, t),
        e.insert(`desc`, `:first-child`).attr(`id`, t).text(n));
    }
    if (t) {
      let n = `chart-title-${r}`;
      (e.attr(`aria-labelledby`, n),
        e.insert(`title`, `:first-child`).attr(`id`, n).text(t));
    }
  }
}
m(_o, `addSVGa11yTitleDescription`);
var vo = class e {
    constructor(e, t, n, r, i) {
      ((this.type = e),
        (this.text = t),
        (this.db = n),
        (this.parser = r),
        (this.renderer = i));
    }
    static {
      m(this, `Diagram`);
    }
    static async fromText(t, n = {}) {
      let r = ae(),
        i = ue(t, r);
      t =
        u(t) +
        `
`;
      try {
        C(i);
      } catch {
        let e = g(i);
        if (!e) throw new me(`Diagram ${i} not found.`);
        let { id: t, diagram: n } = await e();
        b(t, n);
      }
      let { db: a, parser: o, renderer: s, init: c } = C(i);
      return (
        o.parser && (o.parser.yy = a),
        a.clear?.(),
        c?.(r),
        n.title && a.setDiagramTitle?.(n.title),
        await o.parse(t),
        new e(i, t, a, o, s)
      );
    }
    async render(e, t) {
      await this.renderer.draw(this.text, e, t, this);
    }
    getParser() {
      return this.parser;
    }
    getType() {
      return this.type;
    }
  },
  yo = [],
  bo = m(() => {
    (yo.forEach((e) => {
      e();
    }),
      (yo = []));
  }, `attachFunctions`),
  xo = m(
    (e) => e.replace(/^\s*%%(?!{)[^\n]+\n?/gm, ``).trimStart(),
    `cleanupComments`,
  );
function So(e) {
  let t = e.match(ie);
  if (!t) return { text: e, metadata: {} };
  let n = t[1],
    r =
      $r(
        n
          ? t[2]
              .split(
                `
`,
              )
              .map((e) => (e.startsWith(n) ? e.slice(n.length) : e)).join(`
`)
          : t[2],
        { schema: Qr },
      ) ?? {};
  r = typeof r == `object` && !Array.isArray(r) ? r : {};
  let i = {};
  return (
    r.displayMode && (i.displayMode = r.displayMode.toString()),
    r.title && (i.title = r.title.toString()),
    r.config && (i.config = r.config),
    { text: e.slice(t[0].length), metadata: i }
  );
}
m(So, `extractFrontMatter`);
var Co = m(
    (e) =>
      e
        .replace(
          /\r\n?/g,
          `
`,
        )
        .replace(
          /<(\w+)([^>]*)>/g,
          (e, t, n) => `<` + t + n.replace(/="([^"]*)"/g, `='$1'`) + `>`,
        ),
    `cleanupText`,
  ),
  wo = m((e) => {
    let { text: t, metadata: n } = So(e),
      { displayMode: r, title: i, config: a = {} } = n;
    return (
      r && ((a.gantt ||= {}), (a.gantt.displayMode = r)),
      { title: i, config: a, text: t }
    );
  }, `processFrontmatter`),
  To = m((e) => {
    let t = s.detectInit(e) ?? {},
      n = s.detectDirective(e, `wrap`);
    return (
      Array.isArray(n)
        ? (t.wrap = n.some(({ type: e }) => e === `wrap`))
        : n?.type === `wrap` && (t.wrap = !0),
      { text: c(e), directive: t }
    );
  }, `processDirectives`);
function Eo(e) {
  let t = wo(Co(e)),
    n = To(t.text),
    r = l(t.config, n.directive);
  return ((e = xo(n.text)), { code: e, title: t.title, config: r });
}
m(Eo, `preprocessDiagram`);
function Do(e) {
  let t = new TextEncoder().encode(e),
    n = Array.from(t, (e) => String.fromCodePoint(e)).join(``);
  return btoa(n);
}
m(Do, `toBase64`);
var Oo = 5e4,
  ko = `graph TB;a[Maximum text size in diagram exceeded];style a fill:#faa`,
  Ao = `sandbox`,
  jo = `loose`,
  Mo = `http://www.w3.org/2000/svg`,
  No = `http://www.w3.org/1999/xlink`,
  Po = `http://www.w3.org/1999/xhtml`,
  Fo = `100%`,
  Io = `100%`,
  Lo = `border:0;margin:0;`,
  Ro = `margin:0`,
  zo = `allow-top-navigation-by-user-activation allow-popups`,
  Bo = `The "iframe" tag is not supported by your browser.`,
  Vo = [`foreignobject`],
  Ho = [`dominant-baseline`];
function Uo(e) {
  let t = Eo(e);
  return (v(), le(t.config ?? {}), t);
}
m(Uo, `processAndSetConfigs`);
async function Wo(e, t) {
  po();
  try {
    let { code: t, config: n } = Uo(e);
    return { diagramType: (await ns(t)).type, config: n };
  } catch (e) {
    if (t?.suppressErrors) return !1;
    throw e;
  }
}
m(Wo, `parse`);
var Go = m(
    (e, t, n = []) =>
      `.${e} ${t} ${y(`{ ${n.join(` !important; `)} !important; }`)}`,
    `cssImportantStyles`,
  ),
  Ko = m((e, t = new Map()) => {
    let n = new CSSStyleSheet();
    if (
      (e.fontFamily !== void 0 &&
        n.insertRule(
          `:root { --mermaid-font-family: ${e.fontFamily}}`,
          n.cssRules.length,
        ),
      e.altFontFamily !== void 0 &&
        n.insertRule(
          `:root { --mermaid-alt-font-family: ${e.altFontFamily}}`,
          n.cssRules.length,
        ),
      t instanceof Map)
    ) {
      let r = w(e)
        ? [`> *`, `span`]
        : [`rect`, `polygon`, `ellipse`, `circle`, `path`];
      t.forEach((e) => {
        (Oe(e.styles) ||
          r.forEach((t) => {
            n.insertRule(Go(e.id, t, e.styles), n.cssRules.length);
          }),
          Oe(e.textStyles) ||
            n.insertRule(
              Go(
                e.id,
                `tspan`,
                (e?.textStyles || []).map((e) => e.replace(`color`, `fill`)),
              ),
              n.cssRules.length,
            ));
      });
    }
    let r = ``;
    if (e.themeCSS !== void 0) {
      if (typeof n.replaceSync == `function`) {
        let t = new CSSStyleSheet();
        (t.replaceSync(e.themeCSS),
          (r =
            T(t) +
            `
`));
      } else
        r += `${e.themeCSS}
`;
    }
    return r + T(n);
  }, `createCssStyles`),
  qo = m(
    (t, n) =>
      Li(
        Mi(`${t}{${n}}`),
        zi([
          m(function (n, r, i, a) {
            if (n.type === `rule` && Array.isArray(n.props)) {
              if (n.parent && n.parent.type === `@keyframes`) return;
              n.props = n.props.map((e) => (e.startsWith(t) ? e : `${t} ${e}`));
            } else
              n.type.startsWith(`@`) &&
                ([
                  `@media`,
                  `@supports`,
                  `@layer`,
                  `@scope`,
                  `@container`,
                  `@starting-style`,
                  `@keyframes`,
                ].includes(n.type) ||
                  (e.warn(`Removing unsupported at-rule ${n.type} from CSS`),
                  (n.type = ei)));
          }, `addNamespace`),
          Ri,
        ]),
      ),
    `compileCSS`,
  ),
  Jo = m((e, t, n, r) => {
    let i = Ko(e, n);
    return qo(
      r,
      ne(t, i, { ...e.themeVariables, theme: e.theme, look: e.look }, r),
    );
  }, `createUserStyles`),
  Yo = m((e = ``, t, n) => {
    let r = e;
    return (
      !n &&
        !t &&
        (r = r.replace(
          /marker-end="url\([\d+./:=?A-Za-z-]*?#/g,
          `marker-end="url(#`,
        )),
      (r = i(r)),
      (r = r.replace(/<br>/g, `<br/>`)),
      r
    );
  }, `cleanUpSvgCode`),
  Xo = m(
    (
      e = ``,
      t,
    ) => `<iframe style="width:${Fo};height:${t?.viewBox?.baseVal?.height ? t.viewBox.baseVal.height + `px` : Io};${Lo}" src="data:text/html;charset=UTF-8;base64,${Do(`<body style="${Ro}">${e}</body>`)}" sandbox="${zo}">
  ${Bo}
</iframe>`,
    `putIntoIFrame`,
  ),
  Zo = m((e, t, n, r, i) => {
    let a = e.append(`div`);
    (a.attr(`id`, n), r && a.attr(`style`, r));
    let o = a
      .append(`svg`)
      .attr(`id`, t)
      .attr(`width`, `100%`)
      .attr(`xmlns`, Mo);
    return (i && o.attr(`xmlns:xlink`, i), o.append(`g`), e);
  }, `appendDivSvgG`);
function Qo(e, t) {
  return e
    .append(`iframe`)
    .attr(`id`, t)
    .attr(`style`, `width: 100%; height: 100%;`)
    .attr(`sandbox`, ``);
}
m(Qo, `sandboxedIframe`);
var $o = m((e, t, n, r) => {
    (e.getElementById(t)?.remove(),
      e.getElementById(n)?.remove(),
      e.getElementById(r)?.remove());
  }, `removeExistingElements`),
  es = m(async function (t, r, i) {
    po();
    let a = Uo(r);
    r = a.code;
    let o = ae();
    (e.debug(o), r.length > (o?.maxTextSize ?? Oo) && (r = ko));
    let s = `#${t}`,
      c = `i` + t,
      l = `#` + c,
      u = `d` + t,
      d = `#` + u,
      f = m(() => {
        let e = n(g ? l : d).node();
        e && `remove` in e && e.remove();
      }, `removeTempElements`),
      p = n(document.body),
      g = o.securityLevel === Ao,
      _ = o.securityLevel === jo,
      v = o.fontFamily;
    if (i !== void 0) {
      if ((i && (i.innerHTML = ``), g)) {
        let e = Qo(n(i), c);
        ((p = n(e.nodes()[0].contentDocument.body)),
          (p.node().style.margin = `0`));
      } else p = n(i);
      Zo(p, t, u, `font-family: ${v}`, No);
    } else {
      if (($o(document, t, u, c), g)) {
        let e = Qo(n(document.body), c);
        ((p = n(e.nodes()[0].contentDocument.body)),
          (p.node().style.margin = `0`));
      } else p = n(`body`);
      Zo(p, t, u);
    }
    let y, b;
    try {
      y = await vo.fromText(r, { title: a.title });
    } catch (e) {
      if (o.suppressErrorRendering) throw (f(), e);
      ((y = await vo.fromText(`error`)), (b = e));
    }
    let x = p.select(d).node(),
      S = y.type,
      C = x.firstChild,
      w = C.firstChild,
      ee = y.renderer.getClasses?.(r, y),
      te = Jo(o, S, ee, s),
      ne = document.createElement(`style`);
    ((ne.innerHTML = te), C.insertBefore(ne, w));
    try {
      await y.renderer.draw(r, t, `11.16.0`, y);
    } catch (e) {
      throw (o.suppressErrorRendering ? f() : Ca.draw(r, t, `11.16.0`), e);
    }
    let re = p.select(`${d} svg`),
      ie = y.db.getAccTitle?.(),
      oe = y.db.getAccDescription?.();
    (rs(S, re, ie, oe),
      p.select(`[id="${t}"]`).selectAll(`foreignobject > *`).attr(`xmlns`, Po));
    let T = p.select(d).node().innerHTML;
    if (
      (e.debug(`config.arrowMarkerAbsolute`, o.arrowMarkerAbsolute),
      (T = Yo(T, g, se(o.arrowMarkerAbsolute))),
      g)
    ) {
      let e = p.select(d + ` svg`).node();
      T = Xo(T, e);
    } else
      _ ||
        (T = h.sanitize(T, {
          ADD_TAGS: Vo,
          ADD_ATTR: Ho,
          HTML_INTEGRATION_POINTS: { foreignobject: !0 },
        }));
    if ((bo(), b)) throw b;
    return (f(), { diagramType: S, svg: T, bindFunctions: y.db.bindFunctions });
  }, `render`);
function ts(e = {}) {
  let n = fe({}, e);
  (n?.fontFamily &&
    !n.themeVariables?.fontFamily &&
    ((n.themeVariables ||= {}), (n.themeVariables.fontFamily = n.fontFamily)),
    ee(n),
    n?.theme && n.theme in re
      ? (n.themeVariables = re[n.theme].getThemeVariables(n.themeVariables))
      : n &&
        (n.themeVariables = re.default.getThemeVariables(n.themeVariables)));
  let r = typeof n == `object` ? de(n) : _();
  (t(r.logLevel), po());
}
m(ts, `initialize`);
var ns = m((e, t = {}) => {
  let { code: n } = Eo(e);
  return vo.fromText(n, t);
}, `getDiagramFromText`);
function rs(e, t, n, r) {
  (go(t, e), _o(t, n, r, t.attr(`id`)));
}
m(rs, `addA11yInfo`);
var Q = Object.freeze({
  render: es,
  parse: Wo,
  getDiagramFromText: ns,
  initialize: ts,
  getConfig: ae,
  setConfig: te,
  getSiteConfig: _,
  updateSiteConfig: S,
  reset: m(() => {
    v();
  }, `reset`),
  globalReset: m(() => {
    v(he);
  }, `globalReset`),
  defaultConfig: he,
});
(t(ae().logLevel), v(ae()));
var is = m((t, n, r) => {
    (e.warn(t),
      o(t)
        ? (r && r(t.str, t.hash), n.push({ ...t, message: t.str, error: t }))
        : (r && r(t),
          t instanceof Error &&
            n.push({
              str: t.message,
              message: t.message,
              hash: t.name,
              error: t,
            })));
  }, `handleError`),
  as = m(async function (t = { querySelector: `.mermaid` }) {
    try {
      await os(t);
    } catch (n) {
      if (
        (o(n) && e.error(n.str),
        $.parseError && $.parseError(n),
        !t.suppressErrors)
      )
        throw (
          e.error(`Use the suppressErrors option to suppress these errors`),
          n
        );
    }
  }, `run`),
  os = m(async function (
    { postRenderCallback: t, querySelector: n, nodes: r } = {
      querySelector: `.mermaid`,
    },
  ) {
    let i = Q.getConfig();
    e.debug(`${t ? `` : `No `}Callback function found`);
    let a;
    if (r) a = r;
    else if (n) a = document.querySelectorAll(n);
    else throw Error(`Nodes and querySelector are both undefined`);
    (e.debug(`Found ${a.length} diagrams`),
      i?.startOnLoad !== void 0 &&
        (e.debug(`Start On Load: ` + i?.startOnLoad),
        Q.updateSiteConfig({ startOnLoad: i?.startOnLoad })));
    let o = new s.InitIDGenerator(i.deterministicIds, i.deterministicIDSeed),
      c,
      l = [];
    for (let n of Array.from(a)) {
      if (
        (e.info(`Rendering diagram: ` + n.id), n.getAttribute(`data-processed`))
      )
        continue;
      n.setAttribute(`data-processed`, `true`);
      let r = `mermaid-${o.next()}`;
      ((c = n.innerHTML),
        (c = ve(s.entityDecode(c))
          .trim()
          .replace(/<br\s*\/?>/gi, `<br/>`)));
      let i = s.detectInit(c);
      i && e.debug(`Detected early reinit: `, i);
      try {
        let { svg: e, bindFunctions: i } = await gs(r, c, n);
        ((n.innerHTML = e), t && (await t(r)), i && i(n));
      } catch (e) {
        is(e, l, $.parseError);
      }
    }
    if (l.length > 0) throw l[0];
  }, `runThrowsErrors`),
  ss = m(function (e) {
    Q.initialize(e);
  }, `initialize`),
  cs = m(async function (t, n, r) {
    (e.warn(`mermaid.init is deprecated. Please use run instead.`), t && ss(t));
    let i = { postRenderCallback: r, querySelector: `.mermaid` };
    (typeof n == `string`
      ? (i.querySelector = n)
      : n && (i.nodes = n instanceof HTMLElement ? [n] : n),
      await as(i));
  }, `init`),
  ls = m(async (e, { lazyLoad: t = !0 } = {}) => {
    (po(), x(...e), t === !1 && (await mo()));
  }, `registerExternalDiagrams`),
  us = m(function () {
    if ($.startOnLoad) {
      let { startOnLoad: t } = Q.getConfig();
      t && $.run().catch((t) => e.error(`Mermaid failed to initialize`, t));
    }
  }, `contentLoaded`);
typeof document < `u` && window.addEventListener(`load`, us, !1);
var ds = m(function (e) {
    $.parseError = e;
  }, `setParseErrorHandler`),
  fs = [],
  ps = !1,
  ms = m(async () => {
    if (!ps) {
      for (ps = !0; fs.length > 0; ) {
        let t = fs.shift();
        if (t)
          try {
            await t();
          } catch (t) {
            e.error(`Error executing queue`, t);
          }
      }
      ps = !1;
    }
  }, `executeQueue`),
  hs = m(
    async (t, n) =>
      new Promise((r, i) => {
        let a = m(
          () =>
            new Promise((a, o) => {
              Q.parse(t, n).then(
                (e) => {
                  (a(e), r(e));
                },
                (t) => {
                  (e.error(`Error parsing`, t), $.parseError?.(t), o(t), i(t));
                },
              );
            }),
          `performCall`,
        );
        (fs.push(a), ms().catch(i));
      }),
    `parse`,
  ),
  gs = m(
    (t, n, r) =>
      new Promise((i, a) => {
        let o = m(
          () =>
            new Promise((o, s) => {
              Q.render(t, n, r).then(
                (e) => {
                  (o(e), i(e));
                },
                (t) => {
                  (e.error(`Error parsing`, t), $.parseError?.(t), s(t), a(t));
                },
              );
            }),
          `performCall`,
        );
        (fs.push(o), ms().catch(a));
      }),
    `render`,
  ),
  $ = {
    startOnLoad: !0,
    mermaidAPI: Q,
    parse: hs,
    render: gs,
    init: cs,
    run: as,
    registerExternalDiagrams: ls,
    registerLayoutLoaders: je,
    initialize: ss,
    parseError: void 0,
    contentLoaded: us,
    setParseErrorHandler: ds,
    detectType: ue,
    registerIconPacks: _e,
    getRegisteredDiagramsMetadata: m(
      () => Object.keys(ce).map((e) => ({ id: e })),
      `getRegisteredDiagramsMetadata`,
    ),
  },
  _s = $;
/*! Check if previously processed */
/*!
 * Wait for document loaded before starting the execution
 */
export { Ee as a, _s as default, Me as i, $r as n, Ne as r, Qr as t };
//# sourceMappingURL=mermaid.core-2bb0614a5c95.js.map
