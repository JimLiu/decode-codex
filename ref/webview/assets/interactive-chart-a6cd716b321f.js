const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./hammer-edb1316c3532.js",
      "./hammer-af276e28ba3d.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./chartjs-plugin-zoom.esm-de28aa5862dc.js",
      "./helpers.dataset-876f4b17664a.js",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as n,
  Oin as r,
  Qun as i,
  Rin as a,
  cfn as o,
  eln as s,
} from "./app-shared-122c56612a72.js";
import { n as c, t as l } from "./linear-679e303fb101.js";
import { n as u, r as d, t as f } from "./render-cache-key-6a5bc1b4dbdc.js";
import {
  c as p,
  f as m,
  h,
  i as g,
  l as _,
  m as v,
  n as y,
  r as b,
  t as x,
  u as S,
} from "./learning-block-pointer-label-ef1d0378e54b.js";
import {
  c as C,
  i as w,
  n as T,
  s as E,
  t as D,
  u as O,
} from "./build-graph-data-26a534f8bbfd.js";
import {
  $ as k,
  A as ee,
  At as te,
  B as ne,
  Bt as A,
  C as re,
  Ct as j,
  D as M,
  Dt as ie,
  E as N,
  Et as ae,
  F as oe,
  Ft as P,
  G as F,
  Gt as I,
  H as se,
  Ht as ce,
  I as le,
  It as ue,
  J as de,
  K as fe,
  L as pe,
  Lt as me,
  M as he,
  Mt as ge,
  N as _e,
  Nt as ve,
  O as ye,
  Ot as be,
  P as xe,
  Pt as Se,
  Q as Ce,
  R as L,
  Rt as R,
  S as we,
  St as Te,
  T as Ee,
  Tt as z,
  U as De,
  Ut as B,
  V as Oe,
  Vt as ke,
  W as Ae,
  Wt as V,
  X as je,
  Y as Me,
  Z as H,
  _ as U,
  _t as W,
  a as Ne,
  at as Pe,
  b as Fe,
  bt as Ie,
  c as Le,
  ct as Re,
  d as ze,
  dt as Be,
  et as Ve,
  f as He,
  ft as Ue,
  g as We,
  gt as G,
  h as Ge,
  ht as Ke,
  i as qe,
  it as K,
  j as Je,
  jt as Ye,
  k as Xe,
  kt as Ze,
  l as Qe,
  lt as $e,
  m as et,
  mt as q,
  n as tt,
  nt as J,
  o as nt,
  ot as rt,
  p as it,
  pt as at,
  q as ot,
  r as st,
  rt as ct,
  s as lt,
  st as ut,
  t as dt,
  tt as ft,
  u as pt,
  ut as mt,
  v as ht,
  vt as gt,
  w as _t,
  wt as vt,
  x as yt,
  xt as bt,
  y as xt,
  yt as St,
  z as Ct,
  zt as wt,
} from "./helpers.dataset-876f4b17664a.js";
import { i as Tt, r as Et } from "./color-roles-cd6b3c2b72e9.js";
import {
  a as Dt,
  i as Ot,
  n as kt,
  r as At,
  t as jt,
} from "./interactive-sampling-711dc182eef4.js";
import {
  a as Mt,
  n as Nt,
  r as Pt,
  t as Ft,
} from "./format-coordinate-75e277cc4ffc.js";
function It(e, t) {
  let n = [],
    r = Object.keys(t);
  for (let t = 0; t < r.length; t++) {
    let i = e[r[t]];
    i && i.active() && n.push(i.wait());
  }
  return Promise.all(n);
}
function Lt(e, t) {
  if (!t) return;
  let n = e.options;
  if (!n) {
    e.options = t;
    return;
  }
  return (
    n.$shared &&
      (e.options = n = Object.assign({}, n, { $shared: !1, $animations: {} })),
    n
  );
}
function Rt(e, t) {
  let n = (e && e.options) || {},
    r = n.reverse,
    i = n.min === void 0 ? t : 0,
    a = n.max === void 0 ? t : 0;
  return { start: r ? a : i, end: r ? i : a };
}
function zt(e, t, n) {
  if (n === !1) return !1;
  let r = Rt(e, n),
    i = Rt(t, n);
  return { top: i.end, right: r.end, bottom: i.start, left: r.start };
}
function Bt(e) {
  let t, n, r, i;
  return (
    W(e)
      ? ((t = e.top), (n = e.right), (r = e.bottom), (i = e.left))
      : (t = n = r = i = e),
    { top: t, right: n, bottom: r, left: i, disabled: e === !1 }
  );
}
function Vt(e, t) {
  let n = [],
    r = e._getSortedDatasetMetas(t),
    i,
    a;
  for (i = 0, a = r.length; i < a; ++i) n.push(r[i].index);
  return n;
}
function Ht(e, t, n, r = {}) {
  let i = e.keys,
    a = r.mode === `single`,
    o,
    s,
    c,
    l;
  if (t === null) return;
  let u = !1;
  for (o = 0, s = i.length; o < s; ++o) {
    if (((c = +i[o]), c === n)) {
      if (((u = !0), r.all)) continue;
      break;
    }
    ((l = e.values[c]), G(l) && (a || t === 0 || Se(t) === Se(l)) && (t += l));
  }
  return !u && !r.all ? 0 : t;
}
function Ut(e, t) {
  let { iScale: n, vScale: r } = t,
    i = n.axis === `x` ? `x` : `y`,
    a = r.axis === `x` ? `x` : `y`,
    o = Object.keys(e),
    s = Array(o.length),
    c,
    l,
    u;
  for (c = 0, l = o.length; c < l; ++c)
    ((u = o[c]), (s[c] = { [i]: u, [a]: e[u] }));
  return s;
}
function Wt(e, t) {
  let n = e && e.options.stacked;
  return n || (n === void 0 && t.stack !== void 0);
}
function Gt(e, t, n) {
  return `${e.id}.${t.id}.${n.stack || n.type}`;
}
function Kt(e) {
  let { min: t, max: n, minDefined: r, maxDefined: i } = e.getUserBounds();
  return { min: r ? t : -1 / 0, max: i ? n : 1 / 0 };
}
function qt(e, t, n) {
  let r = e[t] || (e[t] = {});
  return r[n] || (r[n] = {});
}
function Jt(e, t, n, r) {
  for (let i of t.getMatchingVisibleMetas(r).reverse()) {
    let t = e[i.index];
    if ((n && t > 0) || (!n && t < 0)) return i.index;
  }
  return null;
}
function Yt(e, t) {
  let { chart: n, _cachedMeta: r } = e,
    i = (n._stacks ||= {}),
    { iScale: a, vScale: o, index: s } = r,
    c = a.axis,
    l = o.axis,
    u = Gt(a, o, r),
    d = t.length,
    f;
  for (let e = 0; e < d; ++e) {
    let n = t[e],
      { [c]: a, [l]: d } = n,
      p = (n._stacks ||= {});
    ((f = p[l] = qt(i, u, a)),
      (f[s] = d),
      (f._top = Jt(f, o, !0, r.type)),
      (f._bottom = Jt(f, o, !1, r.type)));
    let m = f._visualValues || (f._visualValues = {});
    m[s] = d;
  }
}
function Xt(e, t) {
  let n = e.scales;
  return Object.keys(n)
    .filter((e) => n[e].axis === t)
    .shift();
}
function Zt(e, t) {
  return Me(e, {
    active: !1,
    dataset: void 0,
    datasetIndex: t,
    index: t,
    mode: `default`,
    type: `dataset`,
  });
}
function Qt(e, t, n) {
  return Me(e, {
    active: !1,
    dataIndex: t,
    parsed: void 0,
    raw: void 0,
    element: n,
    index: t,
    mode: `default`,
    type: `data`,
  });
}
function $t(e, t) {
  let n = e.controller.index,
    r = e.vScale && e.vScale.axis;
  if (r) {
    t ||= e._parsed;
    for (let e of t) {
      let t = e._stacks;
      if (!t || t[r] === void 0 || t[r][n] === void 0) return;
      (delete t[r][n],
        t[r]._visualValues !== void 0 &&
          t[r]._visualValues[n] !== void 0 &&
          delete t[r]._visualValues[n]);
    }
  }
}
function en() {
  throw Error(
    `This method is not implemented: Check that a complete date adapter is provided.`,
  );
}
function tn(e, t, n, r) {
  let { controller: i, data: a, _sorted: o } = e,
    s = i._cachedMeta.iScale,
    c = e.dataset && e.dataset.options ? e.dataset.options.spanGaps : null;
  if (s && t === s.axis && t !== `r` && o && a.length) {
    let o = s._reversePixels ? oe : Je;
    if (!r) {
      let r = o(a, t, n);
      if (c) {
        let { vScale: t } = i._cachedMeta,
          { _parsed: n } = e,
          a = n
            .slice(0, r.lo + 1)
            .reverse()
            .findIndex((e) => !q(e[t.axis]));
        r.lo -= Math.max(0, a);
        let o = n.slice(r.hi).findIndex((e) => !q(e[t.axis]));
        r.hi += Math.max(0, o);
      }
      return r;
    }
    if (i._sharedOptions) {
      let e = a[0],
        r = typeof e.getRange == `function` && e.getRange(t);
      if (r) {
        let e = o(a, t, n - r),
          i = o(a, t, n + r);
        return { lo: e.lo, hi: i.hi };
      }
    }
  }
  return { lo: 0, hi: a.length - 1 };
}
function nn(e, t, n, r, i) {
  let a = e.getSortedVisibleDatasetMetas(),
    o = n[t];
  for (let e = 0, n = a.length; e < n; ++e) {
    let { index: n, data: s } = a[e],
      { lo: c, hi: l } = tn(a[e], t, o, i);
    for (let e = c; e <= l; ++e) {
      let t = s[e];
      t.skip || r(t, n, e);
    }
  }
}
function rn(e) {
  let t = e.indexOf(`x`) !== -1,
    n = e.indexOf(`y`) !== -1;
  return function (e, r) {
    let i = t ? Math.abs(e.x - r.x) : 0,
      a = n ? Math.abs(e.y - r.y) : 0;
    return Math.sqrt(i ** 2 + a ** 2);
  };
}
function an(e, t, n, r, i) {
  let a = [];
  return (
    (!i && !e.isPointInArea(t)) ||
      nn(
        e,
        n,
        t,
        function (n, o, s) {
          (i || M(n, e.chartArea, 0)) &&
            n.inRange(t.x, t.y, r) &&
            a.push({ element: n, datasetIndex: o, index: s });
        },
        !0,
      ),
    a
  );
}
function on(e, t, n, r) {
  let i = [];
  function a(e, n, a) {
    let { startAngle: o, endAngle: s } = e.getProps(
        [`startAngle`, `endAngle`],
        r,
      ),
      { angle: c } = rt(e, { x: t.x, y: t.y });
    Le(c, o, s) && i.push({ element: e, datasetIndex: n, index: a });
  }
  return (nn(e, n, t, a), i);
}
function sn(e, t, n, r, i, a) {
  let o = [],
    s = rn(n),
    c = 1 / 0;
  function l(n, l, u) {
    let d = n.inRange(t.x, t.y, i);
    if (r && !d) return;
    let f = n.getCenterPoint(i);
    if (!(a || e.isPointInArea(f)) && !d) return;
    let p = s(t, f);
    p < c
      ? ((o = [{ element: n, datasetIndex: l, index: u }]), (c = p))
      : p === c && o.push({ element: n, datasetIndex: l, index: u });
  }
  return (nn(e, n, t, l), o);
}
function cn(e, t, n, r, i, a) {
  return !a && !e.isPointInArea(t)
    ? []
    : n === `r` && !r
      ? on(e, t, n, i)
      : sn(e, t, n, r, i, a);
}
function ln(e, t, n, r, i) {
  let a = [],
    o = n === `x` ? `inXRange` : `inYRange`,
    s = !1;
  return (
    nn(e, n, t, (e, r, c) => {
      e[o] &&
        e[o](t[n], i) &&
        (a.push({ element: e, datasetIndex: r, index: c }),
        (s ||= e.inRange(t.x, t.y, i)));
    }),
    r && !s ? [] : a
  );
}
function un(e, t) {
  return e.filter((e) => e.pos === t);
}
function dn(e, t) {
  return e.filter((e) => Xi.indexOf(e.pos) === -1 && e.box.axis === t);
}
function fn(e, t) {
  return e.sort((e, n) => {
    let r = t ? n : e,
      i = t ? e : n;
    return r.weight === i.weight ? r.index - i.index : r.weight - i.weight;
  });
}
function pn(e) {
  let t = [],
    n,
    r,
    i,
    a,
    o,
    s;
  for (n = 0, r = (e || []).length; n < r; ++n)
    ((i = e[n]),
      ({
        position: a,
        options: { stack: o, stackWeight: s = 1 },
      } = i),
      t.push({
        index: n,
        box: i,
        pos: a,
        horizontal: i.isHorizontal(),
        weight: i.weight,
        stack: o && a + o,
        stackWeight: s,
      }));
  return t;
}
function mn(e) {
  let t = {};
  for (let n of e) {
    let { stack: e, pos: r, stackWeight: i } = n;
    if (!e || !Xi.includes(r)) continue;
    let a = t[e] || (t[e] = { count: 0, placed: 0, weight: 0, size: 0 });
    (a.count++, (a.weight += i));
  }
  return t;
}
function hn(e, t) {
  let n = mn(e),
    { vBoxMaxWidth: r, hBoxMaxHeight: i } = t,
    a,
    o,
    s;
  for (a = 0, o = e.length; a < o; ++a) {
    s = e[a];
    let { fullSize: o } = s.box,
      c = n[s.stack],
      l = c && s.stackWeight / c.weight;
    s.horizontal
      ? ((s.width = l ? l * r : o && t.availableWidth), (s.height = i))
      : ((s.width = r), (s.height = l ? l * i : o && t.availableHeight));
  }
  return n;
}
function gn(e) {
  let t = pn(e),
    n = fn(
      t.filter((e) => e.box.fullSize),
      !0,
    ),
    r = fn(un(t, `left`), !0),
    i = fn(un(t, `right`)),
    a = fn(un(t, `top`), !0),
    o = fn(un(t, `bottom`)),
    s = dn(t, `x`),
    c = dn(t, `y`);
  return {
    fullSize: n,
    leftAndTop: r.concat(a),
    rightAndBottom: i.concat(c).concat(o).concat(s),
    chartArea: un(t, `chartArea`),
    vertical: r.concat(i).concat(c),
    horizontal: a.concat(o).concat(s),
  };
}
function _n(e, t, n, r) {
  return Math.max(e[n], t[n]) + Math.max(e[r], t[r]);
}
function vn(e, t) {
  ((e.top = Math.max(e.top, t.top)),
    (e.left = Math.max(e.left, t.left)),
    (e.bottom = Math.max(e.bottom, t.bottom)),
    (e.right = Math.max(e.right, t.right)));
}
function yn(e, t, n, r) {
  let { pos: i, box: a } = n,
    o = e.maxPadding;
  if (!W(i)) {
    n.size && (e[i] -= n.size);
    let t = r[n.stack] || { size: 0, count: 1 };
    ((t.size = Math.max(t.size, n.horizontal ? a.height : a.width)),
      (n.size = t.size / t.count),
      (e[i] += n.size));
  }
  a.getPadding && vn(o, a.getPadding());
  let s = Math.max(0, t.outerWidth - _n(o, e, `left`, `right`)),
    c = Math.max(0, t.outerHeight - _n(o, e, `top`, `bottom`)),
    l = s !== e.w,
    u = c !== e.h;
  return (
    (e.w = s),
    (e.h = c),
    n.horizontal ? { same: l, other: u } : { same: u, other: l }
  );
}
function bn(e) {
  let t = e.maxPadding;
  function n(n) {
    let r = Math.max(t[n] - e[n], 0);
    return ((e[n] += r), r);
  }
  ((e.y += n(`top`)), (e.x += n(`left`)), n(`right`), n(`bottom`));
}
function xn(e, t) {
  let n = t.maxPadding;
  function r(e) {
    let r = { left: 0, top: 0, right: 0, bottom: 0 };
    return (
      e.forEach((e) => {
        r[e] = Math.max(t[e], n[e]);
      }),
      r
    );
  }
  return r(e ? [`left`, `right`] : [`top`, `bottom`]);
}
function Sn(e, t, n, r) {
  let i = [],
    a,
    o,
    s,
    c,
    l,
    u;
  for (a = 0, o = e.length, l = 0; a < o; ++a) {
    ((s = e[a]),
      (c = s.box),
      c.update(s.width || t.w, s.height || t.h, xn(s.horizontal, t)));
    let { same: o, other: d } = yn(t, n, s, r);
    ((l |= o && i.length), (u ||= d), c.fullSize || i.push(s));
  }
  return (l && Sn(i, t, n, r)) || u;
}
function Cn(e, t, n, r, i) {
  ((e.top = n),
    (e.left = t),
    (e.right = t + r),
    (e.bottom = n + i),
    (e.width = r),
    (e.height = i));
}
function wn(e, t, n, r) {
  let i = n.padding,
    { x: a, y: o } = t;
  for (let s of e) {
    let e = s.box,
      c = r[s.stack] || { count: 1, placed: 0, weight: 1 },
      l = s.stackWeight / c.weight || 1;
    if (s.horizontal) {
      let r = t.w * l,
        a = c.size || e.height;
      (Ce(c.start) && (o = c.start),
        e.fullSize
          ? Cn(e, i.left, o, n.outerWidth - i.right - i.left, a)
          : Cn(e, t.left + c.placed, o, r, a),
        (c.start = o),
        (c.placed += r),
        (o = e.bottom));
    } else {
      let r = t.h * l,
        o = c.size || e.width;
      (Ce(c.start) && (a = c.start),
        e.fullSize
          ? Cn(e, a, i.top, o, n.outerHeight - i.bottom - i.top)
          : Cn(e, a, t.top + c.placed, o, r),
        (c.start = a),
        (c.placed += r),
        (a = e.right));
    }
  }
  ((t.x = a), (t.y = o));
}
function Tn(e, t) {
  let n = e.style,
    r = e.getAttribute(`height`),
    i = e.getAttribute(`width`);
  if (
    ((e[ea] = {
      initial: {
        height: r,
        width: i,
        style: { display: n.display, height: n.height, width: n.width },
      },
    }),
    (n.display = n.display || `block`),
    (n.boxSizing = n.boxSizing || `border-box`),
    na(i))
  ) {
    let t = ae(e, `width`);
    t !== void 0 && (e.width = t);
  }
  if (na(r)) {
    if (e.style.height === ``) e.height = e.width / (t || 2);
    else {
      let t = ae(e, `height`);
      t !== void 0 && (e.height = t);
    }
  }
  return e;
}
function En(e, t, n) {
  e && e.addEventListener(t, n, ra);
}
function Dn(e, t, n) {
  e && e.canvas && e.canvas.removeEventListener(t, n, ra);
}
function On(e, t) {
  let n = ta[e.type] || e.type,
    { x: r, y: i } = $e(e, t);
  return {
    type: n,
    chart: t,
    native: e,
    x: r === void 0 ? null : r,
    y: i === void 0 ? null : i,
  };
}
function kn(e, t) {
  for (let n of e) if (n === t || n.contains(t)) return !0;
}
function An(e, t, n) {
  let r = e.canvas,
    i = new MutationObserver((e) => {
      let t = !1;
      for (let n of e)
        ((t ||= kn(n.addedNodes, r)), (t &&= !kn(n.removedNodes, r)));
      t && n();
    });
  return (i.observe(document, { childList: !0, subtree: !0 }), i);
}
function jn(e, t, n) {
  let r = e.canvas,
    i = new MutationObserver((e) => {
      let t = !1;
      for (let n of e)
        ((t ||= kn(n.removedNodes, r)), (t &&= !kn(n.addedNodes, r)));
      t && n();
    });
  return (i.observe(document, { childList: !0, subtree: !0 }), i);
}
function Mn() {
  let e = window.devicePixelRatio;
  e !== aa &&
    ((aa = e),
    ia.forEach((t, n) => {
      n.currentDevicePixelRatio !== e && t();
    }));
}
function Nn(e, t) {
  (ia.size || window.addEventListener(`resize`, Mn), ia.set(e, t));
}
function Pn(e) {
  (ia.delete(e), ia.size || window.removeEventListener(`resize`, Mn));
}
function Fn(e, t, n) {
  let r = e.canvas,
    i = r && we(r);
  if (!i) return;
  let a = ue((e, t) => {
      let r = i.clientWidth;
      (n(e, t), r < i.clientWidth && n());
    }, window),
    o = new ResizeObserver((e) => {
      let t = e[0],
        n = t.contentRect.width,
        r = t.contentRect.height;
      (n !== 0 || r !== 0) && a(n, r);
    });
  return (o.observe(i), Nn(e, a), o);
}
function In(e, t, n) {
  (n && n.disconnect(), t === `resize` && Pn(e));
}
function Ln(e, t, n) {
  let r = e.canvas,
    i = ue((t) => {
      e.ctx !== null && n(On(t, e));
    }, e);
  return (En(r, t, i), i);
}
function Rn(e) {
  return !N() || (typeof OffscreenCanvas < `u` && e instanceof OffscreenCanvas)
    ? $i
    : oa;
}
function zn(e, t) {
  let n = e.options.ticks,
    r = Bn(e),
    i = Math.min(n.maxTicksLimit || r, r),
    a = n.major.enabled ? Hn(t) : [],
    o = a.length,
    s = a[0],
    c = a[o - 1],
    l = [];
  if (o > i) return (Un(t, l, a, o / i), l);
  let u = Vn(a, t, i);
  if (o > 0) {
    let e,
      n,
      r = o > 1 ? Math.round((c - s) / (o - 1)) : null;
    for (Wn(t, l, u, q(r) ? 0 : s - r, s), e = 0, n = o - 1; e < n; e++)
      Wn(t, l, u, a[e], a[e + 1]);
    return (Wn(t, l, u, c, q(r) ? t.length : c + r), l);
  }
  return (Wn(t, l, u), l);
}
function Bn(e) {
  let t = e.options.offset,
    n = e._tickSize(),
    r = e._length / n + +!t,
    i = e._maxLength / n;
  return Math.floor(Math.min(r, i));
}
function Vn(e, t, n) {
  let r = Gn(e),
    i = t.length / n;
  if (!r) return Math.max(i, 1);
  let a = Fe(r);
  for (let e = 0, t = a.length - 1; e < t; e++) {
    let t = a[e];
    if (t > i) return t;
  }
  return Math.max(i, 1);
}
function Hn(e) {
  let t = [],
    n,
    r;
  for (n = 0, r = e.length; n < r; n++) e[n].major && t.push(n);
  return t;
}
function Un(e, t, n, r) {
  let i = 0,
    a = n[0],
    o;
  for (r = Math.ceil(r), o = 0; o < e.length; o++)
    o === a && (t.push(e[o]), i++, (a = n[i * r]));
}
function Wn(e, t, n, r, i) {
  let a = I(r, 0),
    o = Math.min(I(i, e.length), e.length),
    s = 0,
    c,
    l,
    u;
  for (
    n = Math.ceil(n), i && ((c = i - r), (n = c / Math.floor(c / n))), u = a;
    u < 0;

  )
    (s++, (u = Math.round(a + s * n)));
  for (l = Math.max(a, 0); l < o; l++)
    l === u && (t.push(e[l]), s++, (u = Math.round(a + s * n)));
}
function Gn(e) {
  let t = e.length,
    n,
    r;
  if (t < 2) return !1;
  for (r = e[0], n = 1; n < t; ++n) if (e[n] - e[n - 1] !== r) return !1;
  return r;
}
function Kn(e, t) {
  let n = [],
    r = e.length / t,
    i = e.length,
    a = 0;
  for (; a < i; a += r) n.push(e[Math.floor(a)]);
  return n;
}
function qn(e, t, n) {
  let r = e.ticks.length,
    i = Math.min(t, r - 1),
    a = e._startPixel,
    o = e._endPixel,
    s = 1e-6,
    c = e.getPixelForTick(i),
    l;
  if (
    !(
      n &&
      ((l =
        r === 1
          ? Math.max(c - a, o - c)
          : t === 0
            ? (e.getPixelForTick(1) - c) / 2
            : (c - e.getPixelForTick(i - 1)) / 2),
      (c += i < t ? l : -l),
      c < a - s || c > o + s)
    )
  )
    return c;
}
function Jn(e, t) {
  J(e, (e) => {
    let n = e.gc,
      r = n.length / 2,
      i;
    if (r > t) {
      for (i = 0; i < r; ++i) delete e.data[n[i]];
      n.splice(0, r);
    }
  });
}
function Yn(e) {
  return e.drawTicks ? e.tickLength : 0;
}
function Xn(e, t) {
  if (!e.display) return 0;
  let n = R(e.font, t),
    r = wt(e.padding);
  return (Ue(e.text) ? e.text.length : 1) * n.lineHeight + r.height;
}
function Zn(e, t) {
  return Me(e, { scale: t, type: `scale` });
}
function Qn(e, t, n) {
  return Me(e, { tick: n, index: t, type: `tick` });
}
function $n(e, t, n) {
  let r = ne(e);
  return (((n && t !== `right`) || (!n && t === `right`)) && (r = ca(r)), r);
}
function er(e, t, n, r) {
  let { top: i, left: a, bottom: o, right: s, chart: c } = e,
    { chartArea: l, scales: u } = c,
    d = 0,
    f,
    p,
    m,
    h = o - i,
    g = s - a;
  if (e.isHorizontal()) {
    if (((p = lt(r, a, s)), W(n))) {
      let e = Object.keys(n)[0],
        r = n[e];
      m = u[e].getPixelForValue(r) + h - t;
    } else m = n === `center` ? (l.bottom + l.top) / 2 + h - t : la(e, n, t);
    f = s - a;
  } else {
    if (W(n)) {
      let e = Object.keys(n)[0],
        r = n[e];
      p = u[e].getPixelForValue(r) - g + t;
    } else p = n === `center` ? (l.left + l.right) / 2 - g + t : la(e, n, t);
    ((m = lt(r, o, i)), (d = n === `left` ? -dt : dt));
  }
  return { titleX: p, titleY: m, maxWidth: f, rotation: d };
}
function tr(e, t, n) {
  let r = Ie(Object.create(null), [n ? H.get(n) : {}, H.get(t), e.defaults]);
  (H.set(t, r),
    e.defaultRoutes && nr(t, e.defaultRoutes),
    e.descriptors && H.describe(t, e.descriptors));
}
function nr(e, t) {
  Object.keys(t).forEach((n) => {
    let r = n.split(`.`),
      i = r.pop(),
      a = [e].concat(r).join(`.`),
      o = t[n].split(`.`),
      s = o.pop(),
      c = o.join(`.`);
    H.route(a, i, c, s);
  });
}
function rr(e) {
  return `id` in e && `defaults` in e;
}
function ir(e) {
  let t = {},
    n = [],
    r = Object.keys(ma.plugins.items);
  for (let e = 0; e < r.length; e++) n.push(ma.getPlugin(r[e]));
  let i = e.plugins || [];
  for (let e = 0; e < i.length; e++) {
    let r = i[e];
    n.indexOf(r) === -1 && (n.push(r), (t[r.id] = !0));
  }
  return { plugins: n, localIds: t };
}
function ar(e, t) {
  return !t && e === !1 ? null : e === !0 ? {} : e;
}
function or(e, { plugins: t, localIds: n }, r, i) {
  let a = [],
    o = e.getContext();
  for (let s of t) {
    let t = s.id,
      c = ar(r[t], i);
    c !== null &&
      a.push({
        plugin: s,
        options: sr(e.config, { plugin: s, local: n[t] }, c, o),
      });
  }
  return a;
}
function sr(e, { plugin: t, local: n }, r, i) {
  let a = e.pluginScopeKeys(t),
    o = e.getOptionScopes(r, a);
  return (
    n && t.defaults && o.push(t.defaults),
    e.createResolver(o, i, [``], { scriptable: !1, indexable: !1, allKeys: !0 })
  );
}
function cr(e, t) {
  let n = H.datasets[e] || {};
  return (
    ((t.datasets || {})[e] || {}).indexAxis || t.indexAxis || n.indexAxis || `x`
  );
}
function lr(e, t) {
  let n = e;
  return (
    e === `_index_` ? (n = t) : e === `_value_` && (n = t === `x` ? `y` : `x`),
    n
  );
}
function ur(e, t) {
  return e === t ? `_index_` : `_value_`;
}
function dr(e) {
  if (e === `x` || e === `y` || e === `r`) return e;
}
function fr(e) {
  if (e === `top` || e === `bottom`) return `x`;
  if (e === `left` || e === `right`) return `y`;
}
function pr(e, ...t) {
  if (dr(e)) return e;
  for (let n of t) {
    let t =
      n.axis || fr(n.position) || (e.length > 1 && dr(e[0].toLowerCase()));
    if (t) return t;
  }
  throw Error(
    `Cannot determine type of '${e}' axis. Please provide 'axis' or 'position' option.`,
  );
}
function mr(e, t, n) {
  if (n[t + `AxisID`] === e) return { axis: t };
}
function hr(e, t) {
  if (t.data && t.data.datasets) {
    let n = t.data.datasets.filter((t) => t.xAxisID === e || t.yAxisID === e);
    if (n.length) return mr(e, `x`, n[0]) || mr(e, `y`, n[0]);
  }
  return {};
}
function gr(e, t) {
  let n = z[e.type] || { scales: {} },
    r = t.scales || {},
    i = cr(e.type, t),
    a = Object.create(null);
  return (
    Object.keys(r).forEach((t) => {
      let o = r[t];
      if (!W(o))
        return console.error(`Invalid scale configuration for scale: ${t}`);
      if (o._proxy)
        return console.warn(
          `Ignoring resolver passed as options for scale: ${t}`,
        );
      let s = pr(t, o, hr(t, e), H.scales[o.type]),
        c = ur(s, i),
        l = n.scales || {};
      a[t] = bt(Object.create(null), [{ axis: s }, o, l[s], l[c]]);
    }),
    e.data.datasets.forEach((n) => {
      let i = n.type || e.type,
        o = n.indexAxis || cr(i, t),
        s = (z[i] || {}).scales || {};
      Object.keys(s).forEach((e) => {
        let t = lr(e, o),
          i = n[t + `AxisID`] || t;
        ((a[i] = a[i] || Object.create(null)),
          bt(a[i], [{ axis: t }, r[i], s[e]]));
      });
    }),
    Object.keys(a).forEach((e) => {
      let t = a[e];
      bt(t, [H.scales[t.type], H.scale]);
    }),
    a
  );
}
function _r(e) {
  let t = (e.options ||= {});
  ((t.plugins = I(t.plugins, {})), (t.scales = gr(e, t)));
}
function vr(e) {
  return (
    (e ||= {}),
    (e.datasets = e.datasets || []),
    (e.labels = e.labels || []),
    e
  );
}
function yr(e) {
  return ((e ||= {}), (e.data = vr(e.data)), _r(e), e);
}
function br(e, t) {
  let n = ga.get(e);
  return (n || ((n = t()), ga.set(e, n), _a.add(n)), n);
}
function xr(e, t, n) {
  let r = e.get(t);
  r || ((r = new Map()), e.set(t, r));
  let i = n.join(),
    a = r.get(i);
  return (
    a ||
      ((a = {
        resolver: We(t, n),
        subPrefixes: n.filter((e) => !e.toLowerCase().includes(`hover`)),
      }),
      r.set(i, a)),
    a
  );
}
function Sr(e, t) {
  let { isScriptable: n, isIndexable: r } = ht(e);
  for (let i of t) {
    let t = n(i),
      a = r(i),
      o = (a || t) && e[i];
    if ((t && (at(o) || ba(o))) || (a && Ue(o))) return !0;
  }
  return !1;
}
function Cr(e, t) {
  return e === `top` || e === `bottom` || (Sa.indexOf(e) === -1 && t === `x`);
}
function wr(e, t) {
  return function (n, r) {
    return n[e] === r[e] ? n[t] - r[t] : n[e] - r[e];
  };
}
function Tr(e) {
  let t = e.chart,
    n = t.options.animation;
  (t.notifyPlugins(`afterRender`), F(n && n.onComplete, [e], t));
}
function Er(e) {
  let t = e.chart,
    n = t.options.animation;
  F(n && n.onProgress, [e], t);
}
function Dr(e) {
  return (
    N() && typeof e == `string`
      ? (e = document.getElementById(e))
      : e && e.length && (e = e[0]),
    e && e.canvas && (e = e.canvas),
    e
  );
}
function Or(e, t, n) {
  let r = Object.keys(e);
  for (let i of r) {
    let r = +i;
    if (r >= t) {
      let a = e[i];
      (delete e[i], (n > 0 || r > t) && (e[r + n] = a));
    }
  }
}
function kr(e, t, n, r) {
  return !n || e.type === `mouseout` ? null : r ? t : e;
}
function Ar() {
  return J(Ta.instances, (e) => e._plugins.invalidate());
}
function jr(e, t, n = t) {
  ((e.lineCap = I(n.borderCapStyle, t.borderCapStyle)),
    e.setLineDash(I(n.borderDash, t.borderDash)),
    (e.lineDashOffset = I(n.borderDashOffset, t.borderDashOffset)),
    (e.lineJoin = I(n.borderJoinStyle, t.borderJoinStyle)),
    (e.lineWidth = I(n.borderWidth, t.borderWidth)),
    (e.strokeStyle = I(n.borderColor, t.borderColor)));
}
function Mr(e, t, n) {
  e.lineTo(n.x, n.y);
}
function Nr(e) {
  return e.stepped
    ? Ct
    : e.tension || e.cubicInterpolationMode === `monotone`
      ? ze
      : Mr;
}
function Pr(e, t, n = {}) {
  let r = e.length,
    { start: i = 0, end: a = r - 1 } = n,
    { start: o, end: s } = t,
    c = Math.max(i, o),
    l = Math.min(a, s),
    u = (i < o && a < o) || (i > s && a > s);
  return {
    count: r,
    start: c,
    loop: t.loop,
    ilen: l < c && !u ? r + l - c : l - c,
  };
}
function Fr(e, t, n, r) {
  let { points: i, options: a } = t,
    { count: o, start: s, loop: c, ilen: l } = Pr(i, n, r),
    u = Nr(a),
    { move: d = !0, reverse: f } = r || {},
    p,
    m,
    h;
  for (p = 0; p <= l; ++p)
    ((m = i[(s + (f ? l - p : p)) % o]),
      !m.skip &&
        (d ? (e.moveTo(m.x, m.y), (d = !1)) : u(e, h, m, f, a.stepped),
        (h = m)));
  return (c && ((m = i[(s + (f ? l : 0)) % o]), u(e, h, m, f, a.stepped)), !!c);
}
function Ir(e, t, n, r) {
  let i = t.points,
    { count: a, start: o, ilen: s } = Pr(i, n, r),
    { move: c = !0, reverse: l } = r || {},
    u = 0,
    d = 0,
    f,
    p,
    m,
    h,
    g,
    _,
    v = (e) => (o + (l ? s - e : e)) % a,
    y = () => {
      h !== g && (e.lineTo(u, g), e.lineTo(u, h), e.lineTo(u, _));
    };
  for (c && ((p = i[v(0)]), e.moveTo(p.x, p.y)), f = 0; f <= s; ++f) {
    if (((p = i[v(f)]), p.skip)) continue;
    let t = p.x,
      n = p.y,
      r = t | 0;
    (r === m
      ? (n < h ? (h = n) : n > g && (g = n), (u = (d * u + t) / ++d))
      : (y(), e.lineTo(t, n), (m = r), (d = 0), (h = g = n)),
      (_ = n));
  }
  y();
}
function Lr(e) {
  let t = e.options,
    n = t.borderDash && t.borderDash.length;
  return !e._decimated &&
    !e._loop &&
    !t.tension &&
    t.cubicInterpolationMode !== `monotone` &&
    !t.stepped &&
    !n
    ? Ir
    : Fr;
}
function Rr(e) {
  return e.stepped
    ? L
    : e.tension || e.cubicInterpolationMode === `monotone`
      ? He
      : xe;
}
function zr(e, t, n, r) {
  let i = t._path;
  (i || ((i = t._path = new Path2D()), t.path(i, n, r) && i.closePath()),
    jr(e, t.options),
    e.stroke(i));
}
function Br(e, t, n, r) {
  let { segments: i, options: a } = t,
    o = Lr(t);
  for (let s of i)
    (jr(e, a, s.style),
      e.beginPath(),
      o(e, t, s, { start: n, end: n + r - 1 }) && e.closePath(),
      e.stroke());
}
function Vr(e, t, n, r) {
  Ea && !t.options.segment ? zr(e, t, n, r) : Br(e, t, n, r);
}
function Hr(e, t, n, r) {
  let i = e.options,
    { [n]: a } = e.getProps([n], r);
  return Math.abs(t - a) < i.radius + i.hitRadius;
}
function Ur(e, t) {
  return (t && (Ue(t) ? Array.prototype.push.apply(e, t) : e.push(t)), e);
}
function Wr(e) {
  return (typeof e == `string` || e instanceof String) &&
    e.indexOf(`
`) > -1
    ? e.split(`
`)
    : e;
}
function Gr(e, t) {
  let { element: n, datasetIndex: r, index: i } = t,
    a = e.getDatasetMeta(r).controller,
    { label: o, value: s } = a.getLabelAndValue(i);
  return {
    chart: e,
    label: o,
    parsed: a.getParsed(i),
    raw: e.data.datasets[r].data[i],
    formattedValue: s,
    dataset: a.getDataset(),
    dataIndex: i,
    datasetIndex: r,
    element: n,
  };
}
function Kr(e, t) {
  let n = e.chart.ctx,
    { body: r, footer: i, title: a } = e,
    { boxWidth: o, boxHeight: s } = t,
    c = R(t.bodyFont),
    l = R(t.titleFont),
    u = R(t.footerFont),
    d = a.length,
    f = i.length,
    p = r.length,
    m = wt(t.padding),
    h = m.height,
    g = 0,
    _ = r.reduce(
      (e, t) => e + t.before.length + t.lines.length + t.after.length,
      0,
    );
  if (
    ((_ += e.beforeBody.length + e.afterBody.length),
    d &&
      (h += d * l.lineHeight + (d - 1) * t.titleSpacing + t.titleMarginBottom),
    _)
  ) {
    let e = t.displayColors ? Math.max(s, c.lineHeight) : c.lineHeight;
    h += p * e + (_ - p) * c.lineHeight + (_ - 1) * t.bodySpacing;
  }
  f && (h += t.footerMarginTop + f * u.lineHeight + (f - 1) * t.footerSpacing);
  let v = 0,
    y = function (e) {
      g = Math.max(g, n.measureText(e).width + v);
    };
  return (
    n.save(),
    (n.font = l.string),
    J(e.title, y),
    (n.font = c.string),
    J(e.beforeBody.concat(e.afterBody), y),
    (v = t.displayColors ? o + 2 + t.boxPadding : 0),
    J(r, (e) => {
      (J(e.before, y), J(e.lines, y), J(e.after, y));
    }),
    (v = 0),
    (n.font = u.string),
    J(e.footer, y),
    n.restore(),
    (g += m.width),
    { width: g, height: h }
  );
}
function qr(e, t) {
  let { y: n, height: r } = t;
  return n < r / 2 ? `top` : n > e.height - r / 2 ? `bottom` : `center`;
}
function Jr(e, t, n, r) {
  let { x: i, width: a } = r,
    o = n.caretSize + n.caretPadding;
  if ((e === `left` && i + a + o > t.width) || (e === `right` && i - a - o < 0))
    return !0;
}
function Yr(e, t, n, r) {
  let { x: i, width: a } = n,
    {
      width: o,
      chartArea: { left: s, right: c },
    } = e,
    l = `center`;
  return (
    r === `center`
      ? (l = i <= (s + c) / 2 ? `left` : `right`)
      : i <= a / 2
        ? (l = `left`)
        : i >= o - a / 2 && (l = `right`),
    Jr(l, e, t, n) && (l = `center`),
    l
  );
}
function Xr(e, t, n) {
  let r = n.yAlign || t.yAlign || qr(e, n);
  return { xAlign: n.xAlign || t.xAlign || Yr(e, t, n, r), yAlign: r };
}
function Zr(e, t) {
  let { x: n, width: r } = e;
  return (t === `right` ? (n -= r) : t === `center` && (n -= r / 2), n);
}
function Qr(e, t, n) {
  let { y: r, height: i } = e;
  return (t === `top` ? (r += n) : (r -= t === `bottom` ? i + n : i / 2), r);
}
function $r(e, t, n, r) {
  let { caretSize: i, caretPadding: a, cornerRadius: o } = e,
    { xAlign: s, yAlign: c } = n,
    l = i + a,
    { topLeft: u, topRight: d, bottomLeft: f, bottomRight: p } = ke(o),
    m = Zr(t, s),
    h = Qr(t, c, l);
  return (
    c === `center`
      ? s === `left`
        ? (m += l)
        : s === `right` && (m -= l)
      : s === `left`
        ? (m -= Math.max(u, f) + i)
        : s === `right` && (m += Math.max(d, p) + i),
    { x: ye(m, 0, r.width - t.width), y: ye(h, 0, r.height - t.height) }
  );
}
function ei(e, t, n) {
  let r = wt(n.padding);
  return t === `center`
    ? e.x + e.width / 2
    : t === `right`
      ? e.x + e.width - r.right
      : e.x + r.left;
}
function ti(e) {
  return Ur([], Wr(e));
}
function ni(e, t, n) {
  return Me(e, { tooltip: t, tooltipItems: n, type: `tooltip` });
}
function ri(e, t) {
  let n = t && t.dataset && t.dataset.tooltip && t.dataset.tooltip.callbacks;
  return n ? e.override(n) : e;
}
function Y(e, t, n, r) {
  let i = e[t].call(n, r);
  return i === void 0 ? Aa[t].call(n, r) : i;
}
function ii(e, t) {
  let n = [],
    {
      bounds: r,
      step: i,
      min: a,
      max: o,
      precision: s,
      count: c,
      maxTicks: l,
      maxDigits: u,
      includeBounds: d,
    } = e,
    f = i || 1,
    p = l - 1,
    { min: m, max: h } = t,
    g = !q(a),
    _ = !q(o),
    v = !q(c),
    y = (h - m) / (u + 1),
    b = Te((h - m) / p / f) * f,
    x,
    S,
    C,
    w;
  if (b < 1e-14 && !g && !_) return [{ value: m }, { value: h }];
  ((w = Math.ceil(h / b) - Math.floor(m / b)),
    w > p && (b = Te((w * b) / p / f) * f),
    q(s) || ((x = 10 ** s), (b = Math.ceil(b * x) / x)),
    r === `ticks`
      ? ((S = Math.floor(m / b) * b), (C = Math.ceil(h / b) * b))
      : ((S = m), (C = h)),
    g && _ && i && Ae((o - a) / i, b / 1e3)
      ? ((w = Math.round(Math.min((o - a) / b, l))),
        (b = (o - a) / w),
        (S = a),
        (C = o))
      : v
        ? ((S = g ? a : S), (C = _ ? o : C), (w = c - 1), (b = (C - S) / w))
        : ((w = (C - S) / b),
          (w = De(w, Math.round(w), b / 1e3) ? Math.round(w) : Math.ceil(w))));
  let T = Math.max(U(b), U(S));
  ((x = 10 ** (q(s) ? T : s)),
    (S = Math.round(S * x) / x),
    (C = Math.round(C * x) / x));
  let E = 0;
  for (
    g &&
    (d && S !== a
      ? (n.push({ value: a }),
        S < a && E++,
        De(Math.round((S + E * b) * x) / x, a, ai(a, y, e)) && E++)
      : S < a && E++);
    E < w;
    ++E
  ) {
    let e = Math.round((S + E * b) * x) / x;
    if (_ && e > o) break;
    n.push({ value: e });
  }
  return (
    _ && d && C !== o
      ? n.length && De(n[n.length - 1].value, o, ai(o, y, e))
        ? (n[n.length - 1].value = o)
        : n.push({ value: o })
      : (!_ || C === o) && n.push({ value: C }),
    n
  );
}
function ai(e, t, { horizontal: n, minRotation: r }) {
  let i = A(r),
    a = (n ? Math.sin(i) : Math.cos(i)) || 0.001,
    o = 0.75 * t * (`` + e).length;
  return Math.min(t / a, o);
}
function oi(e) {
  return e / 10 ** Fa(e) == 1;
}
function si(e, t, n) {
  let r = 10 ** n,
    i = Math.floor(e / r);
  return Math.ceil(t / r) - i;
}
function ci(e, t) {
  let n = t - e,
    r = Fa(n);
  for (; si(e, t, r) > 10; ) r++;
  for (; si(e, t, r) < 10; ) r--;
  return Math.min(r, Fa(e));
}
function li(e, { min: t, max: n }) {
  t = K(e.min, t);
  let r = [],
    i = Fa(t),
    a = ci(t, n),
    o = a < 0 ? 10 ** Math.abs(a) : 1,
    s = 10 ** a,
    c = i > a ? 10 ** i : 0,
    l = Math.round((t - c) * o) / o,
    u = Math.floor((t - c) / s / 10) * s * 10,
    d = Math.floor((l - u) / 10 ** a),
    f = K(e.min, Math.round((c + u + d * 10 ** a) * o) / o);
  for (; f < n; )
    (r.push({ value: f, major: oi(f), significand: d }),
      d >= 10 ? (d = d < 15 ? 15 : 20) : d++,
      d >= 20 && (a++, (d = 2), (o = a >= 0 ? 1 : o)),
      (f = Math.round((c + u + d * 10 ** a) * o) / o));
  let p = K(e.max, f);
  return (r.push({ value: p, major: oi(p), significand: d }), r);
}
function ui(e) {
  let t = e.ticks;
  if (t.display && e.display) {
    let e = wt(t.backdropPadding);
    return I(t.font && t.font.size, H.font.size) + e.height;
  }
  return 0;
}
function di(e, t, n) {
  return (
    (n = Ue(n) ? n : [n]),
    { w: Xe(e, t.string, n), h: n.length * t.lineHeight }
  );
}
function fi(e, t, n, r, i) {
  return e === r || e === i
    ? { start: t - n / 2, end: t + n / 2 }
    : e < r || e > i
      ? { start: t - n, end: t }
      : { start: t, end: t + n };
}
function pi(e) {
  let t = {
      l: e.left + e._padding.left,
      r: e.right - e._padding.right,
      t: e.top + e._padding.top,
      b: e.bottom - e._padding.bottom,
    },
    n = Object.assign({}, t),
    r = [],
    i = [],
    a = e._pointLabels.length,
    o = e.options.pointLabels,
    s = o.centerPointLabels ? tt / a : 0;
  for (let c = 0; c < a; c++) {
    let a = o.setContext(e.getPointLabelContext(c));
    i[c] = a.padding;
    let l = e.getPointPosition(c, e.drawingArea + i[c], s),
      u = R(a.font),
      d = di(e.ctx, u, e._pointLabels[c]);
    r[c] = d;
    let f = _e(e.getIndexAngle(c) + s),
      p = Math.round(me(f));
    mi(n, t, f, fi(p, l.x, d.w, 0, 180), fi(p, l.y, d.h, 90, 270));
  }
  (e.setCenterPoint(t.l - n.l, n.r - t.r, t.t - n.t, n.b - t.b),
    (e._pointLabelItems = _i(e, r, i)));
}
function mi(e, t, n, r, i) {
  let a = Math.abs(Math.sin(n)),
    o = Math.abs(Math.cos(n)),
    s = 0,
    c = 0;
  (r.start < t.l
    ? ((s = (t.l - r.start) / a), (e.l = Math.min(e.l, t.l - s)))
    : r.end > t.r && ((s = (r.end - t.r) / a), (e.r = Math.max(e.r, t.r + s))),
    i.start < t.t
      ? ((c = (t.t - i.start) / o), (e.t = Math.min(e.t, t.t - c)))
      : i.end > t.b &&
        ((c = (i.end - t.b) / o), (e.b = Math.max(e.b, t.b + c))));
}
function hi(e, t, n) {
  let r = e.drawingArea,
    { extra: i, additionalAngle: a, padding: o, size: s } = n,
    c = e.getPointPosition(t, r + i + o, a),
    l = Math.round(me(_e(c.angle + dt))),
    u = bi(c.y, s.h, l),
    d = vi(l),
    f = yi(c.x, s.w, d);
  return {
    visible: !0,
    x: c.x,
    y: u,
    textAlign: d,
    left: f,
    top: u,
    right: f + s.w,
    bottom: u + s.h,
  };
}
function gi(e, t) {
  if (!t) return !0;
  let { left: n, top: r, right: i, bottom: a } = e;
  return !(
    M({ x: n, y: r }, t) ||
    M({ x: n, y: a }, t) ||
    M({ x: i, y: r }, t) ||
    M({ x: i, y: a }, t)
  );
}
function _i(e, t, n) {
  let r = [],
    i = e._pointLabels.length,
    a = e.options,
    { centerPointLabels: o, display: s } = a.pointLabels,
    c = { extra: ui(a) / 2, additionalAngle: o ? tt / i : 0 },
    l;
  for (let a = 0; a < i; a++) {
    ((c.padding = n[a]), (c.size = t[a]));
    let i = hi(e, a, c);
    (r.push(i), s === `auto` && ((i.visible = gi(i, l)), i.visible && (l = i)));
  }
  return r;
}
function vi(e) {
  return e === 0 || e === 180 ? `center` : e < 180 ? `left` : `right`;
}
function yi(e, t, n) {
  return (n === `right` ? (e -= t) : n === `center` && (e -= t / 2), e);
}
function bi(e, t, n) {
  return (
    n === 90 || n === 270 ? (e -= t / 2) : (n > 270 || n < 90) && (e -= t),
    e
  );
}
function xi(e, t, n) {
  let { left: r, top: i, right: a, bottom: o } = n,
    { backdropColor: s } = t;
  if (!q(s)) {
    let n = ke(t.borderRadius),
      c = wt(t.backdropPadding);
    e.fillStyle = s;
    let l = r - c.left,
      u = i - c.top,
      d = a - r + c.width,
      f = o - i + c.height;
    Object.values(n).some((e) => e !== 0)
      ? (e.beginPath(), se(e, { x: l, y: u, w: d, h: f, radius: n }), e.fill())
      : e.fillRect(l, u, d, f);
  }
}
function Si(e, t) {
  let {
    ctx: n,
    options: { pointLabels: r },
  } = e;
  for (let i = t - 1; i >= 0; i--) {
    let t = e._pointLabelItems[i];
    if (!t.visible) continue;
    let a = r.setContext(e.getPointLabelContext(i));
    xi(n, a, t);
    let o = R(a.font),
      { x: s, y: c, textAlign: l } = t;
    ie(n, e._pointLabels[i], s, c + o.lineHeight / 2, o, {
      color: a.color,
      textAlign: l,
      textBaseline: `middle`,
    });
  }
}
function Ci(e, t, n, r) {
  let { ctx: i } = e;
  if (n) i.arc(e.xCenter, e.yCenter, t, 0, st);
  else {
    let n = e.getPointPosition(0, t);
    i.moveTo(n.x, n.y);
    for (let a = 1; a < r; a++)
      ((n = e.getPointPosition(a, t)), i.lineTo(n.x, n.y));
  }
}
function wi(e, t, n, r, i) {
  let a = e.ctx,
    o = t.circular,
    { color: s, lineWidth: c } = t;
  (!o && !r) ||
    !s ||
    !c ||
    n < 0 ||
    (a.save(),
    (a.strokeStyle = s),
    (a.lineWidth = c),
    a.setLineDash(i.dash || []),
    (a.lineDashOffset = i.dashOffset),
    a.beginPath(),
    Ci(e, n, o, r),
    a.closePath(),
    a.stroke(),
    a.restore());
}
function Ti(e, t, n) {
  return Me(e, { label: n, index: t, type: `pointLabel` });
}
function Ei(e, t) {
  return e - t;
}
function Di(e, t) {
  if (q(t)) return null;
  let n = e._adapter,
    { parser: r, round: i, isoWeekday: a } = e._parseOpts,
    o = t;
  return (
    typeof r == `function` && (o = r(o)),
    G(o) || (o = typeof r == `string` ? n.parse(o, r) : n.parse(o)),
    o === null
      ? null
      : (i &&
          (o =
            i === `week` && (Ke(a) || a === !0)
              ? n.startOf(o, `isoWeek`, a)
              : n.startOf(o, i)),
        +o)
  );
}
function Oi(e, t, n, r) {
  let i = X.length;
  for (let a = X.indexOf(e); a < i - 1; ++a) {
    let e = La[X[a]],
      i = e.steps ? e.steps : 2 ** 53 - 1;
    if (e.common && Math.ceil((n - t) / (i * e.size)) <= r) return X[a];
  }
  return X[i - 1];
}
function ki(e, t, n, r, i) {
  for (let a = X.length - 1; a >= X.indexOf(n); a--) {
    let n = X[a];
    if (La[n].common && e._adapter.diff(i, r, n) >= t - 1) return n;
  }
  return X[n ? X.indexOf(n) : 0];
}
function Ai(e) {
  for (let t = X.indexOf(e) + 1, n = X.length; t < n; ++t)
    if (La[X[t]].common) return X[t];
}
function ji(e, t, n) {
  if (!n) e[t] = !0;
  else if (n.length) {
    let { lo: r, hi: i } = ee(n, t),
      a = n[r] >= t ? n[r] : n[i];
    e[a] = !0;
  }
}
function Mi(e, t, n, r) {
  let i = e._adapter,
    a = +i.startOf(t[0].value, r),
    o = t[t.length - 1].value,
    s,
    c;
  for (s = a; s <= o; s = +i.add(s, 1, r))
    ((c = n[s]), c >= 0 && (t[c].major = !0));
  return t;
}
function Ni(e, t, n) {
  let r = [],
    i = {},
    a = t.length,
    o,
    s;
  for (o = 0; o < a; ++o)
    ((s = t[o]), (i[s] = o), r.push({ value: s, major: !1 }));
  return a === 0 || !n ? r : Mi(e, r, i, n);
}
function Pi(e, t, n) {
  let r = 0,
    i = e.length - 1,
    a,
    o,
    s,
    c;
  n
    ? (t >= e[r].pos && t <= e[i].pos && ({ lo: r, hi: i } = Je(e, `pos`, t)),
      ({ pos: a, time: s } = e[r]),
      ({ pos: o, time: c } = e[i]))
    : (t >= e[r].time &&
        t <= e[i].time &&
        ({ lo: r, hi: i } = Je(e, `time`, t)),
      ({ time: a, pos: s } = e[r]),
      ({ time: o, pos: c } = e[i]));
  let l = o - a;
  return l ? s + ((c - s) * (t - a)) / l : s;
}
var Fi,
  Ii,
  Li,
  Ri,
  zi,
  Bi,
  Vi,
  Hi,
  Ui,
  Wi,
  Gi,
  Ki,
  qi,
  Ji,
  Yi,
  Xi,
  Zi,
  Qi,
  $i,
  ea,
  ta,
  na,
  ra,
  ia,
  aa,
  oa,
  sa,
  ca,
  la,
  ua,
  da,
  fa,
  pa,
  ma,
  ha,
  ga,
  _a,
  va,
  ya,
  ba,
  xa,
  Sa,
  Ca,
  wa,
  Ta,
  Ea,
  Da,
  Oa,
  ka,
  Aa,
  ja,
  Ma,
  Na,
  Pa,
  Fa,
  Ia,
  La,
  X,
  Ra;
