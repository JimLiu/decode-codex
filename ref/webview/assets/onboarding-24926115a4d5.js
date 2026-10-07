import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $S as n,
  APt as r,
  B5t as i,
  BT as a,
  GJt as o,
  H2 as s,
  Hcn as c,
  KJt as l,
  Kon as u,
  ME as d,
  NPt as f,
  Nin as p,
  Oin as m,
  PE as h,
  Rin as g,
  Stn as _,
  U2 as v,
  Ucn as y,
  Y5t as b,
  ZRt as x,
  ZS as S,
  _tn as C,
  cfn as w,
  dE as T,
  eC as E,
  eln as D,
  f7t as O,
  iin as k,
  j7t as A,
  ltn as j,
  m7t as M,
  n7t as N,
  oin as P,
  pE as ee,
  qon as F,
  rin as I,
  sfn as L,
  tC as R,
  utn as z,
  vtn as te,
  xtn as ne,
  y7t as re,
  zT as ie,
} from "./app-shared-122c56612a72.js";
import {
  bGt as ae,
  bZt as oe,
  bg as se,
  cJt as ce,
  dJt as le,
  gen as ue,
  men as de,
  mnn as B,
  pnn as fe,
  vGt as pe,
  vg as me,
  wnn as he,
  xZt as ge,
  yGt as _e,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as ve,
  i as ye,
  n as be,
  o as xe,
  r as Se,
  s as Ce,
  t as we,
} from "./assets-4f7817c757db.js";
import {
  a as Te,
  c as Ee,
  i as De,
  n as Oe,
  r as ke,
  t as Ae,
} from "./introduction-state-3cf2f00f0b6d.js";
function je({
  x: e,
  y: t,
  width: n,
  height: r,
  viewportWidth: i,
  viewportHeight: a,
  obstacles: o,
  protectedRegions: s = [],
  preferred: c,
}) {
  let l = (e, t, i) =>
      Math.max(0, Math.min(e + n, i.x + i.width) - Math.max(e, i.x)) *
      Math.max(0, Math.min(t + r, i.y + i.height) - Math.max(t, i.y)),
    u = [
      [1, 1],
      [-1, 1],
      [1, -1],
      [-1, -1],
    ].map(([c, u], d) => {
      let f = e + (c > 0 ? 8 : -n - 8),
        p = t + (u > 0 ? 8 : -r - 8);
      for (let e of s) {
        if (l(f, p, e) === 0) continue;
        let t = c > 0 ? e.x + e.width + 8 : e.x - n - 8,
          i = u > 0 ? e.y + e.height + 8 : e.y - r - 8;
        Math.abs(t - f) < Math.abs(i - p) ? (f = t) : (p = i);
      }
      return (
        (f = Math.max(4, Math.min(i - n - 4, f))),
        (p = Math.max(4, Math.min(a - r - 4, p))),
        {
          x: f,
          y: p,
          index: d,
          protectedOverlap: s.reduce((e, t) => e + l(f, p, t), 0),
          score:
            o.reduce((e, t) => e + l(f, p, t), 0) * 0.15 +
            Math.hypot(f + (c > 0 ? 0 : n) - e, p + (u > 0 ? 0 : r) - t),
        }
      );
    }),
    d = u[c] ?? u[0];
  for (let e of u)
    (e.protectedOverlap < d.protectedOverlap - 1 ||
      (e.protectedOverlap <= d.protectedOverlap && e.score + 80 < d.score)) &&
      (d = e);
  return { x: d.x, y: d.y, index: d.index };
}
function Me(e, t, n = `top-left`) {
  let r = t.x - e.x - e.width / 2,
    i = t.y - e.y - e.height / 2,
    a = Math.abs(r) < 6 ? n.endsWith(`right`) : r > 0;
  return `${(Math.abs(i) < 6 ? n.startsWith(`bottom`) : i > 0) ? `bottom` : `top`}-${a ? `right` : `left`}`;
}
function Ne(e) {
  let t = e.querySelector(`[data-pointer-badge]`);
  if (t?.dataset.pointerClientX == null || t.dataset.pointerClientY == null)
    return;
  t.hidden = !1;
  let n = e.getBoundingClientRect(),
    r = Number(t.dataset.pointerClientX),
    i = Number(t.dataset.pointerClientY);
  if (r < n.left || r >= n.right || i < n.top || i >= n.bottom) {
    Pe(t);
    return;
  }
  let a = Math.max(
      4,
      Math.min(
        e.clientWidth - t.offsetWidth - 4,
        ((r - n.left) * e.clientWidth) / n.width + 12,
      ),
    ),
    o = Math.max(
      4,
      Math.min(
        e.clientHeight - t.offsetHeight - 4,
        ((i - n.top) * e.clientHeight) / n.height + 18,
      ),
    );
  t.style.transform = `translate(${a}px, ${o}px)`;
}
function Pe(e) {
  ((e.hidden = !0),
    delete e.dataset.pointerClientX,
    delete e.dataset.pointerClientY);
}
function Fe(e, t, n) {
  let r = V(e, `[data-work-samples]`),
    i = Array.from(r.querySelectorAll(`[data-work-sample]`)).map((e) => ({
      element: e,
      document: V(e, `[data-artwork-document]`),
      corners: Array.from(e.querySelectorAll(`[data-corner-probe]`)),
      geometry: {
        tl: { x: 0, y: 0 },
        tr: { x: 0, y: 0 },
        bl: { x: 0, y: 0 },
        center: { x: 0, y: 0 },
      },
    })),
    a = new Map(
      Array.from(r.querySelectorAll(`[data-editable]`)).map((e) => [
        e.dataset.editable,
        e,
      ]),
    ),
    o = new Map(
      Array.from(a.values()).map((e) => [
        e,
        e.querySelector(`[data-editable-copy]`)?.textContent ?? ``,
      ]),
    ),
    s = Array.from(t.querySelectorAll(`[data-collaborator]`)).map((e, t) => ({
      element: e,
      color:
        t === 0
          ? `#60b4ff`
          : getComputedStyle(e).getPropertyValue(`--cursor-color`).trim(),
      asset: t === 4 ? G : t % 4,
      slot: +(t === 4),
      phase: t * 1.7,
      x: 0,
      y: 0,
      width: 0,
      height: 0,
      offset: { x: 0, y: 0 },
      trip: null,
      job: null,
      painted: null,
      destination: null,
      placement: 0,
      nudge: null,
      nudgeIndex: 0,
      nextNudge: 1.5 + ((t * 1.7) % 2.3),
    })),
    c = new Intl.Segmenter(n, { granularity: `grapheme` }),
    l = new Map(),
    u = [0, 0, 0, 0],
    d = s.slice(0, 4),
    f = [],
    p = 0,
    m = 5.8,
    h = 4,
    g = 0,
    _ = 0,
    v = 0,
    y = !1,
    b = e.getBoundingClientRect();
  function x(e) {
    let t = a.get(e);
    if (t == null) throw Error(`Missing Space artwork field: ` + e);
    return t;
  }
  function S(e) {
    let t = C(e);
    return { x: t.x + t.width, y: t.y + t.height };
  }
  function C(e) {
    let t = e.getBoundingClientRect(),
      n = _ / (b.width || 1),
      r = v / (b.height || 1);
    return {
      x: (t.left - b.left) * n,
      y: (t.top - b.top) * r,
      width: t.width * n,
      height: t.height * r,
    };
  }
  function w() {
    b = e.getBoundingClientRect();
    for (let e of i) {
      let [t, n, r] = e.corners.map(S);
      e.geometry = {
        tl: t,
        tr: n,
        bl: r,
        center: { x: (n.x + r.x) / 2, y: (n.y + r.y) / 2 },
      };
    }
  }
  function T(e) {
    if (e.job != null) {
      let t = S(e.job.pin);
      if (e.job.text) {
        let n = V(e.job.element, `[data-editable-copy]`).getClientRects(),
          r = n[n.length - 1];
        r != null &&
          (t = {
            x: ((r.right - b.left) * _) / (b.width || 1),
            y: ((r.bottom - b.top) * v) / (b.height || 1),
          });
      }
      if (e.job.paletteReady && e.job.palette != null) {
        let n = V(e.job.palette, `i:nth-child(2)`).getBoundingClientRect();
        t = {
          x: ((n.left + n.width / 2 - b.left) * _) / (b.width || 1),
          y: ((n.top + n.height / 2 - b.top) * v) / (b.height || 1),
        };
      }
      return t;
    }
    let { tl: t, tr: n, bl: r, center: a } = i[e.asset].geometry,
      [o, s] = [
        [1, 1],
        [0, 0],
        [0, 1],
        [1, 0],
        [1, 0.5],
      ][e.slot],
      c = t.x + (n.x - t.x) * o + (r.x - t.x) * s,
      l = t.y + (n.y - t.y) * o + (r.y - t.y) * s,
      u = a.x - c,
      d = a.y - l,
      f = Math.hypot(u, d) || 1;
    return {
      x: c + (u / f) * 13 + e.offset.x,
      y: l + (d / f) * 13 + e.offset.y,
    };
  }
  function E(e, t) {
    let n = T(e),
      r = e.painted ?? e;
    ((e.destination = null),
      (e.trip = {
        start: p,
        x: r.x,
        y: r.y,
        duration:
          t ?? 0.38 + Math.min(0.62, Math.hypot(n.x - r.x, n.y - r.y) / 1700),
      }));
  }
  function D(e, t) {
    return (
      e === s[0] ||
      t === G ||
      s.every((n) => n === e || n === s[0] || n.asset !== t)
    );
  }
  function O(e, t, n) {
    let r = s.filter((n) => n !== e && n.asset === t).map((e) => e.slot);
    ((e.asset = t),
      (e.slot = [0, 1, 2, 3, 4].find((e) => !r.includes(e)) ?? 0),
      E(e, n));
  }
  function k(e) {
    ((e.selected = !0),
      (e.element.dataset.editing = `true`),
      e.text && (e.element.dataset.selected = `true`));
  }
  function A(e, t, n = !1) {
    let r = Re[e],
      [a, s] = r[u[e]++ % r.length],
      p = x(s),
      m = i[e],
      h = l.get(s) ?? 0;
    l.set(s, h + 1);
    let g = 1,
      _ = null,
      v;
    switch (a) {
      case `text`: {
        let e = V(p, `[data-editable-copy]`),
          t = (h % 2 == 0 ? p.dataset.revision : o.get(p)) ?? ``,
          n = Array.from(c.segment(t), (e) => e.segment);
        g =
          n.length > 40 ? 4.3 : n.length > 20 ? 3.5 : n.length > 12 ? 2.9 : 2.1;
        let r = 0,
          i = n.map((e, t) => {
            let n = 0.72 + ((t * 7) % 5) * 0.11;
            return (
              /\s/u.test(e) ? (n = 1.65) : /[.,]/u.test(e) && (n = 2.8),
              (r += n),
              r
            );
          });
        v = (t) => {
          let a = t === 1 ? n.length : i.filter((e) => e / r <= t).length,
            o = n.slice(0, a).join(``);
          Ie(e, o);
        };
        break;
      }
      case `color`: {
        let t =
            m.document.style.getPropertyValue(`--paper-color`) ||
            (e === 0 ? `#ff5b35` : `#bfb8dc`),
          n =
            e === 0
              ? [`#ff784f`, `#ff5b35`][h % 2]
              : [`#d9cfbd`, `#bfb8dc`][h % 2];
        ((_ = V(m.document, `[data-palette]`)),
          delete _.dataset.picked,
          delete _.dataset.pressed,
          Array.from(_.querySelectorAll(`i`)).forEach((e, r) =>
            H(e, `--swatch`, [t, n, `#cfc4f4`][r]),
          ),
          (g = 0.8),
          (v = (e) => {
            let r =
              `#` +
              [1, 3, 5]
                .map((r) =>
                  Math.round(
                    U(
                      parseInt(t.slice(r, r + 2), 16),
                      parseInt(n.slice(r, r + 2), 16),
                      W(e),
                    ),
                  )
                    .toString(16)
                    .padStart(2, `0`),
                )
                .join(``);
            H(m.document, `--paper-color`, r);
          }));
        break;
      }
      case `products`: {
        let e = [0, 1, 2].map((e) => x(`product-` + e)),
          t = e.map((e, t) => {
            let n = e.style.translate;
            return n === `` ? t * 128 : parseFloat(n);
          }),
          n = Number(s.slice(-1)),
          r = [0, 1, 2].sort((e, n) => t[e] - t[n]),
          i = r.indexOf(n);
        (r.splice(i, 1), r.splice(i === 0 ? 2 : 0, 0, n));
        let a = e.map((e, t) => r.indexOf(t) * 128);
        ((g = 1.65),
          (v = (n) =>
            e.forEach((e, r) =>
              H(e, `translate`, U(t[r], a[r], Le(n)) + `px`),
            )));
        break;
      }
      case `image`: {
        let e = V(p, `img`),
          t = parseFloat(e.style.scale) || 1,
          n = t > 1 ? 1 : 1.08;
        v = (r) => {
          H(e, `scale`, String(U(t, n, Le(r))));
        };
        break;
      }
    }
    let y = {
      asset: e,
      person: t,
      element: p,
      pin: V(p, `[data-edit-pin]`),
      palette: _,
      paletteReady: !1,
      age: 0,
      duration: g,
      selected: !1,
      text: a === `text`,
      apply: v,
    };
    (f.push(y),
      (d[e] = t),
      (t.asset = e),
      (t.slot = 0),
      (t.job = y),
      (t.offset = { x: 0, y: 0 }),
      (t.nudge = null),
      (t.element.dataset.editing = `true`),
      (p.dataset.editTarget = `true`),
      p.style.setProperty(`--editor`, t.color),
      E(t),
      n && ((t.trip = null), (y.age = 0.24), k(y)));
  }
  function j(e, t = !0) {
    (e.apply(1),
      delete e.element.dataset.editing,
      delete e.element.dataset.editTarget,
      delete e.element.dataset.selected,
      delete e.element.dataset.typing,
      e.palette != null &&
        (delete e.palette.dataset.open,
        delete e.palette.dataset.picked,
        delete e.palette.dataset.pressed),
      f.splice(f.indexOf(e), 1));
    let n = e.person;
    ((n.job = null),
      (n.element.dataset.editing = `false`),
      t && O(n, n.asset, 0.48));
  }
  function M(e = !1) {
    for (; f.length > 0; ) j(f[0]);
    if (e) {
      for (let e of s)
        ((e.trip = null), (e.nudge = null), (e.offset = { x: 0, y: 0 }));
      P();
    }
  }
  function N() {
    ((_ = e.clientWidth),
      (v = e.clientHeight),
      (y = _ > 0 && (_ <= 540 || v <= 460)),
      (r.inert = y));
    for (let e of s)
      ((e.width = e.element.offsetWidth), (e.height = e.element.offsetHeight));
    for (let e of i) {
      let t =
        (e.element.clientWidth / Number(e.document.dataset.documentWidth)) *
        (parseFloat(getComputedStyle(V(e.element, `[data-drift]`)).scale) || 1);
      (H(e.document, `--selection-stroke`, 1.15 / Math.max(0.1, t) + `px`),
        H(e.document, `--handle-size`, 4 / Math.max(0.1, t) + `px`));
    }
    y ? M(!0) : P();
  }
  function P() {
    (w(), ee(0, !0));
  }
  function ee(e, t = !1) {
    let n = f.flatMap((e) => [
        C(e.element),
        ...(e.paletteReady && e.palette != null ? [C(e.palette)] : []),
      ]),
      r = s.map((e) => ({ x: e.x, y: e.y, width: e.width, height: e.height })),
      i = s.map(T);
    s.forEach((a, o) => {
      let s = i[o],
        c = je({
          ...s,
          width: a.width,
          height: a.height,
          viewportWidth: _,
          viewportHeight: v,
          obstacles: r.slice(0, o),
          protectedRegions: n,
          preferred: a.placement,
        });
      a.placement = c.index;
      let l = 1 - Math.exp(-e / 0.09);
      if (
        ((a.destination =
          a.destination == null || t
            ? c
            : { x: U(a.destination.x, c.x, l), y: U(a.destination.y, c.y, l) }),
        a.painted == null || t)
      )
        ((a.x = c.x), (a.y = c.y));
      else if (a.trip != null) {
        let e = Math.min(1, Math.max(0, (p - a.trip.start) / a.trip.duration)),
          t = e ** 3 * (e * (e * 6 - 15) + 10);
        ((a.x = U(a.trip.x, a.destination.x, t)),
          (a.y = U(a.trip.y, a.destination.y, t)),
          e === 1 &&
            ((a.trip = null), (a.nextNudge = p + 1.2 + (a.phase % 1.5))));
      } else ((a.x = U(a.x, c.x, l)), (a.y = U(a.y, c.y, l)));
      a.painted = { x: a.x, y: a.y };
      let u = Me(
        { ...a.painted, width: a.width, height: a.height },
        s,
        a.element.dataset.pointerCorner,
      );
      (a.element.dataset.pointerCorner !== u &&
        (a.element.dataset.pointerCorner = u),
        H(a.element, `transform`, `translate3d(${a.x}px, ${a.y}px, 0px)`));
      let d = String(a.asset);
      a.element.dataset.asset !== d && (a.element.dataset.asset = d);
      let f = String(a.trip != null);
      a.element.dataset.traveling !== f && (a.element.dataset.traveling = f);
    });
  }
  function F(e) {
    let t = Math.min(0.1, Math.max(0, e));
    if (((p += t), w(), y)) M();
    else {
      if (f.length === 0) {
        for (let e of s)
          e !== s[0] && !d.includes(e) && e.asset !== G && O(e, G);
        i.forEach((e, t) => A(t, d[t], !0));
      }
      for (let e of f)
        if (
          e.person.trip == null &&
          i[e.asset].element.dataset.dragging !== `true`
        ) {
          if (
            ((e.age += t),
            e.age >= 0.22 && !e.selected && k(e),
            e.palette != null && !e.paletteReady && e.age > 0.35)
          ) {
            if (
              f.some(
                (t) =>
                  t !== e &&
                  (!t.selected || t.person.trip != null || t.paletteReady),
              )
            ) {
              e.age = 0.35;
              continue;
            }
            ((e.palette.dataset.open = `true`),
              (e.paletteReady = !0),
              E(e.person));
            continue;
          }
          if (e.palette != null && e.paletteReady && e.age >= 0.48) {
            e.palette.dataset.picked !== `true` &&
              (e.palette.dataset.picked = `true`);
            let t = String(e.age < 0.64);
            e.palette.dataset.pressed !== t && (e.palette.dataset.pressed = t);
          }
          e.age >= 0.7 &&
            (e.text &&
              e.element.dataset.typing !== `true` &&
              (delete e.element.dataset.selected,
              (e.element.dataset.typing = `true`)),
            e.apply(Math.min(1, (e.age - 0.7) / e.duration)));
        }
      let e = f.find(
        (e) =>
          e.age > 0.7 + e.duration + 0.35 &&
          e.person.trip == null &&
          i[e.asset].element.dataset.dragging !== `true` &&
          f.every(
            (t) =>
              t === e ||
              (t.selected &&
                t.person.trip == null &&
                i[t.asset].element.dataset.dragging !== `true`),
          ),
      );
      if (e != null) {
        let t =
            p >= m
              ? s.find((t) => t.job == null && t.trip == null && D(t, e.asset))
              : null,
          n = t ?? e.person;
        (j(e, t != null), t != null && (m = p + 5.8), A(e.asset, n));
      }
    }
    if (y && p > h) {
      let [e, t] = [
          [0, 1],
          [1, 3],
          [2, 3],
          [3, 2],
          [3, 1],
          [1, 0],
        ][g % 6],
        n = s.find((n) => n.asset === e && n.trip == null && D(n, t));
      (n != null && O(n, t), g++, (h = p + 6.5));
    }
    for (let e of s)
      if (e.job == null && e.trip == null) {
        if (p > e.nextNudge && e.nudge == null) {
          let t = e.phase + ++e.nudgeIndex * 2.4;
          ((e.nudge = {
            start: p,
            ...e.offset,
            toX: Math.sin(t) * 3,
            toY: Math.cos(t * 0.8) * 2,
            duration: 0.24 + (e.nudgeIndex % 3) * 0.04,
          }),
            (e.nextNudge = p + 2.2 + ((e.phase + e.nudgeIndex) % 1.8)));
        }
        if (e.nudge != null) {
          let t = e.nudge,
            n = Math.min(1, (p - t.start) / t.duration);
          ((e.offset = { x: U(t.x, t.toX, W(n)), y: U(t.y, t.toY, W(n)) }),
            n === 1 && (e.nudge = null));
        }
      }
    ee(t);
  }
  N();
  let I = new ResizeObserver(N);
  return (
    I.observe(e),
    i.forEach((e) => I.observe(e.element)),
    s.forEach((e) => I.observe(e.element)),
    {
      tick: F,
      position: P,
      finishEdits: M,
      dispose: () => {
        (I.disconnect(), M(), (r.inert = !1));
      },
    }
  );
}
function V(e, t) {
  let n = e.querySelector(t);
  if (n == null) throw Error(`Missing Space animation element: ` + t);
  return n;
}
function H(e, t, n) {
  e.style.getPropertyValue(t) !== n && e.style.setProperty(t, n);
}
function Ie(e, t) {
  let n = e.firstChild;
  n instanceof Text && n.nextSibling == null
    ? n.data !== t && (n.data = t)
    : e.textContent !== t && (e.textContent = t);
}
function U(e, t, n) {
  return e + (t - e) * n;
}
function W(e) {
  return e * e * (3 - 2 * e);
}
function Le(e) {
  return e >= 1
    ? 1
    : 1 - Math.exp(-8 * e) * (Math.cos(12 * e) + (2 / 3) * Math.sin(12 * e));
}
var G, Re;
function ze() {
  return (ze = e(() => {
    ((G = 1),
      (Re = [
        [
          [`text`, `pitch-title`],
          [`color`, `pitch-paper`],
          [`text`, `pitch-subtitle`],
          [`text`, `pitch-tagline`],
        ],
        [
          [`text`, `article-title`],
          [`image`, `article-image`],
          [`text`, `article-intro`],
        ],
        [
          [`products`, `product-0`],
          [`text`, `shop-name`],
          [`color`, `shop-backdrop`],
          [`products`, `product-2`],
        ],
        [
          [`text`, `blueprint-width`],
          [`text`, `blueprint-height`],
          [`text`, `blueprint-name`],
        ],
      ]));
  }))();
}
var Be, Ve, He, Ue, We, Ge, Ke, qe, Je, Ye, Xe, Ze, Qe, $e, et, tt, nt, K;
function rt() {
  return (rt = e(() => {
    ((Be = `_backdrop_izirh_2`),
      (Ve = `_scene_izirh_7`),
      (He = `_starfield_izirh_20`),
      (Ue = `_vignette_izirh_21`),
      (We = `_samples_izirh_22`),
      (Ge = `_collaborators_izirh_23`),
      (Ke = `_copy_izirh_35`),
      (qe = `_sample_izirh_22`),
      (Je = `_dragOffset_izirh_153`),
      (Ye = `_drift_izirh_154`),
      (Xe = `_sampleButton_izirh_155`),
      (Ze = `_sampleSurface_izirh_156`),
      (Qe = `_float_izirh_408`),
      ($e = `_cornerProbe_izirh_194`),
      (et = `_cursorLabel_izirh_208`),
      (tt = `_collaborator_izirh_23`),
      (nt = `_you_izirh_257`),
      (K = {
        backdrop: Be,
        scene: Ve,
        starfield: He,
        vignette: Ue,
        samples: We,
        collaborators: Ge,
        copy: Ke,
        continue: `_continue_izirh_68`,
        sample: qe,
        dragOffset: Je,
        drift: Ye,
        sampleButton: Xe,
        sampleSurface: Ze,
        float: Qe,
        cornerProbe: $e,
        cursorLabel: et,
        collaborator: tt,
        you: nt,
      }));
  }))();
}
function it(e) {
  let t = (0, ot.c)(18),
    { moving: n, reduceMotion: r } = e,
    { locale: i } = g(),
    a = (0, st.useRef)(null),
    o = (0, st.useRef)(null),
    c,
    l;
  (t[0] === i
    ? ((c = t[1]), (l = t[2]))
    : ((c = () => {
        let e = a.current,
          t = e?.parentElement;
        if (e == null || t == null) return;
        let n = Fe(t, e, i);
        return (
          (o.current = n),
          () => {
            (n.dispose(), (o.current = null));
          }
        );
      }),
      (l = [i]),
      (t[0] = i),
      (t[1] = c),
      (t[2] = l)),
    (0, st.useLayoutEffect)(c, l));
  let u;
  t[3] === n
    ? (u = t[4])
    : ((u = () => {
        let e = o.current,
          t = a.current?.parentElement;
        if (e == null || t == null) return;
        if (!n) {
          let n = () => e.position(),
            r = () => {
              k.postRender(n);
            };
          return (
            t.addEventListener(`pointermove`, r),
            t.addEventListener(`pointerup`, r),
            t.addEventListener(`keydown`, r),
            t.addEventListener(`click`, r),
            () => {
              (t.removeEventListener(`pointermove`, r),
                t.removeEventListener(`pointerup`, r),
                t.removeEventListener(`keydown`, r),
                t.removeEventListener(`click`, r),
                I(n));
            }
          );
        }
        let r = (t) => {
          let { delta: n } = t;
          e.tick(n / 1e3);
        };
        return (k.postRender(r, !0), () => I(r));
      }),
      (t[3] = n),
      (t[4] = u));
  let d;
  (t[5] !== i || t[6] !== n
    ? ((d = [n, i]), (t[5] = i), (t[6] = n), (t[7] = d))
    : (d = t[7]),
    (0, st.useEffect)(u, d));
  let f;
  t[8] === r
    ? (f = t[9])
    : ((f = () => {
        r && o.current?.finishEdits(!0);
      }),
      (t[8] = r),
      (t[9] = f));
  let m;
  (t[10] !== i || t[11] !== r
    ? ((m = [r, i]), (t[10] = i), (t[11] = r), (t[12] = m))
    : (m = t[12]),
    (0, st.useEffect)(f, m));
  let h;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, q.jsxs)(at, {
        children: [
          (0, q.jsx)(s, {}),
          (0, q.jsx)(p, {
            id: `space.introduction.collaborator.chatgpt`,
            defaultMessage: `ChatGPT`,
            description: `ChatGPT product name on a collaborating assistant's cursor in the Space welcome animation`,
          }),
        ],
      })),
      (t[13] = h))
    : (h = t[13]);
  let _;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, q.jsx)(at, {
        children: (0, q.jsx)(p, {
          id: `space.introduction.collaborator.henry`,
          defaultMessage: `Henry Caldwell`,
          description: `Fictional collaborator's name in the Space welcome animation`,
        }),
      })),
      (t[14] = _))
    : (_ = t[14]);
  let v;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, q.jsx)(at, {
        children: (0, q.jsx)(p, {
          id: `space.introduction.collaborator.eric`,
          defaultMessage: `Eric Thompson`,
          description: `Fictional collaborator's name in the Space welcome animation`,
        }),
      })),
      (t[15] = v))
    : (v = t[15]);
  let y;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, q.jsx)(at, {
        children: (0, q.jsx)(p, {
          id: `space.introduction.collaborator.jasmine`,
          defaultMessage: `Jasmine Liu`,
          description: `Fictional collaborator's name in the Space welcome animation`,
        }),
      })),
      (t[16] = y))
    : (y = t[16]);
  let b;
  return (
    t[17] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((b = (0, q.jsxs)(`div`, {
          ref: a,
          className: K.collaborators,
          "aria-hidden": !0,
          children: [
            h,
            _,
            v,
            y,
            (0, q.jsx)(at, {
              children: (0, q.jsx)(p, {
                id: `space.introduction.collaborator.maya`,
                defaultMessage: `Maya Patel`,
                description: `Fictional collaborator's name in the Space welcome animation`,
              }),
            }),
          ],
        })),
        (t[17] = b))
      : (b = t[17]),
    b
  );
}
function at(e) {
  let t = (0, ot.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, q.jsx)(`span`, {
          className: K.collaborator,
          "data-collaborator": !0,
          children: (0, q.jsx)(`span`, {
            className: K.cursorLabel,
            children: n,
          }),
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var ot, st, q;
function ct() {
  return (ct = e(() => {
    ((ot = L()), P(), (st = w()), m(), v(), ze(), rt(), (q = D()));
  }))();
}
function lt(e) {
  let t = (0, dt.c)(10),
    { moving: n, warping: r, initialDetail: i } = e,
    a = i === void 0 ? `full` : i,
    o = (0, ft.useRef)(null),
    s = (0, ft.useRef)(null),
    c;
  t[0] === r ? (c = t[1]) : ((c = () => r), (t[0] = r), (t[1] = c));
  let l = (0, ft.useEffectEvent)(c),
    u;
  t[2] !== a || t[3] !== l || t[4] !== n
    ? ((u = () => {
        let e = o.current,
          t = e?.getContext(`2d`),
          r = e?.parentElement;
        if (!e || !t || !r) return;
        let i = s.current ?? {
          width: 0,
          height: 0,
          stars: [],
          time: 0,
          parallaxX: 0,
          parallaxY: 0,
          warpStart: null,
          reducedDetailAt: null,
          faintOpacity: 1,
        };
        s.current = i;
        let c = mt.map(ut),
          u = { x: 0, y: 0, active: !1, down: !1 },
          d = 0,
          f = 0,
          p = 0,
          m = 0,
          h = 0,
          g = 42,
          _ = () => ((g = (g * 16807) % 2147483647), (g - 1) / 2147483646),
          v = () => {
            let e = 0.45 + _() * 2.8,
              t = (_() - 0.5) * i.width * e * 1.06,
              n = (_() - 0.5) * i.height * e * 1.06,
              r = _(),
              a = _(),
              o = 0.3 + _() * 0.48;
            r >= 0.992
              ? (o = 1.9 + _() * 0.8)
              : r >= 0.88 && (o = 0.85 + _() * 0.7);
            let s = r < 0.88 ? 0.15 + _() * 0.35 : 0.4 + _() * 0.5,
              c = _() * Math.PI * 2;
            return {
              x: t,
              y: n,
              z: e,
              size: o,
              alpha: s,
              brightness: s,
              color: [0.52, 0.7, 0.85, 0.93, 1].findIndex((e) => a < e),
              phase: c,
              sinPhase: Math.sin(c),
              cosPhase: Math.cos(c),
              rate: 0.3 + _() * 0.65,
              vx: (_() - 0.5) * 1.6,
              vy: (_() - 0.5) * 1.3,
              ox: 0,
              oy: 0,
              screenX: t / e + i.width / 2,
              screenY: n / e + i.height / 2,
            };
          },
          y = (r) => {
            let { width: a, height: o } = i,
              s = f === 0 ? 0 : r - f,
              g = Math.min(s / 1e3, 0.04);
            if (((f = r), l() && i.warpStart == null)) {
              for (let e of i.stars)
                ((e.x = (e.screenX - a / 2) * e.z),
                  (e.y = (e.screenY - o / 2) * e.z),
                  (e.ox = 0),
                  (e.oy = 0));
              ((i.warpStart = r), (g = 0));
            }
            n && (i.time += g);
            let v = i.warpStart == null ? null : (r - i.warpStart) / 1e3;
            if (n && v == null && !document.hidden) {
              if (i.reducedDetailAt == null) {
                let e = Math.min(s, 100);
                ((m += e),
                  s > Math.max(34, p * 1.5) && (h += e),
                  m >= 1e3 &&
                    (h >= m * 0.25 && (i.reducedDetailAt = r),
                    (m = 0),
                    (h = 0)));
              }
              i.reducedDetailAt != null &&
                (i.faintOpacity = Math.max(
                  0,
                  1 - (r - i.reducedDetailAt) / 600,
                ));
            }
            let b = Math.min(
                window.devicePixelRatio,
                i.reducedDetailAt == null ? 2 : 1,
              ),
              x = Math.round(a * b),
              S = Math.round(o * b);
            ((e.width !== x || e.height !== S) &&
              ((e.width = x), (e.height = S)),
              t.setTransform(b, 0, 0, b, 0, 0));
            let C = v == null ? 0 : Math.min(1, v / 1.5),
              w = 0.006 + C ** 2.5 * 6.2,
              T = u.active && v == null ? (u.x / a - 0.5) * 12 : 0,
              E = u.active && v == null ? (u.y / o - 0.5) * 12 : 0,
              D = 1 - Math.exp(-g * 2);
            ((i.parallaxX += (T - i.parallaxX) * D),
              (i.parallaxY += (E - i.parallaxY) * D));
            let O = Math.sin(i.time * 0.19),
              k = Math.cos(i.time * 0.19),
              A = Math.sin(i.time * 0.14),
              j = Math.cos(i.time * 0.14),
              M = 1 - Math.exp(-g * 7),
              N = 1 - Math.exp(-g * 2.8);
            (t.clearRect(0, 0, a, o), (t.lineCap = `round`));
            let P = null;
            for (let e of i.stars) {
              let r = e.size <= 0.84 && e.alpha < 0.35 ? i.faintOpacity : 1;
              if (r === 0) continue;
              n &&
                g > 0 &&
                ((e.z -= g * w),
                v ?? ((e.x += e.vx * g), (e.y += e.vy * g)),
                e.z < 0.12 &&
                  ((e.z = 3.15),
                  (e.x = (_() - 0.5) * a * (v == null ? 3.3 : 1.45)),
                  (e.y = (_() - 0.5) * o * (v == null ? 3.3 : 1.45)),
                  (e.ox = 0),
                  (e.oy = 0)));
              let s = e.x / e.z + a / 2,
                l = e.y / e.z + o / 2,
                d = 0;
              if (v == null) {
                ((s +=
                  i.parallaxX / e.z + (O * e.cosPhase + k * e.sinPhase) * 3),
                  (l +=
                    i.parallaxY / e.z + (j * e.cosPhase - A * e.sinPhase) * 2),
                  (s < -40 || s > a + 40 || l < -40 || l > o + 40) &&
                    ((e.x = (_() - 0.5) * a * e.z),
                    (e.y = (_() - 0.5) * o * e.z),
                    (s = e.x / e.z + a / 2),
                    (l = e.y / e.z + o / 2)));
                let t = 0,
                  r = 0;
                if (u.active && n) {
                  let e = s - u.x,
                    n = l - u.y,
                    i = e * e + n * n;
                  if (i < 36100 && i > 1e-4) {
                    let a = Math.sqrt(i),
                      o = 1 - a / 190,
                      s = o * o * 54 * (u.down ? 1.8 : 1);
                    ((t = (e / a) * s), (r = (n / a) * s), (d = o * 0.28));
                  }
                }
                let c = t || r ? M : N;
                ((e.ox += (t - e.ox) * c),
                  (e.oy += (r - e.oy) * c),
                  (s += e.ox),
                  (l += e.oy));
              }
              if (
                ((e.screenX = s),
                (e.screenY = l),
                s < -140 || s > a + 140 || l < -140 || l > o + 140)
              )
                continue;
              if (v == null) {
                let t = 0.78 + Math.sin(i.time * e.rate + e.phase) * 0.22;
                e.brightness = Math.min(1, e.alpha * t + d);
              }
              t.globalAlpha =
                r *
                (v == null
                  ? e.brightness
                  : Math.min(
                      1,
                      e.brightness +
                        (e.alpha - e.brightness) * Math.min(1, v / 0.3) +
                        C * 0.3,
                    ));
              let f = Math.min(e.size * (0.66 + 0.6 / e.z), 5);
              if (v != null && v > 0.12) {
                let n = e.z / (e.z + Math.min(0.5, w * 0.046));
                ((t.strokeStyle = mt[e.color]),
                  (t.lineWidth = Math.min(2, f * 0.7)),
                  t.beginPath(),
                  t.moveTo(a / 2 + (s - a / 2) * n, o / 2 + (l - o / 2) * n),
                  t.lineTo(s, l),
                  t.stroke());
              }
              if (e.size > 0.84) {
                let n = f * 9;
                t.drawImage(c[e.color], s - n / 2, l - n / 2, n, n);
              } else {
                let n = mt[e.color];
                (P !== n && ((t.fillStyle = n), (P = n)),
                  t.fillRect(s, l, f, f));
              }
            }
            ((t.globalAlpha = 1),
              n &&
                !document.hidden &&
                (d = requestAnimationFrame(
                  p === 0
                    ? (e) => {
                        let t = e,
                          n = 0,
                          r = (e) => {
                            let i = e - t;
                            ((p = n === 0 ? i : Math.min(p, i)),
                              (t = e),
                              (n += 1),
                              n < 3
                                ? (d = requestAnimationFrame(r))
                                : ((f = 0), (d = requestAnimationFrame(y))));
                          };
                        d = requestAnimationFrame(r);
                      }
                    : y,
                )));
          },
          b = () => {
            let t = e.clientWidth,
              n = e.clientHeight;
            if (t !== 0 && n !== 0) {
              if (t !== i.width || n !== i.height) {
                let e = i.width === 0 && i.height === 0 && a === `reduced`;
                ((i.width = t),
                  (i.height = n),
                  (i.reducedDetailAt = e ? -600 : null),
                  (i.faintOpacity = +!e),
                  (m = 0),
                  (h = 0),
                  (g = 42),
                  (i.stars = Array.from(
                    {
                      length: Math.min(
                        11e3,
                        Math.max(1e3, Math.round((t * n) / 190)),
                      ),
                    },
                    v,
                  )));
              }
              (cancelAnimationFrame(d), (f = 0), (p = 0), y(performance.now()));
            }
          },
          x = (e) => {
            if (!n || l() || e.pointerType === `touch`) return;
            let t = r.getBoundingClientRect();
            ((u.x = ((e.clientX - t.left) / t.width) * i.width),
              (u.y = ((e.clientY - t.top) / t.height) * i.height),
              (u.active = !0));
          },
          S = (e) => {
            (x(e), (u.down = !0));
          },
          C = () => {
            u.down = !1;
          },
          w = () => {
            ((u.active = !1), (u.down = !1));
          },
          T = new ResizeObserver(b);
        return (
          T.observe(e),
          r.addEventListener(`pointermove`, x, { capture: !0, passive: !0 }),
          r.addEventListener(`pointerdown`, S, { capture: !0, passive: !0 }),
          r.addEventListener(`pointerleave`, w),
          r.addEventListener(`pointercancel`, w),
          window.addEventListener(`pointerup`, C),
          window.addEventListener(`blur`, w),
          b(),
          () => {
            (T.disconnect(),
              cancelAnimationFrame(d),
              r.removeEventListener(`pointermove`, x, !0),
              r.removeEventListener(`pointerdown`, S, !0),
              r.removeEventListener(`pointerleave`, w),
              r.removeEventListener(`pointercancel`, w),
              window.removeEventListener(`pointerup`, C),
              window.removeEventListener(`blur`, w));
          }
        );
      }),
      (t[2] = a),
      (t[3] = l),
      (t[4] = n),
      (t[5] = u))
    : (u = t[5]);
  let d;
  (t[6] !== a || t[7] !== n
    ? ((d = [n, a]), (t[6] = a), (t[7] = n), (t[8] = d))
    : (d = t[8]),
    (0, ft.useEffect)(u, d));
  let f;
  return (
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((f = (0, pt.jsx)(`canvas`, {
          ref: o,
          className: K.starfield,
          "aria-hidden": !0,
        })),
        (t[9] = f))
      : (f = t[9]),
    f
  );
}
function ut(e) {
  let t = document.createElement(`canvas`);
  ((t.width = 64), (t.height = 64));
  let n = t.getContext(`2d`);
  if (n) {
    let t = n.createRadialGradient(32, 32, 0, 32, 32, 32);
    (t.addColorStop(0, `#ffffff`),
      t.addColorStop(0.045, `#ffffff`),
      t.addColorStop(0.1, e + `e8`),
      t.addColorStop(0.22, e + `66`),
      t.addColorStop(0.45, e + `20`),
      t.addColorStop(1, e + `00`),
      (n.fillStyle = t),
      n.fillRect(0, 0, 64, 64));
  }
  return t;
}
var dt, ft, pt, mt;
function ht() {
  return (ht = e(() => {
    ((dt = L()),
      (ft = w()),
      rt(),
      (pt = D()),
      (mt = [`#f5f6fb`, `#7ab1fe`, `#6dcbf4`, `#fa994c`, `#f87915`]));
  }))();
}
var gt,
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
  Ft,
  It,
  Lt,
  Rt,
  zt,
  Bt,
  Vt,
  Ht,
  Ut,
  Wt,
  Gt,
  Kt,
  qt,
  Jt,
  J;
function Yt() {
  return (Yt = e(() => {
    ((gt = `_artwork_o29og_2`),
      (_t = `_document_o29og_8`),
      (vt = `_editable_o29og_32`),
      (yt = `_handles_o29og_46`),
      (bt = `_pitchPaper_o29og_49`),
      (xt = `_shopBackdrop_o29og_49`),
      (St = `_blueprintPaper_o29og_49`),
      (Ct = `_pin_o29og_85`),
      (wt = `_caret_o29og_96`),
      (Tt = `_pitchTitle_o29og_124`),
      (Et = `_pitchSubtitle_o29og_137`),
      (Dt = `_pitchTagline_o29og_148`),
      (Ot = `_palette_o29og_162`),
      (kt = `_articleTitle_o29og_215`),
      (At = `_articleDate_o29og_223`),
      (jt = `_articleImage_o29og_231`),
      (Mt = `_articleImageCrop_o29og_236`),
      (Nt = `_articleIntro_o29og_245`),
      (Pt = `_articleParagraph_o29og_250`),
      (Ft = `_browserBar_o29og_266`),
      (It = `_store_o29og_288`),
      (Lt = `_storeHeader_o29og_296`),
      (Rt = `_storeName_o29og_305`),
      (zt = `_hero_o29og_309`),
      (Bt = `_products_o29og_313`),
      (Vt = `_product_o29og_313`),
      (Ht = `_lampDrawing_o29og_358`),
      (Ut = `_measurements_o29og_365`),
      (Wt = `_measurementGuides_o29og_374`),
      (Gt = `_measurementArrows_o29og_378`),
      (Kt = `_width_o29og_382`),
      (qt = `_height_o29og_383`),
      (Jt = `_blueprintName_o29og_384`),
      (J = {
        artwork: gt,
        document: _t,
        editable: vt,
        handles: yt,
        pitchPaper: bt,
        shopBackdrop: xt,
        blueprintPaper: St,
        pin: Ct,
        caret: wt,
        pitchTitle: Tt,
        pitchSubtitle: Et,
        pitchTagline: Dt,
        palette: Ot,
        articleTitle: kt,
        articleDate: At,
        articleImage: jt,
        articleImageCrop: Mt,
        articleIntro: Nt,
        articleParagraph: Pt,
        browserBar: Ft,
        store: It,
        storeHeader: Lt,
        storeName: Rt,
        hero: zt,
        products: Bt,
        product: Vt,
        lampDrawing: Ht,
        measurements: Ut,
        measurementGuides: Wt,
        measurementArrows: Gt,
        width: Kt,
        height: qt,
        blueprintName: Jt,
      }));
  }))();
}
function Xt(e) {
  let t = (0, nn.c)(24),
    { kind: n, moving: r } = e,
    { locale: i } = g(),
    [a, o] = rn[n],
    s = `0 0 ${a} ${o}`,
    c;
  t[0] === n
    ? (c = t[1])
    : ((c = n === `pitch` && (0, X.jsx)(Qt, {})), (t[0] = n), (t[1] = c));
  let l;
  t[2] === n
    ? (l = t[3])
    : ((l = n === `resume` && (0, X.jsx)($t, {})), (t[2] = n), (t[3] = l));
  let u;
  t[4] === n
    ? (u = t[5])
    : ((u = n === `pottery` && (0, X.jsx)(en, {})), (t[4] = n), (t[5] = u));
  let d;
  t[6] === n
    ? (d = t[7])
    : ((d = n === `blueprint` && (0, X.jsx)(tn, {})), (t[6] = n), (t[7] = d));
  let f;
  t[8] !== c || t[9] !== l || t[10] !== u || t[11] !== d || t[12] !== a
    ? ((f = (0, X.jsxs)(`div`, {
        className: J.document,
        "data-artwork-document": !0,
        "data-document-width": a,
        children: [c, l, u, d],
      })),
      (t[8] = c),
      (t[9] = l),
      (t[10] = u),
      (t[11] = d),
      (t[12] = a),
      (t[13] = f))
    : (f = t[13]);
  let p;
  t[14] !== o || t[15] !== i || t[16] !== f || t[17] !== a
    ? ((p = (0, X.jsx)(
        `foreignObject`,
        { width: a, height: o, children: f },
        i,
      )),
      (t[14] = o),
      (t[15] = i),
      (t[16] = f),
      (t[17] = a),
      (t[18] = p))
    : (p = t[18]);
  let m;
  return (
    t[19] !== n || t[20] !== r || t[21] !== s || t[22] !== p
      ? ((m = (0, X.jsx)(`svg`, {
          className: J.artwork,
          viewBox: s,
          "aria-hidden": !0,
          "data-kind": n,
          "data-moving": r,
          children: p,
        })),
        (t[19] = n),
        (t[20] = r),
        (t[21] = s),
        (t[22] = p),
        (t[23] = m))
      : (m = t[23]),
    m
  );
}
function Y(e) {
  let t = (0, nn.c)(12),
    { field: n, className: r, revision: i, children: a } = e,
    o;
  t[0] === r ? (o = t[1]) : ((o = c(J.editable, r)), (t[0] = r), (t[1] = o));
  let s;
  t[2] !== a || t[3] !== i
    ? ((s =
        i == null
          ? a
          : (0, X.jsxs)(X.Fragment, {
              children: [
                (0, X.jsx)(`span`, { "data-editable-copy": !0, children: a }),
                (0, X.jsx)(`i`, { className: J.caret }),
              ],
            })),
      (t[2] = a),
      (t[3] = i),
      (t[4] = s))
    : (s = t[4]);
  let l, u;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, X.jsxs)(`span`, {
        className: J.handles,
        children: [
          (0, X.jsx)(`i`, {}),
          (0, X.jsx)(`i`, {}),
          (0, X.jsx)(`i`, {}),
          (0, X.jsx)(`i`, {}),
        ],
      })),
      (u = (0, X.jsx)(`span`, { className: J.pin, "data-edit-pin": !0 })),
      (t[5] = l),
      (t[6] = u))
    : ((l = t[5]), (u = t[6]));
  let d;
  return (
    t[7] !== n || t[8] !== i || t[9] !== o || t[10] !== s
      ? ((d = (0, X.jsxs)(`span`, {
          className: o,
          "data-editable": n,
          "data-revision": i,
          children: [s, l, u],
        })),
        (t[7] = n),
        (t[8] = i),
        (t[9] = o),
        (t[10] = s),
        (t[11] = d))
      : (d = t[11]),
    d
  );
}
function Zt() {
  let e = (0, nn.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, X.jsxs)(`span`, {
          className: J.palette,
          "data-palette": !0,
          children: [
            (0, X.jsx)(`i`, {}),
            (0, X.jsx)(`i`, {}),
            (0, X.jsx)(`i`, {}),
          ],
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function Qt() {
  let e = (0, nn.c)(21),
    t = g(),
    n;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = (0, X.jsx)(Y, { field: `pitch-paper`, className: J.pitchPaper })),
      (e[0] = n))
    : (n = e[0]);
  let r;
  e[1] === t
    ? (r = e[2])
    : ((r = t.formatMessage({
        id: `space.introduction.art.pitchRevision`,
        defaultMessage: `Studio
Notes`,
        description: `Revised two-line title being typed into an illustrative presentation in the Space welcome animation; preserve the line break between the words`,
      })),
      (e[1] = t),
      (e[2] = r));
  let i;
  e[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, X.jsx)(p, {
        id: `space.introduction.art.pitchTitle`,
        defaultMessage: `Field
Notes`,
        description: `Two-line title on an illustrative presentation in the Space welcome animation; preserve the line break between the words`,
      })),
      (e[3] = i))
    : (i = e[3]);
  let a;
  e[4] === r
    ? (a = e[5])
    : ((a = (0, X.jsx)(Y, {
        field: `pitch-title`,
        className: J.pitchTitle,
        revision: r,
        children: i,
      })),
      (e[4] = r),
      (e[5] = a));
  let o;
  e[6] === t
    ? (o = e[7])
    : ((o = t.formatMessage({
        id: `space.introduction.art.pitchSubtitleRevision`,
        defaultMessage: `A fresh perspective`,
        description: `Revised subtitle being typed into an illustrative presentation in the Space welcome animation`,
      })),
      (e[6] = t),
      (e[7] = o));
  let s;
  e[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, X.jsx)(p, {
        id: `space.introduction.art.pitchSubtitle`,
        defaultMessage: `A new perspective`,
        description: `Small subtitle at the lower right of an illustrative presentation in the Space welcome animation`,
      })),
      (e[8] = s))
    : (s = e[8]);
  let c;
  e[9] === o
    ? (c = e[10])
    : ((c = (0, X.jsx)(Y, {
        field: `pitch-subtitle`,
        className: J.pitchSubtitle,
        revision: o,
        children: s,
      })),
      (e[9] = o),
      (e[10] = c));
  let l;
  e[11] === t
    ? (l = e[12])
    : ((l = t.formatMessage({
        id: `space.introduction.art.pitchTaglineRevision`,
        defaultMessage: `2027`,
        description: `Revised year being typed into a pill at the upper left of an illustrative presentation in the Space welcome animation`,
      })),
      (e[11] = t),
      (e[12] = l));
  let u;
  e[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, X.jsx)(p, {
        id: `space.introduction.art.pitchTagline`,
        defaultMessage: `2026`,
        description: `Year shown in a pill at the upper left of an illustrative presentation in the Space welcome animation`,
      })),
      (e[13] = u))
    : (u = e[13]);
  let d;
  e[14] === l
    ? (d = e[15])
    : ((d = (0, X.jsx)(Y, {
        field: `pitch-tagline`,
        className: J.pitchTagline,
        revision: l,
        children: u,
      })),
      (e[14] = l),
      (e[15] = d));
  let f;
  e[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, X.jsx)(Zt, {})), (e[16] = f))
    : (f = e[16]);
  let m;
  return (
    e[17] !== a || e[18] !== c || e[19] !== d
      ? ((m = (0, X.jsxs)(X.Fragment, { children: [n, a, c, d, f] })),
        (e[17] = a),
        (e[18] = c),
        (e[19] = d),
        (e[20] = m))
      : (m = e[20]),
    m
  );
}
function $t() {
  let e = (0, nn.c)(17),
    t = g(),
    n;
  e[0] === t
    ? (n = e[1])
    : ((n = t.formatMessage({
        id: `space.introduction.art.articleTitleRevision`,
        defaultMessage: `The Intelligence Era`,
        description: `Revised title being typed into the illustrative Intelligence Age article in the Space welcome animation`,
      })),
      (e[0] = t),
      (e[1] = n));
  let r;
  e[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, X.jsx)(p, {
        id: `space.introduction.art.articleTitle`,
        defaultMessage: `The Intelligence Age`,
        description: `Title of the illustrative article in the Space welcome animation`,
      })),
      (e[2] = r))
    : (r = e[2]);
  let i;
  e[3] === n
    ? (i = e[4])
    : ((i = (0, X.jsx)(Y, {
        field: `article-title`,
        className: J.articleTitle,
        revision: n,
        children: r,
      })),
      (e[3] = n),
      (e[4] = i));
  let a;
  e[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, X.jsx)(`span`, {
        className: J.articleDate,
        children: (0, X.jsx)(p, {
          id: `space.introduction.art.articleDate`,
          defaultMessage: `September 23, 2024`,
          description: `Publication date shown beneath the Intelligence Age article title in the Space welcome animation`,
        }),
      })),
      (e[5] = a))
    : (a = e[5]);
  let o;
  e[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, X.jsx)(Y, {
        field: `article-image`,
        className: J.articleImage,
        children: (0, X.jsx)(`span`, {
          className: J.articleImageCrop,
          children: (0, X.jsx)(`img`, { src: ve, alt: ``, draggable: !1 }),
        }),
      })),
      (e[6] = o))
    : (o = e[6]);
  let s;
  e[7] === t
    ? (s = e[8])
    : ((s = t.formatMessage({
        id: `space.introduction.art.articleIntroRevision`,
        defaultMessage: `Over the next couple of decades, we will be able to do things that would have seemed like magic to our grandparents.`,
        description: `Revised opening paragraph being typed into the illustrative Intelligence Age article in the Space welcome animation`,
      })),
      (e[7] = t),
      (e[8] = s));
  let c;
  e[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, X.jsx)(p, {
        id: `space.introduction.art.articleIntro`,
        defaultMessage: `In the next couple of decades, we will be able to do things that would have seemed like magic to our grandparents.`,
        description: `Opening paragraph of the illustrative Intelligence Age article in the Space welcome animation`,
      })),
      (e[9] = c))
    : (c = e[9]);
  let l;
  e[10] === s
    ? (l = e[11])
    : ((l = (0, X.jsx)(Y, {
        field: `article-intro`,
        className: J.articleIntro,
        revision: s,
        children: c,
      })),
      (e[10] = s),
      (e[11] = l));
  let u;
  e[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, X.jsx)(`span`, {
        className: J.articleParagraph,
        children: (0, X.jsx)(p, {
          id: `space.introduction.art.articleAcceleration`,
          defaultMessage: `This phenomenon is not new, but it will be newly accelerated. People have become dramatically more capable over time; we can already accomplish things now that our predecessors would have believed to be impossible.`,
          description: `Second paragraph of the illustrative Intelligence Age article in the Space welcome animation`,
        }),
      })),
      (e[12] = u))
    : (u = e[12]);
  let d;
  e[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, X.jsx)(`span`, {
        className: J.articleParagraph,
        children: (0, X.jsx)(p, {
          id: `space.introduction.art.articleProgress`,
          defaultMessage: `We are more capable not because of genetic change, but because we benefit from the infrastructure of society being way smarter and more capable than any one of us; in an important sense, society itself is a form of advanced intelligence. Our grandparents – and the generations that came before them – built and achieved great things. They contributed to the scaffolding of human progress that we all benefit from. AI will give people tools to solve hard problems and help us add new struts to that scaffolding that we could not have figured out on our own. The story of progress will continue, and our children will be able to do things we can’t.`,
          description: `Final visible paragraph of the illustrative Intelligence Age article; it continues below the clipped miniature page in the Space welcome animation`,
        }),
      })),
      (e[13] = d))
    : (d = e[13]);
  let f;
  return (
    e[14] !== i || e[15] !== l
      ? ((f = (0, X.jsxs)(X.Fragment, { children: [i, a, o, l, u, d] })),
        (e[14] = i),
        (e[15] = l),
        (e[16] = f))
      : (f = e[16]),
    f
  );
}
function en() {
  let e = (0, nn.c)(16),
    t = g(),
    n;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = (0, X.jsx)(Y, {
        field: `shop-backdrop`,
        className: J.shopBackdrop,
      })),
      (e[0] = n))
    : (n = e[0]);
  let r;
  e[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, X.jsxs)(`span`, {
        className: J.browserBar,
        children: [
          (0, X.jsx)(`i`, {}),
          (0, X.jsx)(`i`, {}),
          (0, X.jsx)(`i`, {}),
        ],
      })),
      (e[1] = r))
    : (r = e[1]);
  let i;
  e[2] === t
    ? (i = e[3])
    : ((i = t.formatMessage({
        id: `space.introduction.art.storeRevision`,
        defaultMessage: `KILN STUDIO`,
        description: `Revised shop name being typed into an illustrative pottery website in the Space welcome animation`,
      })),
      (e[2] = t),
      (e[3] = i));
  let a;
  e[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, X.jsx)(p, {
        id: `space.introduction.art.store`,
        defaultMessage: `R&D KILN`,
        description: `Fictional ceramics shop name in the Space welcome animation`,
      })),
      (e[4] = a))
    : (a = e[4]);
  let o;
  e[5] === i
    ? (o = e[6])
    : ((o = (0, X.jsx)(`span`, {
        className: J.storeHeader,
        children: (0, X.jsx)(Y, {
          field: `shop-name`,
          className: J.storeName,
          revision: i,
          children: a,
        }),
      })),
      (e[5] = i),
      (e[6] = o));
  let s;
  e[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, X.jsx)(`img`, {
        className: J.hero,
        src: Se,
        alt: ``,
        draggable: !1,
      })),
      (e[7] = s))
    : (s = e[7]);
  let c;
  e[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, X.jsxs)(Y, {
        field: `product-0`,
        className: J.product,
        children: [
          (0, X.jsx)(`img`, { src: xe, alt: ``, draggable: !1 }),
          (0, X.jsx)(p, {
            id: `space.introduction.art.mug`,
            defaultMessage: `Ridge Mug`,
            description: `Fictional product in an illustrative pottery website in the Space welcome animation`,
          }),
        ],
      })),
      (e[8] = c))
    : (c = e[8]);
  let l;
  e[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, X.jsxs)(Y, {
        field: `product-1`,
        className: J.product,
        children: [
          (0, X.jsx)(`img`, { src: we, alt: ``, draggable: !1 }),
          (0, X.jsx)(p, {
            id: `space.introduction.art.bowl`,
            defaultMessage: `Stone Bowl`,
            description: `Fictional product in an illustrative pottery website in the Space welcome animation`,
          }),
        ],
      })),
      (e[9] = l))
    : (l = e[9]);
  let u;
  e[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, X.jsxs)(`span`, {
        className: J.products,
        children: [
          c,
          l,
          (0, X.jsxs)(Y, {
            field: `product-2`,
            className: J.product,
            children: [
              (0, X.jsx)(`img`, { src: Ce, alt: ``, draggable: !1 }),
              (0, X.jsx)(p, {
                id: `space.introduction.art.pitcher`,
                defaultMessage: `River Pitcher`,
                description: `Fictional product in an illustrative pottery website in the Space welcome animation`,
              }),
            ],
          }),
        ],
      })),
      (e[10] = u))
    : (u = e[10]);
  let d;
  e[11] === o
    ? (d = e[12])
    : ((d = (0, X.jsxs)(`span`, { className: J.store, children: [o, s, u] })),
      (e[11] = o),
      (e[12] = d));
  let f;
  e[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, X.jsx)(Zt, {})), (e[13] = f))
    : (f = e[13]);
  let m;
  return (
    e[14] === d
      ? (m = e[15])
      : ((m = (0, X.jsxs)(X.Fragment, { children: [n, r, d, f] })),
        (e[14] = d),
        (e[15] = m)),
    m
  );
}
function tn() {
  let e = (0, nn.c)(22),
    t = g(),
    n;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((n = (0, X.jsx)(Y, {
        field: `blueprint-paper`,
        className: J.blueprintPaper,
      })),
      (e[0] = n))
    : (n = e[0]);
  let r;
  e[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, X.jsx)(`span`, {
        className: J.lampDrawing,
        children: (0, X.jsx)(`img`, { src: be, alt: ``, draggable: !1 }),
      })),
      (e[1] = r))
    : (r = e[1]);
  let i;
  e[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, X.jsxs)(`svg`, {
        className: J.measurements,
        viewBox: `0 0 500 658`,
        children: [
          (0, X.jsx)(`path`, { d: `M215 73H412 M94 152V333 M94 365V533` }),
          (0, X.jsx)(`path`, {
            className: J.measurementGuides,
            d: `M215 74V96 M412 74V96 M90 151H138 M95 533H138`,
          }),
          (0, X.jsx)(`path`, {
            className: J.measurementArrows,
            d: `M215 73L223 69V77Z M413 73L405 69V77Z M94 151L98 159H90Z M94 534L98 526H90Z`,
          }),
        ],
      })),
      (e[2] = i))
    : (i = e[2]);
  let a;
  e[3] === t
    ? (a = e[4])
    : ((a = t.formatMessage({
        id: `space.introduction.art.lampWidthRevision`,
        defaultMessage: `200 mm`,
        description: `Revised width measurement on an illustrative desk lamp drawing in the Space welcome animation`,
      })),
      (e[3] = t),
      (e[4] = a));
  let o;
  e[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, X.jsx)(p, {
        id: `space.introduction.art.lampWidth`,
        defaultMessage: `180 mm`,
        description: `Width measurement on an illustrative desk lamp drawing in the Space welcome animation`,
      })),
      (e[5] = o))
    : (o = e[5]);
  let s;
  e[6] === a
    ? (s = e[7])
    : ((s = (0, X.jsx)(Y, {
        field: `blueprint-width`,
        className: J.width,
        revision: a,
        children: o,
      })),
      (e[6] = a),
      (e[7] = s));
  let c;
  e[8] === t
    ? (c = e[9])
    : ((c = t.formatMessage({
        id: `space.introduction.art.lampHeightRevision`,
        defaultMessage: `440 mm`,
        description: `Revised height measurement on an illustrative desk lamp drawing in the Space welcome animation`,
      })),
      (e[8] = t),
      (e[9] = c));
  let l;
  e[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, X.jsx)(p, {
        id: `space.introduction.art.lampHeight`,
        defaultMessage: `420 mm`,
        description: `Height measurement on an illustrative desk lamp drawing in the Space welcome animation`,
      })),
      (e[10] = l))
    : (l = e[10]);
  let u;
  e[11] === c
    ? (u = e[12])
    : ((u = (0, X.jsx)(Y, {
        field: `blueprint-height`,
        className: J.height,
        revision: c,
        children: l,
      })),
      (e[11] = c),
      (e[12] = u));
  let d;
  e[13] === t
    ? (d = e[14])
    : ((d = t.formatMessage({
        id: `space.introduction.art.lampTitleRevision`,
        defaultMessage: `TASK LAMP`,
        description: `Revised title being typed on an illustrative desk lamp drawing in the Space welcome animation`,
      })),
      (e[13] = t),
      (e[14] = d));
  let f;
  e[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, X.jsx)(p, {
        id: `space.introduction.art.lampTitle`,
        defaultMessage: `DESK LAMP`,
        description: `Title on an illustrative desk lamp drawing in the Space welcome animation`,
      })),
      (e[15] = f))
    : (f = e[15]);
  let m;
  e[16] === d
    ? (m = e[17])
    : ((m = (0, X.jsx)(Y, {
        field: `blueprint-name`,
        className: J.blueprintName,
        revision: d,
        children: f,
      })),
      (e[16] = d),
      (e[17] = m));
  let h;
  return (
    e[18] !== m || e[19] !== s || e[20] !== u
      ? ((h = (0, X.jsxs)(X.Fragment, { children: [n, r, i, s, u, m] })),
        (e[18] = m),
        (e[19] = s),
        (e[20] = u),
        (e[21] = h))
      : (h = e[21]),
    h
  );
}
var nn, X, rn;
function an() {
  return (an = e(() => {
    ((nn = L()),
      y(),
      m(),
      ye(),
      Yt(),
      (X = D()),
      (rn = {
        pitch: [754, 447],
        resume: [1200, 1594],
        pottery: [686, 432],
        blueprint: [500, 658],
      }));
  }))();
}
function on(e) {
  let t = (0, sn.c)(71),
    { kind: n, label: r, helpId: i, moving: a, warping: o } = e,
    s = ee(),
    c = te(0),
    l = te(0),
    u = te(0),
    [d, f] = (0, cn.useState)(!1),
    p;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = []), (t[0] = p))
    : (p = t[0]);
  let m = (0, cn.useRef)(p),
    h = (0, cn.useRef)(null),
    g,
    v;
  (t[1] === a
    ? ((g = t[2]), (v = t[3]))
    : ((g = () => {
        for (let e of m.current)
          a && e.state === `paused`
            ? e.play()
            : !a && e.state === `running` && e.pause();
      }),
      (v = [a]),
      (t[1] = a),
      (t[2] = g),
      (t[3] = v)),
    (0, cn.useEffect)(g, v));
  let y, b;
  (t[4] !== u || t[5] !== c || t[6] !== l
    ? ((y = () => () => {
        (c.stop(), l.stop(), u.stop());
      }),
      (b = [c, l, u]),
      (t[4] = u),
      (t[5] = c),
      (t[6] = l),
      (t[7] = y),
      (t[8] = b))
    : ((y = t[7]), (b = t[8])),
    (0, cn.useEffect)(y, b));
  let x;
  t[9] !== a || t[10] !== u || t[11] !== c || t[12] !== l
    ? ((x = function (e, t) {
        let n = e === void 0 ? 0 : e,
          r = t === void 0 ? 0 : t;
        if (((m.current = []), !a)) {
          (c.set(0), l.set(0), u.set(0));
          return;
        }
        let i = {
            type: `spring`,
            stiffness: 6.76,
            damping: 3.432,
            restDelta: 0.4,
            restSpeed: 2,
          },
          o = Math.hypot(n, r),
          s = o > 1200 ? 1200 / o : 1;
        m.current = [
          j(c, 0, { ...i, velocity: n * s }),
          j(l, 0, { ...i, velocity: r * s }),
          j(u, 0, i),
        ];
      }),
      (t[9] = a),
      (t[10] = u),
      (t[11] = c),
      (t[12] = l),
      (t[13] = x))
    : (x = t[13]);
  let S = x,
    C;
  t[14] !== u || t[15] !== c || t[16] !== l
    ? ((C = { x: c, y: l, rotate: u }),
      (t[14] = u),
      (t[15] = c),
      (t[16] = l),
      (t[17] = C))
    : (C = t[17]);
  let w;
  t[18] !== u || t[19] !== c || t[20] !== l
    ? ((w = (e) => {
        e.isPrimary &&
          e.button === 0 &&
          h.current == null &&
          (e.preventDefault(),
          e.stopPropagation(),
          e.currentTarget.focus({ preventScroll: !0 }),
          c.stop(),
          l.stop(),
          u.stop(),
          (m.current = []),
          e.currentTarget.setPointerCapture(e.pointerId),
          (h.current = {
            pointerId: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            originX: c.get(),
            originY: l.get(),
            samples: [{ x: e.clientX, y: e.clientY, time: e.timeStamp }],
          }),
          f(!0));
      }),
      (t[18] = u),
      (t[19] = c),
      (t[20] = l),
      (t[21] = w))
    : (w = t[21]);
  let T;
  t[22] !== a || t[23] !== u || t[24] !== s || t[25] !== c || t[26] !== l
    ? ((T = (e) => {
        let t = h.current;
        if (t != null && t.pointerId === e.pointerId) {
          for (
            e.preventDefault(),
              e.stopPropagation(),
              t.samples.push({ x: e.clientX, y: e.clientY, time: e.timeStamp });
            t.samples.length > 2 && t.samples[1].time < e.timeStamp - 80;

          )
            t.samples.shift();
          if (
            (c.set(t.originX + (e.clientX - t.startX) / s),
            l.set(t.originY + (e.clientY - t.startY) / s),
            a)
          ) {
            let n = t.samples[0],
              r =
                ((e.clientX - n.x) / s / Math.max(16, e.timeStamp - n.time)) *
                1e3,
              i = Math.max(-10, Math.min(10, r * 0.008));
            u.set(u.get() + (i - u.get()) * 0.25);
          }
        }
      }),
      (t[22] = a),
      (t[23] = u),
      (t[24] = s),
      (t[25] = c),
      (t[26] = l),
      (t[27] = T))
    : (T = t[27]);
  let E;
  t[28] !== a || t[29] !== S || t[30] !== s
    ? ((E = (e) => {
        let t = h.current;
        if (t != null && t.pointerId === e.pointerId) {
          if (
            ((h.current = null),
            f(!1),
            e.currentTarget.releasePointerCapture(e.pointerId),
            a)
          ) {
            let n = t.samples[0],
              r = t.samples[t.samples.length - 1],
              i = Math.max(16, r.time - n.time) / 1e3,
              a = Math.exp(-Math.max(0, e.timeStamp - r.time - 35) / 50);
            S(((r.x - n.x) / s / i) * a, ((r.y - n.y) / s / i) * a);
          } else S();
        }
      }),
      (t[28] = a),
      (t[29] = S),
      (t[30] = s),
      (t[31] = E))
    : (E = t[31]);
  let D;
  t[32] === S
    ? (D = t[33])
    : ((D = () => {
        h.current != null && ((h.current = null), f(!1), S());
      }),
      (t[32] = S),
      (t[33] = D));
  let O;
  t[34] !== a || t[35] !== S || t[36] !== c || t[37] !== l
    ? ((O = (e) => {
        e.detail === 0 && (a ? S(580, -500) : (c.set(24), l.set(-24)));
      }),
      (t[34] = a),
      (t[35] = S),
      (t[36] = c),
      (t[37] = l),
      (t[38] = O))
    : (O = t[38]);
  let k;
  t[39] !== a || t[40] !== S || t[41] !== u || t[42] !== c || t[43] !== l
    ? ((k = (e) => {
        let t = {
          ArrowLeft: [-24, 0],
          ArrowRight: [24, 0],
          ArrowUp: [0, -24],
          ArrowDown: [0, 24],
        };
        if (e.key === `Home`)
          (e.preventDefault(),
            c.stop(),
            l.stop(),
            u.stop(),
            (m.current = []),
            c.set(0),
            l.set(0),
            u.set(0));
        else if (t[e.key] != null) {
          e.preventDefault();
          let [n, r] = t[e.key];
          a ? S(n * 12, r * 12) : (c.set(n), l.set(r));
        }
      }),
      (t[39] = a),
      (t[40] = S),
      (t[41] = u),
      (t[42] = c),
      (t[43] = l),
      (t[44] = k))
    : (k = t[44]);
  let A = a && !d && !o,
    M;
  t[45] !== n || t[46] !== A
    ? ((M = (0, Z.jsx)(`span`, {
        className: K.sampleSurface,
        children: (0, Z.jsx)(Xt, { kind: n, moving: A }),
      })),
      (t[45] = n),
      (t[46] = A),
      (t[47] = M))
    : (M = t[47]);
  let N;
  t[48] !== i ||
  t[49] !== r ||
  t[50] !== E ||
  t[51] !== D ||
  t[52] !== O ||
  t[53] !== k ||
  t[54] !== M ||
  t[55] !== w ||
  t[56] !== T ||
  t[57] !== o
    ? ((N = (0, Z.jsx)(`button`, {
        className: K.sampleButton,
        type: `button`,
        "aria-label": r,
        "aria-describedby": i,
        disabled: o,
        onPointerDown: w,
        onPointerMove: T,
        onPointerUp: E,
        onLostPointerCapture: D,
        onClick: O,
        onKeyDown: k,
        children: M,
      })),
      (t[48] = i),
      (t[49] = r),
      (t[50] = E),
      (t[51] = D),
      (t[52] = O),
      (t[53] = k),
      (t[54] = M),
      (t[55] = w),
      (t[56] = T),
      (t[57] = o),
      (t[58] = N))
    : (N = t[58]);
  let P, F, I;
  t[59] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (0, Z.jsx)(`span`, {
        className: K.cornerProbe,
        "data-corner-probe": `top-left`,
        "aria-hidden": !0,
      })),
      (F = (0, Z.jsx)(`span`, {
        className: K.cornerProbe,
        "data-corner-probe": `top-right`,
        "aria-hidden": !0,
      })),
      (I = (0, Z.jsx)(`span`, {
        className: K.cornerProbe,
        "data-corner-probe": `bottom-left`,
        "aria-hidden": !0,
      })),
      (t[59] = P),
      (t[60] = F),
      (t[61] = I))
    : ((P = t[59]), (F = t[60]), (I = t[61]));
  let L;
  t[62] === N
    ? (L = t[63])
    : ((L = (0, Z.jsxs)(`div`, {
        className: K.drift,
        "data-drift": !0,
        children: [N, P, F, I],
      })),
      (t[62] = N),
      (t[63] = L));
  let R;
  t[64] !== L || t[65] !== C
    ? ((R = (0, Z.jsx)(_.div, {
        className: K.dragOffset,
        "data-drag-offset": !0,
        style: C,
        children: L,
      })),
      (t[64] = L),
      (t[65] = C),
      (t[66] = R))
    : (R = t[66]);
  let z;
  return (
    t[67] !== d || t[68] !== n || t[69] !== R
      ? ((z = (0, Z.jsx)(`div`, {
          className: K.sample,
          "data-work-sample": !0,
          "data-kind": n,
          "data-dragging": d,
          children: R,
        })),
        (t[67] = d),
        (t[68] = n),
        (t[69] = R),
        (t[70] = z))
      : (z = t[70]),
    z
  );
}
var sn, cn, Z;
function ln() {
  return (ln = e(() => {
    ((sn = L()), z(), ne(), C(), (cn = w()), T(), an(), rt(), (Z = D()));
  }))();
}
function un(e) {
  let t = (0, hn.c)(119),
    { onDismiss: r, onShown: i, onContinue: o, initialStarDetail: s } = e,
    l = g(),
    f = (0, Q.useContext)(pe),
    m = (0, Q.useContext)(_e),
    h = re(le) ?? 0,
    v = ee(),
    [y, b] = (0, Q.useState)(),
    x = a(),
    [C, w] = (0, Q.useState)(x),
    [T, D] = (0, Q.useState)(!1),
    O = (0, Q.useRef)(null),
    k = (0, Q.useRef)(null),
    A = (0, Q.useRef)(!1),
    j = (0, Q.useRef)(null),
    M = (0, Q.useId)(),
    N;
  t[0] === i
    ? (N = t[1])
    : ((N = () => {
        k.current != null && mn() && !A.current && ((A.current = !0), i?.());
      }),
      (t[0] = i),
      (t[1] = N));
  let P = N,
    F;
  t[2] === P
    ? (F = t[3])
    : ((F = (e) =>
        pn(() => {
          (e(), P());
        })),
      (t[2] = P),
      (t[3] = F));
  let I = (0, Q.useSyncExternalStore)(F, mn, fn),
    L = !x && I,
    R,
    z;
  (t[4] !== f || t[5] !== m
    ? ((R = () => {
        let e = m.current;
        if (e != null && f != null)
          return u(
            Array.from(e.querySelectorAll(`[data-app-navigation-rail]`)),
            e,
          );
      }),
      (z = [m, f]),
      (t[4] = f),
      (t[5] = m),
      (t[6] = R),
      (t[7] = z))
    : ((R = t[6]), (z = t[7])),
    (0, Q.useLayoutEffect)(R, z));
  let te, ne;
  (t[8] !== C || t[9] !== f || t[10] !== T
    ? ((te = () => {
        if (f == null || !C || T) return;
        let e = f.style.contentVisibility;
        return (
          f.style.setProperty(`content-visibility`, `hidden`),
          () => {
            f.style.setProperty(`content-visibility`, e);
          }
        );
      }),
      (ne = [f, C, T]),
      (t[8] = C),
      (t[9] = f),
      (t[10] = T),
      (t[11] = te),
      (t[12] = ne))
    : ((te = t[11]), (ne = t[12])),
    (0, Q.useLayoutEffect)(te, ne));
  let ie, ae;
  (t[13] !== f || t[14] !== h || t[15] !== v
    ? ((ie = () => {
        if (f == null) return;
        let e = () => {
            let e = f.getBoundingClientRect(),
              t = Math.max(0, Math.min(e.left / v, h)),
              n = Math.max(0, Math.min((window.innerWidth - e.right) / v, h)),
              r = e.top / v,
              i = e.height / v;
            b((e) =>
              e?.left === t && e.right === n && e.top === r && e.height === i
                ? e
                : { left: t, right: n, top: r, height: i, width: `auto` },
            );
          },
          t = new ResizeObserver(e);
        return (
          t.observe(f),
          window.addEventListener(`resize`, e),
          e(),
          () => {
            (t.disconnect(), window.removeEventListener(`resize`, e));
          }
        );
      }),
      (ae = [f, h, v]),
      (t[13] = f),
      (t[14] = h),
      (t[15] = v),
      (t[16] = ie),
      (t[17] = ae))
    : ((ie = t[16]), (ae = t[17])),
    (0, Q.useLayoutEffect)(ie, ae));
  let oe, se;
  (t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((se = () => {
        let e = j.current?.parentElement,
          t = () => {
            e != null && Ne(e);
          },
          n = () => {
            j.current != null && Pe(j.current);
          },
          r = new ResizeObserver(t);
        return (
          e != null && r.observe(e),
          window.addEventListener(`blur`, n),
          window.addEventListener(`resize`, t),
          document.addEventListener(`visibilitychange`, n),
          () => {
            (r.disconnect(),
              window.removeEventListener(`blur`, n),
              window.removeEventListener(`resize`, t),
              document.removeEventListener(`visibilitychange`, n));
          }
        );
      }),
      (oe = []),
      (t[18] = oe),
      (t[19] = se))
    : ((oe = t[18]), (se = t[19])),
    (0, Q.useEffect)(se, oe));
  let ce = !T && K.backdrop,
    ue;
  t[20] === ce
    ? (ue = t[21])
    : ((ue = c(`inset-0 h-full w-full`, ce)), (t[20] = ce), (t[21] = ue));
  let de;
  t[22] !== r || t[23] !== T
    ? ((de = (e) => {
        e || r(T ? `continue` : `dismiss`);
      }),
      (t[22] = r),
      (t[23] = T),
      (t[24] = de))
    : (de = t[24]);
  let B;
  t[25] === P
    ? (B = t[26])
    : ((B = (e) => {
        ((O.current =
          document.activeElement instanceof HTMLElement
            ? document.activeElement
            : null),
          e.preventDefault(),
          k.current?.focus(),
          P());
      }),
      (t[25] = P),
      (t[26] = B));
  let fe;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((fe = (e) => {
        (e.preventDefault(),
          document.activeElement === document.body && O.current?.focus());
      }),
      (t[27] = fe))
    : (fe = t[27]);
  let me;
  t[28] !== y || t[29] !== B
    ? ((me = {
        style: y,
        onInteractOutside: dn,
        onOpenAutoFocus: B,
        onCloseAutoFocus: fe,
      }),
      (t[28] = y),
      (t[29] = B),
      (t[30] = me))
    : (me = t[30]);
  let he;
  t[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((he = c(`select-none`, K.scene)), (t[31] = he))
    : (he = t[31]);
  let ge;
  t[32] === T
    ? (ge = t[33])
    : ((ge = (e) => {
        let t = j.current;
        if (t != null) {
          if (T || e.pointerType === `touch`) {
            Pe(t);
            return;
          }
          ((t.dataset.pointerClientX = String(e.clientX)),
            (t.dataset.pointerClientY = String(e.clientY)),
            Ne(e.currentTarget));
        }
      }),
      (t[32] = T),
      (t[33] = ge));
  let ve, ye, be;
  t[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ve = (e) => {
        e.pointerType === `touch` && j.current != null && Pe(j.current);
      }),
      (ye = () => {
        j.current != null && Pe(j.current);
      }),
      (be = () => {
        j.current != null && Pe(j.current);
      }),
      (t[34] = ve),
      (t[35] = ye),
      (t[36] = be))
    : ((ve = t[34]), (ye = t[35]), (be = t[36]));
  let xe;
  t[37] === x
    ? (xe = t[38])
    : ((xe = !x && { opacity: 0 }), (t[37] = x), (t[38] = xe));
  let Se = +!T,
    Ce;
  t[39] === Se
    ? (Ce = t[40])
    : ((Ce = { opacity: Se }), (t[39] = Se), (t[40] = Ce));
  let we = T ? 1.65 : 0,
    Te;
  t[41] === we
    ? (Te = t[42])
    : ((Te = { duration: 0.7, delay: we }), (t[41] = we), (t[42] = Te));
  let Ee;
  t[43] !== r || t[44] !== T
    ? ((Ee = () => {
        T ? r(`continue`) : w(!0);
      }),
      (t[43] = r),
      (t[44] = T),
      (t[45] = Ee))
    : (Ee = t[45]);
  let De;
  t[46] !== s || t[47] !== L || t[48] !== T
    ? ((De = (0, $.jsx)(lt, { moving: L, warping: T, initialDetail: s })),
      (t[46] = s),
      (t[47] = L),
      (t[48] = T),
      (t[49] = De))
    : (De = t[49]);
  let Oe;
  t[50] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Oe = (0, $.jsx)(`div`, { className: K.vignette, "aria-hidden": !0 })),
      (t[50] = Oe))
    : (Oe = t[50]);
  let ke;
  t[51] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ke = (0, $.jsx)(E, {
        children: (0, $.jsx)(p, {
          id: `space.introduction.title`,
          defaultMessage: `Welcome to Space`,
          description: `Heading welcoming users to Space, the home for Pages and other files in ChatGPT. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
        }),
      })),
      (t[51] = ke))
    : (ke = t[51]);
  let Ae;
  t[52] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ae = (0, $.jsx)(n, {
        children: (0, $.jsx)(p, {
          id: `space.introduction.description`,
          defaultMessage: `Your new home to create, share, and collaborate with your team and ChatGPT`,
          description: `Space welcome message describing a place to create and collaborate with teammates and ChatGPT`,
        }),
      })),
      (t[52] = Ae))
    : (Ae = t[52]);
  let je;
  t[53] !== L || t[54] !== o || t[55] !== r
    ? ((je = () => {
        (j.current != null && Pe(j.current), o?.(), L ? D(!0) : r(`continue`));
      }),
      (t[53] = L),
      (t[54] = o),
      (t[55] = r),
      (t[56] = je))
    : (je = t[56]);
  let Me;
  t[57] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Me = (0, $.jsx)(p, {
        id: `space.introduction.continue`,
        defaultMessage: `Continue to Space`,
        description: `Button that dismisses the Space welcome animation and returns to the Space collection. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
      })),
      (t[57] = Me))
    : (Me = t[57]);
  let Fe;
  t[58] !== je || t[59] !== T
    ? ((Fe = (0, $.jsxs)(`div`, {
        className: K.copy,
        children: [
          ke,
          Ae,
          (0, $.jsx)(`div`, {
            className: K.continue,
            children: (0, $.jsx)(d, {
              ref: k,
              color: `mediaSolid`,
              size: `large`,
              disabled: T,
              onClick: je,
              children: Me,
            }),
          }),
        ],
      })),
      (t[58] = je),
      (t[59] = T),
      (t[60] = Fe))
    : (Fe = t[60]);
  let V;
  t[61] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, $.jsx)(p, {
        id: `space.introduction.dragHelp`,
        defaultMessage: `Drag and release to move this sample. Use arrow keys to nudge, Enter to toss, or Home to return`,
        description: `Keyboard and pointer instructions for the movable example work in the Space welcome screen`,
      })),
      (t[61] = V))
    : (V = t[61]);
  let H;
  t[62] === M
    ? (H = t[63])
    : ((H = (0, $.jsx)(`p`, { id: M, className: `sr-only`, children: V })),
      (t[62] = M),
      (t[63] = H));
  let Ie;
  t[64] === l
    ? (Ie = t[65])
    : ((Ie = l.formatMessage({
        id: `space.introduction.dragPitch`,
        defaultMessage: `Drag Field Notes`,
        description: `Accessible name for the movable example presentation in the Space welcome screen`,
      })),
      (t[64] = l),
      (t[65] = Ie));
  let U;
  t[66] !== M || t[67] !== L || t[68] !== Ie || t[69] !== T
    ? ((U = (0, $.jsx)(on, {
        kind: `pitch`,
        label: Ie,
        helpId: M,
        moving: L,
        warping: T,
      })),
      (t[66] = M),
      (t[67] = L),
      (t[68] = Ie),
      (t[69] = T),
      (t[70] = U))
    : (U = t[70]);
  let W;
  t[71] === l
    ? (W = t[72])
    : ((W = l.formatMessage({
        id: `space.introduction.dragArticle`,
        defaultMessage: `Drag article`,
        description: `Accessible name for the movable Intelligence Age example article in the Space welcome screen`,
      })),
      (t[71] = l),
      (t[72] = W));
  let Le;
  t[73] !== M || t[74] !== L || t[75] !== W || t[76] !== T
    ? ((Le = (0, $.jsx)(on, {
        kind: `resume`,
        label: W,
        helpId: M,
        moving: L,
        warping: T,
      })),
      (t[73] = M),
      (t[74] = L),
      (t[75] = W),
      (t[76] = T),
      (t[77] = Le))
    : (Le = t[77]);
  let G;
  t[78] === l
    ? (G = t[79])
    : ((G = l.formatMessage({
        id: `space.introduction.dragPottery`,
        defaultMessage: `Drag pottery website`,
        description: `Accessible name for the movable example pottery website in the Space welcome screen`,
      })),
      (t[78] = l),
      (t[79] = G));
  let Re;
  t[80] !== M || t[81] !== L || t[82] !== G || t[83] !== T
    ? ((Re = (0, $.jsx)(on, {
        kind: `pottery`,
        label: G,
        helpId: M,
        moving: L,
        warping: T,
      })),
      (t[80] = M),
      (t[81] = L),
      (t[82] = G),
      (t[83] = T),
      (t[84] = Re))
    : (Re = t[84]);
  let ze;
  t[85] === l
    ? (ze = t[86])
    : ((ze = l.formatMessage({
        id: `space.introduction.dragBlueprint`,
        defaultMessage: `Drag desk lamp blueprint`,
        description: `Accessible name for the movable example desk lamp blueprint in the Space welcome screen`,
      })),
      (t[85] = l),
      (t[86] = ze));
  let Be;
  t[87] !== M || t[88] !== L || t[89] !== ze || t[90] !== T
    ? ((Be = (0, $.jsx)(on, {
        kind: `blueprint`,
        label: ze,
        helpId: M,
        moving: L,
        warping: T,
      })),
      (t[87] = M),
      (t[88] = L),
      (t[89] = ze),
      (t[90] = T),
      (t[91] = Be))
    : (Be = t[91]);
  let Ve;
  t[92] !== U || t[93] !== Le || t[94] !== Re || t[95] !== Be
    ? ((Ve = (0, $.jsxs)(`div`, {
        className: K.samples,
        "data-work-samples": !0,
        children: [U, Le, Re, Be],
      })),
      (t[92] = U),
      (t[93] = Le),
      (t[94] = Re),
      (t[95] = Be),
      (t[96] = Ve))
    : (Ve = t[96]);
  let He = L && !T,
    Ue;
  t[97] !== x || t[98] !== He
    ? ((Ue = (0, $.jsx)(it, { moving: He, reduceMotion: x })),
      (t[97] = x),
      (t[98] = He),
      (t[99] = Ue))
    : (Ue = t[99]);
  let We;
  t[100] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((We = (0, $.jsx)(`span`, {
        ref: j,
        className: K.you,
        "data-pointer-badge": !0,
        hidden: !0,
        "aria-hidden": !0,
        children: (0, $.jsx)(`span`, {
          className: K.cursorLabel,
          children: (0, $.jsx)(p, {
            id: `space.introduction.you`,
            defaultMessage: `You`,
            description: `Label following the user's pointer in the Space welcome animation`,
          }),
        }),
      })),
      (t[100] = We))
    : (We = t[100]);
  let Ge;
  t[101] !== L ||
  t[102] !== ge ||
  t[103] !== xe ||
  t[104] !== Ce ||
  t[105] !== Te ||
  t[106] !== Ee ||
  t[107] !== De ||
  t[108] !== Fe ||
  t[109] !== H ||
  t[110] !== Ve ||
  t[111] !== Ue ||
  t[112] !== T
    ? ((Ge = (0, $.jsxs)(_.div, {
        className: he,
        "data-motion": L,
        "data-warping": T,
        onPointerMoveCapture: ge,
        onPointerDownCapture: ve,
        onPointerCancelCapture: ye,
        onPointerLeave: be,
        initial: xe,
        animate: Ce,
        transition: Te,
        onAnimationComplete: Ee,
        children: [De, Oe, Fe, H, Ve, Ue, We],
      })),
      (t[101] = L),
      (t[102] = ge),
      (t[103] = xe),
      (t[104] = Ce),
      (t[105] = Te),
      (t[106] = Ee),
      (t[107] = De),
      (t[108] = Fe),
      (t[109] = H),
      (t[110] = Ve),
      (t[111] = Ue),
      (t[112] = T),
      (t[113] = Ge))
    : (Ge = t[113]);
  let Ke;
  return (
    t[114] !== ue || t[115] !== de || t[116] !== me || t[117] !== Ge
      ? ((Ke = (0, $.jsx)(S, {
          open: !0,
          modal: !1,
          unstyledContent: !0,
          viewportSized: !0,
          variant: `onboarding`,
          contentPosition: `anchored`,
          contentClassName: ue,
          showDialogClose: !1,
          onOpenChange: de,
          contentProps: me,
          children: Ge,
        })),
        (t[114] = ue),
        (t[115] = de),
        (t[116] = me),
        (t[117] = Ge),
        (t[118] = Ke))
      : (Ke = t[118]),
    Ke
  );
}
function dn(e) {
  e.preventDefault();
}
function fn() {
  return !0;
}
function pn(e) {
  return (
    document.addEventListener(`visibilitychange`, e),
    () => document.removeEventListener(`visibilitychange`, e)
  );
}
function mn() {
  return !document.hidden;
}
var hn, Q, $;
function gn() {
  return (gn = e(() => {
    ((hn = L()),
      F(),
      y(),
      ne(),
      O(),
      (Q = w()),
      m(),
      ae(),
      T(),
      h(),
      R(),
      ie(),
      ce(),
      ct(),
      ht(),
      ln(),
      rt(),
      ($ = D()));
  }))();
}
function _n() {
  let e = (0, yn.c)(3),
    t = re(ue),
    n = re(ke),
    r;
  return (
    e[0] !== t || e[1] !== n
      ? ((r =
          t && n != null
            ? (0, xn.jsx)(vn, { identityKey: n.key }, n.key)
            : null),
        (e[0] = t),
        (e[1] = n),
        (e[2] = r))
      : (r = e[2]),
    r
  );
}
function vn(e) {
  let n = (0, yn.c)(8),
    { identityKey: r } = e,
    i = M(o),
    a = re(De),
    s,
    c;
  (n[0] !== r || n[1] !== i
    ? ((s = () => {
        let e = () => {
          Ee(i);
        };
        return (
          window.addEventListener(`focus`, e),
          () => {
            (window.removeEventListener(`focus`, e), i.set(se, r, !1));
          }
        );
      }),
      (c = [i, r]),
      (n[0] = r),
      (n[1] = i),
      (n[2] = s),
      (n[3] = c))
    : ((s = n[2]), (c = n[3])),
    (0, bn.useEffect)(s, c));
  let l;
  return (
    n[4] !== r || n[5] !== a || n[6] !== i
      ? ((l = a
          ? (0, xn.jsx)(un, {
              onShown: () => {
                (t(i, fe, {
                  action: B.CODEX_SPACES_ONBOARDING_ACTION_INTRODUCTION_SHOWN,
                }),
                  i.set(se, r, !0));
              },
              onContinue: () => {
                (Oe(i, r),
                  t(i, fe, {
                    action:
                      B.CODEX_SPACES_ONBOARDING_ACTION_INTRODUCTION_CONTINUED,
                  }));
              },
              onDismiss: (e) => {
                (e === `dismiss` &&
                  (Oe(i, r),
                  t(i, fe, {
                    action:
                      B.CODEX_SPACES_ONBOARDING_ACTION_INTRODUCTION_DISMISSED,
                  })),
                  i.set(Te, r, !1),
                  i.set(se, r, !1));
              },
            })
          : null),
        (n[4] = r),
        (n[5] = a),
        (n[6] = i),
        (n[7] = l))
      : (l = n[7]),
    l
  );
}
var yn, bn, xn;
function Sn() {
  return (Sn = e(() => {
    ((yn = L()),
      he(),
      O(),
      (bn = w()),
      me(),
      x(),
      l(),
      de(),
      Ae(),
      gn(),
      (xn = D()));
  }))();
}
function Cn() {
  let e = (0, wn.c)(3),
    t = re(ue),
    n = re(De),
    a = N(),
    o = re(r);
  if (
    (re(En),
    !t ||
      !o?.state?.showSpaceIntroduction ||
      o.pathname !== a.pathname ||
      o.search !== a.search)
  )
    return null;
  if (n && (a.pathname !== `/space` || a.search !== `?tab=suggested`)) {
    let t;
    return (
      e[0] === a.state
        ? (t = e[1])
        : ((t = (0, Tn.jsx)(i, {
            to: `/space?tab=suggested`,
            state: a.state,
            replace: !0,
          })),
          (e[0] = a.state),
          (e[1] = t)),
      t
    );
  }
  let s;
  return (
    e[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((s = (0, Tn.jsx)(_n, {})), (e[2] = s))
      : (s = e[2]),
    s
  );
}
var wn, Tn, En;
function Dn() {
  return (Dn = e(() => {
    ((wn = L()),
      O(),
      b(),
      f(),
      l(),
      oe(),
      de(),
      Sn(),
      Ae(),
      (Tn = D()),
      (En = A(o, ({ get: e, scope: t }) => ({
        enabled: e(ue),
        queryFn: async () => (await ge(t), !0),
        queryKey: [`space-onboarding-entry`],
        refetchOnMount: `always`,
        refetchOnWindowFocus: !1,
        retry: !1,
        staleTime: 0,
      }))));
  }))();
}
export { Dn as n, Cn as t };
//# sourceMappingURL=onboarding-24926115a4d5.js.map
