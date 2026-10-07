let e;
const t = new Set();
let n = !1;
const r = new Map();
function i(e) {
  return e
    .trim()
    .replace(/^(['"])(.*)\1$/, `$2`)
    .replace(/\\(['"])/g, `$1`)
    .normalize(`NFKC`)
    .replace(/\s+/g, ` `)
    .trim()
    .toLocaleLowerCase(`en-US`);
}
function a(e) {
  let t = [],
    n = ``,
    r,
    a = !1,
    o = () => {
      let e = i(n);
      (e && t.push(e), (n = ``));
    };
  for (let t = 0; t < e.length; t += 1) {
    let i = e[t];
    a
      ? ((n += i), (a = !1))
      : i === `\\`
        ? (a = !0)
        : r
          ? i === r
            ? (r = void 0)
            : (n += i)
          : i === `'` || i === `"`
            ? (r = i)
            : i === `,`
              ? o()
              : (n += i);
  }
  return (a && (n += `\\`), o(), t);
}
function o(e) {
  if (!e || e === `normal`) return 400;
  if (e === `bold`) return 700;
  let t = Number(e);
  return Number.isFinite(t) ? t : 400;
}
function s(e) {
  let t = e?.trim().toLowerCase();
  return t === `italic` || t === `oblique` ? t : `normal`;
}
function c(e) {
  switch (e?.trim().toLowerCase()) {
    case `ultra-condensed`:
    case `extra-condensed`:
    case `condensed`:
    case `semi-condensed`:
    case `semi-expanded`:
    case `expanded`:
    case `extra-expanded`:
    case `ultra-expanded`:
      return e.trim().toLowerCase();
    default:
      return `normal`;
  }
}
function l(e) {
  return (
    [
      ``,
      `ultra-condensed`,
      `extra-condensed`,
      `condensed`,
      `semi-condensed`,
      `normal`,
      `semi-expanded`,
      `expanded`,
      `extra-expanded`,
      `ultra-expanded`,
    ].indexOf(c(e)) || 5
  );
}
function u(e) {
  switch (s(e)) {
    case `italic`:
      return 1;
    case `oblique`:
      return 2;
    default:
      return 0;
  }
}
function d(e, t) {
  return e <= 5 ? (t <= e ? 10 - e + t : 10 - t) : t >= e ? 10 + e - t : t;
}
function f(e, t) {
  return (
    [
      [3, 1, 2],
      [1, 3, 2],
      [1, 2, 3],
    ][e]?.[t] ?? 0
  );
}
function p(e, t) {
  return e === t
    ? 1e3
    : e < 400
      ? t <= e
        ? 1e3 - e + t
        : 1e3 - t
      : e <= 500
        ? t >= e && t <= 500
          ? 1e3 + e - t
          : t <= e
            ? 500 + t
            : 1e3 - t
        : t > e
          ? 1e3 + e - t
          : t;
}
function m(e, t) {
  return [
    d(l(e.stretch), l(t.width)),
    f(u(e.style), u(t.style)),
    p(o(e.weight), t.weight),
  ];
}
function h(e, t) {
  for (let n = 0; n < e.length; n += 1) {
    let r = (e[n] ?? 0) - (t[n] ?? 0);
    if (r !== 0) return r > 0;
  }
  return !1;
}
function g(e) {
  if (r.size !== 0)
    for (let t of a(e.family)) {
      let n = r.get(t),
        i = n?.[0];
      if (!i) continue;
      let a = i,
        o = m(e, a);
      for (let t = 1; t < n.length; t += 1) {
        let r = n[t];
        if (!r) continue;
        let i = m(e, r);
        h(i, o) && ((a = r), (o = i));
      }
      return a;
    }
}
function _(e) {
  return Number.isFinite(e) ? e - Math.round(e) : 0;
}
function v() {
  if (typeof OffscreenCanvas < `u`) {
    let e = new OffscreenCanvas(1, 1).getContext(`2d`);
    if (e) return e;
  }
  throw Error(
    `[font-metrics] OffscreenCanvas API is not available for measurements.`,
  );
}
function y() {
  return (e || ((e = v()), (e.textBaseline = `alphabetic`)), e);
}
function b() {
  t.forEach((e) => e());
}
function x() {
  if (n) return;
  let e = globalThis.fonts;
  if (!e || typeof e.addEventListener != `function`) return;
  let t = () => b();
  (e.addEventListener(`loadingdone`, t),
    e.addEventListener(`loadingerror`, t),
    (n = !0));
}
function S(e) {
  return (
    t.add(e),
    x(),
    () => {
      t.delete(e);
    }
  );
}
function C() {
  b();
}
function w(e, t) {
  return `${e.style && e.style !== `normal` ? `${e.style} ` : ``}${e.weight && e.weight !== `normal` ? `${e.weight} ` : ``}${e.stretch && e.stretch !== `normal` ? `${e.stretch} ` : ``}${t}px ${e.family}`.trim();
}
function T(e) {
  return `${e.style?.trim().toLowerCase() || `normal`}|${e.weight?.trim().toLowerCase() || `normal`}|${e.stretch?.trim().toLowerCase() || `normal`}|${e.family}`;
}
function E(e, t) {
  return typeof e == `number` && Number.isFinite(e) && e > 0 ? e : t;
}
function D(e, t, n = 100) {
  let r = E(e.actualBoundingBoxAscent, n * 0.8),
    i = E(t.actualBoundingBoxDescent, n * 0.2),
    a = E(e.fontBoundingBoxAscent, r),
    o = E(t.fontBoundingBoxDescent, i),
    s = a + o,
    c = r + i,
    l = Math.max(0, s - c);
  return {
    ascentEm: a / n,
    descentEm: o / n,
    lineGapEm: l / n,
    measuredAtPx: n,
  };
}
const O = new (class {
  #e = new Map();
  #t;
  constructor() {
    this.#t = S(() => this.reset());
  }
  getFontKey(e) {
    return T(e);
  }
  getMetrics(e) {
    let t = this.getFontKey(e),
      n = this.#e.get(t);
    if (n) return n;
    let r = this.measure(e);
    return (this.#e.set(t, r), r);
  }
  getMetricsForSize(e, t) {
    let n = this.getMetrics(e),
      r = n.ascentEm * t,
      i = n.descentEm * t,
      a = n.lineGapEm * t,
      o = g(e);
    return {
      ascentPx: r,
      descentPx: i,
      lineGapPx: a,
      officeAscentPx: o ? (o.ascent / o.unitsPerEm) * t : void 0,
      officeDescentPx: o ? (o.descent / o.unitsPerEm) * t : void 0,
      officeMetricsSource: o?.source,
    };
  }
  reset() {
    this.#e.clear();
  }
  dispose() {
    (this.reset(), this.#t?.(), (this.#t = void 0));
  }
  measure(e) {
    let t = y();
    return (
      (t.font = w(e, 100)),
      D(t.measureText(`H`), t.measureText(`g`), 100)
    );
  }
})();
export { D as a, S as i, O as n, _ as o, y as r, C as s, w as t };
//# sourceMappingURL=font-metrics-fd63535171ae.js.map
