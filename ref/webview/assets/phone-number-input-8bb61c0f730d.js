import { n as e, o as t, t as n } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as r,
  Nin as i,
  Oin as a,
  Rin as o,
  cfn as s,
  eln as c,
  sfn as l,
} from "./app-shared-122c56612a72.js";
import {
  GD as u,
  HD as d,
  Yln as f,
  qln as p,
} from "./app-initial-69cd8dbddec5.js";
import { Hl as m, Ul as h, Wl as g } from "./app-primary-1a9a7a89414a.js";
import {
  i as _,
  n as v,
  r as y,
  t as b,
} from "./withMetadataArgument-52cb9379cde9.js";
import {
  B as x,
  L as S,
  R as C,
  c as w,
  l as T,
  n as E,
  s as D,
  t as O,
  z as k,
} from "./parsePhoneNumber-d60824298d64.js";
import {
  i as A,
  n as ee,
  r as te,
  t as ne,
} from "./formatIncompletePhoneNumber-64e801fcc109.js";
import { t as j } from "./prop-types-1ebacf647ac7.js";
function re(e) {
  return new S(e).getCountries();
}
function ie() {
  return (ie = e(() => {
    k();
  }))();
}
function ae() {
  return v(re, arguments);
}
function oe() {
  return (oe = e(() => {
    (b(), ie());
  }))();
}
function se() {
  return v(C, arguments);
}
function ce() {
  return (ce = e(() => {
    (b(), k());
  }))();
}
var le = n((e, t) => {
  (function () {
    var e = {}.hasOwnProperty;
    function n() {
      for (var e = ``, t = 0; t < arguments.length; t++) {
        var n = arguments[t];
        n && (e = i(e, r(n)));
      }
      return e;
    }
    function r(t) {
      if (typeof t == `string` || typeof t == `number`) return t;
      if (typeof t != `object`) return ``;
      if (Array.isArray(t)) return n.apply(null, t);
      if (
        t.toString !== Object.prototype.toString &&
        !t.toString.toString().includes(`[native code]`)
      )
        return t.toString();
      var r = ``;
      for (var a in t) e.call(t, a) && t[a] && (r = i(r, a));
      return r;
    }
    function i(e, t) {
      return t ? (e ? e + ` ` + t : e + t) : e;
    }
    t !== void 0 && t.exports
      ? ((n.default = n), (t.exports = n))
      : typeof define == `function` &&
          typeof define.amd == `object` &&
          define.amd
        ? define(`classnames`, [], function () {
            return n;
          })
        : (window.classNames = n);
  })();
});
function ue(e, t, n) {
  switch (n) {
    case `Backspace`:
      t > 0 && ((e = e.slice(0, t - 1) + e.slice(t)), t--);
      break;
    case `Delete`:
      e = e.slice(0, t) + e.slice(t + 1);
  }
  return { value: e, caret: t };
}
function de(e, t, n) {
  for (var r = {}, i = ``, a = 0, o = 0; o < e.length; ) {
    var s = n(e[o], i, r);
    (s !== void 0 &&
      ((i += s),
      t !== void 0 && (t === o ? (a = i.length - 1) : t > o && (a = i.length))),
      o++);
  }
  return (t === void 0 && (a = i.length), { value: i, caret: a });
}
function fe(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = pe(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function pe(e, t) {
  if (e) {
    if (typeof e == `string`) return me(e, t);
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`)
    )
      return Array.from(e);
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))
      return me(e, t);
  }
}
function me(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function he(e, t) {
  for (var n = 0, r = fe(t.split(``)), i; !(i = r()).done; )
    i.value === e && n++;
  return n;
}
function ge(e, t) {
  for (
    var n =
        arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : `x`,
      r = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : ` `,
      i = e.length,
      a = he(`(`, e) - he(`)`, e);
    a > 0 && i < t.length;

  )
    ((e += t[i].replace(n, r)), t[i] === `)` && a--, i++);
  return e;
}
function _e() {
  return (_e = e(() => {}))();
}
function ve(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = ye(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ye(e, t) {
  if (e) {
    if (typeof e == `string`) return be(e, t);
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`)
    )
      return Array.from(e);
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))
      return be(e, t);
  }
}
function be(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function xe(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : `x`,
    n = arguments.length > 2 ? arguments[2] : void 0;
  if (!e)
    return function (e) {
      return { text: e };
    };
  var r = he(t, e);
  return function (i) {
    if (!i) return { text: ``, template: e };
    for (var a = 0, o = ``, s = ve(e.split(``)), c; !(c = s()).done; ) {
      var l = c.value;
      if (l !== t) {
        o += l;
        continue;
      }
      if (((o += i[a]), a++, a === i.length && i.length < r)) break;
    }
    return (n && (o = ge(o, e)), { text: o, template: e });
  };
}
function Se() {
  return (Se = e(() => {
    _e();
  }))();
}
function Ce(e, t, n) {
  typeof n == `string` && (n = xe(n));
  var r = n(e) || {},
    i = r.text,
    a = r.template;
  if ((i === void 0 && (i = e), a)) {
    if (t === void 0) t = i.length;
    else {
      for (var o = 0, s = !1, c = -1; o < i.length && o < a.length; ) {
        if (i[o] !== a[o]) {
          if (t === 0) {
            ((s = !0), (t = o));
            break;
          }
          ((c = o), t--);
        }
        o++;
      }
      s || (t = c + 1);
    }
  }
  return { text: i, caret: t };
}
function we() {
  return (we = e(() => {
    Se();
  }))();
}
function Te(e) {
  return e.hasAttribute(`readonly`);
}
function Ee(e) {
  if (e.selectionStart !== e.selectionEnd)
    return { start: e.selectionStart, end: e.selectionEnd };
}
function De(e) {
  switch (e.keyCode) {
    case je.Backspace:
      return `Backspace`;
    case je.Delete:
      return `Delete`;
  }
}
function Oe(e) {
  return e.selectionStart;
}
function ke(e, t) {
  t !== void 0 &&
    (Ae()
      ? setTimeout(function () {
          return e.setSelectionRange(t, t);
        }, 0)
      : e.setSelectionRange(t, t));
}
function Ae() {
  if (typeof navigator < `u`) return Me.test(navigator.userAgent);
}
var je, Me;
function Ne() {
  return (Ne = e(() => {
    ((je = { Backspace: 8, Delete: 46 }), (Me = /Android/i));
  }))();
}
function Pe(e, t, n, r, i) {
  Le(t, n, r, void 0, i);
}
function Fe(e, t, n, r, i) {
  if (!Te(t)) {
    var a = De(e);
    switch (a) {
      case `Delete`:
      case `Backspace`:
        e.preventDefault();
        var o = Ee(t);
        return o ? (Ie(t, o), Le(t, n, r, void 0, i)) : Le(t, n, r, a, i);
    }
  }
}
function Ie(e, t) {
  var n = e.value;
  ((n = n.slice(0, t.start) + n.slice(t.end)), (e.value = n), ke(e, t.start));
}
function Le(e, t, n, r, i) {
  var a = de(e.value, Oe(e), t),
    o = a.value,
    s = a.caret;
  if (r) {
    var c = ue(o, s, r);
    ((o = c.value), (s = c.caret));
  }
  var l = Ce(o, s, n),
    u = l.text;
  ((s = l.caret), (e.value = u), ke(e, s), i && i(o));
}
function Re() {
  return (Re = e(() => {
    (we(), Ne());
  }))();
}
function ze(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function M(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? ze(Object(n), !0).forEach(function (t) {
          Be(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : ze(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Be(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function Ve(e, t) {
  if (e == null) return {};
  var n = He(e, t),
    r,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((r = a[i]),
        !(t.indexOf(r) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, r) &&
          (n[r] = e[r]));
  }
  return n;
}
function He(e, t) {
  if (e == null) return {};
  for (var n = {}, r = Object.keys(e), i, a = 0; a < r.length; a++)
    ((i = r[a]), !(t.indexOf(i) >= 0) && (n[i] = e[i]));
  return n;
}
function Ue(e) {
  var t = e.ref,
    n = e.parse,
    r = e.format,
    i = e.value,
    a = e.defaultValue,
    o = e.controlled,
    s = o === void 0 || o,
    c = e.onChange,
    l = e.onKeyDown,
    u = Ve(e, Ge),
    d = (0, N.useRef)(),
    f = (0, N.useCallback)(
      function (e) {
        ((d.current = e),
          t && (typeof t == `function` ? t(e) : (t.current = e)));
      },
      [t],
    ),
    p = (0, N.useCallback)(
      function (e) {
        return Pe(e, d.current, n, r, c);
      },
      [d, n, r, c],
    ),
    m = (0, N.useCallback)(
      function (e) {
        if ((l && l(e), !e.defaultPrevented)) return Fe(e, d.current, n, r, c);
      },
      [d, n, r, c, l],
    ),
    h = M(M({}, u), {}, { ref: f, onChange: p, onKeyDown: m });
  return s
    ? M(M({}, h), {}, { value: r(We(i) ? `` : i).text })
    : M(M({}, h), {}, { defaultValue: r(We(a) ? `` : a).text });
}
function We(e) {
  return e == null;
}
var N, Ge;
function Ke() {
  return (Ke = e(() => {
    ((N = s()),
      Re(),
      (Ge = [
        `ref`,
        `parse`,
        `format`,
        `value`,
        `defaultValue`,
        `controlled`,
        `onChange`,
        `onKeyDown`,
      ]));
  }))();
}
function qe(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function Je(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? qe(Object(n), !0).forEach(function (t) {
          Ye(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : qe(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Ye(e, t, n) {
  return (
    t in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function Xe(e, t) {
  if (e == null) return {};
  var n = Ze(e, t),
    r,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((r = a[i]),
        !(t.indexOf(r) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, r) &&
          (n[r] = e[r]));
  }
  return n;
}
function Ze(e, t) {
  if (e == null) return {};
  for (var n = {}, r = Object.keys(e), i, a = 0; a < r.length; a++)
    ((i = r[a]), !(t.indexOf(i) >= 0) && (n[i] = e[i]));
  return n;
}
function Qe(e, t) {
  var n = e.inputComponent,
    r = n === void 0 ? `input` : n,
    i = e.parse,
    a = e.format,
    o = e.value,
    s = e.defaultValue,
    c = e.onChange,
    l = e.controlled,
    u = e.onKeyDown,
    d = e.type,
    f = d === void 0 ? `text` : d,
    p = Xe(e, et),
    m = Ue(
      Je(
        {
          ref: t,
          parse: i,
          format: a,
          value: o,
          defaultValue: s,
          onChange: c,
          controlled: l,
          onKeyDown: u,
          type: f,
        },
        p,
      ),
    );
  return $e.createElement(r, m);
}
var $e, P, et, tt;
function nt() {
  return (nt = e(() => {
    (($e = t(s(), 1)),
      (P = t(j(), 1)),
      Ke(),
      (et = [
        `inputComponent`,
        `parse`,
        `format`,
        `value`,
        `defaultValue`,
        `onChange`,
        `controlled`,
        `onKeyDown`,
        `type`,
      ]),
      (Qe = $e.forwardRef(Qe)),
      (Qe.propTypes = {
        parse: P.default.func.isRequired,
        format: P.default.func.isRequired,
        inputComponent: P.default.elementType,
        type: P.default.string,
        value: P.default.string,
        defaultValue: P.default.string,
        onChange: P.default.func,
        controlled: P.default.bool,
        onKeyDown: P.default.func,
        onCut: P.default.func,
        onPaste: P.default.func,
      }),
      (tt = Qe));
  }))();
}
function rt(e) {
  var t = e.inputFormat,
    n = e.country,
    r = e.metadata;
  return t === `NATIONAL_PART_OF_INTERNATIONAL` ? `+${C(n, r)}` : ``;
}
function it(e, t) {
  return (t && ((e = e.slice(t.length)), e[0] === ` ` && (e = e.slice(1))), e);
}
function at() {
  return (at = e(() => {
    k();
  }))();
}
function ot(e, t, n) {
  if (!(n && n.ignoreRest))
    return T(e, t, function (e) {
      if (n)
        switch (e) {
          case `end`:
            n.ignoreRest = !0;
        }
    });
}
function st() {
  return (st = e(() => {
    D();
  }))();
}
function ct(e) {
  var t = e.onKeyDown,
    n = e.inputFormat;
  return (0, ut.useCallback)(
    function (e) {
      if (
        e.keyCode === dt &&
        n === `INTERNATIONAL` &&
        e.target instanceof HTMLInputElement &&
        lt(e.target) === ft.length
      ) {
        e.preventDefault();
        return;
      }
      t && t(e);
    },
    [t, n],
  );
}
function lt(e) {
  return e.selectionStart;
}
var ut, dt, ft;
function pt() {
  return (pt = e(() => {
    ((ut = s()), (dt = 8), (ft = `+`));
  }))();
}
function mt() {
  return (
    (mt = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    mt.apply(this, arguments)
  );
}
function ht(e, t) {
  if (e == null) return {};
  var n = gt(e, t),
    r,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((r = a[i]),
        !(t.indexOf(r) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, r) &&
          (n[r] = e[r]));
  }
  return n;
}
function gt(e, t) {
  if (e == null) return {};
  for (var n = {}, r = Object.keys(e), i, a = 0; a < r.length; a++)
    ((i = r[a]), !(t.indexOf(i) >= 0) && (n[i] = e[i]));
  return n;
}
function _t(e) {
  function t(t, n) {
    var r = t.onKeyDown,
      i = t.country,
      a = t.inputFormat,
      o = t.metadata,
      s = o === void 0 ? e : o;
    (t.international, t.withCountryCallingCode);
    var c = ht(t, yt),
      l = (0, vt.useCallback)(
        function (e) {
          var t = new te(i, s),
            n = rt({ inputFormat: a, country: i, metadata: s }),
            r = t.input(n + e),
            o = t.getTemplate();
          return (
            n && ((r = it(r, n)), (o &&= it(o, n))),
            { text: r, template: o }
          );
        },
        [i, s],
      ),
      u = ct({ onKeyDown: r, inputFormat: a });
    return vt.createElement(
      tt,
      mt({}, c, { ref: n, parse: ot, format: l, onKeyDown: u }),
    );
  }
  return (
    (t = vt.forwardRef(t)),
    (t.propTypes = {
      value: F.default.string.isRequired,
      onChange: F.default.func.isRequired,
      onKeyDown: F.default.func,
      country: F.default.string,
      inputFormat: F.default.oneOf([
        `INTERNATIONAL`,
        `NATIONAL_PART_OF_INTERNATIONAL`,
        `NATIONAL`,
        `INTERNATIONAL_OR_NATIONAL`,
      ]).isRequired,
      metadata: F.default.object,
    }),
    t
  );
}
var vt, F, yt, bt;
function xt() {
  return (xt = e(() => {
    ((vt = t(s(), 1)),
      (F = t(j(), 1)),
      nt(),
      A(),
      at(),
      st(),
      pt(),
      (yt = [
        `onKeyDown`,
        `country`,
        `inputFormat`,
        `metadata`,
        `international`,
        `withCountryCallingCode`,
      ]),
      (bt = _t()));
  }))();
}
function St() {
  return (
    (St = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    St.apply(this, arguments)
  );
}
function Ct(e, t) {
  if (e == null) return {};
  var n = wt(e, t),
    r,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((r = a[i]),
        !(t.indexOf(r) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, r) &&
          (n[r] = e[r]));
  }
  return n;
}
function wt(e, t) {
  if (e == null) return {};
  for (var n = {}, r = Object.keys(e), i, a = 0; a < r.length; a++)
    ((i = r[a]), !(t.indexOf(i) >= 0) && (n[i] = e[i]));
  return n;
}
function Tt(e) {
  function t(t, n) {
    var r = t.value,
      i = t.onChange,
      a = t.onKeyDown,
      o = t.country,
      s = t.inputFormat,
      c = t.metadata,
      l = c === void 0 ? e : c,
      u = t.inputComponent,
      d = u === void 0 ? `input` : u;
    (t.international, t.withCountryCallingCode);
    var f = Ct(t, Ot),
      p = rt({ inputFormat: s, country: o, metadata: l }),
      m = (0, Dt.useCallback)(
        function (e) {
          var t = w(e.target.value);
          (t === r &&
            Et(p, t, o, l).indexOf(e.target.value) === 0 &&
            (t = t.slice(0, -1)),
            i(t));
        },
        [p, r, i, o, l],
      ),
      h = ct({ onKeyDown: a, inputFormat: s });
    return Dt.createElement(
      d,
      St({}, f, { ref: n, value: Et(p, r, o, l), onChange: m, onKeyDown: h }),
    );
  }
  return (
    (t = Dt.forwardRef(t)),
    (t.propTypes = {
      value: I.default.string.isRequired,
      onChange: I.default.func.isRequired,
      onKeyDown: I.default.func,
      country: I.default.string,
      inputFormat: I.default.oneOf([
        `INTERNATIONAL`,
        `NATIONAL_PART_OF_INTERNATIONAL`,
        `NATIONAL`,
        `INTERNATIONAL_OR_NATIONAL`,
      ]).isRequired,
      metadata: I.default.object,
      inputComponent: I.default.elementType,
    }),
    t
  );
}
function Et(e, t, n, r) {
  return it(ne(e + t, n, r), e);
}
var Dt, I, Ot, kt;
function At() {
  return (At = e(() => {
    ((Dt = t(s(), 1)),
      (I = t(j(), 1)),
      D(),
      ee(),
      at(),
      pt(),
      (Ot = [
        `value`,
        `onChange`,
        `onKeyDown`,
        `country`,
        `inputFormat`,
        `metadata`,
        `inputComponent`,
        `international`,
        `withCountryCallingCode`,
      ]),
      (kt = Tt()));
  }))();
}
function jt(e) {
  return Mt(e[0]) + Mt(e[1]);
}
function Mt(e) {
  return String.fromCodePoint(127397 + e.toUpperCase().charCodeAt(0));
}
function Nt() {
  return (Nt = e(() => {}))();
}
function Pt(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = Ft(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ft(e, t) {
  if (e) {
    if (typeof e == `string`) return It(e, t);
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`)
    )
      return Array.from(e);
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))
      return It(e, t);
  }
}
function It(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function Lt() {
  return (
    (Lt = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Lt.apply(this, arguments)
  );
}
function Rt(e, t) {
  if (e == null) return {};
  var n = zt(e, t),
    r,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((r = a[i]),
        !(t.indexOf(r) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, r) &&
          (n[r] = e[r]));
  }
  return n;
}
function zt(e, t) {
  if (e == null) return {};
  for (var n = {}, r = Object.keys(e), i, a = 0; a < r.length; a++)
    ((i = r[a]), !(t.indexOf(i) >= 0) && (n[i] = e[i]));
  return n;
}
function Bt(e) {
  var t = e.value,
    n = e.onChange,
    r = e.options,
    i = e.disabled,
    a = e.readOnly,
    o = Rt(e, Kt),
    s = (0, L.useCallback)(
      function (e) {
        var t = e.target.value;
        n(t === `ZZ` ? void 0 : t);
      },
      [n],
    );
  return (
    (0, L.useMemo)(
      function () {
        return Ut(r, t);
      },
      [r, t],
    ),
    L.createElement(
      `select`,
      Lt({}, o, {
        disabled: i || a,
        readOnly: a,
        value: t || `ZZ`,
        onChange: s,
      }),
      r.map(function (e) {
        var t = e.value,
          n = e.label,
          r = e.divider;
        return L.createElement(
          `option`,
          {
            key: r ? `|` : t || `ZZ`,
            value: r ? `|` : t || `ZZ`,
            disabled: !!r,
            style: r ? Jt : void 0,
          },
          n,
        );
      }),
    )
  );
}
function Vt(e) {
  var t = e.value,
    n = e.options,
    r = e.className,
    i = e.iconComponent;
  e.getIconAspectRatio;
  var a = e.arrowComponent,
    o = a === void 0 ? Ht : a,
    s = e.unicodeFlags,
    c = Rt(e, qt),
    l = (0, L.useMemo)(
      function () {
        return Ut(n, t);
      },
      [n, t],
    );
  return L.createElement(
    `div`,
    { className: `PhoneInputCountry` },
    L.createElement(
      Bt,
      Lt({}, c, {
        value: t,
        options: n,
        className: (0, Gt.default)(`PhoneInputCountrySelect`, r),
      }),
    ),
    l &&
      (s && t
        ? L.createElement(
            `div`,
            { className: `PhoneInputCountryIconUnicode` },
            jt(t),
          )
        : L.createElement(i, {
            "aria-hidden": !0,
            country: t,
            label: l.label,
            aspectRatio: s ? 1 : void 0,
          })),
    L.createElement(o, null),
  );
}
function Ht() {
  return L.createElement(`div`, { className: `PhoneInputCountrySelectArrow` });
}
function Ut(e, t) {
  for (var n = Pt(e), r; !(r = n()).done; ) {
    var i = r.value;
    if (!i.divider && Wt(i.value, t)) return i;
  }
}
function Wt(e, t) {
  return e == null ? t == null : e === t;
}
var L, R, Gt, Kt, qt, Jt;
function Yt() {
  return (Yt = e(() => {
    ((L = t(s(), 1)),
      (R = t(j(), 1)),
      (Gt = t(le(), 1)),
      Nt(),
      (Kt = [`value`, `onChange`, `options`, `disabled`, `readOnly`]),
      (qt = [
        `value`,
        `options`,
        `className`,
        `iconComponent`,
        `getIconAspectRatio`,
        `arrowComponent`,
        `unicodeFlags`,
      ]),
      (Bt.propTypes = {
        value: R.default.string,
        onChange: R.default.func.isRequired,
        options: R.default.arrayOf(
          R.default.shape({
            value: R.default.string,
            label: R.default.string,
            divider: R.default.bool,
          }),
        ).isRequired,
        disabled: R.default.bool,
        readOnly: R.default.bool,
      }),
      (Jt = {
        fontSize: `1px`,
        backgroundColor: `currentColor`,
        color: `inherit`,
      }),
      (Vt.propTypes = {
        iconComponent: R.default.elementType,
        arrowComponent: R.default.elementType,
        unicodeFlags: R.default.bool,
      }));
  }))();
}
function Xt() {
  return (
    (Xt = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Xt.apply(this, arguments)
  );
}
function Zt(e, t) {
  if (e == null) return {};
  var n = Qt(e, t),
    r,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((r = a[i]),
        !(t.indexOf(r) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, r) &&
          (n[r] = e[r]));
  }
  return n;
}
function Qt(e, t) {
  if (e == null) return {};
  for (var n = {}, r = Object.keys(e), i, a = 0; a < r.length; a++)
    ((i = r[a]), !(t.indexOf(i) >= 0) && (n[i] = e[i]));
  return n;
}
function $t(e) {
  var t = e.country,
    n = e.countryName,
    r = e.flags,
    i = e.flagUrl,
    a = Zt(e, tn);
  return r && r[t]
    ? r[t]({ title: n })
    : en.createElement(
        `img`,
        Xt({}, a, {
          alt: n,
          role: n ? void 0 : `presentation`,
          src: i.replace(`{XX}`, t).replace(`{xx}`, t.toLowerCase()),
        }),
      );
}
var en, z, tn;
function nn() {
  return (nn = e(() => {
    ((en = t(s(), 1)),
      (z = t(j(), 1)),
      le(),
      (tn = [`country`, `countryName`, `flags`, `flagUrl`]),
      ($t.propTypes = {
        country: z.default.string.isRequired,
        countryName: z.default.string.isRequired,
        flags: z.default.objectOf(z.default.elementType),
        flagUrl: z.default.string.isRequired,
      }));
  }))();
}
function rn() {
  return (
    (rn = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    rn.apply(this, arguments)
  );
}
function an(e, t) {
  if (e == null) return {};
  var n = on(e, t),
    r,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((r = a[i]),
        !(t.indexOf(r) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, r) &&
          (n[r] = e[r]));
  }
  return n;
}
function on(e, t) {
  if (e == null) return {};
  for (var n = {}, r = Object.keys(e), i, a = 0; a < r.length; a++)
    ((i = r[a]), !(t.indexOf(i) >= 0) && (n[i] = e[i]));
  return n;
}
function sn(e) {
  var t = e.aspectRatio,
    n = an(e, un);
  return t === 1 ? B.createElement(ln, n) : B.createElement(cn, n);
}
function cn(e) {
  var t = e.title,
    n = an(e, dn);
  return B.createElement(
    `svg`,
    rn({}, n, { xmlns: `http://www.w3.org/2000/svg`, viewBox: `0 0 75 50` }),
    B.createElement(`title`, null, t),
    B.createElement(
      `g`,
      {
        className: `PhoneInputInternationalIconGlobe`,
        stroke: `currentColor`,
        fill: `none`,
        strokeWidth: `2`,
        strokeMiterlimit: `10`,
      },
      B.createElement(`path`, {
        strokeLinecap: `round`,
        d: `M47.2,36.1C48.1,36,49,36,50,36c7.4,0,14,1.7,18.5,4.3`,
      }),
      B.createElement(`path`, {
        d: `M68.6,9.6C64.2,12.3,57.5,14,50,14c-7.4,0-14-1.7-18.5-4.3`,
      }),
      B.createElement(`line`, { x1: `26`, y1: `25`, x2: `74`, y2: `25` }),
      B.createElement(`line`, { x1: `50`, y1: `1`, x2: `50`, y2: `49` }),
      B.createElement(`path`, {
        strokeLinecap: `round`,
        d: `M46.3,48.7c1.2,0.2,2.5,0.3,3.7,0.3c13.3,0,24-10.7,24-24S63.3,1,50,1S26,11.7,26,25c0,2,0.3,3.9,0.7,5.8`,
      }),
      B.createElement(`path`, {
        strokeLinecap: `round`,
        d: `M46.8,48.2c1,0.6,2.1,0.8,3.2,0.8c6.6,0,12-10.7,12-24S56.6,1,50,1S38,11.7,38,25c0,1.4,0.1,2.7,0.2,4c0,0.1,0,0.2,0,0.2`,
      }),
    ),
    B.createElement(`path`, {
      className: `PhoneInputInternationalIconPhone`,
      stroke: `none`,
      fill: `currentColor`,
      d: `M12.4,17.9c2.9-2.9,5.4-4.8,0.3-11.2S4.1,5.2,1.3,8.1C-2,11.4,1.1,23.5,13.1,35.6s24.3,15.2,27.5,11.9c2.8-2.8,7.8-6.3,1.4-11.5s-8.3-2.6-11.2,0.3c-2,2-7.2-2.2-11.7-6.7S10.4,19.9,12.4,17.9z`,
    }),
  );
}
function ln(e) {
  var t = e.title,
    n = an(e, fn);
  return B.createElement(
    `svg`,
    rn({}, n, { xmlns: `http://www.w3.org/2000/svg`, viewBox: `0 0 50 50` }),
    B.createElement(`title`, null, t),
    B.createElement(
      `g`,
      {
        className: `PhoneInputInternationalIconGlobe`,
        stroke: `currentColor`,
        fill: `none`,
        strokeWidth: `2`,
        strokeLinecap: `round`,
      },
      B.createElement(`path`, { d: `M8.45,13A21.44,21.44,0,1,1,37.08,41.56` }),
      B.createElement(`path`, {
        d: `M19.36,35.47a36.9,36.9,0,0,1-2.28-13.24C17.08,10.39,21.88.85,27.8.85s10.72,9.54,10.72,21.38c0,6.48-1.44,12.28-3.71,16.21`,
      }),
      B.createElement(`path`, {
        d: `M17.41,33.4A39,39,0,0,1,27.8,32.06c6.62,0,12.55,1.5,16.48,3.86`,
      }),
      B.createElement(`path`, {
        d: `M44.29,8.53c-3.93,2.37-9.86,3.88-16.49,3.88S15.25,10.9,11.31,8.54`,
      }),
      B.createElement(`line`, {
        x1: `27.8`,
        y1: `0.85`,
        x2: `27.8`,
        y2: `34.61`,
      }),
      B.createElement(`line`, {
        x1: `15.2`,
        y1: `22.23`,
        x2: `49.15`,
        y2: `22.23`,
      }),
    ),
    B.createElement(`path`, {
      className: `PhoneInputInternationalIconPhone`,
      stroke: `transparent`,
      fill: `currentColor`,
      d: `M9.42,26.64c2.22-2.22,4.15-3.59.22-8.49S3.08,17,.93,19.17c-2.49,2.48-.13,11.74,9,20.89s18.41,11.5,20.89,9c2.15-2.15,5.91-4.77,1-8.71s-6.27-2-8.49.22c-1.55,1.55-5.48-1.69-8.86-5.08S7.87,28.19,9.42,26.64Z`,
    }),
  );
}
var B, V, un, dn, fn;
function pn() {
  return (pn = e(() => {
    ((B = t(s(), 1)),
      (V = t(j(), 1)),
      (un = [`aspectRatio`]),
      (dn = [`title`]),
      (fn = [`title`]),
      (sn.propTypes = {
        title: V.default.string.isRequired,
        aspectRatio: V.default.number,
      }),
      (cn.propTypes = { title: V.default.string.isRequired }),
      (ln.propTypes = { title: V.default.string.isRequired }));
  }))();
}
function mn(e) {
  if (e.length < 2 || e[0] !== `+`) return !1;
  for (var t = 1; t < e.length; ) {
    var n = e.charCodeAt(t);
    if (!(n >= 48 && n <= 57)) return !1;
    t++;
  }
  return !0;
}
function hn(e) {
  mn(e) ||
    console.error(
      "[react-phone-number-input] Expected the initial `value` to be a E.164 phone number. Got",
      e,
    );
}
function gn() {
  return (gn = e(() => {}))();
}
function _n(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = vn(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function vn(e, t) {
  if (e) {
    if (typeof e == `string`) return yn(e, t);
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`)
    )
      return Array.from(e);
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))
      return yn(e, t);
  }
}
function yn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function bn(e, t) {
  if (!t) return e;
  for (
    var n = [],
      r = [],
      i = n,
      a = function () {
        var t = s.value;
        if (t === `|`) i.push({ divider: !0 });
        else if (t === `...` || t === `…`) i = r;
        else {
          var n = t === `🌐` ? void 0 : t,
            a = e.indexOf(
              e.filter(function (e) {
                return e.value === n;
              })[0],
            ),
            o = e[a];
          (e.splice(a, 1), i.push(o));
        }
      },
      o = _n(t),
      s;
    !(s = o()).done;

  )
    a();
  return n.concat(e).concat(r);
}
function xn(e, t) {
  if (
    e &&
    ((e = e.filter(function (e) {
      switch (e) {
        case `🌐`:
        case `|`:
        case `...`:
        case `…`:
          return !0;
        default:
          return Sn(e, t);
      }
    })),
    e.length > 0)
  )
    return e;
}
function Sn(e, t) {
  return x(e, t) ? !0 : (console.error(`Country not found: ${e}`), !1);
}
function Cn(e, t) {
  return (
    e &&
      ((e = e.filter(function (e) {
        return Sn(e, t);
      })),
      e.length === 0 && (e = void 0)),
    e
  );
}
function wn() {
  return (wn = e(() => {
    (k(), ie());
  }))();
}
function Tn() {
  return (
    (Tn = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Tn.apply(this, arguments)
  );
}
function En(e, t) {
  if (e == null) return {};
  var n = Dn(e, t),
    r,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((r = a[i]),
        !(t.indexOf(r) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, r) &&
          (n[r] = e[r]));
  }
  return n;
}
function Dn(e, t) {
  if (e == null) return {};
  for (var n = {}, r = Object.keys(e), i, a = 0; a < r.length; a++)
    ((i = r[a]), !(t.indexOf(i) >= 0) && (n[i] = e[i]));
  return n;
}
function On(e) {
  var t = e.flags,
    n = e.flagUrl,
    r = e.flagComponent,
    i = e.internationalIcon;
  function a(e) {
    var a = e.country,
      o = e.label,
      s = e.aspectRatio,
      c = En(e, Mn),
      l = i === sn ? s : void 0;
    return kn.createElement(
      `div`,
      Tn({}, c, {
        className: (0, jn.default)(`PhoneInputCountryIcon`, {
          "PhoneInputCountryIcon--square": l === 1,
          "PhoneInputCountryIcon--border": a,
        }),
      }),
      a
        ? kn.createElement(r, {
            country: a,
            countryName: o,
            flags: t,
            flagUrl: n,
            className: `PhoneInputCountryIconImg`,
          })
        : kn.createElement(i, {
            title: o,
            aspectRatio: l,
            className: `PhoneInputCountryIconImg`,
          }),
    );
  }
  return (
    (a.propTypes = {
      country: An.default.string,
      label: An.default.string.isRequired,
      aspectRatio: An.default.number,
    }),
    a
  );
}
var kn, An, jn, Mn;
function Nn() {
  return (Nn = e(() => {
    ((kn = t(s(), 1)),
      (An = t(j(), 1)),
      (jn = t(le(), 1)),
      pn(),
      nn(),
      (Mn = [`country`, `label`, `aspectRatio`]),
      On({
        flagUrl: `https://purecatamphetamine.github.io/country-flag-icons/3x2/{XX}.svg`,
        flagComponent: $t,
        internationalIcon: sn,
      }));
  }))();
}
function Pn(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = Fn(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Fn(e, t) {
  if (e) {
    if (typeof e == `string`) return In(e, t);
    var n = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`)
    )
      return Array.from(e);
    if (n === `Arguments` || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))
      return In(e, t);
  }
}
function In(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function Ln(e, t) {
  for (var n = Pn(e), r; !(r = n()).done; ) {
    var i = r.value;
    i && Rn(i, t);
  }
}
function Rn(e, t) {
  typeof e == `function` ? e(t) : (e.current = t);
}
function zn() {
  return (zn = e(() => {
    s();
  }))();
}
var H, Bn, Vn;
function Hn() {
  return (Hn = e(() => {
    ((H = t(j(), 1)),
      (Bn = H.default.shape({
        country_calling_codes: H.default.object.isRequired,
        countries: H.default.object.isRequired,
      })),
      (Vn = H.default.objectOf(H.default.string)));
  }))();
}
function U(e, t) {
  return `+` + C(e, t);
}
function Un() {
  return (Un = e(() => {
    k();
  }))();
}
function Wn(e) {
  var t = e.value,
    n = e.phoneNumber,
    r = e.defaultCountry,
    i = e.getAnyCountry,
    a = e.countries,
    o = e.required,
    s = e.metadata,
    c;
  return (
    n && n.country ? (c = n.country) : r && (!t || G(t, r, s)) && (c = r),
    a && a.indexOf(c) < 0 && (c = void 0),
    !c && o && a && a.length > 0 && (c = i()),
    c
  );
}
function Gn(e) {
  var t = e.countries,
    n = e.countryNames,
    r = e.addInternationalOption,
    i = e.compareStringsLocales,
    a = e.compareStrings;
  a ||= tr;
  var o = t.map(function (e) {
    return { value: e, label: n[e] || e };
  });
  return (
    o.sort(function (e, t) {
      return a(e.label, t.label, i);
    }),
    r && o.unshift({ label: n.ZZ }),
    o
  );
}
function Kn(e, t) {
  return E(e || ``, t);
}
function qn(e) {
  return e.formatNational().replace(/\D/g, ``);
}
function Jn(e, t) {
  var n = t.prevCountry,
    r = t.newCountry,
    i = t.metadata,
    a = t.useNationalFormat;
  if (n === r) return e;
  if (!e) return a ? `` : r ? U(r, i) : ``;
  if (r) {
    if (e[0] === `+`) {
      if (a) return e.indexOf(`+` + C(r, i)) === 0 ? nr(e, r, i) : ``;
      if (n) {
        var o = U(r, i);
        return e.indexOf(o) === 0 ? e : o;
      }
      var s = U(r, i);
      return e.indexOf(s) === 0 ? e : s;
    }
  } else if (e[0] !== `+`) return W(e, n, i) || ``;
  return e;
}
function W(e, t, n) {
  if (e) {
    if (e[0] === `+`) {
      if (e === `+`) return;
      var r = new te(t, n);
      return (r.input(e), r.getNumberValue());
    }
    if (t) {
      var i = rr(e, t, n);
      return `+${C(t, n)}${i || ``}`;
    }
  }
}
function Yn(e, t, n) {
  var r = rr(e, t, n);
  if (r) {
    var i = r.length - Xn(t, n);
    if (i > 0) return e.slice(0, e.length - i);
  }
  return e;
}
function Xn(e, t) {
  return (
    (t = new S(t)),
    t.selectNumberingPlan(e),
    t.numberingPlan.possibleLengths()[
      t.numberingPlan.possibleLengths().length - 1
    ]
  );
}
function Zn(e, t) {
  var n = t.country,
    r = t.countries,
    i = t.defaultCountry,
    a = t.latestCountrySelectedByUser,
    o = t.required,
    s = t.metadata;
  if (e === `+`) return n;
  var c = er(e, s);
  if (c) return !r || r.indexOf(c) >= 0 ? c : void 0;
  if (n) {
    if (G(e, n, s)) {
      if (a && G(e, a, s)) return a;
      if (i && G(e, i, s)) return i;
      if (!o) return;
    } else if (!o) return;
  }
  return n;
}
function Qn(e, t) {
  var n = t.prevPhoneDigits,
    r = t.country,
    i = t.defaultCountry,
    a = t.latestCountrySelectedByUser,
    o = t.countryRequired,
    s = t.getAnyCountry,
    c = t.countries,
    l = t.international,
    u = t.limitMaxLength,
    d = t.countryCallingCodeEditable,
    f = t.metadata;
  if (l && d === !1 && r) {
    var p = U(r, f);
    if (e.indexOf(p) !== 0) {
      var m;
      return (
        e && e[0] !== `+` ? ((e = p + e), (m = W(e, r, f))) : (e = p),
        { phoneDigits: e, value: m, country: r }
      );
    }
  }
  (l === !1 && r && e && e[0] === `+` && (e = $n(e, r, f)),
    e && r && u && (e = Yn(e, r, f)),
    e && e[0] !== `+` && (!r || l) && (e = `+` + e),
    !e && n && n[0] === `+` && (r = l ? void 0 : i),
    e === `+` && n && n[0] === `+` && n.length > 1 && (r = void 0));
  var h;
  return (
    e &&
      (h =
        e[0] === `+` && (e === `+` || (r && U(r, f).indexOf(e) === 0))
          ? void 0
          : W(e, r, f)),
    h &&
      ((r = Zn(h, {
        country: r,
        countries: c,
        defaultCountry: i,
        latestCountrySelectedByUser: a,
        required: !1,
        metadata: f,
      })),
      l === !1 &&
        r &&
        e &&
        e[0] === `+` &&
        ((e = $n(e, r, f)), (h = W(e, r, f)))),
    !r && o && (r = i || s()),
    { phoneDigits: e, country: r, value: h }
  );
}
function $n(e, t, n) {
  if (e.indexOf(U(t, n)) === 0) {
    var r = new te(t, n);
    r.input(e);
    var i = r.getNumber();
    return i ? i.formatNational().replace(/\D/g, ``) : ``;
  }
  return e.replace(/\D/g, ``);
}
function er(e, t) {
  var n = new te(null, t);
  return (n.input(e), n.getCountry());
}
function tr(e, t, n) {
  return String.prototype.localeCompare
    ? e.localeCompare(t, n)
    : e < t
      ? -1
      : +(e > t);
}
function nr(e, t, n) {
  if (t) {
    var r = `+` + C(t, n);
    if (e.length < r.length) {
      if (r.indexOf(e) === 0) return ``;
    } else if (e.indexOf(r) === 0) return e.slice(r.length);
  }
  for (var i = 0, a = Object.keys(n.country_calling_codes); i < a.length; i++) {
    var o = a[i];
    if (e.indexOf(o) === 1) return e.slice(1 + o.length);
  }
  return ``;
}
function rr(e, t, n) {
  var r = new te(t, n);
  r.input(e);
  var i = r.getNumber();
  return i && i.nationalNumber;
}
function G(e, t, n) {
  for (var r = U(t, n), i = 0; i < e.length && i < r.length; ) {
    if (e[i] !== r[i]) return !1;
    i++;
  }
  return !0;
}
function ir(e) {
  var t = e.value,
    n = e.phoneNumber,
    r = e.defaultCountry,
    i = e.international,
    a = e.useNationalFormat,
    o = e.metadata;
  return (i === !1 || a) && n && n.country ? qn(n) : !t && i && r ? U(r, o) : t;
}
function ar() {
  return (ar = e(() => {
    (O(), k(), A(), Un());
  }))();
}
function K(e) {
  "@babel/helpers - typeof";
  return (
    (K =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    K(e)
  );
}
function or(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function sr(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? or(Object(n), !0).forEach(function (t) {
          cr(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : or(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function cr(e, t, n) {
  return (
    (t = lr(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function lr(e) {
  var t = ur(e, `string`);
  return K(t) == `symbol` ? t : t + ``;
}
function ur(e, t) {
  if (K(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (K(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function dr(e, t, n) {
  var r = e.metadata,
    i = e.countries,
    a = e.defaultCountry,
    o = e.value,
    s = e.reset,
    c = e.international,
    l = e.displayInitialValueAsLocalNumber,
    u = e.initialValueFormat,
    d = t.defaultCountry,
    f = t.value,
    p = t.reset;
  n.country;
  var m = n.value,
    h = n.hasUserSelectedACountry,
    g = n.latestCountrySelectedByUser,
    _ = function (e) {
      return ir(
        sr(
          sr({}, e),
          {},
          {
            international: c,
            useNationalFormat: l || u === `national`,
            metadata: r,
          },
        ),
      );
    };
  if (s !== p)
    return {
      phoneDigits: _({ value: void 0, defaultCountry: a }),
      value: void 0,
      country: a,
      latestCountrySelectedByUser: void 0,
      hasUserSelectedACountry: void 0,
    };
  if (a !== d) {
    var v = !a || Sn(a, r),
      y = !m || (c && m === _({ value: void 0, defaultCountry: d }));
    if (!h && v && !o && y)
      return {
        country: a,
        phoneDigits: _({ value: void 0, defaultCountry: a }),
        value: void 0,
      };
  }
  if (!fr(o, f) && !fr(o, m)) {
    var b, x;
    if (o) {
      (o && hn(o), (b = Kn(o, r)));
      var S = Cn(i, r);
      b && b.country
        ? (!S || S.indexOf(b.country) >= 0) && (x = b.country)
        : ((x = Zn(o, { country: void 0, countries: S, metadata: r })),
          x || (a && o.indexOf(U(a, r)) === 0 && (x = a)));
    }
    var C;
    return (
      o
        ? g &&
          ((x ? g === x : G(o, g, r))
            ? (x ||= g)
            : (C = { latestCountrySelectedByUser: void 0 }))
        : (C = {
            latestCountrySelectedByUser: void 0,
            hasUserSelectedACountry: void 0,
          }),
      sr(
        sr({}, C),
        {},
        {
          phoneDigits: _({ phoneNumber: b, value: o, defaultCountry: a }),
          value: o,
          country: o ? x : a,
        },
      )
    );
  }
}
function fr(e, t) {
  return (e === null && (e = void 0), t === null && (t = void 0), e === t);
}
function pr() {
  return (pr = e(() => {
    (ar(), gn(), Un(), wn());
  }))();
}
function q(e) {
  "@babel/helpers - typeof";
  return (
    (q =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    q(e)
  );
}
function mr(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function hr(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? mr(Object(n), !0).forEach(function (t) {
          Y(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : mr(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function J() {
  return (
    (J = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    J.apply(this, arguments)
  );
}
function gr(e, t) {
  if (e == null) return {};
  var n = _r(e, t),
    r,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((r = a[i]),
        !(t.indexOf(r) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, r) &&
          (n[r] = e[r]));
  }
  return n;
}
function _r(e, t) {
  if (e == null) return {};
  for (var n = {}, r = Object.keys(e), i, a = 0; a < r.length; a++)
    ((i = r[a]), !(t.indexOf(i) >= 0) && (n[i] = e[i]));
  return n;
}
function vr(e, t) {
  if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`);
}
function yr(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    ((r.enumerable = r.enumerable || !1),
      (r.configurable = !0),
      `value` in r && (r.writable = !0),
      Object.defineProperty(e, Or(r.key), r));
  }
}
function br(e, t, n) {
  return (
    t && yr(e.prototype, t),
    n && yr(e, n),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function xr(e, t, n) {
  return (
    (t = Tr(t)),
    Sr(
      e,
      wr() ? Reflect.construct(t, n || [], Tr(e).constructor) : t.apply(e, n),
    )
  );
}
function Sr(e, t) {
  if (t && (q(t) === `object` || typeof t == `function`)) return t;
  if (t !== void 0)
    throw TypeError(`Derived constructors may only return object or undefined`);
  return Cr(e);
}
function Cr(e) {
  if (e === void 0)
    throw ReferenceError(
      `this hasn't been initialised - super() hasn't been called`,
    );
  return e;
}
function wr() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (wr = function () {
    return !!e;
  })();
}
function Tr(e) {
  return (
    (Tr = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (e) {
          return e.__proto__ || Object.getPrototypeOf(e);
        }),
    Tr(e)
  );
}
function Er(e, t) {
  if (typeof t != `function` && t !== null)
    throw TypeError(`Super expression must either be null or a function`);
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && Dr(e, t));
}
function Dr(e, t) {
  return (
    (Dr = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (e, t) {
          return ((e.__proto__ = t), e);
        }),
    Dr(e, t)
  );
}
function Y(e, t, n) {
  return (
    (t = Or(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function Or(e) {
  var t = kr(e, `string`);
  return q(t) == `symbol` ? t : t + ``;
}
function kr(e, t) {
  if (q(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (q(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Ar(e) {
  for (var t in ((e = hr({}, e)), Ir)) e[t] === void 0 && (e[t] = Ir[t]);
  return e;
}
function jr(e, t) {
  if (e.length !== t.length) return !1;
  for (var n = 0; n < e.length; ) {
    if (e[n] !== t[n]) return !1;
    n++;
  }
  return !0;
}
var X, Z, Mr, Nr, Pr, Fr, Ir;
function Lr() {
  return (Lr = e(() => {
    ((X = t(s(), 1)),
      (Z = t(j(), 1)),
      (Mr = t(le(), 1)),
      xt(),
      At(),
      Yt(),
      nn(),
      pn(),
      gn(),
      wn(),
      Nn(),
      zn(),
      Hn(),
      ar(),
      pr(),
      (Nr =
        `name.disabled.readOnly.autoComplete.style.className.inputRef.inputComponent.numberInputProps.smartCaret.countrySelectComponent.countrySelectProps.containerComponent.containerComponentProps.defaultCountry.countries.countryOptionsOrder.labels.flags.flagComponent.flagUrl.addInternationalOption.internationalIcon.displayInitialValueAsLocalNumber.initialValueFormat.onCountryChange.limitMaxLength.countryCallingCodeEditable.focusInputOnCountrySelection.reset.metadata.international.locales`.split(
          `.`,
        )),
      (Pr = (function (e) {
        function t(e) {
          var n;
          (vr(this, t),
            (n = xr(this, t, [e])),
            Y(n, `setInputRef`, function (e) {
              Ln([n.props.inputRef, n.inputRef], e);
            }),
            Y(n, `isCountrySupportedWithError`, function (e) {
              var t = n.props.metadata;
              return Sn(e, t);
            }),
            Y(n, `onCountryChange`, function (e) {
              var t = n.props,
                r = t.international,
                i = t.metadata,
                a = t.onChange,
                o = t.focusInputOnCountrySelection,
                s = n.state,
                c = s.phoneDigits,
                l = s.country,
                u = Jn(c, {
                  prevCountry: l,
                  newCountry: e,
                  metadata: i,
                  useNationalFormat: !r,
                }),
                d = W(u, e, i);
              (o && n.inputRef.current.focus(),
                n.setState(
                  {
                    country: e,
                    latestCountrySelectedByUser: e,
                    hasUserSelectedACountry: !0,
                    phoneDigits: u,
                    value: d,
                  },
                  function () {
                    a(d);
                  },
                ));
            }),
            Y(n, `onChange`, function (e) {
              var t = n.props,
                r = t.defaultCountry,
                i = t.onChange,
                a = t.addInternationalOption,
                o = t.international,
                s = t.limitMaxLength,
                c = t.countryCallingCodeEditable,
                l = t.metadata,
                u = n.state,
                d = u.countries,
                f = u.phoneDigits,
                p = u.country,
                m = u.latestCountrySelectedByUser,
                h = Qn(e, {
                  prevPhoneDigits: f,
                  country: p,
                  countryRequired: !a,
                  defaultCountry: r,
                  latestCountrySelectedByUser: m,
                  getAnyCountry: function () {
                    return n.getFirstSupportedCountry({ countries: d });
                  },
                  countries: d,
                  international: o,
                  limitMaxLength: s,
                  countryCallingCodeEditable: c,
                  metadata: l,
                }),
                g = h.phoneDigits,
                _ = h.country,
                v = h.value,
                y = { phoneDigits: g, value: v, country: _ };
              (m &&
                v &&
                !G(v, m, l) &&
                (y.latestCountrySelectedByUser = void 0),
                c === !1 &&
                  !v &&
                  g === n.state.phoneDigits &&
                  (y.forceRerender = {}),
                n.setState(y, function () {
                  return i(v);
                }));
            }),
            Y(n, `_onFocus`, function () {
              return n.setState({ isFocused: !0 });
            }),
            Y(n, `_onBlur`, function () {
              return n.setState({ isFocused: !1 });
            }),
            Y(n, `onFocus`, function (e) {
              n._onFocus();
              var t = n.props.onFocus;
              t && t(e);
            }),
            Y(n, `onBlur`, function (e) {
              var t = n.props.onBlur;
              (n._onBlur(), t && t(e));
            }),
            Y(n, `onCountryFocus`, function (e) {
              n._onFocus();
              var t = n.props.countrySelectProps;
              if (t) {
                var r = t.onFocus;
                r && r(e);
              }
            }),
            Y(n, `onCountryBlur`, function (e) {
              n._onBlur();
              var t = n.props.countrySelectProps;
              if (t) {
                var r = t.onBlur;
                r && r(e);
              }
            }),
            (n.inputRef = X.createRef()));
          var r = n.props,
            i = r.value;
          r.labels;
          var a = r.international,
            o = r.addInternationalOption,
            s = r.displayInitialValueAsLocalNumber,
            c = r.initialValueFormat,
            l = r.metadata,
            u = n.props,
            d = u.defaultCountry,
            f = u.countries;
          (d && (n.isCountrySupportedWithError(d) || (d = void 0)),
            i && hn(i),
            (f = Cn(f, l)));
          var p = Kn(i, l);
          n.CountryIcon = On(n.props);
          var m = Wn({
            value: i,
            phoneNumber: p,
            defaultCountry: d,
            required: !o,
            countries: f || re(l),
            getAnyCountry: function () {
              return n.getFirstSupportedCountry({ countries: f });
            },
            metadata: l,
          });
          return (
            (n.state = {
              props: n.props,
              country: m,
              countries: f,
              phoneDigits: ir({
                value: i,
                phoneNumber: p,
                defaultCountry: d,
                international: a,
                useNationalFormat: s || c === `national`,
                metadata: l,
              }),
              value: i,
            }),
            n
          );
        }
        return (
          Er(t, e),
          br(
            t,
            [
              {
                key: `componentDidMount`,
                value: function () {
                  var e = this.props.onCountryChange,
                    t = this.props.defaultCountry,
                    n = this.state.country;
                  e &&
                    (t && (this.isCountrySupportedWithError(t) || (t = void 0)),
                    n !== t && e(n));
                },
              },
              {
                key: `componentDidUpdate`,
                value: function (e, t) {
                  var n = this.props.onCountryChange,
                    r = this.state.country;
                  n && r !== t.country && n(r);
                },
              },
              {
                key: `getCountrySelectOptions`,
                value: function (e) {
                  var t = e.countries,
                    n = this.props,
                    r = n.international,
                    i = n.countryCallingCodeEditable,
                    a = n.countryOptionsOrder,
                    o = n.addInternationalOption,
                    s = n.labels,
                    c = n.locales,
                    l = n.metadata;
                  return this.useMemoCountrySelectOptions(
                    function () {
                      return bn(
                        Gn({
                          countries: t || re(l),
                          countryNames: s,
                          addInternationalOption: r && i === !1 ? !1 : o,
                          compareStringsLocales: c,
                        }),
                        xn(a, l),
                      );
                    },
                    [t, a, o, s, l],
                  );
                },
              },
              {
                key: `useMemoCountrySelectOptions`,
                value: function (e, t) {
                  return (
                    (!this.countrySelectOptionsMemoDependencies ||
                      !jr(t, this.countrySelectOptionsMemoDependencies)) &&
                      ((this.countrySelectOptionsMemo = e()),
                      (this.countrySelectOptionsMemoDependencies = t)),
                    this.countrySelectOptionsMemo
                  );
                },
              },
              {
                key: `getFirstSupportedCountry`,
                value: function (e) {
                  var t = e.countries;
                  return this.getCountrySelectOptions({ countries: t })[0]
                    .value;
                },
              },
              {
                key: `render`,
                value: function () {
                  var e = this.props,
                    t = e.name,
                    n = e.disabled,
                    r = e.readOnly,
                    i = e.autoComplete,
                    a = e.style,
                    o = e.className;
                  e.inputRef;
                  var s = e.inputComponent,
                    c = e.numberInputProps,
                    l = e.smartCaret,
                    u = e.countrySelectComponent,
                    d = e.countrySelectProps,
                    f = e.containerComponent,
                    p = e.containerComponentProps;
                  (e.defaultCountry, e.countries, e.countryOptionsOrder);
                  var m = e.labels;
                  (e.flags,
                    e.flagComponent,
                    e.flagUrl,
                    e.addInternationalOption,
                    e.internationalIcon,
                    e.displayInitialValueAsLocalNumber,
                    e.initialValueFormat,
                    e.onCountryChange,
                    e.limitMaxLength,
                    e.countryCallingCodeEditable,
                    e.focusInputOnCountrySelection,
                    e.reset);
                  var h = e.metadata,
                    g = e.international;
                  e.locales;
                  var _ = gr(e, Nr),
                    v = this.state,
                    y = v.country,
                    b = v.countries,
                    x = v.phoneDigits,
                    S = v.isFocused,
                    C = l ? bt : kt,
                    w = this.getCountrySelectOptions({ countries: b });
                  return X.createElement(
                    f,
                    J(
                      {
                        style: a,
                        className: (0, Mr.default)(o, `PhoneInput`, {
                          "PhoneInput--focus": S,
                          "PhoneInput--disabled": n,
                          "PhoneInput--readOnly": r,
                        }),
                      },
                      p,
                    ),
                    X.createElement(
                      u,
                      J(
                        {
                          name: t ? `${t}Country` : void 0,
                          "aria-label": m.country,
                        },
                        d,
                        {
                          value: y,
                          options: w,
                          onChange: this.onCountryChange,
                          onFocus: this.onCountryFocus,
                          onBlur: this.onCountryBlur,
                          disabled: n || (d && d.disabled),
                          readOnly: r || (d && d.readOnly),
                          iconComponent: this.CountryIcon,
                        },
                      ),
                    ),
                    X.createElement(
                      C,
                      J(
                        { ref: this.setInputRef, type: `tel`, autoComplete: i },
                        c,
                        _,
                        {
                          inputFormat:
                            g === !0
                              ? `INTERNATIONAL`
                              : g === !1
                                ? `NATIONAL`
                                : `INTERNATIONAL_OR_NATIONAL`,
                          international: g ? !0 : void 0,
                          withCountryCallingCode: g ? !0 : void 0,
                          name: t,
                          metadata: h,
                          country: y,
                          value: x || ``,
                          onChange: this.onChange,
                          onFocus: this.onFocus,
                          onBlur: this.onBlur,
                          disabled: n,
                          readOnly: r,
                          inputComponent: s,
                          className: (0, Mr.default)(
                            `PhoneInputInput`,
                            c && c.className,
                            _.className,
                          ),
                        },
                      ),
                    ),
                  );
                },
              },
            ],
            [
              {
                key: `getDerivedStateFromProps`,
                value: function (e, t) {
                  return hr({ props: e }, dr(e, t.props, t));
                },
              },
            ],
          )
        );
      })(X.PureComponent)),
      (Fr = X.forwardRef(function (e, t) {
        return X.createElement(Pr, J({}, Ar(e), { inputRef: t }));
      })),
      (Fr.propTypes = {
        value: Z.default.string,
        onChange: Z.default.func.isRequired,
        onFocus: Z.default.func,
        onBlur: Z.default.func,
        disabled: Z.default.bool,
        readOnly: Z.default.bool,
        autoComplete: Z.default.string,
        initialValueFormat: Z.default.oneOf([`national`]),
        displayInitialValueAsLocalNumber: Z.default.bool,
        defaultCountry: Z.default.string,
        countries: Z.default.arrayOf(Z.default.string),
        labels: Vn,
        locales: Z.default.oneOfType([
          Z.default.string,
          Z.default.arrayOf(Z.default.string),
        ]),
        flagUrl: Z.default.string,
        flags: Z.default.objectOf(Z.default.elementType),
        flagComponent: Z.default.elementType,
        addInternationalOption: Z.default.bool,
        internationalIcon: Z.default.elementType,
        countryOptionsOrder: Z.default.arrayOf(Z.default.string),
        style: Z.default.object,
        className: Z.default.string,
        countrySelectComponent: Z.default.elementType,
        countrySelectProps: Z.default.object,
        inputComponent: Z.default.elementType,
        numberInputProps: Z.default.object,
        containerComponent: Z.default.elementType,
        containerComponentProps: Z.default.object,
        smartCaret: Z.default.bool,
        international: Z.default.bool,
        limitMaxLength: Z.default.bool,
        countryCallingCodeEditable: Z.default.bool,
        metadata: Bn,
        onCountryChange: Z.default.func,
        focusInputOnCountrySelection: Z.default.bool,
      }),
      (Ir = {
        autoComplete: `tel`,
        countrySelectComponent: Vt,
        flagComponent: $t,
        flagUrl: `https://purecatamphetamine.github.io/country-flag-icons/3x2/{XX}.svg`,
        internationalIcon: sn,
        inputComponent: `input`,
        containerComponent: `div`,
        reset: Z.default.any,
        smartCaret: !0,
        addInternationalOption: !0,
        countryCallingCodeEditable: !0,
        focusInputOnCountrySelection: !0,
      }));
  }))();
}
var Rr;
function zr() {
  return (zr = e(() => {
    Rr = {
      ext: `ext.`,
      country: `Phone number country`,
      phone: `Phone`,
      AB: `Abkhazia`,
      AC: `Ascension Island`,
      AD: `Andorra`,
      AE: `United Arab Emirates`,
      AF: `Afghanistan`,
      AG: `Antigua and Barbuda`,
      AI: `Anguilla`,
      AL: `Albania`,
      AM: `Armenia`,
      AO: `Angola`,
      AQ: `Antarctica`,
      AR: `Argentina`,
      AS: `American Samoa`,
      AT: `Austria`,
      AU: `Australia`,
      AW: `Aruba`,
      AX: `Åland Islands`,
      AZ: `Azerbaijan`,
      BA: `Bosnia and Herzegovina`,
      BB: `Barbados`,
      BD: `Bangladesh`,
      BE: `Belgium`,
      BF: `Burkina Faso`,
      BG: `Bulgaria`,
      BH: `Bahrain`,
      BI: `Burundi`,
      BJ: `Benin`,
      BL: `Saint Barthélemy`,
      BM: `Bermuda`,
      BN: `Brunei Darussalam`,
      BO: `Bolivia`,
      BQ: `Bonaire, Sint Eustatius and Saba`,
      BR: `Brazil`,
      BS: `Bahamas`,
      BT: `Bhutan`,
      BV: `Bouvet Island`,
      BW: `Botswana`,
      BY: `Belarus`,
      BZ: `Belize`,
      CA: `Canada`,
      CC: `Cocos (Keeling) Islands`,
      CD: `Congo, Democratic Republic of the`,
      CF: `Central African Republic`,
      CG: `Congo`,
      CH: `Switzerland`,
      CI: `Cote d'Ivoire`,
      CK: `Cook Islands`,
      CL: `Chile`,
      CM: `Cameroon`,
      CN: `China`,
      CO: `Colombia`,
      CR: `Costa Rica`,
      CU: `Cuba`,
      CV: `Cape Verde`,
      CW: `Curaçao`,
      CX: `Christmas Island`,
      CY: `Cyprus`,
      CZ: `Czech Republic`,
      DE: `Germany`,
      DJ: `Djibouti`,
      DK: `Denmark`,
      DM: `Dominica`,
      DO: `Dominican Republic`,
      DZ: `Algeria`,
      EC: `Ecuador`,
      EE: `Estonia`,
      EG: `Egypt`,
      EH: `Western Sahara`,
      ER: `Eritrea`,
      ES: `Spain`,
      ET: `Ethiopia`,
      FI: `Finland`,
      FJ: `Fiji`,
      FK: `Falkland Islands`,
      FM: `Federated States of Micronesia`,
      FO: `Faroe Islands`,
      FR: `France`,
      GA: `Gabon`,
      GB: `United Kingdom`,
      GD: `Grenada`,
      GE: `Georgia`,
      GF: `French Guiana`,
      GG: `Guernsey`,
      GH: `Ghana`,
      GI: `Gibraltar`,
      GL: `Greenland`,
      GM: `Gambia`,
      GN: `Guinea`,
      GP: `Guadeloupe`,
      GQ: `Equatorial Guinea`,
      GR: `Greece`,
      GS: `South Georgia and the South Sandwich Islands`,
      GT: `Guatemala`,
      GU: `Guam`,
      GW: `Guinea-Bissau`,
      GY: `Guyana`,
      HK: `Hong Kong`,
      HM: `Heard Island and McDonald Islands`,
      HN: `Honduras`,
      HR: `Croatia`,
      HT: `Haiti`,
      HU: `Hungary`,
      ID: `Indonesia`,
      IE: `Ireland`,
      IL: `Israel`,
      IM: `Isle of Man`,
      IN: `India`,
      IO: `British Indian Ocean Territory`,
      IQ: `Iraq`,
      IR: `Iran`,
      IS: `Iceland`,
      IT: `Italy`,
      JE: `Jersey`,
      JM: `Jamaica`,
      JO: `Jordan`,
      JP: `Japan`,
      KE: `Kenya`,
      KG: `Kyrgyzstan`,
      KH: `Cambodia`,
      KI: `Kiribati`,
      KM: `Comoros`,
      KN: `Saint Kitts and Nevis`,
      KP: `North Korea`,
      KR: `South Korea`,
      KW: `Kuwait`,
      KY: `Cayman Islands`,
      KZ: `Kazakhstan`,
      LA: `Laos`,
      LB: `Lebanon`,
      LC: `Saint Lucia`,
      LI: `Liechtenstein`,
      LK: `Sri Lanka`,
      LR: `Liberia`,
      LS: `Lesotho`,
      LT: `Lithuania`,
      LU: `Luxembourg`,
      LV: `Latvia`,
      LY: `Libya`,
      MA: `Morocco`,
      MC: `Monaco`,
      MD: `Moldova`,
      ME: `Montenegro`,
      MF: `Saint Martin (French Part)`,
      MG: `Madagascar`,
      MH: `Marshall Islands`,
      MK: `North Macedonia`,
      ML: `Mali`,
      MM: `Myanmar`,
      MN: `Mongolia`,
      MO: `Macao`,
      MP: `Northern Mariana Islands`,
      MQ: `Martinique`,
      MR: `Mauritania`,
      MS: `Montserrat`,
      MT: `Malta`,
      MU: `Mauritius`,
      MV: `Maldives`,
      MW: `Malawi`,
      MX: `Mexico`,
      MY: `Malaysia`,
      MZ: `Mozambique`,
      NA: `Namibia`,
      NC: `New Caledonia`,
      NE: `Niger`,
      NF: `Norfolk Island`,
      NG: `Nigeria`,
      NI: `Nicaragua`,
      NL: `Netherlands`,
      NO: `Norway`,
      NP: `Nepal`,
      NR: `Nauru`,
      NU: `Niue`,
      NZ: `New Zealand`,
      OM: `Oman`,
      OS: `South Ossetia`,
      PA: `Panama`,
      PE: `Peru`,
      PF: `French Polynesia`,
      PG: `Papua New Guinea`,
      PH: `Philippines`,
      PK: `Pakistan`,
      PL: `Poland`,
      PM: `Saint Pierre and Miquelon`,
      PN: `Pitcairn`,
      PR: `Puerto Rico`,
      PS: `Palestine`,
      PT: `Portugal`,
      PW: `Palau`,
      PY: `Paraguay`,
      QA: `Qatar`,
      RE: `Reunion`,
      RO: `Romania`,
      RS: `Serbia`,
      RU: `Russia`,
      RW: `Rwanda`,
      SA: `Saudi Arabia`,
      SB: `Solomon Islands`,
      SC: `Seychelles`,
      SD: `Sudan`,
      SE: `Sweden`,
      SG: `Singapore`,
      SH: `Saint Helena`,
      SI: `Slovenia`,
      SJ: `Svalbard and Jan Mayen`,
      SK: `Slovakia`,
      SL: `Sierra Leone`,
      SM: `San Marino`,
      SN: `Senegal`,
      SO: `Somalia`,
      SR: `Suriname`,
      SS: `South Sudan`,
      ST: `Sao Tome and Principe`,
      SV: `El Salvador`,
      SX: `Sint Maarten`,
      SY: `Syria`,
      SZ: `Swaziland`,
      TA: `Tristan da Cunha`,
      TC: `Turks and Caicos Islands`,
      TD: `Chad`,
      TF: `French Southern Territories`,
      TG: `Togo`,
      TH: `Thailand`,
      TJ: `Tajikistan`,
      TK: `Tokelau`,
      TL: `Timor-Leste`,
      TM: `Turkmenistan`,
      TN: `Tunisia`,
      TO: `Tonga`,
      TR: `Turkey`,
      TT: `Trinidad and Tobago`,
      TV: `Tuvalu`,
      TW: `Taiwan`,
      TZ: `Tanzania`,
      UA: `Ukraine`,
      UG: `Uganda`,
      UM: `United States Minor Outlying Islands`,
      US: `United States`,
      UY: `Uruguay`,
      UZ: `Uzbekistan`,
      VA: `Holy See (Vatican City State)`,
      VC: `Saint Vincent and the Grenadines`,
      VE: `Venezuela`,
      VG: `Virgin Islands, British`,
      VI: `Virgin Islands, U.S.`,
      VN: `Vietnam`,
      VU: `Vanuatu`,
      WF: `Wallis and Futuna`,
      WS: `Samoa`,
      XK: `Kosovo`,
      YE: `Yemen`,
      YT: `Mayotte`,
      ZA: `South Africa`,
      ZM: `Zambia`,
      ZW: `Zimbabwe`,
      ZZ: `International`,
    };
  }))();
}
function Br() {
  return (
    (Br = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
              Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Br.apply(this, arguments)
  );
}
function Vr(e, t) {
  if (e == null) return {};
  var n = Hr(e, t),
    r,
    i;
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (i = 0; i < a.length; i++)
      ((r = a[i]),
        !(t.indexOf(r) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, r) &&
          (n[r] = e[r]));
  }
  return n;
}
function Hr(e, t) {
  if (e == null) return {};
  for (var n = {}, r = Object.keys(e), i, a = 0; a < r.length; a++)
    ((i = r[a]), !(t.indexOf(i) >= 0) && (n[i] = e[i]));
  return n;
}
function Ur(e) {
  var t = Wr.forwardRef(function (t, n) {
    var r = t.metadata,
      i = r === void 0 ? e : r,
      a = t.labels,
      o = a === void 0 ? Rr : a,
      s = Vr(t, Gr);
    return Wr.createElement(Fr, Br({}, s, { ref: n, metadata: i, labels: o }));
  });
  return ((t.propTypes = { metadata: Bn, labels: Vn }), t);
}
var Wr, Gr;
function Kr() {
  return (Kr = e(() => {
    ((Wr = t(s(), 1)), zr(), Hn(), Lr(), (Gr = [`metadata`, `labels`]), Ur());
  }))();
}
var qr;
function Jr() {
  return (Jr = e(() => {
    (y(), Kr(), (qr = Ur(_)));
  }))();
}
function Yr(e) {
  let t = (0, Zr.c)(21),
    n,
    r,
    i,
    a,
    s;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]), (s = t[5]))
    : (({ value: s, onChange: i, countries: n, defaultCountry: r, ...a } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = s));
  let c = o();
  if (n?.length === 0) {
    let e;
    return (
      t[6] !== a || t[7] !== s
        ? ((e = (0, Q.jsx)(p, { ...a, type: `tel`, value: s, disabled: !0 })),
          (t[6] = a),
          (t[7] = s),
          (t[8] = e))
        : (e = t[8]),
      e
    );
  }
  let l;
  if (t[9] !== c.locale) {
    let e = new Intl.DisplayNames(c.locale, { type: `region` });
    ((l = Object.fromEntries($r.map((t) => [t, e.of(t) ?? t]))),
      (t[9] = c.locale),
      (t[10] = l));
  } else l = t[10];
  let u = l,
    d;
  d =
    r != null && (n == null || n.includes(r))
      ? r
      : n == null || n.includes(`US`)
        ? `US`
        : n[0];
  let f;
  t[11] === i
    ? (f = t[12])
    : ((f = (e) => i(e ?? ``)), (t[11] = i), (t[12] = f));
  let m;
  return (
    t[13] !== n ||
    t[14] !== u ||
    t[15] !== c.locale ||
    t[16] !== d ||
    t[17] !== a ||
    t[18] !== f ||
    t[19] !== s
      ? ((m = (0, Q.jsx)(qr, {
          ...a,
          className: `flex items-center gap-2`,
          value: s,
          onChange: f,
          countries: n,
          defaultCountry: d,
          labels: u,
          locales: c.locale,
          addInternationalOption: !1,
          limitMaxLength: !0,
          inputComponent: p,
          countrySelectComponent: Xr,
        })),
        (t[13] = n),
        (t[14] = u),
        (t[15] = c.locale),
        (t[16] = d),
        (t[17] = a),
        (t[18] = f),
        (t[19] = s),
        (t[20] = m))
      : (m = t[20]),
    m
  );
}
function Xr(e) {
  let t = (0, Zr.c)(58),
    { value: n, onChange: r, options: a, disabled: s } = e,
    c = o(),
    [l, u] = (0, Qr.useState)(!1),
    [f, p] = (0, Qr.useState)(``),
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
    E;
  if (
    t[0] !== s ||
    t[1] !== c ||
    t[2] !== r ||
    t[3] !== l ||
    t[4] !== a ||
    t[5] !== f ||
    t[6] !== n
  ) {
    let e;
    t[18] !== c.locale || t[19] !== f
      ? ((e = (e) => {
          let { value: t, label: n } = e;
          return (
            t &&
            `${n} ${t} +${se(t)}`
              .toLocaleLowerCase(c.locale)
              .includes(f.trim().toLocaleLowerCase(c.locale))
          );
        }),
        (t[18] = c.locale),
        (t[19] = f),
        (t[20] = e))
      : (e = t[20]);
    let o = a.filter(e);
    ((v = m), (C = l), (w = u), (T = `menuWide`));
    let D;
    t[21] === c
      ? (D = t[22])
      : ((D = c.formatMessage($.phoneCountry)), (t[21] = c), (t[22] = D));
    let O;
    t[23] === n
      ? (O = t[24])
      : ((O = n == null ? `` : se(n)), (t[23] = n), (t[24] = O));
    let k;
    (t[25] === O
      ? (k = t[26])
      : ((k = (0, Q.jsx)(i, { ...$.dialCode, values: { dialCode: O } })),
        (t[25] = O),
        (t[26] = k)),
      t[27] !== s || t[28] !== D || t[29] !== k
        ? ((E = (0, Q.jsx)(d, {
            type: `button`,
            disabled: s,
            "aria-label": D,
            children: k,
          })),
          (t[27] = s),
          (t[28] = D),
          (t[29] = k),
          (t[30] = E))
        : (E = t[30]),
      (_ = h.Root),
      t[31] === c
        ? (x = t[32])
        : ((x = c.formatMessage($.phoneCountry)), (t[31] = c), (t[32] = x)));
    let A;
    (t[33] === c
      ? (A = t[34])
      : ((A = c.formatMessage($.searchCountries)), (t[33] = c), (t[34] = A)),
      t[35] !== f || t[36] !== A
        ? ((S = (0, Q.jsx)(h.Input, {
            value: f,
            onValueChange: p,
            placeholder: A,
          })),
          (t[35] = f),
          (t[36] = A),
          (t[37] = S))
        : (S = t[37]),
      (b = `max-h-64 overflow-y-auto`),
      (g = h.List));
    let ee;
    (t[38] === r
      ? (ee = t[39])
      : ((ee = (e) => {
          let { value: t, label: n } = e;
          return (0, Q.jsx)(
            h.Item,
            {
              value: t,
              onSelect: () => {
                (r(t), u(!1), p(``));
              },
              children: (0, Q.jsx)(i, {
                ...$.countryOption,
                values: { countryName: n, dialCode: se(t) },
              }),
            },
            t,
          );
        }),
        (t[38] = r),
        (t[39] = ee)),
      (y = o.map(ee)),
      (t[0] = s),
      (t[1] = c),
      (t[2] = r),
      (t[3] = l),
      (t[4] = a),
      (t[5] = f),
      (t[6] = n),
      (t[7] = g),
      (t[8] = _),
      (t[9] = v),
      (t[10] = y),
      (t[11] = b),
      (t[12] = x),
      (t[13] = S),
      (t[14] = C),
      (t[15] = w),
      (t[16] = T),
      (t[17] = E));
  } else
    ((g = t[7]),
      (_ = t[8]),
      (v = t[9]),
      (y = t[10]),
      (b = t[11]),
      (x = t[12]),
      (S = t[13]),
      (C = t[14]),
      (w = t[15]),
      (T = t[16]),
      (E = t[17]));
  let D;
  t[40] !== g || t[41] !== y
    ? ((D = (0, Q.jsx)(g, { children: y })),
      (t[40] = g),
      (t[41] = y),
      (t[42] = D))
    : (D = t[42]);
  let O;
  t[43] !== b || t[44] !== D
    ? ((O = (0, Q.jsx)(`div`, { className: b, children: D })),
      (t[43] = b),
      (t[44] = D),
      (t[45] = O))
    : (O = t[45]);
  let k;
  t[46] !== _ || t[47] !== O || t[48] !== x || t[49] !== S
    ? ((k = (0, Q.jsxs)(_, { label: x, children: [S, O] })),
      (t[46] = _),
      (t[47] = O),
      (t[48] = x),
      (t[49] = S),
      (t[50] = k))
    : (k = t[50]);
  let A;
  return (
    t[51] !== v ||
    t[52] !== k ||
    t[53] !== C ||
    t[54] !== w ||
    t[55] !== T ||
    t[56] !== E
      ? ((A = (0, Q.jsx)(v, {
          open: C,
          onOpenChange: w,
          contentWidth: T,
          triggerButton: E,
          children: k,
        })),
        (t[51] = v),
        (t[52] = k),
        (t[53] = C),
        (t[54] = w),
        (t[55] = T),
        (t[56] = E),
        (t[57] = A))
      : (A = t[57]),
    A
  );
}
var Zr, Qr, Q, $r, $;
function ei() {
  return (ei = e(() => {
    ((Zr = l()),
      oe(),
      ce(),
      (Qr = s()),
      a(),
      Jr(),
      g(),
      f(),
      u(),
      (Q = c()),
      ($r = ae()),
      ($ = r({
        phoneCountry: {
          id: `phoneNumberInput.countryCode`,
          defaultMessage: `Phone number country code`,
          description: `Accessible name for the phone country selector.`,
        },
        dialCode: {
          id: `settings.chatGpt.trustedContact.dialCode`,
          defaultMessage: `+{dialCode}`,
          description: `Selected international phone calling-code prefix in the invitation form. {dialCode} is numeric without a leading plus sign.`,
        },
        countryOption: {
          id: `settings.chatGpt.trustedContact.countryOption`,
          defaultMessage: `{countryName} (+{dialCode})`,
          description: `One selectable phone country in the invitation form. {countryName} is the localized country name, and {dialCode} is its numeric international calling code without a leading plus sign.`,
        },
        searchCountries: {
          id: `settings.chatGpt.trustedContact.searchCountries`,
          defaultMessage: `Search countries`,
          description: `Search field placeholder for phone country codes.`,
        },
      })));
  }))();
}
export { oe as i, ei as n, ae as r, Yr as t };
//# sourceMappingURL=phone-number-input-8bb61c0f730d.js.map