function za() {
  return (za = e(() => {
    (Be(),
      (Fi = class {
        constructor() {
          ((this._request = null),
            (this._charts = new Map()),
            (this._running = !1),
            (this._lastDate = void 0));
        }
        _notify(e, t, n, r) {
          let i = t.listeners[r],
            a = t.duration;
          i.forEach((r) =>
            r({
              chart: e,
              initial: t.initial,
              numSteps: a,
              currentStep: Math.min(n - t.start, a),
            }),
          );
        }
        _refresh() {
          this._request ||=
            ((this._running = !0),
            be.call(window, () => {
              (this._update(),
                (this._request = null),
                this._running && this._refresh());
            }));
        }
        _update(e = Date.now()) {
          let t = 0;
          (this._charts.forEach((n, r) => {
            if (!n.running || !n.items.length) return;
            let i = n.items,
              a = i.length - 1,
              o = !1,
              s;
            for (; a >= 0; --a)
              ((s = i[a]),
                s._active
                  ? (s._total > n.duration && (n.duration = s._total),
                    s.tick(e),
                    (o = !0))
                  : ((i[a] = i[i.length - 1]), i.pop()));
            (o && (r.draw(), this._notify(r, n, e, `progress`)),
              i.length ||
                ((n.running = !1),
                this._notify(r, n, e, `complete`),
                (n.initial = !1)),
              (t += i.length));
          }),
            (this._lastDate = e),
            t === 0 && (this._running = !1));
        }
        _getAnims(e) {
          let t = this._charts,
            n = t.get(e);
          return (
            n ||
              ((n = {
                running: !1,
                initial: !0,
                items: [],
                listeners: { complete: [], progress: [] },
              }),
              t.set(e, n)),
            n
          );
        }
        listen(e, t, n) {
          this._getAnims(e).listeners[t].push(n);
        }
        add(e, t) {
          t && t.length && this._getAnims(e).items.push(...t);
        }
        has(e) {
          return this._getAnims(e).items.length > 0;
        }
        start(e) {
          let t = this._charts.get(e);
          t &&
            ((t.running = !0),
            (t.start = Date.now()),
            (t.duration = t.items.reduce(
              (e, t) => Math.max(e, t._duration),
              0,
            )),
            this._refresh());
        }
        running(e) {
          if (!this._running) return !1;
          let t = this._charts.get(e);
          return !(!t || !t.running || !t.items.length);
        }
        stop(e) {
          let t = this._charts.get(e);
          if (!t || !t.items.length) return;
          let n = t.items,
            r = n.length - 1;
          for (; r >= 0; --r) n[r].cancel();
          ((t.items = []), this._notify(e, t, Date.now(), `complete`));
        }
        remove(e) {
          return this._charts.delete(e);
        }
      }),
      (Ii = new Fi()),
      (Li = `transparent`),
      (Ri = {
        boolean(e, t, n) {
          return n > 0.5 ? t : e;
        },
        color(e, t, n) {
          let r = de(e || Li),
            i = r.valid && de(t || Li);
          return i && i.valid ? i.mix(r, n).hexString() : t;
        },
        number(e, t, n) {
          return e + (t - e) * n;
        },
      }),
      (zi = class {
        constructor(e, t, n, r) {
          let i = t[n];
          r = Ze([e.to, r, i, e.from]);
          let a = Ze([e.from, i, r]);
          ((this._active = !0),
            (this._fn = e.fn || Ri[e.type || typeof a]),
            (this._easing = ct[e.easing] || ct.linear),
            (this._start = Math.floor(Date.now() + (e.delay || 0))),
            (this._duration = this._total = Math.floor(e.duration)),
            (this._loop = !!e.loop),
            (this._target = t),
            (this._prop = n),
            (this._from = a),
            (this._to = r),
            (this._promises = void 0));
        }
        active() {
          return this._active;
        }
        update(e, t, n) {
          if (this._active) {
            this._notify(!1);
            let r = this._target[this._prop],
              i = n - this._start,
              a = this._duration - i;
            ((this._start = n),
              (this._duration = Math.floor(Math.max(a, e.duration))),
              (this._total += i),
              (this._loop = !!e.loop),
              (this._to = Ze([e.to, t, r, e.from])),
              (this._from = Ze([e.from, r, t])));
          }
        }
        cancel() {
          this._active &&
            (this.tick(Date.now()), (this._active = !1), this._notify(!1));
        }
        tick(e) {
          let t = e - this._start,
            n = this._duration,
            r = this._prop,
            i = this._from,
            a = this._loop,
            o = this._to,
            s;
          if (((this._active = i !== o && (a || t < n)), !this._active)) {
            ((this._target[r] = o), this._notify(!0));
            return;
          }
          if (t < 0) {
            this._target[r] = i;
            return;
          }
          ((s = (t / n) % 2),
            (s = a && s > 1 ? 2 - s : s),
            (s = this._easing(Math.min(1, Math.max(0, s)))),
            (this._target[r] = this._fn(i, o, s)));
        }
        wait() {
          let e = (this._promises ||= []);
          return new Promise((t, n) => {
            e.push({ res: t, rej: n });
          });
        }
        _notify(e) {
          let t = e ? `res` : `rej`,
            n = this._promises || [];
          for (let e = 0; e < n.length; e++) n[e][t]();
        }
      }),
      (Bi = class {
        constructor(e, t) {
          ((this._chart = e),
            (this._properties = new Map()),
            this.configure(t));
        }
        configure(e) {
          if (!W(e)) return;
          let t = Object.keys(H.animation),
            n = this._properties;
          Object.getOwnPropertyNames(e).forEach((r) => {
            let i = e[r];
            if (!W(i)) return;
            let a = {};
            for (let e of t) a[e] = i[e];
            ((Ue(i.properties) && i.properties) || [r]).forEach((e) => {
              (e === r || !n.has(e)) && n.set(e, a);
            });
          });
        }
        _animateOptions(e, t) {
          let n = t.options,
            r = Lt(e, n);
          if (!r) return [];
          let i = this._createAnimations(r, n);
          return (
            n.$shared &&
              It(e.options.$animations, n).then(
                () => {
                  e.options = n;
                },
                () => {},
              ),
            i
          );
        }
        _createAnimations(e, t) {
          let n = this._properties,
            r = [],
            i = (e.$animations ||= {}),
            a = Object.keys(t),
            o = Date.now(),
            s;
          for (s = a.length - 1; s >= 0; --s) {
            let c = a[s];
            if (c.charAt(0) === `$`) continue;
            if (c === `options`) {
              r.push(...this._animateOptions(e, t));
              continue;
            }
            let l = t[c],
              u = i[c],
              d = n.get(c);
            if (u) {
              if (d && u.active()) {
                u.update(d, l, o);
                continue;
              }
              u.cancel();
            }
            if (!d || !d.duration) {
              e[c] = l;
              continue;
            }
            ((i[c] = u = new zi(d, e, c, l)), r.push(u));
          }
          return r;
        }
        update(e, t) {
          if (this._properties.size === 0) {
            Object.assign(e, t);
            return;
          }
          let n = this._createAnimations(e, t);
          if (n.length) return (Ii.add(this._chart, n), !0);
        }
      }),
      (Vi = (e) => e === `reset` || e === `none`),
      (Hi = (e, t) => (t ? e : Object.assign({}, e))),
      (Ui = (e, t, n) =>
        e && !t.hidden && t._stacked && { keys: Vt(n, !0), values: null }),
      (Wi = class {
        static defaults = {};
        static datasetElementType = null;
        static dataElementType = null;
        constructor(e, t) {
          ((this.chart = e),
            (this._ctx = e.ctx),
            (this.index = t),
            (this._cachedDataOpts = {}),
            (this._cachedMeta = this.getMeta()),
            (this._type = this._cachedMeta.type),
            (this.options = void 0),
            (this._parsing = !1),
            (this._data = void 0),
            (this._objectData = void 0),
            (this._sharedOptions = void 0),
            (this._drawStart = void 0),
            (this._drawCount = void 0),
            (this.enableOptionSharing = !1),
            (this.supportsDecimation = !1),
            (this.$context = void 0),
            (this._syncList = []),
            (this.datasetElementType = new.target.datasetElementType),
            (this.dataElementType = new.target.dataElementType),
            this.initialize());
        }
        initialize() {
          let e = this._cachedMeta;
          (this.configure(),
            this.linkScales(),
            (e._stacked = Wt(e.vScale, e)),
            this.addElements(),
            this.options.fill &&
              !this.chart.isPluginEnabled(`filler`) &&
              console.warn(
                `Tried to use the 'fill' option without the 'Filler' plugin enabled. Please import and register the 'Filler' plugin and make sure it is not disabled in the options`,
              ));
        }
        updateIndex(e) {
          (this.index !== e && $t(this._cachedMeta), (this.index = e));
        }
        linkScales() {
          let e = this.chart,
            t = this._cachedMeta,
            n = this.getDataset(),
            r = (e, t, n, r) => (e === `x` ? t : e === `r` ? r : n),
            i = (t.xAxisID = I(n.xAxisID, Xt(e, `x`))),
            a = (t.yAxisID = I(n.yAxisID, Xt(e, `y`))),
            o = (t.rAxisID = I(n.rAxisID, Xt(e, `r`))),
            s = t.indexAxis,
            c = (t.iAxisID = r(s, i, a, o)),
            l = (t.vAxisID = r(s, a, i, o));
          ((t.xScale = this.getScaleForId(i)),
            (t.yScale = this.getScaleForId(a)),
            (t.rScale = this.getScaleForId(o)),
            (t.iScale = this.getScaleForId(c)),
            (t.vScale = this.getScaleForId(l)));
        }
        getDataset() {
          return this.chart.data.datasets[this.index];
        }
        getMeta() {
          return this.chart.getDatasetMeta(this.index);
        }
        getScaleForId(e) {
          return this.chart.scales[e];
        }
        _getOtherScale(e) {
          let t = this._cachedMeta;
          return e === t.iScale ? t.vScale : t.iScale;
        }
        reset() {
          this._update(`reset`);
        }
        _destroy() {
          let e = this._cachedMeta;
          (this._data && V(this._data, this), e._stacked && $t(e));
        }
        _dataCheck() {
          let e = this.getDataset(),
            t = (e.data ||= []),
            n = this._data;
          if (W(t)) {
            let e = this._cachedMeta;
            this._data = Ut(t, e);
          } else if (n !== t) {
            if (n) {
              V(n, this);
              let e = this._cachedMeta;
              ($t(e), (e._parsed = []));
            }
            (t && Object.isExtensible(t) && gt(t, this),
              (this._syncList = []),
              (this._data = t));
          }
        }
        addElements() {
          let e = this._cachedMeta;
          (this._dataCheck(),
            this.datasetElementType &&
              (e.dataset = new this.datasetElementType()));
        }
        buildOrUpdateElements(e) {
          let t = this._cachedMeta,
            n = this.getDataset(),
            r = !1;
          this._dataCheck();
          let i = t._stacked;
          ((t._stacked = Wt(t.vScale, t)),
            t.stack !== n.stack && ((r = !0), $t(t), (t.stack = n.stack)),
            this._resyncElements(e),
            (r || i !== t._stacked) &&
              (Yt(this, t._parsed), (t._stacked = Wt(t.vScale, t))));
        }
        configure() {
          let e = this.chart.config,
            t = e.datasetScopeKeys(this._type),
            n = e.getOptionScopes(this.getDataset(), t, !0);
          ((this.options = e.createResolver(n, this.getContext())),
            (this._parsing = this.options.parsing),
            (this._cachedDataOpts = {}));
        }
        parse(e, t) {
          let { _cachedMeta: n, _data: r } = this,
            { iScale: i, _stacked: a } = n,
            o = i.axis,
            s = (e === 0 && t === r.length) || n._sorted,
            c = e > 0 && n._parsed[e - 1],
            l,
            u,
            d;
          if (this._parsing === !1)
            ((n._parsed = r), (n._sorted = !0), (d = r));
          else {
            d = Ue(r[e])
              ? this.parseArrayData(n, r, e, t)
              : W(r[e])
                ? this.parseObjectData(n, r, e, t)
                : this.parsePrimitiveData(n, r, e, t);
            let i = () => u[o] === null || (c && u[o] < c[o]);
            for (l = 0; l < t; ++l)
              ((n._parsed[l + e] = u = d[l]), s && (i() && (s = !1), (c = u)));
            n._sorted = s;
          }
          a && Yt(this, d);
        }
        parsePrimitiveData(e, t, n, r) {
          let { iScale: i, vScale: a } = e,
            o = i.axis,
            s = a.axis,
            c = i.getLabels(),
            l = i === a,
            u = Array(r),
            d,
            f,
            p;
          for (d = 0, f = r; d < f; ++d)
            ((p = d + n),
              (u[d] = { [o]: l || i.parse(c[p], p), [s]: a.parse(t[p], p) }));
          return u;
        }
        parseArrayData(e, t, n, r) {
          let { xScale: i, yScale: a } = e,
            o = Array(r),
            s,
            c,
            l,
            u;
          for (s = 0, c = r; s < c; ++s)
            ((l = s + n),
              (u = t[l]),
              (o[s] = { x: i.parse(u[0], l), y: a.parse(u[1], l) }));
          return o;
        }
        parseObjectData(e, t, n, r) {
          let { xScale: i, yScale: a } = e,
            { xAxisKey: o = `x`, yAxisKey: s = `y` } = this._parsing,
            c = Array(r),
            l,
            u,
            d,
            f;
          for (l = 0, u = r; l < u; ++l)
            ((d = l + n),
              (f = t[d]),
              (c[l] = { x: i.parse(te(f, o), d), y: a.parse(te(f, s), d) }));
          return c;
        }
        getParsed(e) {
          return this._cachedMeta._parsed[e];
        }
        getDataElement(e) {
          return this._cachedMeta.data[e];
        }
        applyStack(e, t, n) {
          let r = this.chart,
            i = this._cachedMeta,
            a = t[e.axis];
          return Ht(
            { keys: Vt(r, !0), values: t._stacks[e.axis]._visualValues },
            a,
            i.index,
            { mode: n },
          );
        }
        updateRangeFromParsed(e, t, n, r) {
          let i = n[t.axis],
            a = i === null ? NaN : i,
            o = r && n._stacks[t.axis];
          (r && o && ((r.values = o), (a = Ht(r, i, this._cachedMeta.index))),
            (e.min = Math.min(e.min, a)),
            (e.max = Math.max(e.max, a)));
        }
        getMinMax(e, t) {
          let n = this._cachedMeta,
            r = n._parsed,
            i = n._sorted && e === n.iScale,
            a = r.length,
            o = this._getOtherScale(e),
            s = Ui(t, n, this.chart),
            c = { min: 1 / 0, max: -1 / 0 },
            { min: l, max: u } = Kt(o),
            d,
            f;
          function p() {
            f = r[d];
            let t = f[o.axis];
            return !G(f[e.axis]) || l > t || u < t;
          }
          for (
            d = 0;
            d < a && !(!p() && (this.updateRangeFromParsed(c, e, f, s), i));
            ++d
          );
          if (i) {
            for (d = a - 1; d >= 0; --d)
              if (!p()) {
                this.updateRangeFromParsed(c, e, f, s);
                break;
              }
          }
          return c;
        }
        getAllParsedValues(e) {
          let t = this._cachedMeta._parsed,
            n = [],
            r,
            i,
            a;
          for (r = 0, i = t.length; r < i; ++r)
            ((a = t[r][e.axis]), G(a) && n.push(a));
          return n;
        }
        getMaxOverflow() {
          return !1;
        }
        getLabelAndValue(e) {
          let t = this._cachedMeta,
            n = t.iScale,
            r = t.vScale,
            i = this.getParsed(e);
          return {
            label: n ? `` + n.getLabelForValue(i[n.axis]) : ``,
            value: r ? `` + r.getLabelForValue(i[r.axis]) : ``,
          };
        }
        _update(e) {
          let t = this._cachedMeta;
          (this.update(e || `default`),
            (t._clip = Bt(
              I(
                this.options.clip,
                zt(t.xScale, t.yScale, this.getMaxOverflow()),
              ),
            )));
        }
        update(e) {}
        draw() {
          let e = this._ctx,
            t = this.chart,
            n = this._cachedMeta,
            r = n.data || [],
            i = t.chartArea,
            a = [],
            o = this._drawStart || 0,
            s = this._drawCount || r.length - o,
            c = this.options.drawActiveElementsOnTop,
            l;
          for (n.dataset && n.dataset.draw(e, i, o, s), l = o; l < o + s; ++l) {
            let t = r[l];
            t.hidden || (t.active && c ? a.push(t) : t.draw(e, i));
          }
          for (l = 0; l < a.length; ++l) a[l].draw(e, i);
        }
        getStyle(e, t) {
          let n = t ? `active` : `default`;
          return e === void 0 && this._cachedMeta.dataset
            ? this.resolveDatasetElementOptions(n)
            : this.resolveDataElementOptions(e || 0, n);
        }
        getContext(e, t, n) {
          let r = this.getDataset(),
            i;
          if (e >= 0 && e < this._cachedMeta.data.length) {
            let t = this._cachedMeta.data[e];
            ((i = t.$context ||= Qt(this.getContext(), e, t)),
              (i.parsed = this.getParsed(e)),
              (i.raw = r.data[e]),
              (i.index = i.dataIndex = e));
          } else
            ((i = this.$context ||= Zt(this.chart.getContext(), this.index)),
              (i.dataset = r),
              (i.index = i.datasetIndex = this.index));
          return ((i.active = !!t), (i.mode = n), i);
        }
        resolveDatasetElementOptions(e) {
          return this._resolveElementOptions(this.datasetElementType.id, e);
        }
        resolveDataElementOptions(e, t) {
          return this._resolveElementOptions(this.dataElementType.id, t, e);
        }
        _resolveElementOptions(e, t = `default`, n) {
          let r = t === `active`,
            i = this._cachedDataOpts,
            a = e + `-` + t,
            o = i[a],
            s = this.enableOptionSharing && Ce(n);
          if (o) return Hi(o, s);
          let c = this.chart.config,
            l = c.datasetElementScopeKeys(this._type, e),
            u = r ? [`${e}Hover`, `hover`, e, ``] : [e, ``],
            d = c.getOptionScopes(this.getDataset(), l),
            f = Object.keys(H.elements[e]),
            p = c.resolveNamedOptions(d, f, () => this.getContext(n, r, t), u);
          return (
            p.$shared && ((p.$shared = s), (i[a] = Object.freeze(Hi(p, s)))),
            p
          );
        }
        _resolveAnimations(e, t, n) {
          let r = this.chart,
            i = this._cachedDataOpts,
            a = `animation-${t}`,
            o = i[a];
          if (o) return o;
          let s;
          if (r.options.animation !== !1) {
            let r = this.chart.config,
              i = r.datasetAnimationScopeKeys(this._type, t),
              a = r.getOptionScopes(this.getDataset(), i);
            s = r.createResolver(a, this.getContext(e, n, t));
          }
          let c = new Bi(r, s && s.animations);
          return (s && s._cacheable && (i[a] = Object.freeze(c)), c);
        }
        getSharedOptions(e) {
          if (e.$shared) return (this._sharedOptions ||= Object.assign({}, e));
        }
        includeOptions(e, t) {
          return !t || Vi(e) || this.chart._animationsDisabled;
        }
        _getSharedOptions(e, t) {
          let n = this.resolveDataElementOptions(e, t),
            r = this._sharedOptions,
            i = this.getSharedOptions(n),
            a = this.includeOptions(t, i) || i !== r;
          return (
            this.updateSharedOptions(i, t, n),
            { sharedOptions: i, includeOptions: a }
          );
        }
        updateElement(e, t, n, r) {
          Vi(r)
            ? Object.assign(e, n)
            : this._resolveAnimations(t, r).update(e, n);
        }
        updateSharedOptions(e, t, n) {
          e && !Vi(t) && this._resolveAnimations(void 0, t).update(e, n);
        }
        _setStyle(e, t, n, r) {
          e.active = r;
          let i = this.getStyle(t, r);
          this._resolveAnimations(t, n, r).update(e, {
            options: (!r && this.getSharedOptions(i)) || i,
          });
        }
        removeHoverStyle(e, t, n) {
          this._setStyle(e, n, `active`, !1);
        }
        setHoverStyle(e, t, n) {
          this._setStyle(e, n, `active`, !0);
        }
        _removeDatasetHoverStyle() {
          let e = this._cachedMeta.dataset;
          e && this._setStyle(e, void 0, `active`, !1);
        }
        _setDatasetHoverStyle() {
          let e = this._cachedMeta.dataset;
          e && this._setStyle(e, void 0, `active`, !0);
        }
        _resyncElements(e) {
          let t = this._data,
            n = this._cachedMeta.data;
          for (let [e, t, n] of this._syncList) this[e](t, n);
          this._syncList = [];
          let r = n.length,
            i = t.length,
            a = Math.min(i, r);
          (a && this.parse(0, a),
            i > r
              ? this._insertElements(r, i - r, e)
              : i < r && this._removeElements(i, r - i));
        }
        _insertElements(e, t, n = !0) {
          let r = this._cachedMeta,
            i = r.data,
            a = e + t,
            o,
            s = (e) => {
              for (e.length += t, o = e.length - 1; o >= a; o--)
                e[o] = e[o - t];
            };
          for (s(i), o = e; o < a; ++o) i[o] = new this.dataElementType();
          (this._parsing && s(r._parsed),
            this.parse(e, t),
            n && this.updateElements(i, e, t, `reset`));
        }
        updateElements(e, t, n, r) {}
        _removeElements(e, t) {
          let n = this._cachedMeta;
          if (this._parsing) {
            let r = n._parsed.splice(e, t);
            n._stacked && $t(n, r);
          }
          n.data.splice(e, t);
        }
        _sync(e) {
          if (this._parsing) this._syncList.push(e);
          else {
            let [t, n, r] = e;
            this[t](n, r);
          }
          this.chart._dataChanges.push([this.index, ...e]);
        }
        _onDataPush() {
          let e = arguments.length;
          this._sync([`_insertElements`, this.getDataset().data.length - e, e]);
        }
        _onDataPop() {
          this._sync([`_removeElements`, this._cachedMeta.data.length - 1, 1]);
        }
        _onDataShift() {
          this._sync([`_removeElements`, 0, 1]);
        }
        _onDataSplice(e, t) {
          t && this._sync([`_removeElements`, e, t]);
          let n = arguments.length - 2;
          n && this._sync([`_insertElements`, e, n]);
        }
        _onDataUnshift() {
          this._sync([`_insertElements`, 0, arguments.length]);
        }
      }),
      (Gi = class extends Wi {
        static id = `line`;
        static defaults = {
          datasetElementType: `line`,
          dataElementType: `point`,
          showLine: !0,
          spanGaps: !1,
        };
        static overrides = {
          scales: {
            _index_: { type: `category` },
            _value_: { type: `linear` },
          },
        };
        initialize() {
          ((this.enableOptionSharing = !0),
            (this.supportsDecimation = !0),
            super.initialize());
        }
        update(e) {
          let t = this._cachedMeta,
            { dataset: n, data: r = [], _dataset: i } = t,
            a = this.chart._animationsDisabled,
            { start: o, count: s } = re(t, r, a);
          ((this._drawStart = o),
            (this._drawCount = s),
            le(t) && ((o = 0), (s = r.length)),
            (n._chart = this.chart),
            (n._datasetIndex = this.index),
            (n._decimated = !!i._decimated),
            (n.points = r));
          let c = this.resolveDatasetElementOptions(e);
          (this.options.showLine || (c.borderWidth = 0),
            (c.segment = this.options.segment),
            this.updateElement(n, void 0, { animated: !a, options: c }, e),
            this.updateElements(r, o, s, e));
        }
        updateElements(e, t, n, r) {
          let i = r === `reset`,
            {
              iScale: a,
              vScale: o,
              _stacked: s,
              _dataset: c,
            } = this._cachedMeta,
            { sharedOptions: l, includeOptions: u } = this._getSharedOptions(
              t,
              r,
            ),
            d = a.axis,
            f = o.axis,
            { spanGaps: p, segment: m } = this.options,
            h = Ke(p) ? p : 1 / 0,
            g = this.chart._animationsDisabled || i || r === `none`,
            _ = t + n,
            v = e.length,
            y = t > 0 && this.getParsed(t - 1);
          for (let n = 0; n < v; ++n) {
            let p = e[n],
              v = g ? p : {};
            if (n < t || n >= _) {
              v.skip = !0;
              continue;
            }
            let b = this.getParsed(n),
              x = q(b[f]),
              S = (v[d] = a.getPixelForValue(b[d], n)),
              C = (v[f] =
                i || x
                  ? o.getBasePixel()
                  : o.getPixelForValue(s ? this.applyStack(o, b, s) : b[f], n));
            ((v.skip = isNaN(S) || isNaN(C) || x),
              (v.stop = n > 0 && Math.abs(b[d] - y[d]) > h),
              m && ((v.parsed = b), (v.raw = c.data[n])),
              u &&
                (v.options =
                  l ||
                  this.resolveDataElementOptions(n, p.active ? `active` : r)),
              g || this.updateElement(p, n, v, r),
              (y = b));
          }
        }
        getMaxOverflow() {
          let e = this._cachedMeta,
            t = e.dataset,
            n = (t.options && t.options.borderWidth) || 0,
            r = e.data || [];
          if (!r.length) return n;
          let i = r[0].size(this.resolveDataElementOptions(0)),
            a = r[r.length - 1].size(
              this.resolveDataElementOptions(r.length - 1),
            );
          return Math.max(n, i, a) / 2;
        }
        draw() {
          let e = this._cachedMeta;
          (e.dataset.updateControlPoints(this.chart.chartArea, e.iScale.axis),
            super.draw());
        }
      }),
      (Ki = class extends Wi {
        static id = `scatter`;
        static defaults = {
          datasetElementType: !1,
          dataElementType: `point`,
          showLine: !1,
          fill: !1,
        };
        static overrides = {
          interaction: { mode: `point` },
          scales: { x: { type: `linear` }, y: { type: `linear` } },
        };
        getLabelAndValue(e) {
          let t = this._cachedMeta,
            n = this.chart.data.labels || [],
            { xScale: r, yScale: i } = t,
            a = this.getParsed(e),
            o = r.getLabelForValue(a.x),
            s = i.getLabelForValue(a.y);
          return { label: n[e] || ``, value: `(` + o + `, ` + s + `)` };
        }
        update(e) {
          let t = this._cachedMeta,
            { data: n = [] } = t,
            r = this.chart._animationsDisabled,
            { start: i, count: a } = re(t, n, r);
          if (
            ((this._drawStart = i),
            (this._drawCount = a),
            le(t) && ((i = 0), (a = n.length)),
            this.options.showLine)
          ) {
            this.datasetElementType || this.addElements();
            let { dataset: i, _dataset: a } = t;
            ((i._chart = this.chart),
              (i._datasetIndex = this.index),
              (i._decimated = !!a._decimated),
              (i.points = n));
            let o = this.resolveDatasetElementOptions(e);
            ((o.segment = this.options.segment),
              this.updateElement(i, void 0, { animated: !r, options: o }, e));
          } else this.datasetElementType &&= (delete t.dataset, !1);
          this.updateElements(n, i, a, e);
        }
        addElements() {
          let { showLine: e } = this.options;
          (!this.datasetElementType &&
            e &&
            (this.datasetElementType = this.chart.registry.getElement(`line`)),
            super.addElements());
        }
        updateElements(e, t, n, r) {
          let i = r === `reset`,
            {
              iScale: a,
              vScale: o,
              _stacked: s,
              _dataset: c,
            } = this._cachedMeta,
            l = this.resolveDataElementOptions(t, r),
            u = this.getSharedOptions(l),
            d = this.includeOptions(r, u),
            f = a.axis,
            p = o.axis,
            { spanGaps: m, segment: h } = this.options,
            g = Ke(m) ? m : 1 / 0,
            _ = this.chart._animationsDisabled || i || r === `none`,
            v = t > 0 && this.getParsed(t - 1);
          for (let l = t; l < t + n; ++l) {
            let t = e[l],
              n = this.getParsed(l),
              m = _ ? t : {},
              y = q(n[p]),
              b = (m[f] = a.getPixelForValue(n[f], l)),
              x = (m[p] =
                i || y
                  ? o.getBasePixel()
                  : o.getPixelForValue(s ? this.applyStack(o, n, s) : n[p], l));
            ((m.skip = isNaN(b) || isNaN(x) || y),
              (m.stop = l > 0 && Math.abs(n[f] - v[f]) > g),
              h && ((m.parsed = n), (m.raw = c.data[l])),
              d &&
                (m.options =
                  u ||
                  this.resolveDataElementOptions(l, t.active ? `active` : r)),
              _ || this.updateElement(t, l, m, r),
              (v = n));
          }
          this.updateSharedOptions(u, r, l);
        }
        getMaxOverflow() {
          let e = this._cachedMeta,
            t = e.data || [];
          if (!this.options.showLine) {
            let e = 0;
            for (let n = t.length - 1; n >= 0; --n)
              e = Math.max(e, t[n].size(this.resolveDataElementOptions(n)) / 2);
            return e > 0 && e;
          }
          let n = e.dataset,
            r = (n.options && n.options.borderWidth) || 0;
          if (!t.length) return r;
          let i = t[0].size(this.resolveDataElementOptions(0)),
            a = t[t.length - 1].size(
              this.resolveDataElementOptions(t.length - 1),
            );
          return Math.max(r, i, a) / 2;
        }
      }),
      (qi = class e {
        static override(t) {
          Object.assign(e.prototype, t);
        }
        options;
        constructor(e) {
          this.options = e || {};
        }
        init() {}
        formats() {
          return en();
        }
        parse() {
          return en();
        }
        format() {
          return en();
        }
        add() {
          return en();
        }
        diff() {
          return en();
        }
        startOf() {
          return en();
        }
        endOf() {
          return en();
        }
      }),
      (Ji = { _date: qi }),
      (Yi = {
        evaluateInteractionItems: nn,
        modes: {
          index(e, t, n, r) {
            let i = $e(t, e),
              a = n.axis || `x`,
              o = n.includeInvisible || !1,
              s = n.intersect ? an(e, i, a, r, o) : cn(e, i, a, !1, r, o),
              c = [];
            return s.length
              ? (e.getSortedVisibleDatasetMetas().forEach((e) => {
                  let t = s[0].index,
                    n = e.data[t];
                  n &&
                    !n.skip &&
                    c.push({ element: n, datasetIndex: e.index, index: t });
                }),
                c)
              : [];
          },
          dataset(e, t, n, r) {
            let i = $e(t, e),
              a = n.axis || `xy`,
              o = n.includeInvisible || !1,
              s = n.intersect ? an(e, i, a, r, o) : cn(e, i, a, !1, r, o);
            if (s.length > 0) {
              let t = s[0].datasetIndex,
                n = e.getDatasetMeta(t).data;
              s = [];
              for (let e = 0; e < n.length; ++e)
                s.push({ element: n[e], datasetIndex: t, index: e });
            }
            return s;
          },
          point(e, t, n, r) {
            return an(e, $e(t, e), n.axis || `xy`, r, n.includeInvisible || !1);
          },
          nearest(e, t, n, r) {
            let i = $e(t, e),
              a = n.axis || `xy`,
              o = n.includeInvisible || !1;
            return cn(e, i, a, n.intersect, r, o);
          },
          x(e, t, n, r) {
            return ln(e, $e(t, e), `x`, n.intersect, r);
          },
          y(e, t, n, r) {
            return ln(e, $e(t, e), `y`, n.intersect, r);
          },
        },
      }),
      (Xi = [`left`, `top`, `right`, `bottom`]),
      (Zi = {
        addBox(e, t) {
          ((e.boxes ||= []),
            (t.fullSize = t.fullSize || !1),
            (t.position = t.position || `top`),
            (t.weight = t.weight || 0),
            (t._layers =
              t._layers ||
              function () {
                return [
                  {
                    z: 0,
                    draw(e) {
                      t.draw(e);
                    },
                  },
                ];
              }),
            e.boxes.push(t));
        },
        removeBox(e, t) {
          let n = e.boxes ? e.boxes.indexOf(t) : -1;
          n !== -1 && e.boxes.splice(n, 1);
        },
        configure(e, t, n) {
          ((t.fullSize = n.fullSize),
            (t.position = n.position),
            (t.weight = n.weight));
        },
        update(e, t, n, r) {
          if (!e) return;
          let i = wt(e.options.layout.padding),
            a = Math.max(t - i.width, 0),
            o = Math.max(n - i.height, 0),
            s = gn(e.boxes),
            c = s.vertical,
            l = s.horizontal;
          J(e.boxes, (e) => {
            typeof e.beforeLayout == `function` && e.beforeLayout();
          });
          let u =
              c.reduce(
                (e, t) =>
                  t.box.options && t.box.options.display === !1 ? e : e + 1,
                0,
              ) || 1,
            d = Object.freeze({
              outerWidth: t,
              outerHeight: n,
              padding: i,
              availableWidth: a,
              availableHeight: o,
              vBoxMaxWidth: a / 2 / u,
              hBoxMaxHeight: o / 2,
            }),
            f = Object.assign({}, i);
          vn(f, wt(r));
          let p = Object.assign(
              { maxPadding: f, w: a, h: o, x: i.left, y: i.top },
              i,
            ),
            m = hn(c.concat(l), d);
          (Sn(s.fullSize, p, d, m),
            Sn(c, p, d, m),
            Sn(l, p, d, m) && Sn(c, p, d, m),
            bn(p),
            wn(s.leftAndTop, p, d, m),
            (p.x += p.w),
            (p.y += p.h),
            wn(s.rightAndBottom, p, d, m),
            (e.chartArea = {
              left: p.left,
              top: p.top,
              right: p.left + p.w,
              bottom: p.top + p.h,
              height: p.h,
              width: p.w,
            }),
            J(s.chartArea, (t) => {
              let n = t.box;
              (Object.assign(n, e.chartArea),
                n.update(p.w, p.h, { left: 0, top: 0, right: 0, bottom: 0 }));
            }));
        },
      }),
      (Qi = class {
        acquireContext(e, t) {}
        releaseContext(e) {
          return !1;
        }
        addEventListener(e, t, n) {}
        removeEventListener(e, t, n) {}
        getDevicePixelRatio() {
          return 1;
        }
        getMaximumSize(e, t, n, r) {
          return (
            (t = Math.max(0, t || e.width)),
            (n ||= e.height),
            { width: t, height: Math.max(0, r ? Math.floor(t / r) : n) }
          );
        }
        isAttached(e) {
          return !0;
        }
        updateConfig(e) {}
      }),
      ($i = class extends Qi {
        acquireContext(e) {
          return (e && e.getContext && e.getContext(`2d`)) || null;
        }
        updateConfig(e) {
          e.options.animation = !1;
        }
      }),
      (ea = `$chartjs`),
      (ta = {
        touchstart: `mousedown`,
        touchmove: `mousemove`,
        touchend: `mouseup`,
        pointerenter: `mouseenter`,
        pointerdown: `mousedown`,
        pointermove: `mousemove`,
        pointerup: `mouseup`,
        pointerleave: `mouseout`,
        pointerout: `mouseout`,
      }),
      (na = (e) => e === null || e === ``),
      (ra = P ? { passive: !0 } : !1),
      (ia = new Map()),
      (aa = 0),
      (oa = class extends Qi {
        acquireContext(e, t) {
          let n = e && e.getContext && e.getContext(`2d`);
          return n && n.canvas === e ? (Tn(e, t), n) : null;
        }
        releaseContext(e) {
          let t = e.canvas;
          if (!t[ea]) return !1;
          let n = t[ea].initial;
          [`height`, `width`].forEach((e) => {
            let r = n[e];
            q(r) ? t.removeAttribute(e) : t.setAttribute(e, r);
          });
          let r = n.style || {};
          return (
            Object.keys(r).forEach((e) => {
              t.style[e] = r[e];
            }),
            (t.width = t.width),
            delete t[ea],
            !0
          );
        }
        addEventListener(e, t, n) {
          this.removeEventListener(e, t);
          let r = (e.$proxies ||= {});
          r[t] = ({ attach: An, detach: jn, resize: Fn }[t] || Ln)(e, t, n);
        }
        removeEventListener(e, t) {
          let n = (e.$proxies ||= {}),
            r = n[t];
          r &&
            (({ attach: In, detach: In, resize: In }[t] || Dn)(e, t, r),
            (n[t] = void 0));
        }
        getDevicePixelRatio() {
          return window.devicePixelRatio;
        }
        getMaximumSize(e, t, n, r) {
          return Re(e, t, n, r);
        }
        isAttached(e) {
          let t = e && we(e);
          return !!(t && t.isConnected);
        }
      }),
      (sa = class {
        static defaults = {};
        static defaultRoutes = void 0;
        x;
        y;
        active = !1;
        options;
        $animations;
        tooltipPosition(e) {
          let { x: t, y: n } = this.getProps([`x`, `y`], e);
          return { x: t, y: n };
        }
        hasValue() {
          return Ke(this.x) && Ke(this.y);
        }
        getProps(e, t) {
          let n = this.$animations;
          if (!t || !n) return this;
          let r = {};
          return (
            e.forEach((e) => {
              r[e] = n[e] && n[e].active() ? n[e]._to : this[e];
            }),
            r
          );
        }
      }),
      (ca = (e) => (e === `left` ? `right` : e === `right` ? `left` : e)),
      (la = (e, t, n) => (t === `top` || t === `left` ? e[t] + n : e[t] - n)),
      (ua = (e, t) => Math.min(t || e, e)),
      (da = class e extends sa {
        constructor(e) {
          (super(),
            (this.id = e.id),
            (this.type = e.type),
            (this.options = void 0),
            (this.ctx = e.ctx),
            (this.chart = e.chart),
            (this.top = void 0),
            (this.bottom = void 0),
            (this.left = void 0),
            (this.right = void 0),
            (this.width = void 0),
            (this.height = void 0),
            (this._margins = { left: 0, right: 0, top: 0, bottom: 0 }),
            (this.maxWidth = void 0),
            (this.maxHeight = void 0),
            (this.paddingTop = void 0),
            (this.paddingBottom = void 0),
            (this.paddingLeft = void 0),
            (this.paddingRight = void 0),
            (this.axis = void 0),
            (this.labelRotation = void 0),
            (this.min = void 0),
            (this.max = void 0),
            (this._range = void 0),
            (this.ticks = []),
            (this._gridLineItems = null),
            (this._labelItems = null),
            (this._labelSizes = null),
            (this._length = 0),
            (this._maxLength = 0),
            (this._longestTextCache = {}),
            (this._startPixel = void 0),
            (this._endPixel = void 0),
            (this._reversePixels = !1),
            (this._userMax = void 0),
            (this._userMin = void 0),
            (this._suggestedMax = void 0),
            (this._suggestedMin = void 0),
            (this._ticksLength = 0),
            (this._borderValue = 0),
            (this._cache = {}),
            (this._dataLimitsCached = !1),
            (this.$context = void 0));
        }
        init(e) {
          ((this.options = e.setContext(this.getContext())),
            (this.axis = e.axis),
            (this._userMin = this.parse(e.min)),
            (this._userMax = this.parse(e.max)),
            (this._suggestedMin = this.parse(e.suggestedMin)),
            (this._suggestedMax = this.parse(e.suggestedMax)));
        }
        parse(e, t) {
          return e;
        }
        getUserBounds() {
          let {
            _userMin: e,
            _userMax: t,
            _suggestedMin: n,
            _suggestedMax: r,
          } = this;
          return (
            (e = K(e, 1 / 0)),
            (t = K(t, -1 / 0)),
            (n = K(n, 1 / 0)),
            (r = K(r, -1 / 0)),
            { min: K(e, n), max: K(t, r), minDefined: G(e), maxDefined: G(t) }
          );
        }
        getMinMax(e) {
          let {
              min: t,
              max: n,
              minDefined: r,
              maxDefined: i,
            } = this.getUserBounds(),
            a;
          if (r && i) return { min: t, max: n };
          let o = this.getMatchingVisibleMetas();
          for (let s = 0, c = o.length; s < c; ++s)
            ((a = o[s].controller.getMinMax(this, e)),
              r || (t = Math.min(t, a.min)),
              i || (n = Math.max(n, a.max)));
          return (
            (t = i && t > n ? n : t),
            (n = r && t > n ? t : n),
            { min: K(t, K(n, t)), max: K(n, K(t, n)) }
          );
        }
        getPadding() {
          return {
            left: this.paddingLeft || 0,
            top: this.paddingTop || 0,
            right: this.paddingRight || 0,
            bottom: this.paddingBottom || 0,
          };
        }
        getTicks() {
          return this.ticks;
        }
        getLabels() {
          let e = this.chart.data;
          return (
            this.options.labels ||
            (this.isHorizontal() ? e.xLabels : e.yLabels) ||
            e.labels ||
            []
          );
        }
        getLabelItems(e = this.chart.chartArea) {
          return (this._labelItems ||= this._computeLabelItems(e));
        }
        beforeLayout() {
          ((this._cache = {}), (this._dataLimitsCached = !1));
        }
        beforeUpdate() {
          F(this.options.beforeUpdate, [this]);
        }
        update(e, t, n) {
          let { beginAtZero: r, grace: i, ticks: a } = this.options,
            o = a.sampleSize;
          (this.beforeUpdate(),
            (this.maxWidth = e),
            (this.maxHeight = t),
            (this._margins = n =
              Object.assign({ left: 0, right: 0, top: 0, bottom: 0 }, n)),
            (this.ticks = null),
            (this._labelSizes = null),
            (this._gridLineItems = null),
            (this._labelItems = null),
            this.beforeSetDimensions(),
            this.setDimensions(),
            this.afterSetDimensions(),
            (this._maxLength = this.isHorizontal()
              ? this.width + n.left + n.right
              : this.height + n.top + n.bottom),
            (this._dataLimitsCached ||=
              (this.beforeDataLimits(),
              this.determineDataLimits(),
              this.afterDataLimits(),
              (this._range = Ne(this, i, r)),
              !0)),
            this.beforeBuildTicks(),
            (this.ticks = this.buildTicks() || []),
            this.afterBuildTicks());
          let s = o < this.ticks.length;
          (this._convertTicksToLabels(s ? Kn(this.ticks, o) : this.ticks),
            this.configure(),
            this.beforeCalculateLabelRotation(),
            this.calculateLabelRotation(),
            this.afterCalculateLabelRotation(),
            a.display &&
              (a.autoSkip || a.source === `auto`) &&
              ((this.ticks = zn(this, this.ticks)),
              (this._labelSizes = null),
              this.afterAutoSkip()),
            s && this._convertTicksToLabels(this.ticks),
            this.beforeFit(),
            this.fit(),
            this.afterFit(),
            this.afterUpdate());
        }
        configure() {
          let e = this.options.reverse,
            t,
            n;
          (this.isHorizontal()
            ? ((t = this.left), (n = this.right))
            : ((t = this.top), (n = this.bottom), (e = !e)),
            (this._startPixel = t),
            (this._endPixel = n),
            (this._reversePixels = e),
            (this._length = n - t),
            (this._alignToPixels = this.options.alignToPixels));
        }
        afterUpdate() {
          F(this.options.afterUpdate, [this]);
        }
        beforeSetDimensions() {
          F(this.options.beforeSetDimensions, [this]);
        }
        setDimensions() {
          (this.isHorizontal()
            ? ((this.width = this.maxWidth),
              (this.left = 0),
              (this.right = this.width))
            : ((this.height = this.maxHeight),
              (this.top = 0),
              (this.bottom = this.height)),
            (this.paddingLeft = 0),
            (this.paddingTop = 0),
            (this.paddingRight = 0),
            (this.paddingBottom = 0));
        }
        afterSetDimensions() {
          F(this.options.afterSetDimensions, [this]);
        }
        _callHooks(e) {
          (this.chart.notifyPlugins(e, this.getContext()),
            F(this.options[e], [this]));
        }
        beforeDataLimits() {
          this._callHooks(`beforeDataLimits`);
        }
        determineDataLimits() {}
        afterDataLimits() {
          this._callHooks(`afterDataLimits`);
        }
        beforeBuildTicks() {
          this._callHooks(`beforeBuildTicks`);
        }
        buildTicks() {
          return [];
        }
        afterBuildTicks() {
          this._callHooks(`afterBuildTicks`);
        }
        beforeTickToLabelConversion() {
          F(this.options.beforeTickToLabelConversion, [this]);
        }
        generateTickLabels(e) {
          let t = this.options.ticks,
            n,
            r,
            i;
          for (n = 0, r = e.length; n < r; n++)
            ((i = e[n]), (i.label = F(t.callback, [i.value, n, e], this)));
        }
        afterTickToLabelConversion() {
          F(this.options.afterTickToLabelConversion, [this]);
        }
        beforeCalculateLabelRotation() {
          F(this.options.beforeCalculateLabelRotation, [this]);
        }
        calculateLabelRotation() {
          let e = this.options,
            t = e.ticks,
            n = ua(this.ticks.length, e.ticks.maxTicksLimit),
            r = t.minRotation || 0,
            i = t.maxRotation,
            a = r,
            o,
            s,
            c;
          if (
            !this._isVisible() ||
            !t.display ||
            r >= i ||
            n <= 1 ||
            !this.isHorizontal()
          ) {
            this.labelRotation = r;
            return;
          }
          let l = this._getLabelSizes(),
            u = l.widest.width,
            d = l.highest.height,
            f = ye(this.chart.width - u, 0, this.maxWidth);
          ((o = e.offset ? this.maxWidth / n : f / (n - 1)),
            u + 6 > o &&
              ((o = f / (n - (e.offset ? 0.5 : 1))),
              (s =
                this.maxHeight -
                Yn(e.grid) -
                t.padding -
                Xn(e.title, this.chart.options.font)),
              (c = Math.sqrt(u * u + d * d)),
              (a = me(
                Math.min(
                  Math.asin(ye((l.highest.height + 6) / o, -1, 1)),
                  Math.asin(ye(s / c, -1, 1)) - Math.asin(ye(d / c, -1, 1)),
                ),
              )),
              (a = Math.max(r, Math.min(i, a)))),
            (this.labelRotation = a));
        }
        afterCalculateLabelRotation() {
          F(this.options.afterCalculateLabelRotation, [this]);
        }
        afterAutoSkip() {}
        beforeFit() {
          F(this.options.beforeFit, [this]);
        }
        fit() {
          let e = { width: 0, height: 0 },
            {
              chart: t,
              options: { ticks: n, title: r, grid: i },
            } = this,
            a = this._isVisible(),
            o = this.isHorizontal();
          if (a) {
            let a = Xn(r, t.options.font);
            if (
              (o
                ? ((e.width = this.maxWidth), (e.height = Yn(i) + a))
                : ((e.height = this.maxHeight), (e.width = Yn(i) + a)),
              n.display && this.ticks.length)
            ) {
              let {
                  first: t,
                  last: r,
                  widest: i,
                  highest: a,
                } = this._getLabelSizes(),
                s = n.padding * 2,
                c = A(this.labelRotation),
                l = Math.cos(c),
                u = Math.sin(c);
              if (o) {
                let t = n.mirror ? 0 : u * i.width + l * a.height;
                e.height = Math.min(this.maxHeight, e.height + t + s);
              } else {
                let t = n.mirror ? 0 : l * i.width + u * a.height;
                e.width = Math.min(this.maxWidth, e.width + t + s);
              }
              this._calculatePadding(t, r, u, l);
            }
          }
          (this._handleMargins(),
            o
              ? ((this.width = this._length =
                  t.width - this._margins.left - this._margins.right),
                (this.height = e.height))
              : ((this.width = e.width),
                (this.height = this._length =
                  t.height - this._margins.top - this._margins.bottom)));
        }
        _calculatePadding(e, t, n, r) {
          let {
              ticks: { align: i, padding: a },
              position: o,
            } = this.options,
            s = this.labelRotation !== 0,
            c = o !== `top` && this.axis === `x`;
          if (this.isHorizontal()) {
            let o = this.getPixelForTick(0) - this.left,
              l = this.right - this.getPixelForTick(this.ticks.length - 1),
              u = 0,
              d = 0;
            (s
              ? c
                ? ((u = r * e.width), (d = n * t.height))
                : ((u = n * e.height), (d = r * t.width))
              : i === `start`
                ? (d = t.width)
                : i === `end`
                  ? (u = e.width)
                  : i !== `inner` && ((u = e.width / 2), (d = t.width / 2)),
              (this.paddingLeft = Math.max(
                ((u - o + a) * this.width) / (this.width - o),
                0,
              )),
              (this.paddingRight = Math.max(
                ((d - l + a) * this.width) / (this.width - l),
                0,
              )));
          } else {
            let n = t.height / 2,
              r = e.height / 2;
            (i === `start`
              ? ((n = 0), (r = e.height))
              : i === `end` && ((n = t.height), (r = 0)),
              (this.paddingTop = n + a),
              (this.paddingBottom = r + a));
          }
        }
        _handleMargins() {
          this._margins &&
            ((this._margins.left = Math.max(
              this.paddingLeft,
              this._margins.left,
            )),
            (this._margins.top = Math.max(this.paddingTop, this._margins.top)),
            (this._margins.right = Math.max(
              this.paddingRight,
              this._margins.right,
            )),
            (this._margins.bottom = Math.max(
              this.paddingBottom,
              this._margins.bottom,
            )));
        }
        afterFit() {
          F(this.options.afterFit, [this]);
        }
        isHorizontal() {
          let { axis: e, position: t } = this.options;
          return t === `top` || t === `bottom` || e === `x`;
        }
        isFullSize() {
          return this.options.fullSize;
        }
        _convertTicksToLabels(e) {
          (this.beforeTickToLabelConversion(), this.generateTickLabels(e));
          let t, n;
          for (t = 0, n = e.length; t < n; t++)
            q(e[t].label) && (e.splice(t, 1), n--, t--);
          this.afterTickToLabelConversion();
        }
        _getLabelSizes() {
          let e = this._labelSizes;
          if (!e) {
            let t = this.options.ticks.sampleSize,
              n = this.ticks;
            (t < n.length && (n = Kn(n, t)),
              (this._labelSizes = e =
                this._computeLabelSizes(
                  n,
                  n.length,
                  this.options.ticks.maxTicksLimit,
                )));
          }
          return e;
        }
        _computeLabelSizes(e, t, n) {
          let { ctx: r, _longestTextCache: i } = this,
            a = [],
            o = [],
            s = Math.floor(t / ua(t, n)),
            c = 0,
            l = 0,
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
            b;
          for (u = 0; u < t; u += s) {
            if (
              ((p = e[u].label),
              (m = this._resolveTickFontOptions(u)),
              (r.font = h = m.string),
              (g = i[h] = i[h] || { data: {}, gc: [] }),
              (_ = m.lineHeight),
              (v = y = 0),
              !q(p) && !Ue(p))
            )
              ((v = he(r, g.data, g.gc, v, p)), (y = _));
            else if (Ue(p))
              for (d = 0, f = p.length; d < f; ++d)
                ((b = p[d]),
                  !q(b) &&
                    !Ue(b) &&
                    ((v = he(r, g.data, g.gc, v, b)), (y += _)));
            (a.push(v), o.push(y), (c = Math.max(v, c)), (l = Math.max(y, l)));
          }
          Jn(i, t);
          let x = a.indexOf(c),
            S = o.indexOf(l),
            C = (e) => ({ width: a[e] || 0, height: o[e] || 0 });
          return {
            first: C(0),
            last: C(t - 1),
            widest: C(x),
            highest: C(S),
            widths: a,
            heights: o,
          };
        }
        getLabelForValue(e) {
          return e;
        }
        getPixelForValue(e, t) {
          return NaN;
        }
        getValueForPixel(e) {}
        getPixelForTick(e) {
          let t = this.ticks;
          return e < 0 || e > t.length - 1
            ? null
            : this.getPixelForValue(t[e].value);
        }
        getPixelForDecimal(e) {
          this._reversePixels && (e = 1 - e);
          let t = this._startPixel + e * this._length;
          return _t(this._alignToPixels ? nt(this.chart, t, 0) : t);
        }
        getDecimalForPixel(e) {
          let t = (e - this._startPixel) / this._length;
          return this._reversePixels ? 1 - t : t;
        }
        getBasePixel() {
          return this.getPixelForValue(this.getBaseValue());
        }
        getBaseValue() {
          let { min: e, max: t } = this;
          return e < 0 && t < 0 ? t : e > 0 && t > 0 ? e : 0;
        }
        getContext(e) {
          let t = this.ticks || [];
          if (e >= 0 && e < t.length) {
            let n = t[e];
            return (n.$context ||= Qn(this.getContext(), e, n));
          }
          return (this.$context ||= Zn(this.chart.getContext(), this));
        }
        _tickSize() {
          let e = this.options.ticks,
            t = A(this.labelRotation),
            n = Math.abs(Math.cos(t)),
            r = Math.abs(Math.sin(t)),
            i = this._getLabelSizes(),
            a = e.autoSkipPadding || 0,
            o = i ? i.widest.width + a : 0,
            s = i ? i.highest.height + a : 0;
          return this.isHorizontal()
            ? s * n > o * r
              ? o / n
              : s / r
            : s * r < o * n
              ? s / n
              : o / r;
        }
        _isVisible() {
          let e = this.options.display;
          return e === `auto` ? this.getMatchingVisibleMetas().length > 0 : !!e;
        }
        _computeGridLineItems(e) {
          let t = this.axis,
            n = this.chart,
            r = this.options,
            { grid: i, position: a, border: o } = r,
            s = i.offset,
            c = this.isHorizontal(),
            l = this.ticks.length + +!!s,
            u = Yn(i),
            d = [],
            f = o.setContext(this.getContext()),
            p = f.display ? f.width : 0,
            m = p / 2,
            h = function (e) {
              return nt(n, e, p);
            },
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
            D;
          if (a === `top`)
            ((g = h(this.bottom)),
              (x = this.bottom - u),
              (C = g - m),
              (T = h(e.top) + m),
              (D = e.bottom));
          else if (a === `bottom`)
            ((g = h(this.top)),
              (T = e.top),
              (D = h(e.bottom) - m),
              (x = g + m),
              (C = this.top + u));
          else if (a === `left`)
            ((g = h(this.right)),
              (b = this.right - u),
              (S = g - m),
              (w = h(e.left) + m),
              (E = e.right));
          else if (a === `right`)
            ((g = h(this.left)),
              (w = e.left),
              (E = h(e.right) - m),
              (b = g + m),
              (S = this.left + u));
          else if (t === `x`) {
            if (a === `center`) g = h((e.top + e.bottom) / 2 + 0.5);
            else if (W(a)) {
              let e = Object.keys(a)[0],
                t = a[e];
              g = h(this.chart.scales[e].getPixelForValue(t));
            }
            ((T = e.top), (D = e.bottom), (x = g + m), (C = x + u));
          } else if (t === `y`) {
            if (a === `center`) g = h((e.left + e.right) / 2);
            else if (W(a)) {
              let e = Object.keys(a)[0],
                t = a[e];
              g = h(this.chart.scales[e].getPixelForValue(t));
            }
            ((b = g - m), (S = b - u), (w = e.left), (E = e.right));
          }
          let O = I(r.ticks.maxTicksLimit, l),
            k = Math.max(1, Math.ceil(l / O));
          for (_ = 0; _ < l; _ += k) {
            let e = this.getContext(_),
              t = i.setContext(e),
              r = o.setContext(e),
              a = t.lineWidth,
              l = t.color,
              u = r.dash || [],
              f = r.dashOffset,
              p = t.tickWidth,
              m = t.tickColor,
              h = t.tickBorderDash || [],
              g = t.tickBorderDashOffset;
            ((v = qn(this, _, s)),
              v !== void 0 &&
                ((y = nt(n, v, a)),
                c ? (b = S = w = E = y) : (x = C = T = D = y),
                d.push({
                  tx1: b,
                  ty1: x,
                  tx2: S,
                  ty2: C,
                  x1: w,
                  y1: T,
                  x2: E,
                  y2: D,
                  width: a,
                  color: l,
                  borderDash: u,
                  borderDashOffset: f,
                  tickWidth: p,
                  tickColor: m,
                  tickBorderDash: h,
                  tickBorderDashOffset: g,
                })));
          }
          return ((this._ticksLength = l), (this._borderValue = g), d);
        }
        _computeLabelItems(e) {
          let t = this.axis,
            n = this.options,
            { position: r, ticks: i } = n,
            a = this.isHorizontal(),
            o = this.ticks,
            { align: s, crossAlign: c, padding: l, mirror: u } = i,
            d = Yn(n.grid),
            f = d + l,
            p = u ? -l : f,
            m = -A(this.labelRotation),
            h = [],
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
            O = `middle`;
          if (r === `top`)
            ((x = this.bottom - p), (S = this._getXAxisLabelAlignment()));
          else if (r === `bottom`)
            ((x = this.top + p), (S = this._getXAxisLabelAlignment()));
          else if (r === `left`) {
            let e = this._getYAxisLabelAlignment(d);
            ((S = e.textAlign), (b = e.x));
          } else if (r === `right`) {
            let e = this._getYAxisLabelAlignment(d);
            ((S = e.textAlign), (b = e.x));
          } else if (t === `x`) {
            if (r === `center`) x = (e.top + e.bottom) / 2 + f;
            else if (W(r)) {
              let e = Object.keys(r)[0],
                t = r[e];
              x = this.chart.scales[e].getPixelForValue(t) + f;
            }
            S = this._getXAxisLabelAlignment();
          } else if (t === `y`) {
            if (r === `center`) b = (e.left + e.right) / 2 - f;
            else if (W(r)) {
              let e = Object.keys(r)[0],
                t = r[e];
              b = this.chart.scales[e].getPixelForValue(t);
            }
            S = this._getYAxisLabelAlignment(d).textAlign;
          }
          t === `y` &&
            (s === `start` ? (O = `top`) : s === `end` && (O = `bottom`));
          let k = this._getLabelSizes();
          for (g = 0, _ = o.length; g < _; ++g) {
            ((v = o[g]), (y = v.label));
            let e = i.setContext(this.getContext(g));
            ((C = this.getPixelForTick(g) + i.labelOffset),
              (w = this._resolveTickFontOptions(g)),
              (T = w.lineHeight),
              (E = Ue(y) ? y.length : 1));
            let t = E / 2,
              n = e.color,
              s = e.textStrokeColor,
              l = e.textStrokeWidth,
              d = S;
            a
              ? ((b = C),
                S === `inner` &&
                  (d =
                    g === _ - 1
                      ? this.options.reverse
                        ? `left`
                        : `right`
                      : g === 0
                        ? this.options.reverse
                          ? `right`
                          : `left`
                        : `center`),
                (D =
                  r === `top`
                    ? c === `near` || m !== 0
                      ? -E * T + T / 2
                      : c === `center`
                        ? -k.highest.height / 2 - t * T + T
                        : -k.highest.height + T / 2
                    : c === `near` || m !== 0
                      ? T / 2
                      : c === `center`
                        ? k.highest.height / 2 - t * T
                        : k.highest.height - E * T),
                u && (D *= -1),
                m !== 0 && !e.showLabelBackdrop && (b += (T / 2) * Math.sin(m)))
              : ((x = C), (D = ((1 - E) * T) / 2));
            let f;
            if (e.showLabelBackdrop) {
              let t = wt(e.backdropPadding),
                n = k.heights[g],
                r = k.widths[g],
                i = D - t.top,
                a = 0 - t.left;
              switch (O) {
                case `middle`:
                  i -= n / 2;
                  break;
                case `bottom`:
                  i -= n;
              }
              switch (S) {
                case `center`:
                  a -= r / 2;
                  break;
                case `right`:
                  a -= r;
                  break;
                case `inner`:
                  g === _ - 1 ? (a -= r) : g > 0 && (a -= r / 2);
              }
              f = {
                left: a,
                top: i,
                width: r + t.width,
                height: n + t.height,
                color: e.backdropColor,
              };
            }
            h.push({
              label: y,
              font: w,
              textOffset: D,
              options: {
                rotation: m,
                color: n,
                strokeColor: s,
                strokeWidth: l,
                textAlign: d,
                textBaseline: O,
                translation: [b, x],
                backdrop: f,
              },
            });
          }
          return h;
        }
        _getXAxisLabelAlignment() {
          let { position: e, ticks: t } = this.options;
          if (-A(this.labelRotation)) return e === `top` ? `left` : `right`;
          let n = `center`;
          return (
            t.align === `start`
              ? (n = `left`)
              : t.align === `end`
                ? (n = `right`)
                : t.align === `inner` && (n = `inner`),
            n
          );
        }
        _getYAxisLabelAlignment(e) {
          let {
              position: t,
              ticks: { crossAlign: n, mirror: r, padding: i },
            } = this.options,
            a = this._getLabelSizes(),
            o = e + i,
            s = a.widest.width,
            c,
            l;
          return (
            t === `left`
              ? r
                ? ((l = this.right + i),
                  n === `near`
                    ? (c = `left`)
                    : n === `center`
                      ? ((c = `center`), (l += s / 2))
                      : ((c = `right`), (l += s)))
                : ((l = this.right - o),
                  n === `near`
                    ? (c = `right`)
                    : n === `center`
                      ? ((c = `center`), (l -= s / 2))
                      : ((c = `left`), (l = this.left)))
              : t === `right`
                ? r
                  ? ((l = this.left + i),
                    n === `near`
                      ? (c = `right`)
                      : n === `center`
                        ? ((c = `center`), (l -= s / 2))
                        : ((c = `left`), (l -= s)))
                  : ((l = this.left + o),
                    n === `near`
                      ? (c = `left`)
                      : n === `center`
                        ? ((c = `center`), (l += s / 2))
                        : ((c = `right`), (l = this.right)))
                : (c = `right`),
            { textAlign: c, x: l }
          );
        }
        _computeLabelArea() {
          if (this.options.ticks.mirror) return;
          let e = this.chart,
            t = this.options.position;
          if (t === `left` || t === `right`)
            return {
              top: 0,
              left: this.left,
              bottom: e.height,
              right: this.right,
            };
          if (t === `top` || t === `bottom`)
            return {
              top: this.top,
              left: 0,
              bottom: this.bottom,
              right: e.width,
            };
        }
        drawBackground() {
          let {
            ctx: e,
            options: { backgroundColor: t },
            left: n,
            top: r,
            width: i,
            height: a,
          } = this;
          t &&
            (e.save(), (e.fillStyle = t), e.fillRect(n, r, i, a), e.restore());
        }
        getLineWidthForValue(e) {
          let t = this.options.grid;
          if (!this._isVisible() || !t.display) return 0;
          let n = this.ticks.findIndex((t) => t.value === e);
          return n >= 0 ? t.setContext(this.getContext(n)).lineWidth : 0;
        }
        drawGrid(e) {
          let t = this.options.grid,
            n = this.ctx,
            r = (this._gridLineItems ||= this._computeGridLineItems(e)),
            i,
            a,
            o = (e, t, r) => {
              r.width &&
                r.color &&
                (n.save(),
                (n.lineWidth = r.width),
                (n.strokeStyle = r.color),
                n.setLineDash(r.borderDash || []),
                (n.lineDashOffset = r.borderDashOffset),
                n.beginPath(),
                n.moveTo(e.x, e.y),
                n.lineTo(t.x, t.y),
                n.stroke(),
                n.restore());
            };
          if (t.display)
            for (i = 0, a = r.length; i < a; ++i) {
              let e = r[i];
              (t.drawOnChartArea &&
                o({ x: e.x1, y: e.y1 }, { x: e.x2, y: e.y2 }, e),
                t.drawTicks &&
                  o(
                    { x: e.tx1, y: e.ty1 },
                    { x: e.tx2, y: e.ty2 },
                    {
                      color: e.tickColor,
                      width: e.tickWidth,
                      borderDash: e.tickBorderDash,
                      borderDashOffset: e.tickBorderDashOffset,
                    },
                  ));
            }
        }
        drawBorder() {
          let {
              chart: e,
              ctx: t,
              options: { border: n, grid: r },
            } = this,
            i = n.setContext(this.getContext()),
            a = n.display ? i.width : 0;
          if (!a) return;
          let o = r.setContext(this.getContext(0)).lineWidth,
            s = this._borderValue,
            c,
            l,
            u,
            d;
          (this.isHorizontal()
            ? ((c = nt(e, this.left, a) - a / 2),
              (l = nt(e, this.right, o) + o / 2),
              (u = d = s))
            : ((u = nt(e, this.top, a) - a / 2),
              (d = nt(e, this.bottom, o) + o / 2),
              (c = l = s)),
            t.save(),
            (t.lineWidth = i.width),
            (t.strokeStyle = i.color),
            t.beginPath(),
            t.moveTo(c, u),
            t.lineTo(l, d),
            t.stroke(),
            t.restore());
        }
        drawLabels(e) {
          if (!this.options.ticks.display) return;
          let t = this.ctx,
            n = this._computeLabelArea();
          n && ot(t, n);
          let r = this.getLabelItems(e);
          for (let e of r) {
            let n = e.options,
              r = e.font,
              i = e.label,
              a = e.textOffset;
            ie(t, i, 0, a, r, n);
          }
          n && B(t);
        }
        drawTitle() {
          let {
            ctx: e,
            options: { position: t, title: n, reverse: r },
          } = this;
          if (!n.display) return;
          let i = R(n.font),
            a = wt(n.padding),
            o = n.align,
            s = i.lineHeight / 2;
          t === `bottom` || t === `center` || W(t)
            ? ((s += a.bottom),
              Ue(n.text) && (s += i.lineHeight * (n.text.length - 1)))
            : (s += a.top);
          let {
            titleX: c,
            titleY: l,
            maxWidth: u,
            rotation: d,
          } = er(this, s, t, o);
          ie(e, n.text, 0, 0, i, {
            color: n.color,
            maxWidth: u,
            rotation: d,
            textAlign: $n(o, t, r),
            textBaseline: `middle`,
            translation: [c, l],
          });
        }
        draw(e) {
          this._isVisible() &&
            (this.drawBackground(),
            this.drawGrid(e),
            this.drawBorder(),
            this.drawTitle(),
            this.drawLabels(e));
        }
        _layers() {
          let t = this.options,
            n = (t.ticks && t.ticks.z) || 0,
            r = I(t.grid && t.grid.z, -1),
            i = I(t.border && t.border.z, 0);
          return !this._isVisible() || this.draw !== e.prototype.draw
            ? [
                {
                  z: n,
                  draw: (e) => {
                    this.draw(e);
                  },
                },
              ]
            : [
                {
                  z: r,
                  draw: (e) => {
                    (this.drawBackground(), this.drawGrid(e), this.drawTitle());
                  },
                },
                {
                  z: i,
                  draw: () => {
                    this.drawBorder();
                  },
                },
                {
                  z: n,
                  draw: (e) => {
                    this.drawLabels(e);
                  },
                },
              ];
        }
        getMatchingVisibleMetas(e) {
          let t = this.chart.getSortedVisibleDatasetMetas(),
            n = this.axis + `AxisID`,
            r = [],
            i,
            a;
          for (i = 0, a = t.length; i < a; ++i) {
            let a = t[i];
            a[n] === this.id && (!e || a.type === e) && r.push(a);
          }
          return r;
        }
        _resolveTickFontOptions(e) {
          let t = this.options.ticks.setContext(this.getContext(e));
          return R(t.font);
        }
        _maxDigits() {
          let e = this._resolveTickFontOptions(0).lineHeight;
          return (this.isHorizontal() ? this.width : this.height) / e;
        }
      }),
      (fa = class {
        constructor(e, t, n) {
          ((this.type = e),
            (this.scope = t),
            (this.override = n),
            (this.items = Object.create(null)));
        }
        isForType(e) {
          return Object.prototype.isPrototypeOf.call(
            this.type.prototype,
            e.prototype,
          );
        }
        register(e) {
          let t = Object.getPrototypeOf(e),
            n;
          rr(t) && (n = this.register(t));
          let r = this.items,
            i = e.id,
            a = this.scope + `.` + i;
          if (!i) throw Error(`class does not have id: ` + e);
          return i in r
            ? a
            : ((r[i] = e),
              tr(e, a, n),
              this.override && H.override(e.id, e.overrides),
              a);
        }
        get(e) {
          return this.items[e];
        }
        unregister(e) {
          let t = this.items,
            n = e.id,
            r = this.scope;
          (n in t && delete t[n],
            r && n in H[r] && (delete H[r][n], this.override && delete z[n]));
        }
      }),
      (pa = class {
        constructor() {
          ((this.controllers = new fa(Wi, `datasets`, !0)),
            (this.elements = new fa(sa, `elements`)),
            (this.plugins = new fa(Object, `plugins`)),
            (this.scales = new fa(da, `scales`)),
            (this._typedRegistries = [
              this.controllers,
              this.scales,
              this.elements,
            ]));
        }
        add(...e) {
          this._each(`register`, e);
        }
        remove(...e) {
          this._each(`unregister`, e);
        }
        addControllers(...e) {
          this._each(`register`, e, this.controllers);
        }
        addElements(...e) {
          this._each(`register`, e, this.elements);
        }
        addPlugins(...e) {
          this._each(`register`, e, this.plugins);
        }
        addScales(...e) {
          this._each(`register`, e, this.scales);
        }
        getController(e) {
          return this._get(e, this.controllers, `controller`);
        }
        getElement(e) {
          return this._get(e, this.elements, `element`);
        }
        getPlugin(e) {
          return this._get(e, this.plugins, `plugin`);
        }
        getScale(e) {
          return this._get(e, this.scales, `scale`);
        }
        removeControllers(...e) {
          this._each(`unregister`, e, this.controllers);
        }
        removeElements(...e) {
          this._each(`unregister`, e, this.elements);
        }
        removePlugins(...e) {
          this._each(`unregister`, e, this.plugins);
        }
        removeScales(...e) {
          this._each(`unregister`, e, this.scales);
        }
        _each(e, t, n) {
          [...t].forEach((t) => {
            let r = n || this._getRegistryForType(t);
            n || r.isForType(t) || (r === this.plugins && t.id)
              ? this._exec(e, r, t)
              : J(t, (t) => {
                  let r = n || this._getRegistryForType(t);
                  this._exec(e, r, t);
                });
          });
        }
        _exec(e, t, n) {
          let r = et(e);
          (F(n[`before` + r], [], n), t[e](n), F(n[`after` + r], [], n));
        }
        _getRegistryForType(e) {
          for (let t = 0; t < this._typedRegistries.length; t++) {
            let n = this._typedRegistries[t];
            if (n.isForType(e)) return n;
          }
          return this.plugins;
        }
        _get(e, t, n) {
          let r = t.get(e);
          if (r === void 0)
            throw Error(`"` + e + `" is not a registered ` + n + `.`);
          return r;
        }
      }),
      (ma = new pa()),
      (ha = class {
        constructor() {
          this._init = void 0;
        }
        notify(e, t, n, r) {
          if (
            (t === `beforeInit` &&
              ((this._init = this._createDescriptors(e, !0)),
              this._notify(this._init, e, `install`)),
            this._init === void 0)
          )
            return;
          let i = r ? this._descriptors(e).filter(r) : this._descriptors(e),
            a = this._notify(i, e, t, n);
          return (
            t === `afterDestroy` &&
              (this._notify(i, e, `stop`),
              this._notify(this._init, e, `uninstall`),
              (this._init = void 0)),
            a
          );
        }
        _notify(e, t, n, r) {
          r ||= {};
          for (let i of e) {
            let e = i.plugin,
              a = e[n],
              o = [t, r, i.options];
            if (F(a, o, e) === !1 && r.cancelable) return !1;
          }
          return !0;
        }
        invalidate() {
          q(this._cache) ||
            ((this._oldCache = this._cache), (this._cache = void 0));
        }
        _descriptors(e) {
          if (this._cache) return this._cache;
          let t = (this._cache = this._createDescriptors(e));
          return (this._notifyStateChanges(e), t);
        }
        _createDescriptors(e, t) {
          let n = e && e.config,
            r = I(n.options && n.options.plugins, {}),
            i = ir(n);
          return r === !1 && !t ? [] : or(e, i, r, t);
        }
        _notifyStateChanges(e) {
          let t = this._oldCache || [],
            n = this._cache,
            r = (e, t) =>
              e.filter((e) => !t.some((t) => e.plugin.id === t.plugin.id));
          (this._notify(r(t, n), e, `stop`), this._notify(r(n, t), e, `start`));
        }
      }),
      (ga = new Map()),
      (_a = new Set()),
      (va = (e, t, n) => {
        let r = te(t, n);
        r !== void 0 && e.add(r);
      }),
      (ya = class {
        constructor(e) {
          ((this._config = yr(e)),
            (this._scopeCache = new Map()),
            (this._resolverCache = new Map()));
        }
        get platform() {
          return this._config.platform;
        }
        get type() {
          return this._config.type;
        }
        set type(e) {
          this._config.type = e;
        }
        get data() {
          return this._config.data;
        }
        set data(e) {
          this._config.data = vr(e);
        }
        get options() {
          return this._config.options;
        }
        set options(e) {
          this._config.options = e;
        }
        get plugins() {
          return this._config.plugins;
        }
        update() {
          let e = this._config;
          (this.clearCache(), _r(e));
        }
        clearCache() {
          (this._scopeCache.clear(), this._resolverCache.clear());
        }
        datasetScopeKeys(e) {
          return br(e, () => [[`datasets.${e}`, ``]]);
        }
        datasetAnimationScopeKeys(e, t) {
          return br(`${e}.transition.${t}`, () => [
            [`datasets.${e}.transitions.${t}`, `transitions.${t}`],
            [`datasets.${e}`, ``],
          ]);
        }
        datasetElementScopeKeys(e, t) {
          return br(`${e}-${t}`, () => [
            [
              `datasets.${e}.elements.${t}`,
              `datasets.${e}`,
              `elements.${t}`,
              ``,
            ],
          ]);
        }
        pluginScopeKeys(e) {
          let t = e.id,
            n = this.type;
          return br(`${n}-plugin-${t}`, () => [
            [`plugins.${t}`, ...(e.additionalOptionScopes || [])],
          ]);
        }
        _cachedScopes(e, t) {
          let n = this._scopeCache,
            r = n.get(e);
          return ((!r || t) && ((r = new Map()), n.set(e, r)), r);
        }
        getOptionScopes(e, t, n) {
          let { options: r, type: i } = this,
            a = this._cachedScopes(e, n),
            o = a.get(t);
          if (o) return o;
          let s = new Set();
          t.forEach((t) => {
            (e && (s.add(e), t.forEach((t) => va(s, e, t))),
              t.forEach((e) => va(s, r, e)),
              t.forEach((e) => va(s, z[i] || {}, e)),
              t.forEach((e) => va(s, H, e)),
              t.forEach((e) => va(s, k, e)));
          });
          let c = Array.from(s);
          return (
            c.length === 0 && c.push(Object.create(null)),
            _a.has(t) && a.set(t, c),
            c
          );
        }
        chartOptionScopes() {
          let { options: e, type: t } = this;
          return [e, z[t] || {}, H.datasets[t] || {}, { type: t }, H, k];
        }
        resolveNamedOptions(e, t, n, r = [``]) {
          let i = { $shared: !0 },
            { resolver: a, subPrefixes: o } = xr(this._resolverCache, e, r),
            s = a;
          if (Sr(a, t)) {
            ((i.$shared = !1), (n = at(n) ? n() : n));
            let t = this.createResolver(e, n, o);
            s = pt(a, n, t);
          }
          for (let e of t) i[e] = s[e];
          return i;
        }
        createResolver(e, t, n = [``], r) {
          let { resolver: i } = xr(this._resolverCache, e, n);
          return W(t) ? pt(i, t, void 0, r) : i;
        }
      }),
      (ba = (e) => W(e) && Object.getOwnPropertyNames(e).some((t) => at(e[t]))),
      (xa = `4.5.1`),
      (Sa = [`top`, `bottom`, `left`, `right`, `chartArea`]),
      (Ca = {}),
      (wa = (e) => {
        let t = Dr(e);
        return Object.values(Ca)
          .filter((e) => e.canvas === t)
          .pop();
      }),
      (Ta = class {
        static defaults = H;
        static instances = Ca;
        static overrides = z;
        static registry = ma;
        static version = xa;
        static getChart = wa;
        static register(...e) {
          (ma.add(...e), Ar());
        }
        static unregister(...e) {
          (ma.remove(...e), Ar());
        }
        constructor(e, t) {
          let n = (this.config = new ya(t)),
            r = Dr(e),
            i = wa(r);
          if (i)
            throw Error(
              `Canvas is already in use. Chart with ID '` +
                i.id +
                `' must be destroyed before the canvas with ID '` +
                i.canvas.id +
                `' can be reused.`,
            );
          let a = n.createResolver(n.chartOptionScopes(), this.getContext());
          ((this.platform = new (n.platform || Rn(r))()),
            this.platform.updateConfig(n));
          let o = this.platform.acquireContext(r, a.aspectRatio),
            s = o && o.canvas,
            c = s && s.height,
            l = s && s.width;
          if (
            ((this.id = ce()),
            (this.ctx = o),
            (this.canvas = s),
            (this.width = l),
            (this.height = c),
            (this._options = a),
            (this._aspectRatio = this.aspectRatio),
            (this._layers = []),
            (this._metasets = []),
            (this._stacks = void 0),
            (this.boxes = []),
            (this.currentDevicePixelRatio = void 0),
            (this.chartArea = void 0),
            (this._active = []),
            (this._lastEvent = void 0),
            (this._listeners = {}),
            (this._responsiveListeners = void 0),
            (this._sortedMetasets = []),
            (this.scales = {}),
            (this._plugins = new ha()),
            (this.$proxies = {}),
            (this._hiddenIndices = {}),
            (this.attached = !1),
            (this._animationsDisabled = void 0),
            (this.$context = void 0),
            (this._doResize = je((e) => this.update(e), a.resizeDelay || 0)),
            (this._dataChanges = []),
            (Ca[this.id] = this),
            !o || !s)
          ) {
            console.error(
              `Failed to create chart: can't acquire context from the given item`,
            );
            return;
          }
          (Ii.listen(this, `complete`, Tr),
            Ii.listen(this, `progress`, Er),
            this._initialize(),
            this.attached && this.update());
        }
        get aspectRatio() {
          let {
            options: { aspectRatio: e, maintainAspectRatio: t },
            width: n,
            height: r,
            _aspectRatio: i,
          } = this;
          return q(e) ? (t && i ? i : r ? n / r : null) : e;
        }
        get data() {
          return this.config.data;
        }
        set data(e) {
          this.config.data = e;
        }
        get options() {
          return this._options;
        }
        set options(e) {
          this.config.options = e;
        }
        get registry() {
          return ma;
        }
        _initialize() {
          return (
            this.notifyPlugins(`beforeInit`),
            this.options.responsive
              ? this.resize()
              : ge(this, this.options.devicePixelRatio),
            this.bindEvents(),
            this.notifyPlugins(`afterInit`),
            this
          );
        }
        clear() {
          return (fe(this.canvas, this.ctx), this);
        }
        stop() {
          return (Ii.stop(this), this);
        }
        resize(e, t) {
          Ii.running(this)
            ? (this._resizeBeforeDraw = { width: e, height: t })
            : this._resize(e, t);
        }
        _resize(e, t) {
          let n = this.options,
            r = this.canvas,
            i = n.maintainAspectRatio && this.aspectRatio,
            a = this.platform.getMaximumSize(r, e, t, i),
            o = n.devicePixelRatio || this.platform.getDevicePixelRatio(),
            s = this.width ? `resize` : `attach`;
          ((this.width = a.width),
            (this.height = a.height),
            (this._aspectRatio = this.aspectRatio),
            ge(this, o, !0) &&
              (this.notifyPlugins(`resize`, { size: a }),
              F(n.onResize, [this, a], this),
              this.attached && this._doResize(s) && this.render()));
        }
        ensureScalesHaveIDs() {
          let e = this.options.scales || {};
          J(e, (e, t) => {
            e.id = t;
          });
        }
        buildOrUpdateScales() {
          let e = this.options,
            t = e.scales,
            n = this.scales,
            r = Object.keys(n).reduce((e, t) => ((e[t] = !1), e), {}),
            i = [];
          (t &&
            (i = i.concat(
              Object.keys(t).map((e) => {
                let n = t[e],
                  r = pr(e, n),
                  i = r === `r`,
                  a = r === `x`;
                return {
                  options: n,
                  dposition: i ? `chartArea` : a ? `bottom` : `left`,
                  dtype: i ? `radialLinear` : a ? `category` : `linear`,
                };
              }),
            )),
            J(i, (t) => {
              let i = t.options,
                a = i.id,
                o = pr(a, i),
                s = I(i.type, t.dtype);
              ((i.position === void 0 ||
                Cr(i.position, o) !== Cr(t.dposition)) &&
                (i.position = t.dposition),
                (r[a] = !0));
              let c = null;
              (a in n && n[a].type === s
                ? (c = n[a])
                : ((c = new (ma.getScale(s))({
                    id: a,
                    type: s,
                    ctx: this.ctx,
                    chart: this,
                  })),
                  (n[c.id] = c)),
                c.init(i, e));
            }),
            J(r, (e, t) => {
              e || delete n[t];
            }),
            J(n, (e) => {
              (Zi.configure(this, e, e.options), Zi.addBox(this, e));
            }));
        }
        _updateMetasets() {
          let e = this._metasets,
            t = this.data.datasets.length,
            n = e.length;
          if ((e.sort((e, t) => e.index - t.index), n > t)) {
            for (let e = t; e < n; ++e) this._destroyDatasetMeta(e);
            e.splice(t, n - t);
          }
          this._sortedMetasets = e.slice(0).sort(wr(`order`, `index`));
        }
        _removeUnreferencedMetasets() {
          let {
            _metasets: e,
            data: { datasets: t },
          } = this;
          (e.length > t.length && delete this._stacks,
            e.forEach((e, n) => {
              t.filter((t) => t === e._dataset).length === 0 &&
                this._destroyDatasetMeta(n);
            }));
        }
        buildOrUpdateControllers() {
          let e = [],
            t = this.data.datasets,
            n,
            r;
          for (
            this._removeUnreferencedMetasets(), n = 0, r = t.length;
            n < r;
            n++
          ) {
            let r = t[n],
              i = this.getDatasetMeta(n),
              a = r.type || this.config.type;
            if (
              (i.type &&
                i.type !== a &&
                (this._destroyDatasetMeta(n), (i = this.getDatasetMeta(n))),
              (i.type = a),
              (i.indexAxis = r.indexAxis || cr(a, this.options)),
              (i.order = r.order || 0),
              (i.index = n),
              (i.label = `` + r.label),
              (i.visible = this.isDatasetVisible(n)),
              i.controller)
            )
              (i.controller.updateIndex(n), i.controller.linkScales());
            else {
              let t = ma.getController(a),
                { datasetElementType: r, dataElementType: o } = H.datasets[a];
              (Object.assign(t, {
                dataElementType: ma.getElement(o),
                datasetElementType: r && ma.getElement(r),
              }),
                (i.controller = new t(this, n)),
                e.push(i.controller));
            }
          }
          return (this._updateMetasets(), e);
        }
        _resetElements() {
          J(
            this.data.datasets,
            (e, t) => {
              this.getDatasetMeta(t).controller.reset();
            },
            this,
          );
        }
        reset() {
          (this._resetElements(), this.notifyPlugins(`reset`));
        }
        update(e) {
          let t = this.config;
          t.update();
          let n = (this._options = t.createResolver(
              t.chartOptionScopes(),
              this.getContext(),
            )),
            r = (this._animationsDisabled = !n.animation);
          if (
            (this._updateScales(),
            this._checkEventBindings(),
            this._updateHiddenIndices(),
            this._plugins.invalidate(),
            this.notifyPlugins(`beforeUpdate`, { mode: e, cancelable: !0 }) ===
              !1)
          )
            return;
          let i = this.buildOrUpdateControllers();
          this.notifyPlugins(`beforeElementsUpdate`);
          let a = 0;
          for (let e = 0, t = this.data.datasets.length; e < t; e++) {
            let { controller: t } = this.getDatasetMeta(e),
              n = !r && i.indexOf(t) === -1;
            (t.buildOrUpdateElements(n),
              (a = Math.max(+t.getMaxOverflow(), a)));
          }
          ((a = this._minPadding = n.layout.autoPadding ? a : 0),
            this._updateLayout(a),
            r ||
              J(i, (e) => {
                e.reset();
              }),
            this._updateDatasets(e),
            this.notifyPlugins(`afterUpdate`, { mode: e }),
            this._layers.sort(wr(`z`, `_idx`)));
          let { _active: o, _lastEvent: s } = this;
          (s
            ? this._eventHandler(s, !0)
            : o.length && this._updateHoverStyles(o, o, !0),
            this.render());
        }
        _updateScales() {
          (J(this.scales, (e) => {
            Zi.removeBox(this, e);
          }),
            this.ensureScalesHaveIDs(),
            this.buildOrUpdateScales());
        }
        _checkEventBindings() {
          let e = this.options,
            t = new Set(Object.keys(this._listeners)),
            n = new Set(e.events);
          (!ve(t, n) || !!this._responsiveListeners !== e.responsive) &&
            (this.unbindEvents(), this.bindEvents());
        }
        _updateHiddenIndices() {
          let { _hiddenIndices: e } = this,
            t = this._getUniformDataChanges() || [];
          for (let { method: n, start: r, count: i } of t)
            Or(e, r, n === `_removeElements` ? -i : i);
        }
        _getUniformDataChanges() {
          let e = this._dataChanges;
          if (!e || !e.length) return;
          this._dataChanges = [];
          let t = this.data.datasets.length,
            n = (t) =>
              new Set(
                e
                  .filter((e) => e[0] === t)
                  .map((e, t) => t + `,` + e.splice(1).join(`,`)),
              ),
            r = n(0);
          for (let e = 1; e < t; e++) if (!ve(r, n(e))) return;
          return Array.from(r)
            .map((e) => e.split(`,`))
            .map((e) => ({ method: e[1], start: +e[2], count: +e[3] }));
        }
        _updateLayout(e) {
          if (this.notifyPlugins(`beforeLayout`, { cancelable: !0 }) === !1)
            return;
          Zi.update(this, this.width, this.height, e);
          let t = this.chartArea,
            n = t.width <= 0 || t.height <= 0;
          ((this._layers = []),
            J(
              this.boxes,
              (e) => {
                (n && e.position === `chartArea`) ||
                  (e.configure && e.configure(),
                  this._layers.push(...e._layers()));
              },
              this,
            ),
            this._layers.forEach((e, t) => {
              e._idx = t;
            }),
            this.notifyPlugins(`afterLayout`));
        }
        _updateDatasets(e) {
          if (
            this.notifyPlugins(`beforeDatasetsUpdate`, {
              mode: e,
              cancelable: !0,
            }) !== !1
          ) {
            for (let e = 0, t = this.data.datasets.length; e < t; ++e)
              this.getDatasetMeta(e).controller.configure();
            for (let t = 0, n = this.data.datasets.length; t < n; ++t)
              this._updateDataset(t, at(e) ? e({ datasetIndex: t }) : e);
            this.notifyPlugins(`afterDatasetsUpdate`, { mode: e });
          }
        }
        _updateDataset(e, t) {
          let n = this.getDatasetMeta(e),
            r = { meta: n, index: e, mode: t, cancelable: !0 };
          this.notifyPlugins(`beforeDatasetUpdate`, r) !== !1 &&
            (n.controller._update(t),
            (r.cancelable = !1),
            this.notifyPlugins(`afterDatasetUpdate`, r));
        }
        render() {
          this.notifyPlugins(`beforeRender`, { cancelable: !0 }) !== !1 &&
            (Ii.has(this)
              ? this.attached && !Ii.running(this) && Ii.start(this)
              : (this.draw(), Tr({ chart: this })));
        }
        draw() {
          let e;
          if (this._resizeBeforeDraw) {
            let { width: e, height: t } = this._resizeBeforeDraw;
            ((this._resizeBeforeDraw = null), this._resize(e, t));
          }
          if (
            (this.clear(),
            this.width <= 0 ||
              this.height <= 0 ||
              this.notifyPlugins(`beforeDraw`, { cancelable: !0 }) === !1)
          )
            return;
          let t = this._layers;
          for (e = 0; e < t.length && t[e].z <= 0; ++e)
            t[e].draw(this.chartArea);
          for (this._drawDatasets(); e < t.length; ++e)
            t[e].draw(this.chartArea);
          this.notifyPlugins(`afterDraw`);
        }
        _getSortedDatasetMetas(e) {
          let t = this._sortedMetasets,
            n = [],
            r,
            i;
          for (r = 0, i = t.length; r < i; ++r) {
            let i = t[r];
            (!e || i.visible) && n.push(i);
          }
          return n;
        }
        getSortedVisibleDatasetMetas() {
          return this._getSortedDatasetMetas(!0);
        }
        _drawDatasets() {
          if (
            this.notifyPlugins(`beforeDatasetsDraw`, { cancelable: !0 }) === !1
          )
            return;
          let e = this.getSortedVisibleDatasetMetas();
          for (let t = e.length - 1; t >= 0; --t) this._drawDataset(e[t]);
          this.notifyPlugins(`afterDatasetsDraw`);
        }
        _drawDataset(e) {
          let t = this.ctx,
            n = { meta: e, index: e.index, cancelable: !0 },
            r = ut(this, e);
          this.notifyPlugins(`beforeDatasetDraw`, n) !== !1 &&
            (r && ot(t, r),
            e.controller.draw(),
            r && B(t),
            (n.cancelable = !1),
            this.notifyPlugins(`afterDatasetDraw`, n));
        }
        isPointInArea(e) {
          return M(e, this.chartArea, this._minPadding);
        }
        getElementsAtEventForMode(e, t, n, r) {
          let i = Yi.modes[t];
          return typeof i == `function` ? i(this, e, n, r) : [];
        }
        getDatasetMeta(e) {
          let t = this.data.datasets[e],
            n = this._metasets,
            r = n.filter((e) => e && e._dataset === t).pop();
          return (
            r ||
              ((r = {
                type: null,
                data: [],
                dataset: null,
                controller: null,
                hidden: null,
                xAxisID: null,
                yAxisID: null,
                order: (t && t.order) || 0,
                index: e,
                _dataset: t,
                _parsed: [],
                _sorted: !1,
              }),
              n.push(r)),
            r
          );
        }
        getContext() {
          return (this.$context ||= Me(null, { chart: this, type: `chart` }));
        }
        getVisibleDatasetCount() {
          return this.getSortedVisibleDatasetMetas().length;
        }
        isDatasetVisible(e) {
          let t = this.data.datasets[e];
          if (!t) return !1;
          let n = this.getDatasetMeta(e);
          return typeof n.hidden == `boolean` ? !n.hidden : !t.hidden;
        }
        setDatasetVisibility(e, t) {
          let n = this.getDatasetMeta(e);
          n.hidden = !t;
        }
        toggleDataVisibility(e) {
          this._hiddenIndices[e] = !this._hiddenIndices[e];
        }
        getDataVisibility(e) {
          return !this._hiddenIndices[e];
        }
        _updateVisibility(e, t, n) {
          let r = n ? `show` : `hide`,
            i = this.getDatasetMeta(e),
            a = i.controller._resolveAnimations(void 0, r);
          Ce(t)
            ? ((i.data[t].hidden = !n), this.update())
            : (this.setDatasetVisibility(e, n),
              a.update(i, { visible: n }),
              this.update((t) => (t.datasetIndex === e ? r : void 0)));
        }
        hide(e, t) {
          this._updateVisibility(e, t, !1);
        }
        show(e, t) {
          this._updateVisibility(e, t, !0);
        }
        _destroyDatasetMeta(e) {
          let t = this._metasets[e];
          (t && t.controller && t.controller._destroy(),
            delete this._metasets[e]);
        }
        _stop() {
          let e, t;
          for (
            this.stop(), Ii.remove(this), e = 0, t = this.data.datasets.length;
            e < t;
            ++e
          )
            this._destroyDatasetMeta(e);
        }
        destroy() {
          this.notifyPlugins(`beforeDestroy`);
          let { canvas: e, ctx: t } = this;
          (this._stop(),
            this.config.clearCache(),
            e &&
              (this.unbindEvents(),
              fe(e, t),
              this.platform.releaseContext(t),
              (this.canvas = null),
              (this.ctx = null)),
            delete Ca[this.id],
            this.notifyPlugins(`afterDestroy`));
        }
        toBase64Image(...e) {
          return this.canvas.toDataURL(...e);
        }
        bindEvents() {
          (this.bindUserEvents(),
            this.options.responsive
              ? this.bindResponsiveEvents()
              : (this.attached = !0));
        }
        bindUserEvents() {
          let e = this._listeners,
            t = this.platform,
            n = (n, r) => {
              (t.addEventListener(this, n, r), (e[n] = r));
            },
            r = (e, t, n) => {
              ((e.offsetX = t), (e.offsetY = n), this._eventHandler(e));
            };
          J(this.options.events, (e) => n(e, r));
        }
        bindResponsiveEvents() {
          this._responsiveListeners ||= {};
          let e = this._responsiveListeners,
            t = this.platform,
            n = (n, r) => {
              (t.addEventListener(this, n, r), (e[n] = r));
            },
            r = (n, r) => {
              e[n] && (t.removeEventListener(this, n, r), delete e[n]);
            },
            i = (e, t) => {
              this.canvas && this.resize(e, t);
            },
            a,
            o = () => {
              (r(`attach`, o),
                (this.attached = !0),
                this.resize(),
                n(`resize`, i),
                n(`detach`, a));
            };
          ((a = () => {
            ((this.attached = !1),
              r(`resize`, i),
              this._stop(),
              this._resize(0, 0),
              n(`attach`, o));
          }),
            t.isAttached(this.canvas) ? o() : a());
        }
        unbindEvents() {
          (J(this._listeners, (e, t) => {
            this.platform.removeEventListener(this, t, e);
          }),
            (this._listeners = {}),
            J(this._responsiveListeners, (e, t) => {
              this.platform.removeEventListener(this, t, e);
            }),
            (this._responsiveListeners = void 0));
        }
        updateHoverStyle(e, t, n) {
          let r = n ? `set` : `remove`,
            i,
            a,
            o,
            s;
          for (
            t === `dataset` &&
              ((i = this.getDatasetMeta(e[0].datasetIndex)),
              i.controller[`_` + r + `DatasetHoverStyle`]()),
              o = 0,
              s = e.length;
            o < s;
            ++o
          ) {
            a = e[o];
            let t = a && this.getDatasetMeta(a.datasetIndex).controller;
            t && t[r + `HoverStyle`](a.element, a.datasetIndex, a.index);
          }
        }
        getActiveElements() {
          return this._active || [];
        }
        setActiveElements(e) {
          let t = this._active || [],
            n = e.map(({ datasetIndex: e, index: t }) => {
              let n = this.getDatasetMeta(e);
              if (!n) throw Error(`No dataset found at index ` + e);
              return { datasetIndex: e, element: n.data[t], index: t };
            });
          xt(n, t) ||
            ((this._active = n),
            (this._lastEvent = null),
            this._updateHoverStyles(n, t));
        }
        notifyPlugins(e, t, n) {
          return this._plugins.notify(this, e, t, n);
        }
        isPluginEnabled(e) {
          return (
            this._plugins._cache.filter((t) => t.plugin.id === e).length === 1
          );
        }
        _updateHoverStyles(e, t, n) {
          let r = this.options.hover,
            i = (e, t) =>
              e.filter(
                (e) =>
                  !t.some(
                    (t) =>
                      e.datasetIndex === t.datasetIndex && e.index === t.index,
                  ),
              ),
            a = i(t, e),
            o = n ? e : i(e, t);
          (a.length && this.updateHoverStyle(a, r.mode, !1),
            o.length && r.mode && this.updateHoverStyle(o, r.mode, !0));
        }
        _eventHandler(e, t) {
          let n = {
              event: e,
              replay: t,
              cancelable: !0,
              inChartArea: this.isPointInArea(e),
            },
            r = (t) =>
              (t.options.events || this.options.events).includes(e.native.type);
          if (this.notifyPlugins(`beforeEvent`, n, r) === !1) return;
          let i = this._handleEvent(e, t, n.inChartArea);
          return (
            (n.cancelable = !1),
            this.notifyPlugins(`afterEvent`, n, r),
            (i || n.changed) && this.render(),
            this
          );
        }
        _handleEvent(e, t, n) {
          let { _active: r = [], options: i } = this,
            a = t,
            o = this._getActiveElements(e, r, n, a),
            s = Ee(e),
            c = kr(e, this._lastEvent, n, s);
          n &&
            ((this._lastEvent = null),
            F(i.onHover, [e, o, this], this),
            s && F(i.onClick, [e, o, this], this));
          let l = !xt(o, r);
          return (
            (l || t) && ((this._active = o), this._updateHoverStyles(o, r, t)),
            (this._lastEvent = c),
            l
          );
        }
        _getActiveElements(e, t, n, r) {
          if (e.type === `mouseout`) return [];
          if (!n) return t;
          let i = this.options.hover;
          return this.getElementsAtEventForMode(e, i.mode, i, r);
        }
      }),
      (Ea = typeof Path2D == `function`),
      (Da = class extends sa {
        static id = `line`;
        static defaults = {
          borderCapStyle: `butt`,
          borderDash: [],
          borderDashOffset: 0,
          borderJoinStyle: `miter`,
          borderWidth: 3,
          capBezierPoints: !0,
          cubicInterpolationMode: `default`,
          fill: !1,
          spanGaps: !1,
          stepped: !1,
          tension: 0,
        };
        static defaultRoutes = {
          backgroundColor: `backgroundColor`,
          borderColor: `borderColor`,
        };
        static descriptors = {
          _scriptable: !0,
          _indexable: (e) => e !== `borderDash` && e !== `fill`,
        };
        constructor(e) {
          (super(),
            (this.animated = !0),
            (this.options = void 0),
            (this._chart = void 0),
            (this._loop = void 0),
            (this._fullLoop = void 0),
            (this._path = void 0),
            (this._points = void 0),
            (this._segments = void 0),
            (this._decimated = !1),
            (this._pointsUpdated = !1),
            (this._datasetIndex = void 0),
            e && Object.assign(this, e));
        }
        updateControlPoints(e, t) {
          let n = this.options;
          if (
            (n.tension || n.cubicInterpolationMode === `monotone`) &&
            !n.stepped &&
            !this._pointsUpdated
          ) {
            let r = n.spanGaps ? this._loop : this._fullLoop;
            (Oe(this._points, n, e, r, t), (this._pointsUpdated = !0));
          }
        }
        set points(e) {
          ((this._points = e),
            delete this._segments,
            delete this._path,
            (this._pointsUpdated = !1));
        }
        get points() {
          return this._points;
        }
        get segments() {
          return (this._segments ||= Ge(this, this.options.segment));
        }
        first() {
          let e = this.segments,
            t = this.points;
          return e.length && t[e[0].start];
        }
        last() {
          let e = this.segments,
            t = this.points,
            n = e.length;
          return n && t[e[n - 1].end];
        }
        interpolate(e, t) {
          let n = this.options,
            r = e[t],
            i = this.points,
            a = it(this, { property: t, start: r, end: r });
          if (!a.length) return;
          let o = [],
            s = Rr(n),
            c,
            l;
          for (c = 0, l = a.length; c < l; ++c) {
            let { start: l, end: u } = a[c],
              d = i[l],
              f = i[u];
            if (d === f) {
              o.push(d);
              continue;
            }
            let p = s(d, f, Math.abs((r - d[t]) / (f[t] - d[t])), n.stepped);
            ((p[t] = e[t]), o.push(p));
          }
          return o.length === 1 ? o[0] : o;
        }
        pathSegment(e, t, n) {
          return Lr(this)(e, this, t, n);
        }
        path(e, t, n) {
          let r = this.segments,
            i = Lr(this),
            a = this._loop;
          ((t ||= 0), (n ||= this.points.length - t));
          for (let o of r) a &= i(e, this, o, { start: t, end: t + n - 1 });
          return !!a;
        }
        draw(e, t, n, r) {
          let i = this.options || {};
          ((this.points || []).length &&
            i.borderWidth &&
            (e.save(), Vr(e, this, n, r), e.restore()),
            this.animated &&
              ((this._pointsUpdated = !1), (this._path = void 0)));
        }
      }),
      (Oa = class extends sa {
        static id = `point`;
        parsed;
        skip;
        stop;
        static defaults = {
          borderWidth: 1,
          hitRadius: 1,
          hoverBorderWidth: 1,
          hoverRadius: 4,
          pointStyle: `circle`,
          radius: 3,
          rotation: 0,
        };
        static defaultRoutes = {
          backgroundColor: `backgroundColor`,
          borderColor: `borderColor`,
        };
        constructor(e) {
          (super(),
            (this.options = void 0),
            (this.parsed = void 0),
            (this.skip = void 0),
            (this.stop = void 0),
            e && Object.assign(this, e));
        }
        inRange(e, t, n) {
          let r = this.options,
            { x: i, y: a } = this.getProps([`x`, `y`], n);
          return (e - i) ** 2 + (t - a) ** 2 < (r.hitRadius + r.radius) ** 2;
        }
        inXRange(e, t) {
          return Hr(this, e, `x`, t);
        }
        inYRange(e, t) {
          return Hr(this, e, `y`, t);
        }
        getCenterPoint(e) {
          let { x: t, y: n } = this.getProps([`x`, `y`], e);
          return { x: t, y: n };
        }
        size(e) {
          e = e || this.options || {};
          let t = e.radius || 0;
          t = Math.max(t, (t && e.hoverRadius) || 0);
          let n = (t && e.borderWidth) || 0;
          return (t + n) * 2;
        }
        draw(e, t) {
          let n = this.options;
          this.skip ||
            n.radius < 0.1 ||
            !M(this, t, this.size(n) / 2) ||
            ((e.strokeStyle = n.borderColor),
            (e.lineWidth = n.borderWidth),
            (e.fillStyle = n.backgroundColor),
            ft(e, n, this.x, this.y));
        }
        getRange() {
          let e = this.options || {};
          return e.radius + e.hitRadius;
        }
      }),
      (ka = {
        average(e) {
          if (!e.length) return !1;
          let t,
            n,
            r = new Set(),
            i = 0,
            a = 0;
          for (t = 0, n = e.length; t < n; ++t) {
            let n = e[t].element;
            if (n && n.hasValue()) {
              let e = n.tooltipPosition();
              (r.add(e.x), (i += e.y), ++a);
            }
          }
          return a === 0 || r.size === 0
            ? !1
            : { x: [...r].reduce((e, t) => e + t) / r.size, y: i / a };
        },
        nearest(e, t) {
          if (!e.length) return !1;
          let n = t.x,
            r = t.y,
            i = 1 / 0,
            a,
            o,
            s;
          for (a = 0, o = e.length; a < o; ++a) {
            let n = e[a].element;
            if (n && n.hasValue()) {
              let e = n.getCenterPoint(),
                r = Ve(t, e);
              r < i && ((i = r), (s = n));
            }
          }
          if (s) {
            let e = s.tooltipPosition();
            ((n = e.x), (r = e.y));
          }
          return { x: n, y: r };
        },
      }),
      (Aa = {
        beforeTitle: j,
        title(e) {
          if (e.length > 0) {
            let t = e[0],
              n = t.chart.data.labels,
              r = n ? n.length : 0;
            if (this && this.options && this.options.mode === `dataset`)
              return t.dataset.label || ``;
            if (t.label) return t.label;
            if (r > 0 && t.dataIndex < r) return n[t.dataIndex];
          }
          return ``;
        },
        afterTitle: j,
        beforeBody: j,
        beforeLabel: j,
        label(e) {
          if (this && this.options && this.options.mode === `dataset`)
            return e.label + `: ` + e.formattedValue || e.formattedValue;
          let t = e.dataset.label || ``;
          t && (t += `: `);
          let n = e.formattedValue;
          return (q(n) || (t += n), t);
        },
        labelColor(e) {
          let t = e.chart
            .getDatasetMeta(e.datasetIndex)
            .controller.getStyle(e.dataIndex);
          return {
            borderColor: t.borderColor,
            backgroundColor: t.backgroundColor,
            borderWidth: t.borderWidth,
            borderDash: t.borderDash,
            borderDashOffset: t.borderDashOffset,
            borderRadius: 0,
          };
        },
        labelTextColor() {
          return this.options.bodyColor;
        },
        labelPointStyle(e) {
          let t = e.chart
            .getDatasetMeta(e.datasetIndex)
            .controller.getStyle(e.dataIndex);
          return { pointStyle: t.pointStyle, rotation: t.rotation };
        },
        afterLabel: j,
        afterBody: j,
        beforeFooter: j,
        footer: j,
        afterFooter: j,
      }),
      (ja = class extends sa {
        static positioners = ka;
        constructor(e) {
          (super(),
            (this.opacity = 0),
            (this._active = []),
            (this._eventPosition = void 0),
            (this._size = void 0),
            (this._cachedAnimations = void 0),
            (this._tooltipItems = []),
            (this.$animations = void 0),
            (this.$context = void 0),
            (this.chart = e.chart),
            (this.options = e.options),
            (this.dataPoints = void 0),
            (this.title = void 0),
            (this.beforeBody = void 0),
            (this.body = void 0),
            (this.afterBody = void 0),
            (this.footer = void 0),
            (this.xAlign = void 0),
            (this.yAlign = void 0),
            (this.x = void 0),
            (this.y = void 0),
            (this.height = void 0),
            (this.width = void 0),
            (this.caretX = void 0),
            (this.caretY = void 0),
            (this.labelColors = void 0),
            (this.labelPointStyles = void 0),
            (this.labelTextColors = void 0));
        }
        initialize(e) {
          ((this.options = e),
            (this._cachedAnimations = void 0),
            (this.$context = void 0));
        }
        _resolveAnimations() {
          let e = this._cachedAnimations;
          if (e) return e;
          let t = this.chart,
            n = this.options.setContext(this.getContext()),
            r = n.enabled && t.options.animation && n.animations,
            i = new Bi(this.chart, r);
          return (
            r._cacheable && (this._cachedAnimations = Object.freeze(i)),
            i
          );
        }
        getContext() {
          return (this.$context ||= ni(
            this.chart.getContext(),
            this,
            this._tooltipItems,
          ));
        }
        getTitle(e, t) {
          let { callbacks: n } = t,
            r = Y(n, `beforeTitle`, this, e),
            i = Y(n, `title`, this, e),
            a = Y(n, `afterTitle`, this, e),
            o = [];
          return (
            (o = Ur(o, Wr(r))),
            (o = Ur(o, Wr(i))),
            (o = Ur(o, Wr(a))),
            o
          );
        }
        getBeforeBody(e, t) {
          return ti(Y(t.callbacks, `beforeBody`, this, e));
        }
        getBody(e, t) {
          let { callbacks: n } = t,
            r = [];
          return (
            J(e, (e) => {
              let t = { before: [], lines: [], after: [] },
                i = ri(n, e);
              (Ur(t.before, Wr(Y(i, `beforeLabel`, this, e))),
                Ur(t.lines, Y(i, `label`, this, e)),
                Ur(t.after, Wr(Y(i, `afterLabel`, this, e))),
                r.push(t));
            }),
            r
          );
        }
        getAfterBody(e, t) {
          return ti(Y(t.callbacks, `afterBody`, this, e));
        }
        getFooter(e, t) {
          let { callbacks: n } = t,
            r = Y(n, `beforeFooter`, this, e),
            i = Y(n, `footer`, this, e),
            a = Y(n, `afterFooter`, this, e),
            o = [];
          return (
            (o = Ur(o, Wr(r))),
            (o = Ur(o, Wr(i))),
            (o = Ur(o, Wr(a))),
            o
          );
        }
        _createItems(e) {
          let t = this._active,
            n = this.chart.data,
            r = [],
            i = [],
            a = [],
            o = [],
            s,
            c;
          for (s = 0, c = t.length; s < c; ++s) o.push(Gr(this.chart, t[s]));
          return (
            e.filter && (o = o.filter((t, r, i) => e.filter(t, r, i, n))),
            e.itemSort && (o = o.sort((t, r) => e.itemSort(t, r, n))),
            J(o, (t) => {
              let n = ri(e.callbacks, t);
              (r.push(Y(n, `labelColor`, this, t)),
                i.push(Y(n, `labelPointStyle`, this, t)),
                a.push(Y(n, `labelTextColor`, this, t)));
            }),
            (this.labelColors = r),
            (this.labelPointStyles = i),
            (this.labelTextColors = a),
            (this.dataPoints = o),
            o
          );
        }
        update(e, t) {
          let n = this.options.setContext(this.getContext()),
            r = this._active,
            i,
            a = [];
          if (!r.length) this.opacity !== 0 && (i = { opacity: 0 });
          else {
            let e = ka[n.position].call(this, r, this._eventPosition);
            ((a = this._createItems(n)),
              (this.title = this.getTitle(a, n)),
              (this.beforeBody = this.getBeforeBody(a, n)),
              (this.body = this.getBody(a, n)),
              (this.afterBody = this.getAfterBody(a, n)),
              (this.footer = this.getFooter(a, n)));
            let t = (this._size = Kr(this, n)),
              o = Object.assign({}, e, t),
              s = Xr(this.chart, n, o),
              c = $r(n, o, s, this.chart);
            ((this.xAlign = s.xAlign),
              (this.yAlign = s.yAlign),
              (i = {
                opacity: 1,
                x: c.x,
                y: c.y,
                width: t.width,
                height: t.height,
                caretX: e.x,
                caretY: e.y,
              }));
          }
          ((this._tooltipItems = a),
            (this.$context = void 0),
            i && this._resolveAnimations().update(this, i),
            e &&
              n.external &&
              n.external.call(this, {
                chart: this.chart,
                tooltip: this,
                replay: t,
              }));
        }
        drawCaret(e, t, n, r) {
          let i = this.getCaretPosition(e, n, r);
          (t.lineTo(i.x1, i.y1), t.lineTo(i.x2, i.y2), t.lineTo(i.x3, i.y3));
        }
        getCaretPosition(e, t, n) {
          let { xAlign: r, yAlign: i } = this,
            { caretSize: a, cornerRadius: o } = n,
            { topLeft: s, topRight: c, bottomLeft: l, bottomRight: u } = ke(o),
            { x: d, y: f } = e,
            { width: p, height: m } = t,
            h,
            g,
            _,
            v,
            y,
            b;
          return (
            i === `center`
              ? ((y = f + m / 2),
                r === `left`
                  ? ((h = d), (g = h - a), (v = y + a), (b = y - a))
                  : ((h = d + p), (g = h + a), (v = y - a), (b = y + a)),
                (_ = h))
              : ((g =
                  r === `left`
                    ? d + Math.max(s, l) + a
                    : r === `right`
                      ? d + p - Math.max(c, u) - a
                      : this.caretX),
                i === `top`
                  ? ((v = f), (y = v - a), (h = g - a), (_ = g + a))
                  : ((v = f + m), (y = v + a), (h = g + a), (_ = g - a)),
                (b = v)),
            { x1: h, x2: g, x3: _, y1: v, y2: y, y3: b }
          );
        }
        drawTitle(e, t, n) {
          let r = this.title,
            i = r.length,
            a,
            o,
            s;
          if (i) {
            let c = mt(n.rtl, this.x, this.width);
            for (
              e.x = ei(this, n.titleAlign, n),
                t.textAlign = c.textAlign(n.titleAlign),
                t.textBaseline = `middle`,
                a = R(n.titleFont),
                o = n.titleSpacing,
                t.fillStyle = n.titleColor,
                t.font = a.string,
                s = 0;
              s < i;
              ++s
            )
              (t.fillText(r[s], c.x(e.x), e.y + a.lineHeight / 2),
                (e.y += a.lineHeight + o),
                s + 1 === i && (e.y += n.titleMarginBottom - o));
          }
        }
        _drawColorBox(e, t, n, r, i) {
          let a = this.labelColors[n],
            o = this.labelPointStyles[n],
            { boxHeight: s, boxWidth: c } = i,
            l = R(i.bodyFont),
            u = ei(this, `left`, i),
            d = r.x(u),
            f = s < l.lineHeight ? (l.lineHeight - s) / 2 : 0,
            p = t.y + f;
          if (i.usePointStyle) {
            let t = {
                radius: Math.min(c, s) / 2,
                pointStyle: o.pointStyle,
                rotation: o.rotation,
                borderWidth: 1,
              },
              n = r.leftForLtr(d, c) + c / 2,
              l = p + s / 2;
            ((e.strokeStyle = i.multiKeyBackground),
              (e.fillStyle = i.multiKeyBackground),
              ft(e, t, n, l),
              (e.strokeStyle = a.borderColor),
              (e.fillStyle = a.backgroundColor),
              ft(e, t, n, l));
          } else {
            ((e.lineWidth = W(a.borderWidth)
              ? Math.max(...Object.values(a.borderWidth))
              : a.borderWidth || 1),
              (e.strokeStyle = a.borderColor),
              e.setLineDash(a.borderDash || []),
              (e.lineDashOffset = a.borderDashOffset || 0));
            let t = r.leftForLtr(d, c),
              n = r.leftForLtr(r.xPlus(d, 1), c - 2),
              o = ke(a.borderRadius);
            Object.values(o).some((e) => e !== 0)
              ? (e.beginPath(),
                (e.fillStyle = i.multiKeyBackground),
                se(e, { x: t, y: p, w: c, h: s, radius: o }),
                e.fill(),
                e.stroke(),
                (e.fillStyle = a.backgroundColor),
                e.beginPath(),
                se(e, { x: n, y: p + 1, w: c - 2, h: s - 2, radius: o }),
                e.fill())
              : ((e.fillStyle = i.multiKeyBackground),
                e.fillRect(t, p, c, s),
                e.strokeRect(t, p, c, s),
                (e.fillStyle = a.backgroundColor),
                e.fillRect(n, p + 1, c - 2, s - 2));
          }
          e.fillStyle = this.labelTextColors[n];
        }
        drawBody(e, t, n) {
          let { body: r } = this,
            {
              bodySpacing: i,
              bodyAlign: a,
              displayColors: o,
              boxHeight: s,
              boxWidth: c,
              boxPadding: l,
            } = n,
            u = R(n.bodyFont),
            d = u.lineHeight,
            f = 0,
            p = mt(n.rtl, this.x, this.width),
            m = function (n) {
              (t.fillText(n, p.x(e.x + f), e.y + d / 2), (e.y += d + i));
            },
            h = p.textAlign(a),
            g,
            _,
            v,
            y,
            b,
            x,
            S;
          for (
            t.textAlign = a,
              t.textBaseline = `middle`,
              t.font = u.string,
              e.x = ei(this, h, n),
              t.fillStyle = n.bodyColor,
              J(this.beforeBody, m),
              f =
                o && h !== `right`
                  ? a === `center`
                    ? c / 2 + l
                    : c + 2 + l
                  : 0,
              y = 0,
              x = r.length;
            y < x;
            ++y
          ) {
            for (
              g = r[y],
                _ = this.labelTextColors[y],
                t.fillStyle = _,
                J(g.before, m),
                v = g.lines,
                o &&
                  v.length &&
                  (this._drawColorBox(t, e, y, p, n),
                  (d = Math.max(u.lineHeight, s))),
                b = 0,
                S = v.length;
              b < S;
              ++b
            )
              (m(v[b]), (d = u.lineHeight));
            J(g.after, m);
          }
          ((f = 0), (d = u.lineHeight), J(this.afterBody, m), (e.y -= i));
        }
        drawFooter(e, t, n) {
          let r = this.footer,
            i = r.length,
            a,
            o;
          if (i) {
            let s = mt(n.rtl, this.x, this.width);
            for (
              e.x = ei(this, n.footerAlign, n),
                e.y += n.footerMarginTop,
                t.textAlign = s.textAlign(n.footerAlign),
                t.textBaseline = `middle`,
                a = R(n.footerFont),
                t.fillStyle = n.footerColor,
                t.font = a.string,
                o = 0;
              o < i;
              ++o
            )
              (t.fillText(r[o], s.x(e.x), e.y + a.lineHeight / 2),
                (e.y += a.lineHeight + n.footerSpacing));
          }
        }
        drawBackground(e, t, n, r) {
          let { xAlign: i, yAlign: a } = this,
            { x: o, y: s } = e,
            { width: c, height: l } = n,
            {
              topLeft: u,
              topRight: d,
              bottomLeft: f,
              bottomRight: p,
            } = ke(r.cornerRadius);
          ((t.fillStyle = r.backgroundColor),
            (t.strokeStyle = r.borderColor),
            (t.lineWidth = r.borderWidth),
            t.beginPath(),
            t.moveTo(o + u, s),
            a === `top` && this.drawCaret(e, t, n, r),
            t.lineTo(o + c - d, s),
            t.quadraticCurveTo(o + c, s, o + c, s + d),
            a === `center` && i === `right` && this.drawCaret(e, t, n, r),
            t.lineTo(o + c, s + l - p),
            t.quadraticCurveTo(o + c, s + l, o + c - p, s + l),
            a === `bottom` && this.drawCaret(e, t, n, r),
            t.lineTo(o + f, s + l),
            t.quadraticCurveTo(o, s + l, o, s + l - f),
            a === `center` && i === `left` && this.drawCaret(e, t, n, r),
            t.lineTo(o, s + u),
            t.quadraticCurveTo(o, s, o + u, s),
            t.closePath(),
            t.fill(),
            r.borderWidth > 0 && t.stroke());
        }
        _updateAnimationTarget(e) {
          let t = this.chart,
            n = this.$animations,
            r = n && n.x,
            i = n && n.y;
          if (r || i) {
            let n = ka[e.position].call(
              this,
              this._active,
              this._eventPosition,
            );
            if (!n) return;
            let a = (this._size = Kr(this, e)),
              o = Object.assign({}, n, this._size),
              s = Xr(t, e, o),
              c = $r(e, o, s, t);
            (r._to !== c.x || i._to !== c.y) &&
              ((this.xAlign = s.xAlign),
              (this.yAlign = s.yAlign),
              (this.width = a.width),
              (this.height = a.height),
              (this.caretX = n.x),
              (this.caretY = n.y),
              this._resolveAnimations().update(this, c));
          }
        }
        _willRender() {
          return !!this.opacity;
        }
        draw(e) {
          let t = this.options.setContext(this.getContext()),
            n = this.opacity;
          if (!n) return;
          this._updateAnimationTarget(t);
          let r = { width: this.width, height: this.height },
            i = { x: this.x, y: this.y };
          n = Math.abs(n) < 0.001 ? 0 : n;
          let a = wt(t.padding),
            o =
              this.title.length ||
              this.beforeBody.length ||
              this.body.length ||
              this.afterBody.length ||
              this.footer.length;
          t.enabled &&
            o &&
            (e.save(),
            (e.globalAlpha = n),
            this.drawBackground(i, e, r, t),
            vt(e, t.textDirection),
            (i.y += a.top),
            this.drawTitle(i, e, t),
            this.drawBody(i, e, t),
            this.drawFooter(i, e, t),
            Ye(e, t.textDirection),
            e.restore());
        }
        getActiveElements() {
          return this._active || [];
        }
        setActiveElements(e, t) {
          let n = this._active,
            r = e.map(({ datasetIndex: e, index: t }) => {
              let n = this.chart.getDatasetMeta(e);
              if (!n) throw Error(`Cannot find a dataset at index ` + e);
              return { datasetIndex: e, element: n.data[t], index: t };
            }),
            i = !xt(n, r),
            a = this._positionChanged(r, t);
          (i || a) &&
            ((this._active = r),
            (this._eventPosition = t),
            (this._ignoreReplayEvents = !0),
            this.update(!0));
        }
        handleEvent(e, t, n = !0) {
          if (t && this._ignoreReplayEvents) return !1;
          this._ignoreReplayEvents = !1;
          let r = this.options,
            i = this._active || [],
            a = this._getActiveElements(e, i, t, n),
            o = this._positionChanged(a, e),
            s = t || !xt(a, i) || o;
          return (
            s &&
              ((this._active = a),
              (r.enabled || r.external) &&
                ((this._eventPosition = { x: e.x, y: e.y }),
                this.update(!0, t))),
            s
          );
        }
        _getActiveElements(e, t, n, r) {
          let i = this.options;
          if (e.type === `mouseout`) return [];
          if (!r)
            return t.filter(
              (e) =>
                this.chart.data.datasets[e.datasetIndex] &&
                this.chart
                  .getDatasetMeta(e.datasetIndex)
                  .controller.getParsed(e.index) !== void 0,
            );
          let a = this.chart.getElementsAtEventForMode(e, i.mode, i, n);
          return (i.reverse && a.reverse(), a);
        }
        _positionChanged(e, t) {
          let { caretX: n, caretY: r, options: i } = this,
            a = ka[i.position].call(this, e, t);
          return a !== !1 && (n !== a.x || r !== a.y);
        }
      }),
      (Ma = {
        id: `tooltip`,
        _element: ja,
        positioners: ka,
        afterInit(e, t, n) {
          n && (e.tooltip = new ja({ chart: e, options: n }));
        },
        beforeUpdate(e, t, n) {
          e.tooltip && e.tooltip.initialize(n);
        },
        reset(e, t, n) {
          e.tooltip && e.tooltip.initialize(n);
        },
        afterDraw(e) {
          let t = e.tooltip;
          if (t && t._willRender()) {
            let n = { tooltip: t };
            if (
              e.notifyPlugins(`beforeTooltipDraw`, { ...n, cancelable: !0 }) ===
              !1
            )
              return;
            (t.draw(e.ctx), e.notifyPlugins(`afterTooltipDraw`, n));
          }
        },
        afterEvent(e, t) {
          if (e.tooltip) {
            let n = t.replay;
            e.tooltip.handleEvent(t.event, n, t.inChartArea) &&
              (t.changed = !0);
          }
        },
        defaults: {
          enabled: !0,
          external: null,
          position: `average`,
          backgroundColor: `rgba(0,0,0,0.8)`,
          titleColor: `#fff`,
          titleFont: { weight: `bold` },
          titleSpacing: 2,
          titleMarginBottom: 6,
          titleAlign: `left`,
          bodyColor: `#fff`,
          bodySpacing: 2,
          bodyFont: {},
          bodyAlign: `left`,
          footerColor: `#fff`,
          footerSpacing: 2,
          footerMarginTop: 6,
          footerFont: { weight: `bold` },
          footerAlign: `left`,
          padding: 6,
          caretPadding: 2,
          caretSize: 5,
          cornerRadius: 6,
          boxHeight: (e, t) => t.bodyFont.size,
          boxWidth: (e, t) => t.bodyFont.size,
          multiKeyBackground: `#fff`,
          displayColors: !0,
          boxPadding: 0,
          borderColor: `rgba(0,0,0,0)`,
          borderWidth: 0,
          animation: { duration: 400, easing: `easeOutQuart` },
          animations: {
            numbers: {
              type: `number`,
              properties: [`x`, `y`, `width`, `height`, `caretX`, `caretY`],
            },
            opacity: { easing: `linear`, duration: 200 },
          },
          callbacks: Aa,
        },
        defaultRoutes: {
          bodyFont: `font`,
          footerFont: `font`,
          titleFont: `font`,
        },
        descriptors: {
          _scriptable: (e) =>
            e !== `filter` && e !== `itemSort` && e !== `external`,
          _indexable: !1,
          callbacks: { _scriptable: !1, _indexable: !1 },
          animation: { _fallback: !1 },
          animations: { _fallback: `animation` },
        },
        additionalOptionScopes: [`interaction`],
      }),
      (Na = class extends da {
        constructor(e) {
          (super(e),
            (this.start = void 0),
            (this.end = void 0),
            (this._startValue = void 0),
            (this._endValue = void 0),
            (this._valueRange = 0));
        }
        parse(e, t) {
          return q(e) ||
            ((typeof e == `number` || e instanceof Number) && !isFinite(+e))
            ? null
            : +e;
        }
        handleTickRangeOptions() {
          let { beginAtZero: e } = this.options,
            { minDefined: t, maxDefined: n } = this.getUserBounds(),
            { min: r, max: i } = this,
            a = (e) => (r = t ? r : e),
            o = (e) => (i = n ? i : e);
          if (e) {
            let e = Se(r),
              t = Se(i);
            e < 0 && t < 0 ? o(0) : e > 0 && t > 0 && a(0);
          }
          if (r === i) {
            let t = i === 0 ? 1 : Math.abs(i * 0.05);
            (o(i + t), e || a(r - t));
          }
          ((this.min = r), (this.max = i));
        }
        getTickLimit() {
          let { maxTicksLimit: e, stepSize: t } = this.options.ticks,
            n;
          return (
            t
              ? ((n = Math.ceil(this.max / t) - Math.floor(this.min / t) + 1),
                n > 1e3 &&
                  (console.warn(
                    `scales.${this.id}.ticks.stepSize: ${t} would result generating up to ${n} ticks. Limiting to 1000.`,
                  ),
                  (n = 1e3)))
              : ((n = this.computeTickLimit()), (e ||= 11)),
            e && (n = Math.min(e, n)),
            n
          );
        }
        computeTickLimit() {
          return 1 / 0;
        }
        buildTicks() {
          let e = this.options,
            t = e.ticks,
            n = this.getTickLimit();
          n = Math.max(2, n);
          let r = ii(
            {
              maxTicks: n,
              bounds: e.bounds,
              min: e.min,
              max: e.max,
              precision: t.precision,
              step: t.stepSize,
              count: t.count,
              maxDigits: this._maxDigits(),
              horizontal: this.isHorizontal(),
              minRotation: t.minRotation || 0,
              includeBounds: t.includeBounds !== !1,
            },
            this._range || this,
          );
          return (
            e.bounds === `ticks` && pe(r, this, `value`),
            e.reverse
              ? (r.reverse(), (this.start = this.max), (this.end = this.min))
              : ((this.start = this.min), (this.end = this.max)),
            r
          );
        }
        configure() {
          let e = this.ticks,
            t = this.min,
            n = this.max;
          if ((super.configure(), this.options.offset && e.length)) {
            let r = (n - t) / Math.max(e.length - 1, 1) / 2;
            ((t -= r), (n += r));
          }
          ((this._startValue = t),
            (this._endValue = n),
            (this._valueRange = n - t));
        }
        getLabelForValue(e) {
          return Pe(e, this.chart.options.locale, this.options.ticks.format);
        }
      }),
      (Pa = class extends Na {
        static id = `linear`;
        static defaults = { ticks: { callback: qe.formatters.numeric } };
        determineDataLimits() {
          let { min: e, max: t } = this.getMinMax(!0);
          ((this.min = G(e) ? e : 0),
            (this.max = G(t) ? t : 1),
            this.handleTickRangeOptions());
        }
        computeTickLimit() {
          let e = this.isHorizontal(),
            t = e ? this.width : this.height,
            n = A(this.options.ticks.minRotation),
            r = (e ? Math.sin(n) : Math.cos(n)) || 0.001,
            i = this._resolveTickFontOptions(0);
          return Math.ceil(t / Math.min(40, i.lineHeight / r));
        }
        getPixelForValue(e) {
          return e === null
            ? NaN
            : this.getPixelForDecimal(
                (e - this._startValue) / this._valueRange,
              );
        }
        getValueForPixel(e) {
          return (
            this._startValue + this.getDecimalForPixel(e) * this._valueRange
          );
        }
      }),
      (Fa = (e) => Math.floor(St(e))),
      (Ia = (e, t) => 10 ** (Fa(e) + t)),
      class extends da {
        static id = `logarithmic`;
        static defaults = {
          ticks: {
            callback: qe.formatters.logarithmic,
            major: { enabled: !0 },
          },
        };
        constructor(e) {
          (super(e),
            (this.start = void 0),
            (this.end = void 0),
            (this._startValue = void 0),
            (this._valueRange = 0));
        }
        parse(e, t) {
          let n = Na.prototype.parse.apply(this, [e, t]);
          if (n === 0) {
            this._zero = !0;
            return;
          }
          return G(n) && n > 0 ? n : null;
        }
        determineDataLimits() {
          let { min: e, max: t } = this.getMinMax(!0);
          ((this.min = G(e) ? Math.max(0, e) : null),
            (this.max = G(t) ? Math.max(0, t) : null),
            this.options.beginAtZero && (this._zero = !0),
            this._zero &&
              this.min !== this._suggestedMin &&
              !G(this._userMin) &&
              (this.min =
                e === Ia(this.min, 0) ? Ia(this.min, -1) : Ia(this.min, 0)),
            this.handleTickRangeOptions());
        }
        handleTickRangeOptions() {
          let { minDefined: e, maxDefined: t } = this.getUserBounds(),
            n = this.min,
            r = this.max,
            i = (t) => (n = e ? n : t),
            a = (e) => (r = t ? r : e);
          (n === r && (n <= 0 ? (i(1), a(10)) : (i(Ia(n, -1)), a(Ia(r, 1)))),
            n <= 0 && i(Ia(r, -1)),
            r <= 0 && a(Ia(n, 1)),
            (this.min = n),
            (this.max = r));
        }
        buildTicks() {
          let e = this.options,
            t = li({ min: this._userMin, max: this._userMax }, this);
          return (
            e.bounds === `ticks` && pe(t, this, `value`),
            e.reverse
              ? (t.reverse(), (this.start = this.max), (this.end = this.min))
              : ((this.start = this.min), (this.end = this.max)),
            t
          );
        }
        getLabelForValue(e) {
          return e === void 0
            ? `0`
            : Pe(e, this.chart.options.locale, this.options.ticks.format);
        }
        configure() {
          let e = this.min;
          (super.configure(),
            (this._startValue = St(e)),
            (this._valueRange = St(this.max) - St(e)));
        }
        getPixelForValue(e) {
          return (
            (e === void 0 || e === 0) && (e = this.min),
            e === null || isNaN(e)
              ? NaN
              : this.getPixelForDecimal(
                  e === this.min
                    ? 0
                    : (St(e) - this._startValue) / this._valueRange,
                )
          );
        }
        getValueForPixel(e) {
          let t = this.getDecimalForPixel(e);
          return 10 ** (this._startValue + t * this._valueRange);
        }
      },
      class extends Na {
        static id = `radialLinear`;
        static defaults = {
          display: !0,
          animate: !0,
          position: `chartArea`,
          angleLines: {
            display: !0,
            lineWidth: 1,
            borderDash: [],
            borderDashOffset: 0,
          },
          grid: { circular: !1 },
          startAngle: 0,
          ticks: { showLabelBackdrop: !0, callback: qe.formatters.numeric },
          pointLabels: {
            backdropColor: void 0,
            backdropPadding: 2,
            display: !0,
            font: { size: 10 },
            callback(e) {
              return e;
            },
            padding: 5,
            centerPointLabels: !1,
          },
        };
        static defaultRoutes = {
          "angleLines.color": `borderColor`,
          "pointLabels.color": `color`,
          "ticks.color": `color`,
        };
        static descriptors = { angleLines: { _fallback: `grid` } };
        constructor(e) {
          (super(e),
            (this.xCenter = void 0),
            (this.yCenter = void 0),
            (this.drawingArea = void 0),
            (this._pointLabels = []),
            (this._pointLabelItems = []));
        }
        setDimensions() {
          let e = (this._padding = wt(ui(this.options) / 2)),
            t = (this.width = this.maxWidth - e.width),
            n = (this.height = this.maxHeight - e.height);
          ((this.xCenter = Math.floor(this.left + t / 2 + e.left)),
            (this.yCenter = Math.floor(this.top + n / 2 + e.top)),
            (this.drawingArea = Math.floor(Math.min(t, n) / 2)));
        }
        determineDataLimits() {
          let { min: e, max: t } = this.getMinMax(!1);
          ((this.min = G(e) && !isNaN(e) ? e : 0),
            (this.max = G(t) && !isNaN(t) ? t : 0),
            this.handleTickRangeOptions());
        }
        computeTickLimit() {
          return Math.ceil(this.drawingArea / ui(this.options));
        }
        generateTickLabels(e) {
          (Na.prototype.generateTickLabels.call(this, e),
            (this._pointLabels = this.getLabels()
              .map((e, t) => {
                let n = F(this.options.pointLabels.callback, [e, t], this);
                return n || n === 0 ? n : ``;
              })
              .filter((e, t) => this.chart.getDataVisibility(t))));
        }
        fit() {
          let e = this.options;
          e.display && e.pointLabels.display
            ? pi(this)
            : this.setCenterPoint(0, 0, 0, 0);
        }
        setCenterPoint(e, t, n, r) {
          ((this.xCenter += Math.floor((e - t) / 2)),
            (this.yCenter += Math.floor((n - r) / 2)),
            (this.drawingArea -= Math.min(
              this.drawingArea / 2,
              Math.max(e, t, n, r),
            )));
        }
        getIndexAngle(e) {
          let t = st / (this._pointLabels.length || 1),
            n = this.options.startAngle || 0;
          return _e(e * t + A(n));
        }
        getDistanceFromCenterForValue(e) {
          if (q(e)) return NaN;
          let t = this.drawingArea / (this.max - this.min);
          return this.options.reverse ? (this.max - e) * t : (e - this.min) * t;
        }
        getValueForDistanceFromCenter(e) {
          if (q(e)) return NaN;
          let t = e / (this.drawingArea / (this.max - this.min));
          return this.options.reverse ? this.max - t : this.min + t;
        }
        getPointLabelContext(e) {
          let t = this._pointLabels || [];
          if (e >= 0 && e < t.length) {
            let n = t[e];
            return Ti(this.getContext(), e, n);
          }
        }
        getPointPosition(e, t, n = 0) {
          let r = this.getIndexAngle(e) - dt + n;
          return {
            x: Math.cos(r) * t + this.xCenter,
            y: Math.sin(r) * t + this.yCenter,
            angle: r,
          };
        }
        getPointPositionForValue(e, t) {
          return this.getPointPosition(
            e,
            this.getDistanceFromCenterForValue(t),
          );
        }
        getBasePosition(e) {
          return this.getPointPositionForValue(e || 0, this.getBaseValue());
        }
        getPointLabelPosition(e) {
          let {
            left: t,
            top: n,
            right: r,
            bottom: i,
          } = this._pointLabelItems[e];
          return { left: t, top: n, right: r, bottom: i };
        }
        drawBackground() {
          let {
            backgroundColor: e,
            grid: { circular: t },
          } = this.options;
          if (e) {
            let n = this.ctx;
            (n.save(),
              n.beginPath(),
              Ci(
                this,
                this.getDistanceFromCenterForValue(this._endValue),
                t,
                this._pointLabels.length,
              ),
              n.closePath(),
              (n.fillStyle = e),
              n.fill(),
              n.restore());
          }
        }
        drawGrid() {
          let e = this.ctx,
            t = this.options,
            { angleLines: n, grid: r, border: i } = t,
            a = this._pointLabels.length,
            o,
            s,
            c;
          if (
            (t.pointLabels.display && Si(this, a),
            r.display &&
              this.ticks.forEach((e, t) => {
                if (t !== 0 || (t === 0 && this.min < 0)) {
                  s = this.getDistanceFromCenterForValue(e.value);
                  let n = this.getContext(t),
                    o = r.setContext(n),
                    c = i.setContext(n);
                  wi(this, o, s, a, c);
                }
              }),
            n.display)
          ) {
            for (e.save(), o = a - 1; o >= 0; o--) {
              let r = n.setContext(this.getPointLabelContext(o)),
                { color: i, lineWidth: a } = r;
              a &&
                i &&
                ((e.lineWidth = a),
                (e.strokeStyle = i),
                e.setLineDash(r.borderDash),
                (e.lineDashOffset = r.borderDashOffset),
                (s = this.getDistanceFromCenterForValue(
                  t.reverse ? this.min : this.max,
                )),
                (c = this.getPointPosition(o, s)),
                e.beginPath(),
                e.moveTo(this.xCenter, this.yCenter),
                e.lineTo(c.x, c.y),
                e.stroke());
            }
            e.restore();
          }
        }
        drawBorder() {}
        drawLabels() {
          let e = this.ctx,
            t = this.options,
            n = t.ticks;
          if (!n.display) return;
          let r = this.getIndexAngle(0),
            i,
            a;
          (e.save(),
            e.translate(this.xCenter, this.yCenter),
            e.rotate(r),
            (e.textAlign = `center`),
            (e.textBaseline = `middle`),
            this.ticks.forEach((r, o) => {
              if (o === 0 && this.min >= 0 && !t.reverse) return;
              let s = n.setContext(this.getContext(o)),
                c = R(s.font);
              if (
                ((i = this.getDistanceFromCenterForValue(this.ticks[o].value)),
                s.showLabelBackdrop)
              ) {
                ((e.font = c.string),
                  (a = e.measureText(r.label).width),
                  (e.fillStyle = s.backdropColor));
                let t = wt(s.backdropPadding);
                e.fillRect(
                  -a / 2 - t.left,
                  -i - c.size / 2 - t.top,
                  a + t.width,
                  c.size + t.height,
                );
              }
              ie(e, r.label, 0, -i, c, {
                color: s.color,
                strokeColor: s.textStrokeColor,
                strokeWidth: s.textStrokeWidth,
              });
            }),
            e.restore());
        }
        drawTitle() {}
      },
      (La = {
        millisecond: { common: !0, size: 1, steps: 1e3 },
        second: { common: !0, size: 1e3, steps: 60 },
        minute: { common: !0, size: 6e4, steps: 60 },
        hour: { common: !0, size: 36e5, steps: 24 },
        day: { common: !0, size: 864e5, steps: 30 },
        week: { common: !1, size: 6048e5, steps: 4 },
        month: { common: !0, size: 2628e6, steps: 12 },
        quarter: { common: !1, size: 7884e6, steps: 4 },
        year: { common: !0, size: 3154e7 },
      }),
      (X = Object.keys(La)),
      (Ra = class extends da {
        static id = `time`;
        static defaults = {
          bounds: `data`,
          adapters: {},
          time: {
            parser: !1,
            unit: !1,
            round: !1,
            isoWeekday: !1,
            minUnit: `millisecond`,
            displayFormats: {},
          },
          ticks: { source: `auto`, callback: !1, major: { enabled: !1 } },
        };
        constructor(e) {
          (super(e),
            (this._cache = { data: [], labels: [], all: [] }),
            (this._unit = `day`),
            (this._majorUnit = void 0),
            (this._offsets = {}),
            (this._normalized = !1),
            (this._parseOpts = void 0));
        }
        init(e, t = {}) {
          let n = (e.time ||= {}),
            r = (this._adapter = new Ji._date(e.adapters.date));
          (r.init(t),
            bt(n.displayFormats, r.formats()),
            (this._parseOpts = {
              parser: n.parser,
              round: n.round,
              isoWeekday: n.isoWeekday,
            }),
            super.init(e),
            (this._normalized = t.normalized));
        }
        parse(e, t) {
          return e === void 0 ? null : Di(this, e);
        }
        beforeLayout() {
          (super.beforeLayout(),
            (this._cache = { data: [], labels: [], all: [] }));
        }
        determineDataLimits() {
          let e = this.options,
            t = this._adapter,
            n = e.time.unit || `day`,
            {
              min: r,
              max: i,
              minDefined: a,
              maxDefined: o,
            } = this.getUserBounds();
          function s(e) {
            (!a && !isNaN(e.min) && (r = Math.min(r, e.min)),
              !o && !isNaN(e.max) && (i = Math.max(i, e.max)));
          }
          ((!a || !o) &&
            (s(this._getLabelBounds()),
            (e.bounds !== `ticks` || e.ticks.source !== `labels`) &&
              s(this.getMinMax(!1))),
            (r = G(r) && !isNaN(r) ? r : +t.startOf(Date.now(), n)),
            (i = G(i) && !isNaN(i) ? i : +t.endOf(Date.now(), n) + 1),
            (this.min = Math.min(r, i - 1)),
            (this.max = Math.max(r + 1, i)));
        }
        _getLabelBounds() {
          let e = this.getLabelTimestamps(),
            t = 1 / 0,
            n = -1 / 0;
          return (
            e.length && ((t = e[0]), (n = e[e.length - 1])),
            { min: t, max: n }
          );
        }
        buildTicks() {
          let e = this.options,
            t = e.time,
            n = e.ticks,
            r =
              n.source === `labels`
                ? this.getLabelTimestamps()
                : this._generate();
          e.bounds === `ticks` &&
            r.length &&
            ((this.min = this._userMin || r[0]),
            (this.max = this._userMax || r[r.length - 1]));
          let i = this.min,
            a = this.max,
            o = yt(r, i, a);
          return (
            (this._unit =
              t.unit ||
              (n.autoSkip
                ? Oi(t.minUnit, this.min, this.max, this._getLabelCapacity(i))
                : ki(this, o.length, t.minUnit, this.min, this.max))),
            (this._majorUnit =
              !n.major.enabled || this._unit === `year`
                ? void 0
                : Ai(this._unit)),
            this.initOffsets(r),
            e.reverse && o.reverse(),
            Ni(this, o, this._majorUnit)
          );
        }
        afterAutoSkip() {
          this.options.offsetAfterAutoskip &&
            this.initOffsets(this.ticks.map((e) => +e.value));
        }
        initOffsets(e = []) {
          let t = 0,
            n = 0,
            r,
            i;
          this.options.offset &&
            e.length &&
            ((r = this.getDecimalForValue(e[0])),
            (t =
              e.length === 1 ? 1 - r : (this.getDecimalForValue(e[1]) - r) / 2),
            (i = this.getDecimalForValue(e[e.length - 1])),
            (n =
              e.length === 1
                ? i
                : (i - this.getDecimalForValue(e[e.length - 2])) / 2));
          let a = e.length < 3 ? 0.5 : 0.25;
          ((t = ye(t, 0, a)),
            (n = ye(n, 0, a)),
            (this._offsets = { start: t, end: n, factor: 1 / (t + 1 + n) }));
        }
        _generate() {
          let e = this._adapter,
            t = this.min,
            n = this.max,
            r = this.options,
            i = r.time,
            a = i.unit || Oi(i.minUnit, t, n, this._getLabelCapacity(t)),
            o = I(r.ticks.stepSize, 1),
            s = a === `week` && i.isoWeekday,
            c = Ke(s) || s === !0,
            l = {},
            u = t,
            d,
            f;
          if (
            (c && (u = +e.startOf(u, `isoWeek`, s)),
            (u = +e.startOf(u, c ? `day` : a)),
            e.diff(n, t, a) > 1e5 * o)
          )
            throw Error(
              t +
                ` and ` +
                n +
                ` are too far apart with stepSize of ` +
                o +
                ` ` +
                a,
            );
          let p = r.ticks.source === `data` && this.getDataTimestamps();
          for (d = u, f = 0; d < n; d = +e.add(d, o, a), f++) ji(l, d, p);
          return (
            (d === n || r.bounds === `ticks` || f === 1) && ji(l, d, p),
            Object.keys(l)
              .sort(Ei)
              .map((e) => +e)
          );
        }
        getLabelForValue(e) {
          let t = this._adapter,
            n = this.options.time;
          return n.tooltipFormat
            ? t.format(e, n.tooltipFormat)
            : t.format(e, n.displayFormats.datetime);
        }
        format(e, t) {
          let n = this.options.time.displayFormats,
            r = this._unit,
            i = t || n[r];
          return this._adapter.format(e, i);
        }
        _tickFormatFunction(e, t, n, r) {
          let i = this.options,
            a = i.ticks.callback;
          if (a) return F(a, [e, t, n], this);
          let o = i.time.displayFormats,
            s = this._unit,
            c = this._majorUnit,
            l = s && o[s],
            u = c && o[c],
            d = n[t],
            f = c && u && d && d.major;
          return this._adapter.format(e, r || (f ? u : l));
        }
        generateTickLabels(e) {
          let t, n, r;
          for (t = 0, n = e.length; t < n; ++t)
            ((r = e[t]), (r.label = this._tickFormatFunction(r.value, t, e)));
        }
        getDecimalForValue(e) {
          return e === null ? NaN : (e - this.min) / (this.max - this.min);
        }
        getPixelForValue(e) {
          let t = this._offsets,
            n = this.getDecimalForValue(e);
          return this.getPixelForDecimal((t.start + n) * t.factor);
        }
        getValueForPixel(e) {
          let t = this._offsets,
            n = this.getDecimalForPixel(e) / t.factor - t.end;
          return this.min + n * (this.max - this.min);
        }
        _getLabelSize(e) {
          let t = this.options.ticks,
            n = this.ctx.measureText(e).width,
            r = A(this.isHorizontal() ? t.maxRotation : t.minRotation),
            i = Math.cos(r),
            a = Math.sin(r),
            o = this._resolveTickFontOptions(0).size;
          return { w: n * i + o * a, h: n * a + o * i };
        }
        _getLabelCapacity(e) {
          let t = this.options.time,
            n = t.displayFormats,
            r = n[t.unit] || n.millisecond,
            i = this._tickFormatFunction(
              e,
              0,
              Ni(this, [e], this._majorUnit),
              r,
            ),
            a = this._getLabelSize(i),
            o =
              Math.floor(
                this.isHorizontal() ? this.width / a.w : this.height / a.h,
              ) - 1;
          return o > 0 ? o : 1;
        }
        getDataTimestamps() {
          let e = this._cache.data || [],
            t,
            n;
          if (e.length) return e;
          let r = this.getMatchingVisibleMetas();
          if (this._normalized && r.length)
            return (this._cache.data =
              r[0].controller.getAllParsedValues(this));
          for (t = 0, n = r.length; t < n; ++t)
            e = e.concat(r[t].controller.getAllParsedValues(this));
          return (this._cache.data = this.normalize(e));
        }
        getLabelTimestamps() {
          let e = this._cache.labels || [],
            t,
            n;
          if (e.length) return e;
          let r = this.getLabels();
          for (t = 0, n = r.length; t < n; ++t) e.push(Di(this, r[t]));
          return (this._cache.labels = this._normalized
            ? e
            : this.normalize(e));
        }
        normalize(e) {
          return Qe(e.sort(Ei));
        }
      }),
      class extends Ra {
        static id = `timeseries`;
        static defaults = Ra.defaults;
        constructor(e) {
          (super(e),
            (this._table = []),
            (this._minPos = void 0),
            (this._tableRange = void 0));
        }
        initOffsets() {
          let e = this._getTimestampsForTable(),
            t = (this._table = this.buildLookupTable(e));
          ((this._minPos = Pi(t, this.min)),
            (this._tableRange = Pi(t, this.max) - this._minPos),
            super.initOffsets(e));
        }
        buildLookupTable(e) {
          let { min: t, max: n } = this,
            r = [],
            i = [],
            a,
            o,
            s,
            c,
            l;
          for (a = 0, o = e.length; a < o; ++a)
            ((c = e[a]), c >= t && c <= n && r.push(c));
          if (r.length < 2)
            return [
              { time: t, pos: 0 },
              { time: n, pos: 1 },
            ];
          for (a = 0, o = r.length; a < o; ++a)
            ((l = r[a + 1]),
              (s = r[a - 1]),
              (c = r[a]),
              Math.round((l + s) / 2) !== c &&
                i.push({ time: c, pos: a / (o - 1) }));
          return i;
        }
        _generate() {
          let e = this.min,
            t = this.max,
            n = super.getDataTimestamps();
          return (
            (!n.includes(e) || !n.length) && n.splice(0, 0, e),
            (!n.includes(t) || n.length === 1) && n.push(t),
            n.sort((e, t) => e - t)
          );
        }
        _getTimestampsForTable() {
          let e = this._cache.all || [];
          if (e.length) return e;
          let t = this.getDataTimestamps(),
            n = this.getLabelTimestamps();
          return (
            (e =
              t.length && n.length
                ? this.normalize(t.concat(n))
                : t.length
                  ? t
                  : n),
            (e = this._cache.all = e),
            e
          );
        }
        getDecimalForValue(e) {
          return (Pi(this._table, e) - this._minPos) / this._tableRange;
        }
        getValueForPixel(e) {
          let t = this._offsets,
            n = this.getDecimalForPixel(e) / t.factor - t.end;
          return Pi(this._table, n * this._tableRange + this._minPos, !0);
        }
      });
  }))();
}
var Z,
  Q,
  Ba,
  Va,
  Ha,
  Ua,
  Wa,
  Ga,
  Ka,
  qa,
  Ja,
  Ya,
  Xa,
  Za,
  Qa,
  $a,
  eo,
  to,
  no,
  ro,
  io,
  ao,
  oo,
  so,
  co,
  lo,
  uo,
  fo,
  po,
  mo,
  ho,
  go,
  _o,
  vo,
  $,
  yo,
  bo,
  xo,
  So,
  Co,
  wo,
  To,
  Eo,
  Do,
  Oo,
  ko,
  Ao,
  jo,
  Mo,
  No;
