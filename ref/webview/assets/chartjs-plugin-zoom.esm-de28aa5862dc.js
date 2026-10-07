import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D as n,
  G as r,
  Gt as i,
  Pt as a,
  U as o,
  dt as s,
  lt as c,
  nt as l,
} from "./helpers.dataset-876f4b17664a.js";
import { t as u } from "./hammer-af276e28ba3d.js";
function d(e, t, n) {
  return e === void 0
    ? !0
    : typeof e == `string`
      ? e.indexOf(t) !== -1
      : typeof e == `function` && e({ chart: n }).indexOf(t) !== -1;
}
function f(e, t) {
  return (
    typeof e == `function` && (e = e({ chart: t })),
    typeof e == `string`
      ? { x: e.indexOf(`x`) !== -1, y: e.indexOf(`y`) !== -1 }
      : { x: !1, y: !1 }
  );
}
function p(e, t) {
  let n;
  return function () {
    return (clearTimeout(n), (n = setTimeout(e, t)), t);
  };
}
function m({ x: e, y: t }, n) {
  let r = n.scales,
    i = Object.keys(r);
  for (let n = 0; n < i.length; n++) {
    let a = r[i[n]];
    if (t >= a.top && t <= a.bottom && e >= a.left && e <= a.right) return a;
  }
  return null;
}
function h(e, t, n) {
  let { mode: r = `xy`, scaleMode: i, overScaleMode: a } = e || {},
    o = m(t, n),
    s = f(r, n),
    c = f(i, n);
  if (a) {
    let e = f(a, n);
    for (let t of [`x`, `y`]) e[t] && ((c[t] = s[t]), (s[t] = !1));
  }
  if (o && c[o.axis]) return [o];
  let u = [];
  return (
    l(n.scales, function (e) {
      s[e.axis] && u.push(e);
    }),
    u
  );
}
function g(e) {
  let t = K.get(e);
  return (
    t ||
      ((t = {
        originalScaleLimits: {},
        updatedScaleLimits: {},
        handlers: {},
        panDelta: {},
        dragging: !1,
        panning: !1,
      }),
      K.set(e, t)),
    t
  );
}
function ee(e) {
  K.delete(e);
}
function _(e, t, n, r) {
  let i = Math.max(0, Math.min(1, (e - t) / n || 0)),
    a = 1 - i;
  return { min: r * i, max: r * a };
}
function v(e, t) {
  let n = e.isHorizontal() ? t.x : t.y;
  return e.getValueForPixel(n);
}
function y(e, t, n) {
  let r = e.max - e.min,
    i = r * (t - 1);
  return _(v(e, n), e.min, r, i);
}
function te(e, t, n) {
  let r = v(e, n);
  if (r === void 0) return { min: e.min, max: e.max };
  let i = Math.log10(e.min),
    a = Math.log10(e.max),
    o = Math.log10(r),
    s = a - i,
    c = _(o, i, s, s * (t - 1));
  return { min: 10 ** (i + c.min), max: 10 ** (a - c.max) };
}
function ne(e, t) {
  return (t && (t[e.id] || t[e.axis])) || {};
}
function b(e, t, n, r, a) {
  let o = n[r];
  if (o === `original`) {
    let n = e.originalScaleLimits[t.id][r];
    o = i(n.options, n.scale);
  }
  return i(o, a);
}
function re(e, t, n) {
  let r = e.getValueForPixel(t),
    i = e.getValueForPixel(n);
  return { min: Math.min(r, i), max: Math.max(r, i) };
}
function ie(e, { min: t, max: n, minLimit: r, maxLimit: i }, a) {
  let s = (e - n + t) / 2;
  ((t -= s), (n += s));
  let c = a.min.options ?? a.min.scale,
    l = a.max.options ?? a.max.scale,
    u = e / 1e6;
  return (
    o(t, c, u) && (t = c),
    o(n, l, u) && (n = l),
    t < r
      ? ((t = r), (n = Math.min(r + e, i)))
      : n > i && ((n = i), (t = Math.max(i - e, r))),
    { min: t, max: n }
  );
}
function x(e, { min: t, max: n }, r, i = !1) {
  let a = g(e.chart),
    { options: o } = e,
    s = ne(e, r),
    { minRange: c = 0 } = s,
    l = b(a, e, s, `min`, -1 / 0),
    u = b(a, e, s, `max`, 1 / 0);
  if (i === `pan` && (t < l || n > u)) return !0;
  let d = e.max - e.min,
    f = i ? Math.max(n - t, c) : d;
  if (i && f === c && d <= c) return !0;
  let p = ie(
    f,
    { min: t, max: n, minLimit: l, maxLimit: u },
    a.originalScaleLimits[e.id],
  );
  return (
    (o.min = p.min),
    (o.max = p.max),
    (a.updatedScaleLimits[e.id] = p),
    e.parse(p.min) !== e.min || e.parse(p.max) !== e.max
  );
}
function ae(e, t, n, r) {
  let i = y(e, t, n);
  return x(e, { min: e.min + i.min, max: e.max - i.max }, r, !0);
}
function oe(e, t, n, r) {
  return x(e, te(e, t, n), r, !0);
}
function se(e, t, n, r) {
  x(e, re(e, t, n), r, !0);
}
function ce(e) {
  let t = e.getLabels().length - 1;
  (e.min > 0 && --e.min, e.max < t && (e.max += 1));
}
function le(e, t, n, r) {
  let i = y(e, t, n);
  return (
    e.min === e.max && t < 1 && ce(e),
    x(e, { min: e.min + q(i.min), max: e.max - q(i.max) }, r, !0)
  );
}
function ue(e) {
  return e.isHorizontal() ? e.width : e.height;
}
function de(e, t, n) {
  let r = e.getLabels().length - 1,
    { min: i, max: a } = e,
    o = Math.max(a - i, 1),
    s = Math.round(ue(e) / Math.max(o, 10)),
    c = Math.round(Math.abs(t / s)),
    l;
  return (
    t < -s
      ? ((a = Math.min(a + c, r)), (i = o === 1 ? a : a - o), (l = a === r))
      : t > s &&
        ((i = Math.max(0, i - c)), (a = o === 1 ? i : i + o), (l = i === 0)),
    x(e, { min: i, max: a }, n) || l
  );
}
function S(e, t, n, r = !1) {
  let { min: i, max: a, options: o } = e,
    s = o.time && o.time.round,
    c = Ve[s] || 0,
    l = e.getValueForPixel(e.getPixelForValue(i + c) - t),
    u = e.getValueForPixel(e.getPixelForValue(a + c) - t);
  return isNaN(l) || isNaN(u)
    ? !0
    : x(e, { min: l, max: u }, n, r ? `pan` : !1);
}
function C(e, t, n) {
  return S(e, t, n, !0);
}
function fe(e, t, n) {
  let {
    id: r,
    options: { min: i, max: a },
  } = e;
  if (!t[r] || !n[r]) return !0;
  let o = n[r];
  return o.min !== i || o.max !== a;
}
function pe(e, t) {
  l(e, (n, r) => {
    t[r] || delete e[r];
  });
}
function w(e, t) {
  let { scales: n } = e,
    { originalScaleLimits: r, updatedScaleLimits: i } = t;
  return (
    l(n, function (e) {
      fe(e, r, i) &&
        (r[e.id] = {
          min: { scale: e.min, options: e.options.min },
          max: { scale: e.max, options: e.options.max },
        });
    }),
    pe(r, n),
    pe(i, n),
    r
  );
}
function T(e, t, n, i) {
  let a = J[e.type] || J.default;
  r(a, [e, t, n, i]);
}
function E(e, t, n, i) {
  let a = Y[e.type] || Y.default;
  r(a, [e, t, n, i]);
}
function me(e) {
  let t = e.chartArea;
  return { x: (t.left + t.right) / 2, y: (t.top + t.bottom) / 2 };
}
function D(e, t, n = `none`, i = `api`) {
  let {
      x: a = 1,
      y: o = 1,
      focalPoint: s = me(e),
    } = typeof t == `number` ? { x: t, y: t } : t,
    c = g(e),
    {
      options: { limits: u, zoom: d },
    } = c;
  w(e, c);
  let f = a !== 1,
    p = o !== 1,
    m = h(d, s, e);
  (l(m || e.scales, function (e) {
    e.isHorizontal() && f
      ? T(e, a, s, u)
      : !e.isHorizontal() && p && T(e, o, s, u);
  }),
    e.update(n),
    r(d.onZoom, [{ chart: e, trigger: i }]));
}
function O(e, t, n, i = `none`, a = `api`) {
  let o = g(e),
    {
      options: { limits: s, zoom: c },
    } = o,
    { mode: u = `xy` } = c;
  w(e, o);
  let f = d(u, `x`, e),
    p = d(u, `y`, e);
  (l(e.scales, function (e) {
    e.isHorizontal() && f
      ? E(e, t.x, n.x, s)
      : !e.isHorizontal() && p && E(e, t.y, n.y, s);
  }),
    e.update(i),
    r(c.onZoom, [{ chart: e, trigger: a }]));
}
function k(e, t, n, i = `none`, a = `api`) {
  let o = g(e);
  w(e, o);
  let s = e.scales[t];
  (x(s, n, void 0, !0),
    e.update(i),
    r(o.options.zoom?.onZoom, [{ chart: e, trigger: a }]));
}
function he(e, t = `default`) {
  let n = g(e),
    i = w(e, n);
  (l(e.scales, function (e) {
    let t = e.options;
    (i[e.id]
      ? ((t.min = i[e.id].min.options), (t.max = i[e.id].max.options))
      : (delete t.min, delete t.max),
      delete n.updatedScaleLimits[e.id]);
  }),
    e.update(t),
    r(n.options.zoom.onZoomComplete, [{ chart: e }]));
}
function ge(e, t) {
  let n = e.originalScaleLimits[t];
  if (!n) return;
  let { min: r, max: a } = n;
  return i(a.options, a.scale) - i(r.options, r.scale);
}
function _e(e) {
  let t = g(e),
    n = 1,
    r = 1;
  return (
    l(e.scales, function (e) {
      let i = ge(t, e.id);
      if (i) {
        let t = Math.round((i / (e.max - e.min)) * 100) / 100;
        ((n = Math.min(n, t)), (r = Math.max(r, t)));
      }
    }),
    n < 1 ? n : r
  );
}
function ve(e, t, n, i) {
  let { panDelta: o } = i,
    s = o[e.id] || 0;
  a(s) === a(t) && (t += s);
  let c = X[e.type] || X.default;
  r(c, [e, t, n]) ? (o[e.id] = 0) : (o[e.id] = t);
}
function A(e, t, n, i = `none`) {
  let { x: a = 0, y: o = 0 } = typeof t == `number` ? { x: t, y: t } : t,
    s = g(e),
    {
      options: { pan: c, limits: u },
    } = s,
    { onPan: d } = c || {};
  w(e, s);
  let f = a !== 0,
    p = o !== 0;
  (l(n || e.scales, function (e) {
    e.isHorizontal() && f
      ? ve(e, a, u, s)
      : !e.isHorizontal() && p && ve(e, o, u, s);
  }),
    e.update(i),
    r(d, [{ chart: e }]));
}
function ye(e) {
  let t = g(e);
  w(e, t);
  let n = {};
  for (let r of Object.keys(e.scales)) {
    let { min: e, max: i } = t.originalScaleLimits[r] || { min: {}, max: {} };
    n[r] = { min: e.scale, max: i.scale };
  }
  return n;
}
function be(e) {
  let t = g(e),
    n = {};
  for (let r of Object.keys(e.scales)) n[r] = t.updatedScaleLimits[r];
  return n;
}
function xe(e) {
  let t = ye(e);
  for (let n of Object.keys(e.scales)) {
    let { min: r, max: i } = t[n];
    if (
      (r !== void 0 && e.scales[n].min !== r) ||
      (i !== void 0 && e.scales[n].max !== i)
    )
      return !0;
  }
  return !1;
}
function Se(e) {
  let t = g(e);
  return t.panning || t.dragging;
}
function j(e, t) {
  let { handlers: n } = g(e),
    r = n[t];
  r && r.target && (r.target.removeEventListener(t, r), delete n[t]);
}
function M(e, t, n, r) {
  let { handlers: i, options: a } = g(e),
    o = i[n];
  if (o && o.target === t) return;
  (j(e, n), (i[n] = (t) => r(e, t, a)), (i[n].target = t));
  let s = n !== `wheel` && void 0;
  t.addEventListener(n, i[n], { passive: s });
}
function Ce(e, t) {
  let n = g(e);
  n.dragStart && ((n.dragging = !0), (n.dragEnd = t), e.update(`none`));
}
function we(e, t) {
  let n = g(e);
  n.dragStart &&
    t.key === `Escape` &&
    (j(e, `keydown`),
    (n.dragging = !1),
    (n.dragStart = n.dragEnd = null),
    e.update(`none`));
}
function N(e, t) {
  if (e.target !== t.canvas) {
    let n = t.canvas.getBoundingClientRect();
    return { x: e.clientX - n.left, y: e.clientY - n.top };
  }
  return c(e, t);
}
function P(e, t, n) {
  let { onZoomStart: i, onZoomRejected: a } = n;
  if (i) {
    let n = N(t, e);
    if (r(i, [{ chart: e, event: t, point: n }]) === !1)
      return (r(a, [{ chart: e, event: t }]), !1);
  }
}
function Te(e, t) {
  if (e.legend) {
    let r = c(t, e);
    if (n(r, e.legend)) return;
  }
  let i = g(e),
    { pan: a, zoom: o = {} } = i.options;
  if (t.button !== 0 || W(U(a), t) || G(U(o.drag), t))
    return r(o.onZoomRejected, [{ chart: e, event: t }]);
  P(e, t, o) !== !1 &&
    ((i.dragStart = t),
    M(e, e.canvas.ownerDocument, `mousemove`, Ce),
    M(e, window.document, `keydown`, we));
}
function Ee({ begin: e, end: t }, n) {
  let r = t.x - e.x,
    i = t.y - e.y,
    a = Math.abs(r / i);
  (a > n
    ? (r = Math.sign(r) * Math.abs(i * n))
    : a < n && (i = Math.sign(i) * Math.abs(r / n)),
    (t.x = e.x + r),
    (t.y = e.y + i));
}
function F(e, t, n, { min: r, max: i, prop: a }) {
  ((e[r] = Z(Math.min(n.begin[a], n.end[a]), t[r], t[i])),
    (e[i] = Z(Math.max(n.begin[a], n.end[a]), t[r], t[i])));
}
function De(e, t, n) {
  let r = { begin: N(t.dragStart, e), end: N(t.dragEnd, e) };
  return (n && Ee(r, e.chartArea.width / e.chartArea.height), r);
}
function I(e, t, n, r) {
  let i = d(t, `x`, e),
    a = d(t, `y`, e),
    { top: o, left: s, right: c, bottom: l, width: u, height: f } = e.chartArea,
    p = { top: o, left: s, right: c, bottom: l },
    m = De(e, n, r && i && a);
  (i && F(p, e.chartArea, m, { min: `left`, max: `right`, prop: `x` }),
    a && F(p, e.chartArea, m, { min: `top`, max: `bottom`, prop: `y` }));
  let h = p.right - p.left,
    g = p.bottom - p.top;
  return {
    ...p,
    width: h,
    height: g,
    zoomX: i && h ? 1 + (u - h) / u : 1,
    zoomY: a && g ? 1 + (f - g) / f : 1,
  };
}
function Oe(e, t) {
  let n = g(e);
  if (!n.dragStart) return;
  j(e, `mousemove`);
  let {
      mode: i,
      onZoomComplete: a,
      drag: { threshold: o = 0, maintainAspectRatio: s },
    } = n.options.zoom,
    c = I(e, i, { dragStart: n.dragStart, dragEnd: t }, s),
    l = d(i, `x`, e) ? c.width : 0,
    u = d(i, `y`, e) ? c.height : 0,
    f = Math.sqrt(l * l + u * u);
  if (((n.dragStart = n.dragEnd = null), f <= o)) {
    ((n.dragging = !1), e.update(`none`));
    return;
  }
  (O(e, { x: c.left, y: c.top }, { x: c.right, y: c.bottom }, `zoom`, `drag`),
    (n.dragging = !1),
    (n.filterNextClick = !0),
    r(a, [{ chart: e }]));
}
function ke(e, t, n) {
  if (G(U(n.wheel), t)) {
    r(n.onZoomRejected, [{ chart: e, event: t }]);
    return;
  }
  if (
    P(e, t, n) !== !1 &&
    (t.cancelable && t.preventDefault(), t.deltaY !== void 0)
  )
    return !0;
}
function Ae(e, t) {
  let {
    handlers: { onZoomComplete: n },
    options: { zoom: i },
  } = g(e);
  if (!ke(e, t, i)) return;
  let a = t.target.getBoundingClientRect(),
    o = i.wheel.speed,
    s = t.deltaY >= 0 ? 2 - 1 / (1 - o) : 1 + o;
  (D(
    e,
    { x: s, y: s, focalPoint: { x: t.clientX - a.left, y: t.clientY - a.top } },
    `zoom`,
    `wheel`,
  ),
    r(n, [{ chart: e }]));
}
function je(e, t, n, i) {
  n && (g(e).handlers[t] = p(() => r(n, [{ chart: e }]), i));
}
function Me(e, t) {
  let n = e.canvas,
    { wheel: r, drag: i, onZoomComplete: a } = t.zoom;
  (r.enabled
    ? (M(e, n, `wheel`, Ae), je(e, `onZoomComplete`, a, 250))
    : j(e, `wheel`),
    i.enabled
      ? (M(e, n, `mousedown`, Te), M(e, n.ownerDocument, `mouseup`, Oe))
      : (j(e, `mousedown`),
        j(e, `mousemove`),
        j(e, `mouseup`),
        j(e, `keydown`)));
}
function Ne(e) {
  (j(e, `mousedown`),
    j(e, `mousemove`),
    j(e, `mouseup`),
    j(e, `wheel`),
    j(e, `click`),
    j(e, `keydown`));
}
function Pe(e, t) {
  return function (n, i) {
    let { pan: a, zoom: o = {} } = t.options;
    if (!a || !a.enabled) return !1;
    let s = i && i.srcEvent;
    return s &&
      !t.panning &&
      i.pointerType === `mouse` &&
      (G(U(a), s) || W(U(o.drag), s))
      ? (r(a.onPanRejected, [{ chart: e, event: i }]), !1)
      : !0;
  };
}
function Fe(e, t) {
  let n = Math.abs(e.clientX - t.clientX),
    r = Math.abs(e.clientY - t.clientY),
    i = n / r,
    a,
    o;
  return (
    i > 0.3 && i < 1.7 ? (a = o = !0) : n > r ? (a = !0) : (o = !0),
    { x: a, y: o }
  );
}
function L(e, t, n) {
  if (t.scale) {
    let { center: r, pointers: i } = n,
      a = (1 / t.scale) * n.scale,
      o = n.target.getBoundingClientRect(),
      s = Fe(i[0], i[1]),
      c = t.options.zoom.mode;
    (D(
      e,
      {
        x: s.x && d(c, `x`, e) ? a : 1,
        y: s.y && d(c, `y`, e) ? a : 1,
        focalPoint: { x: r.x - o.left, y: r.y - o.top },
      },
      `zoom`,
      `pinch`,
    ),
      (t.scale = n.scale));
  }
}
function Ie(e, t, n) {
  if (t.options.zoom.pinch.enabled) {
    let i = c(n, e);
    r(t.options.zoom.onZoomStart, [{ chart: e, event: n, point: i }]) === !1
      ? ((t.scale = null),
        r(t.options.zoom.onZoomRejected, [{ chart: e, event: n }]))
      : (t.scale = 1);
  }
}
function Le(e, t, n) {
  t.scale &&
    (L(e, t, n),
    (t.scale = null),
    r(t.options.zoom.onZoomComplete, [{ chart: e }]));
}
function R(e, t, n) {
  let r = t.delta;
  r &&
    ((t.panning = !0),
    A(e, { x: n.deltaX - r.x, y: n.deltaY - r.y }, t.panScales),
    (t.delta = { x: n.deltaX, y: n.deltaY }));
}
function Re(e, t, n) {
  let { enabled: i, onPanStart: a, onPanRejected: o } = t.options.pan;
  if (!i) return;
  let s = n.target.getBoundingClientRect(),
    c = { x: n.center.x - s.left, y: n.center.y - s.top };
  if (r(a, [{ chart: e, event: n, point: c }]) === !1)
    return r(o, [{ chart: e, event: n }]);
  ((t.panScales = h(t.options.pan, c, e)),
    (t.delta = { x: 0, y: 0 }),
    R(e, t, n));
}
function ze(e, t) {
  ((t.delta = null),
    t.panning &&
      ((t.panning = !1),
      (t.filterNextClick = !0),
      r(t.options.pan.onPanComplete, [{ chart: e }])));
}
function z(e, t) {
  let n = g(e),
    r = e.canvas,
    { pan: i, zoom: a } = t,
    o = new H.default.Manager(r);
  (a &&
    a.pinch.enabled &&
    (o.add(new H.default.Pinch()),
    o.on(`pinchstart`, (t) => Ie(e, n, t)),
    o.on(`pinch`, (t) => L(e, n, t)),
    o.on(`pinchend`, (t) => Le(e, n, t))),
    i &&
      i.enabled &&
      (o.add(new H.default.Pan({ threshold: i.threshold, enable: Pe(e, n) })),
      o.on(`panstart`, (t) => Re(e, n, t)),
      o.on(`panmove`, (t) => R(e, n, t)),
      o.on(`panend`, () => ze(e, n))),
    Q.set(e, o));
}
function B(e) {
  let t = Q.get(e);
  t &&
    (t.remove(`pinchstart`),
    t.remove(`pinch`),
    t.remove(`pinchend`),
    t.remove(`panstart`),
    t.remove(`pan`),
    t.remove(`panend`),
    t.destroy(),
    Q.delete(e));
}
function Be(e, t) {
  let { pan: n, zoom: r } = e,
    { pan: i, zoom: a } = t;
  return (
    r?.zoom?.pinch?.enabled !== a?.zoom?.pinch?.enabled ||
    n?.enabled !== i?.enabled ||
    n?.threshold !== i?.threshold
  );
}
function V(e, t, n) {
  let r = n.zoom.drag,
    { dragStart: i, dragEnd: a } = g(e);
  if (r.drawTime !== t || !a) return;
  let {
      left: o,
      top: s,
      width: c,
      height: l,
    } = I(e, n.zoom.mode, { dragStart: i, dragEnd: a }, r.maintainAspectRatio),
    u = e.ctx;
  (u.save(),
    u.beginPath(),
    (u.fillStyle = r.backgroundColor || `rgba(225,225,225,0.3)`),
    u.fillRect(o, s, c, l),
    r.borderWidth > 0 &&
      ((u.lineWidth = r.borderWidth),
      (u.strokeStyle = r.borderColor || `rgba(225,225,225)`),
      u.strokeRect(o, s, c, l)),
    u.restore());
}
var H, U, W, G, K, q, Ve, J, Y, X, Z, Q, He, Ue;
function $() {
  return ($ = e(() => {
    ((H = t(u())),
      s(),
      (U = (e) => e && e.enabled && e.modifierKey),
      (W = (e, t) => e && t[e + `Key`]),
      (G = (e, t) => e && !t[e + `Key`]),
      (K = new WeakMap()),
      (q = (e) =>
        e === 0 || isNaN(e)
          ? 0
          : e < 0
            ? Math.min(Math.round(e), -1)
            : Math.max(Math.round(e), 1)),
      (Ve = {
        second: 500,
        minute: 3e4,
        hour: 18e5,
        day: 432e5,
        week: 3024e5,
        month: 1296e6,
        quarter: 5184e6,
        year: 157248e5,
      }),
      (J = { category: le, default: ae, logarithmic: oe }),
      (Y = { default: se }),
      (X = { category: de, default: S, logarithmic: C, timeseries: C }),
      (Z = (e, t, n) => Math.min(n, Math.max(t, e))),
      (Q = new WeakMap()),
      (He = `2.2.0`),
      (Ue = {
        id: `zoom`,
        version: He,
        defaults: {
          pan: { enabled: !1, mode: `xy`, threshold: 10, modifierKey: null },
          zoom: {
            wheel: { enabled: !1, speed: 0.1, modifierKey: null },
            drag: {
              enabled: !1,
              drawTime: `beforeDatasetsDraw`,
              modifierKey: null,
            },
            pinch: { enabled: !1 },
            mode: `xy`,
          },
        },
        start: function (e, t, n) {
          let r = g(e);
          ((r.options = n),
            Object.prototype.hasOwnProperty.call(n.zoom, `enabled`) &&
              console.warn(
                "The option `zoom.enabled` is no longer supported. Please use `zoom.wheel.enabled`, `zoom.drag.enabled`, or `zoom.pinch.enabled`.",
              ),
            (Object.prototype.hasOwnProperty.call(n.zoom, `overScaleMode`) ||
              Object.prototype.hasOwnProperty.call(n.pan, `overScaleMode`)) &&
              console.warn(
                "The option `overScaleMode` is deprecated. Please use `scaleMode` instead (and update `mode` as desired).",
              ),
            H.default && z(e, n),
            (e.pan = (t, n, r) => A(e, t, n, r)),
            (e.zoom = (t, n) => D(e, t, n)),
            (e.zoomRect = (t, n, r) => O(e, t, n, r)),
            (e.zoomScale = (t, n, r) => k(e, t, n, r)),
            (e.resetZoom = (t) => he(e, t)),
            (e.getZoomLevel = () => _e(e)),
            (e.getInitialScaleBounds = () => ye(e)),
            (e.getZoomedScaleBounds = () => be(e)),
            (e.isZoomedOrPanned = () => xe(e)),
            (e.isZoomingOrPanning = () => Se(e)));
        },
        beforeEvent(e, { event: t }) {
          if (Se(e)) return !1;
          if (t.type === `click` || t.type === `mouseup`) {
            let t = g(e);
            if (t.filterNextClick) return ((t.filterNextClick = !1), !1);
          }
        },
        beforeUpdate: function (e, t, n) {
          let r = g(e),
            i = r.options;
          ((r.options = n), Be(i, n) && (B(e), z(e, n)), Me(e, n));
        },
        beforeDatasetsDraw(e, t, n) {
          V(e, `beforeDatasetsDraw`, n);
        },
        afterDatasetsDraw(e, t, n) {
          V(e, `afterDatasetsDraw`, n);
        },
        beforeDraw(e, t, n) {
          V(e, `beforeDraw`, n);
        },
        afterDraw(e, t, n) {
          V(e, `afterDraw`, n);
        },
        stop: function (e) {
          (Ne(e), H.default && B(e), ee(e));
        },
        panFunctions: X,
        zoomFunctions: J,
        zoomRectFunctions: Y,
      }));
  }))();
}
$();
export {
  Ue as default,
  A as pan,
  he as resetZoom,
  D as zoom,
  O as zoomRect,
  k as zoomScale,
};
//# sourceMappingURL=chartjs-plugin-zoom.esm-de28aa5862dc.js.map