function Po() {
  return (Po = e(() => {
    (za(),
      l(),
      (Z = o()),
      r(),
      Tt(),
      S(),
      Ot(),
      E(),
      O(),
      Pt(),
      d(),
      At(),
      (Q = s()),
      n(),
      (Ba = 3.5),
      (Va = 6),
      (Ha = 4.5),
      (Ua = 40),
      (Wa = 2e4),
      (Ga = 120),
      (Ka = 13),
      (qa = 18),
      (Ja = 12),
      (Ya = 10),
      (Xa = 2),
      (Za = 5),
      (Qa = 13),
      ($a = 2),
      (eo = 2),
      (to = 11),
      (no = 14),
      (ro = 3),
      (io = 12),
      (ao = 160),
      (oo = `400 8px sans-serif`),
      (so = 6),
      (co = 2),
      (lo = 72),
      (uo = 64),
      (fo = []),
      (po = []),
      (mo = []),
      (ho = []),
      (go = 16),
      Ta.register(Gi, Da, Oa, Pa, Ki, Ma),
      (_o = null),
      (vo = () =>
        typeof window > `u`
          ? Promise.resolve()
          : ((_o ??= Promise.all([
              i(
                () =>
                  import(`./hammer-edb1316c3532.js`).then((e) => t(e.default)),
                __vite__mapDeps([0, 1, 2]),
                import.meta.url,
              ),
              i(
                () => import(`./chartjs-plugin-zoom.esm-de28aa5862dc.js`),
                __vite__mapDeps([3, 2, 4, 1]),
                import.meta.url,
              ),
            ]).then(([, e]) => {
              Ta.register(e.default);
            })),
            _o)),
      typeof window < `u` && vo(),
      ($ = (e, t, n) => {
        let r = window.getComputedStyle(e).getPropertyValue(t).trim();
        return r.length > 0
          ? r
          : n || window.getComputedStyle(e).color || `currentColor`;
      }),
      (yo = (e, t, n) => {
        if (!t) return n;
        let r = t.match(/^var\(\s*(--[\w-]+)(?:\s*,\s*([^)]+))?\s*\)$/);
        return r ? $(e, r[1], r[2]?.trim() ?? n) : t;
      }),
      (bo = (e) =>
        e
          ?.split(/[\s,]+/)
          .map((e) => Number(e))
          .filter((e) => Number.isFinite(e) && e >= 0) ?? []),
      (xo = (e, t, n) => Math.min(n, Math.max(t, e))),
      (So = (e, t) => {
        let [n, r] = e.toExponential(2).split(`e`);
        return `${Ft(Number(n), 2, t)}e${r}`;
      }),
      (Co = (e, t, n = `en-US`) => {
        let r = Ft(e, 2, n);
        return !t || t(r) <= uo ? r : So(e, n);
      }),
      (wo = ({
        canvasHeight: e,
        canvasWidth: t,
        measureText: n,
        viewport: r,
        locale: i = `en-US`,
      }) => {
        if (r.xDomain[0] > 0 || r.xDomain[1] < 0) return 0;
        let a = Math.max(2, Math.round(e / Ua)),
          o = c()
            .domain(r.yDomain)
            .ticks(a)
            .filter((e) => Math.abs(e) > 1e-9)
            .map((e) => Co(e, n, i));
        if (o.length === 0) return 0;
        let s = Math.max(...o.map(n)) + so + co,
          [l, u] = r.xDomain,
          d = (0 - l) / (u - l),
          f = d * t;
        if (f >= s) return 0;
        let p = 1 - d;
        return p <= 0 ? 0 : xo(Math.ceil((s - f) / p), 0, lo);
      }),
      (To = ({
        evaluateY: e,
        sampleCount: t,
        xEnd: n,
        xStart: r,
        yMax: i,
        yMin: a,
      }) => {
        let o = [],
          s = [],
          c = () => {
            (s.length >= 2 && o.push(s), (s = []));
          };
        for (let o = 0; o <= t; o += 1) {
          let l = r + ((n - r) * o) / t,
            u = e(l);
          if (!Number.isFinite(u)) {
            c();
            continue;
          }
          s.push({ x: l, y: xo(u, a, i) });
        }
        return (c(), o);
      }),
      (Eo = ({ chartArea: e, pixelX: t, pixelY: n, pointRadius: r }) =>
        t >= e.left - r &&
        t <= e.right + r &&
        n >= e.top - r &&
        n <= e.bottom + r),
      (Do = ({ chartArea: e, fromX: t, fromY: n, toX: r, toY: i }) => {
        let a = 0,
          o = 1,
          s = r - t,
          c = i - n,
          l = (e, t) => {
            if (Math.abs(e) <= 2 ** -52) return t >= 0;
            let n = t / e;
            if (e < 0) {
              if (n > o) return !1;
              a = Math.max(a, n);
            } else {
              if (n < a) return !1;
              o = Math.min(o, n);
            }
            return !0;
          };
        return (
          l(-s, t - e.left) &&
          l(s, e.right - t) &&
          l(-c, n - e.top) &&
          l(c, e.bottom - n)
        );
      }),
      (Oo = ({
        chartArea: e,
        ctx: t,
        fillColor: n,
        label: r,
        pixelX: i,
        pixelY: a,
        pointRadius: o,
        strokeColor: s,
        textColor: c,
      }) => {
        (t.save(),
          (t.font = `600 ${Qa}px ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`),
          (t.textBaseline = `middle`));
        let l = m(Qa),
          u = t.measureText(r).width + 24,
          d = e.left,
          f = Math.max(d, e.right - u),
          p = xo(i - u / 2, d, f),
          h = a - o - $a - 5 - l,
          g = a + o + $a + 5,
          v = h >= e.top || g + l > e.bottom,
          y = Math.max(e.top, e.bottom - l),
          b = xo(v ? h : g, e.top, y),
          x = xo(i, p + l / 2, p + u - l / 2),
          S = v ? b + l - 1 : b + 1,
          C = v ? Math.min(S + 5, a - o - $a) : Math.max(S - 5, a + o + $a);
        (_({
          context: t,
          x: p,
          y: b,
          width: u,
          height: l,
          pointerSide: v ? `bottom` : `top`,
          pointerOffset: x - p,
          pointerTipOffset: i - p,
          pointerHeight: Math.abs(C - S),
          fillColor: n,
          strokeColor: s,
          strokeWidth: eo,
        }),
          (t.fillStyle = c),
          (t.textAlign = `center`),
          t.fillText(r, p + u / 2, b + l / 2),
          t.restore());
      }),
      (ko = ({
        chartArea: e,
        ctx: t,
        fromX: n,
        fromY: r,
        toX: i,
        toY: a,
        label: o,
        placement: s = `auto`,
        offsetPx: c = no,
      }) => {
        let l = Math.atan2(a - r, i - n),
          u = -Math.sin(l),
          d = Math.cos(l);
        s === `left`
          ? ((u = -1), (d = 0))
          : s === `right`
            ? ((u = 1), (d = 0))
            : s === `above`
              ? ((u = 0), (d = -1))
              : s === `below`
                ? ((u = 0), (d = 1))
                : d < 0 && ((u = -u), (d = -d));
        let f = s === `auto` ? l : 0;
        s === `auto` &&
          (f > Math.PI / 2
            ? (f -= Math.PI)
            : f < -Math.PI / 2 && (f += Math.PI));
        let p = t.measureText(o).width,
          m = to,
          h = s === `left` ? `right` : s === `right` ? `left` : `center`,
          g = (n + i) / 2 + u * c,
          _ =
            (r + a) / 2 + d * (s === `above` || s === `below` ? c + m / 2 : c),
          v =
            h === `center`
              ? e.left + p / 2 + 2
              : h === `left`
                ? e.left + 2
                : e.left + p + 2,
          y =
            h === `center`
              ? e.right - p / 2 - 2
              : h === `left`
                ? e.right - p - 2
                : e.right - 2;
        return {
          x: xo(g, v, y),
          y: xo(_, e.top + m, e.bottom - m),
          rotation: f,
          textAlign: h,
        };
      }),
      Ta.register({
        id: `graphableFunctionAxisLabels`,
        afterDraw(e) {
          let t = e.options.plugins?.graphableFunctionAxisLabels;
          if (t === !1) return;
          let n = typeof t == `object` && t.integerGrid === !0,
            r = e.scales.x,
            i = e.scales.y;
          if (!r || !i) return;
          let { ctx: a, chartArea: o } = e,
            s = e.canvas.parentElement;
          if (!s) return;
          let l = $(s, `--border-heavy`),
            u = $(s, `--border-light`),
            d = $(s, `--text-tertiary`);
          (a.save(), (a.font = oo));
          let f = (e) => a.measureText(e).width,
            p = Math.max(2, Math.round((o.right - o.left) / Ua)),
            m = Math.max(2, Math.round((o.bottom - o.top) / Ua)),
            h = c()
              .domain([r.min, r.max])
              .ticks(p)
              .filter((e) => Math.abs(e) > 1e-9 && (!n || Number.isInteger(e))),
            g = c()
              .domain([i.min, i.max])
              .ticks(m)
              .filter((e) => Math.abs(e) > 1e-9 && (!n || Number.isInteger(e)));
          ((a.strokeStyle = u), (a.lineWidth = 1));
          for (let e of h) {
            if (Math.abs(e) <= 1e-6) continue;
            let t = r.getPixelForValue(e);
            t < o.left ||
              t > o.right ||
              (a.beginPath(),
              a.moveTo(t, o.top),
              a.lineTo(t, o.bottom),
              a.stroke());
          }
          for (let e of g) {
            if (Math.abs(e) <= 1e-6) continue;
            let t = i.getPixelForValue(e);
            t < o.top ||
              t > o.bottom ||
              (a.beginPath(),
              a.moveTo(o.left, t),
              a.lineTo(o.right, t),
              a.stroke());
          }
          if (((a.strokeStyle = l), r.min <= 0 && r.max >= 0)) {
            let e = r.getPixelForValue(0);
            (a.beginPath(),
              a.moveTo(e, o.top),
              a.lineTo(e, o.bottom),
              a.stroke());
          }
          if (i.min <= 0 && i.max >= 0) {
            let e = i.getPixelForValue(0);
            (a.beginPath(),
              a.moveTo(o.left, e),
              a.lineTo(o.right, e),
              a.stroke());
          }
          a.fillStyle = d;
          let _ = r.min <= 0 && r.max >= 0,
            v = i.min <= 0 && i.max >= 0;
          if (_) {
            let t = r.getPixelForValue(0);
            ((a.textAlign = `right`), (a.textBaseline = `middle`));
            for (let n of g) {
              let r = i.getPixelForValue(n);
              r < o.top ||
                r > o.bottom ||
                a.fillText(Co(n, f, e.options.locale), t - so, r);
            }
          }
          if (v) {
            let t = i.getPixelForValue(0);
            ((a.textAlign = `center`), (a.textBaseline = `top`));
            for (let n of h) {
              if (_ && Math.abs(n) <= 1e-6) continue;
              let i = r.getPixelForValue(n);
              i < o.left ||
                i > o.right ||
                a.fillText(Co(n, void 0, e.options.locale), i, t + 4);
            }
          }
          a.restore();
        },
      }),
      (Ao = (
        e,
        {
          canvasHeight: t = e.height,
          canvasWidth: n = e.width,
          viewport: r,
        } = {},
      ) => {
        let i = e.scales.x,
          a = e.scales.y,
          o =
            r ??
            (i && a
              ? { xDomain: [i.min, i.max], yDomain: [a.min, a.max] }
              : null);
        if (!o) return !1;
        let { ctx: s } = e;
        (s.save(), (s.font = oo));
        let c = wo({
          canvasHeight: t,
          canvasWidth: n,
          measureText: (e) => s.measureText(e).width,
          viewport: o,
          locale: e.options.locale,
        });
        s.restore();
        let l = e.options.layout.padding;
        if (
          (typeof l == `number`
            ? l
            : typeof l == `function`
              ? NaN
              : `left` in l
                ? l.left
                : 0) === c
        )
          return !1;
        if (!r && i && a) {
          let t = e.options.scales?.x,
            n = e.options.scales?.y;
          (t && !Array.isArray(t) && ((t.min = i.min), (t.max = i.max)),
            n && !Array.isArray(n) && ((n.min = a.min), (n.max = a.max)));
        }
        return (
          (e.options.layout.padding = { bottom: 0, left: c, right: 0, top: 0 }),
          !0
        );
      }),
      (jo = (e) => 1 - (1 - e) ** 3),
      (Mo = (e) => {
        "use forget";
        let {
            viewport: t,
            viewportUpdateMode: n = `reset`,
            points: r,
            initialCanvasSize: i = C,
            className: o,
            geometrySegments: s = fo,
            geometryCircles: c = po,
            rightAngleMarkers: l = mo,
            pathOverlays: d = ho,
            shadedArea: m,
            showPointLabels: _ = !1,
            hoverInteractionMode: S = `default`,
            showHoverTooltip: E = !0,
            enableViewportGestures: O = !0,
            integerGrid: k = !1,
            hoverSeriesId: ee,
            ariaLabel: te,
            onDragPoint: ne,
            onViewportPan: A,
            onViewportReset: re,
          } = e,
          j = a(),
          M = j.formatMessage(Dt.yIntercept),
          ie = j.formatMessage(Dt.resetViewport),
          N = (0, Z.useMemo)(
            () =>
              (
                e.series ??
                (e.rpn
                  ? [{ id: `default`, rpn: e.rpn, constants: e.constants }]
                  : [])
              ).map((e, t) => {
                let n = e.id ?? `series-${t}`;
                return {
                  ...e,
                  cacheKey: `${n}:${t}`,
                  constants: e.constants ?? {},
                  id: n,
                };
              }),
            [e.constants, e.rpn, e.series],
          ),
          ae = (0, Z.useMemo)(
            () =>
              N.map((e) => [e.cacheKey, f(e.rpn, e.constants)].join(`=`)).join(
                `;`,
              ),
            [N],
          ),
          oe = (0, Z.useMemo)(
            () =>
              `${ae}|${r.map((e) => `${e.x}:${e.variant ?? `point`}`).join(`,`)}`,
            [ae, r],
          ),
          P = (0, Z.useMemo)(
            () =>
              JSON.stringify({
                geometryCircles: c,
                geometrySegments: s,
                graphSeries: N.map((e) => ({
                  cacheKey: e.cacheKey,
                  definitionKey: f(e.rpn, e.constants),
                  opacity: e.opacity,
                  stroke: e.stroke,
                  strokeDasharray: e.strokeDasharray,
                  strokeWidth: e.strokeWidth,
                })),
                hoverSeriesId: ee,
                pathOverlays: d,
                points: r,
                rightAngleMarkers: l,
                shadedArea: m,
                showPointLabels: _,
              }),
            [c, s, N, ee, d, r, l, m, _],
          ),
          F = (0, Z.useRef)(N),
          I = (0, Z.useRef)(oe),
          se = (0, Z.useRef)(P),
          ce = (0, Z.useRef)(r),
          le = (0, Z.useRef)(s),
          ue = (0, Z.useRef)(c),
          de = (0, Z.useRef)(l),
          fe = (0, Z.useRef)(d),
          pe = (0, Z.useRef)(m),
          me = (0, Z.useRef)(_),
          he = (0, Z.useRef)(E),
          ge = (0, Z.useRef)(ee),
          _e = (0, Z.useRef)(ne),
          ve = (0, Z.useRef)(A),
          ye = (0, Z.useRef)(M),
          be = (0, Z.useRef)(t),
          xe = (0, Z.useRef)(n),
          Se = (0, Z.useRef)(null),
          Ce = (0, Z.useRef)(null),
          L = (0, Z.useRef)(null),
          R = (0, Z.useRef)(!1),
          we = (0, Z.useRef)(!1),
          Te = (0, Z.useRef)(!1),
          Ee = (0, Z.useRef)(null),
          z = (0, Z.useRef)(null),
          De = (0, Z.useRef)(!1),
          B = (0, Z.useRef)(null),
          Oe = (0, Z.useRef)(null),
          ke = (0, Z.useRef)(null),
          Ae = (0, Z.useRef)({ draw: !1, update: !1 }),
          V = (0, Z.useRef)(null),
          je = (0, Z.useRef)(t),
          Me = (0, Z.useRef)(0),
          H = (0, Z.useRef)({
            series: [],
            canvasSize: i,
            key: null,
            quality: null,
            definitionKey: null,
          }),
          [U, W] = (0, Z.useState)(null),
          [Ne, Pe] = (0, Z.useState)(!1),
          [Fe, Ie] = (0, Z.useState)(!1),
          Le = (0, Z.useCallback)((e) => {
            let t = e.scales.x,
              n = e.scales.y,
              r = je.current,
              i =
                !!t &&
                !!n &&
                (Math.abs(t.min - r.xDomain[0]) > 1e-6 ||
                  Math.abs(t.max - r.xDomain[1]) > 1e-6 ||
                  Math.abs(n.min - r.yDomain[0]) > 1e-6 ||
                  Math.abs(n.max - r.yDomain[1]) > 1e-6);
            Pe((e) => (e === i ? e : i));
          }, []),
          Re = (0, Z.useCallback)(
            ({ draw: e = !1, resize: t, update: n = !1 }) => {
              ((Ae.current.draw ||= e),
                (Ae.current.update ||= n),
                t && (Ae.current.resize = t),
                (ke.current ??= window.requestAnimationFrame(() => {
                  ke.current = null;
                  let e = L.current,
                    t = Ae.current;
                  ((Ae.current = { draw: !1, update: !1 }),
                    e &&
                      (t.resize != null &&
                      (Math.round(e.width) !== t.resize.width ||
                        Math.round(e.height) !== t.resize.height) &&
                      t.resize
                        ? (Ao(e, {
                            canvasHeight: t.resize.height,
                            canvasWidth: t.resize.width,
                          }),
                          e.resize(t.resize.width, t.resize.height))
                        : t.update
                          ? e.update(`none`)
                          : t.draw && e.draw()));
                })));
            },
            [],
          );
        return (
          (0, Z.useEffect)(() => {
            let e = !0;
            return (
              vo().then(() => {
                e && Ie(!0);
              }),
              () => {
                e = !1;
              }
            );
          }, []),
          (0, Z.useEffect)(() => {
            ((he.current = E),
              (_e.current = ne),
              (ve.current = A),
              (ye.current = M),
              (xe.current = n));
          }, [ne, A, E, n, M]),
          (0, Z.useEffect)(() => {
            if (se.current === P) return;
            let e = I.current !== oe;
            ((F.current = N),
              (I.current = oe),
              (se.current = P),
              (ce.current = r),
              (le.current = s),
              (ue.current = c),
              (de.current = l),
              (fe.current = d),
              (pe.current = m),
              (me.current = _),
              (ge.current = ee),
              e &&
                (H.current = {
                  series: [],
                  canvasSize: i,
                  key: null,
                  quality: null,
                  definitionKey: null,
                }),
              Re({ draw: !0 }));
          }, [c, s, N, ee, i, d, r, P, l, oe, Re, m, _]),
          (0, Z.useEffect)(() => {
            let e = be.current,
              n =
                e.xDomain[0] !== t.xDomain[0] ||
                e.xDomain[1] !== t.xDomain[1] ||
                e.yDomain[0] !== t.yDomain[0] ||
                e.yDomain[1] !== t.yDomain[1];
            if (((be.current = t), !n)) return;
            (B.current != null &&
              (window.cancelAnimationFrame(B.current), (B.current = null)),
              (je.current = t));
            let r = L.current;
            if (r) {
              if (xe.current === `reset` || !Te.current) {
                let e = r.options.scales?.x,
                  n = r.options.scales?.y;
                (e &&
                  !Array.isArray(e) &&
                  ((e.min = t.xDomain[0]), (e.max = t.xDomain[1])),
                  n &&
                    !Array.isArray(n) &&
                    ((n.min = t.yDomain[0]), (n.max = t.yDomain[1])),
                  xe.current === `reset` && (Te.current = !1),
                  Pe(!1),
                  Ao(r, { viewport: t }),
                  Re({ update: !0 }));
                return;
              }
              Le(r);
            }
          }, [Re, Le, t]),
          (0, Z.useEffect)(() => {
            if (!Fe) return;
            let e = Se.current,
              t = Ce.current;
            if (!e || !t) return;
            ((H.current = {
              series: [],
              canvasSize: i,
              key: null,
              quality: null,
              definitionKey: null,
            }),
              (Me.current = 0));
            let n = (t) => {
                let n = $(e, `--text-tertiary`),
                  r = $(e, `--learning-block-accent`),
                  i = $(e, `--bg-primary`);
                e.style.setProperty(
                  `--graphable-function-chartjs-point-fill`,
                  i,
                );
                let a = t.options.scales?.x,
                  o = t.options.scales?.y;
                (a && !Array.isArray(a) && (a.ticks.color = n),
                  o && !Array.isArray(o) && (o.ticks.color = n));
                let s = t.data.datasets[0];
                s && (s.borderColor = r);
              },
              r = (e) => (e ? F.current.find((t) => t.id === e) : void 0),
              a = (t, n) => {
                let i = F.current,
                  a = ue.current,
                  o = le.current,
                  s = de.current,
                  c = fe.current,
                  l = ce.current,
                  u = pe.current,
                  d = me.current,
                  f = r(ge.current) ?? i[0],
                  { ctx: p } = t,
                  m = $(e, `--learning-block-accent`),
                  h = $(e, `--learning-block-accent`),
                  g = $(e, `--bg-primary`),
                  _ = $(e, `--learning-block-tooltip-text`),
                  v = $(e, `--text-primary`),
                  y = t.scales.x,
                  b = t.scales.y;
                if (!y || !b) return;
                if (
                  (p.save(),
                  p.rect(
                    t.chartArea.left,
                    t.chartArea.top,
                    t.chartArea.right - t.chartArea.left,
                    t.chartArea.bottom - t.chartArea.top,
                  ),
                  p.clip(),
                  u)
                ) {
                  let t =
                      u.seriesId == null
                        ? i[u.seriesIndex ?? 0]
                        : i.find((e) => e.id === u.seriesId),
                    n = u.rpn ?? t?.rpn,
                    r = u.constants ?? t?.constants ?? {},
                    a = Math.max(Math.min(u.xStart, u.xEnd), y.min),
                    o = Math.min(Math.max(u.xStart, u.xEnd), y.max);
                  if (n && o > a) {
                    let t = Math.max(
                        2,
                        Math.min(
                          ao,
                          Math.ceil(((o - a) / (y.max - y.min)) * 120),
                        ),
                      ),
                      i = u.baseline ?? 0,
                      s = b.getPixelForValue(xo(i, b.min, b.max)),
                      c = To({
                        evaluateY: (e) => T(n, e, r),
                        sampleCount: t,
                        xEnd: o,
                        xStart: a,
                        yMax: b.max,
                        yMin: b.min,
                      });
                    if (c.length > 0) {
                      (p.save(),
                        (p.fillStyle = yo(e, u.fill, m)),
                        (p.globalAlpha = u.opacity ?? 0.16));
                      for (let e of c) {
                        let t = e[0],
                          n = e[e.length - 1];
                        (p.beginPath(), p.moveTo(y.getPixelForValue(t.x), s));
                        for (let t of e)
                          p.lineTo(
                            y.getPixelForValue(t.x),
                            b.getPixelForValue(t.y),
                          );
                        (p.lineTo(y.getPixelForValue(n.x), s),
                          p.closePath(),
                          p.fill());
                      }
                      p.restore();
                    }
                  }
                }
                for (let t of c) {
                  if ((t.opacity ?? 1) <= 0) continue;
                  let n = t.fill ? yo(e, t.fill, m) : null,
                    r = t.stroke ? yo(e, t.stroke, m) : null,
                    i = r != null && (t.strokeWidth ?? 1) > 0;
                  if (n || i) {
                    (p.save(),
                      (p.fillStyle = n ?? `transparent`),
                      (p.strokeStyle = r ?? m),
                      (p.lineWidth = t.strokeWidth ?? 1),
                      (p.lineJoin = `round`),
                      (p.lineCap = `round`),
                      (p.globalAlpha = t.opacity ?? 1),
                      p.setLineDash(bo(t.strokeDasharray)));
                    for (let e of t.paths) {
                      if (e.points.length < 2) continue;
                      let t = e.points[0];
                      (p.beginPath(),
                        p.moveTo(
                          y.getPixelForValue(t.x),
                          b.getPixelForValue(t.y),
                        ));
                      for (let t = 1; t < e.points.length; t += 1) {
                        let n = e.points[t];
                        p.lineTo(
                          y.getPixelForValue(n.x),
                          b.getPixelForValue(n.y),
                        );
                      }
                      (e.closed && p.closePath(),
                        n && e.closed && p.fill(),
                        i && p.stroke());
                    }
                    p.restore();
                  }
                }
                for (let r of n.series) {
                  let a = i.find((e) => e.cacheKey === r.cacheKey) ?? i[0];
                  if (
                    (p.save(),
                    (p.strokeStyle = yo(e, a.stroke, m)),
                    (p.lineWidth = a.strokeWidth ?? 2),
                    (p.lineJoin = `round`),
                    (p.lineCap = `round`),
                    (p.globalAlpha = a.opacity ?? 1),
                    p.setLineDash(bo(a.strokeDasharray)),
                    r.paths && r.paths.length > 0)
                  ) {
                    (p.save(),
                      p.translate(t.chartArea.left, t.chartArea.top),
                      p.scale(
                        (t.chartArea.right - t.chartArea.left) /
                          n.canvasSize.width,
                        (t.chartArea.bottom - t.chartArea.top) /
                          n.canvasSize.height,
                      ));
                    for (let e of r.paths) p.stroke(new Path2D(e));
                    p.restore();
                  } else
                    for (let e of r.segments)
                      if (!(e.length < 2)) {
                        (p.beginPath(),
                          p.moveTo(
                            y.getPixelForValue(e[0].x),
                            b.getPixelForValue(e[0].y),
                          ));
                        for (let t = 1; t < e.length; t += 1) {
                          let n = e[t];
                          p.lineTo(
                            y.getPixelForValue(n.x),
                            b.getPixelForValue(n.y),
                          );
                        }
                        p.stroke();
                      }
                  p.restore();
                }
                for (let t of a) {
                  let n = y.getPixelForValue(t.center.x),
                    r = b.getPixelForValue(t.center.y),
                    i = Math.abs(y.getPixelForValue(t.center.x + t.radius) - n),
                    a = Math.abs(b.getPixelForValue(t.center.y + t.radius) - r);
                  !Number.isFinite(i) ||
                    !Number.isFinite(a) ||
                    i <= 0 ||
                    a <= 0 ||
                    (p.save(),
                    (p.globalAlpha = t.opacity ?? 0.95),
                    (p.strokeStyle = yo(e, t.stroke, m)),
                    (p.fillStyle = yo(e, t.fill, `transparent`)),
                    (p.lineWidth = t.strokeWidth ?? 2),
                    p.setLineDash(bo(t.strokeDasharray)),
                    p.beginPath(),
                    p.ellipse(n, r, i, a, 0, 0, Math.PI * 2),
                    t.fill && p.fill(),
                    p.stroke(),
                    p.restore());
                }
                for (let n of o) {
                  let r = y.getPixelForValue(n.from.x),
                    i = b.getPixelForValue(n.from.y),
                    a = y.getPixelForValue(n.to.x),
                    o = b.getPixelForValue(n.to.y);
                  if (
                    !Number.isFinite(r) ||
                    !Number.isFinite(i) ||
                    !Number.isFinite(a) ||
                    !Number.isFinite(o)
                  )
                    continue;
                  let s = Do({
                    chartArea: t.chartArea,
                    fromX: r,
                    fromY: i,
                    toX: a,
                    toY: o,
                  });
                  if (
                    (s &&
                      (n.strokeWidth ?? 2) > 0 &&
                      (n.opacity ?? 1) > 0 &&
                      (p.save(),
                      (p.strokeStyle = yo(e, n.stroke, m)),
                      (p.lineWidth = n.strokeWidth ?? 2),
                      (p.lineCap = `round`),
                      (p.globalAlpha = n.opacity ?? 1),
                      p.setLineDash(bo(n.strokeDasharray)),
                      p.beginPath(),
                      p.moveTo(r, i),
                      p.lineTo(a, o),
                      p.stroke(),
                      p.restore()),
                    n.label && s)
                  ) {
                    (p.save(),
                      (p.font = `600 ${to}px ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`),
                      (p.textBaseline = `middle`));
                    let e = ko({
                      chartArea: t.chartArea,
                      ctx: p,
                      fromX: r,
                      fromY: i,
                      toX: a,
                      toY: o,
                      label: n.label,
                      placement: n.labelPlacement ?? `auto`,
                      offsetPx: n.labelOffsetPx ?? no,
                    });
                    (p.translate(e.x, e.y),
                      p.rotate(e.rotation),
                      (p.textAlign = e.textAlign),
                      (p.lineWidth = ro),
                      (p.lineJoin = `round`),
                      (p.strokeStyle = g),
                      (p.fillStyle = v),
                      p.strokeText(n.label, 0, 0),
                      p.fillText(n.label, 0, 0),
                      p.restore());
                  }
                }
                for (let t of s) {
                  let n = y.getPixelForValue(t.corner.x),
                    r = b.getPixelForValue(t.corner.y),
                    i = t.sizePx ?? 8;
                  Number.isFinite(n) &&
                    Number.isFinite(r) &&
                    (p.save(),
                    (p.strokeStyle = yo(e, t.stroke, $(e, `--text-secondary`))),
                    (p.lineWidth = t.strokeWidth ?? 1.5),
                    (p.globalAlpha = t.opacity ?? 0.8),
                    (p.lineCap = `round`),
                    (p.lineJoin = `round`),
                    p.beginPath(),
                    p.moveTo(n + t.horizontalDirection * i, r),
                    p.lineTo(
                      n + t.horizontalDirection * i,
                      r + t.verticalDirection * i,
                    ),
                    p.lineTo(n, r + t.verticalDirection * i),
                    p.stroke(),
                    p.restore());
                }
                let x = yo(e, f?.stroke, m);
                for (let e of l) {
                  let n = d && !!e.label && e.variant !== `hole`,
                    r = e.variant === `hole` ? Ha : n ? Va : Ba,
                    i = e.variant === `hole` || n ? 1.5 : 1,
                    a = y.getPixelForValue(e.x),
                    o = b.getPixelForValue(e.y);
                  (e.variant === `hole` &&
                    (p.save(),
                    (p.globalCompositeOperation = `destination-out`),
                    p.beginPath(),
                    p.arc(a, o, r + 1.5, 0, Math.PI * 2),
                    p.fill(),
                    p.restore()),
                    (p.fillStyle = n ? x : g),
                    (p.strokeStyle = n ? g : x),
                    p.beginPath(),
                    p.arc(a, o, r + 0.5, 0, Math.PI * 2),
                    p.fill(),
                    p.beginPath(),
                    p.arc(a, o, r, 0, Math.PI * 2),
                    (p.lineWidth = i),
                    p.setLineDash(e.variant === `hole` ? [2, 1.5] : []),
                    p.stroke(),
                    d &&
                      e.label &&
                      Eo({
                        chartArea: t.chartArea,
                        pixelX: a,
                        pixelY: o,
                        pointRadius: r,
                      }) &&
                      Oo({
                        chartArea: t.chartArea,
                        ctx: p,
                        fillColor: h,
                        label: e.label,
                        pixelX: a,
                        pixelY: o,
                        pointRadius: r,
                        strokeColor: g,
                        textColor: _,
                      }));
                }
                (p.setLineDash([]), p.restore());
              };
            e.style.setProperty(
              `--graphable-function-chartjs-point-fill`,
              $(e, `--bg-primary`),
            );
            let o = new Map(),
              s = (e, t) => {
                let n = `${I.current}:${e.cacheKey}:${t.toFixed(10)}`;
                if (o.has(n)) return o.get(n) ?? null;
                let r = T(e.rpn, t, e.constants),
                  i = Number.isFinite(r) ? r : null;
                return (o.size >= Wa && o.clear(), o.set(n, i), i);
              },
              c = (e) => {
                let t = e.scales.x,
                  n = e.scales.y;
                return !t || !n
                  ? null
                  : { xDomain: [t.min, t.max], yDomain: [n.min, n.max] };
              },
              l = (t) => {
                let n = t?.canvas,
                  r = t?.chartArea;
                if (n && r && r.right > r.left && r.bottom > r.top)
                  return {
                    width: Math.max(1, Math.round(r.right - r.left)),
                    height: Math.max(1, Math.round(r.bottom - r.top)),
                    padding: C.padding,
                  };
                let i = e.getBoundingClientRect();
                return {
                  width: Math.max(1, Math.round(i.width)),
                  height: Math.max(1, Math.round(i.height)),
                  padding: C.padding,
                };
              },
              d = (e, t, n) => {
                let r = F.current,
                  i = I.current,
                  a = ce.current;
                if (n === `settled`)
                  return {
                    series: r.map((n) => {
                      let r = D(n.rpn, n.constants, e, t, {
                        discontinuityMode: `interactive`,
                      });
                      return {
                        cacheKey: n.cacheKey,
                        segments: [],
                        paths: r?.paths ?? [],
                      };
                    }),
                    canvasSize: t,
                    key: null,
                    quality: n,
                    definitionKey: i,
                  };
                let o = a.map((e) => e.x);
                return {
                  series: r.map((r) => {
                    let i =
                      a.some((e) => e.variant === `hole`) ||
                      w(r.rpn, r.constants, e.xDomain[0], e.xDomain[1])
                        .knownPoleXs.length > 0
                        ? kt({
                            viewport: e,
                            canvasSize: t,
                            rpn: r.rpn,
                            constants: r.constants,
                            evaluateAt: (e) => s(r, e),
                            forcedXs: o,
                            quality: n,
                          })
                        : jt({
                            viewport: e,
                            canvasSize: t,
                            rpn: r.rpn,
                            constants: r.constants,
                            evaluateAt: (e) => s(r, e),
                            forcedXs: o,
                            quality: n,
                          });
                    return { cacheKey: r.cacheKey, segments: i };
                  }),
                  canvasSize: t,
                  key: null,
                  quality: n,
                  definitionKey: i,
                };
              },
              f = (e, t, n) => {
                let r = u({
                  viewport: e,
                  canvasSize: t,
                  quality: n,
                  definitionKey: I.current,
                });
                if (
                  H.current.key === r ||
                  (n === `interactive` &&
                    H.current.quality === `interactive` &&
                    H.current.canvasSize.width === t.width &&
                    H.current.canvasSize.height === t.height &&
                    H.current.definitionKey === I.current &&
                    Date.now() - Me.current < go)
                )
                  return H.current;
                let i = d(e, t, n);
                return (
                  (i.key = r),
                  (H.current = i),
                  (Me.current = Date.now()),
                  i
                );
              },
              p = {
                id: `graphableFunctionRenderedLine`,
                afterDraw(e) {
                  let t = c(e);
                  if (!t) return;
                  let n = we.current ? `interactive` : `settled`,
                    r = f(t, l(e), n);
                  a(e, r);
                },
              },
              m = (e, t = !1) => {
                De.current ||=
                  ((De.current = !0),
                  t ? e.update(`none`) : e.draw(),
                  Le(e),
                  !1);
              },
              g = (e) => {
                (V.current != null && window.clearTimeout(V.current),
                  (V.current = window.setTimeout(() => {
                    L.current === e &&
                      ((V.current = null), (we.current = !1), m(e, Ao(e)));
                  }, Ga)));
              },
              _ = {
                locale: j.locale,
                responsive: !0,
                maintainAspectRatio: !1,
                animation: !1,
                parsing: !1,
                normalized: !0,
                events: [],
                layout: { padding: 0 },
                plugins: {
                  legend: { display: !1 },
                  tooltip: { enabled: !1 },
                  graphableFunctionAxisLabels: !k || { integerGrid: !0 },
                  crosshair: !1,
                  zoom: {
                    pan: {
                      enabled: O,
                      mode: `xy`,
                      threshold: 4,
                      onPan: ({ chart: e }) => {
                        L.current === e &&
                          ((Te.current = !0),
                          (we.current = !0),
                          W(null),
                          Le(e),
                          g(e));
                      },
                      onPanComplete: ({ chart: e }) => {
                        if (L.current !== e) return;
                        ((Te.current = !0),
                          (we.current = !1),
                          V.current != null &&
                            (window.clearTimeout(V.current),
                            (V.current = null)),
                          ve.current?.());
                        let t = e;
                        m(t, Ao(t));
                      },
                    },
                    zoom: {
                      wheel: { enabled: O, speed: 0.05 },
                      pinch: { enabled: O },
                      mode: `xy`,
                      onZoom: ({ chart: e }) => {
                        L.current === e &&
                          ((Te.current = !0),
                          (we.current = !0),
                          W(null),
                          Le(e),
                          g(e));
                      },
                      onZoomComplete: ({ chart: e }) => {
                        if (L.current !== e) return;
                        ((Te.current = !0),
                          (we.current = !1),
                          V.current != null &&
                            (window.clearTimeout(V.current),
                            (V.current = null)));
                        let t = e;
                        m(t, Ao(t));
                      },
                    },
                  },
                },
                scales: {
                  x: {
                    type: `linear`,
                    min: be.current.xDomain[0],
                    max: be.current.xDomain[1],
                    clip: !1,
                    grid: { display: !1 },
                    border: { display: !1 },
                    ticks: {
                      color: $(e, `--text-tertiary`),
                      font: { size: 8, weight: 400 },
                      maxRotation: 0,
                      autoSkip: !0,
                      padding: 0,
                      display: !1,
                    },
                  },
                  y: {
                    type: `linear`,
                    min: be.current.yDomain[0],
                    max: be.current.yDomain[1],
                    clip: !1,
                    grid: { display: !1 },
                    border: { display: !1 },
                    ticks: {
                      color: $(e, `--text-tertiary`),
                      font: { size: 8, weight: 400 },
                      padding: 0,
                      display: !1,
                      autoSkip: !0,
                    },
                  },
                },
                elements: { point: { radius: 0 } },
              },
              y = new Ta(t, {
                type: `scatter`,
                data: {
                  datasets: [
                    {
                      data: [],
                      showLine: !1,
                      borderColor: $(e, `--learning-block-accent`),
                      borderWidth: 2,
                      clip: !1,
                      pointRadius: 0,
                      pointHoverRadius: 0,
                      spanGaps: !1,
                    },
                  ],
                },
                options: _,
                plugins: [p],
              });
            ((L.current = y),
              (e.__graphableChart = y),
              n(y),
              (je.current = be.current),
              Pe(!1),
              Ao(y),
              m(y, !0),
              (Oe.current = window.requestAnimationFrame(() => {
                ((Oe.current = null),
                  L.current && !Te.current && m(L.current, !0));
              })));
            let b = e.getBoundingClientRect(),
              x = Math.max(1, Math.round(b.width)),
              E = Math.max(1, Math.round(b.height)),
              ee =
                typeof ResizeObserver < `u`
                  ? new ResizeObserver(([t]) => {
                      let n = t?.contentRect ?? e.getBoundingClientRect(),
                        r = Math.max(1, Math.round(n.width)),
                        i = Math.max(1, Math.round(n.height));
                      (r !== x || i !== E) &&
                        ((x = r),
                        (E = i),
                        Re({ resize: { height: i, width: r } }));
                    })
                  : null;
            ee?.observe(e);
            let te =
              typeof MutationObserver < `u`
                ? new MutationObserver(() => {
                    let e = L.current;
                    e && (n(e), Re({ draw: !0 }));
                  })
                : null;
            (te?.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: [
                `class`,
                `style`,
                `data-chat-theme`,
                `data-theme`,
              ],
            }),
              document.body &&
                te?.observe(document.body, {
                  attributes: !0,
                  attributeFilter: [`class`, `style`, `data-theme`],
                }));
            let ne = e.closest(`.${Et}`);
            ne &&
              te?.observe(ne, {
                attributes: !0,
                attributeFilter: [
                  `class`,
                  `style`,
                  `data-chat-theme`,
                  `data-theme`,
                ],
              });
            let A = (e, t) => {
                if (!he.current) return null;
                let n = L.current,
                  i = Se.current,
                  a = F.current;
                if (!n || !i || a.length === 0) return null;
                let o = i.getBoundingClientRect(),
                  c = e - o.left,
                  l = t - o.top,
                  u = n.chartArea;
                if (c < u.left || c > u.right || l < u.top || l > u.bottom)
                  return null;
                let d = n.scales.x,
                  f = n.scales.y;
                if (!d || !f) return null;
                let p = d.getValueForPixel(c);
                if (!Number.isFinite(p)) return null;
                let m = r(ge.current),
                  g = m ? [m] : a,
                  _ = f.min,
                  y = f.max,
                  b = Math.max(0.5, (y - _) * 0.05),
                  x = null;
                for (let e of g) {
                  let t = s(e, p);
                  if (
                    t === null ||
                    !Number.isFinite(t) ||
                    (!m && (t < _ - b || t > y + b))
                  )
                    continue;
                  let n = f.getPixelForValue(xo(t, _, y)),
                    r = Math.abs(l - n);
                  (!x || r < x.distance) &&
                    (x = { series: e, y: t, distance: r });
                }
                if (!x) return null;
                let C = x.series,
                  w = x.y,
                  T = f.getPixelForValue(w),
                  E = Math.max(1, d.max - d.min) * 0.04,
                  D = Math.max(1, f.max - f.min) * 0.04,
                  O = null,
                  k = 1 / 0;
                for (let e of ce.current) {
                  if (
                    S === "default" &&
                    (Math.abs(e.x - p) > E || Math.abs(e.y - w) > D)
                  )
                    continue;
                  let t = d.getPixelForValue(e.x),
                    n = f.getPixelForValue(e.y),
                    r = Math.hypot(c - t, l - n),
                    i = Math.hypot(c - t, T - n),
                    a = Math.min(r, i);
                  if (S === `adaptive` && a > Ya) continue;
                  let o =
                    O != null &&
                    Math.abs(e.x - O.x) <= 1e-6 &&
                    Math.abs(e.y - O.y) <= 1e-6 &&
                    e.label === ye.current &&
                    O?.label !== ye.current;
                  (a < k - 1e-6 || (Math.abs(a - k) <= 1e-6 && o)) &&
                    ((O = e), (k = a));
                }
                let ee = Nt([d.min, d.max]),
                  te =
                    S === `adaptive`
                      ? Mt({
                          value: p,
                          displayPrecision: ee,
                          valuePixel: c,
                          getPixelForValue: (e) => d.getPixelForValue(e),
                        })
                      : p,
                  ne = S === `adaptive` ? ee : Xa,
                  A = S === `adaptive` ? Za : Xa,
                  re = S === `adaptive` ? s(C, te) : w,
                  j = Number.isFinite(re),
                  M = O?.x ?? (j ? te : p);
                if (((w = O?.y ?? (j ? re : w)), !Number.isFinite(w)))
                  return null;
                let ie = [
                    ...(O?.label && !me.current ? [O.label] : []),
                    `${Ft(M, ne, n.options.locale)}, ${Ft(w, A, n.options.locale)}`,
                  ],
                  N = Math.max(...ie.map(v), 0),
                  ae = 6 + ie.length * qa,
                  oe = d.getPixelForValue(M),
                  P = f.getPixelForValue(w),
                  I = oe - N / 2,
                  se = P - ae - Ja,
                  le = Math.max(0, Math.min(I, o.width - N)),
                  ue = Math.max(0, Math.min(se, o.height - ae));
                return {
                  left: le,
                  pointerPlacement: h({
                    anchorX: oe,
                    anchorY: P,
                    x: le,
                    y: ue,
                    width: N,
                    height: ae,
                  }),
                  tooltipHeight: ae,
                  top: ue,
                  tooltipWidth: N,
                  x: M,
                  y: w,
                  screenX: oe,
                  screenY: P,
                  tooltipLines: ie,
                };
              },
              re = (e, t) => {
                let n = L.current,
                  r = Se.current;
                if (!n || !r) return null;
                let i = n.scales.x,
                  a = n.scales.y;
                if (!i || !a) return null;
                let o = r.getBoundingClientRect(),
                  s = e - o.left,
                  c = t - o.top,
                  l = i.getValueForPixel(s),
                  u = a.getValueForPixel(c);
                return !Number.isFinite(l) || !Number.isFinite(u)
                  ? null
                  : { x: l, y: u };
              },
              M = (e, t) => {
                if (!_e.current) return null;
                let n = L.current,
                  r = Se.current;
                if (!n || !r) return null;
                let i = n.scales.x,
                  a = n.scales.y;
                if (!i || !a) return null;
                let o = r.getBoundingClientRect(),
                  s = e - o.left,
                  c = t - o.top,
                  l = null;
                return (
                  ce.current.forEach((e, t) => {
                    let n = i.getPixelForValue(e.x),
                      r = a.getPixelForValue(e.y),
                      o = Math.hypot(s - n, c - r);
                    o <= io &&
                      (!l || o < l.distance) &&
                      (l = { index: t, distance: o });
                  }),
                  l
                );
              },
              ie = (e) => {
                if (L.current) {
                  if (
                    _e.current &&
                    z.current &&
                    z.current.pointerId === e.pointerId
                  ) {
                    let t = re(e.clientX, e.clientY);
                    if (!t) return;
                    let n = t.x - z.current.lastX,
                      r = t.y - z.current.lastY;
                    ((z.current = { ...z.current, lastX: t.x, lastY: t.y }),
                      (n !== 0 || r !== 0) &&
                        _e.current(z.current.index, { dx: n, dy: r }, t),
                      W(null),
                      e.preventDefault(),
                      e.stopPropagation(),
                      e.stopImmediatePropagation());
                    return;
                  }
                  if (e.pointerType !== `mouse`) {
                    let t = Ee.current;
                    (t &&
                      t.pointerId === e.pointerId &&
                      Math.hypot(e.clientX - t.clientX, e.clientY - t.clientY) >
                        8 &&
                      (Ee.current = null),
                      W(null));
                    return;
                  }
                  if (R.current || we.current) {
                    W(null);
                    return;
                  }
                  W(A(e.clientX, e.clientY));
                }
              },
              N = (e) => {
                (e && e.pointerType !== `mouse`) || W(null);
              },
              ae = (e) =>
                e instanceof Element &&
                e.closest(`.graphable-function-chartjs-reset`) != null,
              oe = (t) => {
                if (ae(t.target)) return;
                let n = M(t.clientX, t.clientY);
                if (n) {
                  let r = re(t.clientX, t.clientY);
                  if (r) {
                    ((z.current = {
                      pointerId: t.pointerId,
                      index: n.index,
                      lastX: r.x,
                      lastY: r.y,
                    }),
                      (R.current = !0),
                      (Ee.current = null),
                      W(null));
                    try {
                      e.setPointerCapture?.(t.pointerId);
                    } catch {}
                    (t.preventDefault(),
                      t.stopPropagation(),
                      t.stopImmediatePropagation());
                    return;
                  }
                }
                (t.pointerType === `mouse`
                  ? (Ee.current = null)
                  : ((Ee.current = {
                      pointerId: t.pointerId,
                      clientX: t.clientX,
                      clientY: t.clientY,
                    }),
                    W(null)),
                  (R.current = !0));
              },
              P = (t) => {
                if (z.current && z.current.pointerId === t.pointerId) {
                  ((z.current = null), (R.current = !1));
                  try {
                    e.releasePointerCapture?.(t.pointerId);
                  } catch {}
                  (t.preventDefault(),
                    t.stopPropagation(),
                    t.stopImmediatePropagation());
                  return;
                }
                let n = L.current,
                  r = Ee.current;
                ((R.current = !1),
                  t.pointerType !== `mouse` &&
                    n &&
                    r &&
                    r.pointerId === t.pointerId &&
                    !we.current &&
                    Math.hypot(t.clientX - r.clientX, t.clientY - r.clientY) <=
                      8 &&
                    W(A(t.clientX, t.clientY)),
                  (Ee.current = null));
              };
            return (
              e.addEventListener(`pointermove`, ie, !0),
              e.addEventListener(`pointerdown`, oe, !0),
              e.addEventListener(`pointerup`, P, !0),
              e.addEventListener(`pointercancel`, P, !0),
              e.addEventListener(`pointerleave`, N),
              e.addEventListener(`mouseleave`, N),
              () => {
                ((L.current = null),
                  (we.current = !1),
                  B.current != null &&
                    (window.cancelAnimationFrame(B.current),
                    (B.current = null)),
                  Oe.current != null && window.cancelAnimationFrame(Oe.current),
                  ke.current != null && window.cancelAnimationFrame(ke.current),
                  V.current != null &&
                    (window.clearTimeout(V.current), (V.current = null)),
                  ee?.disconnect(),
                  te?.disconnect(),
                  e.removeEventListener(`pointermove`, ie, !0),
                  e.removeEventListener(`pointerdown`, oe, !0),
                  e.removeEventListener(`pointerup`, P, !0),
                  e.removeEventListener(`pointercancel`, P, !0),
                  e.removeEventListener(`pointerleave`, N),
                  e.removeEventListener(`mouseleave`, N),
                  delete e.__graphableChart,
                  y.destroy());
              }
            );
          }, [O, k, Fe, Re, Le]),
          (0, Z.useEffect)(() => {
            let e = L.current;
            e &&
              ((e.options.locale = j.locale),
              Ao(e),
              Re({ update: !0 }),
              W(null));
          }, [j.locale, Re]),
          (0, Q.jsxs)(`div`, {
            className: o
              ? `h-full w-full min-w-0 ${o}`
              : `h-full w-full min-w-0`,
            style: { aspectRatio: `${i.width} / ${i.height}` },
            children: [
              (0, Q.jsx)(`style`, {
                children: `
        .graphable-function-chartjs {
          position: relative;
          overflow: hidden;
          touch-action: none;
        }

        .graphable-function-chartjs-tooltip {
          position: absolute;
          z-index: 1;
          overflow: visible;
          pointer-events: none;
        }

        .graphable-function-chartjs-guide {
          position: absolute;
          top: 0;
          bottom: 0;
          border-left: 1px dashed var(--border-heavy);
          pointer-events: none;
        }

        .graphable-function-chartjs-hover-point {
          position: absolute;
          width: 8px;
          height: 8px;
          margin-left: -4px;
          margin-top: -4px;
          border: ${b}px solid ${y};
          border-radius: 9999px;
          background: ${x};
          pointer-events: none;
        }

        .graphable-function-chartjs-reset {
          position: absolute;
          left: 12px;
          bottom: 12px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          z-index: 2;
          width: 32px;
          height: 32px;
          border: 1px solid var(--border-light);
          border-radius: 9999px;
          background: var(--bg-primary);
          color: var(--text-primary);
          box-shadow: 0 2px 8px
            color-mix(in srgb, var(--text-primary) 8%, transparent);
          padding: 0;
          transition: opacity 160ms ease, transform 160ms ease;
        }
      `,
              }),
              (0, Q.jsxs)(`div`, {
                ref: Se,
                className: `graphable-function-chartjs h-full w-full`,
                children: [
                  (0, Q.jsx)(`canvas`, {
                    ref: Ce,
                    className: `absolute inset-0 h-full w-full`,
                    role: te ? `img` : void 0,
                    "aria-label": te,
                  }),
                  U
                    ? (0, Q.jsxs)(Q.Fragment, {
                        children: [
                          (0, Q.jsx)(`div`, {
                            className: `graphable-function-chartjs-guide`,
                            style: { left: U.screenX },
                          }),
                          (0, Q.jsx)(`div`, {
                            className: `graphable-function-chartjs-hover-point`,
                            style: { left: U.screenX, top: U.screenY },
                          }),
                          (0, Q.jsx)(`svg`, {
                            "aria-hidden": !0,
                            className: `graphable-function-chartjs-tooltip`,
                            viewBox: `0 0 ${U.tooltipWidth} ${U.tooltipHeight}`,
                            style: {
                              height: U.tooltipHeight,
                              left: U.left,
                              top: U.top,
                              width: U.tooltipWidth,
                            },
                            children: (0, Q.jsx)(p, {
                              width: U.tooltipWidth,
                              height: U.tooltipHeight,
                              pointerSide: U.pointerPlacement.side,
                              pointerOffset: U.pointerPlacement.offset,
                              pointerTipOffset: U.pointerPlacement.tipOffset,
                              fill: g,
                              stroke: `var(--bg-primary)`,
                              strokeWidth: 2,
                              children: (0, Q.jsx)(`text`, {
                                x: U.tooltipWidth / 2,
                                y: 3 + qa / 2 + -1,
                                textAnchor: `middle`,
                                dominantBaseline: `central`,
                                alignmentBaseline: `central`,
                                fontSize: Ka,
                                fontWeight: `600`,
                                fill: `var(--learning-block-tooltip-text)`,
                                children: U.tooltipLines.map((e, t) =>
                                  (0, Q.jsx)(
                                    `tspan`,
                                    {
                                      x: U.tooltipWidth / 2,
                                      dy: t === 0 ? 0 : qa,
                                      children: e,
                                    },
                                    e,
                                  ),
                                ),
                              }),
                            }),
                          }),
                        ],
                      })
                    : null,
                  O
                    ? (0, Q.jsx)(`button`, {
                        type: `button`,
                        className: `graphable-function-chartjs-reset`,
                        "aria-label": ie,
                        title: ie,
                        style: {
                          opacity: +!!Ne,
                          transform: Ne ? `translateY(0)` : `translateY(6px)`,
                          pointerEvents: Ne ? `auto` : `none`,
                        },
                        onClick: () => {
                          let e = L.current,
                            t = je.current,
                            n = e?.scales.x,
                            r = e?.scales.y;
                          if (!e || !t || !n || !r) return;
                          let i = n.min,
                            a = n.max,
                            o = r.min,
                            s = r.max,
                            [c, l] = t.xDomain,
                            [u, d] = t.yDomain;
                          if (
                            Math.abs(i - c) <= 1e-6 &&
                            Math.abs(a - l) <= 1e-6 &&
                            Math.abs(o - u) <= 1e-6 &&
                            Math.abs(s - d) <= 1e-6
                          ) {
                            ((Te.current = !1), Pe(!1));
                            return;
                          }
                          (re?.(),
                            B.current != null &&
                              (window.cancelAnimationFrame(B.current),
                              (B.current = null)));
                          let f = performance.now(),
                            p = (t) => {
                              let n = Math.min(Math.max((t - f) / 220, 0), 1),
                                r = jo(n),
                                m = i + (c - i) * r,
                                h = a + (l - a) * r,
                                g = o + (u - o) * r,
                                _ = s + (d - s) * r;
                              (e.zoomScale(`x`, { min: m, max: h }, `none`),
                                e.zoomScale(`y`, { min: g, max: _ }, `none`),
                                e.update(`none`),
                                n < 1
                                  ? (B.current =
                                      window.requestAnimationFrame(p))
                                  : ((B.current = null),
                                    (Te.current = !1),
                                    Pe(!1),
                                    Ao(e) && e.update(`none`)));
                            };
                          B.current = window.requestAnimationFrame(p);
                        },
                        children: (0, Q.jsx)(`svg`, {
                          width: `16`,
                          height: `16`,
                          viewBox: `0 0 20 20`,
                          fill: `currentColor`,
                          "aria-hidden": `true`,
                          children: (0, Q.jsx)(`path`, {
                            d: `M16.4183 9.99967C16.4181 6.45518 13.5448 3.58188 10.0003 3.58171C7.96895 3.58171 6.15935 4.52712 4.98273 6.00163H7.50031L7.6341 6.0153C7.93707 6.07735 8.16535 6.34535 8.16535 6.66667C8.16535 6.98799 7.93707 7.25598 7.6341 7.31803L7.50031 7.33171H3.75031C3.73055 7.33171 3.71104 7.32656 3.69172 7.32487C3.68913 7.32464 3.68649 7.32513 3.68391 7.32487C3.64304 7.32082 3.60409 7.31254 3.56574 7.30143C3.56188 7.30031 3.55788 7.2997 3.55402 7.2985C3.51366 7.286 3.47546 7.27023 3.43879 7.25065L3.43586 7.24967C3.43444 7.24891 3.43337 7.24752 3.43195 7.24675C3.35757 7.20587 3.29219 7.15262 3.23859 7.08757C3.23505 7.08329 3.23128 7.07923 3.22785 7.07487C3.20549 7.04631 3.1858 7.01609 3.16828 6.98405C3.16491 6.97791 3.16169 6.97173 3.15852 6.9655C3.14408 6.93698 3.13265 6.90732 3.12238 6.87663C3.11744 6.86205 3.11264 6.84757 3.10871 6.83268C3.10316 6.81117 3.09843 6.78955 3.09504 6.76725C3.09108 6.74233 3.08833 6.71738 3.08723 6.69206C3.08691 6.68361 3.08527 6.67519 3.08527 6.66667V2.91667C3.08527 2.5494 3.38304 2.25163 3.75031 2.25163C4.11743 2.2518 4.41535 2.54951 4.41535 2.91667V4.62956C5.82462 3.16447 7.80565 2.25163 10.0003 2.25163C14.2793 2.2518 17.7482 5.72065 17.7484 9.99967C17.7484 14.2789 14.2794 17.7485 10.0003 17.7487C6.02899 17.7487 2.75629 14.7612 2.305 10.9108L2.96516 10.8337L3.62531 10.7555C3.99895 13.9437 6.7115 16.4186 10.0003 16.4186C13.5449 16.4184 16.4183 13.5443 16.4183 9.99967ZM2.88801 10.1725C3.25252 10.13 3.58237 10.3911 3.62531 10.7555L2.305 10.9108C2.26225 10.546 2.52323 10.2153 2.88801 10.1725Z`,
                          }),
                        }),
                      })
                    : null,
                ],
              }),
            ],
          })
        );
      }),
      (No = Mo));
  }))();
}
export { Po as n, No as t };
//# sourceMappingURL=interactive-chart-a6cd716b321f.js.map
